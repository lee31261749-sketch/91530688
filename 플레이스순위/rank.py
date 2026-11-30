"""네이버 플레이스 GPS 위치별 순위 측정기 (엔진 · 담당: Claude)

사용법 (Windows):  run.bat            ← 처음엔 setup.bat 먼저
         직접:      python rank.py [--config config.json] [--headed] [--once-point 0]

동작 개요
1) 모바일(iPhone) 브라우저로 위장 + GPS(geolocation)를 측정 지점 좌표로 설정
2) m.place.naver.com/restaurant/list?query=키워드&x=경도&y=위도 를 연다
3) 목록을 끝까지 스크롤(+다음 페이지)하며 화면 순서대로 업체를 수집
   - '광고' 표시가 붙은 칸과 일반(자연) 칸을 따로 센다
4) 내 가게(place_id 또는 상호)를 찾아 '광고 포함 노출 위치' / '자연 순위'를 기록
5) history/ranks.csv 에 누적, history/latest.json 에 최신 결과 저장

결과 해석
- exposed_rank : 사용자가 스크롤하며 보는 실제 위치(광고 칸 포함). 1이면 맨 위.
- organic_rank : 광고를 뺀 순수 검색 순위. 광고를 끄면 이 순위가 된다.
- ad_rank      : 광고 칸으로 노출된 위치(광고 집행 중일 때). 없으면 빈칸.
"""
from __future__ import annotations

import argparse
import csv
import json
import math
import os
import random
import re
import sys
import time
from datetime import datetime
from pathlib import Path
from urllib.parse import quote

BASE = Path(__file__).resolve().parent
HIST = BASE / "history"
CSV_FIELDS = [
    "checked_at", "keyword", "point", "lat", "lng", "status",
    "exposed_rank", "organic_rank", "ad_rank", "total_seen", "ad_slots",
    "place_id", "name", "top1", "top2", "top3", "source", "error",
]

LIST_URL = "https://m.place.naver.com/restaurant/list?query={q}&x={lng}&y={lat}&entry=pll"
SEARCH_URL = "https://m.place.naver.com/place/list?query={q}&x={lng}&y={lat}&entry=pll"

# ---------------------------------------------------------------- 순수 로직(테스트 대상)

def offset_point(lat: float, lng: float, north_km: float, east_km: float) -> tuple[float, float]:
    dlat = north_km / 110.574
    dlng = east_km / (111.320 * math.cos(math.radians(lat)))
    return round(lat + dlat, 6), round(lng + dlng, 6)


def build_points(cfg: dict, center: tuple[float, float] | None = None, center_label: str = "") -> list[dict]:
    """center(가게 좌표)가 있으면 가게 기준 링, 없으면 anchor 기준 링 + named_points."""
    if center:
        lat, lng, base = center[0], center[1], center_label or "가게"
    else:
        a = cfg["anchor"]
        lat, lng, base = a["lat"], a["lng"], a.get("label", "기준점")
    pts = []
    for km in cfg.get("ring_km", [0]):
        if km == 0:
            pts.append({"label": f"{base} 0km", "lat": lat, "lng": lng})
            continue
        for d, n, e in (("북", km, 0), ("동", 0, km), ("남", -km, 0), ("서", 0, -km)):
            la, ln = offset_point(lat, lng, n, e)
            pts.append({"label": f"{base} {d}{km}km", "lat": la, "lng": ln})
    pts.extend(p for p in cfg.get("named_points", []) if p.get("lat") and p.get("lng"))
    return pts


def norm(s: str) -> str:
    return re.sub(r"[\s·\-_()\[\]]", "", s or "").lower()


def is_target(item: dict, target: dict) -> bool:
    pid = str(target.get("place_id") or "").strip()
    if pid:
        return str(item.get("id")) == pid
    name = norm(target.get("name", ""))
    if not name or name not in norm(item.get("name", "")):
        return False
    hint = norm(target.get("address_hint", ""))
    addr = norm(item.get("address", ""))
    return not (hint and addr and hint not in addr)  # 주소를 알면 지점까지 확인


