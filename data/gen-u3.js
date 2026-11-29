// 중1 2학기 3단원(평면도형의 성질) 랜덤 문제 생성기 v2 (12개)
// 각 문항당 300개 이상 변형. 같은 시드는 항상 같은 문제.
(function () {
  var BANK = globalThis.BANK;

  function fix(v) { return Math.round(v * 10) / 10; }
  function rad(deg) { return deg * Math.PI / 180; }

  var KR_POLY = {
    3: "삼각형", 4: "사각형", 5: "오각형", 6: "육각형", 7: "칠각형",
    8: "팔각형", 9: "구각형", 10: "십각형", 11: "십일각형", 12: "십이각형"
  };
  function polyName(n, reg) {
    var base = KR_POLY[n] || (n + "각형");
    return (reg ? "정" : "") + base;
  }

  function diagCount(n) { return (n * (n - 3)) / 2; }

  function regPolyPts(cx, cy, r, n, startDeg) {
    var pts = [], s = startDeg === undefined ? 90 : startDeg;
    for (var i = 0; i < n; i++) {
      var th = rad(s - i * (360 / n));
      pts.push({ x: fix(cx + r * Math.cos(th)), y: fix(cy - r * Math.sin(th)) });
    }
    return pts;
  }

  function ptsAttr(pts) {
    return pts.map(function (p) { return p.x + "," + p.y; }).join(" ");
  }

  function posOnly(arr) {
    var out = [];
    for (var i = 0; i < arr.length; i++) {
      var v = arr[i];
      if (typeof v === "number" && isFinite(v) && v > 0 && Math.floor(v) === v) out.push(v);
    }
    return out;
  }

  function piFrac(R, num, den) {
    var g = R.gcd(num, den) || 1;
    var n = num / g, d = den / g;
    if (d === 1) return (n === 1 ? "" : String(n)) + "π";
    return "(" + n + "/" + d + ")π";
  }

  function piUnit(v, unit) {
    return (v === 1 ? "" : String(v)) + "π" + (unit || "");
  }

  function mulFrac(p, q) {
    return q === 1 ? String(p) : "(" + p + "/" + q + ")";
  }

  // ==================== u3-t1: 다각형의 대각선 ====================

  // m 4~17, n (m+1)~18 (105쌍) × 질문유형 4종 → 420개
  BANK.generators.push({
    id: "u3-t1-L1",
    unit: 3,
    topic: "다각형의 대각선",
    level: 1,
    gen: function (R) {
      var pairs = [];
      for (var m = 4; m <= 17; m++) {
        for (var n = m + 1; n <= 18; n++) pairs.push([m, n]);
      }
      var pr = R.pick(pairs);
      var m = pr[0], n = pr[1];
      var mode = R.int(0, 3);
      var dm = diagCount(m), dn = diagCount(n);
      var bm = m - 3, bn = n - 3;
      var nameM = polyName(m, true), nameN = polyName(n, true);

      var ans, q, steps, dist;
      if (mode === 0) {
        ans = dm + dn;
        q = "그림과 같은 " + nameM + "과 " + nameN + "에서 그을 수 있는 대각선의 총 개수의 합은?";
        dist = [dm + dn + m, dm + dn - 2, m * bm + n * bn, bm + bn, dn - dm, dm + dn + n];
      } else if (mode === 1) {
        ans = dn - dm;
        q = "그림과 같은 " + nameN + "의 대각선의 총 개수는 " + nameM + "의 대각선의 총 개수보다 몇 개 더 많은가?";
        dist = [dn - dm + 2, dn - dm - 2, n * bn - m * bm, n - m, dn + dm, dn - dm + n];
      } else if (mode === 2) {
        ans = dn + bm;
        q = "그림과 같은 " + nameN + "의 대각선의 총 개수를 a, " + nameM + "의 한 꼭짓점에서 그을 수 있는 대각선의 개수를 b라 할 때, a + b의 값은?";
        dist = [dn + dm, dn - bm, n * bn + bm, bn + bm, dn + (m - 2), dn + m];
      } else {
        ans = dn - bm;
        q = "그림과 같은 " + nameN + "의 대각선의 총 개수를 a, " + nameM + "의 한 꼭짓점에서 그을 수 있는 대각선의 개수를 b라 할 때, a − b의 값은?";
        dist = [dn + bm, dn - (m - 2), dn - m, dn - dm, n * bn - bm, dn - bm + 2];
      }

      var fmt = mode <= 1 ? function (v) { return v + "개"; } : function (v) { return String(v); };
      var mc = R.mc(ans, posOnly(dist), fmt);

      if (mode === 0) {
        steps = [
          "n각형의 대각선의 총 개수는 n(n − 3) ÷ 2이므로 " + nameM + "은 " + m + " × " + bm + " ÷ 2 = " + dm + "개, " + nameN + "은 " + n + " × " + bn + " ÷ 2 = " + dn + "개이다.",
          "따라서 대각선의 총 개수의 합은 " + dm + " + " + dn + " = " + ans + "개이다. (정답 " + mc.mark + ")"
        ];
      } else if (mode === 1) {
        steps = [
          "n각형의 대각선의 총 개수는 n(n − 3) ÷ 2이므로 " + nameN + "은 " + n + " × " + bn + " ÷ 2 = " + dn + "개, " + nameM + "은 " + m + " × " + bm + " ÷ 2 = " + dm + "개이다.",
          "따라서 " + dn + " − " + dm + " = " + ans + "개 더 많다. (정답 " + mc.mark + ")"
        ];
      } else if (mode === 2) {
        steps = [
          nameN + "의 대각선의 총 개수는 a = " + n + " × " + bn + " ÷ 2 = " + dn + "이고, " + nameM + "의 한 꼭짓점에서 그을 수 있는 대각선의 개수는 b = " + m + " − 3 = " + bm + "이다.",
          "따라서 a + b = " + dn + " + " + bm + " = " + ans + "이다. (정답 " + mc.mark + ")"
        ];
      } else {
        steps = [
          nameN + "의 대각선의 총 개수는 a = " + n + " × " + bn + " ÷ 2 = " + dn + "이고, " + nameM + "의 한 꼭짓점에서 그을 수 있는 대각선의 개수는 b = " + m + " − 3 = " + bm + "이다.",
          "따라서 a − b = " + dn + " − " + bm + " = " + ans + "이다. (정답 " + mc.mark + ")"
        ];
      }

      var pL = regPolyPts(82, 88, 56, m, 90);
      var pR = regPolyPts(238, 88, 56, n, 90);
      var svg = "<svg viewBox='0 0 320 190'>";
      svg += "<polygon points='" + ptsAttr(pL) + "' fill='#1f6feb' fill-opacity='0.06' stroke='currentColor' stroke-width='2'/>";
      for (var i = 2; i <= m - 2; i++) {
        svg += "<line x1='" + pL[0].x + "' y1='" + pL[0].y + "' x2='" + pL[i].x + "' y2='" + pL[i].y + "' stroke='#1f6feb' stroke-width='1.3' stroke-dasharray='4,3'/>";
      }
      svg += "<circle cx='" + pL[0].x + "' cy='" + pL[0].y + "' r='3.5' fill='#1f6feb'/>";
      svg += "<text x='82' y='174' font-size='14' text-anchor='middle' fill='currentColor'>" + nameM + "</text>";

      svg += "<polygon points='" + ptsAttr(pR) + "' fill='#1f6feb' fill-opacity='0.06' stroke='currentColor' stroke-width='2'/>";
      for (var j = 2; j <= n - 2; j++) {
        svg += "<line x1='" + pR[0].x + "' y1='" + pR[0].y + "' x2='" + pR[j].x + "' y2='" + pR[j].y + "' stroke='#1f6feb' stroke-width='1.3' stroke-dasharray='4,3'/>";
      }
      svg += "<circle cx='" + pR[0].x + "' cy='" + pR[0].y + "' r='3.5' fill='#1f6feb'/>";
      svg += "<text x='238' y='174' font-size='14' text-anchor='middle' fill='currentColor'>" + nameN + "</text>";
      svg += "</svg>";

      return { q: q, figure: svg, choices: mc.choices, answer: mc.answer, steps: steps, figureSol: null };
    }
  });

  // nA 5~16, nB (nA+1)~17 (78쌍) × 조건유형 3종 × 질문유형 2종 → 468개
  BANK.generators.push({
    id: "u3-t1-L2",
    unit: 3,
    topic: "다각형의 대각선",
    level: 2,
    gen: function (R) {
      var pairs = [];
      for (var a = 5; a <= 16; a++) {
        for (var b = a + 1; b <= 17; b++) pairs.push([a, b]);
      }
      var pr = R.pick(pairs);
      var nA = pr[0], nB = pr[1];
      // cond: 0=(A삼각형, B삼각형), 1=(A삼각형, B대각선), 2=(A대각선, B삼각형)
      var cond = R.int(0, 2);
      var qMode = R.int(0, 1); // 0: 합, 1: 차(B - A)
      var dA = diagCount(nA), dB = diagCount(nB);
      var tA = nA - 2, tB = nB - 2, kA = nA - 3, kB = nB - 3;

      var descA = cond === 2
        ? "한 꼭짓점에서 그을 수 있는 대각선이 " + kA + "개인 다각형 A"
        : "한 꼭짓점에서 대각선을 모두 그었더니 " + tA + "개의 삼각형으로 나누어지는 다각형 A";
      var descB = cond === 1
        ? "한 꼭짓점에서 그을 수 있는 대각선이 " + kB + "개인 다각형 B"
        : "한 꼭짓점에서 대각선을 모두 그었더니 " + tB + "개의 삼각형으로 나누어지는 다각형 B";

      var ans = qMode === 0 ? (dA + dB) : (dB - dA);
      var q = "그림과 같이 " + descA + "와 " + descB + "가 있다. " + (qMode === 0
        ? "두 다각형 A, B의 대각선의 총 개수의 합은?"
        : "다각형 B의 대각선의 총 개수에서 다각형 A의 대각선의 총 개수를 뺀 값은?");

      var wrongA1 = diagCount(nA - 1), wrongB1 = diagCount(nB - 1);
      var wrongA2 = diagCount(nA + 1), wrongB2 = diagCount(nB + 1);
      var dist = qMode === 0
        ? [wrongA1 + wrongB1, wrongA2 + wrongB2, 2 * (dA + dB), dB - dA, dA + wrongB1, wrongA2 + dB]
        : [wrongB1 - wrongA1, wrongB2 - wrongA2, 2 * (dB - dA), dA + dB, dB - wrongA1, wrongB2 - dA];

      var mc = R.mc(ans, posOnly(dist), function (v) { return v + "개"; });

      var s1A = cond === 2
        ? "A는 n − 3 = " + kA + "이므로 " + polyName(nA, false) + "(n = " + nA + ")"
        : "A는 n − 2 = " + tA + "이므로 " + polyName(nA, false) + "(n = " + nA + ")";
      var s1B = cond === 1
        ? "B는 n − 3 = " + kB + "이므로 " + polyName(nB, false) + "(n = " + nB + ")"
        : "B는 n − 2 = " + tB + "이므로 " + polyName(nB, false) + "(n = " + nB + ")";
      var steps = [
        "n각형의 한 꼭짓점에서 그을 수 있는 대각선은 (n − 3)개, 이때 생기는 삼각형은 (n − 2)개이다. 따라서 " + s1A + "이고, " + s1B + "이다.",
        "A의 대각선의 총 개수는 " + nA + " × " + kA + " ÷ 2 = " + dA + "개이고, B의 대각선의 총 개수는 " + nB + " × " + kB + " ÷ 2 = " + dB + "개이다.",
        "따라서 구하는 값은 " + (qMode === 0 ? (dA + " + " + dB) : (dB + " − " + dA)) + " = " + ans + "개이다. (정답 " + mc.mark + ")"
      ];

      var pA = regPolyPts(82, 86, 54, nA, 90);
      var pB = regPolyPts(238, 86, 54, nB, 90);
      var lblA = cond === 2 ? ("A: 대각선 " + kA + "개") : ("A: 삼각형 " + tA + "개");
      var lblB = cond === 1 ? ("B: 대각선 " + kB + "개") : ("B: 삼각형 " + tB + "개");
      var svg = "<svg viewBox='0 0 320 195'>";
      svg += "<polygon points='" + ptsAttr(pA) + "' fill='#1f6feb' fill-opacity='0.06' stroke='currentColor' stroke-width='2'/>";
      for (var i = 2; i <= nA - 2; i++) {
        svg += "<line x1='" + pA[0].x + "' y1='" + pA[0].y + "' x2='" + pA[i].x + "' y2='" + pA[i].y + "' stroke='#1f6feb' stroke-width='1.3'/>";
      }
      svg += "<circle cx='" + pA[0].x + "' cy='" + pA[0].y + "' r='3.5' fill='#1f6feb'/>";
      svg += "<text x='82' y='172' font-size='14' text-anchor='middle' fill='#1f6feb'>" + lblA + "</text>";

      svg += "<polygon points='" + ptsAttr(pB) + "' fill='#1f6feb' fill-opacity='0.06' stroke='currentColor' stroke-width='2'/>";
      for (var j = 2; j <= nB - 2; j++) {
        svg += "<line x1='" + pB[0].x + "' y1='" + pB[0].y + "' x2='" + pB[j].x + "' y2='" + pB[j].y + "' stroke='#1f6feb' stroke-width='1.3'/>";
      }
      svg += "<circle cx='" + pB[0].x + "' cy='" + pB[0].y + "' r='3.5' fill='#1f6feb'/>";
      svg += "<text x='238' y='172' font-size='14' text-anchor='middle' fill='#1f6feb'>" + lblB + "</text>";
      svg += "</svg>";

      return { q: q, figure: svg, choices: mc.choices, answer: mc.answer, steps: steps, figureSol: null };
    }
  });

  // n 5~24 (20) × k 2~9 (8) × 질문 3종 → 480개
  BANK.generators.push({
    id: "u3-t1-L3",
    unit: 3,
    topic: "다각형의 대각선",
    level: 3,
    gen: function (R) {
      var n = R.int(5, 24);
      var k = R.int(2, 9);
      var target = R.int(0, 2); // 0: A+B, 1: B, 2: A
      var nB = n + k;
      var dA = diagCount(n), dB = diagCount(nB);
      var diff = dB - dA;
      var c = (k * (k - 3)) / 2;

      var ans = target === 0 ? (dA + dB) : (target === 1 ? dB : dA);
      var askStr = target === 0
        ? "두 다각형 A, B의 대각선의 총 개수의 합은?"
        : (target === 1 ? "다각형 B의 대각선의 총 개수는?" : "다각형 A의 대각선의 총 개수는?");

      var q = "그림과 같이 두 정다각형 A, B가 있다. B의 변의 개수는 A의 변의 개수보다 " + k + "개 더 많고, B의 대각선의 총 개수는 A의 대각선의 총 개수보다 " + diff + "개 더 많다. 이때 " + askStr;

      var dA_p = diagCount(n + 1), dB_p = diagCount(nB + 1);
      var dA_m = diagCount(n - 1), dB_m = diagCount(nB - 1);
      var dist = target === 0
        ? [dA_m + dB_m, dA_p + dB_p, dB, dA + dB + k, dA + dB - k, dA + diff]
        : (target === 1
          ? [dB_m, dB_p, dA + dB, dA, dB + k, diff]
          : [dA_m, dA_p, dB, dA + dB, dA + k, diff]);

      var mc = R.mc(ans, posOnly(dist), function (v) { return v + "개"; });

      var expr = c === 0 ? (k + "n") : (c > 0 ? (k + "n + " + c) : (k + "n − " + (-c)));
      var sumTerms;
      if (k === 2) sumTerms = "(n − 1) + n";
      else if (k === 3) sumTerms = "(n − 1) + n + (n + 1)";
      else sumTerms = "(n − 1) + n + … + (n + " + (k - 2) + ")";

      var eqSolve = c === 0
        ? (k + "n = " + diff + "이므로 n = " + n + "이다.")
        : (expr + " = " + diff + "에서 " + k + "n = " + (k * n) + "이므로 n = " + n + "이다.");

      var finalLine = target === 0
        ? (polyName(n, false) + "의 대각선은 " + n + " × " + (n - 3) + " ÷ 2 = " + dA + "개, " + polyName(nB, false) + "의 대각선은 " + nB + " × " + (nB - 3) + " ÷ 2 = " + dB + "개이므로 합은 " + dA + " + " + dB + " = " + ans + "개이다. (정답 " + mc.mark + ")")
        : (target === 1
          ? ("따라서 " + polyName(nB, false) + " B의 대각선의 총 개수는 " + nB + " × " + (nB - 3) + " ÷ 2 = " + dB + "개이다. (정답 " + mc.mark + ")")
          : ("따라서 " + polyName(n, false) + " A의 대각선의 총 개수는 " + n + " × " + (n - 3) + " ÷ 2 = " + dA + "개이다. (정답 " + mc.mark + ")"));

      var steps = [
        "m각형에 꼭짓점 1개를 추가하여 (m + 1)각형을 만들면, 원래 변이었던 선분 1개가 대각선이 되고 새 꼭짓점에서 (m − 2)개의 대각선을 더 그을 수 있으므로 대각선은 모두 (m − 1)개 늘어난다.",
        "A를 n각형이라 하면 B는 (n + " + k + ")각형이므로, 꼭짓점을 " + k + "개 추가할 때 늘어나는 대각선의 개수는 " + sumTerms + " = " + expr + "이다.",
        eqSolve + " 즉 A는 " + polyName(n, false) + ", B는 " + polyName(nB, false) + "이다.",
        finalLine
      ];

      var svg = "<svg viewBox='0 0 320 185'>"
        + "<polygon points='76,42 114,56 126,95 104,130 62,136 32,108 38,66' fill='#1f6feb' fill-opacity='0.08' stroke='currentColor' stroke-width='2' stroke-dasharray='6,3'/>"
        + "<text x='78' y='96' font-size='14' text-anchor='middle' fill='currentColor'>A (n각형)</text>"
        + "<line x1='136' y1='90' x2='178' y2='90' stroke='#1f6feb' stroke-width='2'/>"
        + "<polyline points='170,84 180,90 170,96' fill='none' stroke='#1f6feb' stroke-width='2'/>"
        + "<text x='158' y='74' font-size='14' text-anchor='middle' fill='#1f6feb'>+" + k + "변</text>"
        + "<polygon points='242,32 278,44 294,76 286,114 260,138 224,138 198,114 190,76 206,44' fill='#1f6feb' fill-opacity='0.12' stroke='#1f6feb' stroke-width='2' stroke-dasharray='6,3'/>"
        + "<text x='242' y='90' font-size='14' text-anchor='middle' fill='#1f6feb'>B</text>"
        + "<text x='242' y='110' font-size='14' text-anchor='middle' fill='#1f6feb'>(n+" + k + ")각형</text>"
        + "<text x='160' y='170' font-size='14' text-anchor='middle' fill='#d73a49'>B의 대각선 수 − A의 대각선 수 = " + diff + "</text>"
        + "</svg>";

      var figureSol = "<svg viewBox='0 0 320 195'>"
        + "<polygon points='84,56 144,56 164,106 114,142 64,106' fill='none' stroke='currentColor' stroke-width='1.8'/>"
        + "<polyline points='84,56 114,22 144,56' fill='none' stroke='#d73a49' stroke-width='2.2'/>"
        + "<line x1='84' y1='56' x2='144' y2='56' stroke='#d73a49' stroke-width='2.2' stroke-dasharray='5,3'/>"
        + "<line x1='114' y1='22' x2='64' y2='106' stroke='#1f6feb' stroke-width='1.8' stroke-dasharray='4,3'/>"
        + "<line x1='114' y1='22' x2='114' y2='142' stroke='#1f6feb' stroke-width='1.8' stroke-dasharray='4,3'/>"
        + "<line x1='114' y1='22' x2='164' y2='106' stroke='#1f6feb' stroke-width='1.8' stroke-dasharray='4,3'/>"
        + "<circle cx='114' cy='22' r='4' fill='#d73a49'/>"
        + "<text x='182' y='44' font-size='14' fill='#d73a49'>새 꼭짓점 +1</text>"
        + "<text x='182' y='72' font-size='14' fill='#d73a49'>옛 변 → 대각선 (+1)</text>"
        + "<text x='182' y='100' font-size='14' fill='#1f6feb'>새 대각선 +(m−2)</text>"
        + "<text x='182' y='128' font-size='14' fill='currentColor'>합계: +(m−1)개</text>"
        + "<text x='160' y='178' font-size='14' text-anchor='middle' fill='#1f6feb'>" + expr + " = " + diff + " → n = " + n + "</text>"
        + "</svg>";

      return { q: q, figure: svg, choices: mc.choices, answer: mc.answer, steps: steps, figureSol: figureSol };
    }
  });

  // ==================== u3-t2: 다각형의 내각과 외각 ====================

  // 사각형·오각형 외각/내각 조합 3모드 (각도 70~108°, 58~86°) → 약 20000개 이상
  BANK.generators.push({
    id: "u3-t2-L1",
    unit: 3,
    topic: "다각형의 내각과 외각",
    level: 1,
    gen: function (R) {
      var mode = R.int(0, 2); // 0: 사각형 외각→외각, 1: 사각형 외각→내각, 2: 오각형 내각→내각

      function fitVerts(raw, minX, maxX, minY, maxY) {
        var xs = raw.map(function (p) { return p.x; });
        var ys = raw.map(function (p) { return p.y; });
        var loX = Math.min.apply(null, xs), hiX = Math.max.apply(null, xs);
        var loY = Math.min.apply(null, ys), hiY = Math.max.apply(null, ys);
        var sc = Math.min((maxX - minX) / (hiX - loX), (maxY - minY) / (hiY - loY));
        var cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
        var mx = (loX + hiX) / 2, my = (loY + hiY) / 2;
        return raw.map(function (p) {
          return { x: fix(cx + (p.x - mx) * sc), y: fix(cy - (p.y - my) * sc) };
        });
      }

      if (mode <= 1) {
        var e0 = 95, e1 = 85, e2 = 92, e3 = 88, L2 = 1, L3 = 1;
        for (var t = 0; t < 100; t++) {
          var a = R.int(70, 108), b = R.int(70, 108), c = R.int(70, 108), d = 360 - a - b - c;
          if (d < 70 || d > 108) continue;
          var p1 = rad(a), p2 = rad(a + b), p3 = rad(a + b + c);
          var Px = -(1 + Math.cos(p1)), Py = -Math.sin(p1);
          var det = Math.sin(rad(c));
          var l2 = (Px * Math.sin(p3) - Py * Math.cos(p3)) / det;
          var l3 = (Math.cos(p2) * Py - Math.sin(p2) * Px) / det;
          if (l2 >= 0.55 && l2 <= 1.75 && l3 >= 0.55 && l3 <= 1.75) {
            e0 = a; e1 = b; e2 = c; e3 = d; L2 = l2; L3 = l3; break;
          }
        }
        var ph = [0, e0, e0 + e1, e0 + e1 + e2];
        var raw = [{ x: 0, y: 0 }, { x: 1, y: 0 }];
        raw.push({ x: raw[1].x + Math.cos(rad(ph[1])), y: raw[1].y + Math.sin(rad(ph[1])) });
        raw.push({ x: raw[2].x + L2 * Math.cos(rad(ph[2])), y: raw[2].y + L2 * Math.sin(rad(ph[2])) });
        var V = fitVerts(raw, 88, 232, 46, 152);
        var exts = [e0, e1, e2, e3];

        var ans = mode === 0 ? e3 : (180 - e3);
        var sum3 = e0 + e1 + e2;
        var dist = mode === 0
          ? [180 - e3, e3 + 10, e3 - 10, 540 - sum3, Math.abs(e3 - 18), e3 + 20]
          : [e3, ans + 10, ans - 10, 360 - sum3 + 20, ans + 18, ans - 15];
        var mc = R.mc(ans, posOnly(dist), function (v) { return v + "°"; });

        var q = mode === 0
          ? "그림과 같은 사각형에서 세 외각의 크기가 각각 " + e0 + "°, " + e1 + "°, " + e2 + "°일 때, ∠x의 크기는?"
          : "그림과 같은 사각형에서 세 외각의 크기가 각각 " + e0 + "°, " + e1 + "°, " + e2 + "°일 때, 나머지 한 내각 ∠x의 크기는?";

        var steps = mode === 0
          ? [
            "다각형의 외각의 크기의 합은 항상 360°이다.",
            "따라서 " + e0 + "° + " + e1 + "° + " + e2 + "° + ∠x = 360°이므로 ∠x = 360° − " + sum3 + "° = " + ans + "°이다. (정답 " + mc.mark + ")"
          ]
          : [
            "사각형의 외각의 크기의 합은 360°이므로 ∠x와 이웃한 외각의 크기는 360° − (" + e0 + "° + " + e1 + "° + " + e2 + "°) = " + e3 + "°이다.",
            "한 꼭짓점에서 내각과 외각의 크기의 합은 180°이므로 ∠x = 180° − " + e3 + "° = " + ans + "°이다. (정답 " + mc.mark + ")"
          ];

        var svg = "<svg viewBox='0 0 320 200'>";
        svg += "<polygon points='" + ptsAttr(V) + "' fill='#1f6feb' fill-opacity='0.06' stroke='currentColor' stroke-width='2.2'/>";
        // 각 꼭짓점 V[(i+1)%4]에서 변 i의 연장선과 외각 e_i 표시
        for (var i = 0; i < 4; i++) {
          var vtx = V[(i + 1) % 4];
          var aStart = ph[i], aEnd = ph[i] + exts[i];
          var isTarget = (i === 3);
          if (isTarget && mode === 1) {
            // 내각 x 표시: 앞변 방향 ph[0]=0, 뒷변 방향 ph[3]+180 = 180-e3
            var rIn = 22;
            var s0x = fix(vtx.x + rIn * Math.cos(rad(0))), s0y = fix(vtx.y - rIn * Math.sin(rad(0)));
            var s1x = fix(vtx.x + rIn * Math.cos(rad(180 - e3))), s1y = fix(vtx.y - rIn * Math.sin(rad(180 - e3)));
            var midIn = (180 - e3) / 2;
            var lx = fix(vtx.x + 34 * Math.cos(rad(midIn))), ly = fix(vtx.y - 34 * Math.sin(rad(midIn)) + 5);
            svg += "<path d='M" + vtx.x + "," + vtx.y + " L" + s0x + "," + s0y + " A" + rIn + "," + rIn + " 0 0,0 " + s1x + "," + s1y + " Z' fill='#1f6feb' fill-opacity='0.18' stroke='#1f6feb' stroke-width='2'/>";
            svg += "<text x='" + lx + "' y='" + ly + "' font-size='15' text-anchor='middle' fill='#1f6feb'>x</text>";
          } else {
            var extX = fix(vtx.x + 38 * Math.cos(rad(aStart))), extY = fix(vtx.y - 38 * Math.sin(rad(aStart)));
            var rArc = 18;
            var ax0 = fix(vtx.x + rArc * Math.cos(rad(aStart))), ay0 = fix(vtx.y - rArc * Math.sin(rad(aStart)));
            var ax1 = fix(vtx.x + rArc * Math.cos(rad(aEnd))), ay1 = fix(vtx.y - rArc * Math.sin(rad(aEnd)));
            var mid = aStart + exts[i] / 2;
            var tx = fix(vtx.x + 36 * Math.cos(rad(mid))), ty = fix(vtx.y - 36 * Math.sin(rad(mid)) + 5);
            var col = isTarget ? "#1f6feb" : "currentColor";
            svg += "<line x1='" + vtx.x + "' y1='" + vtx.y + "' x2='" + extX + "' y2='" + extY + "' stroke='currentColor' stroke-width='1.6' stroke-dasharray='5,3'/>";
            svg += "<path d='M" + ax0 + "," + ay0 + " A" + rArc + "," + rArc + " 0 0,0 " + ax1 + "," + ay1 + "' fill='" + (isTarget ? "#1f6feb" : "none") + "' fill-opacity='0.18' stroke='" + col + "' stroke-width='" + (isTarget ? "2" : "1.5") + "'/>";
            svg += "<text x='" + tx + "' y='" + ty + "' font-size='" + (isTarget ? "15" : "14") + "' text-anchor='middle' fill='" + col + "'>" + (isTarget ? "x" : (exts[i] + "°")) + "</text>";
          }
        }
        svg += "</svg>";

        return { q: q, figure: svg, choices: mc.choices, answer: mc.answer, steps: steps, figureSol: null };
      } else {
        // Mode 2: 오각형의 내각의 합 = 540°
        var ex = [72, 72, 72, 72, 72], l3 = 1, l4 = 1;
        for (var t2 = 0; t2 < 100; t2++) {
          var q0 = R.int(58, 86), q1 = R.int(58, 86), q2 = R.int(58, 86), q3 = R.int(58, 86);
          var q4 = 360 - q0 - q1 - q2 - q3;
          if (q4 < 58 || q4 > 86) continue;
          var r1 = rad(q0), r2 = rad(q0 + q1), r3 = rad(q0 + q1 + q2), r4 = rad(360 - q4);
          var P2x = -(1 + Math.cos(r1) + Math.cos(r2)), P2y = -(Math.sin(r1) + Math.sin(r2));
          var det2 = Math.sin(rad(q3));
          var s3 = (P2x * Math.sin(r4) - P2y * Math.cos(r4)) / det2;
          var s4 = (Math.cos(r3) * P2y - Math.sin(r3) * P2x) / det2;
          if (s3 >= 0.55 && s3 <= 1.75 && s4 >= 0.55 && s4 <= 1.75) {
            ex = [q0, q1, q2, q3, q4]; l3 = s3; l4 = s4; break;
          }
        }
        var ph5 = [0, ex[0], ex[0] + ex[1], ex[0] + ex[1] + ex[2], 360 - ex[4]];
        var raw5 = [{ x: 0, y: 0 }, { x: 1, y: 0 }];
        raw5.push({ x: raw5[1].x + Math.cos(rad(ph5[1])), y: raw5[1].y + Math.sin(rad(ph5[1])) });
        raw5.push({ x: raw5[2].x + Math.cos(rad(ph5[2])), y: raw5[2].y + Math.sin(rad(ph5[2])) });
        raw5.push({ x: raw5[3].x + l3 * Math.cos(rad(ph5[3])), y: raw5[3].y + l3 * Math.sin(rad(ph5[3])) });
        var V5 = fitVerts(raw5, 62, 258, 22, 182);

        var ints = ex.map(function (e) { return 180 - e; });
        var ans5 = ints[4];
        var sum4 = ints[0] + ints[1] + ints[2] + ints[3];
        var dist5 = [ans5 + 10, ans5 - 10, ex[4], ans5 + 20, ans5 - 18, 720 - sum4];
        var mc5 = R.mc(ans5, posOnly(dist5), function (v) { return v + "°"; });

        var q5 = "그림과 같은 오각형에서 네 내각의 크기가 각각 " + ints[0] + "°, " + ints[1] + "°, " + ints[2] + "°, " + ints[3] + "°일 때, ∠x의 크기는?";
        var steps5 = [
          "오각형의 내각의 크기의 합은 180° × (5 − 2) = 540°이다.",
          "네 내각의 합은 " + ints[0] + "° + " + ints[1] + "° + " + ints[2] + "° + " + ints[3] + "° = " + sum4 + "°이므로 ∠x = 540° − " + sum4 + "° = " + ans5 + "°이다. (정답 " + mc5.mark + ")"
        ];

        var svg5 = "<svg viewBox='0 0 320 205'>";
        svg5 += "<polygon points='" + ptsAttr(V5) + "' fill='#1f6feb' fill-opacity='0.06' stroke='currentColor' stroke-width='2.2'/>";
        for (var k = 0; k < 5; k++) {
          var v5 = V5[(k + 1) % 5];
          var fwd = ph5[(k + 1) % 5], bwd = ph5[k] + 180;
          var r5 = 19;
          var x0 = fix(v5.x + r5 * Math.cos(rad(fwd))), y0 = fix(v5.y - r5 * Math.sin(rad(fwd)));
          var x1 = fix(v5.x + r5 * Math.cos(rad(bwd))), y1 = fix(v5.y - r5 * Math.sin(rad(bwd)));
          var mid5 = ph5[k] + ex[k] / 2 + 90;
          var tx5 = fix(v5.x + 31 * Math.cos(rad(mid5))), ty5 = fix(v5.y - 31 * Math.sin(rad(mid5)) + 5);
          var isT5 = (k === 4);
          var col5 = isT5 ? "#1f6feb" : "currentColor";
          svg5 += "<path d='M" + x0 + "," + y0 + " A" + r5 + "," + r5 + " 0 0,0 " + x1 + "," + y1 + "' fill='none' stroke='" + col5 + "' stroke-width='" + (isT5 ? "2" : "1.5") + "'/>";
          svg5 += "<text x='" + tx5 + "' y='" + ty5 + "' font-size='" + (isT5 ? "15" : "14") + "' text-anchor='middle' fill='" + col5 + "'>" + (isT5 ? "x" : (ints[k] + "°")) + "</text>";
        }
        svg5 += "</svg>";

        return { q: q5, figure: svg5, choices: mc5.choices, answer: mc5.answer, steps: steps5, figureSol: null };
      }
    }
  });

  // ∠B, ∠C 짝수각 (495쌍) × 질문유형 2종(B,C→D / B,D→C) → 990개
  BANK.generators.push({
    id: "u3-t2-L2",
    unit: 3,
    topic: "다각형의 내각과 외각",
    level: 2,
    gen: function (R) {
      var pairs = [];
      for (var b = 18; b <= 43; b++) {
        for (var c = 18; c <= 43; c++) {
          if (b + c >= 40 && b + c <= 68) pairs.push([2 * b, 2 * c]);
        }
      }
      var pr = R.pick(pairs);
      var B = pr[0], C = pr[1];
      var A = 180 - B - C;
      var D = A / 2;
      var mode = R.int(0, 1); // 0: B,C → D; 1: B,D → C

      var ans = mode === 0 ? D : C;
      var dist = mode === 0
        ? [A, D + 6, D - 6, Math.round((B + C) / 2), 90 - D, D + 10]
        : [180 - B - D, C + 10, C - 10, 90 - D, 180 - B - 2 * D + 8, B];
      var mc = R.mc(ans, posOnly(dist), function (v) { return v + "°"; });

      var q = mode === 0
        ? "그림의 △ABC에서 ∠B의 이등분선과 ∠C의 외각의 이등분선의 교점을 D라 하자. ∠B = " + B + "°, ∠C = " + C + "°일 때, ∠D의 크기는?"
        : "그림의 △ABC에서 ∠B의 이등분선과 ∠C의 외각의 이등분선의 교점을 D라 하자. ∠B = " + B + "°, ∠D = " + D + "°일 때, ∠ACB의 크기는?";

      var steps = mode === 0
        ? [
          "△ABC의 세 내각의 크기의 합은 180°이므로 ∠A = 180° − (" + B + "° + " + C + "°) = " + A + "°이다.",
          "∠ABD = ∠DBC = a, ∠ACD = ∠DCE = b라 하면 △ABC의 외각의 성질에 의해 2b = ∠A + 2a이므로 b − a = " + A + "° ÷ 2 = " + D + "°이다.",
          "△DBC의 외각의 성질에 의해 b = ∠D + a이므로 ∠D = b − a = " + D + "°이다. (정답 " + mc.mark + ")"
        ]
        : [
          "∠ABD = ∠DBC = a, ∠ACD = ∠DCE = b라 하면 △DBC의 외각의 성질에 의해 b = ∠D + a이므로 b − a = " + D + "°이다.",
          "△ABC의 외각의 성질에 의해 2b = ∠A + 2a이므로 ∠A = 2(b − a) = 2 × " + D + "° = " + A + "°이다.",
          "△ABC의 세 내각의 합은 180°이므로 ∠ACB = 180° − (" + A + "° + " + B + "°) = " + C + "°이다. (정답 " + mc.mark + ")"
        ];

      // 정확한 삼각법 좌표 계산 (B=(0,0), C=(1,0))
      var ba = Math.sin(rad(C)) / Math.sin(rad(A));
      var Ax = ba * Math.cos(rad(B)), Ay = ba * Math.sin(rad(B));
      var bd = Math.cos(rad(C / 2)) / Math.sin(rad(D));
      var Dx = bd * Math.cos(rad(B / 2)), Dy = bd * Math.sin(rad(B / 2));
      var Ex = Math.max(Dx + 0.3, 1.55);

      var minX = Math.min(0, Ax), maxX = Math.max(Ex, Dx);
      var maxY = Math.max(Ay, Dy);
      var sc = Math.min(238 / (maxX - minX), 118 / maxY);
      var ox = 36 - minX * sc, oy = 166;
      function tx(x) { return fix(ox + x * sc); }
      function ty(y) { return fix(oy - y * sc); }

      var pB = { x: tx(0), y: ty(0) }, pC = { x: tx(1), y: ty(0) };
      var pA = { x: tx(Ax), y: ty(Ay) }, pD = { x: tx(Dx), y: ty(Dy) };
      var pE = { x: tx(Ex), y: ty(0) };

      // 각도 이등분 표시점
      var bDot1x = fix(pB.x + 28 * Math.cos(rad(B * 0.25))), bDot1y = fix(pB.y - 28 * Math.sin(rad(B * 0.25)));
      var bDot2x = fix(pB.x + 28 * Math.cos(rad(B * 0.75))), bDot2y = fix(pB.y - 28 * Math.sin(rad(B * 0.75)));
      var extC = 180 - C;
      var cM1x = fix(pC.x + 24 * Math.cos(rad(extC * 0.25))), cM1y = fix(pC.y - 24 * Math.sin(rad(extC * 0.25)));
      var cM2x = fix(pC.x + 24 * Math.cos(rad(extC * 0.75))), cM2y = fix(pC.y - 24 * Math.sin(rad(extC * 0.75)));

      var dLblX = fix(pD.x - 28 * Math.cos(rad((B / 2 + (180 - C) / 2) / 2)));
      var dLblY = fix(pD.y + 28 * Math.sin(rad((B / 2 + (180 - C) / 2) / 2)) + 4);
      var cLblX = fix(pC.x + 28 * Math.cos(rad(180 - C / 2)));
      var cLblY = fix(pC.y - 28 * Math.sin(rad(180 - C / 2)) + 4);

      var svg = "<svg viewBox='0 0 320 205'>"
        + "<line x1='" + pB.x + "' y1='" + pB.y + "' x2='" + pE.x + "' y2='" + pE.y + "' stroke='currentColor' stroke-width='2'/>"
        + "<polygon points='" + pB.x + "," + pB.y + " " + pC.x + "," + pC.y + " " + pA.x + "," + pA.y + "' fill='none' stroke='currentColor' stroke-width='2.2'/>"
        + "<line x1='" + pB.x + "' y1='" + pB.y + "' x2='" + pD.x + "' y2='" + pD.y + "' stroke='#1f6feb' stroke-width='2'/>"
        + "<line x1='" + pC.x + "' y1='" + pC.y + "' x2='" + pD.x + "' y2='" + pD.y + "' stroke='#1f6feb' stroke-width='2'/>"
        + "<circle cx='" + bDot1x + "' cy='" + bDot1y + "' r='2.5' fill='#1f6feb'/>"
        + "<circle cx='" + bDot2x + "' cy='" + bDot2y + "' r='2.5' fill='#1f6feb'/>"
        + "<line x1='" + fix(cM1x - 3) + "' y1='" + fix(cM1y - 3) + "' x2='" + fix(cM1x + 3) + "' y2='" + fix(cM1y + 3) + "' stroke='#d73a49' stroke-width='1.8'/>"
        + "<line x1='" + fix(cM1x + 3) + "' y1='" + fix(cM1y - 3) + "' x2='" + fix(cM1x - 3) + "' y2='" + fix(cM1y + 3) + "' stroke='#d73a49' stroke-width='1.8'/>"
        + "<line x1='" + fix(cM2x - 3) + "' y1='" + fix(cM2y - 3) + "' x2='" + fix(cM2x + 3) + "' y2='" + fix(cM2y + 3) + "' stroke='#d73a49' stroke-width='1.8'/>"
        + "<line x1='" + fix(cM2x + 3) + "' y1='" + fix(cM2y - 3) + "' x2='" + fix(cM2x - 3) + "' y2='" + fix(cM2y + 3) + "' stroke='#d73a49' stroke-width='1.8'/>"
        + "<text x='" + pA.x + "' y='" + fix(pA.y - 10) + "' font-size='14' text-anchor='middle' fill='currentColor'>A</text>"
        + "<text x='" + pB.x + "' y='" + fix(pB.y + 18) + "' font-size='14' text-anchor='middle' fill='currentColor'>B</text>"
        + "<text x='" + pC.x + "' y='" + fix(pC.y + 18) + "' font-size='14' text-anchor='middle' fill='currentColor'>C</text>"
        + "<text x='" + fix(pD.x + 10) + "' y='" + fix(pD.y - 4) + "' font-size='14' fill='#1f6feb'>D</text>"
        + "<text x='" + pE.x + "' y='" + fix(pE.y + 18) + "' font-size='14' text-anchor='middle' fill='currentColor'>E</text>"
        + "<text x='" + fix((pB.x + pC.x) / 2) + "' y='199' font-size='14' text-anchor='middle' fill='currentColor'>∠B = " + B + "°</text>"
        + "<text x='" + cLblX + "' y='" + cLblY + "' font-size='" + (mode === 1 ? "15" : "14") + "' text-anchor='middle' fill='" + (mode === 1 ? "#1f6feb" : "currentColor") + "'>" + (mode === 1 ? "x" : (C + "°")) + "</text>"
        + "<text x='" + dLblX + "' y='" + dLblY + "' font-size='" + (mode === 0 ? "15" : "14") + "' text-anchor='middle' fill='#1f6feb'>" + (mode === 0 ? "x" : (D + "°")) + "</text>"
        + "</svg>";

      return { q: q, figure: svg, choices: mc.choices, answer: mc.answer, steps: steps, figureSol: null };
    }
  });

  // 볼록 n각형(n 5~8) 별 × 주어진 두 뾰족각 (a1, a2) → 약 8000개
  BANK.generators.push({
    id: "u3-t2-L3",
    unit: 3,
    topic: "다각형의 내각과 외각",
    level: 3,
    gen: function (R) {
      var configs = [
        { n: 5, lo: 22, hi: 54 },
        { n: 6, lo: 40, hi: 80 },
        { n: 7, lo: 50, hi: 98 },
        { n: 8, lo: 60, hi: 110 }
      ];
      var cfg = R.pick(configs);
      var n = cfg.n;
      var a1 = R.int(cfg.lo, cfg.hi);
      var a2 = R.int(cfg.lo, cfg.hi);
      var total = 180 * (n - 4);
      var ans = total - a1 - a2;
      var letters = ["a", "b", "c", "d", "e", "f", "g", "h"];
      var rem = [];
      for (var i = 0; i < n - 2; i++) rem.push("∠" + letters[i]);

      var dist = [
        total,
        total + 180 - a1 - a2,
        total + 360 - a1 - a2,
        180 * (n - 2) - a1 - a2,
        ans + a1,
        ans - 18,
        ans + 18
      ];
      var mc = R.mc(ans, posOnly(dist), function (v) { return v + "°"; });

      var q = "그림과 같이 볼록" + polyName(n, false) + "의 각 변을 연장하여 만든 별 모양 도형에서 두 뾰족한 각의 크기가 각각 " + a1 + "°, " + a2 + "°일 때, 나머지 " + (n - 2) + "개의 뾰족한 각의 합 " + rem.join(" + ") + "의 크기는?";

      var steps = [
        "가운데 볼록" + polyName(n, false) + "의 각 변을 밑변으로 하는 바깥쪽 삼각형은 모두 " + n + "개이므로, 이 " + n + "개 삼각형의 내각의 총합은 180° × " + n + " = " + (180 * n) + "°이다.",
        "각 바깥쪽 삼각형의 두 밑각은 가운데 " + polyName(n, false) + "의 외각이다. 시계 방향으로 잡은 외각 " + n + "개의 합은 360°이고, 반시계 방향으로 잡은 외각 " + n + "개의 합도 360°이다.",
        "따라서 " + n + "개의 뾰족한 각의 총합은 " + (180 * n) + "° − 360° − 360° = " + total + "°이다.",
        "주어진 두 각의 합이 " + a1 + "° + " + a2 + "° = " + (a1 + a2) + "°이므로, 구하는 각의 합은 " + total + "° − " + (a1 + a2) + "° = " + ans + "°이다. (정답 " + mc.mark + ")"
      ];

      // 별 꼭짓점 및 내부 다각형 좌표
      var cx = 160, cy = 104, rOut = 74;
      var rIn = rOut * Math.cos(2 * Math.PI / n) / Math.cos(Math.PI / n);
      var tips = [], inner = [];
      for (var k = 0; k < n; k++) {
        var angT = rad(90 - k * (360 / n));
        tips.push({ x: fix(cx + rOut * Math.cos(angT)), y: fix(cy - rOut * Math.sin(angT)), ang: angT });
        var angI = rad(90 - (k + 0.5) * (360 / n));
        inner.push({ x: fix(cx + rIn * Math.cos(angI)), y: fix(cy - rIn * Math.sin(angI)) });
      }

      var svg = "<svg viewBox='0 0 320 212'>";
      for (var s = 0; s < n; s++) {
        var p1 = tips[s], p2 = tips[(s + 2) % n];
        svg += "<line x1='" + p1.x + "' y1='" + p1.y + "' x2='" + p2.x + "' y2='" + p2.y + "' stroke='currentColor' stroke-width='2'/>";
      }
      for (var u = 0; u < n; u++) {
        var lx = fix(cx + (rOut + 17) * Math.cos(tips[u].ang));
        var ly = fix(cy - (rOut + 17) * Math.sin(tips[u].ang) + 5);
        var isGiven = u >= n - 2;
        var lbl = u === n - 2 ? (a1 + "°") : (u === n - 1 ? (a2 + "°") : letters[u]);
        svg += "<text x='" + lx + "' y='" + ly + "' font-size='14' text-anchor='middle' fill='" + (isGiven ? "#d73a49" : "#1f6feb") + "'>" + lbl + "</text>";
      }
      svg += "</svg>";

      var figureSol = "<svg viewBox='0 0 320 218'>";
      figureSol += "<polygon points='" + ptsAttr(inner) + "' fill='#1f6feb' fill-opacity='0.14' stroke='#1f6feb' stroke-width='2.2'/>";
      for (var s2 = 0; s2 < n; s2++) {
        var q1 = tips[s2], q2 = tips[(s2 + 2) % n];
        figureSol += "<line x1='" + q1.x + "' y1='" + q1.y + "' x2='" + q2.x + "' y2='" + q2.y + "' stroke='currentColor' stroke-width='1.5'/>";
      }
      for (var eIdx = 0; eIdx < n; eIdx++) {
        figureSol += "<circle cx='" + inner[eIdx].x + "' cy='" + inner[eIdx].y + "' r='3' fill='#d73a49'/>";
      }
      figureSol += "<text x='160' y='109' font-size='14' text-anchor='middle' fill='#1f6feb'>" + polyName(n, false) + "</text>";
      figureSol += "<text x='160' y='204' font-size='14' text-anchor='middle' fill='#d73a49'>총합 " + total + "° − (" + a1 + "°+" + a2 + "°) = " + ans + "°</text>";
      figureSol += "</svg>";

      return { q: q, figure: svg, choices: mc.choices, answer: mc.answer, steps: steps, figureSol: figureSol };
    }
  });

  // ==================== u3-t3: 부채꼴의 호의 길이와 넓이 ====================

  function drawSectorSVG(rText, angDeg, angText, arcText, areaText) {
    var big = angDeg > 160;
    var ox = 160, oy = big ? 118 : 146;
    var Rpx = big ? 68 : 76;
    var aA = rad(90 + angDeg / 2), aB = rad(90 - angDeg / 2);
    var Ax = fix(ox + Rpx * Math.cos(aA)), Ay = fix(oy - Rpx * Math.sin(aA));
    var Bx = fix(ox + Rpx * Math.cos(aB)), By = fix(oy - Rpx * Math.sin(aB));
    var large = angDeg > 180 ? 1 : 0;

    var rIn = big ? 18 : 22;
    var iAx = fix(ox + rIn * Math.cos(aA)), iAy = fix(oy - rIn * Math.sin(aA));
    var iBx = fix(ox + rIn * Math.cos(aB)), iBy = fix(oy - rIn * Math.sin(aB));

    // 반지름 OB 바깥쪽 중점 라벨
    var midOBx = (ox + Bx) / 2, midOBy = (oy + By) / 2;
    var nx = Math.sin(aB), ny = Math.cos(aB); // OB에서 아래-오른쪽 법선
    var rLx = fix(midOBx + 22 * nx), rLy = fix(midOBy + 22 * ny + 5);
    var lblAx = fix(ox + (Rpx + 15) * Math.cos(aA)), lblAy = fix(oy - (Rpx + 15) * Math.sin(aA) + 5);
    var lblBx = fix(ox + (Rpx + 15) * Math.cos(aB)), lblBy = fix(oy - (Rpx + 15) * Math.sin(aB) + 5);
    var angY = big ? fix(oy - 23) : fix(oy - 30);
    var areaY = big ? fix(oy - 44) : fix(oy - Rpx + 22);

    var svg = "<svg viewBox='0 0 320 198'>";
    svg += "<path d='M" + ox + "," + oy + " L" + Ax + "," + Ay + " A" + Rpx + "," + Rpx + " 0 " + large + ",1 " + Bx + "," + By + " Z' fill='#1f6feb' fill-opacity='0.14' stroke='currentColor' stroke-width='2.2'/>";
    svg += "<path d='M" + iAx + "," + iAy + " A" + rIn + "," + rIn + " 0 " + large + ",1 " + iBx + "," + iBy + "' fill='none' stroke='#1f6feb' stroke-width='2'/>";
    svg += "<text x='" + ox + "' y='" + fix(oy + 20) + "' font-size='14' text-anchor='middle' fill='currentColor'>O</text>";
    svg += "<text x='" + lblAx + "' y='" + lblAy + "' font-size='14' text-anchor='middle' fill='currentColor'>A</text>";
    svg += "<text x='" + lblBx + "' y='" + lblBy + "' font-size='14' text-anchor='middle' fill='currentColor'>B</text>";
    svg += "<text x='" + ox + "' y='" + angY + "' font-size='14' text-anchor='middle' fill='#1f6feb'>" + angText + "</text>";
    svg += "<text x='" + rLx + "' y='" + rLy + "' font-size='14' text-anchor='middle' fill='currentColor'>" + rText + "</text>";
    if (arcText) {
      svg += "<text x='" + ox + "' y='" + fix(oy - Rpx - 11) + "' font-size='14' text-anchor='middle' fill='#1f6feb'>" + arcText + "</text>";
    }
    if (areaText) {
      svg += "<text x='" + ox + "' y='" + areaY + "' font-size='14' text-anchor='middle' fill='currentColor'>" + areaText + "</text>";
    }
    svg += "</svg>";
    return svg;
  }

  // r 4~36 × 중심각 30°~270° (정수π쌍) × 넓이/호 2종 → 약 560개
  BANK.generators.push({
    id: "u3-t3-L1",
    unit: 3,
    topic: "부채꼴의 호의 길이와 넓이",
    level: 1,
    gen: function (R) {
      var mode = R.int(0, 1); // 0: 넓이, 1: 호의 길이
      var list = [];
      for (var r = 4; r <= 36; r++) {
        for (var x = 30; x <= 270; x++) {
          if (x % 5 !== 0 && x % 6 !== 0) continue;
          if (mode === 0) {
            if ((r * r * x) % 360 === 0) list.push([r, x]);
          } else {
            if ((r * x) % 180 === 0) list.push([r, x]);
          }
        }
      }
      var pr = R.pick(list);
      var r = pr[0], x = pr[1];
      var fracStr = R.frac(x, 360);

      if (mode === 0) {
        var ans = (r * r * x) / 360;
        var lVal = Math.round((2 * r * x) / 360);
        var dist = [lVal, ans * 2, Math.floor(ans / 2), ans + r, ans - r, Math.round(ans * 3 / 2)];
        var mc = R.mc(ans, posOnly(dist), function (v) { return piUnit(v, " cm²"); });
        var q = "그림과 같이 반지름의 길이가 " + r + " cm이고 중심각의 크기가 " + x + "°인 부채꼴 OAB의 넓이는?";
        var steps = [
          "반지름의 길이가 r이고 중심각의 크기가 x°인 부채꼴의 넓이는 πr² × (x / 360)이다.",
          "r = " + r + ", x = " + x + "을 대입하면 부채꼴 OAB의 넓이는 π × " + r + "² × (" + x + " / 360) = " + (r * r) + "π × (" + fracStr + ") = " + piUnit(ans, " cm²") + "이다. (정답 " + mc.mark + ")"
        ];
        return { q: q, figure: drawSectorSVG(r + " cm", x, x + "°", null, null), choices: mc.choices, answer: mc.answer, steps: steps, figureSol: null };
      } else {
        var ansL = (r * x) / 180;
        var sVal = Math.round((r * r * x) / 360);
        var distL = [sVal, ansL * 2, Math.floor(ansL / 2), ansL + 2, ansL + r, ansL - 2];
        var mcL = R.mc(ansL, posOnly(distL), function (v) { return piUnit(v, " cm"); });
        var qL = "그림과 같이 반지름의 길이가 " + r + " cm이고 중심각의 크기가 " + x + "°인 부채꼴 OAB의 호의 길이는?";
        var stepsL = [
          "반지름의 길이가 r이고 중심각의 크기가 x°인 부채꼴의 호의 길이는 2πr × (x / 360)이다.",
          "r = " + r + ", x = " + x + "을 대입하면 호 AB의 길이는 2π × " + r + " × (" + x + " / 360) = " + (2 * r) + "π × (" + fracStr + ") = " + piUnit(ansL, " cm") + "이다. (정답 " + mcL.mark + ")"
        ];
        return { q: qL, figure: drawSectorSVG(r + " cm", x, x + "°", null, null), choices: mcL.choices, answer: mcL.answer, steps: stepsL, figureSol: null };
      }
    }
  });

  // r 4~42 × x 30°~270° (정수 l, S쌍 ~300) × 질문유형 2종(l,S→x / l,x→S) → 약 600개
  BANK.generators.push({
    id: "u3-t3-L2",
    unit: 3,
    topic: "부채꼴의 호의 길이와 넓이",
    level: 2,
    gen: function (R) {
      var list = [];
      for (var r = 4; r <= 42; r++) {
        for (var x = 30; x <= 270; x++) {
          if ((r * x) % 180 !== 0) continue;
          var l = (r * x) / 180;
          if ((r * l) % 2 !== 0) continue;
          list.push([r, x, l, (r * l) / 2]);
        }
      }
      var item = R.pick(list);
      var r = item[0], x = item[1], l = item[2], S = item[3];
      var mode = R.int(0, 1); // 0: l, S → x; 1: l, x → S
      var lPi = piUnit(l, ""), sPi = piUnit(S, "");

      if (mode === 0) {
        var dist = [x + 12, x - 12, x + 18, x - 18, Math.floor(x / 2), x + 24, 360 - x];
        var mc = R.mc(x, posOnly(dist), function (v) { return v + "°"; });
        var q = "그림과 같이 반지름의 길이가 r cm, 호의 길이가 " + lPi + " cm이고 넓이가 " + sPi + " cm²인 부채꼴의 중심각의 크기 x는?";
        var steps = [
          "부채꼴의 넓이 공식 S = (1/2)rl에 S = " + sPi + ", l = " + lPi + "를 대입하면 " + sPi + " = (1/2) × r × " + lPi + "이므로 r = " + r + "이다.",
          "호의 길이 공식 l = 2πr × (x / 360)에 r = " + r + ", l = " + lPi + "를 대입하면 " + lPi + " = " + (2 * r) + "π × (x / 360)이다.",
          "따라서 x / 360 = " + R.frac(l, 2 * r) + "이므로 x = 360 × (" + R.frac(l, 2 * r) + ") = " + x + "°이다. (정답 " + mc.mark + ")"
        ];
        var fig = drawSectorSVG("r cm", x, "x°", lPi + " cm", "넓이 " + sPi + " cm²");
        return { q: q, figure: fig, choices: mc.choices, answer: mc.answer, steps: steps, figureSol: null };
      } else {
        var distS = [S * 2, Math.floor(S / 2), S + l, S - l, r * l, S + r];
        var mcS = R.mc(S, posOnly(distS), function (v) { return piUnit(v, " cm²"); });
        var qS = "그림과 같이 중심각의 크기가 " + x + "°이고 호의 길이가 " + lPi + " cm인 부채꼴 OAB의 넓이는?";
        var stepsS = [
          "부채꼴의 반지름의 길이를 r cm라 하면 호의 길이 공식 l = 2πr × (x / 360)에서 " + lPi + " = 2πr × (" + x + " / 360)이다.",
          "이를 풀면 r = " + l + " × 180 ÷ " + x + " = " + r + "이다.",
          "따라서 부채꼴의 넓이는 S = (1/2)rl = (1/2) × " + r + " × " + lPi + " = " + sPi + " cm²이다. (정답 " + mcS.mark + ")"
        ];
        var figS = drawSectorSVG("r cm", x, x + "°", lPi + " cm", null);
        return { q: qS, figure: figS, choices: mcS.choices, answer: mcS.answer, steps: stepsS, figureSol: null };
      }
    }
  });

  // 정삼각형(110) + 정사각형(120) + 직사각형(318) 울타리 (정수π쌍) → 약 548개
  BANK.generators.push({
    id: "u3-t3-L3",
    unit: 3,
    topic: "부채꼴의 호의 길이와 넓이",
    level: 3,
    gen: function (R) {
      var shape = R.int(0, 2); // 0: 정삼각형, 1: 정사각형, 2: 직사각형

      if (shape === 0) {
        var list0 = [];
        for (var a0 = 6; a0 <= 36; a0++) {
          var maxL0 = Math.floor(a0 * 1.5);
          for (var L0 = a0 + 1; L0 <= maxL0; L0++) {
            var d0 = L0 - a0;
            if ((5 * L0 * L0 + 4 * d0 * d0) % 6 === 0) list0.push([a0, L0, d0]);
          }
        }
        var p0 = R.pick(list0);
        var a = p0[0], L = p0[1], d = p0[2];
        var ans = (5 * L * L + 4 * d * d) / 6;
        var bigOnly = Math.round(5 * L * L / 6);
        var dist = [bigOnly, ans + d * d, ans - d * d, L * L, ans + 2, ans - 2, Math.round((5 * L * L + 2 * d * d) / 6)];
        var mc = R.mc(ans, posOnly(dist), function (v) { return piUnit(v, " m²"); });

        var q = "그림과 같이 한 변의 길이가 " + a + " m인 정삼각형 모양의 울타리의 한 꼭짓점 A에 길이가 " + L + " m인 끈으로 강아지가 묶여 있다. 강아지가 울타리 안으로는 들어갈 수 없을 때, 울타리 밖에서 움직일 수 있는 영역의 최대 넓이는?";
        var bigStr = piFrac(R, 5 * L * L, 6), smStr = piFrac(R, d * d, 3);
        var steps = [
          "정삼각형의 한 내각은 60°이므로 꼭짓점 A를 중심으로 반지름이 " + L + " m, 중심각이 360° − 60° = 300°인 큰 부채꼴 영역을 움직일 수 있다. 넓이는 π × " + L + "² × (300 / 360) = " + bigStr + " m²이다.",
          "끈이 변 AB를 지나 꼭짓점 B에 걸리면 남은 끈의 길이는 " + L + " − " + a + " = " + d + " m이고 외각 120°만큼 더 움직일 수 있다. 이 넓이는 π × " + d + "² × (120 / 360) = " + smStr + " m²이다.",
          "꼭짓점 C에 걸렸을 때도 같은 넓이 " + smStr + " m²의 부채꼴이 생긴다. (" + d + " + " + d + " = " + (2 * d) + " ≤ " + a + "이므로 두 작은 부채꼴은 겹치지 않는다.)",
          "따라서 구하는 최대 넓이는 " + bigStr + " + " + smStr + " + " + smStr + " = " + ans + "π m²이다. (정답 " + mc.mark + ")"
        ];

        var sc = 68 / L, ap = a * sc, dp = d * sc;
        var h = ap * 0.866;
        var Ax = 160, Ay = 98;
        var Bx = fix(Ax - ap / 2), By = fix(Ay + h);
        var Cx = fix(Ax + ap / 2), Cy = fix(Ay + h);
        var dogX = fix(Ax + 68 * Math.cos(rad(35))), dogY = fix(Ay - 68 * Math.sin(rad(35)));

        var fig = "<svg viewBox='0 0 320 205'>"
          + "<polygon points='" + Ax + "," + Ay + " " + Bx + "," + By + " " + Cx + "," + Cy + "' fill='currentColor' fill-opacity='0.14' stroke='currentColor' stroke-width='2.2'/>"
          + "<line x1='" + Ax + "' y1='" + Ay + "' x2='" + dogX + "' y2='" + dogY + "' stroke='#1f6feb' stroke-width='2.4'/>"
          + "<circle cx='" + Ax + "' cy='" + Ay + "' r='4' fill='#1f6feb'/>"
          + "<circle cx='" + dogX + "' cy='" + dogY + "' r='4.5' fill='#d73a49'/>"
          + "<text x='" + fix(Ax - 15) + "' y='" + fix(Ay - 4) + "' font-size='14' fill='#1f6feb'>A</text>"
          + "<text x='" + fix(Bx - 15) + "' y='" + fix(By + 14) + "' font-size='14' fill='currentColor'>B</text>"
          + "<text x='" + fix(Cx + 6) + "' y='" + fix(Cy + 14) + "' font-size='14' fill='currentColor'>C</text>"
          + "<text x='160' y='" + fix(By + 18) + "' font-size='14' text-anchor='middle' fill='currentColor'>" + a + " m</text>"
          + "<text x='" + fix((Ax + dogX) / 2 + 12) + "' y='" + fix((Ay + dogY) / 2 - 8) + "' font-size='14' fill='#1f6feb'>" + L + " m</text>"
          + "<text x='160' y='194' font-size='14' text-anchor='middle' fill='currentColor'>정삼각형 울타리</text>"
          + "</svg>";

        var bLx = fix(Ax - 34), bLy = fix(Ay + 68 * 0.866);
        var bRx = fix(Ax + 34), bRy = fix(Ay + 68 * 0.866);
        var fSol = "<svg viewBox='0 0 320 212'>"
          + "<path d='M" + Ax + "," + Ay + " L" + bLx + "," + bLy + " A68,68 0 1,1 " + bRx + "," + bRy + " Z' fill='#1f6feb' fill-opacity='0.14' stroke='#1f6feb' stroke-width='2'/>"
          + "<path d='M" + Bx + "," + By + " L" + bLx + "," + bLy + " A" + fix(dp) + "," + fix(dp) + " 0 0,0 " + fix(Bx + dp) + "," + By + " Z' fill='#d73a49' fill-opacity='0.22' stroke='#d73a49' stroke-width='2'/>"
          + "<path d='M" + Cx + "," + Cy + " L" + fix(Cx - dp) + "," + Cy + " A" + fix(dp) + "," + fix(dp) + " 0 0,0 " + bRx + "," + bRy + " Z' fill='#d73a49' fill-opacity='0.22' stroke='#d73a49' stroke-width='2'/>"
          + "<polygon points='" + Ax + "," + Ay + " " + Bx + "," + By + " " + Cx + "," + Cy + "' fill='currentColor' fill-opacity='0.2' stroke='currentColor' stroke-width='2'/>"
          + "<text x='160' y='54' font-size='14' text-anchor='middle' fill='#1f6feb'>300°, r=" + L + " m</text>"
          + "<text x='160' y='198' font-size='14' text-anchor='middle' fill='#d73a49'>작은 부채꼴(120°, r=" + d + " m) × 2 → 총 " + ans + "π m²</text>"
          + "</svg>";

        return { q: q, figure: fig, choices: mc.choices, answer: mc.answer, steps: steps, figureSol: fSol };
      } else if (shape === 1) {
        var list1 = [];
        for (var a1 = 4; a1 <= 32; a1 += 2) {
          for (var L1 = a1 + 2; L1 < 2 * a1; L1 += 2) list1.push([a1, L1, L1 - a1]);
        }
        var p1 = R.pick(list1);
        var aS = p1[0], LS = p1[1], dS = p1[2];
        var ansS = (3 * LS * LS + 2 * dS * dS) / 4;
        var bigS = (3 * LS * LS) / 4;
        var smS = (dS * dS) / 4;
        var distS = [bigS, bigS + smS, LS * LS, ansS + dS, ansS - dS, ansS + 4, ansS - 4];
        var mcS = R.mc(ansS, posOnly(distS), function (v) { return piUnit(v, " m²"); });

        var qS = "그림과 같이 한 변의 길이가 " + aS + " m인 정사각형 모양의 울타리의 한 꼭짓점 A에 길이가 " + LS + " m인 끈으로 강아지가 묶여 있다. 강아지가 울타리 안으로는 들어갈 수 없을 때, 울타리 밖에서 움직일 수 있는 영역의 최대 넓이는?";
        var smSPi = piUnit(smS, "");
        var stepsS = [
          "정사각형의 한 내각은 90°이므로 꼭짓점 A를 중심으로 반지름이 " + LS + " m, 중심각이 360° − 90° = 270°인 큰 부채꼴 영역을 움직일 수 있다. 넓이는 π × " + LS + "² × (270 / 360) = " + piUnit(bigS, " m²") + "이다.",
          "끈이 변 AB를 지나 꼭짓점 B에 걸리면 남은 끈의 길이는 " + LS + " − " + aS + " = " + dS + " m이고 중심각 90°만큼 더 움직일 수 있다. 이 넓이는 π × " + dS + "² × (90 / 360) = " + smSPi + " m²이다.",
          "마찬가지로 꼭짓점 D에 걸렸을 때도 반지름 " + dS + " m, 중심각 90°인 부채꼴 영역이 생기며 넓이는 " + smSPi + " m²이다. (" + dS + " < " + aS + "이므로 두 작은 부채꼴은 겹치지 않는다.)",
          "따라서 구하는 최대 넓이는 " + piUnit(bigS, "") + " + " + smSPi + " + " + smSPi + " = " + piUnit(ansS, " m²") + "이다. (정답 " + mcS.mark + ")"
        ];

        var scS = 64 / LS, apS = fix(aS * scS), dpS = fix(dS * scS);
        var ax1 = 140, ay1 = 96;
        var bx1 = fix(ax1 + apS), dy1 = fix(ay1 + apS);
        var dog1x = fix(ax1 - 64 * Math.cos(rad(35))), dog1y = fix(ay1 - 64 * Math.sin(rad(35)));

        var figS = "<svg viewBox='0 0 320 205'>"
          + "<rect x='" + ax1 + "' y='" + ay1 + "' width='" + apS + "' height='" + apS + "' fill='currentColor' fill-opacity='0.14' stroke='currentColor' stroke-width='2.2'/>"
          + "<line x1='" + ax1 + "' y1='" + ay1 + "' x2='" + dog1x + "' y2='" + dog1y + "' stroke='#1f6feb' stroke-width='2.4'/>"
          + "<circle cx='" + ax1 + "' cy='" + ay1 + "' r='4' fill='#1f6feb'/>"
          + "<circle cx='" + dog1x + "' cy='" + dog1y + "' r='4.5' fill='#d73a49'/>"
          + "<text x='" + fix(ax1 + 6) + "' y='" + fix(ay1 - 6) + "' font-size='14' fill='#1f6feb'>A</text>"
          + "<text x='" + fix(bx1 + 6) + "' y='" + fix(ay1 + 6) + "' font-size='14' fill='currentColor'>B</text>"
          + "<text x='" + fix(bx1 + 6) + "' y='" + fix(dy1 + 12) + "' font-size='14' fill='currentColor'>C</text>"
          + "<text x='" + fix(ax1 - 15) + "' y='" + fix(dy1 + 12) + "' font-size='14' fill='currentColor'>D</text>"
          + "<text x='" + fix(ax1 + apS / 2) + "' y='" + fix(dy1 + 18) + "' font-size='14' text-anchor='middle' fill='currentColor'>" + aS + " m</text>"
          + "<text x='" + fix((ax1 + dog1x) / 2 - 14) + "' y='" + fix((ay1 + dog1y) / 2 - 8) + "' font-size='14' fill='#1f6feb'>" + LS + " m</text>"
          + "<text x='160' y='194' font-size='14' text-anchor='middle' fill='currentColor'>정사각형 울타리</text>"
          + "</svg>";

        var fSolS = "<svg viewBox='0 0 320 212'>"
          + "<path d='M" + ax1 + "," + ay1 + " L" + fix(ax1 + 64) + "," + ay1 + " A64,64 0 1,0 " + ax1 + "," + fix(ay1 + 64) + " Z' fill='#1f6feb' fill-opacity='0.14' stroke='#1f6feb' stroke-width='2'/>"
          + "<path d='M" + bx1 + "," + ay1 + " L" + fix(bx1 + dpS) + "," + ay1 + " A" + dpS + "," + dpS + " 0 0,1 " + bx1 + "," + fix(ay1 + dpS) + " Z' fill='#d73a49' fill-opacity='0.22' stroke='#d73a49' stroke-width='2'/>"
          + "<path d='M" + ax1 + "," + dy1 + " L" + ax1 + "," + fix(dy1 + dpS) + " A" + dpS + "," + dpS + " 0 0,0 " + fix(ax1 + dpS) + "," + dy1 + " Z' fill='#d73a49' fill-opacity='0.22' stroke='#d73a49' stroke-width='2'/>"
          + "<rect x='" + ax1 + "' y='" + ay1 + "' width='" + apS + "' height='" + apS + "' fill='currentColor' fill-opacity='0.2' stroke='currentColor' stroke-width='2'/>"
          + "<text x='110' y='54' font-size='14' text-anchor='middle' fill='#1f6feb'>270°, r=" + LS + " m</text>"
          + "<text x='160' y='198' font-size='14' text-anchor='middle' fill='#d73a49'>작은 부채꼴(90°, r=" + dS + " m) × 2 → 총 " + ansS + "π m²</text>"
          + "</svg>";

        return { q: qS, figure: figS, choices: mcS.choices, answer: mcS.answer, steps: stepsS, figureSol: fSolS };
      } else {
        // 직사각형 가로 a, 세로 b (b 짝수, b < L < a, a <= 3b)
        var list2 = [];
        for (var b2 = 4; b2 <= 14; b2 += 2) {
          var maxA2 = Math.min(22, b2 * 3);
          for (var a2 = b2 + 3; a2 <= maxA2; a2++) {
            for (var L2 = b2 + 1; L2 <= a2 - 1; L2++) {
              list2.push([a2, b2, L2, L2 - b2]);
            }
          }
        }
        var p2 = R.pick(list2);
        var aR = p2[0], bR = p2[1], LR = p2[2], dR = p2[3];
        var ansR = (3 * LR * LR + dR * dR) / 4;
        var bigRStr = piFrac(R, 3 * LR * LR, 4);
        var smRStr = piFrac(R, dR * dR, 4);
        var distR = [
          Math.round(3 * LR * LR / 4),
          ansR + Math.max(1, Math.round(dR * dR / 4)),
          LR * LR,
          ansR + 2,
          ansR - 2,
          ansR + dR
        ];
        var mcR = R.mc(ansR, posOnly(distR), function (v) { return piUnit(v, " m²"); });

        var qR = "그림과 같이 가로의 길이가 " + aR + " m, 세로의 길이가 " + bR + " m인 직사각형 모양의 울타리의 한 꼭짓점 A에 길이가 " + LR + " m인 끈으로 강아지가 묶여 있다. 강아지가 울타리 안으로는 들어갈 수 없을 때, 울타리 밖에서 움직일 수 있는 영역의 최대 넓이는?";
        var stepsR = [
          "직사각형의 한 내각은 90°이므로 꼭짓점 A를 중심으로 반지름이 " + LR + " m, 중심각이 360° − 90° = 270°인 큰 부채꼴 영역을 움직일 수 있다. 넓이는 π × " + LR + "² × (270 / 360) = " + bigRStr + " m²이다.",
          "가로의 길이 " + aR + " m는 끈의 길이 " + LR + " m보다 기므로 꼭짓점 B 너머로는 돌아갈 수 없다.",
          "세로의 길이 " + bR + " m는 끈의 길이보다 짧으므로 꼭짓점 D에 걸린 뒤 남은 끈 " + LR + " − " + bR + " = " + dR + " m로 중심각 90°만큼 더 움직일 수 있다. 이 넓이는 π × " + dR + "² × (90 / 360) = " + smRStr + " m²이다.",
          "따라서 구하는 최대 넓이는 " + bigRStr + " + " + smRStr + " = " + piUnit(ansR, " m²") + "이다. (정답 " + mcR.mark + ")"
        ];

        var scR = 72 / aR;
        var apR = fix(aR * scR), bpR = fix(bR * scR), lpR = fix(LR * scR), dpR = fix(dR * scR);
        var ax2 = 148, ay2 = 96;
        var bx2 = fix(ax2 + apR), dy2 = fix(ay2 + bpR);
        var dog2x = fix(ax2 - lpR * Math.cos(rad(35))), dog2y = fix(ay2 - lpR * Math.sin(rad(35)));

        var figR = "<svg viewBox='0 0 320 205'>"
          + "<rect x='" + ax2 + "' y='" + ay2 + "' width='" + apR + "' height='" + bpR + "' fill='currentColor' fill-opacity='0.14' stroke='currentColor' stroke-width='2.2'/>"
          + "<line x1='" + ax2 + "' y1='" + ay2 + "' x2='" + dog2x + "' y2='" + dog2y + "' stroke='#1f6feb' stroke-width='2.4'/>"
          + "<circle cx='" + ax2 + "' cy='" + ay2 + "' r='4' fill='#1f6feb'/>"
          + "<circle cx='" + dog2x + "' cy='" + dog2y + "' r='4.5' fill='#d73a49'/>"
          + "<text x='" + fix(ax2 + 6) + "' y='" + fix(ay2 - 6) + "' font-size='14' fill='#1f6feb'>A</text>"
          + "<text x='" + fix(bx2 + 6) + "' y='" + fix(ay2 + 6) + "' font-size='14' fill='currentColor'>B</text>"
          + "<text x='" + fix(bx2 + 6) + "' y='" + fix(dy2 + 12) + "' font-size='14' fill='currentColor'>C</text>"
          + "<text x='" + fix(ax2 - 15) + "' y='" + fix(dy2 + 12) + "' font-size='14' fill='currentColor'>D</text>"
          + "<text x='" + fix(ax2 + apR / 2) + "' y='" + fix(ay2 - 8) + "' font-size='14' text-anchor='middle' fill='currentColor'>" + aR + " m</text>"
          + "<text x='" + fix(bx2 + 24) + "' y='" + fix(ay2 + bpR / 2 + 5) + "' font-size='14' fill='currentColor'>" + bR + " m</text>"
          + "<text x='" + fix((ax2 + dog2x) / 2 - 14) + "' y='" + fix((ay2 + dog2y) / 2 - 8) + "' font-size='14' fill='#1f6feb'>" + LR + " m</text>"
          + "<text x='160' y='194' font-size='14' text-anchor='middle' fill='currentColor'>직사각형 울타리</text>"
          + "</svg>";

        var fSolR = "<svg viewBox='0 0 320 212'>"
          + "<path d='M" + ax2 + "," + ay2 + " L" + fix(ax2 + lpR) + "," + ay2 + " A" + lpR + "," + lpR + " 0 1,0 " + ax2 + "," + fix(ay2 + lpR) + " Z' fill='#1f6feb' fill-opacity='0.14' stroke='#1f6feb' stroke-width='2'/>"
          + "<path d='M" + ax2 + "," + dy2 + " L" + ax2 + "," + fix(dy2 + dpR) + " A" + dpR + "," + dpR + " 0 0,0 " + fix(ax2 + dpR) + "," + dy2 + " Z' fill='#d73a49' fill-opacity='0.22' stroke='#d73a49' stroke-width='2'/>"
          + "<rect x='" + ax2 + "' y='" + ay2 + "' width='" + apR + "' height='" + bpR + "' fill='currentColor' fill-opacity='0.2' stroke='currentColor' stroke-width='2'/>"
          + "<text x='115' y='52' font-size='14' text-anchor='middle' fill='#1f6feb'>270°, r=" + LR + " m</text>"
          + "<text x='160' y='198' font-size='14' text-anchor='middle' fill='#d73a49'>작은 부채꼴(90°, r=" + dR + " m) 1개 → 총 " + ansR + "π m²</text>"
          + "</svg>";

        return { q: qR, figure: figR, choices: mcR.choices, answer: mcR.answer, steps: stepsR, figureSol: fSolR };
      }
    }
  });

  // ==================== u3-t4: 중심각과 호·현의 관계 ====================

  // ∠AOB 20°~75° × 배수 2~4 (111쌍) × (호 13 + 넓이 17) → 3330개
  BANK.generators.push({
    id: "u3-t4-L1",
    unit: 3,
    topic: "중심각과 호·현의 관계",
    level: 1,
    gen: function (R) {
      var angPairs = [];
      for (var k = 2; k <= 4; k++) {
        for (var a1 = 20; a1 <= 75; a1++) {
          if (a1 * k <= 160) angPairs.push([a1, k]);
        }
      }
      var ap = R.pick(angPairs);
      var ang1 = ap[0], mul = ap[1], ang2 = ang1 * mul;
      var mode = R.int(0, 1); // 0: 호의 길이 주어짐, 1: 부채꼴 넓이 주어짐
      var val1 = mode === 0 ? R.int(3, 15) : R.int(4, 20);
      var val2 = val1 * mul;

      var rightStmt, falseStmts, q, steps, lblVal;
      if (mode === 0) {
        lblVal = val1 + " cm";
        rightStmt = "호 CD의 길이는 " + val2 + " cm이다.";
        falseStmts = [
          "현 CD의 길이는 현 AB의 길이의 " + mul + "배이다.",
          "△OCD의 넓이는 △OAB의 넓이의 " + mul + "배이다.",
          "부채꼴 OCD의 넓이는 부채꼴 OAB의 넓이의 " + (mul * mul) + "배이다.",
          "현 CD의 길이는 호 CD의 길이보다 길다."
        ];
        q = "그림의 원 O에서 ∠AOB = " + ang1 + "°, ∠COD = " + ang2 + "°이고 호 AB의 길이가 " + val1 + " cm일 때, 다음 중 옳은 것은?";
      } else {
        lblVal = val1 + " cm²";
        rightStmt = "부채꼴 OCD의 넓이는 " + val2 + " cm²이다.";
        falseStmts = [
          "현 CD의 길이는 현 AB의 길이의 " + mul + "배이다.",
          "△OCD의 넓이는 △OAB의 넓이의 " + mul + "배이다.",
          "호 CD의 길이는 호 AB의 길이의 " + (mul * mul) + "배이다.",
          "현 CD의 길이는 호 CD의 길이보다 길다."
        ];
        q = "그림의 원 O에서 ∠AOB = " + ang1 + "°, ∠COD = " + ang2 + "°이고 부채꼴 OAB의 넓이가 " + val1 + " cm²일 때, 다음 중 옳은 것은?";
      }

      var mc = R.mc(rightStmt, falseStmts, function (s) { return s; });

      steps = [
        "한 원에서 부채꼴의 호의 길이와 넓이는 중심각의 크기에 정비례하지만, 현의 길이와 삼각형의 넓이는 중심각의 크기에 정비례하지 않는다.",
        "∠COD = " + ang2 + "°는 ∠AOB = " + ang1 + "°의 " + mul + "배이므로 " + (mode === 0
          ? ("호 CD의 길이는 호 AB의 길이의 " + mul + "배인 " + val1 + " × " + mul + " = " + val2 + " cm이다.")
          : ("부채꼴 OCD의 넓이는 부채꼴 OAB의 넓이의 " + mul + "배인 " + val1 + " × " + mul + " = " + val2 + " cm²이다.")) + " 따라서 옳은 것은 '" + rightStmt + "'이다. (정답 " + mc.mark + ")"
      ];

      // 동적 SVG: 원 O(160,102), r=74. OAB는 150° 중심, OCD는 0° 중심
      var cx = 160, cy = 102, r = 74;
      var aA = rad(150 + ang1 / 2), aB = rad(150 - ang1 / 2);
      var aC = rad(ang2 / 2), aD = rad(-ang2 / 2);
      function pt(a, rr) { return { x: fix(cx + rr * Math.cos(a)), y: fix(cy - rr * Math.sin(a)) }; }
      var pA = pt(aA, r), pB = pt(aB, r), pC = pt(aC, r), pD = pt(aD, r);
      var tA = pt(aA, r + 14), tB = pt(aB, r + 14), tC = pt(aC, r + 14), tD = pt(aD, r + 14);
      var m1 = pt(rad(150), 42), m2 = pt(0, 38), arc1Lbl = pt(rad(150), r + 24);

      var svg = "<svg viewBox='0 0 320 205'>"
        + "<circle cx='" + cx + "' cy='" + cy + "' r='" + r + "' fill='none' stroke='currentColor' stroke-width='2'/>"
        + "<path d='M" + cx + "," + cy + " L" + pA.x + "," + pA.y + " A" + r + "," + r + " 0 0,1 " + pB.x + "," + pB.y + " Z' fill='#1f6feb' fill-opacity='0.14' stroke='currentColor' stroke-width='1.8'/>"
        + "<path d='M" + cx + "," + cy + " L" + pC.x + "," + pC.y + " A" + r + "," + r + " 0 0,1 " + pD.x + "," + pD.y + " Z' fill='#d73a49' fill-opacity='0.1' stroke='currentColor' stroke-width='1.8'/>"
        + "<line x1='" + pA.x + "' y1='" + pA.y + "' x2='" + pB.x + "' y2='" + pB.y + "' stroke='#1f6feb' stroke-width='1.5' stroke-dasharray='4,3'/>"
        + "<line x1='" + pC.x + "' y1='" + pC.y + "' x2='" + pD.x + "' y2='" + pD.y + "' stroke='#d73a49' stroke-width='1.5' stroke-dasharray='4,3'/>"
        + "<circle cx='" + cx + "' cy='" + cy + "' r='3' fill='currentColor'/>"
        + "<text x='" + fix(cx - 12) + "' y='" + fix(cy + 18) + "' font-size='14' fill='currentColor'>O</text>"
        + "<text x='" + tA.x + "' y='" + fix(tA.y + 5) + "' font-size='14' text-anchor='middle' fill='currentColor'>A</text>"
        + "<text x='" + tB.x + "' y='" + fix(tB.y + 5) + "' font-size='14' text-anchor='middle' fill='currentColor'>B</text>"
        + "<text x='" + tC.x + "' y='" + fix(tC.y + 5) + "' font-size='14' text-anchor='middle' fill='currentColor'>C</text>"
        + "<text x='" + tD.x + "' y='" + fix(tD.y + 5) + "' font-size='14' text-anchor='middle' fill='currentColor'>D</text>"
        + "<text x='" + m1.x + "' y='" + fix(m1.y + 5) + "' font-size='14' text-anchor='middle' fill='#1f6feb'>" + ang1 + "°</text>"
        + "<text x='" + m2.x + "' y='" + fix(m2.y + 5) + "' font-size='14' text-anchor='middle' fill='#d73a49'>" + ang2 + "°</text>"
        + "<text x='" + fix(arc1Lbl.x - 10) + "' y='" + fix(arc1Lbl.y + 4) + "' font-size='14' text-anchor='middle' fill='#1f6feb'>" + lblVal + "</text>"
        + "</svg>";

      return { q: q, figure: svg, choices: mc.choices, answer: mc.answer, steps: steps, figureSol: null };
    }
  });

  // ∠DAO 15종 × 배수 k (112쌍) × 질문유형 4종 → 448개
  BANK.generators.push({
    id: "u3-t4-L2",
    unit: 3,
    topic: "중심각과 호·현의 관계",
    level: 2,
    gen: function (R) {
      var alphas = [15, 18, 20, 24, 25, 27, 30, 36, 40, 45, 48, 50, 54, 72, 75];
      var pool = [];
      for (var i = 0; i < alphas.length; i++) {
        var al = alphas[i];
        var angAD = 180 - 2 * al;
        var g = R.gcd(angAD, al);
        var p = angAD / g, q0 = al / g;
        var minK = q0 === 1 ? 2 : 1;
        for (var k = minK; k <= 20; k++) {
          var lenCD = q0 * k, lenAD = p * k, lenAB = (p + 2 * q0) * k;
          if (lenCD >= 2 && lenCD <= 20 && lenAD >= 2 && lenAD <= 60 && lenAB <= 90) {
            pool.push([al, p, q0, lenCD, lenAD, lenAB]);
          }
        }
      }
      var it = R.pick(pool);
      var al = it[0], p = it[1], q0 = it[2], lenCD = it[3], lenAD = it[4], lenAB = it[5];
      var angAD = 180 - 2 * al;
      var mode = R.int(0, 3); // 0: CD→AD, 1: AD→CD, 2: BC→AD, 3: CD→반원AB

      var ans, q, steps, dist;
      if (mode === 0) {
        ans = lenAD;
        q = "그림의 반원 O에서 선분 OC ∥ 선분 AD이고 ∠DAO = " + al + "°이다. 호 CD의 길이가 " + lenCD + " cm일 때, 호 AD의 길이는?";
        dist = [lenAB, lenCD * 2, lenAD + lenCD, lenAD - lenCD, lenAD + 2, lenAD - 2, lenCD * 3];
      } else if (mode === 1) {
        ans = lenCD;
        q = "그림의 반원 O에서 선분 OC ∥ 선분 AD이고 ∠DAO = " + al + "°이다. 호 AD의 길이가 " + lenAD + " cm일 때, 호 CD의 길이는?";
        dist = [lenCD * 2, Math.floor(lenAD / 2), lenCD + 2, lenCD - 2, lenCD + 4, lenAD - lenCD];
      } else if (mode === 2) {
        ans = lenAD;
        q = "그림의 반원 O에서 선분 OC ∥ 선분 AD이고 ∠DAO = " + al + "°이다. 호 BC의 길이가 " + lenCD + " cm일 때, 호 AD의 길이는?";
        dist = [lenAB, lenCD * 2, lenAD + lenCD, lenAD - lenCD, lenAD + 2, lenAD - 2, lenCD * 3];
      } else {
        ans = lenAB;
        q = "그림의 반원 O에서 선분 OC ∥ 선분 AD이고 ∠DAO = " + al + "°이다. 호 CD의 길이가 " + lenCD + " cm일 때, 반원의 호 AB의 길이는?";
        dist = [lenAD, lenAD + lenCD, lenAB - lenCD, lenAB + lenCD, lenAB + 4, lenAB - 4];
      }

      var mc = R.mc(ans, posOnly(dist), function (v) { return v + " cm"; });

      if (mode === 0 || mode === 1) {
        steps = [
          "보조선 OD를 그으면 OA = OD(원의 반지름)이므로 △OAD는 이등변삼각형이다. 따라서 ∠ODA = ∠DAO = " + al + "°이고 ∠AOD = 180° − 2 × " + al + "° = " + angAD + "°이다.",
          "OC ∥ AD이므로 엇각의 성질에 의해 ∠DOC = ∠ODA = " + al + "°이다.",
          "호의 길이는 중심각의 크기에 정비례하므로 호 AD : 호 CD = " + angAD + "° : " + al + "° = " + p + " : " + q0 + "이다. 따라서 " + (mode === 0
            ? ("호 AD = " + lenCD + " × " + mulFrac(p, q0) + " = " + lenAD + " cm이다.")
            : ("호 CD = " + lenAD + " × " + mulFrac(q0, p) + " = " + lenCD + " cm이다.")) + " (정답 " + mc.mark + ")"
        ];
      } else if (mode === 2) {
        steps = [
          "보조선 OD를 그으면 OA = OD이므로 △OAD는 이등변삼각형이고 ∠ODA = ∠DAO = " + al + "°, ∠AOD = 180° − 2 × " + al + "° = " + angAD + "°이다.",
          "OC ∥ AD이므로 동위각의 성질에 의해 ∠COB = ∠DAO = " + al + "°이다.",
          "호의 길이는 중심각의 크기에 정비례하므로 호 AD : 호 BC = " + angAD + "° : " + al + "° = " + p + " : " + q0 + "이다. 따라서 호 AD = " + lenCD + " × " + mulFrac(p, q0) + " = " + lenAD + " cm이다. (정답 " + mc.mark + ")"
        ];
      } else {
        steps = [
          "보조선 OD를 그으면 OA = OD이므로 ∠ODA = ∠DAO = " + al + "°이고, OC ∥ AD이므로 엇각에 의해 ∠DOC = ∠ODA = " + al + "°이다.",
          "반원의 호 AB에 대한 중심각은 평각 180°이므로 호 AB : 호 CD = 180° : " + al + "° = " + (p + 2 * q0) + " : " + q0 + "이다.",
          "따라서 호 AB = " + lenCD + " × " + mulFrac(p + 2 * q0, q0) + " = " + lenAB + " cm이다. (정답 " + mc.mark + ")"
        ];
      }

      // 동적 반원 SVG
      var ox = 160, oy = 160, r = 104;
      var Ax = ox - r, Bx = ox + r;
      var Cx = fix(ox + r * Math.cos(rad(al))), Cy = fix(oy - r * Math.sin(rad(al)));
      var Dx = fix(ox + r * Math.cos(rad(2 * al))), Dy = fix(oy - r * Math.sin(rad(2 * al)));

      function parArrow(mx, my, angDeg) {
        var cA = Math.cos(rad(angDeg)), sA = Math.sin(rad(angDeg));
        function rot(dx, dy) { return fix(mx + dx * cA - dy * sA) + "," + fix(my - (dx * sA + dy * cA)); }
        return "<polyline points='" + rot(-5, 4) + " " + rot(3, 0) + " " + rot(-5, -4) + "' fill='none' stroke='#1f6feb' stroke-width='1.8'/>";
      }

      var hlPath = "", hlLblX, hlLblY, hlText;
      if (mode === 0 || mode === 3) {
        hlPath = "<path d='M" + Dx + "," + Dy + " A" + r + "," + r + " 0 0,1 " + Cx + "," + Cy + "' fill='none' stroke='#1f6feb' stroke-width='3.5'/>";
        hlLblX = fix(ox + (r + 22) * Math.cos(rad(1.5 * al)));
        hlLblY = fix(oy - (r + 22) * Math.sin(rad(1.5 * al)) + 5);
        hlText = lenCD + " cm";
      } else if (mode === 1) {
        hlPath = "<path d='M" + Ax + "," + oy + " A" + r + "," + r + " 0 0,1 " + Dx + "," + Dy + "' fill='none' stroke='#1f6feb' stroke-width='3.5'/>";
        var midAD = 180 - angAD / 2;
        hlLblX = fix(ox + (r + 22) * Math.cos(rad(midAD)));
        hlLblY = fix(oy - (r + 22) * Math.sin(rad(midAD)) + 5);
        hlText = lenAD + " cm";
      } else {
        hlPath = "<path d='M" + Cx + "," + Cy + " A" + r + "," + r + " 0 0,1 " + Bx + "," + oy + "' fill='none' stroke='#1f6feb' stroke-width='3.5'/>";
        hlLblX = fix(ox + (r + 22) * Math.cos(rad(0.5 * al)));
        hlLblY = fix(oy - (r + 22) * Math.sin(rad(0.5 * al)) + 5);
        hlText = lenCD + " cm";
      }

      var svg = "<svg viewBox='0 0 320 198'>"
        + "<path d='M" + Ax + "," + oy + " A" + r + "," + r + " 0 0,1 " + Bx + "," + oy + " Z' fill='none' stroke='currentColor' stroke-width='2.2'/>"
        + "<line x1='" + Ax + "' y1='" + oy + "' x2='" + Dx + "' y2='" + Dy + "' stroke='currentColor' stroke-width='2'/>"
        + "<line x1='" + ox + "' y1='" + oy + "' x2='" + Cx + "' y2='" + Cy + "' stroke='currentColor' stroke-width='2'/>"
        + parArrow((Ax + Dx) / 2, (oy + Dy) / 2, al)
        + parArrow((ox + Cx) / 2, (oy + Cy) / 2, al)
        + hlPath
        + "<circle cx='" + ox + "' cy='" + oy + "' r='3.5' fill='currentColor'/>"
        + "<text x='" + fix(Ax - 14) + "' y='" + fix(oy + 8) + "' font-size='14' fill='currentColor'>A</text>"
        + "<text x='" + ox + "' y='" + fix(oy + 22) + "' font-size='14' text-anchor='middle' fill='currentColor'>O</text>"
        + "<text x='" + fix(Bx + 8) + "' y='" + fix(oy + 8) + "' font-size='14' fill='currentColor'>B</text>"
        + "<text x='" + fix(ox + (r + 14) * Math.cos(rad(al))) + "' y='" + fix(oy - (r + 14) * Math.sin(rad(al)) + 5) + "' font-size='14' text-anchor='middle' fill='currentColor'>C</text>"
        + "<text x='" + fix(ox + (r + 14) * Math.cos(rad(2 * al))) + "' y='" + fix(oy - (r + 14) * Math.sin(rad(2 * al)) + 5) + "' font-size='14' text-anchor='middle' fill='currentColor'>D</text>"
        + "<text x='" + fix(Ax + (al <= 25 ? 52 : 34)) + "' y='" + fix(oy - (al <= 25 ? 5 : 10)) + "' font-size='14' fill='currentColor'>" + al + "°</text>"
        + "<text x='" + hlLblX + "' y='" + hlLblY + "' font-size='14' text-anchor='middle' fill='#1f6feb'>" + hlText + "</text>"
        + "</svg>";

      var fSol = "<svg viewBox='0 0 320 198'>"
        + "<path d='M" + Ax + "," + oy + " A" + r + "," + r + " 0 0,1 " + Bx + "," + oy + " Z' fill='none' stroke='currentColor' stroke-width='2'/>"
        + "<line x1='" + Ax + "' y1='" + oy + "' x2='" + Dx + "' y2='" + Dy + "' stroke='currentColor' stroke-width='1.8'/>"
        + "<line x1='" + ox + "' y1='" + oy + "' x2='" + Cx + "' y2='" + Cy + "' stroke='currentColor' stroke-width='1.8'/>"
        + "<line x1='" + ox + "' y1='" + oy + "' x2='" + Dx + "' y2='" + Dy + "' stroke='#d73a49' stroke-width='2.2' stroke-dasharray='6,3'/>"
        + "<text x='" + fix(Ax - 14) + "' y='" + fix(oy + 8) + "' font-size='14' fill='currentColor'>A</text>"
        + "<text x='" + ox + "' y='" + fix(oy + 22) + "' font-size='14' text-anchor='middle' fill='currentColor'>O</text>"
        + "<text x='" + fix(Bx + 8) + "' y='" + fix(oy + 8) + "' font-size='14' fill='currentColor'>B</text>"
        + "<text x='" + fix(ox + (r + 14) * Math.cos(rad(al))) + "' y='" + fix(oy - (r + 14) * Math.sin(rad(al)) + 5) + "' font-size='14' text-anchor='middle' fill='currentColor'>C</text>"
        + "<text x='" + fix(ox + (r + 14) * Math.cos(rad(2 * al))) + "' y='" + fix(oy - (r + 14) * Math.sin(rad(2 * al)) + 5) + "' font-size='14' text-anchor='middle' fill='#d73a49'>D</text>"
        + "<text x='" + fix(ox + 34 * Math.cos(rad(180 - angAD / 2))) + "' y='" + fix(oy - 34 * Math.sin(rad(180 - angAD / 2)) + 4) + "' font-size='14' text-anchor='middle' fill='#1f6feb'>" + angAD + "°</text>"
        + "<text x='" + fix(ox + 42 * Math.cos(rad(1.5 * al))) + "' y='" + fix(oy - 42 * Math.sin(rad(1.5 * al)) + 4) + "' font-size='14' text-anchor='middle' fill='#d73a49'>" + al + "°</text>"
        + "<text x='" + fix(ox + 42 * Math.cos(rad(0.5 * al))) + "' y='" + fix(oy - 42 * Math.sin(rad(0.5 * al)) + 4) + "' font-size='14' text-anchor='middle' fill='#d73a49'>" + al + "°</text>"
        + "</svg>";

      return { q: q, figure: svg, choices: mc.choices, answer: mc.answer, steps: steps, figureSol: fSol };
    }
  });

  // ∠P 12°~40° × 호 길이 k (5모드: BD→CD, CD→AC, AC→CD, BD→AB, 순수비율 BD→AC) → 약 420개
  BANK.generators.push({
    id: "u3-t4-L3",
    unit: 3,
    topic: "중심각과 호·현의 관계",
    level: 3,
    gen: function (R) {
      var cases = [];
      for (var a = 12; a <= 40; a++) {
        var angCD = 180 - 4 * a, angAC = 3 * a;
        if (angCD < 20) continue;
        // Mode 0: ∠P=a, 호BD → 호CD
        if (angCD !== a) {
          var g0 = R.gcd(angCD, a), p0 = angCD / g0, q0 = a / g0;
          if (q0 <= 12) {
            for (var k0 = (q0 === 1 ? 2 : 1); k0 <= 24; k0++) {
              if (q0 * k0 <= 24 && p0 * k0 <= 80) cases.push({ mode: 0, a: a, p: p0, q: q0, given: q0 * k0, ans: p0 * k0 });
            }
          }
        }
        // Mode 1: ∠P=a, 호CD → 호AC
        var g1 = R.gcd(angAC, angCD), p1 = angAC / g1, q1 = angCD / g1;
        if (q1 <= 16 && p1 !== q1) {
          for (var k1 = (q1 === 1 ? 3 : 1); k1 <= 26; k1++) {
            if (q1 * k1 <= 30 && p1 * k1 <= 80) cases.push({ mode: 1, a: a, p: p1, q: q1, given: q1 * k1, ans: p1 * k1 });
          }
        }
        // Mode 2: ∠P=a, 호AC → 호CD
        var g2 = R.gcd(angCD, angAC), p2 = angCD / g2, q2 = angAC / g2;
        if (q2 <= 12 && p2 !== q2) {
          for (var k2 = (q2 === 1 ? 3 : 1); k2 <= 30; k2++) {
            if (q2 * k2 <= 30 && p2 * k2 <= 80) cases.push({ mode: 2, a: a, p: p2, q: q2, given: q2 * k2, ans: p2 * k2 });
          }
        }
        // Mode 3: ∠P=a, 호BD → 반원 호AB
        var g3 = R.gcd(180, a), p3 = 180 / g3, q3 = a / g3;
        if (q3 <= 10) {
          for (var k3 = (q3 === 1 ? 2 : 1); k3 <= 24; k3++) {
            if (q3 * k3 <= 24 && p3 * k3 <= 120) cases.push({ mode: 3, a: a, p: p3, q: q3, given: q3 * k3, ans: p3 * k3 });
          }
        }
      }
      // Mode 4: 순수 비율 (원본형: 호BD → 호AC = 3×BD)
      for (var b4 = 2; b4 <= 25; b4++) {
        cases.push({ mode: 4, a: 22, p: 3, q: 1, given: b4, ans: 3 * b4 });
      }

      var c = R.pick(cases);
      var aDeg = c.a, angAC = 3 * aDeg, angCD = 180 - 4 * aDeg;
      var ans = c.ans, given = c.given, mode = c.mode;

      var q, steps, dist, givenArc, solBottom;
      if (mode === 0) {
        givenArc = "BD";
        q = "그림과 같이 선분 AB를 지름으로 하는 반원 O에서 현 CD의 연장선과 지름 AB의 연장선이 만나는 점을 P라 하자. 선분 DP의 길이가 반원 O의 반지름의 길이와 같고 ∠P = " + aDeg + "°, 호 BD의 길이가 " + given + " cm일 때, 호 CD의 길이는?";
        dist = [given * 3, ans + given, ans - given, ans + 3, ans - 3, given * 4];
        solBottom = "호 CD : 호 BD = " + angCD + "° : " + aDeg + "° = " + c.p + " : " + c.q;
      } else if (mode === 1) {
        givenArc = "CD";
        q = "그림과 같이 선분 AB를 지름으로 하는 반원 O에서 현 CD의 연장선과 지름 AB의 연장선이 만나는 점을 P라 하자. 선분 DP의 길이가 반원 O의 반지름의 길이와 같고 ∠P = " + aDeg + "°, 호 CD의 길이가 " + given + " cm일 때, 호 AC의 길이는?";
        dist = [Math.round(given * 3 / 2), ans + 3, ans - 3, ans + 6, Math.round(ans * 2 / 3), given * 2];
        solBottom = "호 AC : 호 CD = " + angAC + "° : " + angCD + "° = " + c.p + " : " + c.q;
      } else if (mode === 2) {
        givenArc = "AC";
        q = "그림과 같이 선분 AB를 지름으로 하는 반원 O에서 현 CD의 연장선과 지름 AB의 연장선이 만나는 점을 P라 하자. 선분 DP의 길이가 반원 O의 반지름의 길이와 같고 ∠P = " + aDeg + "°, 호 AC의 길이가 " + given + " cm일 때, 호 CD의 길이는?";
        dist = [Math.round(given / 3), ans + 3, ans - 3, ans + 6, given, Math.round(given * 2 / 3)];
        solBottom = "호 CD : 호 AC = " + angCD + "° : " + angAC + "° = " + c.p + " : " + c.q;
      } else if (mode === 3) {
        givenArc = "BD";
        q = "그림과 같이 선분 AB를 지름으로 하는 반원 O에서 현 CD의 연장선과 지름 AB의 연장선이 만나는 점을 P라 하자. 선분 DP의 길이가 반원 O의 반지름의 길이와 같고 ∠P = " + aDeg + "°, 호 BD의 길이가 " + given + " cm일 때, 반원의 호 AB의 길이는?";
        dist = [given * 3, ans - given, ans - 3 * given, ans + 6, ans - 6, given * 4];
        solBottom = "호 AB : 호 BD = 180° : " + aDeg + "° = " + c.p + " : " + c.q;
      } else {
        givenArc = "BD";
        q = "그림과 같이 선분 AB를 지름으로 하는 반원 O에서 현 CD의 연장선과 지름 AB의 연장선이 만나는 점을 P라 하자. 선분 DP의 길이가 반원 O의 반지름의 길이와 같고 호 BD의 길이가 " + given + " cm일 때, 호 AC의 길이는?";
        dist = [given * 2, given * 4, given * 3 + 3, given * 3 - 3, given * 5];
        solBottom = "호 AC : 호 BD = 3a : a = 3 : 1";
      }

      var mc = R.mc(ans, posOnly(dist), function (v) { return v + " cm"; });

      if (mode === 4) {
        steps = [
          "보조선 OC, OD를 긋고 ∠P = a라 하자. 선분 DP의 길이가 반지름의 길이와 같으므로 OD = DP = OC이다.",
          "△ODP는 OD = DP인 이등변삼각형이므로 ∠DOP = ∠P = a이고, 외각의 성질에 의해 ∠ODC = a + a = 2a이다.",
          "△OCD도 OC = OD인 이등변삼각형이므로 ∠OCD = ∠ODC = 2a이다. 따라서 △OCP의 외각의 성질에 의해 ∠AOC = 2a + a = 3a이다.",
          "호의 길이는 중심각의 크기에 정비례하므로 호 AC : 호 BD = 3a : a = 3 : 1이다. 따라서 호 AC = " + given + " × 3 = " + ans + " cm이다. (정답 " + mc.mark + ")"
        ];
      } else {
        var lastRatio = mode === 0
          ? ("호 CD : 호 BD = " + angCD + "° : " + aDeg + "° = " + c.p + " : " + c.q + "이므로 호 CD = " + given + " × " + mulFrac(c.p, c.q) + " = " + ans + " cm이다.")
          : (mode === 1
            ? ("호 AC : 호 CD = " + angAC + "° : " + angCD + "° = " + c.p + " : " + c.q + "이므로 호 AC = " + given + " × " + mulFrac(c.p, c.q) + " = " + ans + " cm이다.")
            : (mode === 2
              ? ("호 CD : 호 AC = " + angCD + "° : " + angAC + "° = " + c.p + " : " + c.q + "이므로 호 CD = " + given + " × " + mulFrac(c.p, c.q) + " = " + ans + " cm이다.")
              : ("호 AB : 호 BD = 180° : " + aDeg + "° = " + c.p + " : " + c.q + "이므로 호 AB = " + given + " × " + mulFrac(c.p, c.q) + " = " + ans + " cm이다.")));
        steps = [
          "보조선 OC, OD를 그으면 OD = DP = OC(반지름)이다. △ODP는 이등변삼각형이므로 ∠DOP = ∠P = " + aDeg + "°이고, 외각의 성질에 의해 ∠ODC = " + aDeg + "° + " + aDeg + "° = " + (2 * aDeg) + "°이다.",
          "△OCD도 OC = OD인 이등변삼각형이므로 ∠OCD = ∠ODC = " + (2 * aDeg) + "°이다. 따라서 △OCP의 외각의 성질에 의해 ∠AOC = " + (2 * aDeg) + "° + " + aDeg + "° = " + angAC + "°이다.",
          "평각에서 ∠COD = 180° − (" + angAC + "° + " + aDeg + "°) = " + angCD + "°이다.",
          "호의 길이는 중심각의 크기에 정비례하므로 " + lastRatio + " (정답 " + mc.mark + ")"
        ];
      }

      // 정확한 공선 기하 좌표 (O=(114,155), r=72)
      var ox = 114, oy = 155, r = 72;
      var Ax = ox - r, Bx = ox + r;
      var Dx = fix(ox + r * Math.cos(rad(aDeg))), Dy = fix(oy - r * Math.sin(rad(aDeg)));
      var Cx = fix(ox - r * Math.cos(rad(3 * aDeg))), Cy = fix(oy - r * Math.sin(rad(3 * aDeg)));
      var Px = fix(ox + 2 * r * Math.cos(rad(aDeg)));
      var endX = Math.min(300, fix(Px + 22));

      var hl = "", gLx, gLy;
      if (givenArc === "BD") {
        hl = "<path d='M" + Dx + "," + Dy + " A" + r + "," + r + " 0 0,1 " + Bx + "," + oy + "' fill='none' stroke='#1f6feb' stroke-width='3.5'/>";
        gLx = fix(Bx + 22);
        gLy = fix(oy - Math.max(12, r * Math.sin(rad(aDeg / 2))));
      } else if (givenArc === "CD") {
        hl = "<path d='M" + Cx + "," + Cy + " A" + r + "," + r + " 0 0,1 " + Dx + "," + Dy + "' fill='none' stroke='#1f6feb' stroke-width='3.5'/>";
        var midCD = aDeg + angCD / 2;
        gLx = fix(ox + (r + 22) * Math.cos(rad(midCD)));
        gLy = fix(oy - (r + 22) * Math.sin(rad(midCD)) + 4);
      } else {
        hl = "<path d='M" + Ax + "," + oy + " A" + r + "," + r + " 0 0,1 " + Cx + "," + Cy + "' fill='none' stroke='#1f6feb' stroke-width='3.5'/>";
        var midAC = 180 - angAC / 2;
        gLx = fix(ox + (r + 24) * Math.cos(rad(midAC)));
        gLy = fix(oy - (r + 24) * Math.sin(rad(midAC)) + 4);
      }

      // 반지름=DP 등호 눈금
      var mOBx = (ox + Bx) / 2, mDPx = (Dx + Px) / 2, mDPy = (Dy + oy) / 2;
      var tickDPdx = fix(6 * Math.sin(rad(aDeg))), tickDPdy = fix(6 * Math.cos(rad(aDeg)));
      var pLblX = fix(Math.min(266, Px + 14));

      var svg = "<svg viewBox='0 0 320 198'>"
        + "<path d='M" + Ax + "," + oy + " A" + r + "," + r + " 0 0,1 " + Bx + "," + oy + "' fill='none' stroke='currentColor' stroke-width='2.2'/>"
        + "<line x1='" + Ax + "' y1='" + oy + "' x2='" + endX + "' y2='" + oy + "' stroke='currentColor' stroke-width='2'/>"
        + "<line x1='" + Cx + "' y1='" + Cy + "' x2='" + Px + "' y2='" + oy + "' stroke='currentColor' stroke-width='2'/>"
        + hl
        + "<line x1='" + mOBx + "' y1='" + (oy - 6) + "' x2='" + mOBx + "' y2='" + (oy + 6) + "' stroke='#d73a49' stroke-width='2'/>"
        + "<line x1='" + fix(mDPx - tickDPdx) + "' y1='" + fix(mDPy - tickDPdy) + "' x2='" + fix(mDPx + tickDPdx) + "' y2='" + fix(mDPy + tickDPdy) + "' stroke='#d73a49' stroke-width='2'/>"
        + "<circle cx='" + ox + "' cy='" + oy + "' r='3.5' fill='currentColor'/>"
        + "<circle cx='" + Cx + "' cy='" + Cy + "' r='3' fill='currentColor'/>"
        + "<circle cx='" + Dx + "' cy='" + Dy + "' r='3' fill='currentColor'/>"
        + "<circle cx='" + Px + "' cy='" + oy + "' r='3.5' fill='currentColor'/>"
        + "<text x='" + fix(Ax - 10) + "' y='" + fix(oy + 20) + "' font-size='14' fill='currentColor'>A</text>"
        + "<text x='" + ox + "' y='" + fix(oy + 20) + "' font-size='14' text-anchor='middle' fill='currentColor'>O</text>"
        + "<text x='" + Bx + "' y='" + fix(oy + 20) + "' font-size='14' text-anchor='middle' fill='currentColor'>B</text>"
        + "<text x='" + Px + "' y='" + fix(oy + 20) + "' font-size='14' text-anchor='middle' fill='currentColor'>P</text>"
        + "<text x='" + fix(Cx - 12) + "' y='" + fix(Cy - 6) + "' font-size='14' fill='currentColor'>C</text>"
        + "<text x='" + fix(Dx + 6) + "' y='" + fix(Dy - 8) + "' font-size='14' fill='currentColor'>D</text>"
        + "<text x='" + gLx + "' y='" + gLy + "' font-size='14' text-anchor='middle' fill='#1f6feb'>" + given + " cm</text>"
        + (mode !== 4 ? "<text x='" + pLblX + "' y='130' font-size='14' text-anchor='middle' fill='#d73a49'>∠P=" + aDeg + "°</text>" : "")
        + "</svg>";

      var fSol = "<svg viewBox='0 0 320 205'>"
        + "<path d='M" + Ax + "," + oy + " A" + r + "," + r + " 0 0,1 " + Bx + "," + oy + "' fill='none' stroke='currentColor' stroke-width='2'/>"
        + "<line x1='" + Ax + "' y1='" + oy + "' x2='" + endX + "' y2='" + oy + "' stroke='currentColor' stroke-width='2'/>"
        + "<line x1='" + Cx + "' y1='" + Cy + "' x2='" + Px + "' y2='" + oy + "' stroke='currentColor' stroke-width='2'/>"
        + "<line x1='" + ox + "' y1='" + oy + "' x2='" + Cx + "' y2='" + Cy + "' stroke='#d73a49' stroke-width='2.2' stroke-dasharray='5,3'/>"
        + "<line x1='" + ox + "' y1='" + oy + "' x2='" + Dx + "' y2='" + Dy + "' stroke='#d73a49' stroke-width='2.2' stroke-dasharray='5,3'/>"
        + "<path d='M" + Ax + "," + oy + " A" + r + "," + r + " 0 0,1 " + Cx + "," + Cy + "' fill='none' stroke='#1f6feb' stroke-width='3'/>"
        + "<text x='" + fix(Ax - 10) + "' y='" + fix(oy + 18) + "' font-size='14' fill='currentColor'>A</text>"
        + "<text x='" + ox + "' y='" + fix(oy + 18) + "' font-size='14' text-anchor='middle' fill='currentColor'>O</text>"
        + "<text x='" + Bx + "' y='" + fix(oy + 18) + "' font-size='14' text-anchor='middle' fill='currentColor'>B</text>"
        + "<text x='" + Px + "' y='" + fix(oy + 18) + "' font-size='14' text-anchor='middle' fill='currentColor'>P</text>"
        + "<text x='" + fix(Cx - 12) + "' y='" + fix(Cy - 6) + "' font-size='14' fill='currentColor'>C</text>"
        + "<text x='" + fix(Dx + 6) + "' y='" + fix(Dy - 8) + "' font-size='14' fill='currentColor'>D</text>"
        + "<text x='" + fix(ox + 30 * Math.cos(rad(180 - angAC / 2))) + "' y='" + fix(oy - 30 * Math.sin(rad(180 - angAC / 2)) + 4) + "' font-size='14' text-anchor='middle' fill='#1f6feb'>" + (mode === 4 ? "3a" : (angAC + "°")) + "</text>"
        + (mode !== 4 ? "<text x='" + fix(ox + 36 * Math.cos(rad(aDeg + angCD / 2))) + "' y='" + fix(oy - 36 * Math.sin(rad(aDeg + angCD / 2)) + 4) + "' font-size='14' text-anchor='middle' fill='#d73a49'>" + angCD + "°</text>" : "")
        + "<text x='" + pLblX + "' y='130' font-size='14' text-anchor='middle' fill='#d73a49'>" + (mode === 4 ? "∠P=a" : ("∠P=" + aDeg + "°")) + "</text>"
        + "<text x='160' y='196' font-size='14' text-anchor='middle' fill='#1f6feb'>" + solBottom + "</text>"
        + "</svg>";

      return { q: q, figure: svg, choices: mc.choices, answer: mc.answer, steps: steps, figureSol: fSol };
    }
  });
})();
