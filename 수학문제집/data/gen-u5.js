// 5단원(자료의 정리와 해석) 랜덤 문제 생성기 (12개)
(function () {
  var BANK = globalThis.BANK;

  var TBL = "border-collapse:collapse;margin:14px auto;font-size:16px;text-align:center";
  var TH = "border:1px solid #cbd5e1;padding:6px 14px;background:#f8fafc";
  var TD = "border:1px solid #cbd5e1;padding:6px 14px";
  var TD_HEAD = "border:1px solid #cbd5e1;padding:6px 14px;background:#f8fafc";

  function sortNum(arr) {
    return arr.slice().sort(function (a, b) { return a - b; });
  }

  function sumArr(arr) {
    var s = 0;
    for (var i = 0; i < arr.length; i++) s += arr[i];
    return s;
  }

  function pickDistinct(R, lo, hi, count) {
    var pool = [];
    for (var v = lo; v <= hi; v++) pool.push(v);
    var sh = R.shuffle(pool);
    return sortNum(sh.slice(0, count));
  }

  function filterList(arr, pred) {
    var out = [];
    for (var i = 0; i < arr.length; i++) {
      if (pred(arr[i])) out.push(arr[i]);
    }
    return out;
  }

  // 정수 백분율(hundredths) → 소수 문자열: fmtHund(30, true) → "0.30", fmtHund(1720, false) → "17.2"
  function fmtHund(h, fixed2) {
    var sign = h < 0 ? "-" : "";
    var a = Math.abs(h);
    var whole = Math.floor(a / 100);
    var frac = a % 100;
    var fStr = frac < 10 ? "0" + frac : String(frac);
    if (fixed2) return sign + whole + "." + fStr;
    if (frac === 0) return sign + String(whole);
    if (frac % 10 === 0) return sign + whole + "." + Math.floor(frac / 10);
    return sign + whole + "." + fStr;
  }

  // 한 자리 숫자 뒤 조사 은/는
  function eunNeun(d) {
    return (d === 2 || d === 4 || d === 5 || d === 9) ? "는" : "은";
  }

  // 자연수 뒤 조사 이/가
  function iGa(n) {
    var d = Math.abs(n) % 10;
    return (d === 2 || d === 4 || d === 5 || d === 9) ? "가" : "이";
  }

  // 자연수 뒤 조사 로/으로 (받침 없거나 ㄹ받침: 1,2,4,5,7,8,9 → 로 / 0,3,6 → 으로)
  function roEuro(n) {
    var d = Math.abs(n) % 10;
    return (d === 0 || d === 3 || d === 6) ? "으로" : "로";
  }

  function isSortedAsc(arr) {
    for (var i = 1; i < arr.length; i++) {
      if (arr[i] < arr[i - 1]) return false;
    }
    return true;
  }

  // ==================== 5-1. 대푯값 ====================

  // u5-t1-L1: 1~18 중 서로 다른 6개(짝수 중앙값 조건) × 최빈값 위치 4 × 맥락 4 × 섞기 → 약 100,000개 이상
  BANK.generators.push({
    id: "u5-t1-L1",
    unit: 5,
    topic: "대푯값",
    level: 1,
    gen: function (R) {
      var contexts = [
        { who: "지민이네 모둠 학생 8명", item: "일주일간 독서 시간(단위: 시간)", row: "시간" },
        { who: "서준이네 모둠 학생 8명", item: "일주일간 운동 시간(단위: 시간)", row: "시간" },
        { who: "하윤이네 모둠 학생 8명", item: "한 달간 읽은 책의 권수(단위: 권)", row: "권수" },
        { who: "도윤이네 모둠 학생 8명", item: "일주일간 봉사 활동 시간(단위: 시간)", row: "시간" }
      ];
      var ctx = R.pick(contexts);
      var modeIndices = [0, 1, 4, 5];
      var sorted = null, modeVal = 9, med = 7;

      for (var tries = 0; tries < 100; tries++) {
        var base = pickDistinct(R, 1, 18, 6);
        var mi = R.pick(modeIndices);
        var arr = base.concat([base[mi], base[mi]]);
        arr = sortNum(arr);
        if ((arr[3] + arr[4]) % 2 === 0 && arr[3] !== arr[4]) {
          sorted = arr;
          modeVal = base[mi];
          med = (arr[3] + arr[4]) / 2;
          break;
        }
      }
      if (!sorted) {
        sorted = [1, 2, 4, 6, 8, 9, 9, 9];
        modeVal = 9;
        med = 7;
      }

      var shown = R.shuffle(sorted);
      if (isSortedAsc(shown)) {
        var tmp = shown[0]; shown[0] = shown[shown.length - 1]; shown[shown.length - 1] = tmp;
      }

      var ans = med + modeVal;
      var meanApprox = Math.round(sumArr(sorted) / 8);
      var dists = filterList([
        sorted[3] + modeVal,
        sorted[4] + modeVal,
        meanApprox + modeVal,
        med + sorted[7],
        med + sorted[0],
        Math.abs(med - modeVal),
        ans + 1,
        ans - 1,
        ans + 2,
        ans - 2
      ], function (v) { return v > 0; });

      var m = R.mc(ans, dists);
      var labels = ["A", "B", "C", "D", "E", "F", "G", "H"];
      var hdr = "<tr><th style='" + TH + "'>학생</th>";
      var row = "<tr><td style='" + TD_HEAD + "'><b>" + ctx.row + "</b></td>";
      for (var i = 0; i < 8; i++) {
        hdr += "<th style='" + TH + "'>" + labels[i] + "</th>";
        row += "<td style='" + TD + "'>" + shown[i] + "</td>";
      }
      hdr += "</tr>";
      row += "</tr>";

      return {
        q: "다음 표는 " + ctx.who + "의 " + ctx.item + "을 조사한 것이다. 이 자료의 중앙값을 <b>a</b>, 최빈값을 <b>b</b>라 할 때, <b>a + b</b>의 값은?" +
          "<table style='" + TBL + "'>" + hdr + row + "</table>",
        figure: null,
        choices: m.choices,
        answer: m.answer,
        steps: [
          "자료를 작은 값부터 크기순으로 나열하면 " + sorted.join(", ") + "이다.",
          "변량이 8개(짝수 개)이므로 중앙값은 가운데 두 값인 4번째 값(" + sorted[3] + ")과 5번째 값(" + sorted[4] + ")의 평균인 a = (" + sorted[3] + " + " + sorted[4] + ") ÷ 2 = " + med + "이다.",
          "가장 많이 나타난 값은 3번 나타난 " + modeVal + "이므로 최빈값은 b = " + modeVal + "이다. 따라서 a + b = " + med + " + " + modeVal + " = " + ans + "이므로 정답은 " + m.mark + "번이다."
        ],
        figureSol: null
      };
    }
  });

  // u5-t1-L2: 평균 8~18 × 서로 다른 5개+최빈값 조합 × x 위치 7 × 맥락 4 → 약 100,000개 이상
  BANK.generators.push({
    id: "u5-t1-L2",
    unit: 5,
    topic: "대푯값",
    level: 2,
    gen: function (R) {
      var contexts = [
        { who: "어느 동아리 학생 7명", item: "턱걸이 횟수", unit: "회", row: "횟수(회)" },
        { who: "어느 모둠 학생 7명", item: "윗몸일으키기 횟수", unit: "회", row: "횟수(회)" },
        { who: "어느 반 학생 7명", item: "자유투 성공 횟수", unit: "회", row: "횟수(회)" },
        { who: "어느 동아리 학생 7명", item: "제기차기 횟수", unit: "회", row: "횟수(회)" }
      ];
      var ctx = R.pick(contexts);
      var mean = 10, known = [12, 7, 15, 4, 12, 11], x = 9, modeVal = 12;

      for (var tries = 0; tries < 100; tries++) {
        var mu = R.int(8, 18);
        var lo = Math.max(2, mu - 7);
        var hi = mu + 8;
        var five = pickDistinct(R, lo, hi, 5);
        var mv = R.pick(five);
        var kn = five.concat([mv]);
        var kSum = sumArr(kn);
        var xv = 7 * mu - kSum;
        if (xv >= 2 && xv <= hi + 2 && five.indexOf(xv) === -1) {
          mean = mu;
          known = R.shuffle(kn);
          x = xv;
          modeVal = mv;
          break;
        }
      }

      var total = 7 * mean;
      var knownSum = sumArr(known);
      var sorted = sortNum(known.concat([x]));
      var med = sorted[3];
      var ans = med + modeVal;

      var xPos = R.int(0, 6);
      var cells = [];
      var ki = 0;
      for (var i = 0; i < 7; i++) {
        if (i === xPos) cells.push("<b>x</b>");
        else cells.push(String(known[ki++]));
      }

      var dists = filterList([
        mean + modeVal,
        med + x,
        sorted[2] + modeVal,
        sorted[4] + modeVal,
        ans - 2,
        ans - 1,
        ans + 1,
        ans + 2
      ], function (v) { return v > 0; });

      var m = R.mc(ans, dists);
      var hdr = "<tr><th style='" + TH + "'>학생</th>";
      var row = "<tr><td style='" + TD_HEAD + "'><b>" + ctx.row + "</b></td>";
      for (var j = 0; j < 7; j++) {
        hdr += "<th style='" + TH + "'>" + (j + 1) + "</th>";
        row += "<td style='" + TD + "'>" + cells[j] + "</td>";
      }
      hdr += "</tr>";
      row += "</tr>";

      return {
        q: "다음 표는 " + ctx.who + "의 " + ctx.item + "를 나타낸 것이다. 이 자료의 평균이 <b>" + mean + ctx.unit + "</b>일 때, 중앙값과 최빈값의 합은?" +
          "<table style='" + TBL + "'>" + hdr + row + "</table>",
        figure: null,
        choices: m.choices,
        answer: m.answer,
        steps: [
          "7명의 평균이 " + mean + ctx.unit + "이므로 7개 변량의 총합은 " + mean + " × 7 = " + total + "이다.",
          "알려진 6개 값의 합은 " + known.join(" + ") + " = " + knownSum + "이므로 x = " + total + " − " + knownSum + " = " + x + "이다.",
          "자료를 크기순으로 나열하면 " + sorted.join(", ") + "이므로 중앙값은 4번째 값인 " + med + "이고, 최빈값은 2번 나타난 " + modeVal + "이다.",
          "따라서 중앙값과 최빈값의 합은 " + med + " + " + modeVal + " = " + ans + "이므로 정답은 " + m.mark + "번이다."
        ],
        figureSol: null
      };
    }
  });

  // u5-t1-L3: 평균 6~20 × 조건 만족하는 (x1, x2, x3) 삼중쌍 → 약 1,500개 이상
  BANK.generators.push({
    id: "u5-t1-L3",
    unit: 5,
    topic: "대푯값",
    level: 3,
    gen: function (R) {
      var mean = 8, x1 = 4, x2 = 7, x3 = 12, S = 17;

      for (var tries = 0; tries < 100; tries++) {
        var mu = R.int(6, 20);
        var tot = 5 * mu;
        var a1 = R.int(2, Math.max(3, mu - 2));
        var a2 = R.int(a1 + 2, mu + 3);
        var a3 = R.int(a2 + 2, Math.min(2 * mu + 4, tot - a1 - a2 - 5));
        if (a3 <= a2 + 1) continue;
        var sumAB = tot - (a1 + a2 + a3);
        if (sumAB % 2 !== 1) continue;
        if (sumAB <= 2 * a1 || sumAB >= 2 * a3 || sumAB <= a3) continue;
        if (sumAB === a1 + a3) continue;
        var y2v = sumAB - a2;
        if (y2v < 1 || y2v === a1 || y2v === a2 || y2v === a3) continue;
        mean = mu; x1 = a1; x2 = a2; x3 = a3; S = sumAB;
        break;
      }

      var total = 5 * mean;
      var y1 = S - x1;
      var y2 = S - x2;
      var y3 = S - x3;
      var s1 = sortNum([x1, x2, x3, x1, y1]);
      var s2 = sortNum([x1, x2, x3, x2, y2]);
      var s3 = sortNum([x1, x2, x3, x3, y3]);
      var aVal = Math.min(x2, y2);
      var bVal = Math.max(x2, y2);
      var ans = aVal * bVal;

      var dists = filterList([
        x1 * y1,
        x3 * y3,
        x2 * x2,
        aVal * (bVal - 1),
        (aVal + 1) * (bVal - 1),
        (aVal - 1) * (bVal + 1),
        ans + x2,
        ans - x2,
        ans + 4,
        ans - 4
      ], function (v) { return v > 0; });

      var m = R.mc(ans, dists);
      var cellStyle = "border:1px solid #cbd5e1;padding:8px 18px";
      var tbl = "<table style='border-collapse:collapse;margin:14px auto;font-size:17px;text-align:center'><tr>" +
        "<td style='" + cellStyle + "'>" + x1 + "</td>" +
        "<td style='" + cellStyle + "'>" + x2 + "</td>" +
        "<td style='" + cellStyle + "'>" + x3 + "</td>" +
        "<td style='" + cellStyle + "'><b>a</b></td>" +
        "<td style='" + cellStyle + "'><b>b</b></td></tr></table>";

      return {
        q: "다음 표의 5개의 자연수 자료(단, <b>a ≤ b</b>)에서 평균이 <b>" + mean + "</b>이고, 중앙값과 최빈값이 서로 같을 때(최빈값은 하나뿐이다), <b>a × b</b>의 값은?" + tbl,
        figure: null,
        choices: m.choices,
        answer: m.answer,
        steps: [
          "5개 자연수의 평균이 " + mean + "이므로 총합은 " + mean + " × 5 = " + total + "이다. 따라서 " + x1 + " + " + x2 + " + " + x3 + " + a + b = " + total + "에서 a + b = " + S + "이다.",
          "a, b는 자연수이고 합 " + S + iGa(S) + " 홀수이므로 a ≠ b이다. 따라서 이 자료에 최빈값이 존재하려면 a, b 중 적어도 하나는 " + x1 + ", " + x2 + ", " + x3 + " 중 하나와 같아야 한다.",
          "각 경우를 나누어 확인하자. (ⅰ) 하나가 " + x1 + "이면 다른 하나는 " + y1 + " → 자료 " + s1.join(", ") + "의 중앙값은 " + s1[2] + ", 최빈값은 " + x1 + "이므로 서로 다르다. (ⅱ) 하나가 " + x3 + "이면 다른 하나는 " + y3 + " → 자료 " + s3.join(", ") + "의 중앙값은 " + s3[2] + ", 최빈값은 " + x3 + "이므로 서로 다르다.",
          "(ⅲ) 하나가 " + x2 + "이면 다른 하나는 " + y2 + " → 자료 " + s2.join(", ") + "의 중앙값은 " + s2[2] + ", 최빈값은 " + x2 + roEuro(x2) + " 서로 같고 최빈값도 하나뿐이다. 따라서 a = " + aVal + ", b = " + bVal + "이고 a × b = " + ans + "이므로 정답은 " + m.mark + "번이다."
        ],
        figureSol: null
      };
    }
  });

  // ==================== 5-2. 줄기와 잎 그림·도수분포표 ====================

  // u5-t2-L1: 학생 수 20/25 × 줄기 시작 4~6 × 도수 분할 × 잎 조합(10^8+) × 질의 3 × 맥락 4 → 수백만 개
  BANK.generators.push({
    id: "u5-t2-L1",
    unit: 5,
    topic: "줄기와 잎 그림·도수분포표",
    level: 1,
    gen: function (R) {
      var contexts = [
        { item: "1분간 줄넘기 횟수", subj: "줄넘기 횟수가", unit: "회", s0List: [5, 6] },
        { item: "영어 듣기 평가 점수", subj: "점수가", unit: "점", s0List: [5, 6] },
        { item: "수학 단원 평가 점수", subj: "점수가", unit: "점", s0List: [5, 6] },
        { item: "1분간 윗몸일으키기 횟수", subj: "윗몸일으키기 횟수가", unit: "회", s0List: [4, 5] }
      ];
      var ctx = R.pick(contexts);
      var N = R.pick([20, 25]);
      var s0 = R.pick(ctx.s0List);
      var stems = [s0, s0 + 1, s0 + 2, s0 + 3];

      var counts = [3, 5, 7, 5];
      for (var tries = 0; tries < 100; tries++) {
        var c0 = R.int(3, 8);
        var c1 = R.int(3, 8);
        var c2 = R.int(3, 9);
        var c3 = N - c0 - c1 - c2;
        if (c3 >= 3 && c3 <= 8) {
          counts = [c0, c1, c2, c3];
          break;
        }
      }
      if (sumArr(counts) !== N) {
        counts = N === 20 ? [3, 5, 7, 5] : [4, 7, 8, 6];
      }

      var leaves = [];
      for (var i = 0; i < 4; i++) {
        leaves.push(pickDistinct(R, 0, 9, counts[i]));
      }

      var qType = R.pick([0, 1, 2]);
      var targetCount, condText, step2Text;
      if (qType === 0) {
        targetCount = counts[3];
        condText = (stems[3] * 10) + ctx.unit + " 이상";
        var vals3 = [];
        for (var a = 0; a < leaves[3].length; a++) vals3.push(stems[3] * 10 + leaves[3][a]);
        step2Text = ctx.subj + " " + condText + "인 학생은 줄기가 " + stems[3] + "인 " + vals3.join(", ") + "의 " + targetCount + "명이다.";
      } else if (qType === 1) {
        targetCount = counts[2] + counts[3];
        condText = (stems[2] * 10) + ctx.unit + " 이상";
        step2Text = ctx.subj + " " + condText + "인 학생은 줄기가 " + stems[2] + "과 " + stems[3] + "인 학생이므로 " + counts[2] + " + " + counts[3] + " = " + targetCount + "(명)이다.";
      } else {
        targetCount = counts[0];
        condText = (stems[1] * 10) + ctx.unit + " 미만";
        var vals0 = [];
        for (var b = 0; b < leaves[0].length; b++) vals0.push(stems[0] * 10 + leaves[0][b]);
        step2Text = ctx.subj + " " + condText + "인 학생은 줄기가 " + stems[0] + "인 " + vals0.join(", ") + "의 " + targetCount + "명이다.";
      }

      var pct = Math.round(targetCount * 100 / N);
      var stepUnit = 100 / N;
      var dists = filterList([
        100 - pct,
        pct + stepUnit,
        pct - stepUnit,
        pct + 2 * stepUnit,
        pct - 2 * stepUnit,
        Math.round(counts[2] * 100 / N),
        Math.round((counts[2] + counts[3]) * 100 / N),
        Math.round(counts[3] * 100 / N),
        targetCount * (N === 20 ? 4 : 5)
      ], function (v) { return v > 0 && v < 100; });

      var m = R.mc(pct, dists, function (v) { return v + "%"; });

      var firstLeaf = leaves[0][0];
      var sampleVal = stems[0] * 10 + firstLeaf;
      var rowsHtml = "<tr><th colspan='2' style='border:1px solid #cbd5e1;padding:6px 14px;background:#f8fafc;text-align:right;font-weight:normal'>(" + stems[0] + " | " + firstLeaf + eunNeun(firstLeaf) + " " + sampleVal + ctx.unit + ")</th></tr>" +
        "<tr><th style='border:1px solid #cbd5e1;padding:6px 16px;background:#f8fafc'>줄기</th><th style='border:1px solid #cbd5e1;padding:6px 16px;background:#f8fafc;text-align:left'>잎</th></tr>";
      for (var r = 0; r < 4; r++) {
        rowsHtml += "<tr><td style='border:1px solid #cbd5e1;padding:6px 16px;text-align:center'><b>" + stems[r] + "</b></td>" +
          "<td style='border:1px solid #cbd5e1;padding:6px 16px;letter-spacing:4px'>" + leaves[r].join(" ") + "</td></tr>";
      }

      return {
        q: "다음 줄기와 잎 그림은 어느 반 학생들의 " + ctx.item + "를 조사하여 나타낸 것이다. " + ctx.subj + " <b>" + condText + "</b>인 학생은 전체의 몇 %인가?" +
          "<table style='border-collapse:collapse;margin:14px auto;font-size:16px'>" + rowsHtml + "</table>",
        figure: null,
        choices: m.choices,
        answer: m.answer,
        steps: [
          "각 줄기의 잎의 개수를 모두 더하면 전체 학생 수는 " + counts.join(" + ") + " = " + N + "(명)이다.",
          step2Text,
          "따라서 전체에 대한 백분율은 (" + targetCount + " / " + N + ") × 100 = " + pct + "(%)이므로 정답은 " + m.mark + "번이다."
        ],
        figureSol: null
      };
    }
  });

  // u5-t2-L2: 전체 20/25/30/40/50 × 백분율 × 도수 분할(f0, A, f2, B) × 맥락 4 → 약 10,000개 이상
  BANK.generators.push({
    id: "u5-t2-L2",
    unit: 5,
    topic: "줄기와 잎 그림·도수분포표",
    level: 2,
    gen: function (R) {
      var contexts = [
        { item: "하루 스마트폰 사용 시간", col: "사용 시간(분)", subj: "사용 시간이", unit: "분", start: 30, step: 30 },
        { item: "하루 독서 시간", col: "독서 시간(분)", subj: "독서 시간이", unit: "분", start: 20, step: 20 },
        { item: "일주일간 운동 시간", col: "운동 시간(분)", subj: "운동 시간이", unit: "분", start: 60, step: 30 },
        { item: "하루 공부 시간", col: "공부 시간(분)", subj: "공부 시간이", unit: "분", start: 40, step: 20 }
      ];
      var ctx = R.pick(contexts);

      var N = 40, f0 = 6, A = 18, f2 = 10, B = 6, topCount = 16, pct = 40;
      var nOpts = [
        { n: 20, step: 1 },
        { n: 25, step: 1 },
        { n: 30, step: 3 },
        { n: 40, step: 2 },
        { n: 50, step: 1 }
      ];

      for (var tries = 0; tries < 100; tries++) {
        var opt = R.pick(nOpts);
        var nv = opt.n;
        var minTop = Math.ceil(6 / opt.step) * opt.step;
        var maxTop = Math.floor((nv - 10) / opt.step) * opt.step;
        if (maxTop < minTop) continue;
        var tc = minTop + R.int(0, Math.floor((maxTop - minTop) / opt.step)) * opt.step;
        var bot = nv - tc;
        var bv = R.int(3, tc - 3);
        var f2v = tc - bv;
        var f0v = R.int(3, bot - 3);
        var av = bot - f0v;
        if (av - bv >= 2) {
          N = nv; topCount = tc; pct = Math.round(tc * 100 / nv);
          f0 = f0v; A = av; f2 = f2v; B = bv;
          break;
        }
      }

      var ans = A - B;
      var cut = ctx.start + 2 * ctx.step;
      var dists = filterList([
        A + B,
        A,
        B,
        Math.abs(f2 - f0),
        f2,
        ans + 2,
        ans - 2,
        ans + 4,
        ans - 4,
        ans + 1,
        ans - 1
      ], function (v) { return v > 0; });

      var m = R.mc(ans, dists);
      var s = ctx.start, w = ctx.step;
      var thL = "border:1px solid #cbd5e1;padding:6px 16px;background:#f8fafc";
      var thR = "border:1px solid #cbd5e1;padding:6px 18px;background:#f8fafc";
      var tdL = "border:1px solid #cbd5e1;padding:6px 16px";
      var tdR = "border:1px solid #cbd5e1;padding:6px 18px";
      var tbl = "<table style='" + TBL + "'>" +
        "<tr><th style='" + thL + "'>" + ctx.col + "</th><th style='" + thR + "'>학생 수(명)</th></tr>" +
        "<tr><td style='" + tdL + "'>" + s + " 이상 ~ " + (s + w) + " 미만</td><td style='" + tdR + "'>" + f0 + "</td></tr>" +
        "<tr><td style='" + tdL + "'>" + (s + w) + " 이상 ~ " + (s + 2 * w) + " 미만</td><td style='" + tdR + "'><b>A</b></td></tr>" +
        "<tr><td style='" + tdL + "'>" + (s + 2 * w) + " 이상 ~ " + (s + 3 * w) + " 미만</td><td style='" + tdR + "'>" + f2 + "</td></tr>" +
        "<tr><td style='" + tdL + "'>" + (s + 3 * w) + " 이상 ~ " + (s + 4 * w) + " 미만</td><td style='" + tdR + "'><b>B</b></td></tr>" +
        "<tr><td style='" + thL + "'><b>합계</b></td><td style='" + thR + "'><b>" + N + "</b></td></tr></table>";

      return {
        q: "다음 도수분포표는 어느 반 학생 <b>" + N + "명</b>의 " + ctx.item + "을 조사하여 나타낸 것이다. " + ctx.subj + " <b>" + cut + ctx.unit + " 이상</b>인 학생이 전체의 <b>" + pct + "%</b>일 때, <b>A − B</b>의 값은?" + tbl,
        figure: null,
        choices: m.choices,
        answer: m.answer,
        steps: [
          ctx.subj + " " + cut + ctx.unit + " 이상인 학생은 전체 " + N + "명의 " + pct + "%이므로 " + N + " × (" + pct + " / 100) = " + topCount + "(명)이다.",
          cut + ctx.unit + " 이상에 해당하는 두 계급의 도수의 합이 " + topCount + "이므로 " + f2 + " + B = " + topCount + "에서 B = " + B + "이다.",
          "전체 도수의 합이 " + N + "이므로 " + f0 + " + A + " + f2 + " + " + B + " = " + N + "에서 A = " + A + "이다.",
          "따라서 A − B = " + A + " − " + B + " = " + ans + "이므로 정답은 " + m.mark + "번이다."
        ],
        figureSol: null
      };
    }
  });

  // u5-t2-L3: 전체 25/30/40/50/60 × 첫 계급 백분율 × 비 p:q × 순위 × 맥락 3 → 약 20,000개 이상
  BANK.generators.push({
    id: "u5-t2-L3",
    unit: 5,
    topic: "줄기와 잎 그림·도수분포표",
    level: 3,
    gen: function (R) {
      var contexts = [
        { item: "50 m 달리기 기록", col: "기록(초)", start: 7, step: 1, unit: "초", kindTopic: "달리기는" },
        { item: "100 m 달리기 기록", col: "기록(초)", start: 13, step: 1, unit: "초", kindTopic: "달리기는" },
        { item: "50 m 수영 기록", col: "기록(초)", start: 35, step: 5, unit: "초", kindTopic: "수영은" }
      ];
      var ctx = R.pick(contexts);
      var ratios = [
        [2, 3], [3, 2], [3, 4], [4, 3], [4, 5], [5, 4],
        [2, 5], [5, 2], [3, 5], [5, 3], [5, 6], [6, 5],
        [3, 7], [7, 3], [4, 7], [7, 4]
      ];
      var nList = [
        { n: 25, f0s: [3, 4, 5, 6, 7] },
        { n: 30, f0s: [3, 6, 9] },
        { n: 40, f0s: [4, 6, 8, 10, 12] },
        { n: 50, f0s: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14] },
        { n: 60, f0s: [6, 9, 12, 15, 18] }
      ];

      var N = 40, f0 = 6, A = 12, B = 15, f3 = 7, p = 4, q = 5;
      for (var tries = 0; tries < 100; tries++) {
        var item = R.pick(nList);
        var nv = item.n;
        var f0v = R.pick(item.f0s);
        var rat = R.pick(ratios);
        var pv = rat[0], qv = rat[1];
        var maxK = Math.floor((nv - f0v - 3) / (pv + qv));
        if (maxK < 2) continue;
        var kv = R.int(2, Math.min(maxK, 5));
        var av = pv * kv;
        var bv = qv * kv;
        var f3v = nv - f0v - av - bv;
        if (f3v >= 3 && f3v <= Math.floor(nv * 0.35)) {
          N = nv; f0 = f0v; A = av; B = bv; f3 = f3v; p = pv; q = qv;
          break;
        }
      }

      var pct = Math.round(f0 * 100 / N);
      var sumAB = A + B;
      var inFirst = R.pick([true, false]);
      var rank, ans, ansClass;
      var s = ctx.start, w = ctx.step;
      if (inFirst) {
        rank = R.int(f0 + 2, f0 + A);
        ans = A;
        ansClass = (s + w) + ctx.unit + " 이상 " + (s + 2 * w) + ctx.unit + " 미만";
      } else {
        rank = R.int(f0 + A + 1, f0 + A + B - 1);
        ans = B;
        ansClass = (s + 2 * w) + ctx.unit + " 이상 " + (s + 3 * w) + ctx.unit + " 미만";
      }

      var other = inFirst ? B : A;
      var kUnit = A / p;
      var dists = filterList([
        other,
        sumAB,
        f0,
        f3,
        f0 + A,
        ans + kUnit,
        ans - kUnit,
        ans + 2,
        ans - 2,
        ans + 3
      ], function (v) { return v > 0; });

      var m = R.mc(ans, dists, function (v) { return v + "명"; });

      var thL = "border:1px solid #cbd5e1;padding:6px 16px;background:#f8fafc";
      var thR = "border:1px solid #cbd5e1;padding:6px 18px;background:#f8fafc";
      var tdL = "border:1px solid #cbd5e1;padding:6px 16px";
      var tdR = "border:1px solid #cbd5e1;padding:6px 18px";
      var tbl = "<table style='" + TBL + "'>" +
        "<tr><th style='" + thL + "'>" + ctx.col + "</th><th style='" + thR + "'>학생 수(명)</th></tr>" +
        "<tr><td style='" + tdL + "'>" + s + " 이상 ~ " + (s + w) + " 미만</td><td style='" + tdR + "'>" + f0 + "</td></tr>" +
        "<tr><td style='" + tdL + "'>" + (s + w) + " 이상 ~ " + (s + 2 * w) + " 미만</td><td style='" + tdR + "'><b>A</b></td></tr>" +
        "<tr><td style='" + tdL + "'>" + (s + 2 * w) + " 이상 ~ " + (s + 3 * w) + " 미만</td><td style='" + tdR + "'><b>B</b></td></tr>" +
        "<tr><td style='" + tdL + "'>" + (s + 3 * w) + " 이상 ~ " + (s + 4 * w) + " 미만</td><td style='" + tdR + "'>" + f3 + "</td></tr>" +
        "<tr><td style='" + thL + "'><b>합계</b></td><td style='" + thR + "'><b>?</b></td></tr></table>";

      var step4 = ctx.kindTopic + " 시간이 짧을수록 기록이 빠르므로 빠른 쪽에서 1~" + f0 + "번째는 '" + s + ctx.unit + " 이상 " + (s + w) + ctx.unit + " 미만', " +
        (f0 + 1) + "~" + (f0 + A) + "번째(" + f0 + " + " + A + " = " + (f0 + A) + ")는 '" + (s + w) + ctx.unit + " 이상 " + (s + 2 * w) + ctx.unit + " 미만'";
      if (!inFirst) {
        step4 += ", " + (f0 + A + 1) + "~" + (f0 + A + B) + "번째(" + (f0 + A) + " + " + B + " = " + (f0 + A + B) + ")는 '" + (s + 2 * w) + ctx.unit + " 이상 " + (s + 3 * w) + ctx.unit + " 미만'";
      }
      step4 += " 계급에 속한다.";

      return {
        q: "다음 도수분포표는 어느 반 학생들의 " + ctx.item + "을 조사하여 나타낸 것인데 일부가 지워졌다. 기록이 <b>" + (s + w) + ctx.unit + " 미만</b>인 학생은 전체의 <b>" + pct + "%</b>이고, <b>A : B = " + p + " : " + q + "</b>일 때, 기록이 <b>빠른 쪽에서 " + rank + "번째</b>인 학생이 속하는 계급의 도수는?" + tbl,
        figure: null,
        choices: m.choices,
        answer: m.answer,
        steps: [
          "전체 학생 수를 N명이라 하면 " + (s + w) + ctx.unit + " 미만인 학생 " + f0 + "명이 전체의 " + pct + "%이므로 N × (" + pct + " / 100) = " + f0 + "에서 N = " + N + "(명)이다.",
          "나머지 두 계급의 도수의 합은 A + B = " + N + " − (" + f0 + " + " + f3 + ") = " + sumAB + "이다.",
          "A : B = " + p + " : " + q + "이므로 비례배분하면 A = " + sumAB + " × (" + p + " / " + (p + q) + ") = " + A + ", B = " + sumAB + " × (" + q + " / " + (p + q) + ") = " + B + "이다.",
          step4,
          "따라서 빠른 쪽에서 " + rank + "번째인 학생이 속하는 계급은 '" + ansClass + "'이고 그 도수는 " + ans + "명이므로 정답은 " + m.mark + "번이다."
        ],
        figureSol: null
      };
    }
  });

  // ==================== 5-3. 히스토그램·도수분포다각형 ====================

  // u5-t3-L1: 5개 계급 도수(2~10)^5 × 맥락 6 → 약 300,000개 이상
  BANK.generators.push({
    id: "u5-t3-L1",
    unit: 5,
    topic: "히스토그램·도수분포다각형",
    level: 1,
    gen: function (R) {
      var contexts = [
        { itemObj: "수학 점수를", unit: "점", w: 10, start: 50 },
        { itemObj: "영어 점수를", unit: "점", w: 10, start: 40 },
        { itemObj: "과학 수행평가 점수를", unit: "점", w: 5, start: 65 },
        { itemObj: "하루 운동 시간을", unit: "분", w: 10, start: 10 },
        { itemObj: "한 달간 독서 시간을", unit: "시간", w: 4, start: 4 },
        { itemObj: "통학 시간을", unit: "분", w: 5, start: 5 }
      ];
      var ctx = R.pick(contexts);
      var f = [3, 5, 9, 7, 4];
      for (var tries = 0; tries < 50; tries++) {
        var cand = [R.int(2, 9), R.int(2, 10), R.int(3, 10), R.int(2, 10), R.int(2, 9)];
        var mx = Math.max(cand[0], cand[1], cand[2], cand[3], cand[4]);
        if (mx >= 7) {
          f = cand;
          break;
        }
      }

      var total = sumArr(f);
      var w = ctx.w;
      var ans = w * total;
      var wrongW = w === 10 ? 5 : 10;

      var dists = filterList([
        total,
        w * (total - 1),
        w * (total + 1),
        w * (total - 2),
        w * (total + 2),
        Math.round(ans / 2),
        wrongW * total
      ], function (v) { return v > 0; });

      var m = R.mc(ans, dists);

      var rects = "";
      for (var i = 0; i < 5; i++) {
        var rx = 85 + i * 48;
        var rh = f[i] * 15;
        var ry = 190 - rh;
        rects += "<rect x='" + rx + "' y='" + ry + "' width='48' height='" + rh + "'/>";
      }
      var xLabels = "";
      for (var k = 0; k <= 5; k++) {
        xLabels += "<text x='" + (85 + k * 48) + "' y='212' text-anchor='middle'>" + (ctx.start + k * w) + "</text>";
      }

      var svg = "<svg viewBox='0 0 400 235' fill='none' stroke='currentColor' stroke-width='1.6'>" +
        "<g stroke='currentColor' stroke-opacity='0.18' stroke-width='1'>" +
        "<line x1='55' y1='40' x2='345' y2='40'/><line x1='55' y1='70' x2='345' y2='70'/><line x1='55' y1='100' x2='345' y2='100'/><line x1='55' y1='130' x2='345' y2='130'/><line x1='55' y1='160' x2='345' y2='160'/></g>" +
        "<g stroke='currentColor' stroke-opacity='0.10' stroke-width='1' stroke-dasharray='3 3'>" +
        "<line x1='55' y1='55' x2='345' y2='55'/><line x1='55' y1='85' x2='345' y2='85'/><line x1='55' y1='115' x2='345' y2='115'/><line x1='55' y1='145' x2='345' y2='145'/><line x1='55' y1='175' x2='345' y2='175'/></g>" +
        "<g fill='#1f6feb' fill-opacity='0.18' stroke='#1f6feb' stroke-width='2'>" + rects + "</g>" +
        "<line x1='55' y1='25' x2='55' y2='190' stroke-width='2'/>" +
        "<polyline points='55,190 64,190 68,184 73,196 77,190 350,190' stroke-width='2'/>" +
        "<g font-size='14' fill='currentColor' stroke='none'>" +
        "<text x='46' y='45' text-anchor='end'>10</text><text x='46' y='75' text-anchor='end'>8</text><text x='46' y='105' text-anchor='end'>6</text><text x='46' y='135' text-anchor='end'>4</text><text x='46' y='165' text-anchor='end'>2</text><text x='46' y='195' text-anchor='end'>0</text>" +
        "<text x='32' y='20'>(명)</text>" + xLabels +
        "<text x='348' y='212'>(" + ctx.unit + ")</text></g></svg>";

      return {
        q: "다음 히스토그램은 어느 반 학생들의 " + ctx.itemObj + " 조사하여 나타낸 것이다. 이 히스토그램의 모든 직사각형의 넓이의 합은?",
        figure: svg,
        choices: m.choices,
        answer: m.answer,
        steps: [
          "히스토그램에서 각 계급의 도수를 차례대로 읽으면 " + f.join(", ") + "이므로 도수의 총합은 " + f.join(" + ") + " = " + total + "(명)이다.",
          "히스토그램에서 모든 직사각형의 넓이의 합은 (계급의 크기) × (도수의 총합)과 같고 계급의 크기는 " + w + "이다.",
          "따라서 구하는 넓이의 합은 " + w + " × " + total + " = " + ans + "이므로 정답은 " + m.mark + "번이다."
        ],
        figureSol: null
      };
    }
  });

  // u5-t3-L2: 전체 20/25/30/40 × 도수 분할(2~10) × 가린 계급 3 × 맥락 4 → 약 50,000개 이상
  BANK.generators.push({
    id: "u5-t3-L2",
    unit: 5,
    topic: "히스토그램·도수분포다각형",
    level: 2,
    gen: function (R) {
      var contexts = [
        { item: "과학 수행평가 점수", unit: "점", w: 5, start: 65 },
        { item: "국어 수행평가 점수", unit: "점", w: 5, start: 70 },
        { item: "수학 점수", unit: "점", w: 10, start: 50 },
        { item: "영어 점수", unit: "점", w: 10, start: 40 }
      ];
      var ctx = R.pick(contexts);
      var N = 30, f = [3, 8, 10, 6, 3], hideIdx = 3, targetCount = 9;

      for (var tries = 0; tries < 100; tries++) {
        var nv = R.pick([20, 25, 30, 40]);
        var hi = R.pick([1, 2, 3]);
        var a0 = R.int(2, 8), a1 = R.int(2, 10), a2 = R.int(3, 10), a3 = R.int(2, 10);
        var a4 = nv - a0 - a1 - a2 - a3;
        if (a4 < 2 || a4 > 9) continue;
        var arr = [a0, a1, a2, a3, a4];
        var tc = hi === 3 ? (a3 + a4) : (hi === 2 ? (a2 + a3 + a4) : (a0 + a1));
        if ((tc * 100) % nv !== 0) continue;
        var pv = (tc * 100) / nv;
        if (pv >= 12 && pv <= 80) {
          N = nv; f = arr; hideIdx = hi; targetCount = tc;
          break;
        }
      }

      var w = ctx.w, s = ctx.start;
      var area = w * N;
      var pct = Math.round(targetCount * 100 / N);
      var visible = [];
      for (var i = 0; i < 5; i++) {
        if (i !== hideIdx) visible.push(f[i]);
      }
      var hiddenF = f[hideIdx];
      var hiddenClass = (s + hideIdx * w) + ctx.unit + " 이상 " + (s + (hideIdx + 1) * w) + ctx.unit + " 미만";

      var condText, step4Expr;
      if (hideIdx === 3) {
        condText = (s + 3 * w) + ctx.unit + " 이상";
        step4Expr = f[3] + " + " + f[4] + " = " + targetCount;
      } else if (hideIdx === 2) {
        condText = (s + 2 * w) + ctx.unit + " 이상";
        step4Expr = f[2] + " + " + f[3] + " + " + f[4] + " = " + targetCount;
      } else {
        condText = (s + 2 * w) + ctx.unit + " 미만";
        step4Expr = f[0] + " + " + f[1] + " = " + targetCount;
      }

      var distCands = [100 - pct];
      if ((hiddenF * 100) % N === 0) distCands.push((hiddenF * 100) / N);
      if (((targetCount - hiddenF) * 100) % N === 0) distCands.push(((targetCount - hiddenF) * 100) / N);
      distCands.push(pct + 5, pct - 5, pct + 10, pct - 10, pct + 4, pct - 4, pct + 15, pct - 15);
      var dists = filterList(distCands, function (v) { return v > 0 && v < 100; });

      var m = R.mc(pct, dists, function (v) { return v + "%"; });

      // 도수분포다각형 SVG (가려진 계급 hideIdx의 좌우 경계에서 정확히 절단)
      var pts = [[92, 190]];
      for (var j = 0; j < 5; j++) {
        pts.push([136 + j * 44, 190 - 14 * f[j]]);
      }
      pts.push([356, 190]);

      var boxX = 114 + hideIdx * 44;
      var boxX2 = boxX + 44;
      var yLeft = (pts[hideIdx][1] + pts[hideIdx + 1][1]) / 2;
      var yRight = (pts[hideIdx + 1][1] + pts[hideIdx + 2][1]) / 2;

      var leftPts = [];
      for (var l = 0; l <= hideIdx; l++) leftPts.push(pts[l][0] + "," + pts[l][1]);
      leftPts.push(boxX + "," + yLeft);

      var rightPts = [boxX2 + "," + yRight];
      for (var r = hideIdx + 2; r <= 6; r++) rightPts.push(pts[r][0] + "," + pts[r][1]);

      var circles = "";
      for (var c = 0; c <= 6; c++) {
        if (c === hideIdx + 1) continue;
        var rad = (c === 0 || c === 6) ? "3.5" : "4";
        circles += "<circle cx='" + pts[c][0] + "' cy='" + pts[c][1] + "' r='" + rad + "'/>";
      }

      var xLabels = "";
      for (var k = 0; k <= 5; k++) {
        xLabels += "<text x='" + (114 + k * 44) + "' y='212' text-anchor='middle'>" + (s + k * w) + "</text>";
      }

      var svg = "<svg viewBox='0 0 400 235' fill='none' stroke='currentColor' stroke-width='1.6'>" +
        "<g stroke='currentColor' stroke-opacity='0.18' stroke-width='1'>" +
        "<line x1='55' y1='50' x2='375' y2='50'/><line x1='55' y1='78' x2='375' y2='78'/><line x1='55' y1='106' x2='375' y2='106'/><line x1='55' y1='134' x2='375' y2='134'/><line x1='55' y1='162' x2='375' y2='162'/></g>" +
        "<g stroke='currentColor' stroke-opacity='0.10' stroke-width='1' stroke-dasharray='3 3'>" +
        "<line x1='55' y1='64' x2='375' y2='64'/><line x1='55' y1='92' x2='375' y2='92'/><line x1='55' y1='120' x2='375' y2='120'/><line x1='55' y1='148' x2='375' y2='148'/><line x1='55' y1='176' x2='375' y2='176'/></g>" +
        "<polyline points='" + leftPts.join(" ") + "' stroke='#1f6feb' stroke-width='2.4'/>" +
        "<polyline points='" + rightPts.join(" ") + "' stroke='#1f6feb' stroke-width='2.4'/>" +
        "<g fill='#1f6feb' stroke='none'>" + circles + "</g>" +
        "<rect x='" + boxX + "' y='44' width='44' height='146' fill='#d73a49' fill-opacity='0.12' stroke='#d73a49' stroke-width='2' stroke-dasharray='5 4'/>" +
        "<text x='" + (boxX + 22) + "' y='124' text-anchor='middle' font-size='20' font-weight='bold' fill='#d73a49' stroke='none'>?</text>" +
        "<line x1='55' y1='32' x2='55' y2='190' stroke-width='2'/>" +
        "<polyline points='55,190 64,190 68,184 73,196 77,190 380,190' stroke-width='2'/>" +
        "<g font-size='14' fill='currentColor' stroke='none'>" +
        "<text x='46' y='55' text-anchor='end'>10</text><text x='46' y='83' text-anchor='end'>8</text><text x='46' y='111' text-anchor='end'>6</text><text x='46' y='139' text-anchor='end'>4</text><text x='46' y='167' text-anchor='end'>2</text><text x='46' y='195' text-anchor='end'>0</text>" +
        "<text x='32' y='24'>(명)</text>" + xLabels +
        "<text x='368' y='212'>(" + ctx.unit + ")</text></g></svg>";

      return {
        q: "다음 그림은 어느 반 학생들의 " + ctx.item + "를 도수분포다각형으로 나타낸 것인데 일부가 가려졌다. 이 도수분포다각형과 가로축으로 둘러싸인 부분의 넓이가 <b>" + area + "</b>일 때, 점수가 <b>" + condText + "</b>인 학생은 전체의 몇 %인가?",
        figure: svg,
        choices: m.choices,
        answer: m.answer,
        steps: [
          "도수분포다각형과 가로축으로 둘러싸인 부분의 넓이는 (계급의 크기) × (도수의 총합)과 같다.",
          "계급의 크기가 " + w + "이고 넓이가 " + area + "이므로 전체 학생 수는 " + area + " ÷ " + w + " = " + N + "(명)이다.",
          "가려지지 않은 네 계급의 도수는 차례대로 " + visible.join(", ") + "이므로 가려진 '" + hiddenClass + "' 계급의 도수는 " + N + " − (" + visible.join(" + ") + ") = " + hiddenF + "(명)이다.",
          "점수가 " + condText + "인 학생은 " + step4Expr + "(명)이므로 전체의 (" + targetCount + " / " + N + ") × 100 = " + pct + "(%)이다. 따라서 정답은 " + m.mark + "번이다."
        ],
        figureSol: null
      };
    }
  });

  // u5-t3-L3: 전체 30/40/50 × 왼쪽 2계급 분할 × 넓이 비 p:q × 오른쪽 2계급 분할 × 방향 2 × 맥락 5 → 약 20,000개 이상
  BANK.generators.push({
    id: "u5-t3-L3",
    unit: 5,
    topic: "히스토그램·도수분포다각형",
    level: 3,
    gen: function (R) {
      var contexts = [
        { item: "통학 시간", subj: "통학 시간이", unit: "분", w: 10 },
        { item: "하루 운동 시간", subj: "하루 운동 시간이", unit: "분", w: 10 },
        { item: "하루 독서 시간", subj: "하루 독서 시간이", unit: "분", w: 15 },
        { item: "일주일간 봉사 활동 시간", subj: "봉사 활동 시간이", unit: "시간", w: 5 },
        { item: "하루 컴퓨터 사용 시간", subj: "컴퓨터 사용 시간이", unit: "분", w: 20 }
      ];
      var ctx = R.pick(contexts);
      var ratios = [
        [2, 3], [3, 2], [3, 4], [4, 3], [4, 5], [5, 4],
        [2, 5], [5, 2], [3, 5], [5, 3], [5, 6], [6, 5]
      ];
      var nCfg = [
        { n: 30, lefts: [6, 9, 12] },
        { n: 40, lefts: [8, 10, 12, 14, 16] },
        { n: 50, lefts: [10, 11, 12, 13, 14, 15, 16, 17, 18] }
      ];

      var N = 40, f0 = 4, f1 = 8, f2 = 10, f3 = 8, f4 = 6, f5 = 4, p = 5, q = 4;
      for (var tries = 0; tries < 100; tries++) {
        var cfg = R.pick(nCfg);
        var nv = cfg.n;
        var lSum = R.pick(cfg.lefts);
        var f0Min = Math.max(2, lSum - 10);
        var f0Max = Math.min(10, lSum - 2);
        if (f0Min > f0Max) continue;
        var f0v = R.int(f0Min, f0Max);
        var f1v = lSum - f0v;

        var rat = R.pick(ratios);
        var pv = rat[0], qv = rat[1];
        var maxK = Math.min(Math.floor(12 / Math.max(pv, qv)), Math.floor((nv - lSum - 4) / (pv + qv)));
        if (maxK < 2) continue;
        var kv = R.int(2, maxK);
        var f2v = pv * kv;
        var f3v = qv * kv;
        var rSum = nv - lSum - f2v - f3v;
        if (rSum < 4 || rSum > 18) continue;
        var f4Min = Math.max(2, rSum - 10);
        var f4Max = Math.min(10, rSum - 2);
        if (f4Min > f4Max) continue;
        var f4v = R.int(f4Min, f4Max);
        var f5v = rSum - f4v;

        N = nv; f0 = f0v; f1 = f1v; f2 = f2v; f3 = f3v; f4 = f4v; f5 = f5v; p = pv; q = qv;
        break;
      }

      var w = ctx.w;
      var leftSum = f0 + f1;
      var pct = Math.round(leftSum * 100 / N);
      var midSum = f2 + f3;
      var askGe = R.pick([true, false]);
      var askCount = askGe ? (f3 + f4 + f5) : (f0 + f1 + f2);
      var ans = w * askCount;
      var swapCount = askGe ? (f2 + f4 + f5) : (f0 + f1 + f3);
      var noMidCount = askGe ? (f4 + f5) : (f0 + f1);

      var dists = filterList([
        askCount,
        w * swapCount,
        w * noMidCount,
        w * (N - askCount),
        w * N,
        w * (askCount + 2),
        w * (askCount - 2),
        w * (askCount + 1),
        w * (askCount - 1)
      ], function (v) { return v > 0; });

      var m = R.mc(ans, dists);

      var bars = "<rect x='55' y='" + (190 - 14 * f0) + "' width='48' height='" + (14 * f0) + "'/>" +
        "<rect x='103' y='" + (190 - 14 * f1) + "' width='48' height='" + (14 * f1) + "'/>" +
        "<rect x='247' y='" + (190 - 14 * f4) + "' width='48' height='" + (14 * f4) + "'/>" +
        "<rect x='295' y='" + (190 - 14 * f5) + "' width='48' height='" + (14 * f5) + "'/>";
      var xLabels = "";
      for (var k = 0; k <= 6; k++) {
        xLabels += "<text x='" + (55 + k * 48) + "' y='212' text-anchor='middle'>" + (k * w) + "</text>";
      }

      var svg = "<svg viewBox='0 0 415 235' fill='none' stroke='currentColor' stroke-width='1.6'>" +
        "<g stroke='currentColor' stroke-opacity='0.18' stroke-width='1'>" +
        "<line x1='55' y1='50' x2='360' y2='50'/><line x1='55' y1='78' x2='360' y2='78'/><line x1='55' y1='106' x2='360' y2='106'/><line x1='55' y1='134' x2='360' y2='134'/><line x1='55' y1='162' x2='360' y2='162'/></g>" +
        "<g stroke='currentColor' stroke-opacity='0.10' stroke-width='1' stroke-dasharray='3 3'>" +
        "<line x1='55' y1='64' x2='360' y2='64'/><line x1='55' y1='92' x2='360' y2='92'/><line x1='55' y1='120' x2='360' y2='120'/><line x1='55' y1='148' x2='360' y2='148'/><line x1='55' y1='176' x2='360' y2='176'/></g>" +
        "<g fill='#1f6feb' fill-opacity='0.18' stroke='#1f6feb' stroke-width='2'>" + bars + "</g>" +
        "<path d='M151,190 L151,42 L168,52 L185,40 L203,54 L222,42 L247,50 L247,190 Z' fill='#d73a49' fill-opacity='0.12' stroke='#d73a49' stroke-width='2' stroke-dasharray='5 4'/>" +
        "<text x='199' y='125' text-anchor='middle' font-size='20' font-weight='bold' fill='#d73a49' stroke='none'>?</text>" +
        "<line x1='55' y1='32' x2='55' y2='190' stroke-width='2'/>" +
        "<line x1='55' y1='190' x2='365' y2='190' stroke-width='2'/>" +
        "<g font-size='14' fill='currentColor' stroke='none'>" +
        "<text x='46' y='55' text-anchor='end'>10</text><text x='46' y='83' text-anchor='end'>8</text><text x='46' y='111' text-anchor='end'>6</text><text x='46' y='139' text-anchor='end'>4</text><text x='46' y='167' text-anchor='end'>2</text><text x='46' y='195' text-anchor='end'>0</text>" +
        "<text x='32' y='24'>(명)</text>" + xLabels +
        "<text x='364' y='212'>(" + ctx.unit + ")</text></g></svg>";

      var c2Label = (2 * w) + ctx.unit + " 이상 " + (3 * w) + ctx.unit + " 미만";
      var c3Label = (3 * w) + ctx.unit + " 이상 " + (4 * w) + ctx.unit + " 미만";
      var askCond = (3 * w) + ctx.unit + (askGe ? " 이상" : " 미만");
      var askExpr = askGe ? (f3 + " + " + f4 + " + " + f5 + " = " + askCount) : (f0 + " + " + f1 + " + " + f2 + " = " + askCount);

      return {
        q: "다음 히스토그램은 어느 반 학생들의 " + ctx.item + "을 조사하여 나타낸 것인데 일부가 찢어졌다. " + ctx.subj + " <b>" + (2 * w) + ctx.unit + " 미만</b>인 학생은 전체의 <b>" + pct + "%</b>이고, <b>" + c2Label + "</b>과 <b>" + c3Label + "</b>인 두 계급의 직사각형의 넓이의 비가 <b>" + p + " : " + q + "</b>일 때, " + ctx.subj + " <b>" + askCond + "</b>인 학생들에 해당하는 직사각형들의 넓이의 합은?",
        figure: svg,
        choices: m.choices,
        answer: m.answer,
        steps: [
          ctx.subj + " " + (2 * w) + ctx.unit + " 미만인 학생 수는 " + f0 + " + " + f1 + " = " + leftSum + "(명)이고 이것이 전체의 " + pct + "%이므로, 전체 학생 수를 N명이라 하면 N × (" + pct + " / 100) = " + leftSum + "에서 N = " + N + "(명)이다.",
          "찢어진 두 계급 '" + (2 * w) + "~" + (3 * w) + ctx.unit + "'과 '" + (3 * w) + "~" + (4 * w) + ctx.unit + "'의 도수를 각각 a명, b명이라 하면 a + b = " + N + " − (" + f0 + " + " + f1 + " + " + f4 + " + " + f5 + ") = " + midSum + "이다.",
          "히스토그램에서 각 계급의 크기(가로 길이)가 모두 " + w + roEuro(w) + " 같으므로 두 직사각형의 넓이의 비 " + p + " : " + q + "는 곧 도수의 비 a : b = " + p + " : " + q + "와 같다. 따라서 a = " + midSum + " × (" + p + " / " + (p + q) + ") = " + f2 + ", b = " + midSum + " × (" + q + " / " + (p + q) + ") = " + f3 + "이다.",
          ctx.subj + " " + askCond + "인 학생 수는 " + askExpr + "(명)이므로 해당하는 직사각형들의 넓이의 합은 " + w + " × " + askCount + " = " + ans + "이다. 따라서 정답은 " + m.mark + "번이다."
        ],
        figureSol: null
      };
    }
  });

  // ==================== 5-4. 상대도수 ====================

  // u5-t4-L1: 전체 20/25/40/50/100 × 4계급 도수 분할 × 빈칸 위치 (a, b) 12 × 맥락 4 → 약 100,000개 이상
  BANK.generators.push({
    id: "u5-t4-L1",
    unit: 5,
    topic: "상대도수",
    level: 1,
    gen: function (R) {
      var contexts = [
        { who: "어느 동아리 회원", itemObj: "나이를", col: "나이(세)", start: 10, step: 5 },
        { who: "어느 반 학생", itemObj: "통학 시간을", col: "통학 시간(분)", start: 10, step: 10 },
        { who: "어느 도서관 이용객", itemObj: "하루 독서 시간을", col: "독서 시간(분)", start: 20, step: 20 },
        { who: "어느 반 학생", itemObj: "수학 점수를", col: "점수(점)", start: 60, step: 10 }
      ];
      var ctx = R.pick(contexts);
      var nOpts = [
        { n: 20, step: 1, minF: 2 },
        { n: 25, step: 1, minF: 3 },
        { n: 40, step: 2, minF: 4 },
        { n: 50, step: 1, minF: 5 },
        { n: 100, step: 2, minF: 10 }
      ];

      var N = 50, f = [8, 17, 15, 10];
      for (var tries = 0; tries < 100; tries++) {
        var opt = R.pick(nOpts);
        var nv = opt.n, st = opt.step, mf = opt.minF;
        var units = nv / st;
        var minU = Math.ceil(mf / st);
        var u0 = R.int(minU, Math.floor(units * 0.35));
        var u1 = R.int(minU, Math.floor(units * 0.40));
        var u2 = R.int(minU, Math.floor(units * 0.35));
        var u3 = units - u0 - u1 - u2;
        if (u3 >= minU && u3 <= Math.floor(units * 0.40)) {
          N = nv;
          f = [u0 * st, u1 * st, u2 * st, u3 * st];
          break;
        }
      }

      var r100 = [];
      for (var i = 0; i < 4; i++) r100.push(Math.round(f[i] * 100 / N));

      var idxs = R.shuffle([0, 1, 2, 3]);
      var idxA = idxs[0], idxB = idxs[1];
      var aVal = f[idxA];
      var b100 = r100[idxB];
      var ans100 = aVal * 100 + b100;

      var dists = filterList([
        (aVal - 1) * 100 + b100,
        (aVal + 1) * 100 + b100,
        aVal * 100 + b100 + 10,
        aVal * 100 + b100 - 10,
        aVal * 100 + r100[idxA],
        f[idxB] * 100 + r100[idxA],
        (aVal - 2) * 100 + b100,
        aVal * 100 + (100 - b100),
        ans100 + 20,
        ans100 - 20
      ], function (v) { return v > 100 && v !== ans100; });

      var m = R.mc(ans100, dists, function (v) { return fmtHund(v, false); });

      var otherR = [];
      for (var j = 0; j < 4; j++) {
        if (j !== idxB) otherR.push(fmtHund(r100[j], true));
      }

      var rowsHtml = "<tr><th style='" + TH + "'>" + ctx.col + "</th><th style='" + TH + "'>도수(명)</th><th style='" + TH + "'>상대도수</th></tr>";
      for (var r = 0; r < 4; r++) {
        var lo = ctx.start + r * ctx.step;
        var hi = lo + ctx.step;
        var fCell = r === idxA ? "<b>a</b>" : String(f[r]);
        var rCell = r === idxB ? "<b>b</b>" : fmtHund(r100[r], true);
        rowsHtml += "<tr><td style='" + TD + "'>" + lo + " 이상 ~ " + hi + " 미만</td><td style='" + TD + "'>" + fCell + "</td><td style='" + TD + "'>" + rCell + "</td></tr>";
      }
      rowsHtml += "<tr><td style='" + TH + "'><b>합계</b></td><td style='" + TH + "'><b>" + N + "</b></td><td style='" + TH + "'><b>1</b></td></tr>";

      return {
        q: "다음 표는 " + ctx.who + " <b>" + N + "명</b>의 " + ctx.itemObj + " 조사하여 만든 상대도수의 분포표이다. <b>a + b</b>의 값은?" +
          "<table style='" + TBL + "'>" + rowsHtml + "</table>",
        figure: null,
        choices: m.choices,
        answer: m.answer,
        steps: [
          "(어떤 계급의 도수) = (도수의 총합) × (그 계급의 상대도수)이므로 a = " + N + " × " + fmtHund(r100[idxA], true) + " = " + aVal + "이다.",
          "상대도수의 합은 항상 1이므로 b = 1 − (" + otherR.join(" + ") + ") = " + fmtHund(b100, true) + "이다. (또는 " + f[idxB] + " ÷ " + N + " = " + fmtHund(b100, true) + ")",
          "따라서 a + b = " + aVal + " + " + fmtHund(b100, false) + " = " + fmtHund(ans100, false) + "이므로 정답은 " + m.mark + "번이다."
        ],
        figureSol: null
      };
    }
  });

  // u5-t4-L2: (A반, B반) 인원 12쌍 × 상대도수 분포 쌍(160,000+) × 질의 2 × 맥락 4 → 수백만 개
  BANK.generators.push({
    id: "u5-t4-L2",
    unit: 5,
    topic: "상대도수",
    level: 2,
    gen: function (R) {
      var contexts = [
        { item: "영어 점수", unit: "점", start: 50, w: 10 },
        { item: "수학 점수", unit: "점", start: 50, w: 10 },
        { item: "국어 점수", unit: "점", start: 50, w: 10 },
        { item: "과학 점수", unit: "점", start: 40, w: 10 }
      ];
      var ctx = R.pick(contexts);

      function makeDist() {
        for (var t = 0; t < 60; t++) {
          var u0 = R.int(1, 4);
          var u1 = R.int(2, 6);
          var u2 = R.int(4, 8);
          var u3 = R.int(2, 6);
          var u4 = 20 - u0 - u1 - u2 - u3;
          if (u4 >= 1 && u4 <= 5) return [u0, u1, u2, u3, u4];
        }
        return [2, 4, 7, 5, 2];
      }

      var sizes = [20, 40, 60, 80];
      var nA = 40, nB = 60, uA = [2, 4, 7, 5, 2], uB = [1, 5, 8, 3, 3];
      var askTop = R.pick([true, false]);

      for (var tries = 0; tries < 100; tries++) {
        var na = R.pick(sizes);
        var nb = R.pick(sizes);
        if (na === nb) continue;
        var da = makeDist();
        var db = makeDist();
        if (da.join() === db.join()) continue;
        var sa = askTop ? (da[3] + da[4]) : (da[0] + da[1]);
        var sb = askTop ? (db[3] + db[4]) : (db[0] + db[1]);
        var ca = (na * sa) / 20;
        var cb = (nb * sb) / 20;
        if (Math.abs(ca - cb) >= 2) {
          nA = na; nB = nb; uA = da; uB = db;
          break;
        }
      }

      var sumA = askTop ? (uA[3] + uA[4]) : (uA[0] + uA[1]);
      var sumB = askTop ? (uB[3] + uB[4]) : (uB[0] + uB[1]);
      var cntA = Math.round(nA * sumA / 20);
      var cntB = Math.round(nB * sumB / 20);
      var bMore = cntB > cntA;
      var ans = Math.abs(cntB - cntA);

      var dists = filterList([
        Math.abs(nB - nA),
        cntA,
        cntB,
        Math.abs(sumA - sumB) * 5,
        ans + 2,
        ans - 2,
        ans + 1,
        ans - 1,
        ans + 4,
        ans + 3
      ], function (v) { return v > 0; });

      var m = R.mc(ans, dists, function (v) { return v + "명"; });

      var ptsA = ["96,195"], ptsB = ["96,195"];
      var dotsA = "<circle cx='96' cy='195' r='3.5'/>";
      var dotsB = "";
      for (var i = 0; i < 5; i++) {
        var cx = 140 + i * 44;
        var cyA = 195 - 18 * uA[i];
        var cyB = 195 - 18 * uB[i];
        ptsA.push(cx + "," + cyA);
        ptsB.push(cx + "," + cyB);
        dotsA += "<circle cx='" + cx + "' cy='" + cyA + "' r='4'/>";
        dotsB += "<rect x='" + (cx - 3.5) + "' y='" + (cyB - 3.5) + "' width='7' height='7'/>";
      }
      ptsA.push("360,195");
      ptsB.push("360,195");
      dotsA += "<circle cx='360' cy='195' r='3.5'/>";

      var xLabels = "";
      for (var k = 0; k <= 5; k++) {
        xLabels += "<text x='" + (118 + k * 44) + "' y='217' text-anchor='middle'>" + (ctx.start + k * ctx.w) + "</text>";
      }

      var svg = "<svg viewBox='0 0 400 245' fill='none' stroke='currentColor' stroke-width='1.6'>" +
        "<g stroke='currentColor' stroke-opacity='0.18' stroke-width='1'>" +
        "<line x1='62' y1='51' x2='375' y2='51'/><line x1='62' y1='87' x2='375' y2='87'/><line x1='62' y1='123' x2='375' y2='123'/><line x1='62' y1='159' x2='375' y2='159'/></g>" +
        "<g stroke='currentColor' stroke-opacity='0.11' stroke-width='1' stroke-dasharray='3 3'>" +
        "<line x1='62' y1='69' x2='375' y2='69'/><line x1='62' y1='105' x2='375' y2='105'/><line x1='62' y1='141' x2='375' y2='141'/><line x1='62' y1='177' x2='375' y2='177'/></g>" +
        "<polyline points='" + ptsA.join(" ") + "' stroke='#1f6feb' stroke-width='2.4'/>" +
        "<g fill='#1f6feb' stroke='none'>" + dotsA + "</g>" +
        "<polyline points='" + ptsB.join(" ") + "' stroke='#d73a49' stroke-width='2.2' stroke-dasharray='6 4'/>" +
        "<g fill='#d73a49' stroke='none'>" + dotsB + "</g>" +
        "<line x1='62' y1='32' x2='62' y2='195' stroke-width='2'/>" +
        "<polyline points='62,195 71,195 75,189 80,201 84,195 380,195' stroke-width='2'/>" +
        "<g font-size='14' fill='currentColor' stroke='none'>" +
        "<text x='54' y='56' text-anchor='end'>0.4</text><text x='54' y='92' text-anchor='end'>0.3</text><text x='54' y='128' text-anchor='end'>0.2</text><text x='54' y='164' text-anchor='end'>0.1</text><text x='54' y='200' text-anchor='end'>0</text>" +
        "<text x='18' y='24'>(상대도수)</text>" + xLabels +
        "<text x='366' y='217'>(" + ctx.unit + ")</text></g>" +
        "<line x1='286' y1='26' x2='314' y2='26' stroke='#1f6feb' stroke-width='2.4'/><circle cx='300' cy='26' r='3.5' fill='#1f6feb' stroke='none'/><text x='320' y='31' font-size='14' fill='#1f6feb' stroke='none'>A반</text>" +
        "<line x1='286' y1='46' x2='314' y2='46' stroke='#d73a49' stroke-width='2.2' stroke-dasharray='5 3'/><rect x='297' y='43' width='6' height='6' fill='#d73a49' stroke='none'/><text x='320' y='51' font-size='14' fill='#d73a49' stroke='none'>B반</text></svg>";

      var s = ctx.start, w = ctx.w;
      var condText, rangeDesc, aExpr, bExpr;
      if (askTop) {
        condText = (s + 3 * w) + ctx.unit + " 이상";
        rangeDesc = "'" + (s + 3 * w) + "~" + (s + 4 * w) + ctx.unit + "', '" + (s + 4 * w) + "~" + (s + 5 * w) + ctx.unit + "'";
        aExpr = fmtHund(uA[3] * 5, true) + " + " + fmtHund(uA[4] * 5, true) + " = " + fmtHund(sumA * 5, true);
        bExpr = fmtHund(uB[3] * 5, true) + " + " + fmtHund(uB[4] * 5, true) + " = " + fmtHund(sumB * 5, true);
      } else {
        condText = (s + 2 * w) + ctx.unit + " 미만";
        rangeDesc = "'" + s + "~" + (s + w) + ctx.unit + "', '" + (s + w) + "~" + (s + 2 * w) + ctx.unit + "'";
        aExpr = fmtHund(uA[0] * 5, true) + " + " + fmtHund(uA[1] * 5, true) + " = " + fmtHund(sumA * 5, true);
        bExpr = fmtHund(uB[0] * 5, true) + " + " + fmtHund(uB[1] * 5, true) + " = " + fmtHund(sumB * 5, true);
      }
      var moreCls = bMore ? "B반이 A반보다" : "A반이 B반보다";
      var diffExpr = bMore ? (cntB + " − " + cntA + " = " + ans) : (cntA + " − " + cntB + " = " + ans);

      return {
        q: "다음 그림은 전체 학생 수가 각각 <b>" + nA + "명</b>, <b>" + nB + "명</b>인 A반과 B반 학생들의 " + ctx.item + "를 상대도수의 분포 그래프로 나타낸 것이다. 점수가 <b>" + condText + "</b>인 학생 수는 " + moreCls + " 몇 명 더 많은가?",
        figure: svg,
        choices: m.choices,
        answer: m.answer,
        steps: [
          "그래프에서 " + condText + "(" + rangeDesc + ")의 상대도수의 합을 구하면 A반은 " + aExpr + "이고, B반은 " + bExpr + "이다.",
          "A반의 전체 학생 수는 " + nA + "명이므로 " + condText + "인 학생 수는 " + nA + " × " + fmtHund(sumA * 5, true) + " = " + cntA + "(명)이다.",
          "B반의 전체 학생 수는 " + nB + "명이므로 " + condText + "인 학생 수는 " + nB + " × " + fmtHund(sumB * 5, true) + " = " + cntB + "(명)이다.",
          "따라서 " + moreCls + " " + diffExpr + "(명) 더 많으므로 정답은 " + m.mark + "번이다."
        ],
        figureSol: null
      };
    }
  });

  // u5-t4-L3: 전체 학생 비 (m:n) 26쌍 × 상대도수 (rA, rB) 조합(900+) × 맥락 4 → 약 3,600개 이상
  BANK.generators.push({
    id: "u5-t4-L3",
    unit: 5,
    topic: "상대도수",
    level: 3,
    gen: function (R) {
      var contexts = [
        { subj: "국어 성적", lo: 80, hi: 90 },
        { subj: "수학 성적", lo: 70, hi: 80 },
        { subj: "영어 성적", lo: 80, hi: 90 },
        { subj: "과학 성적", lo: 60, hi: 70 }
      ];
      var ctx = R.pick(contexts);
      var mnPairs = [
        [1, 2], [2, 1], [1, 3], [3, 1], [1, 4], [4, 1], [2, 3], [3, 2],
        [1, 5], [5, 1], [1, 6], [6, 1], [2, 5], [5, 2], [3, 4], [4, 3],
        [1, 7], [7, 1], [3, 5], [5, 3], [2, 7], [7, 2], [4, 5], [5, 4],
        [3, 7], [7, 3]
      ];
      var rPool = [];
      for (var rv = 10; rv <= 55; rv++) {
        if (rv % 2 === 0 || rv % 3 === 0 || rv % 5 === 0) rPool.push(rv);
      }

      var mRatio = 3, nRatio = 2, rA100 = 30, rB100 = 40;
      for (var tries = 0; tries < 100; tries++) {
        var pr = R.pick(mnPairs);
        var mv = pr[0], nv = pr[1], sv = mv + nv;
        var ra = R.pick(rPool);
        var ks = [];
        for (var kv = -6; kv <= 6; kv++) {
          if (kv === 0) continue;
          var rbCand = ra + kv * sv;
          if (rbCand >= 10 && rbCand <= 56) ks.push(rbCand);
        }
        if (ks.length === 0) continue;
        var rb = R.pick(ks);
        var ca = mv * ra;
        var cb = nv * rb;
        var g = R.gcd(ca, cb);
        var pv = ca / g;
        var qv = cb / g;
        if (pv <= 12 && qv <= 12 && pv !== qv && (ca + cb) % sv === 0) {
          mRatio = mv; nRatio = nv; rA100 = ra; rB100 = rb;
          break;
        }
      }

      var sumMN = mRatio + nRatio;
      var cA = mRatio * rA100;
      var cB = nRatio * rB100;
      var gAB = R.gcd(cA, cB);
      var p = cA / gAB;
      var q = cB / gAB;
      var rAll100 = Math.round((cA + cB) / sumMN);

      var dists = filterList([
        rB100,
        Math.round((rA100 + rB100) / 2),
        Math.round((nRatio * rA100 + mRatio * rB100) / sumMN),
        rAll100 + 2,
        rAll100 - 2,
        rAll100 + 4,
        rAll100 - 4,
        rAll100 + 5,
        rAll100 - 5
      ], function (v) { return v >= 5 && v <= 95; });

      var m = R.mc(rAll100, dists, function (v) { return fmtHund(v, true); });

      var bandShort = ctx.lo + "~" + ctx.hi + "점";
      var bandFull = ctx.lo + "점 이상 " + ctx.hi + "점 미만";
      var thM = "border:1px solid #cbd5e1;padding:6px 16px;background:#f8fafc";
      var tdM = "border:1px solid #cbd5e1;padding:6px 16px";
      var tbl = "<table style='" + TBL + "'>" +
        "<tr><th style='" + TH + "'>구분</th><th style='" + thM + "'>A 중학교</th><th style='" + thM + "'>B 중학교</th></tr>" +
        "<tr><td style='" + TD_HEAD + "'><b>전체 학생 수의 비</b></td><td style='" + tdM + "'>" + mRatio + "</td><td style='" + tdM + "'>" + nRatio + "</td></tr>" +
        "<tr><td style='" + TD_HEAD + "'><b>" + bandShort + " 학생 수의 비</b></td><td style='" + tdM + "'>" + p + "</td><td style='" + tdM + "'>" + q + "</td></tr>" +
        "<tr><td style='" + TD_HEAD + "'><b>" + bandShort + " 상대도수</b></td><td style='" + tdM + "'>" + fmtHund(rA100, true) + "</td><td style='" + tdM + "'><b>?</b></td></tr></table>";

      var mK = mRatio === 1 ? "k" : mRatio + "k";
      var nK = nRatio === 1 ? "k" : nRatio + "k";
      var cAK = cA === 100 ? "k" : fmtHund(cA, false) + "k";
      var cBK = cB === 100 ? "k" : fmtHund(cB, false) + "k";
      var sumCK = (cA + cB) === 100 ? "k" : fmtHund(cA + cB, false) + "k";

      return {
        q: "다음 표와 같이 A 중학교와 B 중학교 1학년 전체 학생 수의 비는 <b>" + mRatio + " : " + nRatio + "</b>이고, " + ctx.subj + "이 " + bandFull + "인 학생 수의 비는 <b>" + p + " : " + q + "</b>이다. A 중학교에서 이 계급의 상대도수가 <b>" + fmtHund(rA100, true) + "</b>일 때, A 중학교와 B 중학교 1학년 전체를 합쳤을 때 " + bandFull + "인 계급의 상대도수는?" + tbl,
        figure: null,
        choices: m.choices,
        answer: m.answer,
        steps: [
          "A 중학교와 B 중학교의 1학년 전체 학생 수를 각각 " + mK + "명, " + nK + "명(k > 0)이라 하면 두 학교 전체 학생 수의 합은 " + mK + " + " + nK + " = " + sumMN + "k(명)이다.",
          "A 중학교에서 " + bandFull + "인 계급의 상대도수가 " + fmtHund(rA100, true) + "이므로 이 계급의 학생 수는 " + mK + " × " + fmtHund(rA100, true) + " = " + cAK + "(명)이다.",
          "두 학교의 " + bandFull + "인 학생 수의 비가 " + p + " : " + q + "이므로 B 중학교의 이 계급의 학생 수는 " + cAK + " × (" + q + " / " + p + ") = " + cBK + "(명)이다.",
          "두 학교 전체에서 " + bandFull + "인 학생 수의 합은 " + cAK + " + " + cBK + " = " + sumCK + "(명)이므로 구하는 상대도수는 " + sumCK + " ÷ " + sumMN + "k = " + fmtHund(rAll100, true) + "이다. 따라서 정답은 " + m.mark + "번이다."
        ],
        figureSol: null
      };
    }
  });
})();