def rank_target(items: list[dict], target: dict) -> dict:
    """items: 화면 순서 [{id,name,is_ad,...}] → 순위 계산."""
    out = {"exposed_rank": None, "organic_rank": None, "ad_rank": None,
           "place_id": "", "name": "", "total_seen": len(items),
           "ad_slots": sum(1 for i in items if i.get("is_ad"))}
    organic = 0
    for pos, it in enumerate(items, 1):
        if not it.get("is_ad"):
            organic += 1
        if not is_target(it, target):
            continue
        out["place_id"] = out["place_id"] or str(it.get("id", ""))
        out["name"] = out["name"] or it.get("name", "")
        if out["exposed_rank"] is None:
            out["exposed_rank"] = pos
        if it.get("is_ad"):
            out["ad_rank"] = out["ad_rank"] or pos
        elif out["organic_rank"] is None:
            out["organic_rank"] = organic
    tops = [i.get("name", "") for i in items if not i.get("is_ad")][:3]
    for k, nm in zip(("top1", "top2", "top3"), tops + ["", "", ""]):
        out[k] = nm
    return out


def walk_json(obj, found: dict, lists: list) -> None:
    """GraphQL 응답에서 업체 정보(id,name,x,y,주소)와 업체 배열을 재귀 수집."""
    if isinstance(obj, dict):
        pid, name = obj.get("id"), obj.get("name")
        if pid and name and re.fullmatch(r"\d{5,}", str(pid)):
            rec = found.setdefault(str(pid), {})
            rec["name"] = name
            for k_src, k_dst in (("x", "x"), ("y", "y"), ("roadAddress", "address"),
                                 ("address", "address"), ("category", "category")):
                if obj.get(k_src) and not rec.get(k_dst):
                    rec[k_dst] = obj[k_src]
        for v in obj.values():
            walk_json(v, found, lists)
    elif isinstance(obj, list):
        biz = [o for o in obj if isinstance(o, dict) and o.get("id") and o.get("name")]
        if len(biz) >= 3:
            lists.append([{"id": str(o["id"]), "name": o["name"],
                           "is_ad": bool(o.get("adId") or o.get("isAdItem") or o.get("adDescription"))}
                          for o in biz])
        for v in obj:
            walk_json(v, found, lists)


# ---------------------------------------------------------------- 빠른 방식(기본): 페이지에 실린 첫 화면 데이터

UA = ("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 "
      "(KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1")


class Captcha(Exception):
    pass


def fetch_state(url: str) -> dict:
    """m.place 페이지의 window.__APOLLO_STATE__(첫 화면 데이터)를 받아온다."""
    from urllib.request import Request, urlopen
    req = Request(url, headers={"User-Agent": UA, "Accept-Language": "ko-KR,ko;q=0.9",
                                "Referer": "https://m.place.naver.com/"})
    html = urlopen(req, timeout=20).read().decode("utf-8", "replace")
    m = re.search(r"window\.__APOLLO_STATE__\s*=\s*(\{.*?\});\s*\n", html, re.S)
    if not m:
        if "captcha" in html[:3000].lower():
            raise Captcha("네이버 자동입력 방지(캡차) — 잠시 후 다시")
        raise ValueError("페이지 구조 변경: __APOLLO_STATE__ 없음")
    return json.loads(m.group(1))


