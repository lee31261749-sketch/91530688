"""광고 감시기 오프라인 검증: 판단 규칙 + 서명 검증하는 가짜 네이버 광고 API. 실행: python tests/test_ad_monitor.py"""
import json, sys, threading
from datetime import datetime
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
from urllib.parse import urlparse, parse_qs
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import ad_monitor as m

CFG = {"schedule": {"매일": "10-14,17-20"}, "stats_lag_hours": 1,
       "thresholds": {"bizmoney_min": 30000, "offhour_cost_max": 0}}
def ev(now, **cur):
    if "hourly" in cur:
        cur["hourly"] = {h: {"imp": i, "clk": 0, "cost": c} for h, (i, c) in cur["hourly"].items()}
    base = {"hourly": {}, "campaigns": [], "locked": [], "bizmoney": 100000}
    return [msg for _, msg in m.evaluate(datetime.fromisoformat(now), {**base, **cur}, CFG)]

def test_rules():
    assert m.parse_hours("10-14,17-20") == {10, 11, 12, 13, 17, 18, 19}
    ok = {10: (900, 800), 11: (800, 3000), 12: (900, 1000), 13: (900, 0), 14: (3, 0)}
    assert ev("2026-11-30T15:10", hourly=ok) == []
    # 실제 2026-11-29(일) 상황: 17시 이후 예산 소진으로 중지
    a = ev("2026-11-29T21:10", hourly={**ok, 17: (581, 3610)},
           campaigns=[{"name": "배방춘천명품닭갈비", "status": "PAUSED", "statusReason": "CAMPAIGN_LIMITED_BY_BUDGET",
                       "dailyBudget": 17000}])
    assert any("광고 중지" in x and "일예산 소진" in x for x in a), a
    assert any("18시, 19시" in x and "예산 소진" in x for x in a), a
    # 저녁 중지 시점(18:10)엔 남은 광고 시간 안내
    a = ev("2026-11-29T18:10", campaigns=[{"name": "c", "status": "PAUSED", "statusReason": "CAMPAIGN_LIMITED_BY_BUDGET", "dailyBudget": 17000}])
    assert any("19시~" in x for x in a), a
    # 설정 밖 과금(16시), 끝난 직후(14시)는 제외
    a = ev("2026-11-30T17:10", hourly={**ok, 14: (5, 300), 16: (50, 900)})
    assert a == ["설정 밖 시간 과금: 16시 900원"], a
    assert any("비즈머니" in x for x in ev("2026-11-30T09:10", bizmoney=5000))
    assert any("일시중지" in x for x in ev("2026-11-30T09:10", locked=["춘천명품닭갈비"]))
    print("rules OK")

KEYS = {"customer_id": "123", "access_license": "LIC", "secret_key": "SECRET"}
class Srv(BaseHTTPRequestHandler):
    def log_message(self, *a): pass
    def do_GET(self):
        u = urlparse(self.path); h = self.headers
        if h["X-Signature"] != m.sign(h["X-Timestamp"], "GET", u.path, "SECRET") or h["X-API-KEY"] != "LIC":
            self.send_response(403); self.end_headers(); return
        q = parse_qs(u.query)
        body = {"/ncc/campaigns": [{"nccCampaignId": "cmp-1", "name": "c", "status": "ELIGIBLE"}, {"nccCampaignId": "cmp-9"}],
                "/ncc/adgroups": [{"nccAdgroupId": "grp-1", "nccCampaignId": "cmp-1", "name": "춘천명품닭갈비", "userLock": False},
                                  {"nccAdgroupId": "grp-2", "nccCampaignId": "cmp-1", "name": "토일", "userLock": True}],
                "/stats": {"data": [{"id": i, "breakdowns": [{"name": "10시~11시", "impCnt": 979, "clkCnt": 1, "salesAmt": 1851.0},
                                                              {"name": "17시~18시", "impCnt": 1516, "clkCnt": 3, "salesAmt": 2481.0}]}
                                    for i in q.get("ids", [])] if q.get("breakdown") == ["hh24"] else []},
                "/billing/bizmoney": {"bizmoney": 207710.3}}.get(u.path)
        self.send_response(200 if body is not None else 404); self.end_headers()
        self.wfile.write(json.dumps(body).encode())

def test_api():
    srv = HTTPServer(("127.0.0.1", 0), Srv); threading.Thread(target=srv.serve_forever, daemon=True).start()
    m.API = f"http://127.0.0.1:{srv.server_port}"
    cur = m.collect(m.Api(KEYS), {"adgroup_names": ["춘천명품닭갈비"]}, datetime(2026, 11, 25, 21))
    assert cur["hourly"] == {10: {"imp": 979, "clk": 1, "cost": 1851}, 17: {"imp": 1516, "clk": 3, "cost": 2481}}, cur
    assert cur["bizmoney"] == 207710 and cur["locked"] == [] and [c["nccCampaignId"] for c in cur["campaigns"]] == ["cmp-1"]
    try:
        m.collect(m.Api({**KEYS, "secret_key": "X"}), {}, datetime.now()); assert False
    except RuntimeError as e:
        assert "403" in str(e)
    srv.shutdown(); print("api OK")

if __name__ == "__main__":
    test_rules(); test_api(); print("ALL PASS")
