"""네이버 광고(플레이스) 시간대 운영 감시기

매시간 실행(작업 스케줄러)되어 네이버 검색광고 API로 다음을 확인한다.
  1) 광고그룹 상태(사용자 일시중지 등)
  2) 오늘 누적 노출·클릭·비용 → 직전 실행과의 차이 = 지난 1시간 실적
  3) 비즈머니 잔액
그리고 ad_config.json 의 '광고 시간대'와 비교해 이상이 있으면 알린다.
  - 광고 시간인데 1시간 노출 0  → "광고 꺼짐 의심"
  - 광고 시간이 아닌데 비용 발생 → "설정 밖 시간 과금"
  - 잔액이 기준 미만             → "비즈머니 부족"
  - 오늘 비용이 일예산의 90% 이상이고 남은 광고 시간이 있음 → "예산 조기 소진"

키는 keys.json(이 폴더, 깃에 올라가지 않음)에 둔다. keys.example.json 참고.
API 근거: github.com/naver/searchad-apidoc python-sample (서명·/stats·/ncc/adgroups 형식 확인).
/billing/bizmoney, /ncc/campaigns 는 공식 문서 미확인 → 실패해도 감시는 계속하고 '확인 불가'로 표시.
"""
from __future__ import annotations

import base64
import csv
import hashlib
import hmac
import json
import os
import subprocess
import sys
import time
from datetime import datetime, timedelta
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import urlencode
from urllib.request import Request, urlopen

BASE = Path(__file__).resolve().parent
HIST = BASE / "history"
API = os.environ.get("NAVER_AD_API", "https://api.searchad.naver.com")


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
    """'11-14,17-21' → {11,12,13,17,18,19,20} (끝 시각 미포함). '0-24' = 종일."""
    hours = set()
    for part in filter(None, (p.strip() for p in spec.split(","))):
        a, _, b = part.partition("-")
        a, b = int(a), int(b or int(a) + 1)
        hours.update(range(a, b))
    return hours


def hours_for(day: datetime, schedule: dict) -> set[int]:
    key = ["월", "화", "수", "목", "금", "토", "일"][day.weekday()]
    return parse_hours(schedule.get(key, schedule.get("매일", "")))


def evaluate(now: datetime, prev: dict | None, cur: dict, cfg: dict) -> list[str]:
    """prev/cur = {"date","time","imp","clk","cost","locked":[...], "bizmoney":int|None}"""
    alerts = []
    th = cfg.get("thresholds", {})
    if cur.get("locked"):
        alerts.append("광고그룹 일시중지 상태: " + ", ".join(cur["locked"]))
    bm = cur.get("bizmoney")
    if bm is not None and bm < th.get("bizmoney_min", 30000):
        alerts.append(f"비즈머니 부족: {bm:,}원 (기준 {th.get('bizmoney_min', 30000):,}원)")
    budget = cfg.get("daily_budget") or 0
    hours = hours_for(now, cfg["schedule"])
    if budget and cur["cost"] >= budget * 0.9 and any(h > now.hour for h in hours):
        alerts.append(f"일예산 조기 소진: 오늘 {cur['cost']:,}원 / 예산 {budget:,}원 — 남은 광고 시간에 노출 안 될 수 있음")
    if prev and prev.get("date") == cur["date"]:
        gap_h = (datetime.fromisoformat(cur["time"]) - datetime.fromisoformat(prev["time"])).total_seconds() / 3600
        d_imp, d_cost = cur["imp"] - prev["imp"], cur["cost"] - prev["cost"]
        # 통계 반영 지연을 감안해 '직전 구간'의 시각들로 판단
        span = {(datetime.fromisoformat(prev["time"]) + timedelta(hours=i)).hour for i in range(max(1, round(gap_h)))}
        lag = cfg.get("stats_lag_hours", 1)
        on = span & hours
        if on and d_imp == 0 and gap_h >= 1 and all(h + lag <= now.hour for h in on):
            alerts.append(f"광고 꺼짐 의심: 광고 시간({sorted(on)}시)인데 지난 {gap_h:.0f}시간 노출 0")
        if not on and d_cost > th.get("offhour_cost_max", 0) and all(
                (h - lag) % 24 not in hours for h in span):
            alerts.append(f"설정 밖 시간 과금: {sorted(span)}시에 {d_cost:,}원 사용")
    return alerts