def parse_state(st: dict) -> tuple[list[dict], int]:
    """Apollo 상태 → 화면 순서 목록(광고 칸 먼저, 그다음 자연 목록), 전체 결과 수."""
    def deref(o):
        return st.get(o["__ref"], {}) if isinstance(o, dict) and "__ref" in o else o

    def item(o, ad):
        o = deref(o)
        return {"id": str(o.get("id", "")), "name": o.get("name", ""), "is_ad": ad,
                "address": " ".join(x for x in (o.get("roadAddress"), o.get("address")) if x),
                "x": o.get("x"), "y": o.get("y"), "distance": o.get("distance", "")}

    best = None
    for k, v in st.get("ROOT_QUERY", {}).items():
        if not k.startswith("placeList") or not isinstance(v, dict):
            continue
        biz = deref(v.get("businesses")) or {}
        if best is None or len(biz.get("items") or []) > len(best[1].get("items") or []):
            ads = next((deref(a) for kk, a in v.items() if kk.startswith("adBusinesses")), {}) or {}
            best = (ads, biz)
    if not best:
        return [], 0
    ads, biz = best
    items = [item(a, True) for a in ads.get("items") or []] + [item(b, False) for b in biz.get("items") or []]
    return [i for i in items if i["id"]], int(biz.get("total") or 0)


def check_point_fast(keyword: str, point: dict, cfg: dict) -> dict:
    st = fetch_state(LIST_URL.format(q=quote(keyword), lng=point["lng"], lat=point["lat"]))
    items, total = parse_state(st)
    res = rank_target(items, cfg["target"])
    res["source"], res["_items"], res["total_results"] = "fast", items, total
    tgt = next((i for i in items if str(i["id"]) == res["place_id"]), None)
    res["_target_xy"] = (float(tgt["y"]), float(tgt["x"])) if tgt and tgt.get("x") else None
    return res


def resolve_fast(query: str, near: dict) -> tuple[float, float] | None:
    st = fetch_state(SEARCH_URL.format(q=quote(query), lng=near["lng"], lat=near["lat"]))
    items, _ = parse_state(st)
    for i in items:
        if i.get("x") and i.get("y"):
            return round(float(i["y"]), 6), round(float(i["x"]), 6)
    return None


# ---------------------------------------------------------------- 브라우저(대체 방식: mode="browser")

DOM_JS = r"""
() => {
  const re = /\/(?:restaurant|place|cafe|hairshop|hospital|accommodation)\/(\d+)/;
  const link = li => [...li.querySelectorAll('a[href]')].find(a => re.test(a.getAttribute('href')));
  const out = [];
  for (const li of document.querySelectorAll('li')) {
    const a = link(li); if (!a) continue;
    const up = li.parentElement && li.parentElement.closest('li');
    if (up && link(up)) continue;                       // 중첩 li 제외(바깥 칸만)
    const id = a.getAttribute('href').match(re)[1];
    const text = (li.innerText || '').trim();
    const isAd = [...li.querySelectorAll('span,em,i,strong,div,svg')].some(e => (e.textContent || '').trim() === '광고')
      || !!li.querySelector('[class*="ad_badge" i],[class*="adBadge" i],[aria-label="광고"],[data-ad],[data-ad-id]');
    const nameEl = li.querySelector('span.TYaxT, span.place_bluelink, .place_bluelink, [class*="name" i]');
    let name = (nameEl && nameEl.innerText || '').trim();
    if (!name) name = text.split('\n').map(s => s.trim()).find(s => s && s !== '광고') || '';
    out.push({ id, name, is_ad: isAd });
  }
  return out;
}
"""

SCROLL_JS = r"""
() => {
  const c = document.querySelector('#_list_scroll_container') ||
            [...document.querySelectorAll('div')].find(d => d.scrollHeight > d.clientHeight + 200 &&
              /(auto|scroll)/.test(getComputedStyle(d).overflowY)) || document.scrollingElement;
  c.scrollTop = c.scrollHeight; window.scrollTo(0, document.body.scrollHeight);
  return document.querySelectorAll('li').length;
}
"""

NEXT_PAGE_SELECTORS = ['a:has-text("다음페이지")', 'a[aria-label*="다음"]', 'button:has-text("다음")']


