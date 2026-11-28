// 랜덤 문제 엔진: 생성기(gen) + 시드 → 문제 1개. 같은 시드는 항상 같은 문제.
(function () {
  var BANK = globalThis.BANK;
  BANK.generators = [];
  var MARKS = ["①", "②", "③", "④", "⑤"];

  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }

  function makeR(seed) {
    var next = mulberry32(seed);
    var R = {
      rand: next,
      int: function (a, b) { return a + Math.floor(next() * (b - a + 1)); },
      pick: function (arr) { return arr[Math.floor(next() * arr.length)]; },
      shuffle: function (arr) {
        var a = arr.slice();
        for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(next() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
        return a;
      },
      gcd: gcd,
      // 기약분수 문자열: frac(6,4) → "3/2", frac(4,2) → "2"
      frac: function (n, d) { var g = gcd(n, d) || 1; n /= g; d /= g; if (d < 0) { n = -n; d = -d; } return d === 1 ? String(n) : n + "/" + d; },
      // 5지선다: correct 와 오답 후보들 → 중복 제거, 4개 오답 확보, 섞기.
      // fmt: 값→보기 문자열. 숫자 정답이면 후보가 모자랄 때 정답±1,±2.. 로 채운다.
      mc: function (correct, distractors, fmt) {
        fmt = fmt || function (v) { return String(v); };
        var right = fmt(correct), seen = {}, wrong = [];
        seen[right] = true;
        (distractors || []).forEach(function (d) {
          var s = fmt(d);
          if (!seen[s] && wrong.length < 4) { seen[s] = true; wrong.push(s); }
        });
        for (var k = 1; wrong.length < 4 && typeof correct === "number" && k < 50; k++) {
          [correct + k, correct - k].forEach(function (v) {
            var s = fmt(v);
            if (v > 0 && !seen[s] && wrong.length < 4) { seen[s] = true; wrong.push(s); }
          });
        }
        if (wrong.length < 4) throw new Error("오답 후보 부족: " + right);
        var pos = Math.floor(next() * 5);
        var choices = wrong.slice();
        choices.splice(pos, 0, right);
        return { choices: choices, answer: pos, mark: MARKS[pos] };
      }
    };
    return R;
  }

  BANK.make = function (genId, seed) {
    var g = BANK.generators.find(function (x) { return x.id === genId; });
    if (!g) return null;
    seed = seed >>> 0;
    var p = g.gen(makeR(seed * 2654435761 + 1));
    p.id = genId + "#" + seed;
    p.genId = genId; p.seed = seed;
    p.unit = g.unit; p.topic = g.topic; p.level = g.level;
    return p;
  };
  BANK.makeR = makeR; // 테스트용
})();
