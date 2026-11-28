tasks/_common.md 와 ARCHITECTURE.md 를 읽어라.
담당: data/geometry.js 하나만 생성. 1·2·3단원, 각 단원 4토픽 × L1·L2·L3 = 36문제.
도형 문제는 모두 figure SVG 를 넣고, L3 는 가능하면 figureSol(보조선 그림)도 넣어라.
끝나면 `node -e "globalThis.BANK={problems:[]};require('./data/geometry.js');console.log(BANK.problems.length)"` 가 36 을 출력하는지 확인.