def first_xy(found: dict, lists: list, dom_ids: list[str]) -> tuple[float, float] | None:
    """검색 결과 1순위 장소의 (위도, 경도). 화면 순서 우선, 없으면 API 배열 순서."""
    order = dom_ids + [i["id"] for lst in lists for i in lst]
    for pid in order:
        info = found.get(str(pid), {})
        if info.get("x") and info.get("y"):
            return round(float(info["y"]), 6), round(float(info["x"]), 6)
    return None


def resolve_named_points(browser, pw, cfg: dict) -> None:  # browser=None 이면 빠른 방식
    """named_points 중 좌표 없이 search(장소명)만 있는 것을 네이버 검색으로 좌표 확정.
    결과는 history/points_cache.json 에 저장해 다음부터는 다시 찾지 않는다."""
    cache_path = HIST / "points_cache.json"
    try:
        cache = json.loads(cache_path.read_text(encoding="utf-8"))
    except Exception:
        cache = {}
    a = cfg["anchor"]
    for p in cfg.get("named_points", []):
        if p.get("lat") and p.get("lng"):
            continue
        q = p.get("search") or p["label"]
        if q in cache:
            p["lat"], p["lng"] = cache[q]
            continue
        if browser is None:
            try:
                xy = resolve_fast(q, a)
            except Exception:
                xy = None
            if xy:
                p["lat"], p["lng"] = xy
                cache[q] = list(xy)
                print(f"  ↳ '{p['label']}' 좌표 확인 {xy}")
            else:
                print(f"  ↳ '{p['label']}' 좌표를 찾지 못해 제외 — config.json 에 lat/lng 직접 입력 필요")
            time.sleep(random.uniform(*cfg.get("delay_sec", [3, 6])))
            continue
        found, lists = {}, []
        ctx = new_context(browser, pw, a["lat"], a["lng"])
        page = ctx.new_page()

        def on_resp(r):
            try:
                if "graphql" in r.url or "json" in (r.headers.get("content-type") or ""):
                    walk_json(r.json(), found, lists)
            except Exception:
                pass
        page.on("response", on_resp)
        try:
            page.goto(SEARCH_URL.format(q=quote(q), lng=a["lng"], lat=a["lat"]),
                      wait_until="domcontentloaded", timeout=30000)
            page.wait_for_timeout(3000)
            xy = first_xy(found, lists, [i["id"] for i in page.evaluate(DOM_JS)])
        except Exception:
            xy = None
        finally:
            ctx.close()
        if xy:
            p["lat"], p["lng"] = xy
            cache[q] = list(xy)
            print(f"  ↳ '{p['label']}' 좌표 확인 {xy}")
        else:
            print(f"  ↳ '{p['label']}' 좌표를 찾지 못해 제외 — config.json 에 lat/lng 직접 입력 필요")
        time.sleep(random.uniform(*cfg.get("delay_sec", [3, 6])))
    HIST.mkdir(exist_ok=True)
    cache_path.write_text(json.dumps(cache, ensure_ascii=False, indent=1), encoding="utf-8")


def new_context(browser, pw, lat, lng):
    dev = dict(pw.devices["iPhone 13"])
    dev.pop("default_browser_type", None)
    return browser.new_context(**dev, locale="ko-KR", timezone_id="Asia/Seoul",
                               geolocation={"latitude": lat, "longitude": lng},
                               permissions=["geolocation"])


def collect_page(page, max_scrolls=25) -> list[dict]:
    stable, last = 0, -1
    for _ in range(max_scrolls):
        page.evaluate(SCROLL_JS)
        page.wait_for_timeout(700)
        n = len(page.evaluate(DOM_JS))
        stable = stable + 1 if n == last else 0
        last = n
        if stable >= 2:
            break
    return page.evaluate(DOM_JS)


