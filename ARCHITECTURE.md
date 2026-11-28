# 까까 최상위 수학 — 중1 2학기 문제집 (계약서)

zero-dep 정적 웹앱. `index.html` 을 file:// 로 열어도 동작. PDF = `window.print()` + 인쇄용 CSS.

## 파일
| 파일 | 담당 |
|---|---|
| data/geometry.js (1~3단원) | agy-A |
| data/solid-stats.js (4~5단원) | agy-B |
| index.html, styles.css, app.js | copilot (GitHub) |
| tests/run.js | 팀장(Claude) |

로드 순서: data/units.js → data/geometry.js → data/solid-stats.js → app.js

## 데이터 계약
`data/units.js` 가 `globalThis.BANK = { units: [...], problems: [] }` 를 만든다(이미 있음).
각 데이터 파일은 `BANK.problems.push(...)` 만 한다.

```js
{
  id: "u1-t2-L3",        // 단원-토픽-레벨, 유일
  unit: 1,               // 1~5
  topic: "평행선의 성질", // 같은 unit+topic 에 L1·L2·L3 세 문제가 반드시 존재
  level: 1|2|3,          // 1 기본, 2 실력, 3 최상위
  q: "문제 본문(HTML 허용: <b>, <sup>, <sub>, <br>)",
  figure: "<svg viewBox='0 0 320 200' ...>...</svg>" | null, // 인라인 SVG 그림. 도형 문제는 필수
  choices: ["①내용","②",...],  // 정확히 5개, 번호기호 없이 내용만, 서로 다름
  answer: 0,             // 정답 인덱스 0~4
  steps: ["1단계 ...", "2단계 ...", ...], // 풀이과정 2~6단계, 마지막 단계에 정답 명시
  figureSol: "<svg ...>" | null  // (선택) 보조선 등 풀이용 그림
}
```

SVG 규칙: `viewBox` 필수, width/height 속성 없음, 색은 `currentColor`/`#1f6feb`(강조)/`#d73a49`(보조선)만, 글자는 `font-size='14'` 이상, 외부 리소스 금지.

## 단원 (2022 개정 중1 2학기) — 각 단원 4토픽 × 3레벨 = 12문제, 총 60문제
1. 기본 도형: 점·선·면/교점·교선 · 각(맞꼭지각) · 위치 관계(꼬인 위치) · 평행선의 성질(동위각·엇각)
2. 작도와 합동: 작도 순서 · 삼각형의 결정 조건 · 삼각형의 합동 조건(SSS·SAS·ASA) · 합동 활용(정삼각형/정사각형 응용)
3. 평면도형의 성질: 다각형의 대각선 수 · 내각/외각의 크기 · 부채꼴 호의 길이·넓이 · 중심각과 호·현의 관계
4. 입체도형의 성질: 다면체(면·모서리·꼭짓점) · 정다면체 · 회전체 · 겉넓이와 부피(기둥·뿔·구)
5. 자료의 정리와 해석: 대푯값(평균·중앙값·최빈값) · 줄기와 잎 그림/도수분포표 · 히스토그램/도수분포다각형 · 상대도수

## 레벨 기준
- L1 기본: 개념 한 개, 1~2단계 계산.
- L2 실력: 개념 2개 결합, 학교 시험 서술형 수준.
- L3 최상위: '최상위수학'급 심화 — 보조선·경우 나누기·역추론·다단계. 3단계 이상 풀이.

---
# v2: 랜덤 생성기 (문항당 300개 이상 변형)

정적 문제(data/geometry.js, data/solid-stats.js)는 **참고용 원본**이다. v2 에선 같은 60개 (unit, topic, level) 슬롯을 **생성기**로 바꾼다.

로드 순서: data/units.js → data/engine.js → data/gen-u1.js … data/gen-u5.js → app.js

```js
BANK.generators.push({
  id: "u1-t2-L3",            // 원본 문제 id 그대로
  unit: 1, topic: "각과 맞꼭지각", level: 3,   // 원본과 동일
  gen: function (R) {        // R = 시드 난수 도구 (engine.js)
    var a = R.int(30, 80), b = R.int(20, 70);   // 매개변수
    var ans = 180 - a - b;
    var m = R.mc(ans, [a + b, 180 - a, ans + 10, 90 - a], function (v) { return v + "°"; });
    return {
      q: "…" + a + "° …",            // 수치가 매개변수로 바뀜
      figure: "<svg viewBox=…>…</svg>",   // 매개변수 수치를 라벨로 표기. 각도/길이 비율도 대략 반영
      choices: m.choices, answer: m.answer,
      steps: ["…", "따라서 … = " + ans + "°이다. (정답 " + m.mark + ")"],
      figureSol: null
    };
  }
});
```

R 도구: `R.int(a,b)` 정수, `R.pick(arr)`, `R.shuffle(arr)`, `R.rand()`, `R.gcd`, `R.frac(n,d)` 기약분수 문자열,
`R.mc(정답, 오답후보[], fmt)` → `{choices, answer, mark}` (중복 제거·자동 섞기. 오답 후보는 '흔한 실수값'으로 5개 이상 넉넉히).

## 생성기 규칙
- **정답은 반드시 매개변수로 계산**한다(하드코딩 금지). 풀이 단계도 같은 값으로 문자열을 만든다.
- 매개변수 범위는 답이 깔끔하게(자연수 또는 간단한 분수, π 배수) 나오도록 **역으로 설계**한다. 예: 답을 먼저 뽑고 조건을 만든다.
- 조건이 불가능한 조합(삼각형 안 됨, 음수 각, 0 도수 등)은 만들지 않는다 — 범위로 막거나 재추첨 루프(최대 100회).
- **서로 다른 문제(q+figure 기준) 300개 이상**이 나와야 한다. 개념형(정다면체 설명, 작도 순서, 전개도 등)은 대상 도형·보기 문장·숫자 조합을 바꿔 최대한 늘리고, 정말 불가능하면 최소 40개 + 파일 상단 주석에 사유.
- 난도 유지: L1/L2/L3 는 원본 문제와 같은 사고 구조·단계 수.
- 그림: 원본 SVG 스타일 유지, 매개변수 값을 라벨로. 그림 속 수치 = 본문 수치.
- 같은 시드 → 같은 결과(Math.random 금지, R 만 사용).
