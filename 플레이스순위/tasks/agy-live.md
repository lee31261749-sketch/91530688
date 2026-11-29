# Antigravity 작업지시서 — 실제 네이버로 검증·보정 (왕세모님 PC에서 실행)

클라우드에서는 네이버 접속이 막혀 있어, 엔진은 **가짜 화면(tests/fixtures)으로만** 검증됐다. 너는 PC에서 실제로 돌려 맞춰라.

1. `setup.bat` 실행 → `python rank.py --headed --once-point 0` 로 창을 띄워 확인.
   - 화면 목록과 출력(노출/자연/광고칸)이 일치하는지 눈으로 대조. 특히 **'광고' 칸을 광고로 잡는지**.
2. 어긋나면 `rank.py` 의 `DOM_JS`(목록 칸·상호·광고 판별), `SCROLL_JS`, `NEXT_PAGE_SELECTORS` 만 고쳐라.
   - 고치기 전에 실제 화면 HTML 을 `tests/fixtures/real_list.html` 로 저장(page.content())하고,
     `tests/test_rank.py` 에 그 파일로 순위를 확인하는 테스트를 추가해 재발 방지.
3. 내 가게 **place_id** 확인: 출력/`history/latest.json` 에서 '춘천명품닭갈비'(배방로14번길 26) id 를 찾아 `config.json` target.place_id 에 넣어라
   (같은 상호의 다른 지점과 혼동 방지).
4. `config.json` 의 `(대략)` 좌표(anchor, 배방역, 천안아산역)를 네이버 지도에서 실제 좌표로 고치고 라벨의 '(대략)' 삭제.
   왕세모님께 손님이 많이 오는 동네(아파트 단지·학교·역) 3~5곳을 물어 named_points 에 추가.
5. 위치가 정말 반영되는지 검증: 가게 0km 와 북3km 결과의 1위가 다른지 확인. 같다면 URL 파라미터(x,y)나
   geolocation 이 무시되는 것이므로, 네이버 지도 앱 웹(`m.map.naver.com`) 등 대안을 조사해 보고.
6. Windows 작업 스케줄러에 `run.bat auto` (인자가 있으면 pause 없이 종료)를 하루 2회(11:00, 17:00) 등록하는 방법을 README 에 추가.
7. 결과를 왕세모님께: 지점별 노출/자연 순위 표 + "광고를 꺼도 자연 순위로 1위가 되는 지점" 요약.
