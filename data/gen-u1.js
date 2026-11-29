// 중1 2학기 1단원(기본 도형) 랜덤 문제 생성기 12개 (문항당 300개 이상 변형)
// ES module 금지, R(시드 난수 도구)만 사용.

(function () {
  var BANK = globalThis.BANK;
  var DEG = Math.PI / 180;
  var LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  var KR_NUM = {
    3: "삼", 4: "사", 5: "오", 6: "육", 7: "칠", 8: "팔", 9: "구", 10: "십"
  };

  function r1(v) { return Math.round(v * 10) / 10; }
  function clamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }

  // 영문 대문자 끝글자 받침 판별 (L, M, N, R 만 받침 있음)
  function hasBatchim(str) {
    var ch = str.charAt(str.length - 1);
    return ch === "L" || ch === "M" || ch === "N" || ch === "R";
  }
  function josa(str, bat, noBat) {
    return str + (hasBatchim(str) ? bat : noBat);
  }

  function validInts(arr, lo, hi) {
    var out = [];
    for (var i = 0; i < arr.length; i++) {
      var v = arr[i];
      if (typeof v === "number" && isFinite(v) && Math.floor(v) === v && v >= lo && v <= hi) {
        out.push(v);
      }
    }
    return out;
  }

  function gcd3(R, a, b, c) {
    return R.gcd(R.gcd(a, b), c);
  }

  // 일차식 문자열: coef*x + c (예: 3x + 10, x − 5)
  function fmtLin(coef, c, withDeg) {
    var xPart = coef === 1 ? "x" : (coef + "x");
    var s;
    if (c > 0) s = xPart + " + " + c;
    else if (c < 0) s = xPart + " − " + (-c);
    else s = xPart;
    if (withDeg) return c === 0 ? xPart + "°" : (s + "°");
    return s;
  }

  // 괄호 일차식 각도 표기: (3x + 10)°
  function fmtAngleLin(coef, c) {
    return "(" + fmtLin(coef, c, false) + ")°";
  }

  // 일차결합 문자열: fmtExpr(["a","b"], [2, -1]) → "2a − b"
  function fmtExpr(names, coefs) {
    var parts = [];
    for (var i = 0; i < names.length; i++) {
      var k = coefs[i];
      if (k === 0) continue;
      var absK = Math.abs(k);
      var term = (absK === 1 ? "" : String(absK)) + names[i];
      if (parts.length === 0) {
        parts.push(k < 0 ? ("−" + term) : term);
      } else {
        parts.push((k < 0 ? " − " : " + ") + term);
      }
    }
    return parts.join("");
  }

  // 일차결합 대입 계산 문자열: fmtEval([6, 9], [2, -1]) → "2 × 6 − 9"
  function fmtEval(vals, coefs) {
    var parts = [];
    for (var i = 0; i < vals.length; i++) {
      var k = coefs[i];
      if (k === 0) continue;
      var absK = Math.abs(k);
      var term = absK === 1 ? String(vals[i]) : (absK + " × " + vals[i]);
      if (parts.length === 0) {
        parts.push(k < 0 ? ("−" + term) : term);
      } else {
        parts.push((k < 0 ? " − " : " + ") + term);
      }
    }
    return parts.join("");
  }

  // 정n각형 투영 꼭짓점 생성 (모든 x좌표가 서로 달라 옆모서리가 겹치지 않음)
  function polyAngles(n) {
    var startDeg;
    if (n === 3) startDeg = 150;
    else if (n === 4) startDeg = 108;
    else if (n === 5) startDeg = 126;
    else if (n === 6) startDeg = 132;
    else if (n === 7) startDeg = 115.714;
    else startDeg = 100; // n === 8
    // 반시계(화면 기준 시계 반대: 앞쪽 왼쪽→오른쪽→뒤쪽→왼쪽) 순서로 정렬해 A,B,C...가 앞면 왼쪽부터 시작
    var arr = [];
    var step = 360 / n;
    for (var i = 0; i < n; i++) {
      var deg = (startDeg - i * step + 720) % 360;
      arr.push(deg * DEG);
    }
    return arr;
  }

  function polyVerts(n, cx, cy, rx, ry) {
    var angs = polyAngles(n);
    var pts = [];
    var minX = 1e9, maxX = -1e9, minI = 0, maxI = 0;
    for (var i = 0; i < n; i++) {
      var x = cx + rx * Math.cos(angs[i]);
      var y = cy + ry * Math.sin(angs[i]);
      pts.push({ x: r1(x), y: r1(y), ang: angs[i], sin: Math.sin(angs[i]), cos: Math.cos(angs[i]) });
      if (x < minX) { minX = x; minI = i; }
      if (x > maxX) { maxX = x; maxI = i; }
    }
    // 숨은 뒤쪽 꼭짓점 판별: sin < 0 이면서 최좌/최우 외곽점이 아닌 점
    for (var j = 0; j < n; j++) {
      pts[j].hidden = (pts[j].sin < -0.05 && j !== minI && j !== maxI);
    }
    return pts;
  }

  // 다면체(각기둥/각뿔/각뿔대) SVG 생성 (u1-t1-L1 공용)
  function drawPolyhedronBasic(kind, n, label) {
    var svg = "<svg viewBox='0 0 320 205'>";
    var i, a, b, ptsStr;
    if (kind === "prism" || kind === "frustum") {
      var rxTop = kind === "prism" ? 66 : 42;
      var ryTop = kind === "prism" ? 20 : 13;
      var rxBot = kind === "prism" ? 66 : 74;
      var ryBot = kind === "prism" ? 20 : 22;
      var top = polyVerts(n, 160, 46, rxTop, ryTop);
      var bot = polyVerts(n, 160, 148, rxBot, ryBot);
      ptsStr = top.map(function (p) { return p.x + "," + p.y; }).join(" ");
      svg += "<polygon points='" + ptsStr + "' fill='#1f6feb' fill-opacity='0.12' stroke='currentColor' stroke-width='2'/>";
      for (i = 0; i < n; i++) {
        var dash = top[i].hidden ? " stroke-width='1.5' stroke-dasharray='5,4'" : " stroke-width='2'";
        svg += "<line x1='" + top[i].x + "' y1='" + top[i].y + "' x2='" + bot[i].x + "' y2='" + bot[i].y + "' stroke='currentColor'" + dash + "/>";
      }
      for (i = 0; i < n; i++) {
        a = bot[i]; b = bot[(i + 1) % n];
        var bDash = (a.hidden || b.hidden) ? " stroke-width='1.5' stroke-dasharray='5,4'" : " stroke-width='2'";
        svg += "<line x1='" + a.x + "' y1='" + a.y + "' x2='" + b.x + "' y2='" + b.y + "' stroke='currentColor'" + bDash + "/>";
      }
      for (i = 0; i < n; i++) {
        svg += "<circle cx='" + top[i].x + "' cy='" + top[i].y + "' r='3.5' fill='#1f6feb'/>";
        svg += "<circle cx='" + bot[i].x + "' cy='" + bot[i].y + "' r='3.5' fill='#1f6feb'/>";
      }
    } else {
      var apex = { x: 160, y: 24 };
      var base = polyVerts(n, 160, 146, 74, 22);
      ptsStr = base.map(function (p) { return p.x + "," + p.y; }).join(" ");
      svg += "<polygon points='" + ptsStr + "' fill='#1f6feb' fill-opacity='0.10' stroke='none'/>";
      for (i = 0; i < n; i++) {
        a = base[i]; b = base[(i + 1) % n];
        var d1 = (a.hidden || b.hidden) ? " stroke-width='1.5' stroke-dasharray='5,4'" : " stroke-width='2'";
        svg += "<line x1='" + a.x + "' y1='" + a.y + "' x2='" + b.x + "' y2='" + b.y + "' stroke='currentColor'" + d1 + "/>";
      }
      for (i = 0; i < n; i++) {
        var d2 = base[i].hidden ? " stroke-width='1.5' stroke-dasharray='5,4'" : " stroke-width='2'";
        svg += "<line x1='" + apex.x + "' y1='" + apex.y + "' x2='" + base[i].x + "' y2='" + base[i].y + "' stroke='currentColor'" + d2 + "/>";
      }
      svg += "<circle cx='" + apex.x + "' cy='" + apex.y + "' r='3.5' fill='#1f6feb'/>";
      for (i = 0; i < n; i++) {
        svg += "<circle cx='" + base[i].x + "' cy='" + base[i].y + "' r='3.5' fill='#1f6feb'/>";
      }
    }
    svg += "<text x='160' y='194' font-size='14' text-anchor='middle' fill='currentColor'>" + label + "</text></svg>";
    return svg;
  }

  // 라벨 붙은 각기둥 SVG (u1-t3-L1, u1-t3-L2 공용)
  // opts: { n, topLetters, botLetters, hiEdge: [x1,y1,x2,y2] or {type,idx}, hiFace: {type:'top'|'bot'|'lat', idx} }
  function drawLabeledPrism(n, topNames, botNames, hiEdge, hiFace) {
    var top = polyVerts(n, 160, 54, 72, 22);
    var bot = polyVerts(n, 160, 158, 72, 22);
    var svg = "<svg viewBox='0 0 320 218'>";
    var i, a, b, ptsStr;

    // 강조 면 먼저 그리기
    if (hiFace) {
      if (hiFace.type === "top") {
        ptsStr = top.map(function (p) { return p.x + "," + p.y; }).join(" ");
        svg += "<polygon points='" + ptsStr + "' fill='#1f6feb' fill-opacity='0.16' stroke='none'/>";
      } else if (hiFace.type === "bot") {
        ptsStr = bot.map(function (p) { return p.x + "," + p.y; }).join(" ");
        svg += "<polygon points='" + ptsStr + "' fill='#1f6feb' fill-opacity='0.16' stroke='none'/>";
      } else if (hiFace.type === "lat") {
        var k = hiFace.idx, k2 = (k + 1) % n;
        ptsStr = top[k].x + "," + top[k].y + " " + top[k2].x + "," + top[k2].y + " " +
                 bot[k2].x + "," + bot[k2].y + " " + bot[k].x + "," + bot[k].y;
        svg += "<polygon points='" + ptsStr + "' fill='#1f6feb' fill-opacity='0.16' stroke='none'/>";
      }
    }

    // 윗면 모서리
    for (i = 0; i < n; i++) {
      a = top[i]; b = top[(i + 1) % n];
      svg += "<line x1='" + a.x + "' y1='" + a.y + "' x2='" + b.x + "' y2='" + b.y + "' stroke='currentColor' stroke-width='2'/>";
    }
    // 옆모서리
    for (i = 0; i < n; i++) {
      var lDash = top[i].hidden ? " stroke-width='1.5' stroke-dasharray='5,4'" : " stroke-width='2'";
      svg += "<line x1='" + top[i].x + "' y1='" + top[i].y + "' x2='" + bot[i].x + "' y2='" + bot[i].y + "' stroke='currentColor'" + lDash + "/>";
    }
    // 아랫면 모서리
    for (i = 0; i < n; i++) {
      a = bot[i]; b = bot[(i + 1) % n];
      var bDash = (a.hidden || b.hidden) ? " stroke-width='1.5' stroke-dasharray='5,4'" : " stroke-width='2'";
      svg += "<line x1='" + a.x + "' y1='" + a.y + "' x2='" + b.x + "' y2='" + b.y + "' stroke='currentColor'" + bDash + "/>";
    }

    // 강조 모서리
    var hiVerts = {};
    if (hiEdge) {
      var p1, p2;
      if (hiEdge.type === "top") {
        p1 = top[hiEdge.idx]; p2 = top[(hiEdge.idx + 1) % n];
        hiVerts["t" + hiEdge.idx] = true; hiVerts["t" + ((hiEdge.idx + 1) % n)] = true;
      } else if (hiEdge.type === "bot") {
        p1 = bot[hiEdge.idx]; p2 = bot[(hiEdge.idx + 1) % n];
        hiVerts["b" + hiEdge.idx] = true; hiVerts["b" + ((hiEdge.idx + 1) % n)] = true;
      } else {
        p1 = top[hiEdge.idx]; p2 = bot[hiEdge.idx];
        hiVerts["t" + hiEdge.idx] = true; hiVerts["b" + hiEdge.idx] = true;
      }
      svg += "<line x1='" + p1.x + "' y1='" + p1.y + "' x2='" + p2.x + "' y2='" + p2.y + "' stroke='#1f6feb' stroke-width='3.6'/>";
    }

    // 꼭짓점 라벨 (중심에서 바깥 방향으로 배치)
    for (i = 0; i < n; i++) {
      var dx = top[i].cos, dy = top[i].sin;
      var tx = r1(top[i].x + dx * 16);
      var ty = r1(top[i].y + (dy < 0 ? dy * 14 - 4 : dy * 14 + 12));
      var bx = r1(bot[i].x + dx * 16);
      var by = r1(bot[i].y + (dy < 0 ? dy * 12 - 2 : dy * 14 + 14));
      ty = clamp(ty, 16, 102);
      by = clamp(by, 120, 208);
      var tCol = hiVerts["t" + i] ? "#1f6feb" : "currentColor";
      var bCol = hiVerts["b" + i] ? "#1f6feb" : "currentColor";
      svg += "<text x='" + tx + "' y='" + ty + "' font-size='14' text-anchor='middle' fill='" + tCol + "'>" + topNames[i] + "</text>";
      svg += "<text x='" + bx + "' y='" + by + "' font-size='14' text-anchor='middle' fill='" + bCol + "'>" + botNames[i] + "</text>";
    }
    svg += "</svg>";
    return svg;
  }

  // 라벨 붙은 정n각뿔 SVG (u1-t3-L1)
  function drawLabeledPyramid(n, apexName, baseNames, hiEdge) {
    var apex = { x: 160, y: 28 };
    var base = polyVerts(n, 160, 154, 78, 24);
    var svg = "<svg viewBox='0 0 320 212'>";
    var i, a, b;
    for (i = 0; i < n; i++) {
      a = base[i]; b = base[(i + 1) % n];
      var d1 = (a.hidden || b.hidden) ? " stroke-width='1.5' stroke-dasharray='5,4'" : " stroke-width='2'";
      svg += "<line x1='" + a.x + "' y1='" + a.y + "' x2='" + b.x + "' y2='" + b.y + "' stroke='currentColor'" + d1 + "/>";
    }
    for (i = 0; i < n; i++) {
      var d2 = base[i].hidden ? " stroke-width='1.5' stroke-dasharray='5,4'" : " stroke-width='2'";
      svg += "<line x1='" + apex.x + "' y1='" + apex.y + "' x2='" + base[i].x + "' y2='" + base[i].y + "' stroke='currentColor'" + d2 + "/>";
    }
    var hiVerts = {};
    if (hiEdge) {
      var p1, p2;
      if (hiEdge.type === "base") {
        p1 = base[hiEdge.idx]; p2 = base[(hiEdge.idx + 1) % n];
        hiVerts["b" + hiEdge.idx] = true; hiVerts["b" + ((hiEdge.idx + 1) % n)] = true;
      } else {
        p1 = apex; p2 = base[hiEdge.idx];
        hiVerts.apex = true; hiVerts["b" + hiEdge.idx] = true;
      }
      svg += "<line x1='" + p1.x + "' y1='" + p1.y + "' x2='" + p2.x + "' y2='" + p2.y + "' stroke='#1f6feb' stroke-width='3.6'/>";
    }
    svg += "<text x='160' y='18' font-size='14' text-anchor='middle' fill='" + (hiVerts.apex ? "#1f6feb" : "currentColor") + "'>" + apexName + "</text>";
    for (i = 0; i < n; i++) {
      var bx = r1(base[i].x + base[i].cos * 16);
      var by = r1(base[i].y + (base[i].sin < 0 ? base[i].sin * 12 - 2 : base[i].sin * 14 + 14));
      by = clamp(by, 118, 204);
      svg += "<text x='" + bx + "' y='" + by + "' font-size='14' text-anchor='middle' fill='" + (hiVerts["b" + i] ? "#1f6feb" : "currentColor") + "'>" + baseNames[i] + "</text>";
    }
    svg += "</svg>";
    return svg;
  }

  // ==================== 1. u1-t1-L1 ====================
  // 입체도형 18종(3~8각 기둥·뿔·뿔대) × 식 57종(2변수·3변수 일차결합) → 약 1020개
  BANK.generators.push({
    id: "u1-t1-L1",
    unit: 1,
    topic: "점·선·면과 교점·교선",
    level: 1,
    gen: function (R) {
      var n = R.int(3, 8);
      var kind = R.pick(["prism", "pyramid", "frustum"]);
      var kindKr = kind === "prism" ? "각기둥" : (kind === "pyramid" ? "각뿔" : "각뿔대");
      var solidName = KR_NUM[n] + kindKr;

      var V = kind === "pyramid" ? (n + 1) : (2 * n);
      var E = kind === "pyramid" ? (2 * n) : (3 * n);
      var F = kind === "pyramid" ? (n + 1) : (n + 2);

      var mode = R.int(0, 3); // 0:(교점,교선), 1:(교점,면), 2:(교선,면), 3:(교점,교선,면)
      var qDesc, exprStr, evalStr, ans, step1, step2;
      var c1, c2, c3, sign;

      if (mode === 0) {
        c1 = R.int(1, 3); c2 = R.int(1, 3);
        sign = R.int(0, 1);
        if (sign === 0) {
          // c1*a + c2*b
          ans = c1 * V + c2 * E;
          exprStr = fmtExpr(["a", "b"], [c1, c2]);
          evalStr = fmtEval([V, E], [c1, c2]);
        } else {
          // c2*b - c1*a (양수 보장: c2 >= c1 이면 E > V 이므로 항상 양수)
          if (c2 < c1) { var tmp0 = c1; c1 = c2; c2 = tmp0; }
          ans = c2 * E - c1 * V;
          exprStr = fmtExpr(["b", "a"], [c2, -c1]);
          evalStr = fmtEval([E, V], [c2, -c1]);
        }
        qDesc = "교점의 개수를 a, 교선의 개수를 b라 할 때, " + exprStr + "의 값은?";
        step1 = "입체도형에서 교점의 개수는 꼭짓점의 개수와 같고, 교선의 개수는 모서리의 개수와 같다. " +
          solidName + "에서 a = " + V + ", b = " + E + "이다.";
      } else if (mode === 1) {
        c1 = R.int(1, 3); c2 = R.int(1, 3);
        sign = (c1 > c2) ? R.int(0, 1) : 0;
        if (sign === 0) {
          ans = c1 * V + c2 * F;
          exprStr = fmtExpr(["a", "b"], [c1, c2]);
          evalStr = fmtEval([V, F], [c1, c2]);
        } else {
          ans = c1 * V - c2 * F;
          exprStr = fmtExpr(["a", "b"], [c1, -c2]);
          evalStr = fmtEval([V, F], [c1, -c2]);
        }
        qDesc = "교점의 개수를 a, 면의 개수를 b라 할 때, " + exprStr + "의 값은?";
        step1 = "입체도형에서 교점의 개수는 꼭짓점의 개수와 같다. " +
          solidName + "의 꼭짓점은 a = " + V + "개, 면은 b = " + F + "개이다.";
      } else if (mode === 2) {
        c1 = R.int(1, 3); c2 = R.int(1, 3);
        sign = (c1 >= c2) ? R.int(0, 1) : 0;
        if (sign === 0) {
          ans = c1 * E + c2 * F;
          exprStr = fmtExpr(["a", "b"], [c1, c2]);
          evalStr = fmtEval([E, F], [c1, c2]);
        } else {
          ans = c1 * E - c2 * F;
          exprStr = fmtExpr(["a", "b"], [c1, -c2]);
          evalStr = fmtEval([E, F], [c1, -c2]);
        }
        qDesc = "교선의 개수를 a, 면의 개수를 b라 할 때, " + exprStr + "의 값은?";
        step1 = "입체도형에서 교선의 개수는 모서리의 개수와 같다. " +
          solidName + "의 모서리는 a = " + E + "개, 면은 b = " + F + "개이다.";
      } else {
        var templates = [
          [1, 1, 1], [1, 1, -1], [1, 2, -1], [2, 1, -1], [1, 1, 2],
          [2, 1, 1], [1, 2, 1], [-1, 1, 1], [-1, 1, 2], [-1, 2, 1],
          [2, -1, 1], [1, 2, -2]
        ];
        var t = R.pick(templates);
        c1 = t[0]; c2 = t[1]; c3 = t[2];
        ans = c1 * V + c2 * E + c3 * F;
        if (ans <= 0) { c1 = 1; c2 = 1; c3 = 1; ans = V + E + F; }
        // 음수 항이 맨 앞에 오지 않게 표시 순서 정렬
        var order = c1 < 0 ? [["b", E, c2], ["c", F, c3], ["a", V, c1]] : [["a", V, c1], ["b", E, c2], ["c", F, c3]];
        exprStr = fmtExpr([order[0][0], order[1][0], order[2][0]], [order[0][2], order[1][2], order[2][2]]);
        evalStr = fmtEval([order[0][1], order[1][1], order[2][1]], [order[0][2], order[1][2], order[2][2]]);
        qDesc = "교점의 개수를 a, 교선의 개수를 b, 면의 개수를 c라 할 때, " + exprStr + "의 값은?";
        step1 = "입체도형에서 교점은 꼭짓점, 교선은 모서리이므로 " + solidName +
          "에서 a = " + V + ", b = " + E + ", c = " + F + "이다.";
      }

      var rawD = [
        ans + 1, ans - 1, ans + 2, ans - 2, ans + 3, ans - 3, ans + n, ans - n,
        V + E, V + F, E + F
      ];
      var m = R.mc(ans, validInts(rawD, 1, 200));
      step2 = "따라서 " + exprStr + " = " + evalStr + " = " + ans + "이다. (정답 " + m.mark + ")";

      return {
        q: "그림과 같은 " + solidName + "에서 " + qDesc,
        figure: drawPolyhedronBasic(kind, n, solidName),
        choices: m.choices,
        answer: m.answer,
        steps: [step1, step2],
        figureSol: null
      };
    }
  });

  // ==================== 2. u1-t1-L2 ====================
  // 비 p:q:r (서로소 약 135쌍) × 배수 k(1~5) × 유형 2종(AD→MN, MN→AD) → 약 1350개
  BANK.generators.push({
    id: "u1-t1-L2",
    unit: 1,
    topic: "점·선·면과 교점·교선",
    level: 2,
    gen: function (R) {
      var p, q, r, S, tries = 0;
      do {
        p = R.int(2, 6);
        q = R.int(1, 7);
        r = R.int(2, 6);
        S = p + q + r;
        tries++;
      } while ((S > 15 || gcd3(R, p, q, r) !== 1) && tries < 100);
      if (S > 15 || gcd3(R, p, q, r) !== 1) { p = 2; q = 3; r = 5; S = 10; }

      var k = R.int(1, 5);
      // unit = 2k 이므로 AB, CD가 항상 짝수 → 중점까지 거리가 모두 정수
      var unit = 2 * k;
      var AB = p * unit, BC = q * unit, CD = r * unit;
      var AD = S * unit;
      var MB = AB / 2, CN = CD / 2;
      var MN = MB + BC + CN;

      var mode = R.int(0, 1); // 0: AD 주어지고 MN 구하기, 1: MN 주어지고 AD 구하기
      var ans = mode === 0 ? MN : AD;

      // SVG 비례 좌표
      var xA = 20, xD = 300, span = 280;
      var xB = r1(xA + span * p / S);
      var xC = r1(xA + span * (p + q) / S);
      var xM = r1((xA + xB) / 2);
      var xN = r1((xC + xD) / 2);
      var t1 = r1((xA + xM) / 2), t2 = r1((xM + xB) / 2);
      var t3 = r1((xC + xN) / 2), t4 = r1((xN + xD) / 2);
      var midMN = r1((xM + xN) / 2);

      var botLabel = mode === 0 ? (AD + " cm") : "?";
      var topLabel = mode === 0 ? "?" : (MN + " cm");
      var topStroke = mode === 0 ? "#1f6feb" : "currentColor";
      var botStroke = mode === 0 ? "currentColor" : "#1f6feb";

      var fig = "<svg viewBox='0 0 320 160'>" +
        "<line x1='20' y1='78' x2='300' y2='78' stroke='currentColor' stroke-width='2'/>" +
        "<line x1='" + xM + "' y1='72' x2='" + xM + "' y2='84' stroke='#1f6feb' stroke-width='2'/>" +
        "<line x1='" + xN + "' y1='72' x2='" + xN + "' y2='84' stroke='#1f6feb' stroke-width='2'/>" +
        "<line x1='" + t1 + "' y1='73' x2='" + t1 + "' y2='83' stroke='currentColor' stroke-width='1.5'/>" +
        "<line x1='" + t2 + "' y1='73' x2='" + t2 + "' y2='83' stroke='currentColor' stroke-width='1.5'/>" +
        "<line x1='" + r1(t3 - 2) + "' y1='73' x2='" + r1(t3 - 2) + "' y2='83' stroke='currentColor' stroke-width='1.5'/>" +
        "<line x1='" + r1(t3 + 2) + "' y1='73' x2='" + r1(t3 + 2) + "' y2='83' stroke='currentColor' stroke-width='1.5'/>" +
        "<line x1='" + r1(t4 - 2) + "' y1='73' x2='" + r1(t4 - 2) + "' y2='83' stroke='currentColor' stroke-width='1.5'/>" +
        "<line x1='" + r1(t4 + 2) + "' y1='73' x2='" + r1(t4 + 2) + "' y2='83' stroke='currentColor' stroke-width='1.5'/>" +
        "<circle cx='20' cy='78' r='3.5' fill='currentColor'/>" +
        "<circle cx='" + xM + "' cy='78' r='3.5' fill='#1f6feb'/>" +
        "<circle cx='" + xB + "' cy='78' r='3.5' fill='currentColor'/>" +
        "<circle cx='" + xC + "' cy='78' r='3.5' fill='currentColor'/>" +
        "<circle cx='" + xN + "' cy='78' r='3.5' fill='#1f6feb'/>" +
        "<circle cx='300' cy='78' r='3.5' fill='currentColor'/>" +
        "<text x='20' y='62' font-size='14' text-anchor='middle' fill='currentColor'>A</text>" +
        "<text x='" + xM + "' y='62' font-size='14' text-anchor='middle' fill='#1f6feb'>M</text>" +
        "<text x='" + xB + "' y='62' font-size='14' text-anchor='middle' fill='currentColor'>B</text>" +
        "<text x='" + xC + "' y='62' font-size='14' text-anchor='middle' fill='currentColor'>C</text>" +
        "<text x='" + xN + "' y='62' font-size='14' text-anchor='middle' fill='#1f6feb'>N</text>" +
        "<text x='300' y='62' font-size='14' text-anchor='middle' fill='currentColor'>D</text>" +
        "<path d='M20,96 Q160,126 300,96' fill='none' stroke='" + botStroke + "' stroke-width='1.6' stroke-dasharray='4,3'/>" +
        "<text x='160' y='134' font-size='14' text-anchor='middle' fill='" + botStroke + "'>" + botLabel + "</text>" +
        "<path d='M" + xM + ",42 Q" + midMN + ",14 " + xN + ",42' fill='none' stroke='" + topStroke + "' stroke-width='1.8'/>" +
        "<text x='" + midMN + "' y='24' font-size='14' text-anchor='middle' fill='" + topStroke + "'>" + topLabel + "</text>" +
        "</svg>";

      var distractors = mode === 0
        ? [Math.floor(AD / 2), AB + BC, BC + CD, MB + CN, MN + unit, MN - unit, MN + k, MN - k]
        : [2 * MN, MN + AB, MN + CD, AD + unit, AD - unit, AD + 2 * unit, AD - 2 * unit];
      var m = R.mc(ans, validInts(distractors, 1, 300), function (v) { return v + " cm"; });

      var qText, steps;
      if (mode === 0) {
        qText = "그림과 같이 한 직선 위에 네 점 A, B, C, D가 차례로 놓여 있다. 선분 AB : 선분 BC : 선분 CD = " +
          p + " : " + q + " : " + r + "이고 선분 AD = " + AD + " cm일 때, 선분 AB의 중점 M과 선분 CD의 중점 N 사이의 거리 MN은?";
        steps = [
          "전체 길이 " + AD + " cm를 " + p + " : " + q + " : " + r + "로 비례배분하면 AB = " + AD + " × (" + p + "/" + S + ") = " + AB + " cm, BC = " + AD + " × (" + q + "/" + S + ") = " + BC + " cm, CD = " + AD + " × (" + r + "/" + S + ") = " + CD + " cm이다.",
          "점 M은 선분 AB의 중점이므로 MB = " + AB + " ÷ 2 = " + MB + " cm이고, 점 N은 선분 CD의 중점이므로 CN = " + CD + " ÷ 2 = " + CN + " cm이다.",
          "따라서 MN = MB + BC + CN = " + MB + " + " + BC + " + " + CN + " = " + MN + " cm이다. (정답 " + m.mark + ")"
        ];
      } else {
        var mnUnits = p + 2 * q + r;
        qText = "그림과 같이 한 직선 위에 네 점 A, B, C, D가 차례로 놓여 있다. 선분 AB : 선분 BC : 선분 CD = " +
          p + " : " + q + " : " + r + "이고, 선분 AB의 중점 M과 선분 CD의 중점 N 사이의 거리가 MN = " + MN + " cm일 때, 선분 AD의 길이는?";
        steps = [
          "선분 AB = " + (2 * p) + "a, 선분 BC = " + (2 * q) + "a, 선분 CD = " + (2 * r) + "a (a > 0)라 두면, 중점의 성질에 의해 MB = " + p + "a, CN = " + r + "a이다.",
          "따라서 MN = MB + BC + CN = " + p + "a + " + (2 * q) + "a + " + r + "a = " + mnUnits + "a = " + MN + " cm이므로 a = " + k + " cm이다.",
          "구하는 선분 AD의 길이는 AD = (" + (2 * p) + " + " + (2 * q) + " + " + (2 * r) + ")a = " + (2 * S) + " × " + k + " = " + AD + " cm이다. (정답 " + m.mark + ")"
        ];
      }

      return {
        q: qText,
        figure: fig,
        choices: m.choices,
        answer: m.answer,
        steps: steps,
        figureSol: null
      };
    }
  });

  // ==================== 3. u1-t1-L3 ====================
  // 직선 l 위 m개(3~7) × 직선 l 밖/평행선 위 k개(1~5) = 25배치 × 식 16종 → 약 400개
  BANK.generators.push({
    id: "u1-t1-L3",
    unit: 1,
    topic: "점·선·면과 교점·교선",
    level: 3,
    gen: function (R) {
      var mPts = R.int(3, 7);
      var kPts = R.int(1, 5);
      var N = mPts + kPts;

      var z = (N * (N - 1)) / 2; // 서로 다른 선분
      var x, y; // x: 서로 다른 직선, y: 서로 다른 반직선
      if (kPts === 1) {
        x = mPts + 1;
        y = 4 * mPts - 2;
      } else if (kPts === 2) {
        x = 2 * mPts + 2;
        y = 6 * mPts;
      } else {
        x = mPts * kPts + 2;
        y = 2 * mPts * kPts + 2 * mPts + 2 * kPts - 4;
      }

      var lNames = [], uNames = [];
      var i;
      for (i = 0; i < mPts; i++) lNames.push(LETTERS[i]);
      for (i = 0; i < kPts; i++) uNames.push(LETTERS[mPts + i]);
      var allNames = lNames.concat(uNames).join(", ");

      // 16종 질문 식 (모두 양수 보장, 각 질문에 등장하는 변수만 풀이/그림에 표기)
      var queryPool = [
        { desc: "서로 다른 직선의 개수를 x, 서로 다른 반직선의 개수를 y라 할 때, y − x의 값은?", expr: "y − x", ans: y - x, calc: y + " − " + x, nx: true, ny: true, nz: false },
        { desc: "서로 다른 직선의 개수를 x, 서로 다른 반직선의 개수를 y라 할 때, x + y의 값은?", expr: "x + y", ans: x + y, calc: x + " + " + y, nx: true, ny: true, nz: false },
        { desc: "서로 다른 직선의 개수를 x, 서로 다른 반직선의 개수를 y라 할 때, 2x + y의 값은?", expr: "2x + y", ans: 2 * x + y, calc: "2 × " + x + " + " + y, nx: true, ny: true, nz: false },
        { desc: "서로 다른 직선의 개수를 x, 서로 다른 반직선의 개수를 y라 할 때, x + 2y의 값은?", expr: "x + 2y", ans: x + 2 * y, calc: x + " + 2 × " + y, nx: true, ny: true, nz: false },
        { desc: "서로 다른 직선의 개수를 x, 서로 다른 반직선의 개수를 y라 할 때, 2y − x의 값은?", expr: "2y − x", ans: 2 * y - x, calc: "2 × " + y + " − " + x, nx: true, ny: true, nz: false },
        { desc: "서로 다른 직선의 개수를 x, 서로 다른 반직선의 개수를 y라 할 때, 3x + y의 값은?", expr: "3x + y", ans: 3 * x + y, calc: "3 × " + x + " + " + y, nx: true, ny: true, nz: false },
        { desc: "서로 다른 직선의 개수를 x, 서로 다른 선분의 개수를 z라 할 때, z − x의 값은?", expr: "z − x", ans: z - x, calc: z + " − " + x, nx: true, ny: false, nz: true },
        { desc: "서로 다른 직선의 개수를 x, 서로 다른 선분의 개수를 z라 할 때, x + z의 값은?", expr: "x + z", ans: x + z, calc: x + " + " + z, nx: true, ny: false, nz: true },
        { desc: "서로 다른 직선의 개수를 x, 서로 다른 선분의 개수를 z라 할 때, 2z − x의 값은?", expr: "2z − x", ans: 2 * z - x, calc: "2 × " + z + " − " + x, nx: true, ny: false, nz: true },
        { desc: "서로 다른 직선의 개수를 x, 서로 다른 선분의 개수를 z라 할 때, 2x + z의 값은?", expr: "2x + z", ans: 2 * x + z, calc: "2 × " + x + " + " + z, nx: true, ny: false, nz: true },
        { desc: "서로 다른 반직선의 개수를 y, 서로 다른 선분의 개수를 z라 할 때, y + z의 값은?", expr: "y + z", ans: y + z, calc: y + " + " + z, nx: false, ny: true, nz: true },
        { desc: "서로 다른 반직선의 개수를 y, 서로 다른 선분의 개수를 z라 할 때, 2y + z의 값은?", expr: "2y + z", ans: 2 * y + z, calc: "2 × " + y + " + " + z, nx: false, ny: true, nz: true },
        { desc: "서로 다른 직선의 개수를 x, 서로 다른 반직선의 개수를 y, 서로 다른 선분의 개수를 z라 할 때, x + y + z의 값은?", expr: "x + y + z", ans: x + y + z, calc: x + " + " + y + " + " + z, nx: true, ny: true, nz: true },
        { desc: "서로 다른 직선의 개수를 x, 서로 다른 반직선의 개수를 y, 서로 다른 선분의 개수를 z라 할 때, y + z − x의 값은?", expr: "y + z − x", ans: y + z - x, calc: y + " + " + z + " − " + x, nx: true, ny: true, nz: true },
        { desc: "서로 다른 직선의 개수를 x, 서로 다른 반직선의 개수를 y, 서로 다른 선분의 개수를 z라 할 때, x + y − z의 값은?", expr: "x + y − z", ans: x + y - z, calc: x + " + " + y + " − " + z, nx: true, ny: true, nz: true },
        { desc: "서로 다른 직선의 개수를 x, 서로 다른 반직선의 개수를 y, 서로 다른 선분의 개수를 z라 할 때, 2x + y − z의 값은?", expr: "2x + y − z", ans: 2 * x + y - z, calc: "2 × " + x + " + " + y + " − " + z, nx: true, ny: true, nz: true }
      ];
      // x+y-z가 0 이하인 예외 방지 필터
      var validQueries = queryPool.filter(function (item) { return item.ans > 0; });
      var qObj = R.pick(validQueries);

      // SVG 점 좌표 계산
      var lXs = [], uXs = [];
      for (i = 0; i < mPts; i++) {
        lXs.push(r1(46 + (228 * i) / (mPts - 1)));
      }
      if (kPts === 1) {
        uXs.push(160);
      } else {
        var uLeft = kPts === 2 ? 104 : 62;
        var uSpan = kPts === 2 ? 112 : 196;
        for (i = 0; i < kPts; i++) {
          uXs.push(r1(uLeft + (uSpan * i) / (kPts - 1)));
        }
      }

      var fig = "<svg viewBox='0 0 320 195'>";
      if (kPts >= 3) {
        fig += "<line x1='22' y1='52' x2='290' y2='52' stroke='currentColor' stroke-width='2'/>";
        fig += "<polyline points='262,47 270,52 262,57' fill='none' stroke='#1f6feb' stroke-width='1.6'/>";
        fig += "<text x='296' y='57' font-size='14' fill='currentColor'>l'</text>";
      }
      fig += "<line x1='22' y1='140' x2='290' y2='140' stroke='currentColor' stroke-width='2'/>";
      if (kPts >= 3) {
        fig += "<polyline points='262,135 270,140 262,145' fill='none' stroke='#1f6feb' stroke-width='1.6'/>";
      }
      fig += "<text x='296' y='145' font-size='14' fill='currentColor'>l</text>";
      for (i = 0; i < mPts; i++) {
        fig += "<circle cx='" + lXs[i] + "' cy='140' r='4' fill='currentColor'/>";
        fig += "<text x='" + lXs[i] + "' y='164' font-size='14' text-anchor='middle' fill='currentColor'>" + lNames[i] + "</text>";
      }
      for (i = 0; i < kPts; i++) {
        fig += "<circle cx='" + uXs[i] + "' cy='52' r='4.5' fill='#1f6feb'/>";
        fig += "<text x='" + uXs[i] + "' y='36' font-size='14' text-anchor='middle' fill='#1f6feb'>" + uNames[i] + "</text>";
      }
      fig += "</svg>";

      // 풀이용 그림 figureSol
      var figSol = "<svg viewBox='0 0 320 205'>";
      figSol += "<line x1='22' y1='138' x2='292' y2='138' stroke='#1f6feb' stroke-width='2.4'/>";
      if (kPts >= 2) {
        figSol += "<line x1='28' y1='52' x2='286' y2='52' stroke='#d73a49' stroke-width='1.5' stroke-dasharray='5,4'/>";
      }
      for (i = 0; i < kPts; i++) {
        for (var j = 0; j < mPts; j++) {
          figSol += "<line x1='" + uXs[i] + "' y1='52' x2='" + lXs[j] + "' y2='138' stroke='#d73a49' stroke-width='1.1' stroke-dasharray='4,3'/>";
        }
      }
      for (i = 0; i < mPts; i++) {
        var rCntL = (i === 0 || i === mPts - 1) ? (kPts + 1) : (kPts + 2);
        figSol += "<circle cx='" + lXs[i] + "' cy='138' r='4' fill='currentColor'/>";
        figSol += "<text x='" + lXs[i] + "' y='158' font-size='14' text-anchor='middle' fill='currentColor'>" + lNames[i] + "</text>";
        if (qObj.ny) {
          figSol += "<text x='" + lXs[i] + "' y='175' font-size='14' text-anchor='middle' fill='#1f6feb'>(" + rCntL + ")</text>";
        }
      }
      for (i = 0; i < kPts; i++) {
        var rCntU = kPts <= 2 ? (N - 1) : ((i === 0 || i === kPts - 1) ? (mPts + 1) : (mPts + 2));
        figSol += "<circle cx='" + uXs[i] + "' cy='52' r='4.5' fill='#1f6feb'/>";
        figSol += "<text x='" + uXs[i] + "' y='34' font-size='14' text-anchor='middle' fill='#1f6feb'>" + uNames[i] + (qObj.ny ? ("(" + rCntU + ")") : "") + "</text>";
      }
      var sumParts = [];
      if (qObj.nx) sumParts.push("직선 " + x + "개");
      if (qObj.ny) sumParts.push("반직선 " + y + "개");
      if (qObj.nz) sumParts.push("선분 " + z + "개");
      figSol += "<text x='160' y='196' font-size='14' text-anchor='middle' fill='#d73a49'>" + sumParts.join(", ") + "</text></svg>";

      var locDesc;
      var lLast = lNames[mPts - 1], uLast = uNames[kPts - 1];
      if (kPts === 1) {
        locDesc = mPts + "개의 점 " + josa(lNames.join(", "), "은", "는") + " 한 직선 l 위에 있고, 점 " + josa(uNames[0], "은", "는") + " 직선 l 밖에 있다.";
      } else if (kPts === 2) {
        locDesc = mPts + "개의 점 " + josa(lNames.join(", "), "은", "는") + " 한 직선 l 위에 있고, 두 점 " + josa(uNames.join(", "), "은", "는") + " 직선 l 밖에 있으며 직선 " + josa(uNames.join(""), "은", "는") + " 직선 l과 평행하다.";
      } else {
        locDesc = mPts + "개의 점 " + josa(lNames.join(", "), "은", "는") + " 직선 l 위에 있고, " + kPts + "개의 점 " + josa(uNames.join(", "), "은", "는") + " 직선 l과 평행한 직선 l' 위에 있다.";
      }

      var ans = qObj.ans;
      var rawD = [ans - 2, ans - 1, ans + 1, ans + 2, ans + 4, ans - 4, ans + mPts, Math.abs(y - x), x + y, z];
      var m = R.mc(ans, validInts(rawD, 1, 500));

      var cAll = (N * (N - 1)) / 2;
      var cL = (mPts * (mPts - 1)) / 2;
      var cU = (kPts * (kPts - 1)) / 2;
      var lRays = 2 * (kPts + 1) + (mPts - 2) * (kPts + 2);
      var steps = [];

      if (qObj.nx) {
        if (kPts <= 2) {
          steps.push("서로 다른 직선의 개수 x를 구한다. 전체 " + N + "개의 점에서 두 점을 고르는 경우는 " + cAll +
            "가지이지만 직선 l 위 " + mPts + "개의 점으로 만드는 " + cL + "가지 쌍은 모두 같은 직선 l 하나가 된다. 따라서 x = " +
            cAll + " − " + cL + " + 1 = " + x + "이다.");
        } else {
          steps.push("서로 다른 직선의 개수 x를 구한다. 두 평행선 l, l' 자체 2개와 직선 l 위의 점 " + mPts +
            "개 중 하나와 직선 l' 위의 점 " + kPts + "개 중 하나를 잇는 " + mPts + " × " + kPts + " = " + (mPts * kPts) +
            "개가 서로 다르므로 x = " + (mPts * kPts) + " + 2 = " + x + "이다. (전체 " + cAll + " − " + cL + " − " + cU + " + 2 = " + x + ")");
        }
      }
      if (qObj.ny) {
        if (kPts <= 2) {
          steps.push("반직선의 개수 y를 시작점별로 구한다. 직선 l 밖의 점 " + uNames.join(", ") + "에서는 다른 어느 두 점과도 한 직선 위에 있지 않으므로 각각 " + (N - 1) +
            "개씩 총 " + (kPts * (N - 1)) + "개가 생긴다.");
          steps.push("직선 l 위의 양 끝점(" + lNames[0] + ", " + lLast + ")에서는 각각 " + (kPts + 1) + "개씩, 가운데 " + (mPts - 2) +
            "개의 점에서는 각각 " + (kPts + 2) + "개씩 생겨 총 " + lRays + "개이므로 y = " + (kPts * (N - 1)) + " + " + lRays + " = " + y + "이다.");
        } else {
          var uRays = 2 * (mPts + 1) + (kPts - 2) * (mPts + 2);
          steps.push("반직선의 개수 y를 시작점별로 구한다. 직선 l 위의 양 끝점은 각 " + (kPts + 1) + "개, 가운데 " + (mPts - 2) +
            "개 점은 각 " + (kPts + 2) + "개로 모두 " + lRays + "개가 생긴다.");
          steps.push("직선 l' 위의 양 끝점은 각 " + (mPts + 1) + "개, 가운데 " + (kPts - 2) + "개 점은 각 " + (mPts + 2) +
            "개로 모두 " + uRays + "개가 생기므로 y = " + lRays + " + " + uRays + " = " + y + "이다.");
        }
      }
      if (qObj.nz) {
        steps.push("서로 다른 선분은 두 양 끝점이 다르면 모두 다른 선분이므로 z = (" + N + " × " + (N - 1) + ") ÷ 2 = " + z + "이다.");
      }
      steps.push("따라서 " + qObj.expr + " = " + qObj.calc + " = " + ans + "이다. (정답 " + m.mark + ")");

      return {
        q: "그림과 같이 평면 위에 " + N + "개의 점 " + josa(allNames, "이", "가") + " 있다. " + locDesc +
           " 이 " + N + "개의 점 중 두 점을 이어 만들 수 있는 " + qObj.desc,
        figure: fig,
        choices: m.choices,
        answer: m.answer,
        steps: steps,
        figureSol: figSol
      };
    }
  });

  // ==================== 4. u1-t2-L1 ====================
  // a 20~75 × b 20~75 (a+b ≥ 60) → 약 2926개
  BANK.generators.push({
    id: "u1-t2-L1",
    unit: 1,
    topic: "각과 맞꼭지각",
    level: 1,
    gen: function (R) {
      var a, b, x, tries = 0;
      do {
        a = R.int(20, 75);
        b = R.int(20, 75);
        x = 180 - a - b;
        tries++;
      } while ((x < 25 || x > 120) && tries < 100);
      if (x < 25 || x > 120) { a = 42; b = 63; x = 75; }

      var cx = 160, cy = 100, L = 86;
      var aRad = a * DEG, bRad = b * DEG;
      var dx1 = -Math.cos(aRad), dy1 = -Math.sin(aRad); // 위-왼쪽
      var dx2 = Math.cos(bRad), dy2 = -Math.sin(bRad);  // 위-오른쪽

      var rArc = 34;
      var ax1 = r1(cx - rArc), ay1 = cy;
      var ax2 = r1(cx + rArc * dx1), ay2 = r1(cy + rArc * dy1);

      var bx1 = r1(cx + rArc), by1 = cy;
      var bx2 = r1(cx + rArc * dx2), by2 = r1(cy + rArc * dy2);

      var rX = 32;
      // 아래-가운데 각: (-dx2, -dy2) [아래-왼] → (-dx1, -dy1) [아래-오른], sweep=0
      var xx1 = r1(cx - rX * dx2), xy1 = r1(cy - rX * dy2);
      var xx2 = r1(cx - rX * dx1), xy2 = r1(cy - rX * dy1);

      // 각도 라벨 위치
      var rLabA = a < 30 ? 64 : 56;
      var laX = r1(cx - rLabA * Math.cos(aRad / 2));
      var laY = r1(cy - rLabA * Math.sin(aRad / 2) + 5);
      var rLabB = b < 30 ? 64 : 56;
      var lbX = r1(cx + rLabB * Math.cos(bRad / 2));
      var lbY = r1(cy - rLabB * Math.sin(bRad / 2) + 5);

      // x 라벨: 아래-가운데 이등분 방향
      var mx = (-dx1) + (-dx2), my = (-dy1) + (-dy2);
      var mLen = Math.sqrt(mx * mx + my * my) || 1;
      mx /= mLen; my /= mLen;
      var lxX = r1(cx + 52 * mx), lxY = r1(cy + 52 * my + 5);
      // O 라벨: 위-가운데 빈 공간
      var oX = r1(cx - 20 * mx), oY = r1(cy - 20 * my + 5);

      var fig = "<svg viewBox='0 0 320 200'>" +
        "<line x1='30' y1='100' x2='290' y2='100' stroke='currentColor' stroke-width='2'/>" +
        "<line x1='" + r1(cx + L * dx1) + "' y1='" + r1(cy + L * dy1) + "' x2='" + r1(cx - L * dx1) + "' y2='" + r1(cy - L * dy1) + "' stroke='currentColor' stroke-width='2'/>" +
        "<line x1='" + r1(cx + L * dx2) + "' y1='" + r1(cy + L * dy2) + "' x2='" + r1(cx - L * dx2) + "' y2='" + r1(cy - L * dy2) + "' stroke='currentColor' stroke-width='2'/>" +
        "<circle cx='160' cy='100' r='3' fill='currentColor'/>" +
        "<path d='M" + ax1 + "," + ay1 + " A" + rArc + "," + rArc + " 0 0,1 " + ax2 + "," + ay2 + "' fill='none' stroke='currentColor' stroke-width='1.5'/>" +
        "<path d='M" + bx1 + "," + by1 + " A" + rArc + "," + rArc + " 0 0,0 " + bx2 + "," + by2 + "' fill='none' stroke='currentColor' stroke-width='1.5'/>" +
        "<path d='M" + xx1 + "," + xy1 + " A" + rX + "," + rX + " 0 0,0 " + xx2 + "," + xy2 + "' fill='#1f6feb' fill-opacity='0.15' stroke='#1f6feb' stroke-width='2'/>" +
        "<text x='" + laX + "' y='" + laY + "' font-size='14' text-anchor='middle' fill='currentColor'>" + a + "°</text>" +
        "<text x='" + lbX + "' y='" + lbY + "' font-size='14' text-anchor='middle' fill='currentColor'>" + b + "°</text>" +
        "<text x='" + lxX + "' y='" + lxY + "' font-size='15' text-anchor='middle' fill='#1f6feb'>x</text>" +
        "<text x='" + oX + "' y='" + oY + "' font-size='14' text-anchor='middle' fill='currentColor'>O</text>" +
        "</svg>";

      var rawD = [a + b, 180 - a, 180 - b, x + 10, x - 10, x + 5, x - 5, 90 - Math.min(a, b)];
      var m = R.mc(x, validInts(rawD, 5, 175), function (v) { return v + "°"; });

      return {
        q: "그림과 같이 세 직선이 한 점 O에서 만날 때, ∠x의 크기는?",
        figure: fig,
        choices: m.choices,
        answer: m.answer,
        steps: [
          "맞꼭지각의 크기는 서로 같으므로 ∠x와 맞꼭지각인 위쪽 가운데 각의 크기도 ∠x이다.",
          "평각의 크기는 180°이므로 " + a + "° + ∠x + " + b + "° = 180°에서 ∠x = 180° − " + (a + b) + "° = " + x + "°이다. (정답 " + m.mark + ")"
        ],
        figureSol: null
      };
    }
  });

  // ==================== 5. u1-t2-L2 ====================
  // 비 p:q:r (합 6·9·10·15·18, 약 177쌍) × 구하는 각 5종 → 약 885개
  BANK.generators.push({
    id: "u1-t2-L2",
    unit: 1,
    topic: "각과 맞꼭지각",
    level: 2,
    gen: function (R) {
      var sums = [6, 9, 10, 15, 18];
      var S, p, q, r, unit, minP, tries = 0;
      do {
        S = R.pick(sums);
        unit = 180 / S; // 30, 20, 18, 12, 10 (모두 짝수 → 절반도 정수!)
        minP = S >= 15 ? 2 : 1;
        p = R.int(minP, S - 2 * minP);
        q = R.int(minP, S - p - minP);
        r = S - p - q;
        tries++;
      } while ((r < minP || p * unit > 120 || q * unit > 120 || r * unit > 120 || gcd3(R, p, q, r) !== 1) && tries < 100);
      if (r < minP || gcd3(R, p, q, r) !== 1) { S = 9; unit = 20; p = 2; q = 3; r = 4; }

      var angA = p * unit; // ∠AOC
      var angB = q * unit; // ∠COD
      var angC = r * unit; // ∠DOB
      var halfA = angA / 2;
      var halfC = angC / 2;

      var targets = [
        { name: "∠MON", t1: halfA, t2: angA + angB + halfC, ans: halfA + angB + halfC, eq: "∠MOC + ∠COD + ∠DON", calc: halfA + "° + " + angB + "° + " + halfC + "°" },
        { name: "∠AON", t1: 0, t2: angA + angB + halfC, ans: angA + angB + halfC, eq: "∠AOC + ∠COD + ∠DON", calc: angA + "° + " + angB + "° + " + halfC + "°" },
        { name: "∠MOB", t1: halfA, t2: 180, ans: halfA + angB + angC, eq: "∠MOC + ∠COD + ∠DOB", calc: halfA + "° + " + angB + "° + " + angC + "°" },
        { name: "∠MOD", t1: halfA, t2: angA + angB, ans: halfA + angB, eq: "∠MOC + ∠COD", calc: halfA + "° + " + angB + "°" },
        { name: "∠CON", t1: angA, t2: angA + angB + halfC, ans: angB + halfC, eq: "∠COD + ∠DON", calc: angB + "° + " + halfC + "°" }
      ];
      var tgt = R.pick(targets);

      var ox = 160, oy = 164, rayL = 114, labL = 130;
      function pt(deg, rad) {
        return { x: r1(ox - rad * Math.cos(deg * DEG)), y: r1(oy - rad * Math.sin(deg * DEG)) };
      }
      var degM = halfA, degC = angA, degD = angA + angB, degN = angA + angB + halfC;
      var pM = pt(degM, rayL), pC = pt(degC, rayL), pD = pt(degD, rayL), pN = pt(degN, rayL);
      var lM = pt(degM, labL), lC = pt(degC, labL), lD = pt(degD, labL), lN = pt(degN, labL);

      var a1 = pt(tgt.t1, 44), a2 = pt(tgt.t2, 44);
      var d1 = pt(halfA / 2, 36), d2 = pt(halfA * 1.5, 36);
      var tk1a = pt(angA + angB + halfC / 2, 32), tk1b = pt(angA + angB + halfC / 2, 40);
      var tk2a = pt(angA + angB + halfC * 1.5, 32), tk2b = pt(angA + angB + halfC * 1.5, 40);

      var fig = "<svg viewBox='0 0 320 202'>" +
        "<line x1='24' y1='164' x2='296' y2='164' stroke='currentColor' stroke-width='2'/>" +
        "<line x1='160' y1='164' x2='" + pM.x + "' y2='" + pM.y + "' stroke='#1f6feb' stroke-width='2'/>" +
        "<line x1='160' y1='164' x2='" + pC.x + "' y2='" + pC.y + "' stroke='currentColor' stroke-width='2'/>" +
        "<line x1='160' y1='164' x2='" + pD.x + "' y2='" + pD.y + "' stroke='currentColor' stroke-width='2'/>" +
        "<line x1='160' y1='164' x2='" + pN.x + "' y2='" + pN.y + "' stroke='#1f6feb' stroke-width='2'/>" +
        "<path d='M" + a1.x + "," + a1.y + " A44,44 0 0,1 " + a2.x + "," + a2.y + "' fill='#1f6feb' fill-opacity='0.14' stroke='#1f6feb' stroke-width='2'/>" +
        "<circle cx='" + d1.x + "' cy='" + d1.y + "' r='2.5' fill='currentColor'/>" +
        "<circle cx='" + d2.x + "' cy='" + d2.y + "' r='2.5' fill='currentColor'/>" +
        "<line x1='" + tk1a.x + "' y1='" + tk1a.y + "' x2='" + tk1b.x + "' y2='" + tk1b.y + "' stroke='currentColor' stroke-width='1.5'/>" +
        "<line x1='" + tk2a.x + "' y1='" + tk2a.y + "' x2='" + tk2b.x + "' y2='" + tk2b.y + "' stroke='currentColor' stroke-width='1.5'/>" +
        "<circle cx='160' cy='164' r='3.5' fill='currentColor'/>" +
        "<text x='24' y='184' font-size='14' fill='currentColor'>A</text>" +
        "<text x='160' y='186' font-size='14' text-anchor='middle' fill='currentColor'>O</text>" +
        "<text x='288' y='184' font-size='14' fill='currentColor'>B</text>" +
        "<text x='" + clamp(lM.x, 14, 306) + "' y='" + clamp(lM.y, 18, 154) + "' font-size='14' text-anchor='middle' fill='#1f6feb'>M</text>" +
        "<text x='" + clamp(lC.x, 14, 306) + "' y='" + clamp(lC.y, 18, 154) + "' font-size='14' text-anchor='middle' fill='currentColor'>C</text>" +
        "<text x='" + clamp(lD.x, 14, 306) + "' y='" + clamp(lD.y, 18, 154) + "' font-size='14' text-anchor='middle' fill='currentColor'>D</text>" +
        "<text x='" + clamp(lN.x, 14, 306) + "' y='" + clamp(lN.y, 18, 154) + "' font-size='14' text-anchor='middle' fill='#1f6feb'>N</text>" +
        "</svg>";

      var ans = tgt.ans;
      var rawD = [angA + angB, angB + angC, halfA + halfC, 180 - ans, ans + 10, ans - 10, ans + 20, ans - 20, 90];
      var m = R.mc(ans, validInts(rawD, 10, 175), function (v) { return v + "°"; });

      return {
        q: "그림과 같이 점 O가 직선 AB 위에 있고, ∠AOC : ∠COD : ∠DOB = " + p + " : " + q + " : " + r +
           "이다. 반직선 OM이 ∠AOC를 이등분하고 반직선 ON이 ∠DOB를 이등분할 때, " + tgt.name + "의 크기는?",
        figure: fig,
        choices: m.choices,
        answer: m.answer,
        steps: [
          "직선 AB가 이루는 평각은 180°이므로 " + p + " : " + q + " : " + r + "로 비례배분하면 ∠AOC = 180° × (" + p + "/" + S + ") = " + angA + "°, ∠COD = 180° × (" + q + "/" + S + ") = " + angB + "°, ∠DOB = 180° × (" + r + "/" + S + ") = " + angC + "°이다.",
          "반직선 OM, ON은 각각 ∠AOC와 ∠DOB의 이등분선이므로 ∠MOC = " + angA + "° ÷ 2 = " + halfA + "°, ∠DON = " + angC + "° ÷ 2 = " + halfC + "°이다.",
          "따라서 " + tgt.name + " = " + tgt.eq + " = " + tgt.calc + " = " + ans + "°이다. (정답 " + m.mark + ")"
        ],
        figureSol: null
      };
    }
  });

  // ==================== 6. u1-t2-L3 ====================
  // 점 A 직선 수 a(4~16) × 평행선 수 p(2~9) × 배치 2종 × 질문 유형 3종 → 약 600개
  BANK.generators.push({
    id: "u1-t2-L3",
    unit: 1,
    topic: "각과 맞꼭지각",
    level: 3,
    gen: function (R) {
      var a = R.int(4, 16);
      var p = R.int(2, 9);
      var onTop = R.int(0, 1) === 0; // true: 점 A가 맨 위 평행선 m 위, false: 점 A가 모든 평행선 밖
      var qType = R.int(0, 2); // 0: 전체 쌍 수, 1: A와 나머지 교점 쌍의 차, 2: 역추론(전체 쌍→a)

      var atA = a * (a - 1);
      var otherPts = onTop ? ((p - 1) * (a - 1)) : (p * a);
      var atOther = 2 * otherPts;
      var totalPairs = atA + atOther;
      var totalLines = onTop ? (a + p - 1) : (a + p);

      // qType===1 에서 차가 0이면 qType=0으로 전환
      if (qType === 1 && atA === atOther) qType = 0;

      // 그림: a <= 5이고 p <= 3이면 실제 개수대로, 크면 대표 직선 + '···'와 개수 표기
      var exactDraw = (a <= 5 && p <= 3);
      var drawP = exactDraw ? p : 3;
      var drawRays = exactDraw ? (onTop ? (a - 1) : a) : 3;
      var ys = [];
      if (onTop) {
        if (drawP === 2) ys = [56, 144];
        else ys = [46, 102, 152];
      } else {
        if (drawP === 2) ys = [92, 152];
        else ys = [82, 120, 158];
      }
      var ay = onTop ? ys[0] : 34;
      var ax = 160;

      // 부채꼴 직선 기울기
      var slopes = [];
      for (var i = 0; i < drawRays; i++) {
        var frac = drawRays === 1 ? 0 : (-1 + (2 * i) / (drawRays - 1));
        slopes.push(frac * 0.62); // dx / dy
      }

      var fig = "<svg viewBox='0 0 320 205'>";
      var figSol = "<svg viewBox='0 0 320 210'>";

      // 평행선 그리기
      for (var j = 0; j < drawP; j++) {
        var y = ys[j];
        var lineEl = "<line x1='24' y1='" + y + "' x2='288' y2='" + y + "' stroke='currentColor' stroke-width='2'/>";
        var arrEl = "<polyline points='252," + (y - 5) + " 260," + y + " 252," + (y + 5) + "' fill='none' stroke='#1f6feb' stroke-width='1.6'/>";
        fig += lineEl + arrEl;
        figSol += "<line x1='24' y1='" + y + "' x2='288' y2='" + y + "' stroke='currentColor' stroke-width='1.8'/>";
        var lName = (j === 0 && onTop) ? "m" : (p === 2 && onTop ? "l" : ("l" + (onTop ? j : j + 1)));
        if (!exactDraw && j === drawP - 1) lName = "l" + (onTop ? (p - 1) : p);
        fig += "<text x='294' y='" + (y + 5) + "' font-size='14' fill='currentColor'>" + lName + "</text>";
      }

      // 점 A 지나는 직선들
      for (i = 0; i < drawRays; i++) {
        var sl = slopes[i];
        var yTop = 14, yBot = 178;
        var xTop = r1(ax + sl * (yTop - ay));
        var xBot = r1(ax + sl * (yBot - ay));
        fig += "<line x1='" + xTop + "' y1='" + yTop + "' x2='" + xBot + "' y2='" + yBot + "' stroke='currentColor' stroke-width='1.8'/>";
        figSol += "<line x1='" + xTop + "' y1='" + yTop + "' x2='" + xBot + "' y2='" + yBot + "' stroke='currentColor' stroke-width='1.5'/>";
      }

      // 교점 표시
      fig += "<circle cx='" + ax + "' cy='" + ay + "' r='4.2' fill='#1f6feb'/>";
      fig += "<text x='" + (ax + 14) + "' y='" + (ay - 8) + "' font-size='14' fill='#1f6feb'>A</text>";
      figSol += "<circle cx='" + ax + "' cy='" + ay + "' r='16' fill='#1f6feb' fill-opacity='0.14' stroke='#1f6feb' stroke-width='2' stroke-dasharray='4,3'/>";

      for (j = 0; j < drawP; j++) {
        if (onTop && j === 0) continue;
        for (i = 0; i < drawRays; i++) {
          var ix = r1(ax + slopes[i] * (ys[j] - ay));
          fig += "<circle cx='" + ix + "' cy='" + ys[j] + "' r='3.5' fill='currentColor'/>";
          figSol += "<circle cx='" + ix + "' cy='" + ys[j] + "' r='9' fill='#d73a49' fill-opacity='0.14' stroke='#d73a49' stroke-width='1.6'/>";
        }
      }

      var badgeA = qType === 2 ? "점 A: ?개 직선" : ("점 A: " + a + "개 직선");
      var badgeP = "평행선 " + p + "개";
      fig += "<text x='160' y='198' font-size='14' text-anchor='middle' fill='#1f6feb'>" + badgeA + " · " + badgeP + "</text></svg>";

      figSol += "<text x='240' y='28' font-size='14' text-anchor='middle' fill='#1f6feb'>A: " + a + "×" + (a - 1) + " = " + atA + "쌍</text>";
      figSol += "<text x='160' y='200' font-size='14' text-anchor='middle' fill='#d73a49'>나머지 " + otherPts + "개 교점: 각 2쌍 → " + atOther + "쌍</text></svg>";

      var setupText;
      if (onTop) {
        setupText = (qType === 2)
          ? ("그림과 같이 서로 평행한 " + p + "개의 직선이 있고, 그중 맨 위 직선 m 위의 점 A에서 직선 m을 포함한 여러 개의 직선이 만난다. 점 A를 지나는 직선 중 m을 제외한 직선들은 나머지 " + (p - 1) + "개의 평행선과 각각 한 점씩 만나며, 점 A를 제외한 모든 교점에서는 2개의 직선만 만난다.")
          : ("그림과 같이 서로 평행한 " + p + "개의 직선을 포함한 모두 " + totalLines + "개의 직선이 만나고 있다. 맨 위 직선 m 위의 점 A에서는 직선 m을 포함한 " + a + "개의 직선이 만나고, 나머지 " + (p - 1) + "개의 평행선 위의 모든 교점에서는 각각 2개의 직선만 만난다.");
      } else {
        setupText = (qType === 2)
          ? ("그림과 같이 서로 평행한 " + p + "개의 직선 밖의 한 점 A에서 여러 개의 직선이 만나고, 이 직선들은 " + p + "개의 평행선과 모두 만나며 점 A를 제외한 모든 교점에서는 2개의 직선만 만난다.")
          : ("그림과 같이 서로 평행한 " + p + "개의 직선 밖의 한 점 A에서 " + a + "개의 직선이 만나고, 이 " + a + "개의 직선은 " + p + "개의 평행선과 모두 만나며 점 A를 제외한 모든 교점에서는 각각 2개의 직선만 만난다.");
      }

      var ans, fmt, rawD, qEnd, steps;
      if (qType === 0) {
        ans = totalPairs;
        fmt = function (v) { return v + "쌍"; };
        rawD = [
          atA + otherPts, totalPairs - 2, totalPairs + 2, totalPairs - a, totalPairs + a,
          Math.floor(atA / 2) + atOther, totalLines * (totalLines - 1), totalPairs + 4
        ];
        qEnd = " 이 도형 전체에서 찾을 수 있는 평각이 아닌 맞꼭지각은 모두 몇 쌍인가?";
      } else if (qType === 1) {
        ans = Math.abs(atA - atOther);
        fmt = function (v) { return v + "쌍"; };
        rawD = [ans + 2, ans - 2, ans + 4, ans - 4, ans + a, Math.abs(Math.floor(atA / 2) - atOther), totalPairs];
        qEnd = " 점 A에서 생기는 평각이 아닌 맞꼭지각의 쌍의 수와, 점 A를 제외한 나머지 모든 교점에서 생기는 평각이 아닌 맞꼭지각의 쌍의 수의 차는?";
      } else {
        ans = a;
        fmt = function (v) { return v + "개"; };
        rawD = [a - 2, a - 1, a + 1, a + 2, a + 3, a - 3];
        qEnd = " 이 도형 전체에서 찾을 수 있는 평각이 아닌 맞꼭지각이 모두 " + totalPairs + "쌍일 때, 점 A에서 만나는 직선은 모두 몇 개인가?";
      }

      var m = R.mc(ans, validInts(rawD, 1, 1000), fmt);

      if (qType === 0) {
        steps = [
          "한 점에서 n개의 직선이 만날 때 생기는 평각이 아닌 맞꼭지각은 n(n − 1)쌍이다.",
          "점 A에서는 " + a + "개의 직선이 만나므로 맞꼭지각은 " + a + " × " + (a - 1) + " = " + atA + "쌍이 생긴다.",
          onTop
            ? ("직선 m을 제외한 " + (a - 1) + "개의 직선이 나머지 " + (p - 1) + "개의 평행선과 만나므로 나머지 교점은 " + (p - 1) + " × " + (a - 1) + " = " + otherPts + "개이고, 각 교점에서 2쌍씩 총 2 × " + otherPts + " = " + atOther + "쌍이 생긴다.")
            : ("점 A를 지나는 " + a + "개의 직선이 " + p + "개의 평행선과 만나므로 나머지 교점은 " + p + " × " + a + " = " + otherPts + "개이고, 각 교점에서 2쌍씩 총 2 × " + otherPts + " = " + atOther + "쌍이 생긴다."),
          "따라서 전체 평각이 아닌 맞꼭지각은 모두 " + atA + " + " + atOther + " = " + totalPairs + "쌍이다. (정답 " + m.mark + ")"
        ];
      } else if (qType === 1) {
        var big = Math.max(atA, atOther), sml = Math.min(atA, atOther);
        steps = [
          "한 점에서 n개의 직선이 만날 때 평각이 아닌 맞꼭지각은 n(n − 1)쌍이다.",
          "점 A에서는 " + a + "개의 직선이 만나므로 " + a + " × " + (a - 1) + " = " + atA + "쌍이 생긴다.",
          "나머지 교점은 모두 " + otherPts + "개이고 각 교점에서 2쌍씩 생기므로 2 × " + otherPts + " = " + atOther + "쌍이 생긴다.",
          "따라서 구하는 차는 " + big + " − " + sml + " = " + ans + "쌍이다. (정답 " + m.mark + ")"
        ];
      } else {
        var f1 = onTop ? (a - 1) : a;
        var f2 = onTop ? (a + 2 * p - 2) : (a + 2 * p - 1);
        steps = [
          "점 A에서 만나는 직선의 개수를 a라 하면 점 A에서 생기는 평각이 아닌 맞꼭지각은 a(a − 1)쌍이다.",
          onTop
            ? ("점 A를 지나는 직선 중 m을 제외한 (a − 1)개의 직선이 나머지 " + (p - 1) + "개의 평행선과 만나므로 나머지 교점에서 2 × " + (p - 1) + "(a − 1) = " + (2 * (p - 1)) + "(a − 1)쌍이 생긴다.")
            : ("점 A를 지나는 a개의 직선이 " + p + "개의 평행선과 만나므로 나머지 교점에서 2 × " + p + "a = " + (2 * p) + "a쌍이 생긴다."),
          onTop
            ? ("전체 쌍의 수는 a(a − 1) + " + (2 * (p - 1)) + "(a − 1) = (a − 1)(a + " + (2 * p - 2) + ") = " + totalPairs + "이다.")
            : ("전체 쌍의 수는 a(a − 1) + " + (2 * p) + "a = a(a + " + (2 * p - 1) + ") = " + totalPairs + "이다."),
          totalPairs + " = " + f1 + " × " + f2 + "이므로 조건을 만족하는 자연수는 a = " + a + "이다. 따라서 점 A에서 만나는 직선은 " + a + "개이다. (정답 " + m.mark + ")"
        ];
      }

      return {
        q: setupText + qEnd,
        figure: fig,
        choices: m.choices,
        answer: m.answer,
        steps: steps,
        figureSol: figSol
      };
    }
  });

  // ==================== 7. u1-t3-L1 ====================
  // 각기둥(3~8각, 99모서리×2관계 + 45면관계)×라벨방향 2종 + 각뿔(3~6각, 36모서리) → 약 570개
  BANK.generators.push({
    id: "u1-t3-L1",
    unit: 1,
    topic: "점·직선·평면의 위치 관계",
    level: 1,
    gen: function (R) {
      // 유형 가중치: 0=각기둥 모서리(65%), 1=각기둥 면(23%), 2=각뿔 모서리(12%)
      var rPick = R.int(1, 100);
      var qText, fig, ans, steps, rawD;

      if (rPick <= 65) {
        // 정n각기둥 (n=3..8) 모서리 기준 꼬인 위치 / 평행
        var n = R.int(3, 8);
        var flip = R.int(0, 1) === 1;
        var topNames = [], botNames = [];
        for (var i = 0; i < n; i++) {
          topNames.push(LETTERS[flip ? (n + i) : i]);
          botNames.push(LETTERS[flip ? i : (n + i)]);
        }
        var solidName = (n === 4 ? "직육면체 " : ("정" + KR_NUM[n] + "각기둥 ")) + topNames.join("") + "−" + botNames.join("");
        var eType = R.pick(["top", "bot", "lat"]);
        var idx = R.int(0, n - 1);
        var edgeName;
        if (eType === "top") edgeName = topNames[idx] + topNames[(idx + 1) % n];
        else if (eType === "bot") edgeName = botNames[idx] + botNames[(idx + 1) % n];
        else edgeName = topNames[idx] + botNames[idx];

        var rel = R.int(0, 1); // 0: 꼬인 위치, 1: 평행한 모서리
        var parCnt, interCnt, skewCnt;
        if (eType === "lat") {
          parCnt = n - 1;
          interCnt = 4;
          skewCnt = 2 * n - 4;
        } else {
          if (n % 2 === 0) {
            parCnt = 3;
            interCnt = n;
            skewCnt = 2 * n - 4;
          } else {
            parCnt = 1;
            interCnt = n + 1;
            skewCnt = 2 * n - 3;
          }
        }

        fig = drawLabeledPrism(n, topNames, botNames, { type: eType, idx: idx }, null);
        if (rel === 0) {
          ans = skewCnt;
          qText = "그림과 같은 " + solidName + "에서 모서리 " + edgeName + "와 꼬인 위치에 있는 모서리의 개수는?";
          steps = [
            "공간에서 두 직선이 만나지도 않고 평행하지도 않을 때 꼬인 위치에 있다고 한다. 이 각기둥의 모서리는 모두 " + (3 * n) + "개이다.",
            "모서리 " + edgeName + "와 만나는(연장하여 만나는 것 포함) 모서리는 " + interCnt + "개, 평행한 모서리는 " + parCnt +
            "개이므로 자기 자신을 제외하면 꼬인 위치에 있는 모서리는 " + (3 * n) + " − 1 − " + interCnt + " − " + parCnt + " = " + ans + "개이다."
          ];
          rawD = [ans - 2, ans - 1, ans + 1, ans + 2, ans + 3, parCnt, n];
        } else {
          ans = parCnt;
          qText = "그림과 같은 " + solidName + "에서 모서리 " + edgeName + "와 평행한 모서리의 개수는?";
          steps = [
            eType === "lat"
              ? ("옆모서리 " + edgeName + "는 다른 모든 옆모서리와 평행하고, 밑면의 모서리와는 만나거나 꼬인 위치에 있다.")
              : (n % 2 === 0
                ? ("정" + KR_NUM[n] + "각형에서 마주 보는 변은 서로 평행하므로, 같은 밑면에 평행한 모서리 1개와 맞은편 밑면에 평행한 모서리 2개가 있다.")
                : ("정" + KR_NUM[n] + "각형에는 서로 평행한 변이 없으므로, 모서리 " + edgeName + "와 평행한 모서리는 맞은편 밑면의 대응 모서리뿐이다.")),
            "따라서 모서리 " + edgeName + "와 평행한 모서리는 모두 " + ans + "개이다."
          ];
          rawD = [ans + 1, ans + 2, ans + 3, ans - 1, n, n - 2, skewCnt];
        }
      } else if (rPick <= 88) {
        // 정n각기둥 면 기준
        var n2 = R.int(3, 8);
        var flip2 = R.int(0, 1) === 1;
        var tN = [], bN = [];
        for (var j = 0; j < n2; j++) {
          tN.push(LETTERS[flip2 ? (n2 + j) : j]);
          bN.push(LETTERS[flip2 ? j : (n2 + j)]);
        }
        var sName2 = (n2 === 4 ? "직육면체 " : ("정" + KR_NUM[n2] + "각기둥 ")) + tN.join("") + "−" + bN.join("");
        var isBase = R.int(0, 1) === 0;
        if (isBase) {
          var isTop = R.int(0, 1) === 0;
          var faceName = isTop ? tN.join("") : bN.join("");
          var fRel = R.int(0, 2); // 0: 평행한 모서리, 1: 수직인 모서리, 2: 수직인 면
          ans = n2;
          fig = drawLabeledPrism(n2, tN, bN, null, { type: isTop ? "top" : "bot" });
          if (fRel === 0) {
            qText = "그림과 같은 " + sName2 + "에서 면 " + faceName + "와 평행한 모서리의 개수는?";
            steps = [
              "밑면 " + faceName + "와 평행한 모서리는 마주 보는 다른 밑면의 모든 모서리이다.",
              "밑면이 " + KR_NUM[n2] + "각형이므로 평행한 모서리는 모두 " + ans + "개이다."
            ];
          } else if (fRel === 1) {
            qText = "그림과 같은 " + sName2 + "에서 면 " + faceName + "와 수직인 모서리의 개수는?";
            steps = [
              "각기둥에서 밑면 " + faceName + "와 수직인 모서리는 모든 옆모서리이다.",
              "옆모서리는 모두 " + ans + "개이므로 수직인 모서리의 개수는 " + ans + "개이다."
            ];
          } else {
            qText = "그림과 같은 " + sName2 + "에서 면 " + faceName + "와 수직인 면의 개수는?";
            steps = [
              "각기둥에서 밑면 " + faceName + "와 수직인 면은 모든 옆면이다.",
              "옆면은 모두 " + ans + "개이므로 수직인 면의 개수는 " + ans + "개이다."
            ];
          }
          rawD = [n2 - 2, n2 - 1, n2 + 1, n2 + 2, 2 * n2, n2 + 3];
        } else {
          var kIdx = R.int(0, n2 - 1), kNext = (kIdx + 1) % n2;
          var latFace = tN[kIdx] + tN[kNext] + bN[kNext] + bN[kIdx];
          ans = (n2 % 2 === 0) ? n2 : (n2 - 2);
          fig = drawLabeledPrism(n2, tN, bN, null, { type: "lat", idx: kIdx });
          qText = "그림과 같은 " + sName2 + "에서 옆면 " + latFace + "와 평행한 모서리의 개수는?";
          steps = [
            "옆면 " + latFace + "에 포함되지 않는 옆모서리는 모두 " + (n2 - 2) + "개이며, 이들은 모두 면 " + latFace + "와 평행하다.",
            (n2 % 2 === 0
              ? ("밑면이 정" + KR_NUM[n2] + "각형이므로 마주 보는 위·아래 밑면의 모서리 2개도 평행하다. 따라서 평행한 모서리는 " + (n2 - 2) + " + 2 = " + ans + "개이다.")
              : ("밑면이 정" + KR_NUM[n2] + "각형이므로 밑면에는 평행한 모서리가 없다. 따라서 평행한 모서리는 " + ans + "개이다."))
          ];
          rawD = [ans - 1, ans + 1, ans + 2, ans + 3, n2, n2 - 1, n2 + 2];
        }
      } else {
        // 정n각뿔 (n=3..6) 모서리 기준 꼬인 위치
        var np = R.int(3, 6);
        var apexName = "O";
        var baseNames = [];
        for (var u = 0; u < np; u++) baseNames.push(LETTERS[u]);
        var pName = "정" + KR_NUM[np] + "각뿔 O−" + baseNames.join("");
        var peType = R.pick(["base", "lat"]);
        var pidx = R.int(0, np - 1);
        var pEdge = peType === "base" ? (baseNames[pidx] + baseNames[(pidx + 1) % np]) : (apexName + baseNames[pidx]);
        ans = np - 2;
        fig = drawLabeledPyramid(np, apexName, baseNames, { type: peType, idx: pidx });
        qText = "그림과 같은 " + pName + "에서 모서리 " + pEdge + "와 꼬인 위치에 있는 모서리의 개수는?";
        steps = [
          peType === "base"
            ? (pName + "의 밑면 모서리 " + pEdge + "는 밑면의 다른 모서리와 만나거나(짝수 각뿔은 1개 평행) 끝점에서 두 옆모서리와 만난다.")
            : (pName + "의 옆모서리 " + pEdge + "는 꼭짓점 O에서 다른 모든 옆모서리와 만나고, 밑면에서 이웃한 두 모서리와 만난다."),
          "따라서 만나지도 않고 평행하지도 않은 꼬인 위치의 모서리는 모두 " + ans + "개이다."
        ];
        rawD = [ans + 1, ans + 2, ans + 3, ans + 4, ans - 1, np, np + 1, 2 * np - 2];
      }

      var m = R.mc(ans, validInts(rawD, 1, 30), function (v) { return v + "개"; });
      steps[steps.length - 1] += " (정답 " + m.mark + ")";

      return {
        q: qText,
        figure: fig,
        choices: m.choices,
        answer: m.answer,
        steps: steps,
        figureSol: null
      };
    }
  });

  // ==================== 8. u1-t3-L2 ====================
  // 정3~8각기둥 6종 × 강조 모서리 99종 × b조건 4종 × 식 6종 → 약 2300개
  BANK.generators.push({
    id: "u1-t3-L2",
    unit: 1,
    topic: "점·직선·평면의 위치 관계",
    level: 2,
    gen: function (R) {
      var n = R.int(3, 8);
      var topNames = [], botNames = [];
      for (var i = 0; i < n; i++) {
        topNames.push(LETTERS[i]);
        botNames.push(LETTERS[n + i]);
      }
      var topFace = topNames.join("");
      var solidName = (n === 4 ? "직육면체 " : ("정" + KR_NUM[n] + "각기둥 ")) + topFace + "−" + botNames.join("");

      var eType = R.pick(["top", "bot", "lat"]);
      var idx = R.int(0, n - 1);
      var edgeName;
      if (eType === "top") edgeName = topNames[idx] + topNames[(idx + 1) % n];
      else if (eType === "bot") edgeName = botNames[idx] + botNames[(idx + 1) % n];
      else edgeName = topNames[idx] + botNames[idx];

      // a: 모서리 edgeName과 꼬인 위치에 있는 모서리의 개수
      var aVal, parCnt, interCnt;
      if (eType === "lat") {
        parCnt = n - 1; interCnt = 4; aVal = 2 * n - 4;
      } else if (n % 2 === 0) {
        parCnt = 3; interCnt = n; aVal = 2 * n - 4;
      } else {
        parCnt = 1; interCnt = n + 1; aVal = 2 * n - 3;
      }

      // b 조건 4종
      var bOpts = [
        { desc: "면 " + topFace + "와 수직인 모서리의 개수", val: n, why: "면 " + topFace + "와 수직인 모서리는 모든 옆모서리이므로 b = " + n + "이다." },
        { desc: "면 " + topFace + "와 평행한 모서리의 개수", val: n, why: "면 " + topFace + "와 평행한 모서리는 아랫면의 모서리 " + n + "개이므로 b = " + n + "이다." },
        { desc: "면 " + topFace + "와 수직인 면의 개수", val: n, why: "면 " + topFace + "와 수직인 면은 옆면 " + n + "개이므로 b = " + n + "이다." },
        { desc: "모서리 " + edgeName + "와 평행한 모서리의 개수", val: parCnt, why: "모서리 " + edgeName + "와 평행한 모서리는 b = " + parCnt + "개이다." }
      ];
      var bObj = R.pick(bOpts);
      var bVal = bObj.val;

      // 식 후보 중 양수인 것 선택
      var formulas = [
        [1, 1], [2, 1], [1, 2], [1, -1], [-1, 1], [2, -1], [-1, 2], [3, -1]
      ].filter(function (c) { return c[0] * aVal + c[1] * bVal > 0; });
      var cf = R.pick(formulas);
      var ans = cf[0] * aVal + cf[1] * bVal;
      var exprStr = cf[0] < 0 ? fmtExpr(["b", "a"], [cf[1], cf[0]]) : fmtExpr(["a", "b"], [cf[0], cf[1]]);
      var evalStr = cf[0] < 0 ? fmtEval([bVal, aVal], [cf[1], cf[0]]) : fmtEval([aVal, bVal], [cf[0], cf[1]]);

      var fig = drawLabeledPrism(n, topNames, botNames, { type: eType, idx: idx }, { type: "top" });
      var rawD = [ans - 2, ans - 1, ans + 1, ans + 2, ans + 3, ans - 3, aVal + bVal, Math.abs(aVal - bVal)];
      var m = R.mc(ans, validInts(rawD, 1, 100));

      var s1 = eType === "lat"
        ? ("전체 " + (3 * n) + "개의 모서리 중 옆모서리 " + edgeName + " 자신(1개), 평행한 다른 옆모서리(" + parCnt + "개), 양 끝점에서 만나는 밑면 모서리(4개)를 제외한다.")
        : (n % 2 === 0
          ? ("정" + KR_NUM[n] + "각형에는 마주 보는 변 1쌍이 평행하므로 같은 밑면의 모서리 중 평행한 것 1개와 만나는 것 " + (n - 2) + "개가 있다. 또 양 끝의 옆모서리 2개가 만나고 맞은편 밑면에 평행한 모서리가 2개 있다.")
          : ("정" + KR_NUM[n] + "각형에는 서로 평행한 변이 없으므로 같은 밑면의 다른 " + (n - 1) + "개 모서리는 연장하면 모두 만나고, 양 끝의 옆모서리 2개도 만난다. 맞은편 밑면에 평행한 모서리는 1개이다."));
      var s2 = "따라서 모서리 " + edgeName + "와 꼬인 위치에 있는 모서리는 a = " + (3 * n) + " − 1 − " + interCnt + " − " + parCnt + " = " + aVal + "이다.";
      var s3 = bObj.why + " 따라서 " + exprStr + " = " + evalStr + " = " + ans + "이다. (정답 " + m.mark + ")";

      return {
        q: "그림과 같은 " + solidName + "에서 모서리 " + edgeName + "와 꼬인 위치에 있는 모서리의 개수를 a, " +
           bObj.desc + "를 b라 할 때, " + exprStr + "의 값은?",
        figure: fig,
        choices: m.choices,
        answer: m.answer,
        steps: [s1, s2, s3],
        figureSol: null
      };
    }
  });

  // ==================== 9. u1-t3-L3 ====================
  // 1-4-1 정육면체 전개도 16배치(t 0~3 × b 0~3) × 모서리 19개 × 관계 3종 → 약 912개
  BANK.generators.push({
    id: "u1-t3-L3",
    unit: 1,
    topic: "점·직선·평면의 위치 관계",
    level: 3,
    gen: function (R) {
      var t = R.int(0, 3);
      var b = R.int(0, 3);
      var squares = [[0, 1], [1, 1], [2, 1], [3, 1], [t, 0], [b, 2]];

      // 둘레 14개 꼭짓점 시계방향 추적 (A~N)
      var perim = [];
      var c;
      for (c = 0; c <= t; c++) perim.push([c, 1]);
      perim.push([t, 0], [t + 1, 0]);
      for (c = t + 1; c <= 4; c++) perim.push([c, 1]);
      for (c = 4; c >= b + 1; c--) perim.push([c, 2]);
      perim.push([b + 1, 3], [b, 3]);
      for (c = b; c >= 0; c--) perim.push([c, 2]);

      var gridToLetter = {};
      for (var i = 0; i < 14; i++) {
        gridToLetter[perim[i][0] + "," + perim[i][1]] = LETTERS[i];
      }

      // 실제 3D 정육면체 접기 (앵커: (1,1) = 앞면)
      function add3(a, b3) { return [a[0] + b3[0], a[1] + b3[1], a[2] + b3[2]]; }
      function sub3(a, b3) { return [a[0] - b3[0], a[1] - b3[1], a[2] - b3[2]]; }
      function neg3(a) { return [-a[0], -a[1], -a[2]]; }

      var sqMap = {};
      squares.forEach(function (s) { sqMap[s[0] + "," + s[1]] = s; });
      var placed = {};
      var queue = [{ c: 1, r: 1, P: [0, 1, 1], u: [1, 0, 0], v: [0, -1, 0], n: [0, 0, 1] }];
      placed["1,1"] = queue[0];
      var corner3D = {};

      while (queue.length > 0) {
        var cur = queue.shift();
        var TL = cur.P;
        var TR = add3(cur.P, cur.u);
        var BR = add3(TR, cur.v);
        var BL = add3(cur.P, cur.v);
        corner3D[cur.c + "," + cur.r] = TL;
        corner3D[(cur.c + 1) + "," + cur.r] = TR;
        corner3D[(cur.c + 1) + "," + (cur.r + 1)] = BR;
        corner3D[cur.c + "," + (cur.r + 1)] = BL;

        var nbrs = [
          { dc: 1, dr: 0, P: add3(cur.P, cur.u), u: neg3(cur.n), v: cur.v, n: cur.u },
          { dc: -1, dr: 0, P: sub3(cur.P, cur.n), u: cur.n, v: cur.v, n: neg3(cur.u) },
          { dc: 0, dr: -1, P: sub3(cur.P, cur.n), u: cur.u, v: cur.n, n: neg3(cur.v) },
          { dc: 0, dr: 1, P: add3(cur.P, cur.v), u: cur.u, v: neg3(cur.n), n: cur.v }
        ];
        for (var d = 0; d < 4; d++) {
          var nc = cur.c + nbrs[d].dc, nr = cur.r + nbrs[d].dr;
          var key = nc + "," + nr;
          if (sqMap[key] && !placed[key]) {
            var next = { c: nc, r: nr, P: nbrs[d].P, u: nbrs[d].u, v: nbrs[d].v, n: nbrs[d].n };
            placed[key] = next;
            queue.push(next);
          }
        }
      }

      // 19개 전개도 모서리 수집 (14 둘레 + 5 접는선)
      var rawEdges = [];
      for (i = 0; i < 14; i++) {
        rawEdges.push([perim[i], perim[(i + 1) % 14]]);
      }
      rawEdges.push([[1, 1], [1, 2]], [[2, 1], [2, 2]], [[3, 1], [3, 2]], [[t, 1], [t + 1, 1]], [[b, 2], [b + 1, 2]]);

      function pKey3(p) { return p[0] + "," + p[1] + "," + p[2]; }
      function edgeKey3(p1, p2) {
        var k1 = pKey3(p1), k2 = pKey3(p2);
        return k1 < k2 ? (k1 + "|" + k2) : (k2 + "|" + k1);
      }
      function edgeDir3(p1, p2) {
        if (p1[0] !== p2[0]) return 0;
        if (p1[1] !== p2[1]) return 1;
        return 2;
      }

      var edges = rawEdges.map(function (e) {
        var g1 = e[0][0] + "," + e[0][1], g2 = e[1][0] + "," + e[1][1];
        var l1 = gridToLetter[g1], l2 = gridToLetter[g2];
        var name = l1 < l2 ? (l1 + l2) : (l2 + l1);
        var p1 = corner3D[g1], p2 = corner3D[g2];
        return {
          g1: e[0], g2: e[1], name: name,
          p1: p1, p2: p2,
          pk1: pKey3(p1), pk2: pKey3(p2),
          ek: edgeKey3(p1, p2),
          dir: edgeDir3(p1, p2)
        };
      });

      function classify(eA, eB) {
        if (eA.ek === eB.ek) return "same";
        if (eA.dir === eB.dir) return "parallel";
        if (eA.pk1 === eB.pk1 || eA.pk1 === eB.pk2 || eA.pk2 === eB.pk1 || eA.pk2 === eB.pk2) return "intersect";
        return "skew";
      }

      var tgt = R.pick(edges);
      var relMode = R.int(0, 2); // 0: 꼬인 위치, 1: 평행, 2: 한 점에서 만나는
      var relKey = relMode === 0 ? "skew" : (relMode === 1 ? "parallel" : "intersect");
      var relText = relMode === 0 ? "꼬인 위치에 있는" : (relMode === 1 ? "평행한" : "한 점에서 만나는");

      var goodEdges = [], badEdges = [];
      for (i = 0; i < edges.length; i++) {
        var rel = classify(tgt, edges[i]);
        if (rel === "same") continue;
        if (rel === relKey) goodEdges.push(edges[i]);
        else badEdges.push(edges[i]);
      }

      // 서로 다른 3D 모서리 2개를 정답 쌍으로 선택
      var shGood = R.shuffle(goodEdges);
      var ansE1 = shGood[0], ansE2 = null;
      for (i = 1; i < shGood.length; i++) {
        if (shGood[i].ek !== ansE1.ek) { ansE2 = shGood[i]; break; }
      }
      var rightStr = "모서리 " + ansE1.name + ", 모서리 " + ansE2.name;

      // 오답 쌍 생성 (최소 1개는 relKey가 아닌 모서리, 서로 다른 3D 모서리)
      var shBad = R.shuffle(badEdges);
      var shAll = R.shuffle(goodEdges.concat(badEdges));
      var dPairs = [], seenPair = {};
      seenPair[ansE1.name + "|" + ansE2.name] = true;
      seenPair[ansE2.name + "|" + ansE1.name] = true;
      for (i = 0; i < shBad.length && dPairs.length < 10; i++) {
        for (var j = 0; j < shAll.length && dPairs.length < 10; j++) {
          var ea = shBad[i], eb = shAll[j];
          if (ea.ek === eb.ek) continue;
          var pk = ea.name < eb.name ? (ea.name + "|" + eb.name) : (eb.name + "|" + ea.name);
          if (!seenPair[pk]) {
            seenPair[pk] = true;
            var str = (R.int(0, 1) === 0) ? ("모서리 " + ea.name + ", 모서리 " + eb.name) : ("모서리 " + eb.name + ", 모서리 " + ea.name);
            dPairs.push(str);
          }
        }
      }
      var m = R.mc(rightStr, dPairs);

      // 전개도 SVG
      var ox = 52, oy = 28, S = 52;
      var fig = "<svg viewBox='0 0 320 215'>";
      for (i = 0; i < squares.length; i++) {
        var sq = squares[i];
        var fill = (sq[0] === 1 && sq[1] === 1) ? " fill='#1f6feb' fill-opacity='0.08'" : " fill='none'";
        fig += "<rect x='" + (ox + sq[0] * S) + "' y='" + (oy + sq[1] * S) + "' width='" + S + "' height='" + S + "'" + fill + " stroke='currentColor' stroke-width='1.8'/>";
      }
      fig += "<line x1='" + (ox + tgt.g1[0] * S) + "' y1='" + (oy + tgt.g1[1] * S) + "' x2='" + (ox + tgt.g2[0] * S) + "' y2='" + (oy + tgt.g2[1] * S) + "' stroke='#1f6feb' stroke-width='3.6'/>";

      // 14개 꼭짓점 라벨: 외곽 법선 방향으로 배치
      for (i = 0; i < 14; i++) {
        var prev = perim[(i + 13) % 14], curP = perim[i], nextP = perim[(i + 1) % 14];
        var d1x = curP[0] - prev[0], d1y = curP[1] - prev[1];
        var d2x = nextP[0] - curP[0], d2y = nextP[1] - curP[1];
        var nx = d1y + d2y, ny = -(d1x + d2x);
        var nLen = Math.sqrt(nx * nx + ny * ny) || 1;
        nx /= nLen; ny /= nLen;
        var lx = r1(ox + curP[0] * S + nx * 13);
        var ly = r1(oy + curP[1] * S + ny * 13 + 5);
        lx = clamp(lx, 12, 308);
        ly = clamp(ly, 16, 206);
        var ch = LETTERS[i];
        var col = (ch === tgt.name[0] || ch === tgt.name[1]) ? "#1f6feb" : "currentColor";
        fig += "<text x='" + lx + "' y='" + ly + "' font-size='14' text-anchor='middle' fill='" + col + "'>" + ch + "</text>";
      }
      fig += "</svg>";

      // 3D 꼭짓점별 겹치는 문자 그룹화
      var groups3D = {};
      for (i = 0; i < 14; i++) {
        var gKey = perim[i][0] + "," + perim[i][1];
        var pk = pKey3(corner3D[gKey]);
        if (!groups3D[pk]) groups3D[pk] = [];
        groups3D[pk].push(LETTERS[i]);
      }
      var mergedTxt = [];
      var cubeKeys = ["0,1,1", "1,1,1", "1,0,1", "0,0,1", "0,1,0", "1,1,0", "1,0,0", "0,0,0"];
      for (i = 0; i < cubeKeys.length; i++) {
        var grp = groups3D[cubeKeys[i]];
        if (grp && grp.length > 1) mergedTxt.push(grp.join(" = "));
      }

      // 풀이용 3D 정육면체 SVG
      var proj = {
        "0,1,1": [82, 76], "1,1,1": [192, 76], "1,0,1": [192, 166], "0,0,1": [82, 166],
        "0,1,0": [128, 38], "1,1,0": [238, 38], "1,0,0": [238, 128], "0,0,0": [128, 128]
      };
      var cubeEdges3D = [
        ["0,1,1", "1,1,1", false], ["1,1,1", "1,0,1", false], ["1,0,1", "0,0,1", false], ["0,0,1", "0,1,1", false],
        ["0,1,0", "1,1,0", false], ["1,1,0", "1,0,0", false], ["1,0,0", "0,0,0", true], ["0,0,0", "0,1,0", true],
        ["0,1,1", "0,1,0", false], ["1,1,1", "1,1,0", false], ["1,0,1", "1,0,0", false], ["0,0,1", "0,0,0", true]
      ];
      var figSol = "<svg viewBox='0 0 320 218'>";
      for (i = 0; i < cubeEdges3D.length; i++) {
        var ce = cubeEdges3D[i];
        var ck = ce[0] < ce[1] ? (ce[0] + "|" + ce[1]) : (ce[1] + "|" + ce[0]);
        var q1 = proj[ce[0]], q2 = proj[ce[1]];
        var stroke = "currentColor", sw = ce[2] ? "1.4" : "1.8", da = ce[2] ? " stroke-dasharray='5,4'" : "";
        if (ck === tgt.ek) { stroke = "#1f6feb"; sw = "3.6"; da = ""; }
        else if (ck === ansE1.ek || ck === ansE2.ek) { stroke = "#d73a49"; sw = "3.0"; da = ce[2] ? " stroke-dasharray='6,3'" : ""; }
        figSol += "<line x1='" + q1[0] + "' y1='" + q1[1] + "' x2='" + q2[0] + "' y2='" + q2[1] + "' stroke='" + stroke + "' stroke-width='" + sw + "'" + da + "/>";
      }
      var labPos = {
        "0,1,1": [64, 78, "end"], "1,1,1": [202, 82, "start"],
        "1,0,1": [202, 180, "start"], "0,0,1": [70, 180, "end"],
        "0,1,0": [122, 26, "middle"], "1,1,0": [248, 38, "start"],
        "1,0,0": [248, 134, "start"], "0,0,0": [132, 122, "start"]
      };
      for (i = 0; i < cubeKeys.length; i++) {
        var k3 = cubeKeys[i], gArr = groups3D[k3];
        var lStr = gArr.length === 1 ? gArr[0] : (gArr[0] + "(" + gArr.slice(1).join(",") + ")");
        var lp = labPos[k3];
        var isTgtV = (k3 === tgt.pk1 || k3 === tgt.pk2);
        var vCol = isTgtV ? "#1f6feb" : "currentColor";
        figSol += "<text x='" + lp[0] + "' y='" + lp[1] + "' font-size='14' text-anchor='" + lp[2] + "' fill='" + vCol + "'>" + lStr + "</text>";
      }
      figSol += "<text x='160' y='208' font-size='14' text-anchor='middle' fill='#d73a49'>" + relText + " 모서리: " + ansE1.name + ", " + ansE2.name + "</text></svg>";

      var frontName = gridToLetter["1,1"] + gridToLetter["2,1"] + gridToLetter["2,2"] + gridToLetter["1,2"];
      var v1Grp = groups3D[tgt.pk1].join("="), v2Grp = groups3D[tgt.pk2].join("=");

      return {
        q: "그림과 같은 전개도를 접어 정육면체를 만들 때, 모서리 " + tgt.name + "와 " + relText + " 모서리만으로 짝지어진 것은?",
        figure: fig,
        choices: m.choices,
        answer: m.answer,
        steps: [
          "색칠된 정사각형 " + frontName + "을 앞면으로 고정하고 전개도를 접으면, 겹치는 꼭짓점은 " + mergedTxt.join(", ") + "이 된다.",
          "모서리 " + tgt.name + "는 정육면체에서 꼭짓점 (" + v1Grp + ")와 (" + v2Grp + ")를 잇는 모서리이다.",
          "각 보기의 모서리를 정육면체 위에 옮겨 비교하면, 모서리 " + ansE1.name + "와 모서리 " + ansE2.name + "는 모두 모서리 " + tgt.name + "와 " + relText + " 위치에 있고 나머지 보기에는 그렇지 않은 모서리가 포함되어 있다.",
          "따라서 옳게 짝지어진 것은 " + rightStr + "이다. (정답 " + m.mark + ")"
        ],
        figureSol: figSol
      };
    }
  });

  // ==================== 10. u1-t4-L1 ====================
  // x(10~35) × 계수쌍(~10종) × 상수항(~10종) × 각 유형 3종(엇각·동위각·동측내각) → 약 7800개
  BANK.generators.push({
    id: "u1-t4-L1",
    unit: 1,
    topic: "평행선의 성질",
    level: 1,
    gen: function (R) {
      var kind = R.int(0, 2); // 0: 엇각(같음), 1: 동위각(같음), 2: 동측내각(합 180°)
      var x, a, b, c, d, ang1, ang2, tries = 0;
      do {
        x = R.int(10, 35);
        if (kind < 2) {
          c = R.int(1, 3);
          a = c + R.int(1, 3);
          ang1 = R.int(50, 130);
          ang2 = ang1;
        } else {
          a = R.int(1, 4);
          c = R.int(1, 4);
          ang1 = R.int(50, 130);
          ang2 = 180 - ang1;
        }
        b = ang1 - a * x;
        d = ang2 - c * x;
        tries++;
      } while ((Math.abs(b) > 50 || Math.abs(d) > 50 || b === 0 || d === 0 || Math.abs(ang1 - 90) < 8) && tries < 100);
      if (Math.abs(b) > 50 || Math.abs(d) > 50 || b === 0 || d === 0) {
        kind = 0; x = 20; a = 3; b = 10; c = 1; d = 50; ang1 = 70; ang2 = 70;
      }

      var rad = ang1 * DEG;
      var dx = -Math.cos(rad), dy = Math.sin(rad); // 아래쪽 횡단선 방향
      var yL = 56, yM = 144, midY = 100;
      var xL = r1(160 - (midY - yL) * dx / dy);
      var xM = r1(160 + (yM - midY) * dx / dy);
      var xTop = r1(160 - (midY - 14) * dx / dy);
      var xBot = r1(160 + (186 - midY) * dx / dy);

      var rArc = 28;
      // l 위 왼쪽 아래 각 (항상 ang1): (-1,0) → (dx,dy), sweep=0 (반시계: 9시→7시/5시)
      var a1x1 = r1(xL - rArc), a1y1 = yL;
      var a1x2 = r1(xL + rArc * dx), a1y2 = r1(yL + rArc * dy);

      var e1Str = fmtLin(a, b, true);
      var e2Str = fmtLin(c, d, true);

      var arc2, l2x, l2y, l2Anc;
      if (kind === 0) {
        // 엇각: m 위 오른쪽 위 각: (+1,0) → (-dx,-dy), sweep=0
        var p1x = r1(xM + rArc), p1y = yM;
        var p2x = r1(xM - rArc * dx), p2y = r1(yM - rArc * dy);
        arc2 = "<path d='M" + p1x + "," + p1y + " A" + rArc + "," + rArc + " 0 0,0 " + p2x + "," + p2y + "' fill='#1f6feb' fill-opacity='0.14' stroke='#1f6feb' stroke-width='1.8'/>";
        l2x = r1(clamp(xM + 42, 160, 232)); l2y = 132; l2Anc = "start";
      } else if (kind === 1) {
        // 동위각: m 아래 왼쪽 아래 각: (-1,0) → (dx,dy), sweep=0
        var q1x = r1(xM - rArc), q1y = yM;
        var q2x = r1(xM + rArc * dx), q2y = r1(yM + rArc * dy);
        arc2 = "<path d='M" + q1x + "," + q1y + " A" + rArc + "," + rArc + " 0 0,0 " + q2x + "," + q2y + "' fill='#1f6feb' fill-opacity='0.14' stroke='#1f6feb' stroke-width='1.8'/>";
        l2x = r1(clamp(xM - 42, 82, 165)); l2y = 176; l2Anc = "end";
      } else {
        // 동측내각: m 위 왼쪽 위 각: (-1,0) → (-dx,-dy), sweep=1
        var s1x = r1(xM - rArc), s1y = yM;
        var s2x = r1(xM - rArc * dx), s2y = r1(yM - rArc * dy);
        arc2 = "<path d='M" + s1x + "," + s1y + " A" + rArc + "," + rArc + " 0 0,1 " + s2x + "," + s2y + "' fill='#1f6feb' fill-opacity='0.14' stroke='#1f6feb' stroke-width='1.8'/>";
        l2x = r1(clamp(xM - 42, 82, 165)); l2y = 132; l2Anc = "end";
      }

      var l1x = r1(clamp(xL - 38, 86, 170));
      var fig = "<svg viewBox='0 0 320 200'>" +
        "<line x1='24' y1='56' x2='286' y2='56' stroke='currentColor' stroke-width='2'/>" +
        "<line x1='24' y1='144' x2='286' y2='144' stroke='currentColor' stroke-width='2'/>" +
        "<polyline points='250,51 258,56 250,61' fill='none' stroke='#1f6feb' stroke-width='1.8'/>" +
        "<polyline points='250,139 258,144 250,149' fill='none' stroke='#1f6feb' stroke-width='1.8'/>" +
        "<line x1='" + xTop + "' y1='14' x2='" + xBot + "' y2='186' stroke='currentColor' stroke-width='2'/>" +
        "<path d='M" + a1x1 + "," + a1y1 + " A" + rArc + "," + rArc + " 0 0,0 " + a1x2 + "," + a1y2 + "' fill='#1f6feb' fill-opacity='0.14' stroke='#1f6feb' stroke-width='1.8'/>" +
        arc2 +
        "<text x='294' y='61' font-size='14' fill='currentColor'>l</text>" +
        "<text x='294' y='149' font-size='14' fill='currentColor'>m</text>" +
        "<text x='" + l1x + "' y='84' font-size='14' text-anchor='end' fill='#1f6feb'>" + e1Str + "</text>" +
        "<text x='" + l2x + "' y='" + l2y + "' font-size='14' text-anchor='" + l2Anc + "' fill='#1f6feb'>" + e2Str + "</text>" +
        "</svg>";

      var rawD = [x - 5, x + 5, x - 3, x + 3, x + 10, x - 10, Math.round(Math.abs(d + b) / Math.max(1, a - c)), ang1];
      var m = R.mc(x, validInts(rawD, 1, 170));

      var s1, s2;
      if (kind < 2) {
        var relName = kind === 0 ? "엇각" : "동위각";
        s1 = "두 직선 l, m이 평행하므로 " + relName + "의 크기는 서로 같다. 따라서 " + fmtLin(a, b, false) + " = " + fmtLin(c, d, false) + "이다.";
        s2 = (a - c === 1 ? "x" : ((a - c) + "x")) + " = " + (d - b) + "이므로 x = " + x + "이다. (정답 " + m.mark + ")";
      } else {
        var coefSum = a + c, rhs = 180 - b - d;
        s1 = "두 직선 l, m이 평행하므로 같은 쪽에 있는 두 내각(동측내각)의 합은 180°이다. 따라서 (" + fmtLin(a, b, false) + ") + (" + fmtLin(c, d, false) + ") = 180이다.";
        s2 = coefSum + "x = " + rhs + "이므로 x = " + x + "이다. (정답 " + m.mark + ")";
      }

      return {
        q: "그림에서 두 직선 l, m이 평행할 때, x의 값은?",
        figure: fig,
        choices: m.choices,
        answer: m.answer,
        steps: [s1, s2],
        figureSol: null
      };
    }
  });

  // ==================== 11. u1-t4-L2 ====================
  // 꺾인 각 u(22~55) × v(22~55) × w(22~55) × 미지수 위치 4종 → 약 150,000개
  BANK.generators.push({
    id: "u1-t4-L2",
    unit: 1,
    topic: "평행선의 성질",
    level: 2,
    gen: function (R) {
      var u = R.int(22, 55);
      var v = R.int(22, 55);
      var w = R.int(22, 55);
      var a = u;
      var b = u + v;
      var d = v + w;
      var c = w;

      var unk = R.int(0, 3); // 0: d(아래 꺾임, 원본), 1: b(위 꺾임), 2: c(맨 아래), 3: a(맨 위)
      var ans = unk === 0 ? d : (unk === 1 ? b : (unk === 2 ? c : a));

      // 비례 좌표 계산
      var y0 = 36, y1 = 91, y2 = 146, y3 = 188;
      var dx1 = clamp(55 / Math.tan(u * DEG), 42, 108);
      var dx2 = clamp(55 / Math.tan(v * DEG), 42, 108);
      var dx3 = clamp(42 / Math.tan(w * DEG), 34, 92);
      var rx0 = 0, rx1 = dx1, rx2 = dx1 - dx2, rx3 = dx1 - dx2 + dx3;
      var minX = Math.min(rx0, rx1, rx2, rx3), maxX = Math.max(rx0, rx1, rx2, rx3);
      var shift = 152 - (minX + maxX) / 2;
      var x0 = r1(rx0 + shift), x1 = r1(rx1 + shift), x2 = r1(rx2 + shift), x3 = r1(rx3 + shift);

      // 각 꼭짓점 호 계산용 단위벡터
      function uvec(ax, ay, bx, by) {
        var vx = bx - ax, vy = by - ay, len = Math.sqrt(vx * vx + vy * vy) || 1;
        return [vx / len, vy / len];
      }
      var v01 = uvec(x0, y0, x1, y1);
      var v10 = [-v01[0], -v01[1]];
      var v12 = uvec(x1, y1, x2, y2);
      var v21 = [-v12[0], -v12[1]];
      var v23 = uvec(x2, y2, x3, y3);
      var v32 = [-v23[0], -v23[1]];

      function arcPath(cx, cy, rad, u1, u2, sweep) {
        return "M" + r1(cx + rad * u1[0]) + "," + r1(cy + rad * u1[1]) +
          " A" + rad + "," + rad + " 0 0," + sweep + " " +
          r1(cx + rad * u2[0]) + "," + r1(cy + rad * u2[1]);
      }

      function styleArc(isUnk) {
        return isUnk
          ? " fill='#1f6feb' fill-opacity='0.15' stroke='#1f6feb' stroke-width='2'"
          : " fill='none' stroke='currentColor' stroke-width='1.5'";
      }

      var labA = unk === 3 ? "x" : (a + "°");
      var labB = unk === 1 ? "x" : (b + "°");
      var labD = unk === 0 ? "x" : (d + "°");
      var labC = unk === 2 ? "x" : (c + "°");

      var fig = "<svg viewBox='0 0 320 220'>" +
        "<line x1='24' y1='36' x2='286' y2='36' stroke='currentColor' stroke-width='2'/>" +
        "<line x1='24' y1='188' x2='286' y2='188' stroke='currentColor' stroke-width='2'/>" +
        "<polyline points='254,31 262,36 254,41' fill='none' stroke='#1f6feb' stroke-width='1.8'/>" +
        "<polyline points='254,183 262,188 254,193' fill='none' stroke='#1f6feb' stroke-width='1.8'/>" +
        "<polyline points='" + x0 + "," + y0 + " " + x1 + "," + y1 + " " + x2 + "," + y2 + " " + x3 + "," + y3 + "' fill='none' stroke='currentColor' stroke-width='2.2'/>" +
        "<path d='" + arcPath(x0, y0, 30, [1, 0], v01, 1) + "'" + styleArc(unk === 3) + "/>" +
        "<path d='" + arcPath(x1, y1, 28, v10, v12, 0) + "'" + styleArc(unk === 1) + "/>" +
        "<path d='" + arcPath(x2, y2, 28, v21, v23, 1) + "'" + styleArc(unk === 0) + "/>" +
        "<path d='" + arcPath(x3, y3, 30, [-1, 0], v32, 1) + "'" + styleArc(unk === 2) + "/>" +
        "<text x='294' y='41' font-size='14' fill='currentColor'>l</text>" +
        "<text x='294' y='193' font-size='14' fill='currentColor'>m</text>" +
        "<text x='" + r1(x0 + 44) + "' y='56' font-size='14' fill='" + (unk === 3 ? "#1f6feb" : "currentColor") + "'>" + labA + "</text>" +
        "<text x='" + r1(x1 - 46) + "' y='96' font-size='14' text-anchor='end' fill='" + (unk === 1 ? "#1f6feb" : "currentColor") + "'>" + labB + "</text>" +
        "<text x='" + r1(x2 + 44) + "' y='151' font-size='14' fill='" + (unk === 0 ? "#1f6feb" : "currentColor") + "'>" + labD + "</text>" +
        "<text x='" + r1(x3 - 44) + "' y='182' font-size='14' text-anchor='end' fill='" + (unk === 2 ? "#1f6feb" : "currentColor") + "'>" + labC + "</text>" +
        "</svg>";

      var figSol = "<svg viewBox='0 0 320 220'>" +
        "<line x1='24' y1='36' x2='286' y2='36' stroke='currentColor' stroke-width='2'/>" +
        "<line x1='24' y1='188' x2='286' y2='188' stroke='currentColor' stroke-width='2'/>" +
        "<line x1='34' y1='91' x2='276' y2='91' stroke='#d73a49' stroke-width='1.6' stroke-dasharray='6,4'/>" +
        "<line x1='34' y1='146' x2='276' y2='146' stroke='#d73a49' stroke-width='1.6' stroke-dasharray='6,4'/>" +
        "<polyline points='" + x0 + "," + y0 + " " + x1 + "," + y1 + " " + x2 + "," + y2 + " " + x3 + "," + y3 + "' fill='none' stroke='currentColor' stroke-width='2.2'/>" +
        "<text x='284' y='96' font-size='14' fill='#d73a49'>p</text>" +
        "<text x='284' y='151' font-size='14' fill='#d73a49'>q</text>" +
        "<text x='" + r1(x0 + 42) + "' y='56' font-size='14' fill='currentColor'>" + u + "°</text>" +
        "<text x='" + r1(x1 - 36) + "' y='85' font-size='14' text-anchor='end' fill='#d73a49'>" + u + "°</text>" +
        "<text x='" + r1(x1 - 36) + "' y='108' font-size='14' text-anchor='end' fill='#d73a49'>" + v + "°</text>" +
        "<text x='" + r1(x2 + 36) + "' y='140' font-size='14' fill='#1f6feb'>" + v + "°</text>" +
        "<text x='" + r1(x2 + 36) + "' y='164' font-size='14' fill='#1f6feb'>" + w + "°</text>" +
        "<text x='" + r1(x3 - 42) + "' y='182' font-size='14' text-anchor='end' fill='currentColor'>" + w + "°</text>" +
        "</svg>";

      var rawD = [
        ans + 4, ans - 4, ans + 6, ans - 6, ans + 10, ans - 10,
        a + c, Math.abs(b - c), Math.abs(d - a), b + c, a + d
      ];
      var m = R.mc(ans, validInts(rawD, 10, 165), function (v) { return v + "°"; });

      var steps;
      if (unk === 0) {
        steps = [
          "두 꺾인 점을 지나고 직선 l, m에 평행한 두 보조선 p, q를 긋는다.",
          "위쪽 꺾인 점에서 보조선 p의 위쪽 각은 " + a + "°의 엇각이므로 " + a + "°이고, 아래쪽 각은 " + b + "° − " + a + "° = " + v + "°이다.",
          "아래쪽 꺾인 점에서 보조선 q의 위쪽 각은 " + v + "°의 엇각이므로 " + v + "°이고, 아래쪽 각은 " + c + "°의 엇각이므로 " + c + "°이다. 따라서 ∠x = " + v + "° + " + c + "° = " + ans + "°이다. (정답 " + m.mark + ")"
        ];
      } else if (unk === 1) {
        steps = [
          "두 꺾인 점을 지나고 직선 l, m에 평행한 두 보조선 p, q를 긋는다.",
          "아래쪽 꺾인 점에서 보조선 q의 아래쪽 각은 " + c + "°의 엇각이므로 " + c + "°이고, 위쪽 각은 " + d + "° − " + c + "° = " + v + "°이다.",
          "위쪽 꺾인 점에서 보조선 p의 위쪽 각은 " + a + "°의 엇각이므로 " + a + "°이고, 아래쪽 각은 " + v + "°의 엇각이므로 " + v + "°이다. 따라서 ∠x = " + a + "° + " + v + "° = " + ans + "°이다. (정답 " + m.mark + ")"
        ];
      } else if (unk === 2) {
        steps = [
          "두 꺾인 점을 지나고 직선 l, m에 평행한 두 보조선 p, q를 긋는다.",
          "위쪽 꺾인 점에서 보조선 p의 위쪽 각은 " + a + "°의 엇각이므로 " + a + "°이고, 아래쪽 각은 " + b + "° − " + a + "° = " + v + "°이다.",
          "아래쪽 꺾인 점에서 보조선 q의 위쪽 각은 " + v + "°의 엇각이므로 아래쪽 각은 " + d + "° − " + v + "° = " + w + "°이고, ∠x는 이 각의 엇각이므로 ∠x = " + ans + "°이다. (정답 " + m.mark + ")"
        ];
      } else {
        steps = [
          "두 꺾인 점을 지나고 직선 l, m에 평행한 두 보조선 p, q를 긋는다.",
          "아래쪽 꺾인 점에서 보조선 q의 아래쪽 각은 " + c + "°의 엇각이므로 " + c + "°이고, 위쪽 각은 " + d + "° − " + c + "° = " + v + "°이다.",
          "위쪽 꺾인 점에서 보조선 p의 아래쪽 각은 " + v + "°의 엇각이므로 위쪽 각은 " + b + "° − " + v + "° = " + u + "°이고, ∠x는 이 각의 엇각이므로 ∠x = " + ans + "°이다. (정답 " + m.mark + ")"
        ];
      }

      return {
        q: "그림에서 l ∥ m일 때, ∠x의 크기는?",
        figure: fig,
        choices: m.choices,
        answer: m.answer,
        steps: steps,
        figureSol: figSol
      };
    }
  });

  // ==================== 12. u1-t4-L3 ====================
  // 접은각 a(38~55) × 수치형 6종(약 108개) + 문자식 방정식형(a×x×계수, 약 2200개) → 약 2300개
  BANK.generators.push({
    id: "u1-t4-L3",
    unit: 1,
    topic: "평행선의 성질",
    level: 3,
    gen: function (R) {
      var a = R.int(38, 55);
      var k = 180 - 3 * a;       // ∠BFE' (15~66°)
      var defAng = 180 - a;      // ∠DEF (125~142°)
      var agfAng = 2 * a;        // ∠AGF (76~110°)
      var egfAng = 180 - 2 * a;  // ∠EGF (70~104°)

      // 30% 수치형(정방향·역방향), 70% 방정식형(x 구하기)
      var isAlg = R.int(1, 10) > 3;

      // 방정식형 매개변수 먼저 결정(폴백 시에도 그림과 수치가 100% 일치하도록)
      var algTop = 0, xVal = 15, pC = 1, qC = 8, c1 = 15, c2 = 10;
      if (isAlg) {
        algTop = R.int(0, 1); // 0: ∠DEF = 180-a, 1: ∠AGF = 2a
        var topTarget = algTop === 0 ? defAng : agfAng;
        var tries2 = 0;
        do {
          xVal = R.int(8, 28);
          pC = R.int(1, 3);
          qC = R.int(2, 6);
          c1 = k - pC * xVal;
          c2 = topTarget - qC * xVal;
          tries2++;
        } while ((
          c1 === 0 || c2 === 0 || Math.abs(c1) > 45 || Math.abs(c2) > 45 ||
          (algTop === 0 && 3 * qC === pC)
        ) && tries2 < 100);
        if (c1 === 0 || c2 === 0 || Math.abs(c1) > 45 || Math.abs(c2) > 45 || (algTop === 0 && 3 * qC === pC)) {
          a = 50; k = 30; defAng = 130; agfAng = 100; egfAng = 80;
          algTop = 0; xVal = 15; pC = 1; c1 = 15; qC = 8; c2 = 10;
        }
      }

      // 종이테이프 정확한 기하 좌표 계산
      var yTop = 50, yBot = 140, h = 90;
      var xF = a < 43 ? 156 : 172;
      var aRad = a * DEG, kRad = k * DEG;
      var xE = r1(xF + h * Math.cos(aRad) / Math.sin(aRad));
      var xG = r1(xF + h * Math.cos(2 * aRad) / Math.sin(2 * aRad));
      var lenEp = 88;
      var xEp = r1(xF - lenEp * Math.cos(kRad));
      var yEp = r1(yBot - lenEp * Math.sin(kRad));

      // 호 도우미
      var rK = 34;
      var kArc = "M" + r1(xF - rK) + "," + yBot + " A" + rK + "," + rK + " 0 0,1 " +
        r1(xF - rK * Math.cos(kRad)) + "," + r1(yBot - rK * Math.sin(kRad));

      var rTop = 24;
      // ∠DEF 호: (xE+r, yTop) → FE 방향, sweep=1
      var defArc = "M" + r1(xE + rTop) + "," + yTop + " A" + rTop + "," + rTop + " 0 0,1 " +
        r1(xE - rTop * Math.cos(aRad)) + "," + r1(yTop + rTop * Math.sin(aRad));
      // ∠AGF 호: (xG-r, yTop) → FG 방향 (-cos 2a, +sin 2a), sweep=0
      var agfArc = "M" + r1(xG - rTop) + "," + yTop + " A" + rTop + "," + rTop + " 0 0,0 " +
        r1(xG - rTop * Math.cos(2 * aRad)) + "," + r1(yTop + rTop * Math.sin(2 * aRad));
      // ∠EGF 호: (xG+r, yTop) → FG 방향 (-cos 2a, +sin 2a), sweep=1
      var egfArc = "M" + r1(xG + rTop) + "," + yTop + " A" + rTop + "," + rTop + " 0 0,1 " +
        r1(xG - rTop * Math.cos(2 * aRad)) + "," + r1(yTop + rTop * Math.sin(2 * aRad));

      // 라벨 위치
      var kLabX = r1(clamp(xF - 66 * Math.cos(kRad / 2), 54, xF - 46));
      var kLabY = r1(yBot - 52 * Math.sin(kRad / 2) + 4);
      if (k < 24) kLabY = 132;

      var topArcPath, topLabX, topLabY, topName, topVal;
      var qText, ans, m, steps, botStr, topStr, eqSummary;

      var baseIntro = "그림과 같이 폭이 일정한 직사각형 모양의 종이테이프 ABCD에서 먼저 선분 EF를 접는 선으로 하여 선분 FC가 선분 FG에 겹치도록 접고, 다시 선분 FG를 접는 선으로 하여 선분 FE가 선분 FE'에 겹치도록 접었다. ";

      if (!isAlg) {
        var sub = R.int(0, 5); // 0~2: ∠BFE' 주어짐, 3~5: 윗변 각 주어지고 ∠BFE' 구하기
        var whichTop = sub % 3; // 0: ∠DEF, 1: ∠AGF, 2: ∠EGF
        if (whichTop === 0) { topArcPath = defArc; topLabX = r1(clamp(xE + 22, 180, 276)); topLabY = 82; topName = "∠DEF"; topVal = defAng; }
        else if (whichTop === 1) { topArcPath = agfArc; topLabX = r1(clamp(xG - 32, 46, 200)); topLabY = 78; topName = "∠AGF"; topVal = agfAng; }
        else { topArcPath = egfArc; topLabX = r1(clamp(xG + 30, 120, 248)); topLabY = 78; topName = "∠EGF"; topVal = egfAng; }

        if (sub < 3) {
          botStr = k + "°"; topStr = "x";
          ans = topVal;
          var dArr1 = [a, 180 - a, 2 * a, 180 - 2 * a, ans + 3, ans - 3, ans + 6, ans - 6, 180 - k];
          m = R.mc(ans, validInts(dArr1, 10, 175), function (v) { return v + "°"; });
          qText = baseIntro + "∠BFE' = " + k + "°일 때, " + topName + "의 크기는?";
          var lastStep;
          if (whichTop === 0) {
            lastStep = "AD ∥ BC이므로 엇각의 성질에 의해 ∠AEF = ∠EFC = " + a + "°이다. 따라서 ∠DEF = 180° − " + a + "° = " + ans + "°이다. (정답 " + m.mark + ")";
          } else if (whichTop === 1) {
            lastStep = "AD ∥ BC이므로 엇각의 성질에 의해 ∠AGF = ∠GFC = 2a = 2 × " + a + "° = " + ans + "°이다. (정답 " + m.mark + ")";
          } else {
            lastStep = "AD ∥ BC이므로 엇각의 성질에 의해 ∠AGF = ∠GFC = 2a = " + agfAng + "°이다. 따라서 ∠EGF = 180° − " + agfAng + "° = " + ans + "°이다. (정답 " + m.mark + ")";
          }
          steps = [
            "∠EFC = a라 하자. 선분 EF를 접는 선으로 하여 선분 FC가 선분 FG에 겹치도록 접었으므로 접은 각의 크기가 같아 ∠EFG = ∠EFC = a이다.",
            "다시 선분 FG를 접는 선으로 하여 선분 FE가 선분 FE'에 겹치도록 접었으므로 ∠GFE' = ∠EFG = a이다.",
            "직선 BC가 이루는 평각은 180°이므로 " + k + "° + 3a = 180°에서 3a = " + (3 * a) + "°, a = " + a + "°이다.",
            lastStep
          ];
          eqSummary = "3a + " + k + "° = 180° → a = " + a + "°";
        } else {
          botStr = "x"; topStr = topVal + "°";
          ans = k;
          var dArr2 = [k + 3, k - 3, k + 6, k - 6, k + 9, a, 180 - 2 * a, Math.abs(90 - a)];
          m = R.mc(ans, validInts(dArr2, 5, 120), function (v) { return v + "°"; });
          qText = baseIntro + topName + " = " + topVal + "°일 때, ∠BFE'의 크기는?";
          var findA;
          if (whichTop === 0) {
            findA = "AD ∥ BC이므로 ∠AEF = 180° − " + defAng + "° = " + a + "°이고, 엇각의 성질에 의해 ∠EFC = ∠AEF = " + a + "°이다.";
          } else if (whichTop === 1) {
            findA = "AD ∥ BC이므로 엇각의 성질에 의해 ∠GFC = ∠AGF = " + agfAng + "°이고, ∠EFC = ∠EFG이므로 a = " + agfAng + "° ÷ 2 = " + a + "°이다.";
          } else {
            findA = "AD ∥ BC이므로 ∠AGF = 180° − " + egfAng + "° = " + agfAng + "°이고, 엇각의 성질에 의해 ∠GFC = 2a = " + agfAng + "°이므로 a = " + a + "°이다.";
          }
          steps = [
            "∠EFC = a라 하자. 두 번의 접기에서 접은 각의 크기가 같으므로 ∠EFC = ∠EFG = ∠GFE' = a이다.",
            findA,
            "직선 BC가 이루는 평각은 180°이므로 ∠BFE' + 3a = 180°이다.",
            "따라서 ∠BFE' = 180° − 3 × " + a + "° = 180° − " + (3 * a) + "° = " + k + "°이다. (정답 " + m.mark + ")"
          ];
          eqSummary = "a = " + a + "° → ∠BFE' = 180° − 3a = " + k + "°";
        }
      } else {
        // 방정식형: ∠BFE' = (p*x + c1)°, 윗변 각(∠DEF 또는 ∠AGF) = (q*x + c2)°
        topVal = algTop === 0 ? defAng : agfAng;
        topName = algTop === 0 ? "∠DEF" : "∠AGF";
        topArcPath = algTop === 0 ? defArc : agfArc;
        topLabX = algTop === 0 ? r1(clamp(xE + 8, 210, 258)) : r1(clamp(xG - 32, 58, 194));
        topLabY = algTop === 0 ? 84 : 78;

        botStr = fmtAngleLin(pC, c1);
        topStr = fmtAngleLin(qC, c2);
        ans = xVal;
        var dArrA = [xVal - 3, xVal - 2, xVal - 1, xVal + 1, xVal + 2, xVal + 3, xVal + 5, a];
        m = R.mc(ans, validInts(dArrA, 2, 90));
        qText = baseIntro + "∠BFE' = " + botStr + ", " + topName + " = " + topStr + "일 때, x의 값은?";

        if (algTop === 0) {
          var coefX = 3 * qC - pC;
          var rhsX = 360 + c1 - 3 * c2;
          steps = [
            "∠EFC = a라 하면 두 번 접은 각의 크기가 같으므로 ∠EFC = ∠EFG = ∠GFE' = a이다.",
            "AD ∥ BC이므로 엇각의 성질에 의해 ∠AEF = a이고, ∠DEF = 180° − a = " + fmtLin(qC, c2, false) + "°에서 a = " + (180 - c2) + " − " + qC + "x이다.",
            "직선 BC의 평각에서 3a + ∠BFE' = 180°이므로 3(" + (180 - c2) + " − " + qC + "x) + (" + fmtLin(pC, c1, false) + ") = 180을 정리하면 " + coefX + "x = " + rhsX + "이다.",
            "따라서 x = " + xVal + "이다. (이때 a = " + a + "°, ∠BFE' = " + k + "°) (정답 " + m.mark + ")"
          ];
        } else {
          var coefX2 = 2 * pC + 3 * qC;
          var rhsX2 = 360 - 2 * c1 - 3 * c2;
          steps = [
            "∠EFC = a라 하면 두 번 접은 각의 크기가 같으므로 ∠EFC = ∠EFG = ∠GFE' = a이다.",
            "AD ∥ BC이므로 엇각의 성질에 의해 ∠AGF = ∠GFC = 2a이므로 2a = " + fmtLin(qC, c2, false) + "이다.",
            "직선 BC의 평각에서 3a + ∠BFE' = 180°의 양변에 2를 곱하면 6a + 2∠BFE' = 360°이므로 3(" + fmtLin(qC, c2, false) + ") + 2(" + fmtLin(pC, c1, false) + ") = 360, 즉 " + coefX2 + "x = " + rhsX2 + "이다.",
            "따라서 x = " + xVal + "이다. (이때 a = " + a + "°, ∠BFE' = " + k + "°) (정답 " + m.mark + ")"
          ];
        }
        eqSummary = "3a + " + botStr + " = 180° → x = " + xVal + " (a = " + a + "°)";
      }

      // 문제 그림 SVG
      var fig = "<svg viewBox='0 0 320 198'>" +
        "<line x1='24' y1='" + yTop + "' x2='296' y2='" + yTop + "' stroke='currentColor' stroke-width='2'/>" +
        "<line x1='24' y1='" + yBot + "' x2='296' y2='" + yBot + "' stroke='currentColor' stroke-width='2'/>" +
        "<line x1='" + xE + "' y1='" + yTop + "' x2='" + xF + "' y2='" + yBot + "' stroke='currentColor' stroke-width='1.8' stroke-dasharray='5,4'/>" +
        "<line x1='" + xG + "' y1='" + yTop + "' x2='" + xF + "' y2='" + yBot + "' stroke='currentColor' stroke-width='1.8' stroke-dasharray='5,4'/>" +
        "<line x1='" + xF + "' y1='" + yBot + "' x2='" + xEp + "' y2='" + yEp + "' stroke='#1f6feb' stroke-width='2.2'/>" +
        "<path d='" + kArc + "' fill='#1f6feb' fill-opacity='0.15' stroke='#1f6feb' stroke-width='1.8'/>" +
        "<path d='" + topArcPath + "' fill='#1f6feb' fill-opacity='0.15' stroke='#1f6feb' stroke-width='1.8'/>" +
        "<text x='16' y='44' font-size='14' fill='currentColor'>A</text>" +
        "<text x='294' y='44' font-size='14' fill='currentColor'>D</text>" +
        "<text x='16' y='162' font-size='14' fill='currentColor'>B</text>" +
        "<text x='294' y='162' font-size='14' fill='currentColor'>C</text>" +
        "<text x='" + xE + "' y='40' font-size='14' text-anchor='middle' fill='currentColor'>E</text>" +
        "<text x='" + xF + "' y='162' font-size='14' text-anchor='middle' fill='currentColor'>F</text>" +
        "<text x='" + xG + "' y='40' font-size='14' text-anchor='middle' fill='currentColor'>G</text>" +
        "<text x='" + r1(clamp(xEp - 16, 16, 290)) + "' y='" + r1(clamp(yEp + 4, 34, 132)) + "' font-size='14' fill='#1f6feb'>E'</text>" +
        "<text x='" + kLabX + "' y='" + kLabY + "' font-size='14' text-anchor='middle' fill='#1f6feb'>" + botStr + "</text>" +
        "<text x='" + topLabX + "' y='" + topLabY + "' font-size='14' text-anchor='middle' fill='#1f6feb'>" + topStr + "</text>" +
        "</svg>";

      // 풀이용 그림 SVG
      var rS = 30;
      var s0x = r1(xF + rS), s0y = yBot;
      var s1x = r1(xF + rS * Math.cos(aRad)), s1y = r1(yBot - rS * Math.sin(aRad));
      var s2x = r1(xF + rS * Math.cos(2 * aRad)), s2y = r1(yBot - rS * Math.sin(2 * aRad));
      var s3x = r1(xF + rS * Math.cos(3 * aRad)), s3y = r1(yBot - rS * Math.sin(3 * aRad));

      var figSol = "<svg viewBox='0 0 320 198'>" +
        "<line x1='24' y1='" + yTop + "' x2='296' y2='" + yTop + "' stroke='currentColor' stroke-width='2'/>" +
        "<line x1='24' y1='" + yBot + "' x2='296' y2='" + yBot + "' stroke='currentColor' stroke-width='2'/>" +
        "<line x1='" + xE + "' y1='" + yTop + "' x2='" + xF + "' y2='" + yBot + "' stroke='#d73a49' stroke-width='1.8' stroke-dasharray='5,4'/>" +
        "<line x1='" + xG + "' y1='" + yTop + "' x2='" + xF + "' y2='" + yBot + "' stroke='#d73a49' stroke-width='1.8' stroke-dasharray='5,4'/>" +
        "<line x1='" + xF + "' y1='" + yBot + "' x2='" + xEp + "' y2='" + yEp + "' stroke='#1f6feb' stroke-width='2'/>" +
        "<path d='M" + s0x + "," + s0y + " A" + rS + "," + rS + " 0 0,0 " + s1x + "," + s1y + "' fill='none' stroke='#d73a49' stroke-width='1.8'/>" +
        "<path d='M" + s1x + "," + s1y + " A" + rS + "," + rS + " 0 0,0 " + s2x + "," + s2y + "' fill='none' stroke='#d73a49' stroke-width='1.8'/>" +
        "<path d='M" + s2x + "," + s2y + " A" + rS + "," + rS + " 0 0,0 " + s3x + "," + s3y + "' fill='none' stroke='#d73a49' stroke-width='1.8'/>" +
        "<text x='" + r1(xF + 42 * Math.cos(aRad * 0.5)) + "' y='" + r1(yBot - 42 * Math.sin(aRad * 0.5) + 4) + "' font-size='14' text-anchor='middle' fill='#d73a49'>a</text>" +
        "<text x='" + r1(xF + 42 * Math.cos(aRad * 1.5)) + "' y='" + r1(yBot - 42 * Math.sin(aRad * 1.5) + 4) + "' font-size='14' text-anchor='middle' fill='#d73a49'>a</text>" +
        "<text x='" + r1(xF + 42 * Math.cos(aRad * 2.5)) + "' y='" + r1(yBot - 42 * Math.sin(aRad * 2.5) + 4) + "' font-size='14' text-anchor='middle' fill='#d73a49'>a</text>" +
        "<text x='" + r1(xE - 34) + "' y='72' font-size='14' text-anchor='middle' fill='#1f6feb'>a</text>" +
        "<text x='160' y='184' font-size='14' text-anchor='middle' fill='#d73a49'>" + eqSummary + "</text>" +
        "</svg>";

      return {
        q: qText,
        figure: fig,
        choices: m.choices,
        answer: m.answer,
        steps: steps,
        figureSol: figSol
      };
    }
  });
})();
