ARCHITECTURE.md 를 읽어라. 담당: index.html, styles.css, app.js 만 생성 (data/ 는 건드리지 마라).
데이터는 globalThis.BANK (data/units.js 에 형식 예시). 아직 문제 데이터가 비어 있을 수 있으니, 개발 중 확인용으로 app.js 안에서 BANK.problems 가 비면 "문제 데이터 없음" 안내를 보여라.

요구사항 (화면을 크게 쓰는 학습앱):
1. 전체 폭 사용(max-width 없음, 1080px 이상에선 좌측 사이드바 220px + 본문). 기본 글자 20px, 문제 본문 22px. 그림은 본문 폭의 최대 520px 로 크게.
2. 사이드바: 단원 1~5 목록(클릭 시 해당 단원), 상단에 "전체 난도" 토글 [기본][실력][최상위] — 누르면 모든 카드가 그 레벨로 바뀜.
3. 문제 카드 = 한 (unit, topic). 카드 머리에 토픽명 + 레벨 버튼 3개(매스마스터처럼 눌러서 그 카드만 난도 변경, 현재 레벨 강조: 기본 초록, 실력 파랑, 최상위 빨강).
4. 카드 본문: 문제(q, innerHTML), figure SVG, 5지선다 버튼 ①~⑤ (크게, 2열 또는 1열).
5. 보기를 클릭하면: 정답이면 초록 ✔, 오답이면 빨강 ✘ + 정답 표시. 그리고 "풀이보기" 패널이 자동으로 펼쳐짐: steps 를 번호 매긴 단계로 하나씩 표시("다음 단계" 버튼, "전체 보기" 버튼), figureSol 이 있으면 함께 표시. 다시 풀기 버튼.
6. 상단바: 제목 "까까 최상위 수학 · 중1 2학기", 맞힌 수/푼 수, [PDF 다운로드] 버튼.
7. PDF 다운로드: 모달에서 범위(현재 단원/전체)와 "해설 포함" 체크 선택 → 인쇄용 레이아웃(A4, 카드 page-break-inside: avoid, 버튼·사이드바 숨김, 보기 ①~⑤ 텍스트로, 해설 포함이면 문제 뒤에 '정답 및 풀이' 섹션) 생성 후 window.print().
8. 선택 상태(레벨, 푼 결과)는 localStorage 에 저장.
9. 접근성: 버튼은 <button>, 정답/오답은 색 + 기호 둘 다, 키보드 1~5 로 보기 선택(포커스된 카드).
10. 외부 폰트·CDN 금지. 시스템 한글 폰트("Malgun Gothic", "Apple SD Gothic Neo", sans-serif).
index.html 은 data/units.js, data/geometry.js, data/solid-stats.js, app.js 순서로 <script src> 로드 (없는 파일이어도 에러로 멈추지 않게 app.js 는 마지막).