def check_point(context, keyword: str, point: dict, cfg: dict, shot: Path | None = None) -> dict:
    found, lists = {}, []

    def on_resp(r):
        try:
            if "graphql" in r.url or "json" in (r.headers.get("content-type") or ""):
                walk_json(r.json(), found, lists)
        except Exception:
            pass

    page = context.new_page()
    page.on("response", on_resp)
    url = LIST_URL.format(q=quote(keyword), lng=point["lng"], lat=point["lat"])
    page.goto(url, wait_until="domcontentloaded", timeout=30000)
    try:
        page.wait_for_selector("li a[href]", timeout=15000)
    except Exception:
        pass
    items, seen_keys = [], set()
    for _ in range(max(1, int(cfg.get("max_pages", 1)))):
        for it in collect_page(page):
            if (it["id"], it["is_ad"]) in seen_keys:
                continue
            seen_keys.add((it["id"], it["is_ad"]))
            items.append(it)
        nxt = None
        for sel in NEXT_PAGE_SELECTORS:
            loc = page.locator(sel)
            if loc.count() and loc.first.is_enabled():
                nxt = loc.first
                break
        if not nxt:
            break
        before = page.evaluate(DOM_JS)
        nxt.click()
        page.wait_for_timeout(1500)
        if page.evaluate(DOM_JS) == before:
            break
    source = "dom"
    if not items and lists:                       # 화면 구조가 바뀌었을 때 API 순서로 대체
        items, source = max(lists, key=len), "api"
    for it in items:                              # API 정보로 이름·주소 보강
        info = found.get(it["id"], {})
        it["name"] = info.get("name") or it["name"]
        it["address"] = info.get("address", "")
        it["x"], it["y"] = info.get("x"), info.get("y")
    if shot:
        page.screenshot(path=str(shot), full_page=False)
    page.close()
    res = rank_target(items, cfg["target"])
    res["source"] = source
    tgt = next((i for i in items if str(i["id"]) == res["place_id"]), None)
    res["_target_xy"] = (float(tgt["y"]), float(tgt["x"])) if tgt and tgt.get("x") and tgt.get("y") else None
    res["_items"] = items
    return res


# ---------------------------------------------------------------- 실행

def fmt(v):
    return "-" if v in (None, "") else str(v)


def append_csv(rows: list[dict]) -> Path:
    HIST.mkdir(exist_ok=True)
    path = HIST / "ranks.csv"
    new = not path.exists()
    with path.open("a", newline="", encoding="utf-8-sig") as f:
        w = csv.DictWriter(f, fieldnames=CSV_FIELDS, extrasaction="ignore")
        if new:
            w.writeheader()
        w.writerows(rows)
    return path


