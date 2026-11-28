ARCHITECTURE.md 의 "v2: 랜덤 생성기" 절과 data/engine.js 를 읽어라. 담당: index.html, app.js, styles.css 만 수정 (data/ 는 건드리지 마라).
목표: 정적 BANK.problems 대신 생성기로 무한 랜덤 문제를 푼다.
1. index.html 스크립트 순서: data/units.js, data/engine.js, data/gen-u1.js … data/gen-u5.js, app.js. (geometry.js, solid-stats.js 는 로드하지 않음)
2. 카드 = (unit, topic). 레벨별 생성기는 BANK.generators 에서 찾는다. 카드 상태 = {level, seed}. 문제는 BANK.make(genId, seed) 로 만든다.
3. 각 카드 머리에 [🔀 새 문제] 버튼: 새 랜덤 시드(0~2^31)로 같은 레벨의 새 변형. 문제 번호 옆에 작은 글씨 "변형 #시드".
   레벨 버튼을 누르면 그 레벨 생성기로 (시드 유지 또는 새 시드) 문제가 바뀐다.
4. 사이드바에 [🔀 전체 새로 섞기] 버튼: 보이는 카드 전부 새 시드.
5. 결과 기록 키는 문제 id(= genId#seed). 맞힌 수/푼 수는 지금처럼. localStorage 에 카드별 {level, seed} 저장 → 새로고침해도 같은 문제.
6. PDF 는 현재 화면의 변형 그대로 인쇄(해설 포함 옵션 유지). 추가 옵션: "문항 수 늘리기" 숫자 입력(카드당 1~10개, 기본 1) — 2 이상이면 카드마다 새 시드로 그만큼 변형을 더 뽑아 인쇄.
7. 기존 기능(풀이 단계 보기, 키보드 1~5, 큰 화면, 정답/오답 표시)은 유지. 생성기가 아직 없으면(파일 없음) "문제 데이터 없음" 안내.
