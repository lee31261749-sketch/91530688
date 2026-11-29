// 중1 2학기 2단원: 작도와 합동 — 랜덤 문제 생성기 (12문항)
// 각 생성기는 문항당 300개 이상 서로 다른 문제(q + figure 기준)를 생성한다.
(function () {
  var BANK = globalThis.BANK;
  var DEG = Math.PI / 180;

  function r1(x) { return Math.round(x * 10) / 10; }
  function posOnly(arr) {
    return arr.filter(function (v) { return typeof v === "number" && v > 0; });
  }
  function unitDir(x1, y1, x2, y2) {
    var dx = x2 - x1, dy = y2 - y1;
    var d = Math.sqrt(dx * dx + dy * dy) || 1;
    return [dx / d, dy / d];
  }
  function bisectPt(vx, vy, ax, ay, bx, by, dist) {
    var u1 = unitDir(vx, vy, ax, ay);
    var u2 = unitDir(vx, vy, bx, by);
    var mx = u1[0] + u2[0], my = u1[1] + u2[1];
    var md = Math.sqrt(mx * mx + my * my) || 1;
    return [r1(vx + (mx / md) * dist), r1(vy + (my / md) * dist)];
  }

  BANK.generators.push(
    // [u2-t1-L1] 작도 방식 2종(동위각/엇각) × 직선쌍 3종 × 점이름 3종 × 기호순열 120종 → 2160개
    {
      id: "u2-t1-L1",
      unit: 2,
      topic: "기본 도형의 작도",
      level: 1,
      gen: function (R) {
        var mode = R.int(0, 1); // 0: 동위각, 1: 엇각
        var lines = R.pick([["l", "m"], ["m", "n"], ["l", "n"]]);
        var pts = R.pick([
          { P: "P", Q: "Q", A: "A", B: "B", C: "C", D: "D" },
          { P: "P", Q: "O", A: "A", B: "B", C: "C", D: "D" },
          { P: "K", Q: "Q", A: "A", B: "B", C: "C", D: "D" }
        ]);
        var s = R.shuffle(["㉠", "㉡", "㉢", "㉣", "㉤"]);
        var l1 = lines[0], l2 = lines[1];
        var angleType = mode === 0 ? "동위각" : "엇각";

        var seq = function (arr) { return arr.join(" → "); };
        var right = seq([s[0], s[1], s[2], s[3], s[4]]);
        var distractors = [
          seq([s[1], s[0], s[2], s[3], s[4]]),
          seq([s[0], s[1], s[3], s[2], s[4]]),
          seq([s[0], s[2], s[1], s[3], s[4]]),
          seq([s[0], s[1], s[2], s[4], s[3]]),
          seq([s[2], s[0], s[1], s[3], s[4]])
        ];
        var m = R.mc(right, distractors);

        var fig;
        if (mode === 0) {
          fig = "<svg viewBox='0 0 320 205'>" +
            "<line x1='30' y1='156' x2='288' y2='156' stroke='currentColor' stroke-width='2'/>" +
            "<line x1='74' y1='74' x2='288' y2='74' stroke='#1f6feb' stroke-width='2'/>" +
            "<line x1='86' y1='194' x2='204' y2='8' stroke='currentColor' stroke-width='1.8'/>" +
            "<path d='M154,156 A44,44 0 0,0 133.6,118.8' fill='none' stroke='#d73a49' stroke-width='1.6' stroke-dasharray='4,3'/>" +
            "<path d='M206,74 A44,44 0 0,0 185.6,36.8' fill='none' stroke='#d73a49' stroke-width='1.6' stroke-dasharray='4,3'/>" +
            "<path d='M216.5,65.9 A42.4,42.4 0 0,1 193.5,78.5' fill='none' stroke='#1f6feb' stroke-width='1.6' stroke-dasharray='4,3'/>" +
            "<circle cx='110' cy='156' r='3' fill='currentColor'/>" +
            "<circle cx='162' cy='74' r='3.5' fill='#1f6feb'/>" +
            "<circle cx='154' cy='156' r='3' fill='currentColor'/>" +
            "<circle cx='133.6' cy='118.8' r='3' fill='currentColor'/>" +
            "<circle cx='185.6' cy='36.8' r='3' fill='currentColor'/>" +
            "<circle cx='206' cy='74' r='3' fill='#1f6feb'/>" +
            "<text x='294' y='161' font-size='14' fill='currentColor'>" + l1 + "</text>" +
            "<text x='294' y='79' font-size='14' fill='#1f6feb'>" + l2 + "</text>" +
            "<text x='96' y='175' font-size='14' fill='currentColor'>" + pts.Q + "</text>" +
            "<text x='145' y='68' font-size='14' fill='#1f6feb'>" + pts.P + "</text>" +
            "<text x='156' y='175' font-size='14' fill='currentColor'>" + pts.A + "</text>" +
            "<text x='117' y='118' font-size='14' fill='currentColor'>" + pts.B + "</text>" +
            "<text x='170' y='34' font-size='14' fill='currentColor'>" + pts.C + "</text>" +
            "<text x='212' y='92' font-size='14' fill='#1f6feb'>" + pts.D + "</text>" +
            "<text x='70' y='192' font-size='14' fill='currentColor'>" + s[0] + "</text>" +
            "<text x='154' y='132' font-size='14' fill='#d73a49'>" + s[1] + "</text>" +
            "<text x='204' y='44' font-size='14' fill='#d73a49'>" + s[2] + "</text>" +
            "<text x='224' y='64' font-size='14' fill='#1f6feb'>" + s[3] + "</text>" +
            "<text x='262' y='64' font-size='14' fill='#1f6feb'>" + s[4] + "</text>" +
            "</svg>";
        } else {
          fig = "<svg viewBox='0 0 320 205'>" +
            "<line x1='30' y1='156' x2='288' y2='156' stroke='currentColor' stroke-width='2'/>" +
            "<line x1='30' y1='74' x2='246' y2='74' stroke='#1f6feb' stroke-width='2'/>" +
            "<line x1='86' y1='194' x2='204' y2='8' stroke='currentColor' stroke-width='1.8'/>" +
            "<path d='M148,156 A38,38 0 0,0 130.3,123.9' fill='none' stroke='#d73a49' stroke-width='1.6' stroke-dasharray='4,3'/>" +
            "<path d='M124,74 A38,38 0 0,0 141.7,106.1' fill='none' stroke='#d73a49' stroke-width='1.6' stroke-dasharray='4,3'/>" +
            "<path d='M114.9,81 A36.7,36.7 0 0,1 134.8,70.1' fill='none' stroke='#1f6feb' stroke-width='1.6' stroke-dasharray='4,3'/>" +
            "<circle cx='110' cy='156' r='3' fill='currentColor'/>" +
            "<circle cx='162' cy='74' r='3.5' fill='#1f6feb'/>" +
            "<circle cx='148' cy='156' r='3' fill='currentColor'/>" +
            "<circle cx='130.3' cy='123.9' r='3' fill='currentColor'/>" +
            "<circle cx='141.7' cy='106.1' r='3' fill='currentColor'/>" +
            "<circle cx='124' cy='74' r='3' fill='#1f6feb'/>" +
            "<text x='294' y='161' font-size='14' fill='currentColor'>" + l1 + "</text>" +
            "<text x='252' y='79' font-size='14' fill='#1f6feb'>" + l2 + "</text>" +
            "<text x='94' y='175' font-size='14' fill='currentColor'>" + pts.Q + "</text>" +
            "<text x='170' y='66' font-size='14' fill='#1f6feb'>" + pts.P + "</text>" +
            "<text x='150' y='175' font-size='14' fill='currentColor'>" + pts.A + "</text>" +
            "<text x='113' y='125' font-size='14' fill='currentColor'>" + pts.B + "</text>" +
            "<text x='149' y='118' font-size='14' fill='currentColor'>" + pts.C + "</text>" +
            "<text x='116' y='62' font-size='14' fill='#1f6feb'>" + pts.D + "</text>" +
            "<text x='70' y='192' font-size='14' fill='currentColor'>" + s[0] + "</text>" +
            "<text x='152' y='136' font-size='14' fill='#d73a49'>" + s[1] + "</text>" +
            "<text x='108' y='108' font-size='14' fill='#d73a49'>" + s[2] + "</text>" +
            "<text x='92' y='88' font-size='14' fill='#1f6feb'>" + s[3] + "</text>" +
            "<text x='50' y='64' font-size='14' fill='#1f6feb'>" + s[4] + "</text>" +
            "</svg>";
        }

        return {
          q: "그림은 직선 " + l1 + " 밖의 한 점 " + pts.P + "를 지나고 직선 " + l1 + "에 평행한 직선 " + l2 + "을 " + angleType + "을 이용하여 작도하는 과정이다. 작도 순서를 바르게 나열한 것은?",
          figure: fig,
          choices: m.choices,
          answer: m.answer,
          steps: [
            "먼저 점 " + pts.P + "를 지나 직선 " + l1 + "과 만나는 직선(" + s[0] + ")을 긋고, 교점 " + pts.Q + "를 중심으로 원(" + s[1] + ")을 그려 교점 " + pts.A + ", " + pts.B + "를 잡는다.",
            "같은 반지름으로 점 " + pts.P + "를 중심으로 하는 원(" + s[2] + ")을 그려 교점 " + pts.C + "를 잡고, 점 " + pts.C + "를 중심으로 반지름 " + pts.A + pts.B + "인 원(" + s[3] + ")을 그려 교점 " + pts.D + "를 찾은 뒤 직선 " + pts.P + pts.D + "(" + s[4] + ")를 긋는다. 따라서 바른 순서는 " + right + "이다. (정답 " + m.mark + ")"
          ],
          figureSol: null
        };
      }
    },

    // [u2-t1-L2] 각도 44종(32~56, 64~82) × 반지름 8종(4~11) × 점세트 4종 → 1408개
    {
      id: "u2-t1-L2",
      unit: 2,
      topic: "기본 도형의 작도",
      level: 2,
      gen: function (R) {
        var angs = [];
        for (var a = 32; a <= 56; a++) angs.push(a);
        for (var a2 = 64; a2 <= 82; a2++) angs.push(a2);
        var ang = R.pick(angs);
        var radCm = R.int(4, 11);
        var ns = R.pick([
          { O: "O", X: "X", Y: "Y", A: "A", B: "B", P: "P", Q: "Q", C: "C", D: "D" },
          { O: "O", X: "X", Y: "Y", A: "C", B: "D", P: "P", Q: "Q", C: "E", D: "F" },
          { O: "A", X: "X", Y: "Y", A: "B", B: "C", P: "D", Q: "Z", C: "E", D: "F" },
          { O: "O", X: "M", Y: "N", A: "A", B: "B", P: "P", Q: "R", C: "C", D: "D" }
        ]);

        var truePool = [
          "선분 " + ns.O + ns.A + " = 선분 " + ns.P + ns.C,
          "선분 " + ns.O + ns.B + " = 선분 " + ns.P + ns.D,
          "선분 " + ns.A + ns.B + " = 선분 " + ns.C + ns.D,
          "선분 " + ns.O + ns.A + " = 선분 " + ns.P + ns.D,
          "△" + ns.O + ns.A + ns.B + " ≡ △" + ns.P + ns.C + ns.D,
          "선분 " + ns.P + ns.C + " = " + radCm + " cm"
        ];
        var falsePool = [
          "선분 " + ns.O + ns.A + " = 선분 " + ns.A + ns.B,
          "선분 " + ns.P + ns.C + " = 선분 " + ns.C + ns.D,
          "선분 " + ns.A + ns.B + " = " + radCm + " cm",
          "선분 " + ns.C + ns.D + " = " + radCm + " cm"
        ];
        var right = R.pick(falsePool);
        var distractors = R.shuffle(truePool).slice(0, 4);
        var m = R.mc(right, distractors);

        var th = ang * DEG;
        var Rsvg = 66, Lsvg = 112;
        var ox = 26, oy = 152, px = 176, py = 152;
        var yx = r1(ox + Lsvg * Math.cos(th)), yy = r1(oy - Lsvg * Math.sin(th));
        var ax = ox + Rsvg, ay = oy;
        var bx = r1(ox + Rsvg * Math.cos(th)), by = r1(oy - Rsvg * Math.sin(th));
        var cx = px + Rsvg, cy = py;
        var dx = r1(px + Rsvg * Math.cos(th)), dy = r1(py - Rsvg * Math.sin(th));
        var qyx = r1(px + Lsvg * Math.cos(th)), qyy = r1(py - Lsvg * Math.sin(th));

        var ab = r1(2 * Rsvg * Math.sin(th / 2));
        var phi = Math.atan2(dy - cy, dx - cx);
        var h1x = r1(cx + ab * Math.cos(phi - 0.24)), h1y = r1(cy + ab * Math.sin(phi - 0.24));
        var h2x = r1(cx + ab * Math.cos(phi + 0.24)), h2y = r1(cy + ab * Math.sin(phi + 0.24));
        var angPos = bisectPt(ox, oy, ax, ay, bx, by, 38);

        var fig = "<svg viewBox='0 0 320 198'>" +
          "<line x1='" + ox + "' y1='" + oy + "' x2='146' y2='" + oy + "' stroke='currentColor' stroke-width='2'/>" +
          "<line x1='" + ox + "' y1='" + oy + "' x2='" + yx + "' y2='" + yy + "' stroke='currentColor' stroke-width='2'/>" +
          "<path d='M" + ax + "," + ay + " A" + Rsvg + "," + Rsvg + " 0 0,0 " + bx + "," + by + "' fill='none' stroke='#d73a49' stroke-width='1.7' stroke-dasharray='4,3'/>" +
          "<line x1='" + px + "' y1='" + py + "' x2='296' y2='" + py + "' stroke='currentColor' stroke-width='2'/>" +
          "<line x1='" + px + "' y1='" + py + "' x2='" + qyx + "' y2='" + qyy + "' stroke='#1f6feb' stroke-width='2'/>" +
          "<path d='M" + cx + "," + cy + " A" + Rsvg + "," + Rsvg + " 0 0,0 " + dx + "," + dy + "' fill='none' stroke='#d73a49' stroke-width='1.7' stroke-dasharray='4,3'/>" +
          "<path d='M" + h1x + "," + h1y + " A" + ab + "," + ab + " 0 0,1 " + h2x + "," + h2y + "' fill='none' stroke='#1f6feb' stroke-width='1.7' stroke-dasharray='4,3'/>" +
          "<circle cx='" + ax + "' cy='" + ay + "' r='3' fill='currentColor'/>" +
          "<circle cx='" + bx + "' cy='" + by + "' r='3' fill='currentColor'/>" +
          "<circle cx='" + cx + "' cy='" + cy + "' r='3' fill='currentColor'/>" +
          "<circle cx='" + dx + "' cy='" + dy + "' r='3' fill='#1f6feb'/>" +
          "<text x='14' y='162' font-size='14' fill='currentColor'>" + ns.O + "</text>" +
          "<text x='144' y='172' font-size='14' fill='currentColor'>" + ns.X + "</text>" +
          "<text x='" + r1(yx + 4) + "' y='" + r1(Math.max(18, yy - 6)) + "' font-size='14' fill='currentColor'>" + ns.Y + "</text>" +
          "<text x='" + r1(ax - 4) + "' y='172' font-size='14' fill='currentColor'>" + ns.A + "</text>" +
          "<text x='" + r1(bx - 16) + "' y='" + r1(by - 4) + "' font-size='14' fill='currentColor'>" + ns.B + "</text>" +
          "<text x='164' y='162' font-size='14' fill='currentColor'>" + ns.P + "</text>" +
          "<text x='294' y='172' font-size='14' fill='currentColor'>" + ns.Q + "</text>" +
          "<text x='" + r1(cx - 4) + "' y='172' font-size='14' fill='currentColor'>" + ns.C + "</text>" +
          "<text x='" + r1(dx - 16) + "' y='" + r1(dy - 6) + "' font-size='14' fill='#1f6feb'>" + ns.D + "</text>" +
          "<text x='" + angPos[0] + "' y='" + r1(angPos[1] + 5) + "' font-size='14' text-anchor='middle' fill='#1f6feb'>" + ang + "°</text>" +
          "<text x='58' y='188' font-size='14' text-anchor='middle' fill='#d73a49'>" + radCm + " cm</text>" +
          "</svg>";

        return {
          q: "그림은 ∠" + ns.X + ns.O + ns.Y + " = " + ang + "°와 크기가 같은 각 ∠" + ns.C + ns.P + ns.D + "를 반지름이 " + radCm + " cm인 원을 이용하여 작도한 것이다. 다음 중 옳지 <b>않은</b> 것은?",
          figure: fig,
          choices: m.choices,
          answer: m.answer,
          steps: [
            "점 " + ns.O + "와 점 " + ns.P + "를 중심으로 같은 반지름(" + radCm + " cm)의 원을 그렸으므로 " + ns.O + ns.A + " = " + ns.O + ns.B + " = " + ns.P + ns.C + " = " + ns.P + ns.D + " = " + radCm + " cm이다.",
            "점 " + ns.C + "를 중심으로 반지름의 길이가 " + ns.A + ns.B + "인 원을 그려 교점 " + ns.D + "를 잡았으므로 " + ns.A + ns.B + " = " + ns.C + ns.D + "이고, 세 쌍의 대응변의 길이가 같으므로 △" + ns.O + ns.A + ns.B + " ≡ △" + ns.P + ns.C + ns.D + "(SSS 합동)이다.",
            "이등변삼각형 △" + ns.O + ns.A + ns.B + "에서 꼭지각이 " + ang + "° ≠ 60°이므로 정삼각형이 아니며, 따라서 " + ns.A + ns.B + " = " + ns.C + ns.D + " ≠ " + radCm + " cm이다. 그러므로 옳지 않은 것은 '" + right + "'이다. (정답 " + m.mark + ")"
          ],
          figureSol: null
        };
      }
    },

    // [u2-t1-L3] a 32~74 × b 32~74 (|a - b| >= 5) → 1482개
    {
      id: "u2-t1-L3",
      unit: 2,
      topic: "기본 도형의 작도",
      level: 3,
      gen: function (R) {
        var a = 58, b = 47;
        for (var t = 0; t < 100; t++) {
          var ta = R.int(32, 74), tb = R.int(32, 74);
          if (Math.abs(ta - tb) >= 5) { a = ta; b = tb; break; }
        }
        var aph = 90 - a, apb = 2 * aph;
        var bqh = 90 - b, aqb = 2 * bqh;
        var askQMinusP = a > b;
        var ans = askQMinusP ? (aqb - apb) : (apb - aqb);
        var askExpr = askQMinusP ? "∠AQB − ∠APB" : "∠APB − ∠AQB";

        var distractors = posOnly([
          Math.abs(a - b),
          aph,
          bqh,
          apb,
          aqb,
          ans + 10,
          ans - 10
        ]);
        var m = R.mc(ans, distractors, function (v) { return v + "°"; });

        var py = r1(110 - Math.max(34, Math.min(80, 50 * Math.tan(a * DEG))));
        var qy = r1(110 + Math.max(34, Math.min(72, 50 * Math.tan(b * DEG))));
        var rP = r1(Math.sqrt(50 * 50 + (110 - py) * (110 - py)));
        var rQ = r1(Math.sqrt(50 * 50 + (qy - 110) * (qy - 110)));
        var angPA = Math.atan2(110 - py, -50), angPB = Math.atan2(110 - py, 50);
        var angAQ = Math.atan2(qy - 110, 50), angBQ = Math.atan2(qy - 110, -50);
        var arcP = function (cx, cy, rad, ang, dA) {
          var x1 = r1(cx + rad * Math.cos(ang - dA)), y1 = r1(cy + rad * Math.sin(ang - dA));
          var x2 = r1(cx + rad * Math.cos(ang + dA)), y2 = r1(cy + rad * Math.sin(ang + dA));
          return "M" + x1 + "," + y1 + " A" + rad + "," + rad + " 0 0,1 " + x2 + "," + y2;
        };

        var fig = "<svg viewBox='0 0 320 208'>" +
          "<line x1='26' y1='110' x2='294' y2='110' stroke='currentColor' stroke-width='2'/>" +
          "<line x1='160' y1='16' x2='160' y2='196' stroke='currentColor' stroke-width='1.6' stroke-dasharray='5,4'/>" +
          "<line x1='160' y1='" + py + "' x2='110' y2='110' stroke='currentColor' stroke-width='1.8'/>" +
          "<line x1='160' y1='" + qy + "' x2='210' y2='110' stroke='currentColor' stroke-width='1.8'/>" +
          "<path d='" + arcP(160, py, rP, angPA, 0.16) + "' fill='none' stroke='#1f6feb' stroke-width='1.5' stroke-dasharray='4,3'/>" +
          "<path d='" + arcP(160, py, rP, angPB, 0.16) + "' fill='none' stroke='#1f6feb' stroke-width='1.5' stroke-dasharray='4,3'/>" +
          "<path d='" + arcP(110, 110, rQ, angAQ, 0.22) + "' fill='none' stroke='#d73a49' stroke-width='1.5' stroke-dasharray='4,3'/>" +
          "<path d='" + arcP(210, 110, rQ, angBQ, 0.22) + "' fill='none' stroke='#d73a49' stroke-width='1.5' stroke-dasharray='4,3'/>" +
          "<circle cx='160' cy='" + py + "' r='3.5' fill='#1f6feb'/>" +
          "<circle cx='160' cy='" + qy + "' r='3.5' fill='#d73a49'/>" +
          "<circle cx='110' cy='110' r='3' fill='currentColor'/>" +
          "<circle cx='210' cy='110' r='3' fill='currentColor'/>" +
          "<circle cx='160' cy='110' r='3' fill='currentColor'/>" +
          "<text x='298' y='115' font-size='14' fill='currentColor'>l</text>" +
          "<text x='170' y='" + r1(py + 4) + "' font-size='14' fill='#1f6feb'>P</text>" +
          "<text x='170' y='" + r1(qy + 12) + "' font-size='14' fill='#d73a49'>Q</text>" +
          "<text x='92' y='130' font-size='14' fill='currentColor'>A</text>" +
          "<text x='214' y='130' font-size='14' fill='currentColor'>B</text>" +
          "<text x='146' y='126' font-size='14' fill='currentColor'>H</text>" +
          "<text x='122' y='103' font-size='14' fill='#1f6feb'>" + a + "°</text>" +
          "<text x='172' y='128' font-size='14' fill='#d73a49'>" + b + "°</text>" +
          "</svg>";

        var figSol = "<svg viewBox='0 0 320 212'>" +
          "<line x1='26' y1='110' x2='294' y2='110' stroke='currentColor' stroke-width='2'/>" +
          "<line x1='160' y1='" + py + "' x2='160' y2='" + qy + "' stroke='currentColor' stroke-width='1.8'/>" +
          "<polygon points='160," + py + " 110,110 160," + qy + " 210,110' fill='#1f6feb' fill-opacity='0.08' stroke='#d73a49' stroke-width='2' stroke-dasharray='5,3'/>" +
          "<polyline points='160,98 172,98 172,110' fill='none' stroke='#1f6feb' stroke-width='1.8'/>" +
          "<text x='160' y='" + r1(Math.max(18, py - 8)) + "' font-size='14' text-anchor='middle' fill='#1f6feb'>P (" + aph + "°+" + aph + "°=" + apb + "°)</text>" +
          "<text x='160' y='" + r1(Math.min(204, qy + 20)) + "' font-size='14' text-anchor='middle' fill='#d73a49'>Q (" + bqh + "°+" + bqh + "°=" + aqb + "°)</text>" +
          "<text x='92' y='115' font-size='14' fill='currentColor'>A</text>" +
          "<text x='218' y='115' font-size='14' fill='currentColor'>B</text>" +
          "<text x='122' y='103' font-size='14' fill='currentColor'>" + a + "°</text>" +
          "<text x='174' y='132' font-size='14' fill='currentColor'>" + b + "°</text>" +
          "</svg>";

        return {
          q: "그림은 직선 l 밖의 점 P에서 직선 l에 내린 수선 PH를 작도하는 과정이다. 점 P를 중심으로 원을 그려 직선 l과의 교점을 A, B라 하고, 두 점 A, B를 중심으로 반지름의 길이가 같은 원을 그려 교점을 Q라 한 뒤 직선 PQ와 직선 l의 교점을 H라 하였다. ∠PAH = " + a + "°, ∠QBH = " + b + "°일 때, " + askExpr + "의 크기는?",
          figure: fig,
          choices: m.choices,
          answer: m.answer,
          steps: [
            "점 P를 중심으로 같은 반지름의 원을 그렸으므로 PA = PB이고, 두 점 A, B를 중심으로 같은 반지름의 원을 그렸으므로 QA = QB이다. 선분 PQ는 공통이므로 △PAQ ≡ △PBQ(SSS 합동)이다.",
            "대응각이 같으므로 ∠APH = ∠BPH이고, PA = PB, PH는 공통이므로 △PAH ≡ △PBH(SAS 합동)이다. 따라서 ∠PHA = ∠PHB = 90°이고 AH = BH이다.",
            "직각삼각형 PAH에서 ∠APH = 90° − " + a + "° = " + aph + "°이므로 ∠APB = " + aph + "° × 2 = " + apb + "°이다.",
            "마찬가지로 △QAH ≡ △QBH(SSS 합동)이고 직각삼각형 QBH에서 ∠BQH = 90° − " + b + "° = " + bqh + "°이므로 ∠AQB = " + bqh + "° × 2 = " + aqb + "°이다. 따라서 " + askExpr + " = " + (askQMinusP ? (aqb + "° − " + apb) : (apb + "° − " + aqb)) + "° = " + ans + "°이다. (정답 " + m.mark + ")"
          ],
          figureSol: figSol
        };
      }
    },

    // [u2-t2-L1] a 3~28 × b (a+1)~38 → 585개
    {
      id: "u2-t2-L1",
      unit: 2,
      topic: "삼각형의 결정 조건",
      level: 1,
      gen: function (R) {
        var a = R.int(3, 28);
        var b = R.int(a + 1, 38);
        var low = b - a;
        var high = a + b;
        var valid = [];
        for (var v = low + 1; v < high; v++) valid.push(v);
        var distractors = R.shuffle(valid).slice(0, 4);

        var badPool = [low, high];
        if (low > 1) badPool.push(low - 1);
        badPool.push(high + 1);
        var ans = R.pick(badPool);
        var m = R.mc(ans, distractors);

        var reason = ans <= low
          ? (ans + " + " + a + " = " + (ans + a) + (ans + a === b ? " = " : " < ") + b + "이므로 삼각형을 만들 수 없다")
          : (a + " + " + b + " = " + high + (high === ans ? " = " : " < ") + ans + "이므로 삼각형을 만들 수 없다");

        var fig = "<svg viewBox='0 0 320 185'>" +
          "<polygon points='62,152 260,152 128,44' fill='#1f6feb' fill-opacity='0.08' stroke='currentColor' stroke-width='2.2'/>" +
          "<text x='64' y='92' font-size='14' fill='currentColor'>" + a + " cm</text>" +
          "<text x='160' y='174' font-size='14' text-anchor='middle' fill='currentColor'>" + b + " cm</text>" +
          "<text x='204' y='92' font-size='15' fill='#1f6feb'>x cm</text>" +
          "</svg>";

        return {
          q: "그림과 같이 세 변의 길이가 각각 " + a + " cm, " + b + " cm, x cm인 삼각형이 만들어질 때, x의 값이 될 수 <b>없는</b> 것은?",
          figure: fig,
          choices: m.choices,
          answer: m.answer,
          steps: [
            "삼각형이 되려면 가장 긴 변의 길이가 나머지 두 변의 길이의 합보다 작아야 하므로 " + b + " − " + a + " < x < " + b + " + " + a + ", 즉 " + low + " < x < " + high + "이어야 한다.",
            "보기 중 이 범위에 속하지 않는 값은 " + ans + "이다(" + reason + "). (정답 " + m.mark + ")"
          ],
          figureSol: null
        };
      }
    },

    // [u2-t2-L2] s 7~20 × B 30~55 × (ab, ac, c1, a1, c2) × 5!순열 → 10만 개 이상
    {
      id: "u2-t2-L2",
      unit: 2,
      topic: "삼각형의 결정 조건",
      level: 2,
      gen: function (R) {
        var s = R.int(7, 20);
        var B = R.int(30, 55);
        var ab = R.int(4, s + 4);
        if (ab === s) ab = s + 1;
        var minAc = Math.floor(s * Math.sin(B * DEG)) + 1;
        var maxAc = s - 1;
        var ac = R.int(Math.min(minAc, maxAc), maxAc);
        var c1 = R.int(30, 180 - B - 25);
        var a1 = R.int(30, 180 - B - 25);
        var c2 = R.int(180 - B, 174);

        var items = R.shuffle([
          {
            ok: true,
            text: "선분 AB = " + ab + " cm",
            why: "두 변 AB, BC와 그 끼인각 ∠B가 주어지므로 하나로 결정된다(SAS)."
          },
          {
            ok: true,
            text: "∠C = " + c1 + "°",
            why: "한 변 BC와 양 끝각 ∠B = " + B + "°, ∠C = " + c1 + "°(합 " + (B + c1) + "° < 180°)가 주어지므로 하나로 결정된다(ASA)."
          },
          {
            ok: true,
            text: "∠A = " + a1 + "°",
            why: "∠A = " + a1 + "°, ∠B = " + B + "°에서 ∠C = 180° − (" + a1 + "° + " + B + "°) = " + (180 - a1 - B) + "°가 정해지므로 한 변과 그 양 끝각이 주어져 하나로 결정된다."
          },
          {
            ok: false,
            text: "선분 AC = " + ac + " cm",
            why: "두 변과 끼인각이 아닌 각이 주어지고 AC < BC이므로 삼각형이 2개 그려져 하나로 결정되지 않는다."
          },
          {
            ok: false,
            text: "∠C = " + c2 + "°",
            why: "∠B + ∠C = " + B + "° + " + c2 + "° = " + (B + c2) + "° ≥ 180°이므로 삼각형이 만들어지지 않는다."
          }
        ]);

        var labels = ["ㄱ", "ㄴ", "ㄷ", "ㄹ", "ㅁ"];
        var tIdx = [], fIdx = [];
        for (var i = 0; i < 5; i++) {
          if (items[i].ok) tIdx.push(i); else fIdx.push(i);
        }
        var fmtSet = function (arr) {
          return arr.slice().sort(function (x, y) { return x - y; })
            .map(function (idx) { return labels[idx]; }).join(", ");
        };
        var right = fmtSet(tIdx);
        var distractors = [
          fmtSet([tIdx[0], tIdx[1]]),
          fmtSet([tIdx[0], tIdx[1], fIdx[0]]),
          fmtSet([tIdx[0], tIdx[2], fIdx[1]]),
          fmtSet([tIdx[0], tIdx[1], tIdx[2], fIdx[0]]),
          fmtSet([tIdx[0], tIdx[1], tIdx[2], fIdx[1]])
        ];
        var m = R.mc(right, distractors);

        var rad = B * DEG;
        var ax = r1(64 + 128 * Math.cos(rad)), ay = r1(154 - 128 * Math.sin(rad));
        var arcX = r1(64 + 36 * Math.cos(rad)), arcY = r1(154 - 36 * Math.sin(rad));
        var angPos = bisectPt(64, 154, 256, 154, ax, ay, 50);

        var fig = "<svg viewBox='0 0 320 192'>" +
          "<polygon points='64,154 256,154 " + ax + "," + ay + "' fill='none' stroke='currentColor' stroke-width='2'/>" +
          "<line x1='64' y1='154' x2='256' y2='154' stroke='#1f6feb' stroke-width='3'/>" +
          "<path d='M100,154 A36,36 0 0,0 " + arcX + "," + arcY + "' fill='#1f6feb' fill-opacity='0.18' stroke='#1f6feb' stroke-width='2'/>" +
          "<text x='" + ax + "' y='" + r1(Math.max(18, ay - 10)) + "' font-size='14' text-anchor='middle' fill='currentColor'>A</text>" +
          "<text x='48' y='162' font-size='14' fill='#1f6feb'>B</text>" +
          "<text x='262' y='162' font-size='14' fill='currentColor'>C</text>" +
          "<text x='160' y='178' font-size='14' text-anchor='middle' fill='#1f6feb'>" + s + " cm</text>" +
          "<text x='" + angPos[0] + "' y='" + r1(angPos[1] + 5) + "' font-size='14' text-anchor='middle' fill='#1f6feb'>" + B + "°</text>" +
          "</svg>";

        var okExplain = tIdx.map(function (idx) { return labels[idx] + "은 " + items[idx].why; }).join(" ");
        var noExplain = fIdx.map(function (idx) { return labels[idx] + "은 " + items[idx].why; }).join(" ");

        return {
          q: "그림의 △ABC에서 선분 BC = " + s + " cm, ∠B = " + B + "°일 때, 다음 조건 중 하나를 추가하여 △ABC가 하나로 결정되는 것을 <b>모두</b> 고른 것은?<br><br>" +
            "ㄱ. " + items[0].text + " &nbsp;&nbsp; ㄴ. " + items[1].text + "<br>" +
            "ㄷ. " + items[2].text + " &nbsp;&nbsp; ㄹ. " + items[3].text + " &nbsp;&nbsp; ㅁ. " + items[4].text,
          figure: fig,
          choices: m.choices,
          answer: m.answer,
          steps: [
            okExplain,
            "반면 " + noExplain,
            "따라서 △ABC가 하나로 결정되는 조건을 모두 고른 것은 " + right + "이다. (정답 " + m.mark + ")"
          ],
          figureSol: null
        };
      }
    },

    // [u2-t2-L3] 조건 4모드 × 둘레 P 16~60 × 경계값(m/M) → 약 500개 이상
    {
      id: "u2-t2-L3",
      unit: 2,
      topic: "삼각형의 결정 조건",
      level: 3,
      gen: function (R) {
        function enumerate(P, mVal, MVal, strict) {
          var cMax = Math.min(Math.floor((P - 1) / 2), MVal);
          var cMin = strict ? Math.floor(P / 3) + 2 : Math.ceil(P / 3);
          var groups = [], total = 0;
          for (var c = cMax; c >= cMin; c--) {
            var rem = P - c;
            var aEnd = strict ? Math.floor((rem - 1) / 2) : Math.floor(rem / 2);
            var list = [];
            for (var a = mVal; a <= aEnd; a++) {
              var b = rem - a;
              if (strict ? (a < b && b < c) : (a <= b && b <= c)) {
                if (a + b > c) list.push([a, b, c]);
              }
            }
            if (list.length > 0) {
              groups.push({ c: c, rem: rem, list: list });
              total += list.length;
            }
          }
          return { groups: groups, total: total, cMin: cMin, cMax: cMax };
        }

        var mode = 0, P = 18, mVal = 1, MVal = 8, strict = false;
        var res = enumerate(18, 1, 8, false);
        for (var t = 0; t < 100; t++) {
          var tm = R.int(0, 3);
          var tP = R.int(16, 60);
          var tStrict = tm >= 2;
          var triMax = Math.floor((tP - 1) / 2);
          var minC = tStrict ? Math.floor(tP / 3) + 2 : Math.ceil(tP / 3);
          var tmVal = 1, tMVal = triMax;
          if (tm === 0 || tm === 2) {
            var maxM = tStrict ? Math.floor((tP - 3) / 3) : Math.floor(tP / 3) - 1;
            var loM = Math.max(1, Math.floor((tP - minC - 7) / 2));
            if (maxM < 1) continue;
            tmVal = R.int(Math.min(loM, maxM), maxM);
          } else {
            var hiM = Math.min(triMax, minC + 5);
            if (minC + 1 > hiM) continue;
            tMVal = R.int(minC + 1, hiM);
          }
          var tr = enumerate(tP, tmVal, tMVal, tStrict);
          if (tr.total >= 4 && tr.total <= 16 && tr.groups.length >= 2 && tr.groups.length <= 6) {
            mode = tm; P = tP; mVal = tmVal; MVal = tMVal; strict = tStrict; res = tr;
            break;
          }
        }

        var ans = res.total;
        var triMaxC = Math.floor((P - 1) / 2);
        var condText, svgCond;
        if (!strict) {
          if (mVal > 1) {
            condText = mVal + " ≤ a ≤ b ≤ c";
            svgCond = mVal + " ≤ a ≤ b ≤ c,  a+b+c = " + P + " cm";
          } else if (MVal < triMaxC) {
            condText = "a ≤ b ≤ c ≤ " + MVal;
            svgCond = "a ≤ b ≤ c ≤ " + MVal + ",  a+b+c = " + P + " cm";
          } else {
            condText = "a ≤ b ≤ c";
            svgCond = "a ≤ b ≤ c,  a+b+c = " + P + " cm";
          }
        } else {
          if (mVal > 1) {
            condText = mVal + " ≤ a < b < c";
            svgCond = mVal + " ≤ a < b < c,  a+b+c = " + P + " cm";
          } else if (MVal < triMaxC) {
            condText = "a < b < c ≤ " + MVal;
            svgCond = "a < b < c ≤ " + MVal + ",  a+b+c = " + P + " cm";
          } else {
            condText = "a < b < c";
            svgCond = "a < b < c,  a+b+c = " + P + " cm";
          }
        }

        var distractors = posOnly([ans - 2, ans - 1, ans + 1, ans + 2, ans + 3, ans - 3]);
        var m = R.mc(ans, distractors, function (v) { return v + "개"; });

        var fig = "<svg viewBox='0 0 320 185'>" +
          "<polygon points='58,140 262,140 132,34' fill='#1f6feb' fill-opacity='0.08' stroke='currentColor' stroke-width='2.2'/>" +
          "<text x='78' y='80' font-size='15' fill='currentColor'>a</text>" +
          "<text x='208' y='80' font-size='15' fill='currentColor'>b</text>" +
          "<text x='160' y='160' font-size='15' text-anchor='middle' fill='#1f6feb'>c</text>" +
          "<text x='160' y='180' font-size='14' text-anchor='middle' fill='currentColor'>" + svgCond + "</text>" +
          "</svg>";

        var cList = res.groups.map(function (g) { return g.c; });
        var stepLines = res.groups.map(function (g) {
          var tuples = g.list.map(function (x) { return "(" + x[0] + ", " + x[1] + ", " + x[2] + ")"; }).join(", ");
          return "c = " + g.c + "일 때 a + b = " + g.rem + "이므로 " + tuples + "의 " + g.list.length + "가지이다.";
        });
        var countsExpr = res.groups.map(function (g) { return g.list.length; }).join(" + ");

        var boxY = 12, boxSvg = "";
        for (var gi = 0; gi < res.groups.length; gi++) {
          var g = res.groups[gi];
          var stroke = gi % 2 === 0 ? "#1f6feb" : "#d73a49";
          var tuples1 = g.list.slice(0, 4).map(function (x) { return "(" + x[0] + "," + x[1] + "," + x[2] + ")"; }).join(" ");
          var tuples2 = g.list.length > 4
            ? g.list.slice(4).map(function (x) { return "(" + x[0] + "," + x[1] + "," + x[2] + ")"; }).join(" ")
            : "";
          var bh = tuples2 ? 68 : 48;
          boxSvg += "<rect x='14' y='" + boxY + "' width='292' height='" + bh + "' rx='6' fill='" + stroke + "' fill-opacity='0.08' stroke='" + stroke + "' stroke-width='1.5'/>" +
            "<text x='24' y='" + (boxY + 20) + "' font-size='14' fill='" + stroke + "'>c = " + g.c + " (a+b = " + g.rem + ") : " + g.list.length + "개</text>" +
            "<text x='24' y='" + (boxY + 40) + "' font-size='14' fill='currentColor'>" + tuples1 + "</text>";
          if (tuples2) {
            boxSvg += "<text x='24' y='" + (boxY + 60) + "' font-size='14' fill='currentColor'>" + tuples2 + "</text>";
          }
          boxY += bh + 8;
        }
        var figSol = "<svg viewBox='0 0 320 " + (boxY + 26) + "'>" + boxSvg +
          "<text x='160' y='" + (boxY + 16) + "' font-size='14' text-anchor='middle' fill='#1f6feb'>총 " + countsExpr + " = " + ans + "개</text>" +
          "</svg>";

        var steps = [
          "삼각형의 결정 조건에 의해 a + b > c이므로 " + P + " − c > c에서 c < " + (P / 2) + "이다. 주어진 조건(" + condText + ")과 함께 만족하는 자연수 c는 " + cList.join(", ") + "이다."
        ];
        if (stepLines.length <= 4) {
          steps = steps.concat(stepLines);
        } else {
          steps.push(stepLines.slice(0, Math.ceil(stepLines.length / 2)).join(" "));
          steps.push(stepLines.slice(Math.ceil(stepLines.length / 2)).join(" "));
        }
        steps.push("따라서 만들 수 있는 서로 다른 삼각형은 모두 " + countsExpr + " = " + ans + "개이다. (정답 " + m.mark + ")");

        return {
          q: "그림과 같이 세 변의 길이 a, b, c(" + condText + ")가 모두 자연수이고 둘레의 길이가 " + P + " cm인 삼각형을 만들 때, 서로 다른 삼각형은 모두 몇 개 만들 수 있는가? (단, 합동인 삼각형은 같은 것으로 본다.)",
          figure: fig,
          choices: m.choices,
          answer: m.answer,
          steps: steps,
          figureSol: figSol
        };
      }
    },

    // [u2-t3-L1] 합동유형 3종(SAS/ASA/SSS) × 서로다른 예각쌍 약 1500종 → 약 4500개
    {
      id: "u2-t3-L1",
      unit: 2,
      topic: "삼각형의 합동 조건",
      level: 1,
      gen: function (R) {
        var type = R.int(0, 2); // 0: SAS, 1: ASA, 2: SSS
        var a1 = 65, a2 = 55, a3 = 60;
        for (var t = 0; t < 100; t++) {
          var x = R.int(34, 80);
          var y = R.int(34, 80);
          var z = 180 - x - y;
          if (z >= 34 && z <= 80 && x !== y && y !== z && z !== x) {
            a1 = x; a2 = y; a3 = z; break;
          }
        }
        var conds = ["SAS", "ASA", "SSS"];
        var cond = conds[type];
        var others = conds.filter(function (c) { return c !== cond; });
        var right = cond + " 합동, " + a3 + "°";
        var distractors = [
          others[0] + " 합동, " + a3 + "°",
          others[1] + " 합동, " + a3 + "°",
          cond + " 합동, " + a1 + "°",
          cond + " 합동, " + a2 + "°",
          others[0] + " 합동, " + a1 + "°"
        ];
        var m = R.mc(right, distractors);

        var qText, fig, step1, step2;
        if (type === 0) {
          // SAS: AB=DE, BC=EF, ∠A=a1, ∠B=∠E=a2 → ∠F=a3
          qText = "그림의 두 삼각형 △ABC와 △DEF에서 선분 AB = 선분 DE, 선분 BC = 선분 EF이고 ∠A = " + a1 + "°, ∠B = ∠E = " + a2 + "°일 때, 두 삼각형의 합동 조건과 ∠F의 크기를 바르게 짝지은 것은?";
          fig = "<svg viewBox='0 0 320 190'>" +
            "<polygon points='26,154 146,154 91,62' fill='none' stroke='currentColor' stroke-width='2'/>" +
            "<line x1='54' y1='103' x2='64' y2='111' stroke='#1f6feb' stroke-width='2'/>" +
            "<line x1='83' y1='148' x2='83' y2='160' stroke='#d73a49' stroke-width='2'/>" +
            "<line x1='89' y1='148' x2='89' y2='160' stroke='#d73a49' stroke-width='2'/>" +
            "<text x='91' y='52' font-size='14' text-anchor='middle' fill='currentColor'>A</text>" +
            "<text x='14' y='162' font-size='14' fill='currentColor'>B</text>" +
            "<text x='150' y='162' font-size='14' fill='currentColor'>C</text>" +
            "<text x='78' y='92' font-size='14' fill='currentColor'>" + a1 + "°</text>" +
            "<text x='44' y='146' font-size='14' fill='#1f6feb'>" + a2 + "°</text>" +
            "<polygon points='176,154 296,154 241,62' fill='none' stroke='currentColor' stroke-width='2'/>" +
            "<line x1='204' y1='103' x2='214' y2='111' stroke='#1f6feb' stroke-width='2'/>" +
            "<line x1='233' y1='148' x2='233' y2='160' stroke='#d73a49' stroke-width='2'/>" +
            "<line x1='239' y1='148' x2='239' y2='160' stroke='#d73a49' stroke-width='2'/>" +
            "<text x='241' y='52' font-size='14' text-anchor='middle' fill='currentColor'>D</text>" +
            "<text x='164' y='162' font-size='14' fill='currentColor'>E</text>" +
            "<text x='300' y='162' font-size='14' fill='#1f6feb'>F</text>" +
            "<text x='194' y='146' font-size='14' fill='#1f6feb'>" + a2 + "°</text>" +
            "<text x='264' y='146' font-size='15' fill='#1f6feb'>?</text>" +
            "</svg>";
          step1 = "△ABC와 △DEF에서 AB = DE, BC = EF이고 그 끼인각인 ∠B = ∠E = " + a2 + "°이므로 △ABC ≡ △DEF(SAS 합동)이다.";
          step2 = "△ABC에서 ∠C = 180° − (" + a1 + "° + " + a2 + "°) = " + a3 + "°이고, 합동인 두 삼각형의 대응각의 크기는 같으므로 ∠F = ∠C = " + a3 + "°이다. (정답 " + m.mark + ")";
        } else if (type === 1) {
          // ASA: BC=EF, ∠B=∠E=a1, ∠C=∠F=a2 → ∠D=a3
          qText = "그림의 두 삼각형 △ABC와 △DEF에서 선분 BC = 선분 EF이고 ∠B = ∠E = " + a1 + "°, ∠C = ∠F = " + a2 + "°일 때, 두 삼각형의 합동 조건과 ∠D의 크기를 바르게 짝지은 것은?";
          fig = "<svg viewBox='0 0 320 190'>" +
            "<polygon points='26,154 146,154 91,62' fill='none' stroke='currentColor' stroke-width='2'/>" +
            "<line x1='86' y1='148' x2='86' y2='160' stroke='#d73a49' stroke-width='2.2'/>" +
            "<text x='91' y='52' font-size='14' text-anchor='middle' fill='currentColor'>A</text>" +
            "<text x='14' y='162' font-size='14' fill='currentColor'>B</text>" +
            "<text x='150' y='162' font-size='14' fill='currentColor'>C</text>" +
            "<text x='42' y='146' font-size='14' fill='#1f6feb'>" + a1 + "°</text>" +
            "<text x='106' y='146' font-size='14' fill='#d73a49'>" + a2 + "°</text>" +
            "<polygon points='176,154 296,154 241,62' fill='none' stroke='currentColor' stroke-width='2'/>" +
            "<line x1='236' y1='148' x2='236' y2='160' stroke='#d73a49' stroke-width='2.2'/>" +
            "<text x='241' y='52' font-size='14' text-anchor='middle' fill='#1f6feb'>D</text>" +
            "<text x='164' y='162' font-size='14' fill='currentColor'>E</text>" +
            "<text x='300' y='162' font-size='14' fill='currentColor'>F</text>" +
            "<text x='192' y='146' font-size='14' fill='#1f6feb'>" + a1 + "°</text>" +
            "<text x='256' y='146' font-size='14' fill='#d73a49'>" + a2 + "°</text>" +
            "<text x='236' y='92' font-size='15' fill='#1f6feb'>?</text>" +
            "</svg>";
          step1 = "△ABC와 △DEF에서 BC = EF이고 그 양 끝각인 ∠B = ∠E = " + a1 + "°, ∠C = ∠F = " + a2 + "°이므로 △ABC ≡ △DEF(ASA 합동)이다.";
          step2 = "△DEF에서 ∠D = 180° − (" + a1 + "° + " + a2 + "°) = " + a3 + "°이다. (정답 " + m.mark + ")";
        } else {
          // SSS: AB=DE, BC=EF, CA=FD, ∠A=a1, ∠B=a2 → ∠F=a3
          qText = "그림의 두 삼각형 △ABC와 △DEF에서 선분 AB = 선분 DE, 선분 BC = 선분 EF, 선분 CA = 선분 FD이고 ∠A = " + a1 + "°, ∠B = " + a2 + "°일 때, 두 삼각형의 합동 조건과 ∠F의 크기를 바르게 짝지은 것은?";
          fig = "<svg viewBox='0 0 320 190'>" +
            "<polygon points='26,154 146,154 91,62' fill='none' stroke='currentColor' stroke-width='2'/>" +
            "<line x1='54' y1='103' x2='64' y2='111' stroke='#1f6feb' stroke-width='2'/>" +
            "<line x1='83' y1='148' x2='83' y2='160' stroke='#d73a49' stroke-width='2'/>" +
            "<line x1='89' y1='148' x2='89' y2='160' stroke='#d73a49' stroke-width='2'/>" +
            "<line x1='110' y1='100' x2='120' y2='94' stroke='currentColor' stroke-width='1.8'/>" +
            "<line x1='113' y1='105' x2='123' y2='99' stroke='currentColor' stroke-width='1.8'/>" +
            "<line x1='116' y1='110' x2='126' y2='104' stroke='currentColor' stroke-width='1.8'/>" +
            "<text x='91' y='52' font-size='14' text-anchor='middle' fill='currentColor'>A</text>" +
            "<text x='14' y='162' font-size='14' fill='currentColor'>B</text>" +
            "<text x='150' y='162' font-size='14' fill='currentColor'>C</text>" +
            "<text x='78' y='92' font-size='14' fill='currentColor'>" + a1 + "°</text>" +
            "<text x='44' y='146' font-size='14' fill='#1f6feb'>" + a2 + "°</text>" +
            "<polygon points='176,154 296,154 241,62' fill='none' stroke='currentColor' stroke-width='2'/>" +
            "<line x1='204' y1='103' x2='214' y2='111' stroke='#1f6feb' stroke-width='2'/>" +
            "<line x1='233' y1='148' x2='233' y2='160' stroke='#d73a49' stroke-width='2'/>" +
            "<line x1='239' y1='148' x2='239' y2='160' stroke='#d73a49' stroke-width='2'/>" +
            "<line x1='260' y1='100' x2='270' y2='94' stroke='currentColor' stroke-width='1.8'/>" +
            "<line x1='263' y1='105' x2='273' y2='99' stroke='currentColor' stroke-width='1.8'/>" +
            "<line x1='266' y1='110' x2='276' y2='104' stroke='currentColor' stroke-width='1.8'/>" +
            "<text x='241' y='52' font-size='14' text-anchor='middle' fill='currentColor'>D</text>" +
            "<text x='164' y='162' font-size='14' fill='currentColor'>E</text>" +
            "<text x='300' y='162' font-size='14' fill='#1f6feb'>F</text>" +
            "<text x='264' y='146' font-size='15' fill='#1f6feb'>?</text>" +
            "</svg>";
          step1 = "△ABC와 △DEF에서 세 쌍의 대응변의 길이가 각각 같으므로 △ABC ≡ △DEF(SSS 합동)이다.";
          step2 = "△ABC에서 ∠C = 180° − (" + a1 + "° + " + a2 + "°) = " + a3 + "°이고, 합동인 두 삼각형의 대응각의 크기는 같으므로 ∠F = ∠C = " + a3 + "°이다. (정답 " + m.mark + ")";
        }

        return {
          q: qText,
          figure: fig,
          choices: m.choices,
          answer: m.answer,
          steps: [step1, step2],
          figureSol: null
        };
      }
    },

    // [u2-t3-L2] p 4~15 × q 3~15 × r (삼각형 부등식 만족) × 질문 2종 → 약 2200개
    {
      id: "u2-t3-L2",
      unit: 2,
      topic: "삼각형의 합동 조건",
      level: 2,
      gen: function (R) {
        var p = 6, q = 5, r = 7;
        for (var t = 0; t < 100; t++) {
          var tp = R.int(4, 15);
          var tq = R.int(3, 15);
          if (tp === tq) continue;
          var rLo = Math.abs(tp - tq) + 1;
          var rHi = Math.min(18, tp + tq - 1);
          if (rLo > rHi) continue;
          var tr = R.int(rLo, rHi);
          if (tr === tp || tr === tq) continue;
          p = tp; q = tq; r = tr; break;
        }
        var ask = R.int(0, 1); // 0: AD + AB, 1: △ODC의 둘레
        var ans = ask === 0 ? (2 * q + r) : (p + q + r);
        var distractors = ask === 0
          ? posOnly([q + r, 2 * p + r, p + q + r, 2 * q + p, ans + 2, ans - 2])
          : posOnly([2 * q + r, 2 * p + r, p + r, q + r, 2 * p + q, ans + 2, ans - 2]);
        var m = R.mc(ans, distractors, function (v) { return v + " cm"; });

        var fig = "<svg viewBox='0 0 320 200'>" +
          "<line x1='96' y1='58' x2='96' y2='160' stroke='currentColor' stroke-width='2.2'/>" +
          "<line x1='224' y1='40' x2='224' y2='142' stroke='currentColor' stroke-width='2.2'/>" +
          "<polyline points='91,106 96,114 101,106' fill='none' stroke='#1f6feb' stroke-width='1.8'/>" +
          "<polyline points='219,88 224,96 229,88' fill='none' stroke='#1f6feb' stroke-width='1.8'/>" +
          "<line x1='96' y1='58' x2='224' y2='142' stroke='currentColor' stroke-width='2'/>" +
          "<line x1='96' y1='160' x2='224' y2='40' stroke='currentColor' stroke-width='2'/>" +
          "<line x1='124' y1='126' x2='132' y2='134' stroke='#d73a49' stroke-width='2'/>" +
          "<line x1='188' y1='66' x2='196' y2='74' stroke='#d73a49' stroke-width='2'/>" +
          "<circle cx='160' cy='100' r='3.5' fill='currentColor'/>" +
          "<text x='80' y='56' font-size='14' fill='currentColor'>A</text>" +
          "<text x='80' y='172' font-size='14' fill='currentColor'>B</text>" +
          "<text x='230' y='38' font-size='14' fill='currentColor'>C</text>" +
          "<text x='230' y='152' font-size='14' fill='currentColor'>D</text>" +
          "<text x='156' y='88' font-size='14' fill='currentColor'>O</text>" +
          "<text x='124' y='72' font-size='14' fill='#1f6feb'>" + q + " cm</text>" +
          "<text x='108' y='156' font-size='14' fill='#d73a49'>" + p + " cm</text>" +
          "<text x='172' y='56' font-size='14' fill='#d73a49'>" + p + " cm</text>" +
          "<text x='234' y='96' font-size='14' fill='#1f6feb'>" + r + " cm</text>" +
          "</svg>";

        var qAsk = ask === 0 ? "선분 AD + 선분 AB의 길이는?" : "△ODC의 둘레의 길이는?";
        var step3 = ask === 0
          ? "대응변의 길이가 같으므로 OD = OA = " + q + " cm, AB = CD = " + r + " cm이다. 따라서 AD = OA + OD = " + (2 * q) + " cm이므로 AD + AB = " + (2 * q) + " + " + r + " = " + ans + " cm이다. (정답 " + m.mark + ")"
          : "대응변의 길이가 같으므로 OD = OA = " + q + " cm이다. 따라서 △ODC의 둘레의 길이는 OC + OD + CD = " + p + " + " + q + " + " + r + " = " + ans + " cm이다. (정답 " + m.mark + ")";

        return {
          q: "그림에서 AB ∥ CD이고 두 선분 AD, BC가 점 O에서 만난다. 선분 OB = 선분 OC = " + p + " cm, 선분 OA = " + q + " cm, 선분 CD = " + r + " cm일 때, " + qAsk,
          figure: fig,
          choices: m.choices,
          answer: m.answer,
          steps: [
            "△OAB와 △ODC에서 AB ∥ CD이므로 엇각의 성질에 의해 ∠ABO = ∠DCO이고, 맞꼭지각이므로 ∠AOB = ∠DOC이다.",
            "또한 OB = OC = " + p + " cm이므로 한 변의 길이와 그 양 끝각의 크기가 각각 같아 △OAB ≡ △ODC(ASA 합동)이다.",
            step3
          ],
          figureSol: null
        };
      }
    },

    // [u2-t3-L3] a 7~45 × b (ceil(0.42a)~a-2) × 질문모드 3종 → 약 1600개
    {
      id: "u2-t3-L3",
      unit: 2,
      topic: "삼각형의 합동 조건",
      level: 3,
      gen: function (R) {
        var a = R.int(7, 45);
        var bMin = Math.ceil(0.42 * a);
        var bMax = a - 2;
        var b = R.int(Math.min(bMin, bMax), bMax);
        var c = a + b;
        var mode = R.int(0, 2); // 0: AC 구하기, 1: BD 구하기, 2: AB 구하기

        var ans, distractors, qText, lblAB, lblBD, lblAC, stepEnd;
        if (mode === 0) {
          ans = c;
          distractors = posOnly([a + 2 * b, 2 * a - b, 2 * a, c + 2, c - 2, 2 * b]);
          qText = "그림의 △ABC에서 선분 AD는 ∠A의 이등분선이고 ∠B = 2∠C이다. 선분 AB = " + a + " cm, 선분 BD = " + b + " cm일 때, 선분 AC의 길이는?";
          lblAB = a + " cm"; lblBD = b + " cm"; lblAC = "?";
          stepEnd = "△DEC에서 ∠EDC = 180° − x − (180° − 2x) = x = ∠C이므로 △DEC는 DE = EC인 이등변삼각형이다. 따라서 EC = DE = " + b + " cm이고 AC = AE + EC = " + a + " + " + b + " = " + ans + " cm이다. (정답 " + "{M}" + ")";
        } else if (mode === 1) {
          ans = b;
          distractors = posOnly([c - 2 * b, a - b, Math.floor(c / 2), b + 2, b - 2, a]);
          qText = "그림의 △ABC에서 선분 AD는 ∠A의 이등분선이고 ∠B = 2∠C이다. 선분 AB = " + a + " cm, 선분 AC = " + c + " cm일 때, 선분 BD의 길이는?";
          lblAB = a + " cm"; lblBD = "?"; lblAC = c + " cm";
          stepEnd = "△DEC에서 ∠EDC = 180° − x − (180° − 2x) = x = ∠C이므로 △DEC는 DE = EC인 이등변삼각형이다. 따라서 BD = DE = EC = AC − AE = " + c + " − " + a + " = " + ans + " cm이다. (정답 " + "{M}" + ")";
        } else {
          ans = a;
          distractors = posOnly([c - 2 * b, c + b, Math.floor(c / 2), a + 2, a - 2, 2 * b]);
          qText = "그림의 △ABC에서 선분 AD는 ∠A의 이등분선이고 ∠B = 2∠C이다. 선분 BD = " + b + " cm, 선분 AC = " + c + " cm일 때, 선분 AB의 길이는?";
          lblAB = "?"; lblBD = b + " cm"; lblAC = c + " cm";
          stepEnd = "△DEC에서 ∠EDC = 180° − x − (180° − 2x) = x = ∠C이므로 △DEC는 DE = EC = BD = " + b + " cm인 이등변삼각형이다. 따라서 AB = AE = AC − EC = " + c + " − " + b + " = " + ans + " cm이다. (정답 " + "{M}" + ")";
        }
        var m = R.mc(ans, distractors, function (v) { return v + " cm"; });
        stepEnd = stepEnd.replace("{M}", m.mark);

        var fig = "<svg viewBox='0 0 320 200'>" +
          "<polygon points='45,165 275,165 101,60' fill='none' stroke='currentColor' stroke-width='2.2'/>" +
          "<line x1='101' y1='60' x2='130' y2='165' stroke='#1f6feb' stroke-width='2'/>" +
          "<circle cx='96' cy='86' r='2.5' fill='#1f6feb'/>" +
          "<circle cx='116' cy='84' r='2.5' fill='#1f6feb'/>" +
          "<path d='M75,165 A30,30 0 0,0 59,138' fill='none' stroke='#d73a49' stroke-width='1.8'/>" +
          "<path d='M70,165 A25,25 0 0,0 57,143' fill='none' stroke='#d73a49' stroke-width='1.8'/>" +
          "<path d='M240,165 A35,35 0 0,1 245,147' fill='none' stroke='#d73a49' stroke-width='1.8'/>" +
          "<text x='101' y='48' font-size='14' text-anchor='middle' fill='currentColor'>A</text>" +
          "<text x='32' y='175' font-size='14' fill='currentColor'>B</text>" +
          "<text x='280' y='175' font-size='14' fill='currentColor'>C</text>" +
          "<text x='130' y='184' font-size='14' text-anchor='middle' fill='#1f6feb'>D</text>" +
          "<text x='30' y='108' font-size='14' fill='" + (mode === 2 ? "#1f6feb" : "currentColor") + "'>" + lblAB + "</text>" +
          "<text x='88' y='184' font-size='14' text-anchor='middle' fill='" + (mode === 1 ? "#1f6feb" : "currentColor") + "'>" + lblBD + "</text>" +
          "<text x='204' y='100' font-size='15' fill='" + (mode === 0 ? "#1f6feb" : "currentColor") + "'>" + lblAC + "</text>" +
          "</svg>";

        var figSol = "<svg viewBox='0 0 320 205'>" +
          "<polygon points='45,165 275,165 101,60' fill='none' stroke='currentColor' stroke-width='2'/>" +
          "<polygon points='45,165 130,165 101,60' fill='#1f6feb' fill-opacity='0.1' stroke='none'/>" +
          "<polygon points='101,60 130,165 202,121' fill='#1f6feb' fill-opacity='0.1' stroke='none'/>" +
          "<line x1='101' y1='60' x2='130' y2='165' stroke='#1f6feb' stroke-width='2'/>" +
          "<line x1='130' y1='165' x2='202' y2='121' stroke='#d73a49' stroke-width='2.4' stroke-dasharray='6,3'/>" +
          "<circle cx='202' cy='121' r='3.5' fill='#d73a49'/>" +
          "<text x='101' y='48' font-size='14' text-anchor='middle' fill='currentColor'>A</text>" +
          "<text x='32' y='175' font-size='14' fill='currentColor'>B</text>" +
          "<text x='280' y='175' font-size='14' fill='currentColor'>C</text>" +
          "<text x='130' y='184' font-size='14' text-anchor='middle' fill='currentColor'>D</text>" +
          "<text x='212' y='116' font-size='14' fill='#d73a49'>E</text>" +
          "<text x='152' y='82' font-size='14' fill='#1f6feb'>" + a + " cm</text>" +
          "<text x='244' y='138' font-size='14' fill='#d73a49'>" + b + " cm</text>" +
          "<text x='166' y='158' font-size='14' fill='#d73a49'>" + b + " cm</text>" +
          "<text x='62' y='156' font-size='14' fill='#1f6feb'>2x</text>" +
          "<text x='236' y='158' font-size='14' fill='#d73a49'>x</text>" +
          "<text x='180' y='124' font-size='14' fill='#1f6feb'>2x</text>" +
          "</svg>";

        return {
          q: qText,
          figure: fig,
          choices: m.choices,
          answer: m.answer,
          steps: [
            "변 AC 위에 AE = AB가 되도록 점 E를 잡고 보조선 DE를 긋는다.",
            "△ABD와 △AED에서 AB = AE, ∠BAD = ∠EAD(각의 이등분선), AD는 공통이므로 △ABD ≡ △AED(SAS 합동)이다.",
            "합동에 의해 DE = BD이고 ∠AED = ∠B이다. ∠C = x라 하면 ∠B = 2x이므로 ∠AED = 2x이고, 평각에서 ∠DEC = 180° − 2x이다.",
            stepEnd
          ],
          figureSol: figSol
        };
      }
    },

    // [u2-t4-L1] ∠ACD = d 25~75 × ∠EAC = a (비율조건 만족) → 약 1200개
    {
      id: "u2-t4-L1",
      unit: 2,
      topic: "삼각형의 합동 활용",
      level: 1,
      gen: function (R) {
        var d = R.int(25, 75);
        var rem = 120 - d; // ∠EAC + ∠AEC
        var aMin = Math.max(10, Math.round(rem * 0.25));
        var aMax = Math.min(rem - 10, Math.round(rem * 0.75));
        var a = R.int(aMin, aMax);
        if (a * 2 === rem) a = a + 1 <= aMax ? a + 1 : a - 1;
        var ans = rem - a;
        var angC = 60 + d;

        var distractors = posOnly([a, d, 60, Math.abs(60 - a), 180 - angC, ans + 10, ans - 10]);
        var m = R.mc(ans, distractors, function (v) { return v + "°"; });

        var ratio = Math.sin(a * DEG) / Math.sin(ans * DEG);
        var s1 = ratio <= 1 ? 92 : r1(92 / ratio);
        var s2 = ratio <= 1 ? r1(92 * ratio) : 92;
        if (s1 < 44) s1 = 44;
        if (s2 < 44) s2 = 44;

        var cx = 160, cy = 152;
        var bx = r1(cx - s1), by = cy;
        var ax = r1(cx - 0.5 * s1), ay = r1(cy - 0.866 * s1);
        var radD = (120 - d) * DEG, radE = (60 - d) * DEG;
        var dx = r1(cx + s2 * Math.cos(radD)), dy = r1(cy - s2 * Math.sin(radD));
        var ex = r1(cx + s2 * Math.cos(radE)), ey = r1(cy - s2 * Math.sin(radE));

        var arcR = 24;
        var arc1x = r1(cx + arcR * Math.cos(120 * DEG)), arc1y = r1(cy - arcR * Math.sin(120 * DEG));
        var arc2x = r1(cx + arcR * Math.cos(radD)), arc2y = r1(cy - arcR * Math.sin(radD));
        var dMid = (120 - d / 2) * DEG;
        var dlx = r1(cx + 38 * Math.cos(dMid)), dly = r1(cy - 38 * Math.sin(dMid));
        var aPos = bisectPt(ax, ay, cx, cy, ex, ey, 34);
        var xPos = bisectPt(dx, dy, cx, cy, bx, by, 30);

        var baseLine = d === 60
          ? "<line x1='24' y1='152' x2='296' y2='152' stroke='currentColor' stroke-width='1.5' stroke-dasharray='4,3'/>"
          : "";
        var dArc = d === 60
          ? ""
          : "<path d='M" + arc1x + "," + arc1y + " A" + arcR + "," + arcR + " 0 0,1 " + arc2x + "," + arc2y + "' fill='#1f6feb' fill-opacity='0.14' stroke='#1f6feb' stroke-width='1.6'/>" +
            "<text x='" + dlx + "' y='" + r1(dly + 5) + "' font-size='14' text-anchor='middle' fill='currentColor'>" + d + "°</text>";

        var fig = "<svg viewBox='0 0 320 205'>" + baseLine +
          "<polygon points='" + bx + "," + by + " " + cx + "," + cy + " " + ax + "," + ay + "' fill='#1f6feb' fill-opacity='0.07' stroke='currentColor' stroke-width='2'/>" +
          "<polygon points='" + cx + "," + cy + " " + ex + "," + ey + " " + dx + "," + dy + "' fill='#1f6feb' fill-opacity='0.07' stroke='currentColor' stroke-width='2'/>" +
          "<line x1='" + ax + "' y1='" + ay + "' x2='" + ex + "' y2='" + ey + "' stroke='#1f6feb' stroke-width='2'/>" +
          "<line x1='" + bx + "' y1='" + by + "' x2='" + dx + "' y2='" + dy + "' stroke='#d73a49' stroke-width='2'/>" +
          dArc +
          "<text x='" + ax + "' y='" + r1(Math.max(18, ay - 10)) + "' font-size='14' text-anchor='middle' fill='currentColor'>A</text>" +
          "<text x='" + r1(bx - 12) + "' y='" + r1(by + 16) + "' font-size='14' fill='currentColor'>B</text>" +
          "<text x='" + cx + "' y='" + r1(cy + 20) + "' font-size='14' text-anchor='middle' fill='currentColor'>C</text>" +
          "<text x='" + r1(dx + 8) + "' y='" + r1(Math.max(18, dy - 6)) + "' font-size='14' fill='currentColor'>D</text>" +
          "<text x='" + r1(ex + 10) + "' y='" + r1(ey + 14) + "' font-size='14' fill='currentColor'>E</text>" +
          "<text x='" + aPos[0] + "' y='" + r1(aPos[1] + 5) + "' font-size='14' text-anchor='middle' fill='#1f6feb'>" + a + "°</text>" +
          "<text x='" + xPos[0] + "' y='" + r1(xPos[1] + 5) + "' font-size='15' text-anchor='middle' fill='#d73a49'>x</text>" +
          "</svg>";

        var qText = d === 60
          ? "그림과 같이 한 직선 위에 세 점 B, C, E가 놓여 있고, 선분 BC와 선분 CE를 각각 한 변으로 하는 두 정삼각형 △ABC와 △DCE를 그렸다. ∠EAC = " + a + "°일 때, ∠BDC의 크기는?"
          : "그림과 같이 꼭짓점 C를 공유하는 두 정삼각형 △ABC와 △DCE에서 ∠ACD = " + d + "°이다. ∠EAC = " + a + "°일 때, ∠BDC의 크기는?";

        var angleStep = d === 60
          ? "∠ACE = 180° − 60° = 120° = ∠BCD"
          : "∠ACE = 60° + " + d + "° = " + angC + "° = ∠BCD";

        return {
          q: qText,
          figure: fig,
          choices: m.choices,
          answer: m.answer,
          steps: [
            "△ACE와 △BCD에서 AC = BC, CE = CD이고 " + angleStep + "이므로 △ACE ≡ △BCD(SAS 합동)이다.",
            "△ACE에서 ∠AEC = 180° − (" + angC + "° + " + a + "°) = " + ans + "°이고, 합동인 두 삼각형의 대응각이 같으므로 ∠BDC = ∠AEC = " + ans + "°이다. (정답 " + m.mark + ")"
          ],
          figureSol: null
        };
      }
    },

    // [u2-t4-L2] (a, b) 3~26 홀짝동일·비율≤3 (약 230쌍) × 질문 2종 → 약 460개
    {
      id: "u2-t4-L2",
      unit: 2,
      topic: "삼각형의 합동 활용",
      level: 2,
      gen: function (R) {
        var a = 4, b = 6;
        for (var t = 0; t < 100; t++) {
          var ta = R.int(3, 26), tb = R.int(3, 26);
          if (ta === tb || (ta + tb) % 2 !== 0) continue;
          if (Math.max(ta, tb) > 3 * Math.min(ta, tb)) continue;
          a = ta; b = tb; break;
        }
        var ask = R.int(0, 1); // 0: 사다리꼴 AEFC 넓이, 1: △ABC 넓이
        var sum = a + b;
        var trapArea = (sum * sum) / 2;
        var triArea = (a * a + b * b) / 2;
        var ans = ask === 0 ? trapArea : triArea;

        var distractors = ask === 0
          ? posOnly([sum * sum, a * b, triArea, sum * a, sum * b, ans + 8, ans - 8])
          : posOnly([trapArea, a * b, a * a + b * b, trapArea - Math.floor((a * b) / 2), ans + 6, ans - 6]);
        var m = R.mc(ans, distractors, function (v) { return v + " cm²"; });

        var k = 132 / sum;
        var ex = 88, ey = 175;
        var bx = r1(ex + b * k), by = ey;
        var fx = r1(ex + sum * k), fy = ey;
        var ax = ex, ay = r1(ey - a * k);
        var cx = fx, cy = r1(ey - b * k);
        var dx = r1(ex + a * k), dy = r1(ey - sum * k);

        var shade = ask === 0
          ? "<polygon points='" + ax + "," + ay + " " + ex + "," + ey + " " + fx + "," + fy + " " + cx + "," + cy + "' fill='#1f6feb' fill-opacity='0.1' stroke='none'/>"
          : "<polygon points='" + ax + "," + ay + " " + bx + "," + by + " " + cx + "," + cy + "' fill='#1f6feb' fill-opacity='0.14' stroke='none'/>";

        var fig = "<svg viewBox='0 0 320 205'>" + shade +
          "<line x1='30' y1='175' x2='290' y2='175' stroke='currentColor' stroke-width='2'/>" +
          "<polygon points='" + ax + "," + ay + " " + bx + "," + by + " " + cx + "," + cy + " " + dx + "," + dy + "' fill='none' stroke='currentColor' stroke-width='2.2'/>" +
          "<line x1='" + ax + "' y1='" + ay + "' x2='" + ex + "' y2='" + ey + "' stroke='#1f6feb' stroke-width='2'/>" +
          "<line x1='" + cx + "' y1='" + cy + "' x2='" + fx + "' y2='" + fy + "' stroke='#1f6feb' stroke-width='2'/>" +
          "<line x1='" + ax + "' y1='" + ay + "' x2='" + cx + "' y2='" + cy + "' stroke='currentColor' stroke-width='1.5' stroke-dasharray='5,4'/>" +
          "<polyline points='" + ex + ",163 " + (ex + 12) + ",163 " + (ex + 12) + ",175' fill='none' stroke='currentColor' stroke-width='1.5'/>" +
          "<polyline points='" + r1(fx - 12) + ",175 " + r1(fx - 12) + ",163 " + fx + ",163' fill='none' stroke='currentColor' stroke-width='1.5'/>" +
          "<text x='294' y='180' font-size='14' fill='currentColor'>l</text>" +
          "<text x='" + (ax - 16) + "' y='" + r1(ay + 2) + "' font-size='14' fill='currentColor'>A</text>" +
          "<text x='" + bx + "' y='194' font-size='14' text-anchor='middle' fill='currentColor'>B</text>" +
          "<text x='" + r1(cx + 8) + "' y='" + r1(cy + 2) + "' font-size='14' fill='currentColor'>C</text>" +
          "<text x='" + dx + "' y='" + r1(Math.max(18, dy - 10)) + "' font-size='14' text-anchor='middle' fill='currentColor'>D</text>" +
          "<text x='" + ex + "' y='194' font-size='14' text-anchor='middle' fill='currentColor'>E</text>" +
          "<text x='" + fx + "' y='194' font-size='14' text-anchor='middle' fill='currentColor'>F</text>" +
          "<text x='42' y='" + r1((ay + ey) / 2 + 5) + "' font-size='14' fill='#1f6feb'>" + a + " cm</text>" +
          "<text x='" + r1(fx + 8) + "' y='" + r1((cy + ey) / 2 + 5) + "' font-size='14' fill='#1f6feb'>" + b + " cm</text>" +
          "</svg>";

        var qAsk = ask === 0 ? "사다리꼴 AEFC의 넓이는?" : "△ABC의 넓이는?";
        var step3 = ask === 0
          ? "사다리꼴 AEFC에서 평행한 두 변의 길이는 AE = " + a + " cm, CF = " + b + " cm이고 높이는 EF = BE + BF = " + b + " + " + a + " = " + sum + " cm이므로, 넓이는 (" + a + " + " + b + ") × " + sum + " ÷ 2 = " + ans + " cm²이다. (정답 " + m.mark + ")"
          : "사다리꼴 AEFC의 넓이는 (" + a + " + " + b + ") × " + sum + " ÷ 2 = " + trapArea + " cm²이고, 두 직각삼각형 △ABE와 △BCF의 넓이의 합은 (" + a + " × " + b + " ÷ 2) × 2 = " + (a * b) + " cm²이다. 따라서 △ABC의 넓이는 " + trapArea + " − " + (a * b) + " = " + ans + " cm²이다. (정답 " + m.mark + ")";

        return {
          q: "그림과 같이 정사각형 ABCD의 꼭짓점 B를 지나는 직선 l에 두 꼭짓점 A, C에서 수선을 내려 그 발을 각각 E, F라 하자. 선분 AE = " + a + " cm, 선분 CF = " + b + " cm일 때, " + qAsk,
          figure: fig,
          choices: m.choices,
          answer: m.answer,
          steps: [
            "△ABE와 △BCF에서 AB = BC이고 ∠AEB = ∠BFC = 90°이다. ∠ABE = x라 하면 ∠BAE = 90° − x이고, 평각에서 ∠CBF = 180° − 90° − x = 90° − x = ∠BAE이며 ∠BCF = x = ∠ABE이다.",
            "따라서 △ABE ≡ △BCF(ASA 합동)이므로 BE = CF = " + b + " cm, BF = AE = " + a + " cm이다.",
            step3
          ],
          figureSol: null
        };
      }
    },

    // [u2-t4-L3] 한 변 s 6~28 (23개) × ∠BAE α 14~34 (19개) × 질문 2종 → 874개
    {
      id: "u2-t4-L3",
      unit: 2,
      topic: "삼각형의 합동 활용",
      level: 3,
      gen: function (R) {
        var s = R.int(6, 28);
        var alphas = [];
        for (var al = 14; al <= 34; al++) {
          if (al !== 22 && al !== 23) alphas.push(al);
        }
        var alpha = R.pick(alphas);
        var beta = 45 - alpha; // ∠DAF
        var ask = R.int(0, 1); // 0: 둘레 + ∠AEF, 1: 둘레 + ∠AFE
        var peri = 2 * s;
        var angAns = ask === 0 ? (90 - alpha) : (45 + alpha);
        var ans = peri + angAns;

        var distractors = ask === 0
          ? posOnly([peri + 45 + alpha, s + angAns, peri + 90 - 2 * alpha, peri + alpha, peri + beta, ans + 10, ans - 10])
          : posOnly([peri + 90 - alpha, s + angAns, peri + beta, peri + 90 - 2 * alpha, peri + 2 * alpha, ans + 10, ans - 10]);
        var m = R.mc(ans, distractors);

        var L = 120, ax = 120, ay = 35;
        var ex = r1(ax + L * Math.tan(alpha * DEG)), ey = ay + L;
        var fx = ax + L, fy = r1(ay + L * Math.tan(beta * DEG));
        var gx = r1(ax - L * Math.tan(beta * DEG)), gy = ay + L;

        var arcR = 38, arcR2 = 58;
        var rE = Math.atan2(ey - ay, ex - ax);
        var rF = Math.atan2(fy - ay, fx - ax);
        var eArcX = r1(ax + arcR * Math.cos(rE)), eArcY = r1(ay + arcR * Math.sin(rE));
        var fArcX = r1(ax + arcR * Math.cos(rF)), fArcY = r1(ay + arcR * Math.sin(rF));
        var bArcX = ax, bArcY = ay + arcR2;
        var e2ArcX = r1(ax + arcR2 * Math.cos(rE)), e2ArcY = r1(ay + arcR2 * Math.sin(rE));
        var p45 = bisectPt(ax, ay, ex, ey, fx, fy, 52);
        var pAlX = r1(120 + (ex - 120) * 0.45);

        var fig = "<svg viewBox='0 0 320 202'>" +
          "<polygon points='" + ex + "," + ey + " 240,155 " + fx + "," + fy + "' fill='#1f6feb' fill-opacity='0.14' stroke='none'/>" +
          "<rect x='120' y='35' width='120' height='120' fill='none' stroke='currentColor' stroke-width='2.2'/>" +
          "<line x1='120' y1='35' x2='" + ex + "' y2='" + ey + "' stroke='currentColor' stroke-width='2'/>" +
          "<line x1='120' y1='35' x2='" + fx + "' y2='" + fy + "' stroke='currentColor' stroke-width='2'/>" +
          "<line x1='" + ex + "' y1='" + ey + "' x2='" + fx + "' y2='" + fy + "' stroke='#1f6feb' stroke-width='2.2'/>" +
          "<path d='M" + eArcX + "," + eArcY + " A" + arcR + "," + arcR + " 0 0,0 " + fArcX + "," + fArcY + "' fill='#1f6feb' fill-opacity='0.16' stroke='#1f6feb' stroke-width='1.8'/>" +
          "<path d='M" + bArcX + "," + bArcY + " A" + arcR2 + "," + arcR2 + " 0 0,0 " + e2ArcX + "," + e2ArcY + "' fill='none' stroke='#d73a49' stroke-width='1.6'/>" +
          "<text x='106' y='34' font-size='14' fill='currentColor'>A</text>" +
          "<text x='106' y='168' font-size='14' fill='currentColor'>B</text>" +
          "<text x='246' y='168' font-size='14' fill='currentColor'>C</text>" +
          "<text x='246' y='34' font-size='14' fill='currentColor'>D</text>" +
          "<text x='" + ex + "' y='175' font-size='14' text-anchor='middle' fill='#1f6feb'>E</text>" +
          "<text x='250' y='" + r1(fy + 5) + "' font-size='14' fill='#1f6feb'>F</text>" +
          "<text x='68' y='100' font-size='14' fill='currentColor'>" + s + " cm</text>" +
          "<text x='" + p45[0] + "' y='" + r1(p45[1] + 5) + "' font-size='14' text-anchor='middle' fill='#1f6feb'>45°</text>" +
          "<text x='" + pAlX + "' y='146' font-size='14' text-anchor='middle' fill='#d73a49'>" + alpha + "°</text>" +
          "</svg>";

        var figSol = "<svg viewBox='0 0 320 205'>" +
          "<polygon points='" + gx + "," + gy + " 120,155 120,35' fill='#d73a49' fill-opacity='0.12' stroke='none'/>" +
          "<polygon points='120,35 240,35 " + fx + "," + fy + "' fill='#d73a49' fill-opacity='0.12' stroke='none'/>" +
          "<rect x='120' y='35' width='120' height='120' fill='none' stroke='currentColor' stroke-width='2'/>" +
          "<line x1='" + gx + "' y1='155' x2='120' y2='155' stroke='#d73a49' stroke-width='2.2' stroke-dasharray='5,3'/>" +
          "<line x1='120' y1='35' x2='" + gx + "' y2='155' stroke='#d73a49' stroke-width='2.2' stroke-dasharray='5,3'/>" +
          "<line x1='120' y1='35' x2='" + ex + "' y2='" + ey + "' stroke='#1f6feb' stroke-width='2'/>" +
          "<line x1='120' y1='35' x2='" + fx + "' y2='" + fy + "' stroke='#1f6feb' stroke-width='2'/>" +
          "<line x1='" + ex + "' y1='" + ey + "' x2='" + fx + "' y2='" + fy + "' stroke='#1f6feb' stroke-width='2.2'/>" +
          "<text x='118' y='26' font-size='14' text-anchor='middle' fill='currentColor'>A</text>" +
          "<text x='120' y='174' font-size='14' text-anchor='middle' fill='currentColor'>B</text>" +
          "<text x='246' y='168' font-size='14' fill='currentColor'>C</text>" +
          "<text x='246' y='34' font-size='14' fill='currentColor'>D</text>" +
          "<text x='" + ex + "' y='174' font-size='14' text-anchor='middle' fill='#1f6feb'>E</text>" +
          "<text x='250' y='" + r1(fy + 5) + "' font-size='14' fill='#1f6feb'>F</text>" +
          "<text x='" + r1(Math.max(14, gx - 8)) + "' y='174' font-size='14' fill='#d73a49'>G</text>" +
          "<text x='" + r1((gx + 120) / 2) + "' y='146' font-size='14' text-anchor='middle' fill='#d73a49'>=DF</text>" +
          "<text x='160' y='196' font-size='14' text-anchor='middle' fill='#d73a49'>△ABG≡△ADF, △GAE≡△FAE → EF=DF+BE</text>" +
          "</svg>";

        var targetAngle = ask === 0 ? "∠AEF" : "∠AFE";
        var stepAngle = ask === 0
          ? "또한 △GAE ≡ △FAE에서 ∠AEF = ∠AEG = ∠AEB = 90° − " + alpha + "° = " + angAns + "°이므로 b = " + angAns + "이다."
          : "또한 ∠DAF = 45° − " + alpha + "° = " + beta + "°이고, △GAE ≡ △FAE와 △ABG ≡ △ADF에서 ∠AFE = ∠AGE = ∠AFD = 90° − " + beta + "° = " + angAns + "°이므로 b = " + angAns + "이다.";

        return {
          q: "그림과 같이 한 변의 길이가 " + s + " cm인 정사각형 ABCD에서 변 BC 위의 점 E와 변 CD 위의 점 F에 대하여 ∠EAF = 45°, ∠BAE = " + alpha + "°이다. △CEF의 둘레의 길이를 a cm, " + targetAngle + "의 크기를 b°라 할 때, a + b의 값은?",
          figure: fig,
          choices: m.choices,
          answer: m.answer,
          steps: [
            "변 CB의 연장선 위에 BG = DF가 되도록 점 G를 잡고 보조선 AG를 긋는다. △ABG와 △ADF에서 AB = AD, BG = DF, ∠ABG = ∠ADF = 90°이므로 △ABG ≡ △ADF(SAS 합동)이다.",
            "합동에 의해 AG = AF, ∠BAG = ∠DAF이고, ∠BAE + ∠DAF = 90° − 45° = 45°이므로 ∠GAE = ∠BAG + ∠BAE = 45° = ∠EAF이다.",
            "△GAE와 △FAE에서 AG = AF, ∠GAE = ∠FAE = 45°, AE는 공통이므로 △GAE ≡ △FAE(SAS 합동)이다. 따라서 EF = GE = BG + BE = DF + BE이므로 △CEF의 둘레는 CE + CF + EF = (BE + CE) + (DF + CF) = BC + CD = " + s + " + " + s + " = " + peri + " cm, 즉 a = " + peri + "이다.",
            stepAngle + " 따라서 a + b = " + peri + " + " + angAns + " = " + ans + "이다. (정답 " + m.mark + ")"
          ],
          figureSol: figSol
        };
      }
    }
  );
})();