def main(argv=None) -> int:
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    ap = argparse.ArgumentParser(description="네이버 플레이스 GPS 순위 측정")
    ap.add_argument("--config", default=str(BASE / "config.json"))
    ap.add_argument("--headed", action="store_true", help="브라우저 창을 띄워서 보기")
    ap.add_argument("--once-point", type=int, default=None, help="지점 하나만(번호) 측정")
    args = ap.parse_args(argv)
    cfg = json.loads(Path(args.config).read_text(encoding="utf-8"))

    fast = os.environ.get("RANK_MODE", cfg.get("mode", "fast")) != "browser" and not args.headed
    now = (datetime.utcnow() + __import__("datetime").timedelta(hours=9)).strftime("%Y-%m-%d %H:%M")  # 한국시간
    rows, latest = [], []
    pw_cm = browser = pw = None
    if not fast:
        from playwright.sync_api import sync_playwright
        pw_cm = sync_playwright()
        pw = pw_cm.__enter__()
        browser = pw.chromium.launch(headless=cfg.get("headless", True) and not args.headed,
                                     executable_path=os.environ.get("CHROMIUM_PATH") or None)

    def measure(kw, p, idx):
        if fast:
            return check_point_fast(kw, p, cfg)
        ctx = new_context(browser, pw, p["lat"], p["lng"])
        shot = None
        if cfg.get("screenshot"):
            (HIST / "shots").mkdir(parents=True, exist_ok=True)
            shot = HIST / "shots" / f"{datetime.now():%Y%m%d_%H%M}_{kw}_{idx:02d}.png"
        try:
            return check_point(ctx, kw, p, cfg, shot)
        finally:
            ctx.close()

    try:
        center = None
        resolve_named_points(browser, pw, cfg)
        points = build_points(cfg)
        for kw in cfg["keywords"]:
            print(f"\n[{now}] 키워드 '{kw}'  (대상: {cfg['target'].get('place_id') or cfg['target']['name']})"
                  f"  방식: {'빠른(첫 화면 10위까지)' if fast else '브라우저'}")
            print(f"{'지점':<20}{'노출':>5}{'자연':>5}{'광고칸':>6}{'수집':>5}  1위")
            idx = 0
            while idx < len(points):
                if args.once_point is not None and idx != args.once_point:
                    idx += 1
                    continue
                p = points[idx]
                try:
                    r = measure(kw, p, idx)
                    r["status"] = "found" if r["exposed_rank"] else ("not_found" if r["total_seen"] else "empty")
                except Exception as e:  # 한 지점 실패가 전체를 멈추지 않게
                    r = {"status": "captcha" if isinstance(e, Captcha) else "error",
                         "error": str(e).splitlines()[0][:160], "total_seen": 0}
                # 가게 실제 좌표를 알게 되면 링을 가게 기준으로 다시 잡는다(설정에 이미 가게 좌표면 생략)
                if (center is None and r.get("_target_xy") and args.once_point is None
                        and not cfg["anchor"].get("is_store")):
                    center = r["_target_xy"]
                    points = points[:idx + 1] + build_points(cfg, center, "가게")
                    print(f"  ↳ 가게 좌표 확인 {center} — 이후 지점은 가게 기준으로 측정")
                row = {"checked_at": now, "keyword": kw, "point": p["label"],
                       "lat": p["lat"], "lng": p["lng"], **{k: r.get(k) for k in CSV_FIELDS if k in r}}
                rows.append(row)
                latest.append({**row, "list": [{k: i.get(k) for k in ("id", "name", "is_ad", "distance")}
                                               for i in r.get("_items", [])][:60]})
                out = (lambda v: f">{r['total_seen']}" if r.get("status") == "not_found" and v is None else fmt(v))
                print(f"{p['label']:<20}{out(r.get('exposed_rank')):>5}{out(r.get('organic_rank')):>5}"
                      f"{fmt(r.get('ad_rank')):>6}{fmt(r.get('total_seen')):>5}  {r.get('top1') or r.get('error', '')}")
                idx += 1
                if idx < len(points):
                    time.sleep(random.uniform(*cfg.get("delay_sec", [3, 6])))
    finally:
        if browser:
            browser.close()
            pw_cm.__exit__(None, None, None)
    path = append_csv(rows)
    (HIST / "latest.json").write_text(json.dumps(latest, ensure_ascii=False, indent=1), encoding="utf-8")
    found = [r for r in rows if r.get("exposed_rank")]
    if found:
        best = min(found, key=lambda r: r["exposed_rank"])
        print(f"\n요약: {len(found)}/{len(rows)}개 지점에서 노출. 최고 {best['exposed_rank']}위 ({best['point']})."
              f"  맨 위(1위) 지점 수: {sum(1 for r in found if r['exposed_rank'] == 1)}")
    elif rows and all(r.get("status") == "error" for r in rows):
        print("\n요약: 모든 지점 접속 실패 — 인터넷 연결/네이버 차단 여부 확인 (--headed 로 화면 확인)")
    else:
        print("\n요약: 대상 가게를 찾지 못함 — config.json 의 target(name/place_id) 확인")
    print(f"기록: {path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
