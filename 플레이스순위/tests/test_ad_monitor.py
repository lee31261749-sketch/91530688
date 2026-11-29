"""광고 감시기 오프라인 검증: 판단 규칙 + 서명 검증하는 가짜 네이버 광고 API. 실행: python tests/test_ad_monitor.py"""
import json, os, sys, threading
from datetime import datetime
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
from urllib.parse import urlparse, parse_qs
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import ad_monitor as m

CFG = {"schedule": {"매일": "11-14,17-21"}, "daily_budget": 20000, "stats_lag_hours": 1,
       "thresholds": {"bizmoney_min": 30000, "offhour_cost_max": 0}}

def snap(t, imp, cost, **kw):
    return {"date": t[:10], "time": t, "imp": imp, "clk": 0, "cost": cost, "locked": [], "bizmoney": 100000, **kw}

def test_rules():
    assert m.parse_hours("11-14,17-21") == {11, 12, 13, 17, 18, 19, 20}
    assert m.parse_hours("0-24") == set(range(24))
    ev = lambda now, p, c: m.evaluate(datetime.fromisoformat(now), p, c, CFG)
    # 정상: 12시 구간 노출 있음
    assert ev("2026-11-30T13:10", snap("2026-11-30T12:10", 100, 1000), snap("2026-11-30T13:10", 180, 1500)) == []
    # 광고 시간인데 노출 0
    a = ev("2026-11-30T13:10", snap("2026-11-30T12:10", 100, 1000), snap("2026-11-30T13:10", 100, 1000))
    assert any("꺼짐" in x for x in a), a
    # 광고 시간 밖(15시) 과금
    a = ev("2026-11-30T16:10", snap("2026-11-30T15:10", 100, 1000), snap("2026-11-30T16:10", 120, 1300))
    assert any("설정 밖" in x for x in a), a
    # 광고 끝난 직후(14시 구간)는 통계 지연으로 과금 보일 수 있어 경고 안 함
    assert ev("2026-11-30T15:10", snap("2026-11-30T14:10", 100, 1000), snap("2026-11-30T15:10", 120, 1300)) == []
    # 예산 조기 소진(오후 광고 남음), 잔액 부족, 일시중지
    a = ev("2026-11-30T14:10", None, snap("2026-11-30T14:10", 900, 19000, bizmoney=5000, locked=["플레이스"]))
    assert any("조기 소진" in x for x in a) and any("비즈머니" in x for x in a) and any("일시중지" in x for x in a), a
    # 날짜 바뀌면 비교 안 함
    assert ev("2026-12-01T00:10", snap("2026-11-30T23:10", 900, 9000), snap("2026-12-01T00:10", 0, 0)) == []
    print("rules OK")

KEYS = {"customer_id": "123", "access_license": "LIC", "secret_key": "SECRET"}
class H(BaseHTTPRequestHandler):
    def log_message(self, *a): pass
    def do_GET(self):
        u = urlparse(self.path); h = self.headers
        ok = (h["X-API-KEY"] == "LIC" and h["X-Customer"] == "123" and
              h["X-Signature"] == m.sign(h["X-Timestamp"], "GET", u.path, "SECRET"))
        if not ok:
            self.send_response(403); self.end_headers(); return
        q = parse_qs(u.query)
        body = {"/ncc/adgroups": [{"nccAdgroupId": "grp-1", "name": "플레이스", "userLock": False, "status": "ELIGIBLE"},
                                  {"nccAdgroupId": "grp-2", "name": "기타", "userLock": True}],
                "/stats": {"data": [{"id": i, "impCnt": 150, "clkCnt": 3, "salesAmt": 1200.0} for i in q.get("ids", [])]},
                "/billing/bizmoney": {"bizmoney": 45000}}.get(u.path)
        self.send_response(200 if body is not None else 404); self.end_headers()
        self.wfile.write(json.dumps(body).encode())

def test_api():
    srv = HTTPServer(("127.0.0.1", 0), H); threading.Thread(target=srv.serve_forever, daemon=True).start()
    m.API = f"http://127.0.0.1:{srv.server_port}"
    cur = m.collect(m.Api(KEYS), {"adgroup_names": ["플레이스"]})
    assert (cur["imp"], cur["clk"], cur["cost"], cur["bizmoney"], cur["locked"]) == (150, 3, 1200, 45000, []), cur
    try:
        m.collect(m.Api({**KEYS, "secret_key": "WRONG"}), {}); assert False
    except RuntimeError as e:
        assert "403" in str(e)
    srv.shutdown(); print("api OK")

if __name__ == "__main__":
    test_rules(); test_api(); print("ALL PASS")