# ---------------------------------------------------------------- 수집

def collect(api: Api, cfg: dict) -> dict:
    now = datetime.now()
    groups = api.get("/ncc/adgroups")
    want = cfg.get("adgroup_names") or []
    groups = [g for g in groups if not want or g.get("name") in want]
    if not groups:
        raise RuntimeError("감시할 광고그룹이 없음 — ad_config.json 의 adgroup_names 확인")
    ids = [g["nccAdgroupId"] for g in groups]
    day = now.strftime("%Y-%m-%d")
    st = api.get("/stats", {"ids": ids, "fields": '["impCnt","clkCnt","salesAmt"]',
                            "timeRange": json.dumps({"since": day, "until": day})})
    rows = st.get("data", st) if isinstance(st, dict) else st
    tot = {"imp": 0, "clk": 0, "cost": 0}
    for r in rows or []:
        tot["imp"] += int(r.get("impCnt") or 0)
        tot["clk"] += int(r.get("clkCnt") or 0)
        tot["cost"] += int(round(float(r.get("salesAmt") or 0)))
    try:
        b = api.get("/billing/bizmoney")
        bm = int(b.get("bizmoney", 0)) if isinstance(b, dict) else None
    except Exception:
        bm = None
    return {"date": day, "time": now.isoformat(timespec="minutes"), **tot,
            "locked": [g.get("name", g["nccAdgroupId"]) for g in groups if g.get("userLock")],
            "status": {g.get("name", ""): g.get("status", "") for g in groups},
            "bizmoney": bm}


def notify(title: str, body: str, cfg: dict) -> None:
    print(f"\n[알림] {title}\n{body}")
    if os.name == "nt" and cfg.get("popup", True):  # 윈도 화면 팝업
        subprocess.run(["msg", "*", "/TIME:3600", f"{title}\n{body}"[:250]], check=False)


def main(argv=None) -> int:
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    cfg = json.loads((BASE / "ad_config.json").read_text(encoding="utf-8"))
    kpath = BASE / "keys.json"
    if not kpath.exists():
        print("keys.json 이 없습니다. keys.example.json 을 복사해 키 3개를 넣으세요.")
        return 2
    api = Api(json.loads(kpath.read_text(encoding="utf-8")))
    HIST.mkdir(exist_ok=True)
    snap_path = HIST / "ad_last.json"
    prev = json.loads(snap_path.read_text(encoding="utf-8")) if snap_path.exists() else None
    now = datetime.now()
    try:
        cur = collect(api, cfg)
        alerts = evaluate(now, prev, cur, cfg)
    except Exception as e:
        cur, alerts = None, [f"API 조회 실패: {e}"]
    if cur:
        snap_path.write_text(json.dumps(cur, ensure_ascii=False), encoding="utf-8")
        d = (lambda k: cur[k] - prev[k] if prev and prev.get("date") == cur["date"] else "")
        log = HIST / "ad_monitor.csv"
        new = not log.exists()
        with log.open("a", newline="", encoding="utf-8-sig") as f:
            w = csv.writer(f)
            if new:
                w.writerow(["시각", "광고시간", "오늘노출", "오늘클릭", "오늘비용", "구간노출", "구간클릭", "구간비용", "비즈머니", "이상"])
            w.writerow([cur["time"], "Y" if now.hour in hours_for(now, cfg["schedule"]) else "",
                        cur["imp"], cur["clk"], cur["cost"], d("imp"), d("clk"), d("cost"),
                        "" if cur["bizmoney"] is None else cur["bizmoney"], " / ".join(alerts)])
        bm_txt = "확인 불가" if cur["bizmoney"] is None else f"{cur['bizmoney']:,}원"
        print(f"[{cur['time']}] 오늘 노출 {cur['imp']:,} · 클릭 {cur['clk']:,} · 비용 {cur['cost']:,}원"
              f" · 비즈머니 {bm_txt}")
    if alerts:
        notify("네이버 광고 이상", "\n".join("- " + a for a in alerts), cfg)
    else:
        print("이상 없음")
    return 1 if alerts else 0


if __name__ == "__main__":
    raise SystemExit(main())
