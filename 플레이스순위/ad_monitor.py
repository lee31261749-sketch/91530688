"""네이버 광고(플레이스) 시간대 운영 감시기

매시간 실행(작업 스케줄러)되어 네이버 검색광고 API로 확인한다.
  1) 캠페인 상태 — 예산 소진으로 중지(CAMPAIGN_LIMITED_BY_BUDGET) 등
  2) 오늘 시간대별 노출·클릭·비용 (/stats breakdown=hh24, 2026-11-29 실계정으로 확인)
  3) 광고그룹 일시중지(userLock), 비즈머니 잔액
ad_config.json 의 광고 시간과 비교해 이상이 있으면 PC 팝업 + 휴대폰(ntfy) 알림.
같은 날 같은 알림은 한 번만 보낸다.

키는 keys.json(이 폴더, 깃 제외). keys.example.json 참고.
"""
from __future__ import annotations

import base64
import csv
import hashlib
import hmac
import json
import os
import re
import subprocess
import sys
import time
from datetime import datetime, timedelta, timezone
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import urlencode
from urllib.request import Request, urlopen

BASE = Path(__file__).resolve().parent
HIST = BASE / "history"
API = os.environ.get("NAVER_AD_API", "https://api.searchad.naver.com")
REASON_KO = {"CAMPAIGN_LIMITED_BY_BUDGET": "캠페인 일예산 소진", "GROUP_LIMITED_BY_BUDGET": "광고그룹 일예산 소진",
             "GROUP_PAUSED": "광고그룹 일시중지", "CAMPAIGN_PAUSED": "캠페인 일시중지"}


def kst_now() -> datetime:
    """PC 시계 시간대와 무관하게 한국 시간(네이버 통계 기준)."""
    return datetime.now(timezone.utc).replace(tzinfo=None) + timedelta(hours=9)


# ---------------------------------------------------------------- API

def sign(ts: str, method: str, uri: str, secret: str) -> str:
    msg = f"{ts}.{method}.{uri}".encode()
    return base64.b64encode(hmac.new(secret.encode(), msg, hashlib.sha256).digest()).decode()


class Api:
    def __init__(self, keys: dict):
        self.k = keys

    def get(self, uri: str, params: dict | None = None):
        ts = str(round(time.time() * 1000))
        url = API + uri + ("?" + urlencode(params, doseq=True) if params else "")
        req = Request(url, headers={
            "Content-Type": "application/json; charset=UTF-8",
            "X-Timestamp": ts, "X-API-KEY": self.k["access_license"],
            "X-Customer": str(self.k["customer_id"]),
            "X-Signature": sign(ts, "GET", uri, self.k["secret_key"])})
        try:
            with urlopen(req, timeout=20) as r:
                return json.loads(r.read().decode("utf-8"))
        except HTTPError as e:
            raise RuntimeError(f"{uri} HTTP {e.code}: {e.read().decode('utf-8', 'replace')[:200]}")


# ---------------------------------------------------------------- 판단(테스트 대상)

def parse_hours(spec: str) -> set[int]:
    """'10-14,17-20' → {10,11,12,13,17,18,19} (끝 시각 미포함). '0-24' = 종일."""
    hours = set()
    for part in filter(None, (p.strip() for p in spec.split(","))):
        a, _, b = part.partition("-")
        hours.update(range(int(a), int(b) if b else int(a) + 1))
    return hours


def hours_for(day: datetime, schedule: dict) -> set[int]:
    key = "월화수목금토일"[day.weekday()]
    return parse_hours(schedule.get(key, schedule.get("매일", "")))


def evaluate(now: datetime, cur: dict, cfg: dict) -> list[tuple[str, str]]:
    """cur = {"hourly": {h: {"imp","clk","cost"}}, "campaigns": [...], "locked": [...], "bizmoney": int|None}
    반환: [(중복방지키, 알림문구)]"""
    out = []
    th = cfg.get("thresholds", {})
    lag = cfg.get("stats_lag_hours", 1)
    sched = hours_for(now, cfg["schedule"])
    left = sorted(h for h in sched if h > now.hour)
    budget_stop = False
    for c in cur.get("campaigns", []):
        if c.get("status") == "PAUSED" and not c.get("userLock"):
            reason = REASON_KO.get(c.get("statusReason", ""), c.get("statusReason", ""))
            budget_stop |= "BUDGET" in (c.get("statusReason") or "")
            tail = f" — 오늘 남은 광고 시간 {left[0]}시~ 노출 안 됨" if left else ""
            out.append((f"camp:{c.get('statusReason')}",
                        f"광고 중지: {c.get('name')} ({reason}, 일예산 {c.get('dailyBudget', 0):,}원){tail}"))
    for g in cur.get("locked", []):
        out.append((f"lock:{g}", f"광고그룹 일시중지 상태: {g}"))
    bm = cur.get("bizmoney")
    if bm is not None and bm < th.get("bizmoney_min", 30000):
        out.append(("bizmoney", f"비즈머니 부족: {bm:,}원"))
    hourly = cur.get("hourly", {})
    done = [h for h in sorted(sched) if h + lag < now.hour]  # 통계가 반영됐을 시간대
    off = [h for h in done if hourly.get(h, {}).get("imp", 0) == 0]
    if off:
        why = " (예산 소진)" if budget_stop else ""
        out.append((f"off:{off[-1]}", f"광고 시간인데 노출 0: {', '.join(f'{h}시' for h in off)}{why}"))
    for h, v in sorted(hourly.items()):
        if h not in sched and (h - 1) not in sched and v.get("cost", 0) > th.get("offhour_cost_max", 0):
            out.append((f"offcost:{h}", f"설정 밖 시간 과금: {h}시 {v['cost']:,}원"))
    return out


