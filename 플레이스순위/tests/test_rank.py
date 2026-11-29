"""오프라인 검증: 순수 로직 + 가짜 네이버 화면으로 브라우저 수집까지. 실행: python tests/test_rank.py"""
import json, os, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import rank

def test_logic():
    t = {"name": "춘천명품닭갈비", "place_id": "", "address_hint": "배방로14번길"}
    items = [{"id": "1", "name": "A", "is_ad": True}, {"id": "9", "name": "춘천명품 닭갈비", "is_ad": True},
             {"id": "2", "name": "B", "is_ad": False}, {"id": "9", "name": "춘천명품닭갈비", "is_ad": False}]
    r = rank.rank_target(items, t)
    assert (r["exposed_rank"], r["ad_rank"], r["organic_rank"], r["ad_slots"]) == (2, 2, 2, 2), r
    assert r["top1"] == "B"
    # 다른 지점(주소 불일치)은 제외
    assert not rank.is_target({"name": "춘천명품닭갈비", "address": "강원 춘천시 ..."}, t)
    assert rank.is_target({"id": "9", "name": "x"}, {"place_id": "9"})
    pts = rank.build_points({"anchor": {"lat": 36.77, "lng": 127.05}, "ring_km": [0, 1]})
    assert len(pts) == 5
    la, ln = rank.offset_point(36.77, 127.05, 1, 0)
    assert abs((la - 36.77) * 110.574 - 1) < 0.01
    found, lists = {}, []
    rank.walk_json({"data": {"businesses": {"items": [{"id": "1234567", "name": "춘천명품닭갈비", "x": "127.05", "y": "36.77",
                     "roadAddress": "충남 아산시 배방읍 배방로14번길 26"}, {"id": "22222", "name": "b"}, {"id": "33333", "name": "c"}]}}}, found, lists)
    assert found["1234567"]["address"].endswith("26") and len(lists) == 1
    assert rank.first_xy({"5": {"x": "127.1", "y": "36.8"}, "6": {"x": "1", "y": "2"}}, [[{"id": "6"}]], ["5"]) == (36.8, 127.1)
    assert len(rank.build_points({"anchor": {"lat": 1, "lng": 2}, "ring_km": [0],
               "named_points": [{"label": "x", "search": "y"}]})) == 1  # 좌표 미확정 지점은 측정 제외
    print("logic OK")

def test_real_state():
    """2026-11-29 실제 네이버 응답(가게 좌표, '배방닭갈비') — 춘천명품닭갈비 자연 4위."""
    st = json.loads((Path(__file__).parent / "fixtures" / "real_state_baebang.json").read_text(encoding="utf-8"))
    items, total = rank.parse_state(st)
    r = rank.rank_target(items, {"name": "춘천명품닭갈비", "place_id": "1124086551"})
    assert len(items) == 10 and total == 33 and r["organic_rank"] == 4 and r["exposed_rank"] == 4, r
    assert rank.parse_state({"ROOT_QUERY": {}}) == ([], 0)
    print("real-state OK")

def test_browser():
    from playwright.sync_api import sync_playwright
    html = (Path(__file__).parent / "fixtures" / "place_list.html").read_text(encoding="utf-8")
    api = {"data": {"businesses": {"items": [
        {"id": "1234567", "name": "춘천명품닭갈비", "x": "127.0531", "y": "36.7741", "roadAddress": "충남 아산시 배방읍 배방로14번길 26"},
        {"id": "222222", "name": "춘천원조닭갈비"}, {"id": "333333", "name": "일미닭갈비파전 호서대점"}]}}}
    cfg = {"target": {"name": "춘천명품닭갈비", "place_id": "", "address_hint": "배방로14번길"}, "max_pages": 2}
    with sync_playwright() as pw:
        b = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH") or None)
        ctx = rank.new_context(b, pw, 36.774, 127.053)
        ctx.route("https://m.place.naver.com/**", lambda r: r.fulfill(body=html, content_type="text/html; charset=utf-8"))
        ctx.route("https://pcmap-api.place.naver.com/**", lambda r: r.fulfill(json=api, headers={"access-control-allow-origin": "*"}))
        r = rank.check_point(ctx, "배방닭갈비", {"label": "t", "lat": 36.774, "lng": 127.053}, cfg)
        b.close()
    print({k: r[k] for k in ("exposed_rank", "ad_rank", "organic_rank", "total_seen", "ad_slots", "top1", "source")}, r["_target_xy"])
    assert r["ad_rank"] == 2 and r["exposed_rank"] == 2
    assert r["organic_rank"] == 28, r["organic_rank"]
    assert r["total_seen"] == 2 + 44 and r["ad_slots"] == 2
    assert r["_target_xy"] == (36.7741, 127.0531)
    print("browser OK")

if __name__ == "__main__":
    test_logic(); test_real_state(); test_browser(); print("ALL PASS")