# ---------------------------------------------------------------- 수집

def collect(api: Api, cfg: dict, now: datetime) -> dict:
    camps = api.get("/ncc/campaigns")
    groups = api.get("/ncc/adgroups")
    want = cfg.get("adgroup_names") or []
    mine = [g for g in groups if not want or g.get("name") in want]
    if not mine:
        raise RuntimeError("감시할 광고그룹이 없음 — ad_config.json 의 adgroup_names 확인")
    cids = {g.get("nccCampaignId") for g in mine}
    day = now.strftime("%Y-%m-%d")
    st = api.get("/stats", {"ids": [g["nccAdgroupId"] for g in mine],
                            "fields": '["impCnt","clkCnt","salesAmt"]',
                            "timeRange": json.dumps({"since": day, "until": day}), "breakdown": "hh24"})
    hourly: dict[int, dict] = {}
    for row in st.get("data", []):
        for b in row.get("breakdowns", []):
            mt = re.match(r"(\d+)", b.get("name", ""))
            if not mt:
                continue
            v = hourly.setdefault(int(mt.group(1)), {"imp": 0, "clk": 0, "cost": 0})
            v["imp"] += int(b.get("impCnt") or 0)
            v["clk"] += int(b.get("clkCnt") or 0)
            v["cost"] += int(round(float(b.get("salesAmt") or 0)))
    try:
        bm = int(api.get("/billing/bizmoney").get("bizmoney"))
    except Exception:
        bm = None
    return {"date": day, "time": now.isoformat(timespec="minutes"), "hourly": hourly,
            "campaigns": [c for c in camps if c.get("nccCampaignId") in cids],
            "locked": [g["name"] for g in mine if g.get("userLock")], "bizmoney": bm,
            "stats_time": st.get("compTm", "")}


def notify(title: str, body: str, cfg: dict) -> None:
    print(f"\n[알림] {title}\n{body}")
    topic = (cfg.get("ntfy_topic") or "").strip()
    if topic:  # 휴대폰 ntfy 앱으로 푸시
        try:
            q = urlencode({"title": title, "priority": "high", "tags": "warning"})
            urlopen(Request(f"https://ntfy.sh/{topic}?{q}", data=body.encode("utf-8"), method="POST"),
                    timeout=15).read()
        except Exception as e:
            print(f"(휴대폰 알림 실패: {e})")
    if os.name == "nt" and cfg.get("popup", True):
        subprocess.run(["msg", "*", "/TIME:3600", f"{title}\n{body}"[:250]], check=False)


def main(argv=None) -> int:
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    cfg = json.loads((BASE / "ad_config.json").read_text(encoding="utf-8"))
    kpath = Path(os.environ.get("NAVER_AD_KEYS", BASE / "keys.json"))
    if not kpath.exists():
        print("keys.json 이 없습니다. keys.example.json 을 복사해 키 3개를 넣으세요.")
        return 2
    test = "--test-notify" in (argv or sys.argv[1:])
    if test:
        notify("광고 감시 테스트", "휴대폰 알림이 정상입니다.", cfg)
        return 0
    api = Api(json.loads(kpath.read_text(encoding="utf-8")))
    HIST.mkdir(exist_ok=True)
    now = kst_now()
    try:
        cur = collect(api, cfg, now)
        alerts = evaluate(now, cur, cfg)
    except Exception as e:
        cur, alerts = None, [("error", f"API 조회 실패: {e}")]
    sent_path = HIST / "ad_alerted.json"
    try:
        sent = json.loads(sent_path.read_text(encoding="utf-8"))
    except Exception:
        sent = {}
    today = now.strftime("%Y-%m-%d")
    sent = {today: sent.get(today, [])}
    new = [msg for key, msg in alerts if key not in sent[today]]
    sent[today] += [key for key, _ in alerts if key not in sent[today]]
    sent_path.write_text(json.dumps(sent, ensure_ascii=False), encoding="utf-8")
    if cur:
        h = cur["hourly"]
        tot = {k: sum(v[k] for v in h.values()) for k in ("imp", "clk", "cost")}
        log = HIST / "ad_monitor.csv"
        first = not log.exists()
        with log.open("a", newline="", encoding="utf-8-sig") as f:
            w = csv.writer(f)
            if first:
                w.writerow(["시각", "오늘노출", "오늘클릭", "오늘비용", "비즈머니", "시간대별비용", "이상"])
            w.writerow([cur["time"], tot["imp"], tot["clk"], tot["cost"], cur["bizmoney"] or "",
                        " ".join(f"{k}시:{v['cost']}" for k, v in sorted(h.items())),
                        " / ".join(m for _, m in alerts)])
        bm = "확인 불가" if cur["bizmoney"] is None else f"{cur['bizmoney']:,}원"
        print(f"[{cur['time']}] 오늘 노출 {tot['imp']:,} · 클릭 {tot['clk']:,} · 비용 {tot['cost']:,}원 · 비즈머니 {bm}")
        print("시간대: " + " ".join(f"{k}시 {v['imp']}회/{v['cost']:,}원" for k, v in sorted(h.items())))
    for _, msg in alerts:
        print(("[새 알림] " if msg in new else "[알림됨] ") + msg)
    if new:
        notify("네이버 광고 이상", "\n".join("- " + a for a in new), cfg)
    elif not alerts:
        print("이상 없음")
    return 1 if alerts else 0


if __name__ == "__main__":
    raise SystemExit(main())
