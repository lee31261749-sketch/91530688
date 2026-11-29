// 4단원(입체도형의 성질) 랜덤 문제 생성기 (12문항, 문항당 300개 이상 변형)
(function () {
  var BANK = globalThis.BANK;

  // ---------- 공통 유틸리티 ----------
  function r1(x) { return Math.round(x * 10) / 10; }

  function hasBatchim(str) {
    if (!str) return false;
    var ch = str.charAt(str.length - 1);
    var code = ch.charCodeAt(0);
    if (code >= 0xAC00 && code <= 0xD7A3) return (code - 0xAC00) % 28 !== 0;
    if (ch >= "0" && ch <= "9") return "013678".indexOf(ch) >= 0;
    return false;
  }
  function josa(word, withB, withoutB) {
    return word + (hasBatchim(word) ? withB : withoutB);
  }

  var POLY_KO = {
    3: "삼", 4: "사", 5: "오", 6: "육", 7: "칠", 8: "팔", 9: "구", 10: "십"
  };
  function polyPrefix(n) {
    return POLY_KO[n] ? POLY_KO[n] : String(n);
  }
  function solidName(n, kind) {
    return polyPrefix(n) + kind;
  }

  function posInts(arr) {
    var out = [];
    for (var i = 0; i < arr.length; i++) {
      var v = arr[i];
      if (typeof v === "number" && isFinite(v) && v > 0 && Math.floor(v) === v) out.push(v);
    }
    return out;
  }

  function fmtPiFrac(R, num, den, unit) {
    var s = R.frac(num, den);
    if (s.indexOf("/") >= 0) return "(" + s + ")π " + unit;
    return s + "π " + unit;
  }

  function fmtExpr(aC, bC, cC, v1, v2, v3) {
    var terms = [
      { c: aC, v: v1 },
      { c: bC, v: v2 },
      { c: cC, v: v3 }
    ];
    // 양수 항을 먼저 배치하여 첫 항에 음수 부호가 오지 않게 정렬
    var ordered = [];
    for (var i = 0; i < terms.length; i++) if (terms[i].c > 0) ordered.push(terms[i]);
    for (var j = 0; j < terms.length; j++) if (terms[j].c < 0) ordered.push(terms[j]);
    var out = "";
    for (var k = 0; k < ordered.length; k++) {
      var c = ordered[k].c, v = ordered[k].v;
      var absC = Math.abs(c);
      var coeff = absC === 1 ? "" : String(absC);
      if (k === 0) out += coeff + v;
      else out += (c > 0 ? " + " : " − ") + coeff + v;
    }
    return out;
  }

  function fmtExprSub(aC, bC, cC, aV, bV, cV) {
    var terms = [
      { c: aC, v: aV },
      { c: bC, v: bV },
      { c: cC, v: cV }
    ];
    var ordered = [];
    for (var i = 0; i < terms.length; i++) if (terms[i].c > 0) ordered.push(terms[i]);
    for (var j = 0; j < terms.length; j++) if (terms[j].c < 0) ordered.push(terms[j]);
    var out = "";
    for (var k = 0; k < ordered.length; k++) {
      var c = ordered[k].c, v = ordered[k].v;
      var absC = Math.abs(c);
      var piece = absC === 1 ? String(v) : (absC + " × " + v);
      if (k === 0) out += piece;
      else out += (c > 0 ? " + " : " − ") + piece;
    }
    return out;
  }

  // ---------- 3D n각 다면체 SVG 생성기 (각기둥·각뿔·각뿔대) ----------
  function ngonRing(n, cx, cy, rx, ry) {
    var start = (n % 2 === 0) ? 0.28 : Math.PI / 2;
    var angles = [];
    for (var i = 0; i < n; i++) {
      var th = (start + (2 * Math.PI * i) / n) % (2 * Math.PI);
      if (th < 0) th += 2 * Math.PI;
      angles.push(th);
    }
    angles.sort(function (a, b) { return a - b; });
    var pts = [];
    var iLeft = 0, iRight = 0;
    for (var k = 0; k < n; k++) {
      var x = r1(cx + rx * Math.cos(angles[k]));
      var y = r1(cy + ry * Math.sin(angles[k]));
      pts.push({ x: x, y: y, th: angles[k] });
      if (x < pts[iLeft].x) iLeft = k;
      if (x > pts[iRight].x) iRight = k;
    }
    // SVG 좌표계(y 아래)에서 각도 증가 = 시계 방향: iRight → iLeft 구간이 앞쪽
    var isFrontV = [];
    var isFrontE = [];
    for (var m = 0; m < n; m++) { isFrontV.push(false); isFrontE.push(false); }
    var cur = iRight;
    while (true) {
      isFrontV[cur] = true;
      if (cur === iLeft) break;
      isFrontE[cur] = true; // edge (cur -> (cur+1)%n)
      cur = (cur + 1) % n;
    }
    return { pts: pts, isFrontV: isFrontV, isFrontE: isFrontE, iLeft: iLeft, iRight: iRight };
  }

  function svgNgonSolid(n, kind, caption, opts) {
    opts = opts || {};
    var strokeColor = opts.stroke || "currentColor";
    var showApex = !!opts.showApex;
    var cutMode = opts.cutMode || null; // "mid" | "third" | null
    var parts = [];
    parts.push("<svg viewBox='0 0 320 215' fill='none' stroke='" + strokeColor + "' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'>");

    if (kind === "각기둥") {
      var top = ngonRing(n, 160, 56, 66, 20);
      var bot = ngonRing(n, 160, 156, 66, 20);
      var topPts = [];
      for (var i = 0; i < n; i++) topPts.push(top.pts[i].x + "," + top.pts[i].y);
      parts.push("<polygon points='" + topPts.join(" ") + "' fill='#1f6feb' fill-opacity='0.10'/>");
      for (var i = 0; i < n; i++) {
        var j = (i + 1) % n;
        if (bot.isFrontV[i]) {
          parts.push("<line x1='" + top.pts[i].x + "' y1='" + top.pts[i].y + "' x2='" + bot.pts[i].x + "' y2='" + bot.pts[i].y + "'/>");
        }
        if (bot.isFrontE[i]) {
          parts.push("<line x1='" + bot.pts[i].x + "' y1='" + bot.pts[i].y + "' x2='" + bot.pts[j].x + "' y2='" + bot.pts[j].y + "'/>");
        }
      }
      parts.push("<g stroke-dasharray='5 4' stroke-opacity='0.72'>");
      for (var i = 0; i < n; i++) {
        var j = (i + 1) % n;
        if (!bot.isFrontV[i]) {
          parts.push("<line x1='" + top.pts[i].x + "' y1='" + top.pts[i].y + "' x2='" + bot.pts[i].x + "' y2='" + bot.pts[i].y + "'/>");
        }
        if (!bot.isFrontE[i]) {
          parts.push("<line x1='" + bot.pts[i].x + "' y1='" + bot.pts[i].y + "' x2='" + bot.pts[j].x + "' y2='" + bot.pts[j].y + "'/>");
        }
      }
      parts.push("</g>");

      // 절단 표시 (u4-t1-L3용)
      if (cutMode) {
        var frac = cutMode === "mid" ? 0.5 : 0.32;
        // 앞쪽 중앙에 가장 가까운 꼭짓점 2개 선택
        var frontIdx = [];
        for (var i = 0; i < n; i++) if (top.isFrontV[i]) frontIdx.push(i);
        frontIdx.sort(function (a, b) { return top.pts[b].y - top.pts[a].y; });
        var picks = frontIdx.slice(0, Math.min(2, frontIdx.length));
        for (var p = 0; p < picks.length; p++) {
          var idx = picks[p];
          var prev = (idx + n - 1) % n;
          var next = (idx + 1) % n;
          var v0 = top.pts[idx], vp = top.pts[prev], vn = top.pts[next], vb = bot.pts[idx];
          var q1x = r1(v0.x + (vp.x - v0.x) * frac), q1y = r1(v0.y + (vp.y - v0.y) * frac);
          var q2x = r1(v0.x + (vn.x - v0.x) * frac), q2y = r1(v0.y + (vn.y - v0.y) * frac);
          var q3x = r1(v0.x + (vb.x - v0.x) * frac), q3y = r1(v0.y + (vb.y - v0.y) * frac);
          var col = p === 0 ? "#d73a49" : "#1f6feb";
          parts.push("<polygon points='" + q1x + "," + q1y + " " + q2x + "," + q2y + " " + q3x + "," + q3y + "' fill='" + col + "' fill-opacity='0.22' stroke='" + col + "'/>");
          parts.push("<circle cx='" + q1x + "' cy='" + q1y + "' r='3.2' fill='" + col + "' stroke='none'/>");
          parts.push("<circle cx='" + q2x + "' cy='" + q2y + "' r='3.2' fill='" + col + "' stroke='none'/>");
          parts.push("<circle cx='" + q3x + "' cy='" + q3y + "' r='3.2' fill='" + col + "' stroke='none'/>");
        }
      }
    } else if (kind === "각뿔") {
      var apexX = 160, apexY = 26;
      var bot = ngonRing(n, 160, 158, 72, 22);
      // 앞면 1~2개 연한 음영
      var frontList = [];
      var cur = bot.iRight;
      while (true) {
        frontList.push(cur);
        if (cur === bot.iLeft) break;
        cur = (cur + 1) % n;
      }
      if (frontList.length >= 2) {
        var p0 = bot.pts[frontList[0]], p1 = bot.pts[frontList[1]];
        parts.push("<polygon points='" + apexX + "," + apexY + " " + p0.x + "," + p0.y + " " + p1.x + "," + p1.y + "' fill='#1f6feb' fill-opacity='0.10' stroke='none'/>");
      }
      for (var i = 0; i < n; i++) {
        var j = (i + 1) % n;
        if (bot.isFrontV[i]) {
          parts.push("<line x1='" + apexX + "' y1='" + apexY + "' x2='" + bot.pts[i].x + "' y2='" + bot.pts[i].y + "'/>");
        }
        if (bot.isFrontE[i]) {
          parts.push("<line x1='" + bot.pts[i].x + "' y1='" + bot.pts[i].y + "' x2='" + bot.pts[j].x + "' y2='" + bot.pts[j].y + "'/>");
        }
      }
      parts.push("<g stroke-dasharray='5 4' stroke-opacity='0.72'>");
      for (var i = 0; i < n; i++) {
        var j = (i + 1) % n;
        if (!bot.isFrontV[i]) {
          parts.push("<line x1='" + apexX + "' y1='" + apexY + "' x2='" + bot.pts[i].x + "' y2='" + bot.pts[i].y + "'/>");
        }
        if (!bot.isFrontE[i]) {
          parts.push("<line x1='" + bot.pts[i].x + "' y1='" + bot.pts[i].y + "' x2='" + bot.pts[j].x + "' y2='" + bot.pts[j].y + "'/>");
        }
      }
      parts.push("</g>");
    } else {
      // 각뿔대
      var topY = showApex ? 80 : 58;
      var botY = showApex ? 160 : 158;
      var topR = showApex ? 38 : 42;
      var botR = 76;
      var top = ngonRing(n, 160, topY, topR, r1(topR * 0.28));
      var bot = ngonRing(n, 160, botY, botR, r1(botR * 0.28));
      var topPts = [];
      for (var i = 0; i < n; i++) topPts.push(top.pts[i].x + "," + top.pts[i].y);
      parts.push("<polygon points='" + topPts.join(" ") + "' fill='#1f6feb' fill-opacity='0.12'/>");
      for (var i = 0; i < n; i++) {
        var j = (i + 1) % n;
        if (bot.isFrontV[i]) {
          parts.push("<line x1='" + top.pts[i].x + "' y1='" + top.pts[i].y + "' x2='" + bot.pts[i].x + "' y2='" + bot.pts[i].y + "'/>");
        }
        if (bot.isFrontE[i]) {
          parts.push("<line x1='" + bot.pts[i].x + "' y1='" + bot.pts[i].y + "' x2='" + bot.pts[j].x + "' y2='" + bot.pts[j].y + "'/>");
        }
      }
      parts.push("<g stroke-dasharray='5 4' stroke-opacity='0.72'>");
      for (var i = 0; i < n; i++) {
        var j = (i + 1) % n;
        if (!bot.isFrontV[i]) {
          parts.push("<line x1='" + top.pts[i].x + "' y1='" + top.pts[i].y + "' x2='" + bot.pts[i].x + "' y2='" + bot.pts[i].y + "'/>");
        }
        if (!bot.isFrontE[i]) {
          parts.push("<line x1='" + bot.pts[i].x + "' y1='" + bot.pts[i].y + "' x2='" + bot.pts[j].x + "' y2='" + bot.pts[j].y + "'/>");
        }
      }
      parts.push("</g>");
      if (showApex) {
        parts.push("<g stroke='#d73a49' stroke-dasharray='4 4' stroke-width='1.6'>");
        for (var i = 0; i < n; i++) {
          parts.push("<line x1='160' y1='18' x2='" + top.pts[i].x + "' y2='" + top.pts[i].y + "'/>");
        }
        parts.push("</g>");
        parts.push("<text x='248' y='118' font-size='15' fill='#1f6feb' stroke='none'>각뿔대</text>");
      }
    }

    if (caption) {
      parts.push("<text x='160' y='204' text-anchor='middle' font-size='15' fill='currentColor' stroke='none'>" + caption + "</text>");
    }
    parts.push("</svg>");
    return parts.join("");
  }

  // ---------- 3D 정다면체(5종) 및 쌍대 정다면체 투영기 ----------
  function vNorm(p) {
    var l = Math.sqrt(p[0] * p[0] + p[1] * p[1] + p[2] * p[2]) || 1;
    return [p[0] / l, p[1] / l, p[2] / l];
  }
  function vDot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function vCross(a, b) {
    return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  }
  function vDist2(a, b) {
    var dx = a[0] - b[0], dy = a[1] - b[1], dz = a[2] - b[2];
    return dx * dx + dy * dy + dz * dz;
  }
  function rot3(p, rx, ry) {
    var cy = Math.cos(ry), sy = Math.sin(ry);
    var x1 = p[0] * cy + p[2] * sy;
    var z1 = -p[0] * sy + p[2] * cy;
    var y1 = p[1];
    var cx = Math.cos(rx), sx = Math.sin(rx);
    var y2 = y1 * cx - z1 * sx;
    var z2 = y1 * sx + z1 * cx;
    return [x1, y2, z2];
  }

  function buildDualMesh(mesh, normalizeVerts) {
    var dVerts = [];
    for (var f = 0; f < mesh.faces.length; f++) {
      var face = mesh.faces[f];
      var sx = 0, sy = 0, sz = 0;
      for (var k = 0; k < face.length; k++) {
        var v = mesh.verts[face[k]];
        sx += v[0]; sy += v[1]; sz += v[2];
      }
      var c = [sx / face.length, sy / face.length, sz / face.length];
      dVerts.push(normalizeVerts ? vNorm(c) : c);
    }
    var dFaces = [];
    for (var u = 0; u < mesh.verts.length; u++) {
      var inc = [];
      for (var f = 0; f < mesh.faces.length; f++) {
        if (mesh.faces[f].indexOf(u) >= 0) inc.push(f);
      }
      var n = vNorm(mesh.verts[u]);
      var ref = Math.abs(n[0]) < 0.85 ? [1, 0, 0] : [0, 1, 0];
      var e1 = vNorm(vCross(ref, n));
      var e2 = vCross(n, e1);
      inc.sort(function (a, b) {
        var aa = Math.atan2(vDot(dVerts[a], e2), vDot(dVerts[a], e1));
        var bb = Math.atan2(vDot(dVerts[b], e2), vDot(dVerts[b], e1));
        return aa - bb;
      });
      dFaces.push(inc);
    }
    return { verts: dVerts, faces: dFaces };
  }

  function buildPlatonicMeshes() {
    var s3 = 1 / Math.sqrt(3);
    var tetra = {
      verts: [
        [s3, s3, s3], [s3, -s3, -s3], [-s3, s3, -s3], [-s3, -s3, s3]
      ],
      faces: [[0, 1, 2], [0, 1, 3], [0, 2, 3], [1, 2, 3]]
    };
    var cube = {
      verts: [
        [-s3, -s3, -s3], [s3, -s3, -s3], [s3, s3, -s3], [-s3, s3, -s3],
        [-s3, -s3, s3], [s3, -s3, s3], [s3, s3, s3], [-s3, s3, s3]
      ],
      faces: [
        [0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4],
        [2, 3, 7, 6], [0, 3, 7, 4], [1, 2, 6, 5]
      ]
    };
    var octa = {
      verts: [
        [1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]
      ],
      faces: [
        [0, 2, 4], [0, 4, 3], [0, 3, 5], [0, 5, 2],
        [1, 2, 4], [1, 4, 3], [1, 3, 5], [1, 5, 2]
      ]
    };
    var phi = (1 + Math.sqrt(5)) / 2;
    var icNorm = Math.sqrt(1 + phi * phi);
    var a = 1 / icNorm, b = phi / icNorm;
    var icVerts = [
      [0, a, b], [0, -a, b], [0, a, -b], [0, -a, -b],
      [a, b, 0], [-a, b, 0], [a, -b, 0], [-a, -b, 0],
      [b, 0, a], [b, 0, -a], [-b, 0, a], [-b, 0, -a]
    ];
    var edgeD2 = 4 / (1 + phi * phi);
    var icAdj = [];
    for (var i = 0; i < 12; i++) {
      icAdj[i] = [];
      for (var j = 0; j < 12; j++) {
        icAdj[i][j] = (i !== j && Math.abs(vDist2(icVerts[i], icVerts[j]) - edgeD2) < 0.08);
      }
    }
    var icFaces = [];
    for (var i = 0; i < 12; i++) {
      for (var j = i + 1; j < 12; j++) {
        if (!icAdj[i][j]) continue;
        for (var k = j + 1; k < 12; k++) {
          if (icAdj[i][k] && icAdj[j][k]) icFaces.push([i, j, k]);
        }
      }
    }
    var icosa = { verts: icVerts, faces: icFaces };
    var dodeca = buildDualMesh(icosa, true);
    return { tetra: tetra, cube: cube, octa: octa, dodeca: dodeca, icosa: icosa };
  }

  var MESHES = buildPlatonicMeshes();

  var PLATONIC = [
    { key: "tetra",  name: "정사면체",   shape: "정삼각형", fpv: 3, F: 4,  E: 6,  V: 4,  dual: "tetra",  rx: 0.34, ry: 0.56 },
    { key: "cube",   name: "정육면체",   shape: "정사각형", fpv: 3, F: 6,  E: 12, V: 8,  dual: "octa",   rx: 0.38, ry: 0.52 },
    { key: "octa",   name: "정팔면체",   shape: "정삼각형", fpv: 4, F: 8,  E: 12, V: 6,  dual: "cube",   rx: 0.28, ry: 0.36 },
    { key: "dodeca", name: "정십이면체", shape: "정오각형", fpv: 3, F: 12, E: 30, V: 20, dual: "icosa",  rx: 0.32, ry: 0.42 },
    { key: "icosa",  name: "정이십면체", shape: "정삼각형", fpv: 5, F: 20, E: 30, V: 12, dual: "dodeca", rx: 0.30, ry: 0.44 }
  ];
  function getPlatonic(key) {
    for (var i = 0; i < PLATONIC.length; i++) if (PLATONIC[i].key === key) return PLATONIC[i];
    return PLATONIC[0];
  }

  function renderMeshLayers(mesh, rx, ry, cx, cy, scale, stroke, strokeW, fillColor, fillAlpha) {
    var rotV = [];
    for (var i = 0; i < mesh.verts.length; i++) rotV.push(rot3(mesh.verts[i], rx, ry));
    var edgeVis = {};
    var facePolys = [];
    for (var f = 0; f < mesh.faces.length; f++) {
      var face = mesh.faces[f];
      var cz = 0;
      var pts = [];
      for (var k = 0; k < face.length; k++) {
        var rv = rotV[face[k]];
        cz += rv[2];
        pts.push(r1(cx + scale * rv[0]) + "," + r1(cy - scale * rv[1]));
      }
      cz /= face.length;
      var vis = cz > 0;
      if (vis && fillColor) {
        var op = r1(fillAlpha * (0.5 + 0.7 * Math.max(0, cz)));
        facePolys.push("<polygon points='" + pts.join(" ") + "' fill='" + fillColor + "' fill-opacity='" + op + "' stroke='none'/>");
      }
      for (var k = 0; k < face.length; k++) {
        var u = face[k], v = face[(k + 1) % face.length];
        var key = u < v ? (u + "_" + v) : (v + "_" + u);
        edgeVis[key] = !!edgeVis[key] || vis;
      }
    }
    var backLines = [], frontLines = [];
    for (var key in edgeVis) {
      if (!Object.prototype.hasOwnProperty.call(edgeVis, key)) continue;
      var sp = key.split("_");
      var a = rotV[Number(sp[0])], b = rotV[Number(sp[1])];
      var line = "<line x1='" + r1(cx + scale * a[0]) + "' y1='" + r1(cy - scale * a[1]) +
                 "' x2='" + r1(cx + scale * b[0]) + "' y2='" + r1(cy - scale * b[1]) + "'/>";
      if (edgeVis[key]) frontLines.push(line);
      else backLines.push(line);
    }
    var out = facePolys.join("");
    if (backLines.length) {
      out += "<g stroke='" + stroke + "' stroke-width='" + r1(strokeW * 0.85) + "' stroke-dasharray='5 4' stroke-opacity='0.58'>" + backLines.join("") + "</g>";
    }
    if (frontLines.length) {
      out += "<g stroke='" + stroke + "' stroke-width='" + strokeW + "'>" + frontLines.join("") + "</g>";
    }
    return { svg: out, rotV: rotV };
  }

  function svgPlatonic(key, caption, cutFrac) {
    var P = getPlatonic(key);
    var mesh = MESHES[key];
    var parts = [];
    parts.push("<svg viewBox='0 0 320 220' fill='none' stroke='currentColor' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'>");
    var res = renderMeshLayers(mesh, P.rx, P.ry, 160, 102, 78, "currentColor", 2, "#1f6feb", 0.11);
    parts.push(res.svg);
    if (cutFrac) {
      // 가장 위쪽(y가 가장 큰) 꼭짓점 하나를 잘라내는 단면 표시
      var topIdx = 0;
      for (var i = 1; i < res.rotV.length; i++) {
        if (res.rotV[i][1] > res.rotV[topIdx][1]) topIdx = i;
      }
      // topIdx와 연결된 이웃 꼭짓점 찾기
      var nbrMap = {};
      for (var f = 0; f < mesh.faces.length; f++) {
        var face = mesh.faces[f];
        var pos = face.indexOf(topIdx);
        if (pos >= 0) {
          nbrMap[face[(pos + 1) % face.length]] = true;
          nbrMap[face[(pos + face.length - 1) % face.length]] = true;
        }
      }
      var v0 = res.rotV[topIdx];
      var cPts = [];
      for (var nb in nbrMap) {
        if (!Object.prototype.hasOwnProperty.call(nbrMap, nb)) continue;
        var vn = res.rotV[Number(nb)];
        var px = 160 + 78 * (v0[0] + (vn[0] - v0[0]) * cutFrac);
        var py = 102 - 78 * (v0[1] + (vn[1] - v0[1]) * cutFrac);
        cPts.push({ x: r1(px), y: r1(py) });
      }
      // 2D 중심으로 각도 정렬하여 다각형 표시
      var mx = 0, my = 0;
      for (var k = 0; k < cPts.length; k++) { mx += cPts[k].x; my += cPts[k].y; }
      mx /= cPts.length; my /= cPts.length;
      cPts.sort(function (a, b) { return Math.atan2(a.y - my, a.x - mx) - Math.atan2(b.y - my, b.x - mx); });
      var polyStr = [];
      for (var k = 0; k < cPts.length; k++) polyStr.push(cPts[k].x + "," + cPts[k].y);
      parts.push("<polygon points='" + polyStr.join(" ") + "' fill='#d73a49' fill-opacity='0.24' stroke='#d73a49' stroke-width='2'/>");
      for (var k = 0; k < cPts.length; k++) {
        parts.push("<circle cx='" + cPts[k].x + "' cy='" + cPts[k].y + "' r='3.2' fill='#d73a49' stroke='none'/>");
      }
    }
    if (caption) {
      parts.push("<text x='160' y='208' text-anchor='middle' font-size='15' fill='currentColor' stroke='none'>" + caption + "</text>");
    }
    parts.push("</svg>");
    return parts.join("");
  }

  function svgPlatonicDual(key) {
    var P = getPlatonic(key);
    var outer = MESHES[key];
    var inner = buildDualMesh(outer, false);
    var parts = [];
    parts.push("<svg viewBox='0 0 320 218' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linejoin='round' stroke-linecap='round'>");
    var resOut = renderMeshLayers(outer, P.rx, P.ry, 152, 102, 82, "currentColor", 1.7, null, 0);
    var resIn = renderMeshLayers(inner, P.rx, P.ry, 152, 102, 82, "#1f6feb", 2.0, "#1f6feb", 0.14);
    parts.push(resOut.svg);
    parts.push(resIn.svg);
    // 내부 쌍대 정다면체 A의 가장 오른쪽 꼭짓점에 지시선
    var maxI = 0;
    for (var i = 1; i < resIn.rotV.length; i++) {
      if (resIn.rotV[i][0] > resIn.rotV[maxI][0]) maxI = i;
    }
    var ax = r1(152 + 82 * resIn.rotV[maxI][0]);
    var ay = r1(102 - 82 * resIn.rotV[maxI][1]);
    parts.push("<line x1='" + ax + "' y1='" + ay + "' x2='264' y2='96' stroke='#1f6feb' stroke-width='1.5'/>");
    parts.push("<text x='270' y='101' font-size='16' font-weight='bold' fill='#1f6feb' stroke='none'>A</text>");
    parts.push("<text x='152' y='208' text-anchor='middle' font-size='14' fill='currentColor' stroke='none'>" + josa(P.name, "과", "와") + " 내부 정다면체 A</text>");
    parts.push("</svg>");
    return parts.join("");
  }

  // ==================== 4-1. 다면체 ====================

  // u4-t1-L1: 도형 3종(각기둥·각뿔·각뿔대) × 밑면 n 3~10(8개) × 식 15종 → 360개
  BANK.generators.push({
    id: "u4-t1-L1",
    unit: 4,
    topic: "다면체",
    level: 1,
    gen: function (R) {
      var kinds = ["각기둥", "각뿔", "각뿔대"];
      var kind = R.pick(kinds);
      var n = R.int(3, 10);
      var name = solidName(n, kind);

      var F, E, V, formulaDesc;
      if (kind === "각뿔") {
        F = n + 1; E = 2 * n; V = n + 1;
        formulaDesc = "n각뿔의 면의 개수는 n + 1, 모서리의 개수는 2n, 꼭짓점의 개수는 n + 1이다.";
      } else {
        F = n + 2; E = 3 * n; V = 2 * n;
        formulaDesc = "n" + kind + "의 면의 개수는 n + 2, 모서리의 개수는 3n, 꼭짓점의 개수는 2n이다.";
      }

      var exprs = [
        [1, 1, -1], [1, 1, 1], [-1, 1, 1], [2, 1, -1], [1, 2, -1],
        [-1, 1, 2], [2, 1, 1], [1, 2, 1], [1, 1, 2], [-1, 2, 1],
        [2, -1, 2], [3, 1, -1], [1, -1, 3], [-1, 3, -1], [2, 2, -1]
      ];
      var e = R.pick(exprs);
      var evalE = function (a, b, c) { return e[0] * a + e[1] * b + e[2] * c; };
      var ans = evalE(F, E, V);
      var exprStr = fmtExpr(e[0], e[1], e[2], "a", "b", "c");

      // 흔한 실수 오답: 기둥/뿔 공식 혼동, 밑면 수 누락, b·c 뒤바꿈, ±2, ±n
      var altF = kind === "각뿔" ? n + 2 : n + 1;
      var altE = kind === "각뿔" ? 3 * n : 2 * n;
      var altV = kind === "각뿔" ? 2 * n : n + 1;
      var cands = posInts([
        evalE(altF, altE, altV),
        evalE(F, V, E),
        evalE(n, E, V),
        F + E + V,
        ans + 2,
        ans - 2,
        ans + n,
        ans - n,
        ans + 1,
        ans + 4
      ]);
      var m = R.mc(ans, cands);

      return {
        q: "그림과 같은 " + name + "에서 면의 개수를 <b>a</b>, 모서리의 개수를 <b>b</b>, 꼭짓점의 개수를 <b>c</b>라 할 때, <b>" + exprStr + "</b>의 값은?",
        figure: svgNgonSolid(n, kind, name),
        choices: m.choices,
        answer: m.answer,
        steps: [
          formulaDesc,
          josa(name, "은", "는") + " n = " + n + "이므로 면의 개수 a = " + F + ", 모서리의 개수 b = " + E + ", 꼭짓점의 개수 c = " + V + "이다.",
          "따라서 " + exprStr + " = " + fmtExprSub(e[0], e[1], e[2], F, E, V) + " = " + ans + "이므로 정답은 " + m.mark + "번이다."
        ],
        figureSol: null
      };
    }
  });

  // u4-t1-L2: 도형 3종(각뿔대·각기둥·각뿔) × n 4~25(22개) × 조건 6종 × 질문 3종 → 1188개
  BANK.generators.push({
    id: "u4-t1-L2",
    unit: 4,
    topic: "다면체",
    level: 2,
    gen: function (R) {
      var kind = R.pick(["각뿔대", "각기둥", "각뿔"]);
      var n = R.int(4, 25);
      var F = kind === "각뿔" ? n + 1 : n + 2;
      var E = kind === "각뿔" ? 2 * n : 3 * n;
      var V = kind === "각뿔" ? n + 1 : 2 * n;

      var conds;
      if (kind === "각뿔") {
        conds = [
          { text: "모서리의 개수와 꼭짓점의 개수의 합이 <b>" + (E + V) + "</b>", eq: "2n + (n + 1) = " + (E + V) + ", 즉 3n + 1 = " + (E + V) },
          { text: "면의 개수와 모서리의 개수의 합이 <b>" + (F + E) + "</b>", eq: "(n + 1) + 2n = " + (F + E) + ", 즉 3n + 1 = " + (F + E) },
          { text: "면의 개수와 꼭짓점의 개수의 합이 <b>" + (F + V) + "</b>", eq: "(n + 1) + (n + 1) = " + (F + V) + ", 즉 2n + 2 = " + (F + V) },
          { text: "면, 모서리, 꼭짓점의 개수의 합이 <b>" + (F + E + V) + "</b>", eq: "(n + 1) + 2n + (n + 1) = " + (F + E + V) + ", 즉 4n + 2 = " + (F + E + V) },
          { text: "모서리의 개수가 꼭짓점의 개수보다 <b>" + (E - V) + "</b>만큼 더 많을", eq: "2n − (n + 1) = " + (E - V) + ", 즉 n − 1 = " + (E - V) },
          { text: "모서리의 개수가 면의 개수보다 <b>" + (E - F) + "</b>만큼 더 많을", eq: "2n − (n + 1) = " + (E - F) + ", 즉 n − 1 = " + (E - F) }
        ];
      } else {
        conds = [
          { text: "모서리의 개수와 꼭짓점의 개수의 합이 <b>" + (E + V) + "</b>", eq: "3n + 2n = " + (E + V) + ", 즉 5n = " + (E + V) },
          { text: "면의 개수와 모서리의 개수의 합이 <b>" + (F + E) + "</b>", eq: "(n + 2) + 3n = " + (F + E) + ", 즉 4n + 2 = " + (F + E) },
          { text: "면의 개수와 꼭짓점의 개수의 합이 <b>" + (F + V) + "</b>", eq: "(n + 2) + 2n = " + (F + V) + ", 즉 3n + 2 = " + (F + V) },
          { text: "면, 모서리, 꼭짓점의 개수의 합이 <b>" + (F + E + V) + "</b>", eq: "(n + 2) + 3n + 2n = " + (F + E + V) + ", 즉 6n + 2 = " + (F + E + V) },
          { text: "모서리의 개수가 꼭짓점의 개수보다 <b>" + (E - V) + "</b>만큼 더 많을", eq: "3n − 2n = " + (E - V) + ", 즉 n = " + (E - V) },
          { text: "모서리의 개수가 면의 개수보다 <b>" + (E - F) + "</b>만큼 더 많을", eq: "3n − (n + 2) = " + (E - F) + ", 즉 2n − 2 = " + (E - F) }
        ];
      }
      var condIdx = R.int(0, conds.length - 1);
      var cond = conds[condIdx];

      var targets = [
        { label: "면의 개수", val: F, calc: kind === "각뿔" ? (n + " + 1 = " + F) : (n + " + 2 = " + F) },
        { label: "모서리의 개수", val: E, calc: (kind === "각뿔" ? "2 × " : "3 × ") + n + " = " + E },
        { label: "꼭짓점의 개수", val: V, calc: kind === "각뿔" ? (n + " + 1 = " + V) : ("2 × " + n + " = " + V) }
      ];
      var tgt = R.pick(targets);
      var ans = tgt.val;

      var intro;
      if (kind === "각뿔대") {
        intro = "그림과 같이 어떤 각뿔을 밑면에 평행한 평면으로 잘라 만든 각뿔대에서 ";
      } else {
        intro = "그림과 같은 어떤 " + kind + "에서 ";
      }
      var condClause = condIdx < 4 ? (cond.text + "일 때") : (cond.text + " 때");

      var cands = posInts([n, n + 1, n + 2, 2 * n, 3 * n, ans - 2, ans - 1, ans + 1, ans + 2, ans + 3]);
      var m = R.mc(ans, cands);

      var figN = 6; // 일반 n각형을 나타내는 대표 도형
      var fig = kind === "각뿔대"
        ? svgNgonSolid(figN, "각뿔대", "밑면: n각형", { stroke: "#1f6feb", showApex: true })
        : svgNgonSolid(figN, kind, "밑면: n각형", { stroke: "#1f6feb" });

      var formulaStr = kind === "각뿔"
        ? "면의 개수는 n + 1, 모서리의 개수는 2n, 꼭짓점의 개수는 n + 1이다."
        : "면의 개수는 n + 2, 모서리의 개수는 3n, 꼭짓점의 개수는 2n이다.";

      return {
        q: intro + condClause + ", 이 " + kind + "의 " + tgt.label + "는?",
        figure: fig,
        choices: m.choices,
        answer: m.answer,
        steps: [
          "주어진 " + josa(kind, "을", "를") + " n" + josa(kind, "이라", "라") + " 하면 " + formulaStr,
          "조건에 따라 식을 세우면 " + cond.eq + "에서 n = " + n + "이다.",
          "따라서 이 입체도형은 " + solidName(n, kind) + "이며, 구하는 " + tgt.label + "는 " + tgt.calc + "이므로 정답은 " + m.mark + "번이다."
        ],
        figureSol: null
      };
    }
  });

  // u4-t1-L3: 절단 3모드(중점 10종 + 1/3 10종 + k개 꼭짓점 88종 = 108조합) × 식 5종 → 540개
  BANK.generators.push({
    id: "u4-t1-L3",
    unit: 4,
    topic: "다면체",
    level: 3,
    gen: function (R) {
      // 모든 유효 절단 조합을 균등 후보로 구성
      var setups = [];
      // 1) 중점 절단 (10종)
      setups.push({ mode: "mid", kind: "cube", name: "정육면체", F0: 6, E0: 12, V0: 8, deg: 3, cutShape: "정삼각형" });
      setups.push({ mode: "mid", kind: "tetra", name: "정사면체", F0: 4, E0: 6, V0: 4, deg: 3, cutShape: "정삼각형" });
      setups.push({ mode: "mid", kind: "octa", name: "정팔면체", F0: 8, E0: 12, V0: 6, deg: 4, cutShape: "정사각형" });
      var prismNs = [3, 5, 6, 7, 8, 9, 10];
      for (var i = 0; i < prismNs.length; i++) {
        var pn = prismNs[i];
        setups.push({ mode: "mid", kind: "prism", n: pn, name: solidName(pn, "각기둥"), F0: pn + 2, E0: 3 * pn, V0: 2 * pn, deg: 3, cutShape: "삼각형" });
      }
      // 2) 모든 꼭짓점 1/3 절단 (단면이 만나지 않음, 10종)
      for (var i = 0; i < 10; i++) {
        var base = setups[i];
        setups.push({ mode: "all", kind: base.kind, n: base.n, name: base.name, F0: base.F0, E0: base.E0, V0: base.V0, deg: base.deg, cutShape: base.cutShape });
      }
      // 3) k개 꼭짓점 절단 (단면이 만나지 않음, 88종)
      for (var k = 2; k <= 7; k++) {
        setups.push({ mode: "part", kind: "cube", name: "정육면체", F0: 6, E0: 12, V0: 8, deg: 3, k: k });
      }
      for (var i = 0; i < prismNs.length; i++) {
        var pn = prismNs[i];
        for (var k = 2; k <= 2 * pn - 1; k++) {
          setups.push({ mode: "part", kind: "prism", n: pn, name: solidName(pn, "각기둥"), F0: pn + 2, E0: 3 * pn, V0: 2 * pn, deg: 3, k: k });
        }
      }

      var S = R.pick(setups);
      var f, e, v;
      if (S.mode === "mid") {
        f = S.F0 + S.V0;
        v = S.E0;
        e = 2 * S.E0;
      } else if (S.mode === "all") {
        f = S.F0 + S.V0;
        v = 2 * S.E0;
        e = 3 * S.E0;
      } else {
        f = S.F0 + S.k;
        e = S.E0 + 3 * S.k;
        v = S.V0 + 2 * S.k;
      }

      var exprs = [
        [1, 1, 1], [1, 1, -1], [-1, 1, 1], [2, 1, -1], [-1, 1, 2]
      ];
      var ex = R.pick(exprs);
      var evalE = function (fv, ev, vv) { return ex[0] * fv + ex[1] * ev + ex[2] * vv; };
      var ans = evalE(f, e, v);
      var exprStr = fmtExpr(ex[0], ex[1], ex[2], "f", "e", "v");

      // 흔한 실수 오답: 중점절단↔1/3절단 공식 혼동, 꼭짓점 증가량 착각 등
      var wrong1 = S.mode === "mid" ? evalE(S.F0 + S.V0, 3 * S.E0, 2 * S.E0) : evalE(S.F0 + S.V0, 2 * S.E0, S.E0);
      var wrong2 = evalE(S.F0 + (S.k || S.V0), S.E0 + (S.k || S.V0) * S.deg, S.V0 + (S.k || S.V0) * S.deg); // 원래 꼭짓점 제거 안 함
      var wrong3 = evalE(S.F0, e, v); // 새 면 누락
      var wrong4 = evalE(f, e - (S.k || S.V0), v);
      var wrong5 = evalE(f, e, v - 2);
      var cands = posInts([wrong1, wrong2, wrong3, wrong4, wrong5, ans + 4, ans - 4, ans + 6, ans - 6, ans + 2]);
      var m = R.mc(ans, cands);

      var qText, steps, fig, figSol = null;
      var degWord = S.deg === 3 ? "세" : "네";
      var pyrWord = S.deg === 3 ? "삼각뿔" : "사각뿔";

      if (S.mode === "mid") {
        qText = "그림과 같이 " + S.name + "의 모든 꼭짓점에서 그 꼭짓점에 모이는 " + degWord + " 모서리의 중점을 지나는 평면으로 " + S.V0 + "개의 " + josa(pyrWord, "을", "를") + " 모두 잘라내어 새로운 다면체를 만들었다. 이 다면체의 면의 개수를 <b>f</b>, 모서리의 개수를 <b>e</b>, 꼭짓점의 개수를 <b>v</b>라 할 때, <b>" + exprStr + "</b>의 값은?";
        steps = [
          "원래 " + josa(S.name, "은", "는") + " 면 " + S.F0 + "개, 모서리 " + S.E0 + "개, 꼭짓점 " + S.V0 + "개를 가진다.",
          "모든 꼭짓점을 모서리의 중점을 지나도록 잘라내면 원래 면 " + S.F0 + "개가 그대로 남고 잘린 " + S.V0 + "개의 꼭짓점 자리에 " + S.cutShape + " 면이 1개씩 생기므로 f = " + S.F0 + " + " + S.V0 + " = " + f + "이다.",
          "원래의 각 모서리는 양쪽 끝에서 중점까지 잘려 나가므로 원래 모서리의 중점만이 새 꼭짓점이 된다. 따라서 v = " + S.E0 + "이다.",
          "잘린 단면인 " + S.V0 + "개의 " + josa(S.cutShape, "은", "는") + " 서로 모서리를 공유하지 않고 새 다면체의 모든 모서리는 이 단면들의 변과 일치하므로 e = " + S.V0 + " × " + S.deg + " = " + e + "이다.",
          "따라서 " + exprStr + " = " + fmtExprSub(ex[0], ex[1], ex[2], f, e, v) + " = " + ans + "이므로 정답은 " + m.mark + "번이다."
        ];
      } else if (S.mode === "all") {
        qText = "그림과 같이 " + S.name + "의 모든 꼭짓점에서 그 꼭짓점에 모이는 " + degWord + " 모서리를 따라 단면들이 서로 만나지 않도록 " + S.V0 + "개의 " + josa(pyrWord, "을", "를") + " 모두 잘라내어 새로운 다면체를 만들었다. 이 다면체의 면의 개수를 <b>f</b>, 모서리의 개수를 <b>e</b>, 꼭짓점의 개수를 <b>v</b>라 할 때, <b>" + exprStr + "</b>의 값은?";
        steps = [
          "원래 " + josa(S.name, "은", "는") + " 면 " + S.F0 + "개, 모서리 " + S.E0 + "개, 꼭짓점 " + S.V0 + "개를 가진다.",
          "단면이 서로 만나지 않도록 모든 꼭짓점을 잘라내면 각 꼭짓점마다 새 면이 1개씩 생기므로 f = " + S.F0 + " + " + S.V0 + " = " + f + "이다.",
          "원래 꼭짓점 1개가 사라지는 대신 단면의 꼭짓점이 " + S.deg + "개 생기므로 꼭짓점은 " + (S.deg - 1) + "개씩 늘어나 v = " + S.V0 + " + " + S.V0 + " × " + (S.deg - 1) + " = " + v + "이다.",
          "원래 모서리 " + S.E0 + "개는 짧아진 채로 모두 남고 단면마다 새 모서리가 " + S.deg + "개씩 생기므로 e = " + S.E0 + " + " + S.V0 + " × " + S.deg + " = " + e + "이다.",
          "따라서 " + exprStr + " = " + fmtExprSub(ex[0], ex[1], ex[2], f, e, v) + " = " + ans + "이므로 정답은 " + m.mark + "번이다."
        ];
      } else {
        qText = "그림과 같이 " + S.name + "의 " + S.V0 + "개의 꼭짓점 중 <b>" + S.k + "개</b>의 꼭짓점에서 잘린 단면들이 서로 만나지 않도록 삼각뿔을 하나씩 잘라내어 새로운 다면체를 만들었다. 이 다면체의 면의 개수를 <b>f</b>, 모서리의 개수를 <b>e</b>, 꼭짓점의 개수를 <b>v</b>라 할 때, <b>" + exprStr + "</b>의 값은?";
        steps = [
          "원래 " + josa(S.name, "은", "는") + " 면 " + S.F0 + "개, 모서리 " + S.E0 + "개, 꼭짓점 " + S.V0 + "개를 가진다.",
          "한 꼭짓점에서 단면이 다른 단면과 만나지 않도록 삼각뿔을 하나 잘라낼 때마다 면은 1개, 모서리는 3개, 꼭짓점은 (3 − 1) = 2개씩 늘어난다.",
          "따라서 " + S.k + "개의 꼭짓점을 잘라내면 f = " + S.F0 + " + " + S.k + " = " + f + ", e = " + S.E0 + " + 3 × " + S.k + " = " + e + ", v = " + S.V0 + " + 2 × " + S.k + " = " + v + "이다.",
          "따라서 " + exprStr + " = " + fmtExprSub(ex[0], ex[1], ex[2], f, e, v) + " = " + ans + "이므로 정답은 " + m.mark + "번이다."
        ];
      }

      var cap = S.mode === "mid"
        ? "각 모서리의 중점을 지나도록 절단"
        : (S.mode === "all" ? "단면이 만나지 않도록 모든 꼭짓점 절단" : "단면이 만나지 않도록 꼭짓점 " + S.k + "개 절단");

      if (S.kind === "cube") {
        if (S.mode === "mid") {
          fig = "<svg viewBox='0 0 320 215' fill='none' stroke='currentColor' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'><rect x='90' y='75' width='100' height='100'/><polyline points='90,75 138,39 238,39 190,75'/><polyline points='238,39 238,139 190,175'/><g stroke-dasharray='5 4' stroke-opacity='0.65'><line x1='138' y1='39' x2='138' y2='139'/><line x1='90' y1='175' x2='138' y2='139'/><line x1='138' y1='139' x2='238' y2='139'/></g><polygon points='140,75 190,125 214,57' fill='#d73a49' fill-opacity='0.22' stroke='#d73a49'/><polygon points='140,75 90,125 114,57' fill='#1f6feb' fill-opacity='0.16' stroke='#1f6feb'/><circle cx='140' cy='75' r='3.5' fill='#d73a49' stroke='none'/><circle cx='190' cy='125' r='3.5' fill='#d73a49' stroke='none'/><circle cx='214' cy='57' r='3.5' fill='#d73a49' stroke='none'/><circle cx='90' cy='125' r='3.5' fill='#1f6feb' stroke='none'/><circle cx='114' cy='57' r='3.5' fill='#1f6feb' stroke='none'/><text x='160' y='202' text-anchor='middle' font-size='14' fill='currentColor' stroke='none'>" + cap + "</text></svg>";
          figSol = "<svg viewBox='0 0 320 215' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linejoin='round'><g stroke-dasharray='4 4' stroke-opacity='0.45'><rect x='90' y='75' width='100' height='100'/><polyline points='90,75 138,39 238,39 190,75'/><polyline points='238,39 238,139 190,175'/><line x1='138' y1='39' x2='138' y2='139'/><line x1='90' y1='175' x2='138' y2='139'/><line x1='138' y1='139' x2='238' y2='139'/></g><g stroke='#1f6feb' stroke-width='2'><polygon points='140,75 190,125 140,175 90,125' fill='#1f6feb' fill-opacity='0.12'/><polygon points='140,75 214,57 188,39 114,57' fill='#1f6feb' fill-opacity='0.08'/><polygon points='214,57 238,89 214,157 190,125' fill='#1f6feb' fill-opacity='0.08'/><polygon points='140,75 190,125 214,57' fill='#d73a49' fill-opacity='0.18' stroke='#d73a49'/><line x1='90' y1='125' x2='114' y2='57'/><line x1='140' y1='175' x2='214' y2='157'/></g><text x='160' y='204' text-anchor='middle' font-size='14' fill='#1f6feb' stroke='none'>새 꼭짓점 12개(모서리의 중점), 면 14개, 모서리 24개</text></svg>";
        } else {
          fig = "<svg viewBox='0 0 320 215' fill='none' stroke='currentColor' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'><rect x='90' y='75' width='100' height='100'/><polyline points='90,75 138,39 238,39 190,75'/><polyline points='238,39 238,139 190,175'/><g stroke-dasharray='5 4' stroke-opacity='0.65'><line x1='138' y1='39' x2='138' y2='139'/><line x1='90' y1='175' x2='138' y2='139'/><line x1='138' y1='139' x2='238' y2='139'/></g><polygon points='158,75 190,107 206,63' fill='#d73a49' fill-opacity='0.24' stroke='#d73a49'/><polygon points='122,75 90,107 106,63' fill='#1f6feb' fill-opacity='0.18' stroke='#1f6feb'/><circle cx='158' cy='75' r='3' fill='#d73a49' stroke='none'/><circle cx='190' cy='107' r='3' fill='#d73a49' stroke='none'/><circle cx='206' cy='63' r='3' fill='#d73a49' stroke='none'/><circle cx='122' cy='75' r='3' fill='#1f6feb' stroke='none'/><circle cx='90' cy='107' r='3' fill='#1f6feb' stroke='none'/><circle cx='106' cy='63' r='3' fill='#1f6feb' stroke='none'/><text x='160' y='202' text-anchor='middle' font-size='14' fill='currentColor' stroke='none'>" + cap + "</text></svg>";
        }
      } else if (S.kind === "tetra" || S.kind === "octa") {
        fig = svgPlatonic(S.kind, cap, S.mode === "mid" ? 0.5 : 0.33);
      } else {
        fig = svgNgonSolid(S.n, "각기둥", S.name + " (" + cap + ")", { cutMode: S.mode === "mid" ? "mid" : "third" });
      }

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

  // ==================== 4-2. 정다면체 ====================

  // u4-t2-L1: 정다면체 5종 × 성질 6슬롯 중 4개 순열(360) × 참/거짓·오답 수치 조합 → 10000개 이상
  BANK.generators.push({
    id: "u4-t2-L1",
    unit: 4,
    topic: "정다면체",
    level: 1,
    gen: function (R) {
      var S = R.pick(PLATONIC);
      var LABELS = ["ㄱ", "ㄴ", "ㄷ", "ㄹ"];

      function pickOther(arr, val) {
        var out = [];
        for (var i = 0; i < arr.length; i++) if (arr[i] !== val) out.push(arr[i]);
        return R.pick(out);
      }

      // 6개 독립 성질 슬롯 (각 슬롯은 참/거짓 문장 생성 가능)
      var slots = [
        function (isTrue) {
          var sh = isTrue ? S.shape : pickOther(["정삼각형", "정사각형", "정오각형", "정육각형"], S.shape);
          return {
            text: "면의 모양은 모두 합동인 " + sh + "이다.",
            exp: isTrue ? ("면의 모양은 " + S.shape + "이다. (참)") : ("면의 모양은 " + sh + "이 아니라 " + S.shape + "이다. (거짓)")
          };
        },
        function (isTrue) {
          var k = isTrue ? S.fpv : pickOther([3, 4, 5, 6], S.fpv);
          return {
            text: "한 꼭짓점에 모이는 면의 개수는 " + k + "개이다.",
            exp: isTrue ? ("한 꼭짓점에 모이는 면의 개수는 " + S.fpv + "개이다. (참)") : ("한 꼭짓점에 모이는 면의 개수는 " + k + "개가 아니라 " + S.fpv + "개이다. (거짓)")
          };
        },
        function (isTrue) {
          var fv = isTrue ? S.F : pickOther([4, 6, 8, 12, 20], S.F);
          return {
            text: "면의 개수는 " + fv + "개이다.",
            exp: isTrue ? ("면의 개수는 " + S.F + "개이다. (참)") : ("면의 개수는 " + fv + "개가 아니라 " + S.F + "개이다. (거짓)")
          };
        },
        function (isTrue) {
          var ev = isTrue ? S.E : pickOther([6, 8, 12, 16, 18, 24, 30], S.E);
          return {
            text: "모서리의 개수는 " + ev + "개이다.",
            exp: isTrue ? ("모서리의 개수는 " + S.E + "개이다. (참)") : ("모서리의 개수는 " + ev + "개가 아니라 " + S.E + "개이다. (거짓)")
          };
        },
        function (isTrue) {
          var vv = isTrue ? S.V : pickOther([4, 6, 8, 10, 12, 20], S.V);
          return {
            text: "꼭짓점의 개수는 " + vv + "개이다.",
            exp: isTrue ? ("꼭짓점의 개수는 " + S.V + "개이다. (참)") : ("꼭짓점의 개수는 " + vv + "개가 아니라 " + S.V + "개이다. (거짓)")
          };
        },
        function (isTrue) {
          var sumFV = S.F + S.V;
          var val = isTrue ? sumFV : sumFV + R.pick([-4, -2, 2, 4, 6]);
          return {
            text: "면의 개수와 꼭짓점의 개수의 합은 " + val + "이다.",
            exp: isTrue ? ("면과 꼭짓점의 개수의 합은 " + S.F + " + " + S.V + " = " + sumFV + "이다. (참)") : ("면과 꼭짓점의 개수의 합은 " + S.F + " + " + S.V + " = " + sumFV + "이다. (거짓)")
          };
        }
      ];

      var pickedSlots = R.shuffle([0, 1, 2, 3, 4, 5]).slice(0, 4);
      var numTrue = R.pick([1, 2, 3]);
      var truthFlags = [];
      for (var i = 0; i < 4; i++) truthFlags.push(i < numTrue);
      truthFlags = R.shuffle(truthFlags);

      var items = [];
      var trueLabels = [];
      var falseLabels = [];
      for (var i = 0; i < 4; i++) {
        var st = slots[pickedSlots[i]](truthFlags[i]);
        items.push({ label: LABELS[i], isTrue: truthFlags[i], text: st.text, exp: st.exp });
        if (truthFlags[i]) trueLabels.push(LABELS[i]);
        else falseLabels.push(LABELS[i]);
      }

      var askTrue = R.pick([true, false]);
      var ansLabels = askTrue ? trueLabels : falseLabels;
      var ansStr = ansLabels.join(", ");

      // 15개 비공집합 중 정답과 다른 후보 생성 (크기가 비슷한 오답 우선)
      var allSubsets = [];
      for (var mask = 1; mask < 16; mask++) {
        var sub = [];
        for (var b = 0; b < 4; b++) if (mask & (1 << b)) sub.push(LABELS[b]);
        var s = sub.join(", ");
        if (s !== ansStr) allSubsets.push({ s: s, diff: Math.abs(sub.length - ansLabels.length) });
      }
      allSubsets = R.shuffle(allSubsets);
      allSubsets.sort(function (a, b) { return a.diff - b.diff; });
      var distractors = [];
      for (var i = 0; i < allSubsets.length; i++) distractors.push(allSubsets[i].s);

      var m = R.mc(ansStr, distractors);

      var box = "<br><br><b>&lt;보기&gt;</b><br>" +
        items.map(function (it) { return it.label + ". " + it.text; }).join("<br>");

      var askPhrase = askTrue ? "<b>옳은</b> 것만을 있는 대로 고른 것은?" : "<b>옳지 않은</b> 것만을 있는 대로 고른 것은?";
      var step2 = items.map(function (it) { return it.label + ": " + it.exp; }).join(" / ");

      return {
        q: "그림과 같은 " + S.name + "에 대한 설명으로 &lt;보기&gt;에서 " + askPhrase + box,
        figure: svgPlatonic(S.key, S.name),
        choices: m.choices,
        answer: m.answer,
        steps: [
          S.name + "는 면의 모양이 " + S.shape + "이고, 한 꼭짓점에 모이는 면의 개수는 " + S.fpv + "개이며, 면 " + S.F + "개, 모서리 " + S.E + "개, 꼭짓점 " + S.V + "개이다.",
          step2,
          "따라서 " + (askTrue ? "옳은" : "옳지 않은") + " 것은 " + ansStr + "이므로 정답은 " + m.mark + "번이다."
        ],
        figureSol: null
      };
    }
  });

  // u4-t2-L2: 출발 정다면체 5종 × a(4종) × b(4종) × c(3종) × 식(3종) → 720개
  BANK.generators.push({
    id: "u4-t2-L2",
    unit: 4,
    topic: "정다면체",
    level: 2,
    gen: function (R) {
      var S0 = R.pick(PLATONIC);
      var A = getPlatonic(S0.dual);
      var B = getPlatonic(A.dual);

      var singleProps = [
        { key: "F", label: "면의 개수" },
        { key: "E", label: "모서리의 개수" },
        { key: "V", label: "꼭짓점의 개수" },
        { key: "fpv", label: "한 꼭짓점에 모이는 면의 개수" }
      ];
      var pairProps = [
        { key: "F", label: "면의 개수의 합" },
        { key: "E", label: "모서리의 개수의 합" },
        { key: "V", label: "꼭짓점의 개수의 합" }
      ];

      var pA = R.pick(singleProps);
      var pB = R.pick(singleProps);
      var pC = R.pick(pairProps);

      var a = A[pA.key];
      var b = B[pB.key];
      var c = A[pC.key] + B[pC.key];

      var exprs = [[1, 1, 1], [2, 1, 1], [1, 2, 1]];
      var ex = R.pick(exprs);
      var evalE = function (av, bv, cv) { return ex[0] * av + ex[1] * bv + ex[2] * cv; };
      var ans = evalE(a, b, c);
      var exprStr = fmtExpr(ex[0], ex[1], ex[2], "a", "b", "c");

      // 흔한 실수 오답: A와 B 뒤바꿈, S0를 A로 착각, c에서 B 누락 등
      var cands = posInts([
        evalE(B[pA.key], A[pB.key], c),
        evalE(S0[pA.key], A[pB.key], S0[pC.key] + A[pC.key]),
        evalE(a, b, A[pC.key]),
        evalE(a, b, B[pC.key]),
        a + b + c,
        ans + 2,
        ans - 2,
        ans + 4,
        ans - 4,
        ans + 6
      ]);
      var m = R.mc(ans, cands);

      return {
        q: "그림과 같이 " + S0.name + "의 각 면의 중심을 연결하여 만든 정다면체를 <b>A</b>라 하고, 다시 <b>A</b>의 각 면의 중심을 연결하여 만든 정다면체를 <b>B</b>라 하자. <b>A</b>의 " + pA.label + "를 <b>a</b>, <b>B</b>의 " + pB.label + "를 <b>b</b>, <b>A</b>와 <b>B</b>의 " + pC.label + "을 <b>c</b>라 할 때, <b>" + exprStr + "</b>의 값은?",
        figure: svgPlatonicDual(S0.key),
        choices: m.choices,
        answer: m.answer,
        steps: [
          S0.name + "는 면이 " + S0.F + "개이므로 각 면의 중심을 꼭짓점으로 연결한 정다면체 A는 꼭짓점이 " + S0.F + "개인 " + A.name + "이다.",
          A.name + " A는 면이 " + A.F + "개이므로 A의 각 면의 중심을 꼭짓점으로 연결한 정다면체 B는 꼭짓점이 " + A.F + "개인 " + B.name + "이다.",
          "A(" + A.name + ")에서 a = " + a + ", B(" + B.name + ")에서 b = " + b + "이고, c = " + A[pC.key] + " + " + B[pC.key] + " = " + c + "이다.",
          "따라서 " + exprStr + " = " + fmtExprSub(ex[0], ex[1], ex[2], a, b, c) + " = " + ans + "이므로 정답은 " + m.mark + "번이다."
        ],
        figureSol: null
      };
    }
  });

  // u4-t2-L3: 정육면체 속 정사면체(50) + 정팔면체(22) + k개 꼭짓점 삼각뿔 절단(460+) → 약 530개
  BANK.generators.push({
    id: "u4-t2-L3",
    unit: 4,
    topic: "정다면체",
    level: 3,
    gen: function (R) {
      // 모든 유효 문제를 균등 리스트로 구축하여 300개 이상 균일 분포 확보
      var pool = [];
      // Mode A: 정육면체 속 정사면체 (원본 구조)
      for (var s = 3; s <= 27; s++) {
        pool.push({ mode: "tet", s: s, vset: 0 });
        if (s % 3 === 0) pool.push({ mode: "tet", s: s, vset: 1 });
      }
      // Mode B: 정육면체 속 정팔면체
      for (var s = 4; s <= 24; s += 2) {
        pool.push({ mode: "oct", s: s, askRem: false });
        pool.push({ mode: "oct", s: s, askRem: true });
      }
      // Mode C: 정육면체에서 k개의 꼭짓점을 거리 p만큼 잘라낸 입체도형 (6 | k*p^3 → 정수 부피)
      var ks = [2, 3, 4, 6, 8];
      for (var s = 6; s <= 28; s++) {
        var maxP = Math.floor(s / 2);
        for (var p = 2; p <= maxP; p++) {
          for (var ki = 0; ki < ks.length; ki++) {
            var k = ks[ki];
            if ((k * p * p * p) % 6 === 0) {
              pool.push({ mode: "cut", s: s, p: p, k: k });
            }
          }
        }
      }

      var item = R.pick(pool);

      if (item.mode === "tet") {
        var s = item.s;
        var vCube = s * s * s;
        var vNum = vCube, vDen = 3;
        var ansStr = R.frac(vNum, vDen) + " cm³";
        var vLabels = item.vset === 0
          ? { verts: "A, C, F, H", name: "A-CFH", rem: "B, D, E, G", one: "B-ACF", e1: "BA, BC, BF" }
          : { verts: "B, D, E, G", name: "B-DEG", rem: "A, C, F, H", one: "A-BDE", e1: "AB, AD, AE" };

        var dList = [
          R.frac(vCube, 2) + " cm³",
          R.frac(2 * vCube, 3) + " cm³",
          R.frac(vCube, 6) + " cm³",
          R.frac(vCube, 4) + " cm³",
          R.frac(5 * vCube, 6) + " cm³",
          vCube + " cm³",
          R.frac(vCube + 18, 3) + " cm³"
        ];
        var m = R.mc(ansStr, dList);

        var fig = "<svg viewBox='0 0 320 230' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linejoin='round'><rect x='85' y='80' width='110' height='110'/><polyline points='85,80 135,42 245,42 195,80'/><polyline points='245,42 245,152 195,190'/><g stroke-dasharray='5 4' stroke-opacity='0.55'><line x1='135' y1='42' x2='135' y2='152'/><line x1='85' y1='190' x2='135' y2='152'/><line x1='135' y1='152' x2='245' y2='152'/></g>" +
          (item.vset === 0
            ? "<g stroke='#1f6feb' stroke-width='2.2'><polygon points='135,42 195,80 85,190' fill='#1f6feb' fill-opacity='0.14'/><line x1='195' y1='80' x2='245' y2='152'/></g><g stroke='#1f6feb' stroke-width='1.8' stroke-dasharray='5 4'><line x1='135' y1='42' x2='245' y2='152'/><line x1='85' y1='190' x2='245' y2='152'/></g>"
            : "<g stroke='#1f6feb' stroke-width='2.2'><polygon points='85,80 245,42 195,190' fill='#1f6feb' fill-opacity='0.14'/></g><g stroke='#1f6feb' stroke-width='1.8' stroke-dasharray='5 4'><line x1='85' y1='80' x2='135' y2='152'/><line x1='245' y1='42' x2='135' y2='152'/><line x1='195' y1='190' x2='135' y2='152'/></g>") +
          "<g font-size='15' fill='currentColor' stroke='none'><text x='122' y='36'>A</text><text x='68' y='84'>B</text><text x='201' y='88'>C</text><text x='251' y='44'>D</text><text x='120' y='152'>E</text><text x='68' y='198'>F</text><text x='199' y='204'>G</text><text x='252' y='158'>H</text><text x='140' y='214' text-anchor='middle' fill='#1f6feb'>" + s + " cm</text></g></svg>";

        var figSol = "<svg viewBox='0 0 320 225' fill='none' stroke='currentColor' stroke-width='1.5' stroke-linejoin='round'><rect x='85' y='75' width='110' height='110' stroke-opacity='0.5'/><polyline points='85,75 135,37 245,37 195,75' stroke-opacity='0.5'/><polyline points='245,37 245,147 195,185' stroke-opacity='0.5'/><g stroke-dasharray='4 4' stroke-opacity='0.4'><line x1='135' y1='37' x2='135' y2='147'/><line x1='85' y1='185' x2='135' y2='147'/><line x1='135' y1='147' x2='245' y2='147'/></g><polygon points='85,75 135,37 195,75' fill='#d73a49' fill-opacity='0.20' stroke='#d73a49' stroke-width='2'/><polygon points='85,75 195,75 85,185' fill='#d73a49' fill-opacity='0.14' stroke='#d73a49' stroke-width='2'/><line x1='135' y1='37' x2='85' y2='185' stroke='#d73a49' stroke-width='2'/><g font-size='14' fill='currentColor' stroke='none'><text x='160' y='212' text-anchor='middle' fill='#d73a49'>합동인 삼각뿔 4개(각 부피 " + R.frac(vCube, 6) + " cm³)를 제외</text></g></svg>";

        return {
          q: "그림과 같이 한 모서리의 길이가 <b>" + s + " cm</b>인 정육면체 ABCD-EFGH에서 네 꼭짓점 " + vLabels.verts + "를 연결하여 정다면체 " + vLabels.name + "를 만들었다. 이 정다면체의 부피는?",
          figure: fig,
          choices: m.choices,
          answer: m.answer,
          steps: [
            "선택한 네 꼭짓점을 잇는 6개의 선분은 모두 합동인 정사각형의 대각선이므로 길이가 같다. 따라서 입체도형 " + vLabels.name + "는 정사면체이다.",
            "원래 정육면체의 부피는 " + s + " × " + s + " × " + s + " = " + vCube + " (cm³)이다.",
            "정육면체에서 정사면체를 제외하면 꼭짓점 " + vLabels.rem + "를 각각 포함하는 합동인 삼각뿔 4개가 남는다. 삼각뿔 " + vLabels.one + "의 부피는 (1/3) × (1/2 × " + s + " × " + s + ") × " + s + " = " + R.frac(vCube, 6) + " (cm³)이다.",
            "4개의 삼각뿔의 부피의 합은 " + R.frac(vCube, 6) + " × 4 = " + R.frac(2 * vCube, 3) + " (cm³)이므로 정사면체의 부피는 " + vCube + " − " + R.frac(2 * vCube, 3) + " = " + ansStr + "이고 정답은 " + m.mark + "번이다."
          ],
          figureSol: figSol
        };
      }

      if (item.mode === "oct") {
        var s = item.s;
        var vCube = s * s * s;
        var vOctNum = vCube, vOctDen = 6;
        var ansNum = item.askRem ? 5 * vCube : vCube;
        var ansDen = 6;
        var ansStr = R.frac(ansNum, ansDen) + " cm³";
        var dList = [
          R.frac(item.askRem ? vCube : 5 * vCube, 6) + " cm³",
          R.frac(vCube, 3) + " cm³",
          R.frac(vCube, 2) + " cm³",
          R.frac(2 * vCube, 3) + " cm³",
          R.frac(vCube, 4) + " cm³",
          R.frac(3 * vCube, 4) + " cm³",
          vCube + " cm³"
        ];
        var m = R.mc(ansStr, dList);

        var fig = "<svg viewBox='0 0 320 220' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linejoin='round'><rect x='85' y='72' width='110' height='110'/><polyline points='85,72 135,34 245,34 195,72'/><polyline points='245,34 245,144 195,182'/><g stroke-dasharray='5 4' stroke-opacity='0.55'><line x1='135' y1='34' x2='135' y2='144'/><line x1='85' y1='182' x2='135' y2='144'/><line x1='135' y1='144' x2='245' y2='144'/></g><g stroke='#1f6feb' stroke-width='2'><polygon points='165,53 110,108 140,127' fill='#1f6feb' fill-opacity='0.14'/><polygon points='165,53 140,127 220,108' fill='#1f6feb' fill-opacity='0.08'/><polyline points='110,108 165,163 220,108'/><line x1='140' y1='127' x2='165' y2='163'/></g><g stroke='#1f6feb' stroke-width='1.6' stroke-dasharray='4 4' stroke-opacity='0.75'><line x1='165' y1='53' x2='190' y2='89'/><line x1='165' y1='163' x2='190' y2='89'/><polyline points='110,108 190,89 220,108'/></g><text x='140' y='208' text-anchor='middle' font-size='15' fill='#1f6feb' stroke='none'>" + s + " cm</text></svg>";

        var half = s / 2;
        var baseSq = (s * s) / 2;
        var qText = item.askRem
          ? "그림과 같이 한 모서리의 길이가 <b>" + s + " cm</b>인 정육면체에서 각 면의 중심을 연결하여 만든 정팔면체를 잘라내고 남은 입체도형의 부피는?"
          : "그림과 같이 한 모서리의 길이가 <b>" + s + " cm</b>인 정육면체에서 각 면의 중심을 연결하여 정팔면체를 만들었다. 이 정팔면체의 부피는?";
        var steps = [
          "정육면체의 각 면의 중심을 연결한 정팔면체는 가운데 정사각형 단면을 공유하는 합동인 두 정사각뿔을 위아래로 붙인 모양이다.",
          "가운데 정사각형 단면은 한 변이 " + s + " cm인 정사각형의 각 변의 중점을 이은 것이므로 넓이는 (1/2) × " + s + " × " + s + " = " + baseSq + " (cm²)이고, 각 사각뿔의 높이는 " + half + " cm이다.",
          "따라서 정팔면체의 부피는 2 × (1/3) × " + baseSq + " × " + half + " = " + R.frac(vOctNum, vOctDen) + " (cm³)이다."
        ];
        if (item.askRem) {
          steps.push("정육면체의 부피는 " + s + "³ = " + vCube + " (cm³)이므로 남은 부분의 부피는 " + vCube + " − " + R.frac(vOctNum, vOctDen) + " = " + ansStr + "이고 정답은 " + m.mark + "번이다.");
        } else {
          steps.push("따라서 구하는 정팔면체의 부피는 " + ansStr + "이므로 정답은 " + m.mark + "번이다.");
        }
        return { q: qText, figure: fig, choices: m.choices, answer: m.answer, steps: steps, figureSol: null };
      }

      // Mode C: 정육면체에서 k개 꼭짓점 삼각뿔 절단 (정수 부피)
      var s = item.s, p = item.p, k = item.k;
      var vCube = s * s * s;
      var vCut = (k * p * p * p) / 6;
      var ans = vCube - vCut;
      var kDesc = k === 8 ? "모든 꼭짓점(8개)" : (k + "개의 꼭짓점");

      var cands = posInts([
        vCube - k * p * p * p / 2,
        vCube - k * p * p * p / 3,
        vCube - p * p * p,
        vCube - Math.round(p * p * p / 6),
        vCut,
        ans + vCut / 2,
        ans - vCut / 2,
        ans + p * p,
        ans - p * p,
        ans + 6
      ]);
      var m = R.mc(ans, cands, function (v) { return v + " cm³"; });

      var ratio = Math.min(0.46, Math.max(0.22, p / s));
      var d = r1(100 * ratio);
      var dx = r1(48 * ratio), dy = r1(36 * ratio);
      var fig = "<svg viewBox='0 0 320 225' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linejoin='round'><rect x='88' y='74' width='100' height='100'/><polyline points='88,74 136,38 236,38 188,74'/><polyline points='236,38 236,138 188,174'/><g stroke-dasharray='5 4' stroke-opacity='0.55'><line x1='136' y1='38' x2='136' y2='138'/><line x1='88' y1='174' x2='136' y2='138'/><line x1='136' y1='138' x2='236' y2='138'/></g>" +
        "<polygon points='" + r1(188 - d) + ",74 188," + r1(74 + d) + " " + r1(188 + dx) + "," + r1(74 - dy) + "' fill='#d73a49' fill-opacity='0.24' stroke='#d73a49' stroke-width='2'/>" +
        "<line x1='" + r1(188 - d) + "' y1='74' x2='188' y2='74' stroke='#d73a49' stroke-width='2.4'/>" +
        "<line x1='188' y1='74' x2='188' y2='" + r1(74 + d) + "' stroke='#d73a49' stroke-width='2.4'/>" +
        "<g font-size='14' fill='currentColor' stroke='none'><text x='138' y='198' text-anchor='middle' fill='#1f6feb'>" + s + " cm</text><text x='" + r1(188 - d / 2) + "' y='66' text-anchor='middle' fill='#d73a49' font-weight='bold'>" + p + " cm</text><text x='160' y='217' text-anchor='middle'>정육면체에서 " + kDesc + " 절단</text></g></svg>";

      return {
        q: "그림과 같이 한 모서리의 길이가 <b>" + s + " cm</b>인 정육면체의 " + kDesc + "에서, 각 꼭짓점에 모이는 세 모서리 위에 꼭짓점으로부터 <b>" + p + " cm</b> 떨어진 세 점을 지나는 평면으로 합동인 삼각뿔을 하나씩 잘라내었다. 남은 입체도형의 부피는?",
        figure: fig,
        choices: m.choices,
        answer: m.answer,
        steps: [
          "원래 정육면체의 부피는 " + s + " × " + s + " × " + s + " = " + vCube + " (cm³)이다.",
          "잘라낸 삼각뿔 1개는 서로 수직인 세 모서리의 길이가 모두 " + p + " cm이므로 부피는 (1/3) × (1/2 × " + p + " × " + p + ") × " + p + " = " + R.frac(p * p * p, 6) + " (cm³)이다.",
          "2 × " + p + " ≤ " + s + "이므로 잘라낸 " + k + "개의 삼각뿔은 서로 겹치지 않으며, 잘라낸 부피의 합은 " + R.frac(p * p * p, 6) + " × " + k + " = " + vCut + " (cm³)이다.",
          "따라서 남은 입체도형의 부피는 " + vCube + " − " + vCut + " = " + ans + " (cm³)이므로 정답은 " + m.mark + "번이다."
        ],
        figureSol: null
      };
    }
  });

  // ==================== 4-3. 회전체 ====================

  // u4-t3-L1: 원뿔(221) + 원기둥(221) + 원뿔대(975) → 1417개
  BANK.generators.push({
    id: "u4-t3-L1",
    unit: 4,
    topic: "회전체",
    level: 1,
    gen: function (R) {
      var shape = R.pick(["cone", "cyl", "frustum"]);
      var q, fig, ans, steps, cands;

      if (shape === "cone") {
        var h = R.int(4, 20);
        var r = R.int(3, 15);
        ans = r * h;
        var scaleH = Math.min(130, Math.max(82, Math.round(92 + (h - 10) * 2.5)));
        var scaleR = Math.min(88, Math.max(46, Math.round(66 + (r - 8) * 2.2)));
        var yBot = 168, yTop = yBot - scaleH;
        var ry = r1(Math.max(13, scaleR * 0.25));

        fig = "<svg viewBox='0 0 320 215' fill='none' stroke='currentColor' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'>" +
          "<line x1='160' y1='14' x2='160' y2='202' stroke-dasharray='6 4' stroke-width='1.5'/>" +
          "<path d='M145,24 C145,30 175,30 175,24' stroke='#1f6feb' stroke-width='1.6'/>" +
          "<polygon points='175,24 169,21 171,28' fill='#1f6feb' stroke='none'/>" +
          "<polygon points='160," + yTop + " 160," + yBot + " " + (160 + scaleR) + "," + yBot + "' fill='#1f6feb' fill-opacity='0.14' stroke='#1f6feb'/>" +
          "<line x1='160' y1='" + yTop + "' x2='" + (160 - scaleR) + "' y2='" + yBot + "'/>" +
          "<path d='M" + (160 - scaleR) + "," + yBot + " A" + scaleR + "," + ry + " 0 0 0 " + (160 + scaleR) + "," + yBot + "'/>" +
          "<path d='M" + (160 - scaleR) + "," + yBot + " A" + scaleR + "," + ry + " 0 0 1 " + (160 + scaleR) + "," + yBot + "' stroke-dasharray='5 4' stroke-opacity='0.7'/>" +
          "<polyline points='160," + (yBot - 12) + " 172," + (yBot - 12) + " 172," + yBot + "' stroke='#1f6feb' stroke-width='1.5'/>" +
          "<g font-size='15' fill='currentColor' stroke='none'>" +
          "<text x='167' y='" + (yTop + 2) + "'>A</text><text x='144' y='" + (yBot + 15) + "'>B</text><text x='" + (166 + scaleR) + "' y='" + (yBot + 6) + "'>C</text>" +
          "<text x='150' y='" + Math.round((yTop + yBot) / 2 + 5) + "' text-anchor='end'>" + h + " cm</text>" +
          "<text x='" + Math.round(160 + scaleR / 2) + "' y='" + (yBot + 19) + "' text-anchor='middle' fill='#1f6feb'>" + r + " cm</text></g></svg>";

        q = "그림과 같이 ∠B = 90°, AB = <b>" + h + " cm</b>, BC = <b>" + r + " cm</b>인 직각삼각형 ABC를 직선 AB를 회전축으로 하여 1회전 시킬 때 생기는 회전체를 회전축을 포함하는 평면으로 자른 단면의 넓이는?";
        cands = [
          (ans % 2 === 0 ? (ans / 2) + " cm²" : (ans + h) + " cm²"),
          (r * r) + "π cm²",
          (2 * ans) + " cm²",
          (ans + r) + " cm²",
          ans + "π cm²",
          (ans + 2 * h) + " cm²",
          (ans + 4) + " cm²",
          (ans + 10) + " cm²"
        ];
        var m = R.mc(ans + " cm²", cands);
        steps = [
          "직각삼각형 ABC를 직선 AB를 축으로 1회전 시키면 밑면의 반지름의 길이가 " + r + " cm, 높이가 " + h + " cm인 원뿔이 된다.",
          "이 원뿔을 회전축을 포함하는 평면으로 자른 단면은 밑변의 길이가 " + r + " × 2 = " + (2 * r) + " (cm)이고 높이가 " + h + " cm인 이등변삼각형이다.",
          "따라서 단면의 넓이는 (1/2) × " + (2 * r) + " × " + h + " = " + ans + " (cm²)이므로 정답은 " + m.mark + "번이다."
        ];
        return { q: q, figure: fig, choices: m.choices, answer: m.answer, steps: steps, figureSol: null };
      }

      if (shape === "cyl") {
        var h = R.int(4, 20);
        var r = R.int(3, 15);
        ans = 2 * r * h;
        var scaleH = Math.min(118, Math.max(76, Math.round(88 + (h - 10) * 2.2)));
        var scaleR = Math.min(82, Math.max(44, Math.round(62 + (r - 8) * 2.0)));
        var yBot = 164, yTop = yBot - scaleH;
        var ry = r1(Math.max(12, scaleR * 0.24));

        fig = "<svg viewBox='0 0 320 215' fill='none' stroke='currentColor' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'>" +
          "<line x1='160' y1='14' x2='160' y2='202' stroke-dasharray='6 4' stroke-width='1.5'/>" +
          "<path d='M145,24 C145,30 175,30 175,24' stroke='#1f6feb' stroke-width='1.6'/>" +
          "<polygon points='175,24 169,21 171,28' fill='#1f6feb' stroke='none'/>" +
          "<rect x='160' y='" + yTop + "' width='" + scaleR + "' height='" + scaleH + "' fill='#1f6feb' fill-opacity='0.14' stroke='#1f6feb'/>" +
          "<ellipse cx='160' cy='" + yTop + "' rx='" + scaleR + "' ry='" + ry + "'/>" +
          "<line x1='" + (160 - scaleR) + "' y1='" + yTop + "' x2='" + (160 - scaleR) + "' y2='" + yBot + "'/>" +
          "<path d='M" + (160 - scaleR) + "," + yBot + " A" + scaleR + "," + ry + " 0 0 0 " + (160 + scaleR) + "," + yBot + "'/>" +
          "<path d='M" + (160 - scaleR) + "," + yBot + " A" + scaleR + "," + ry + " 0 0 1 " + (160 + scaleR) + "," + yBot + "' stroke-dasharray='5 4' stroke-opacity='0.7'/>" +
          "<g font-size='15' fill='currentColor' stroke='none'>" +
          "<text x='144' y='" + (yTop - 6) + "'>A</text><text x='" + (166 + scaleR) + "' y='" + (yTop + 4) + "'>B</text>" +
          "<text x='" + (166 + scaleR) + "' y='" + (yBot + 8) + "'>C</text><text x='144' y='" + (yBot + 16) + "'>D</text>" +
          "<text x='150' y='" + Math.round((yTop + yBot) / 2 + 5) + "' text-anchor='end'>" + h + " cm</text>" +
          "<text x='" + Math.round(160 + scaleR / 2) + "' y='" + (yBot + 22) + "' text-anchor='middle' fill='#1f6feb'>" + r + " cm</text></g></svg>";

        q = "그림과 같이 가로의 길이가 <b>" + r + " cm</b>, 세로의 길이가 <b>" + h + " cm</b>인 직사각형 ABCD를 직선 AD를 회전축으로 하여 1회전 시킬 때 생기는 회전체를 회전축을 포함하는 평면으로 자른 단면의 넓이는?";
        cands = [
          (r * h) + " cm²",
          (r * r) + "π cm²",
          (2 * r * h) + "π cm²",
          (4 * r * h) + " cm²",
          (2 * r + 2 * h) + " cm²",
          (ans + 2 * r) + " cm²",
          (ans + 2 * h) + " cm²",
          (ans + 6) + " cm²"
        ];
        var m = R.mc(ans + " cm²", cands);
        steps = [
          "직사각형 ABCD를 직선 AD를 축으로 1회전 시키면 밑면의 반지름의 길이가 " + r + " cm, 높이가 " + h + " cm인 원기둥이 된다.",
          "이 원기둥을 회전축을 포함하는 평면으로 자른 단면은 가로의 길이가 " + r + " × 2 = " + (2 * r) + " (cm), 세로의 길이가 " + h + " cm인 직사각형이다.",
          "따라서 단면의 넓이는 " + (2 * r) + " × " + h + " = " + ans + " (cm²)이므로 정답은 " + m.mark + "번이다."
        ];
        return { q: q, figure: fig, choices: m.choices, answer: m.answer, steps: steps, figureSol: null };
      }

      // frustum
      var h = R.int(4, 18);
      var r1v = R.int(2, 10);
      var r2v = R.int(r1v + 2, 15);
      ans = (r1v + r2v) * h;
      var scaleH = Math.min(108, Math.max(72, Math.round(80 + (h - 9) * 2)));
      var sR2 = Math.min(96, Math.max(66, Math.round(54 + r2v * 2.8)));
      var sR1 = Math.max(28, Math.round(sR2 * (r1v / r2v)));
      var yBot = 158, yTop = yBot - scaleH;
      var ry1 = r1(Math.max(9, sR1 * 0.24)), ry2 = r1(Math.max(15, sR2 * 0.23));

      fig = "<svg viewBox='0 0 320 215' fill='none' stroke='currentColor' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'>" +
        "<line x1='160' y1='14' x2='160' y2='202' stroke-dasharray='6 4' stroke-width='1.5'/>" +
        "<path d='M145,24 C145,30 175,30 175,24' stroke='#1f6feb' stroke-width='1.6'/>" +
        "<polygon points='175,24 169,21 171,28' fill='#1f6feb' stroke='none'/>" +
        "<polygon points='160," + yTop + " " + (160 + sR1) + "," + yTop + " " + (160 + sR2) + "," + yBot + " 160," + yBot + "' fill='#1f6feb' fill-opacity='0.14' stroke='#1f6feb'/>" +
        "<ellipse cx='160' cy='" + yTop + "' rx='" + sR1 + "' ry='" + ry1 + "'/>" +
        "<line x1='" + (160 - sR1) + "' y1='" + yTop + "' x2='" + (160 - sR2) + "' y2='" + yBot + "'/>" +
        "<path d='M" + (160 - sR2) + "," + yBot + " A" + sR2 + "," + ry2 + " 0 0 0 " + (160 + sR2) + "," + yBot + "'/>" +
        "<path d='M" + (160 - sR2) + "," + yBot + " A" + sR2 + "," + ry2 + " 0 0 1 " + (160 + sR2) + "," + yBot + "' stroke-dasharray='5 4' stroke-opacity='0.7'/>" +
        "<polyline points='160," + (yTop + 10) + " 170," + (yTop + 10) + " 170," + yTop + "' stroke='#1f6feb' stroke-width='1.4'/>" +
        "<polyline points='160," + (yBot - 10) + " 170," + (yBot - 10) + " 170," + yBot + "' stroke='#1f6feb' stroke-width='1.4'/>" +
        "<g font-size='14' fill='currentColor' stroke='none'>" +
        "<text x='145' y='" + (yTop - 4) + "'>A</text><text x='" + (166 + sR1) + "' y='" + (yTop + 2) + "'>B</text>" +
        "<text x='" + (166 + sR2) + "' y='" + (yBot + 6) + "'>C</text><text x='145' y='" + (yBot + 16) + "'>D</text>" +
        "<text x='" + Math.round(160 + sR1 / 2) + "' y='" + (yTop - 5) + "' text-anchor='middle' fill='#1f6feb'>" + r1v + " cm</text>" +
        "<text x='" + Math.round(160 + sR2 / 2) + "' y='" + (yBot + 20) + "' text-anchor='middle' fill='#1f6feb'>" + r2v + " cm</text>" +
        "<text x='150' y='" + Math.round((yTop + yBot) / 2 + 5) + "' text-anchor='end'>" + h + " cm</text></g></svg>";

      q = "그림과 같이 ∠A = ∠D = 90°이고 AB = <b>" + r1v + " cm</b>, DC = <b>" + r2v + " cm</b>, AD = <b>" + h + " cm</b>인 사다리꼴 ABCD를 직선 AD를 회전축으로 하여 1회전 시킬 때 생기는 회전체를 회전축을 포함하는 평면으로 자른 단면의 넓이는?";
      cands = [
        (ans % 2 === 0 ? (ans / 2) + " cm²" : (r2v * h) + " cm²"),
        (2 * ans) + " cm²",
        (r2v * h) + " cm²",
        (r2v * r2v) + "π cm²",
        ans + "π cm²",
        (ans + r1v * h) + " cm²",
        (ans + 2 * h) + " cm²",
        (ans + 8) + " cm²"
      ];
      var m = R.mc(ans + " cm²", cands);
      steps = [
        "사다리꼴 ABCD를 직선 AD를 축으로 1회전 시키면 윗면의 반지름이 " + r1v + " cm, 아랫면의 반지름이 " + r2v + " cm, 높이가 " + h + " cm인 원뿔대가 된다.",
        "이 원뿔대를 회전축을 포함하는 평면으로 자른 단면은 윗변이 " + (2 * r1v) + " cm, 아랫변이 " + (2 * r2v) + " cm, 높이가 " + h + " cm인 사다리꼴이다.",
        "따라서 단면의 넓이는 (1/2) × (" + (2 * r1v) + " + " + (2 * r2v) + ") × " + h + " = " + ans + " (cm²)이므로 정답은 " + m.mark + "번이다."
      ];
      return { q: q, figure: fig, choices: m.choices, answer: m.answer, steps: steps, figureSol: null };
    }
  });

  // u4-t3-L2: 원뿔대(피타고라스 18쌍 × r1 2~18 = 306개) + 원기둥(r 2~15 × h 3~18 = 224개) → 530개
  BANK.generators.push({
    id: "u4-t3-L2",
    unit: 4,
    topic: "회전체",
    level: 2,
    gen: function (R) {
      // 비율에 맞춰 원뿔대(58%) / 원기둥(42%) 선택
      var isFrustum = R.int(1, 530) <= 306;

      if (isFrustum) {
        var triples = [
          [3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [9, 12, 15], [12, 9, 15],
          [12, 16, 20], [16, 12, 20], [15, 20, 25], [20, 15, 25],
          [5, 12, 13], [12, 5, 13], [10, 24, 26], [24, 10, 26],
          [8, 15, 17], [15, 8, 17], [7, 24, 25], [24, 7, 25]
        ];
        var tr = R.pick(triples);
        var d = tr[0], h = tr[1], l = tr[2];
        var r1v = R.int(2, 18);
        var r2v = r1v + d;

        var piCoeff = 2 * (r1v + r2v);
        var numPart = 2 * l;
        var ansStr = "(" + piCoeff + "π + " + numPart + ") cm";

        var cands = [
          piCoeff + "π cm",
          "(" + (r1v + r2v) + "π + " + numPart + ") cm",
          "(" + piCoeff + "π + " + l + ") cm",
          "(" + piCoeff + "π + " + (2 * h) + ") cm",
          "(" + (2 * r2v) + "π + " + numPart + ") cm",
          "(" + (2 * d) + "π + " + numPart + ") cm",
          "(" + piCoeff + "π + " + (l + h) + ") cm"
        ];
        var m = R.mc(ansStr, cands);

        var fig = "<svg viewBox='0 0 320 215' fill='none' stroke='currentColor' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'>" +
          "<line x1='160' y1='18' x2='160' y2='200' stroke-dasharray='6 4' stroke-width='1.5'/>" +
          "<path d='M145,28 C145,34 175,34 175,28' stroke='#1f6feb' stroke-width='1.6'/>" +
          "<polygon points='175,28 169,25 171,32' fill='#1f6feb' stroke='none'/>" +
          "<polygon points='160,64 212,64 264,144 160,144' fill='#1f6feb' fill-opacity='0.14' stroke='#1f6feb'/>" +
          "<ellipse cx='160' cy='64' rx='52' ry='14'/>" +
          "<line x1='108' y1='64' x2='56' y2='144'/>" +
          "<path d='M56,144 A104,24 0 0 0 264,144'/>" +
          "<path d='M56,144 A104,24 0 0 1 264,144' stroke-dasharray='5 4' stroke-opacity='0.7'/>" +
          "<polyline points='160,74 170,74 170,64' stroke='#1f6feb' stroke-width='1.4'/>" +
          "<polyline points='160,134 170,134 170,144' stroke='#1f6feb' stroke-width='1.4'/>" +
          "<g font-size='14' fill='currentColor' stroke='none'>" +
          "<text x='145' y='60'>A</text><text x='218' y='62'>B</text><text x='270' y='150'>C</text><text x='145' y='160'>D</text>" +
          "<text x='186' y='58' text-anchor='middle' fill='#1f6feb'>" + r1v + " cm</text>" +
          "<text x='212' y='164' text-anchor='middle' fill='#1f6feb'>" + r2v + " cm</text>" +
          "<text x='150' y='108' text-anchor='end'>" + h + " cm</text>" +
          "<text x='250' y='102'>" + l + " cm</text></g></svg>";

        var figSol = "<svg viewBox='0 0 320 190' fill='none' stroke='#d73a49' stroke-width='2.2' stroke-linejoin='round'>" +
          "<path d='M110,72 A75,75 0 0 0 210,72 L248,128 A145,145 0 0 1 72,128 Z' fill='#d73a49' fill-opacity='0.10'/>" +
          "<g font-size='14' fill='#d73a49' stroke='none'>" +
          "<text x='160' y='74' text-anchor='middle'>" + (2 * r1v) + "π cm</text>" +
          "<text x='160' y='176' text-anchor='middle'>" + (2 * r2v) + "π cm</text>" +
          "<text x='74' y='96' text-anchor='end'>" + l + " cm</text>" +
          "<text x='246' y='96'>" + l + " cm</text></g></svg>";

        return {
          q: "그림과 같이 ∠A = ∠D = 90°이고 AB = <b>" + r1v + " cm</b>, DC = <b>" + r2v + " cm</b>, AD = <b>" + h + " cm</b>, BC = <b>" + l + " cm</b>인 사다리꼴 ABCD를 직선 AD를 회전축으로 하여 1회전 시킬 때 생기는 회전체의 전개도에서 옆면의 둘레의 길이는?",
          figure: fig,
          choices: m.choices,
          answer: m.answer,
          steps: [
            "사다리꼴 ABCD를 직선 AD를 축으로 1회전 시키면 윗면의 반지름이 " + r1v + " cm, 아랫면의 반지름이 " + r2v + " cm, 모선의 길이가 " + l + " cm인 원뿔대가 된다.",
            "원뿔대의 전개도에서 옆면의 둘레는 두 밑면의 원주와 양쪽 모선 2개의 길이의 합과 같다.",
            "윗면의 둘레는 2π × " + r1v + " = " + (2 * r1v) + "π (cm), 아랫면의 둘레는 2π × " + r2v + " = " + (2 * r2v) + "π (cm)이고, 두 모선의 합은 " + l + " × 2 = " + numPart + " (cm)이다.",
            "따라서 옆면의 둘레의 길이는 " + (2 * r1v) + "π + " + (2 * r2v) + "π + " + numPart + " = " + ansStr + "이므로 정답은 " + m.mark + "번이다."
          ],
          figureSol: figSol
        };
      }

      // 원기둥 옆면 둘레
      var r = R.int(2, 15);
      var h = R.int(3, 18);
      var piCoeff = 4 * r;
      var numPart = 2 * h;
      var ansStr = "(" + piCoeff + "π + " + numPart + ") cm";
      var cands = [
        "(" + (2 * r) + "π + " + numPart + ") cm",
        "(" + piCoeff + "π + " + h + ") cm",
        "(" + (2 * r) + "π + " + h + ") cm",
        piCoeff + "π cm",
        (2 * r * h) + "π cm",
        "(" + piCoeff + "π + " + (4 * h) + ") cm"
      ];
      var m = R.mc(ansStr, cands);

      var fig = "<svg viewBox='0 0 320 215' fill='none' stroke='currentColor' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'>" +
        "<line x1='160' y1='16' x2='160' y2='200' stroke-dasharray='6 4' stroke-width='1.5'/>" +
        "<path d='M145,26 C145,32 175,32 175,26' stroke='#1f6feb' stroke-width='1.6'/>" +
        "<polygon points='175,26 169,23 171,30' fill='#1f6feb' stroke='none'/>" +
        "<rect x='160' y='56' width='68' height='98' fill='#1f6feb' fill-opacity='0.14' stroke='#1f6feb'/>" +
        "<ellipse cx='160' cy='56' rx='68' ry='16'/>" +
        "<line x1='92' y1='56' x2='92' y2='154'/>" +
        "<path d='M92,154 A68,16 0 0 0 228,154'/>" +
        "<path d='M92,154 A68,16 0 0 1 228,154' stroke-dasharray='5 4' stroke-opacity='0.7'/>" +
        "<g font-size='14' fill='currentColor' stroke='none'>" +
        "<text x='145' y='52'>A</text><text x='234' y='60'>B</text><text x='234' y='160'>C</text><text x='145' y='168'>D</text>" +
        "<text x='194' y='50' text-anchor='middle' fill='#1f6feb'>" + r + " cm</text>" +
        "<text x='236' y='110'>" + h + " cm</text></g></svg>";

      var figSol = "<svg viewBox='0 0 320 175' fill='none' stroke='#d73a49' stroke-width='2.2' stroke-linejoin='round'>" +
        "<rect x='64' y='44' width='192' height='86' fill='#d73a49' fill-opacity='0.10'/>" +
        "<g font-size='14' fill='#d73a49' stroke='none'>" +
        "<text x='160' y='34' text-anchor='middle'>" + (2 * r) + "π cm</text>" +
        "<text x='160' y='150' text-anchor='middle'>" + (2 * r) + "π cm</text>" +
        "<text x='54' y='92' text-anchor='end'>" + h + " cm</text>" +
        "<text x='266' y='92'>" + h + " cm</text></g></svg>";

      return {
        q: "그림과 같이 AB = <b>" + r + " cm</b>, BC = <b>" + h + " cm</b>인 직사각형 ABCD를 직선 AD를 회전축으로 하여 1회전 시킬 때 생기는 회전체의 전개도에서 옆면의 둘레의 길이는?",
        figure: fig,
        choices: m.choices,
        answer: m.answer,
        steps: [
          "직사각형 ABCD를 직선 AD를 축으로 1회전 시키면 밑면의 반지름의 길이가 " + r + " cm, 높이가 " + h + " cm인 원기둥이 된다.",
          "이 원기둥의 전개도에서 옆면은 가로의 길이가 밑면의 원주인 2π × " + r + " = " + (2 * r) + "π (cm)이고 세로의 길이가 " + h + " cm인 직사각형이다.",
          "따라서 옆면의 둘레의 길이는 2 × (" + (2 * r) + "π + " + h + ") = " + ansStr + "이므로 정답은 " + m.mark + "번이다."
        ],
        figureSol: figSol
      };
    }
  });

  // u4-t3-L3: 직각삼각형 빗변회전(40) + 둔각삼각형 외부수선(420+) + 사다리꼴 짧은변 축(320+) → 약 780개
  BANK.generators.push({
    id: "u4-t3-L3",
    unit: 4,
    topic: "회전체",
    level: 3,
    gen: function (R) {
      var pool = [];
      // Type 1: 직각삼각형 ABC 빗변 AC 축 회전 (원본 구조)
      var prims = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]];
      for (var i = 0; i < prims.length; i++) {
        var maxK = i === 0 ? 8 : (i === 1 ? 3 : 2);
        for (var k = 1; k <= maxK; k++) {
          var a = prims[i][0] * k, b = prims[i][1] * k, c = prims[i][2] * k;
          pool.push({ type: 1, a: a, b: b, c: c });
          pool.push({ type: 1, a: b, b: a, c: c });
        }
      }
      // Type 2: 둔각삼각형 ABC 변 AC 축 회전 (큰 원뿔 − 작은 원뿔, 정수 π)
      for (var r = 3; r <= 12; r++) {
        for (var d = 3; d <= 14; d++) {
          if ((r * r * d) % 3 !== 0) continue;
          for (var h2 = 2; h2 <= 7; h2++) {
            pool.push({ type: 2, r: r, d: d, h2: h2 });
          }
        }
      }
      // Type 3: 직각사다리꼴 ABCD 짧은 밑변 AD 축 회전 (원기둥 − 원뿔, 정수 π)
      for (var r = 3; r <= 10; r++) {
        for (var h1 = 2; h1 <= 10; h1++) {
          for (var h2 = h1 + 3; h2 <= 16; h2++) {
            if ((r * r * (h1 + 2 * h2)) % 3 !== 0) continue;
            pool.push({ type: 3, r: r, h1: h1, h2: h2 });
          }
        }
      }

      var it = R.pick(pool);

      if (it.type === 1) {
        var a = it.a, b = it.b, c = it.c;
        var bhStr = R.frac(a * b, c);
        var vNum = a * a * b * b, vDen = 3 * c;
        var ansStr = fmtPiFrac(R, vNum, vDen, "cm³");
        var dList = [
          fmtPiFrac(R, a * a * b * b, c, "cm³"),
          fmtPiFrac(R, a * a * b * b, 2 * c, "cm³"),
          fmtPiFrac(R, a * a * b * b, 6 * c, "cm³"),
          fmtPiFrac(R, 2 * a * a * b * b, 3 * c, "cm³"),
          fmtPiFrac(R, a * a * b, 3, "cm³"),
          fmtPiFrac(R, a * b * b, 3, "cm³"),
          fmtPiFrac(R, a * b * c, 3, "cm³")
        ];
        var m = R.mc(ansStr, dList);

        // 빗변 AC(34..209) 위의 반원에 B를 놓아 ∠B = 90°를 정확히 표현
        var ahFrac = (a * a) / (c * c);
        var by = Math.round(34 + 175 * ahFrac);
        by = Math.max(66, Math.min(176, by));
        var rxB = Math.round(Math.sqrt((by - 34) * (209 - by)));
        var bx = 160 + rxB, lx = 160 - rxB;
        var lenBA = Math.sqrt(rxB * rxB + (by - 34) * (by - 34));
        var lenBC = Math.sqrt(rxB * rxB + (209 - by) * (209 - by));
        var uBAx = -rxB / lenBA, uBAy = (34 - by) / lenBA;
        var uBCx = -rxB / lenBC, uBCy = (209 - by) / lenBC;
        var sq = 11;
        var ra1x = r1(bx + sq * uBAx), ra1y = r1(by + sq * uBAy);
        var ra2x = r1(bx + sq * (uBAx + uBCx)), ra2y = r1(by + sq * (uBAy + uBCy));
        var ra3x = r1(bx + sq * uBCx), ra3y = r1(by + sq * uBCy);

        var fig = "<svg viewBox='0 0 320 235' fill='none' stroke='currentColor' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'>" +
          "<line x1='160' y1='14' x2='160' y2='224' stroke-dasharray='6 4' stroke-width='1.5'/>" +
          "<path d='M145,22 C145,28 175,28 175,22' stroke='#1f6feb' stroke-width='1.6'/>" +
          "<polygon points='175,22 169,19 171,26' fill='#1f6feb' stroke='none'/>" +
          "<polygon points='160,34 " + bx + "," + by + " 160,209' fill='#1f6feb' fill-opacity='0.13' stroke='#1f6feb'/>" +
          "<polyline points='160,34 " + lx + "," + by + " 160,209'/>" +
          "<path d='M" + lx + "," + by + " A" + rxB + ",18 0 0 0 " + bx + "," + by + "'/>" +
          "<path d='M" + lx + "," + by + " A" + rxB + ",18 0 0 1 " + bx + "," + by + "' stroke-dasharray='5 4' stroke-opacity='0.7'/>" +
          "<polyline points='" + ra1x + "," + ra1y + " " + ra2x + "," + ra2y + " " + ra3x + "," + ra3y + "' stroke='#1f6feb' stroke-width='1.5'/>" +
          "<path d='M153,34 L145,34 L145,209 L153,209' stroke='currentColor' stroke-width='1.2'/>" +
          "<g font-size='14' fill='currentColor' stroke='none'>" +
          "<text x='168' y='38'>A</text><text x='" + (bx + 7) + "' y='" + (by + 5) + "'>B</text><text x='168' y='216'>C</text>" +
          "<text x='" + Math.round((160 + bx) / 2 + 14) + "' y='" + Math.round((34 + by) / 2 - 4) + "'>" + a + " cm</text>" +
          "<text x='" + Math.round((160 + bx) / 2 + 14) + "' y='" + Math.round((by + 209) / 2 + 12) + "'>" + b + " cm</text>" +
          "<text x='114' y='136' text-anchor='middle'>" + c + " cm</text></g></svg>";

        var byS = by - 6;
        var figSol = "<svg viewBox='0 0 320 225' fill='none' stroke='currentColor' stroke-width='1.8' stroke-linejoin='round'>" +
          "<polygon points='160,28 " + bx + "," + byS + " 160,203' fill='#1f6feb' fill-opacity='0.10' stroke='#1f6feb'/>" +
          "<polyline points='160,28 " + lx + "," + byS + " 160,203' stroke-opacity='0.5'/>" +
          "<path d='M" + lx + "," + byS + " A" + rxB + ",18 0 0 0 " + bx + "," + byS + "' stroke-opacity='0.6'/>" +
          "<path d='M" + lx + "," + byS + " A" + rxB + ",18 0 0 1 " + bx + "," + byS + "' stroke-dasharray='5 4' stroke-opacity='0.5'/>" +
          "<line x1='160' y1='" + byS + "' x2='" + bx + "' y2='" + byS + "' stroke='#d73a49' stroke-width='2.2'/>" +
          "<polyline points='160," + (byS - 12) + " 172," + (byS - 12) + " 172," + byS + "' stroke='#d73a49' stroke-width='1.5'/>" +
          "<g font-size='14' fill='currentColor' stroke='none'>" +
          "<text x='166' y='28'>A</text><text x='" + (bx + 6) + "' y='" + (byS + 5) + "'>B</text><text x='166' y='212'>C</text>" +
          "<text x='145' y='" + (byS + 5) + "' fill='#d73a49' font-weight='bold'>H</text>" +
          "<text x='" + Math.round(160 + rxB / 2) + "' y='" + (byS - 8) + "' text-anchor='middle' fill='#d73a49' font-weight='bold'>r = " + bhStr + " cm</text></g></svg>";

        return {
          q: "그림과 같이 ∠B = 90°, AB = <b>" + a + " cm</b>, BC = <b>" + b + " cm</b>, AC = <b>" + c + " cm</b>인 직각삼각형 ABC를 빗변 AC를 회전축으로 하여 1회전 시킬 때 생기는 회전체의 부피는?",
          figure: fig,
          choices: m.choices,
          answer: m.answer,
          steps: [
            "꼭짓점 B에서 빗변 AC에 내린 수선의 발을 H라 하면, 만들어지는 회전체는 반지름의 길이가 BH인 원을 밑면으로 공유하는 두 원뿔을 붙인 모양이다.",
            "직각삼각형 ABC의 넓이를 두 가지 방법으로 구하면 (1/2) × " + a + " × " + b + " = (1/2) × " + c + " × BH이므로 BH = " + bhStr + " (cm)이다.",
            "두 원뿔의 높이의 합은 AH + CH = AC = " + c + " (cm)이므로 전체 부피는 (1/3) × π × (" + bhStr + ")² × " + c + "이다.",
            "따라서 회전체의 부피는 " + ansStr + "이므로 정답은 " + m.mark + "번이다."
          ],
          figureSol: figSol
        };
      }

      if (it.type === 2) {
        var r = it.r, d = it.d, h2 = it.h2;
        var hBig = d + h2;
        var vAns = (r * r * d) / 3;
        var vBig = (r * r * hBig); // /3
        var vSmall = (r * r * h2); // /3
        var cands = posInts([
          r * r * d,
          Math.floor(vBig / 3) === vBig / 3 ? vBig / 3 : vAns * 2,
          Math.floor((vBig + vSmall) / 3) === (vBig + vSmall) / 3 ? (vBig + vSmall) / 3 : vAns + r * r,
          Math.floor(vSmall / 3) === vSmall / 3 ? vSmall / 3 : Math.max(1, vAns - r),
          2 * vAns,
          vAns + r * r,
          Math.max(1, Math.round(vAns / 2))
        ]);
        var m = R.mc(vAns, cands, function (v) { return v + "π cm³"; });

        var fig = "<svg viewBox='0 0 320 225' fill='none' stroke='currentColor' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'>" +
          "<line x1='160' y1='14' x2='160' y2='210' stroke-dasharray='6 4' stroke-width='1.5'/>" +
          "<path d='M145,22 C145,28 175,28 175,22' stroke='#1f6feb' stroke-width='1.6'/>" +
          "<polygon points='175,22 169,19 171,26' fill='#1f6feb' stroke='none'/>" +
          "<polygon points='160,40 242,172 160,124' fill='#1f6feb' fill-opacity='0.15' stroke='#1f6feb'/>" +
          "<line x1='160' y1='40' x2='78' y2='172'/>" +
          "<line x1='160' y1='124' x2='78' y2='172' stroke-dasharray='5 4' stroke-opacity='0.7'/>" +
          "<line x1='160' y1='172' x2='242' y2='172' stroke='#d73a49' stroke-dasharray='4 4' stroke-width='1.6'/>" +
          "<polyline points='160,160 172,160 172,172' stroke='#d73a49' stroke-width='1.4'/>" +
          "<path d='M78,172 A82,18 0 0 0 242,172'/>" +
          "<path d='M78,172 A82,18 0 0 1 242,172' stroke-dasharray='5 4' stroke-opacity='0.7'/>" +
          "<g font-size='14' fill='currentColor' stroke='none'>" +
          "<text x='167' y='42'>A</text><text x='248' y='176'>B</text><text x='145' y='128'>C</text><text x='144' y='184'>H</text>" +
          "<text x='150' y='88' text-anchor='end'>" + d + " cm</text>" +
          "<text x='150' y='154' text-anchor='end'>" + h2 + " cm</text>" +
          "<text x='204' y='194' text-anchor='middle' fill='#d73a49'>" + r + " cm</text></g></svg>";

        var figSol = "<svg viewBox='0 0 320 205' fill='none' stroke='currentColor' stroke-width='1.7' stroke-linejoin='round'>" +
          "<polyline points='78,158 160,30 242,158' stroke='#1f6feb' stroke-width='2'/>" +
          "<polygon points='78,158 160,112 242,158' fill='#d73a49' fill-opacity='0.14' stroke='#d73a49' stroke-dasharray='5 4'/>" +
          "<path d='M78,158 A82,16 0 0 0 242,158' stroke='#1f6feb'/>" +
          "<text x='160' y='194' text-anchor='middle' font-size='14' fill='#d73a49' stroke='none'>큰 원뿔(높이 " + hBig + " cm) − 아래 작은 원뿔(높이 " + h2 + " cm)</text></svg>";

        return {
          q: "그림과 같이 둔각삼각형 ABC에서 꼭짓점 B에서 변 AC의 연장선에 내린 수선의 발을 H라 하자. AC = <b>" + d + " cm</b>, CH = <b>" + h2 + " cm</b>, BH = <b>" + r + " cm</b>일 때, 삼각형 ABC를 직선 AC를 회전축으로 하여 1회전 시킬 때 생기는 회전체의 부피는?",
          figure: fig,
          choices: m.choices,
          answer: m.answer,
          steps: [
            "둔각삼각형 ABC를 직선 AC를 회전축으로 1회전 시키면, 반지름이 " + r + " cm이고 높이가 AH = " + d + " + " + h2 + " = " + hBig + " (cm)인 큰 원뿔에서 반지름이 " + r + " cm이고 높이가 CH = " + h2 + " cm인 작은 원뿔을 파낸 모양이 된다.",
            "따라서 회전체의 부피는 (1/3) × π × " + r + "² × " + hBig + " − (1/3) × π × " + r + "² × " + h2 + " = (1/3) × π × " + r + "² × (" + hBig + " − " + h2 + ")이다.",
            "높이의 차는 " + hBig + " − " + h2 + " = " + d + " (cm)이므로 구하는 부피는 (1/3) × " + (r * r) + "π × " + d + " = " + vAns + "π (cm³)이고 정답은 " + m.mark + "번이다."
          ],
          figureSol: figSol
        };
      }

      // Type 3: 직각사다리꼴 ABCD 짧은 밑변 AD 축 회전 (원기둥 − 원뿔)
      var r = it.r, h1 = it.h1, h2 = it.h2;
      var dh = h2 - h1;
      var vCyl = r * r * h2;
      var vAns = (r * r * (h1 + 2 * h2)) / 3;
      var vConeExact = (r * r * dh) / 3;

      var cands = posInts([
        vCyl,
        Math.floor(vConeExact) === vConeExact ? (vCyl + vConeExact) : (vCyl + r * r),
        r * r * h1,
        Math.floor(vConeExact) === vConeExact ? (vCyl - 2 * vConeExact) : (vAns - r * r),
        Math.round(vAns / 2),
        vAns + r * r,
        vAns - r * r,
        vAns + 2 * r
      ]);
      var m = R.mc(vAns, cands, function (v) { return v + "π cm³"; });

      var yTop = 50, yBot = 166;
      var yMid = Math.round(yTop + (yBot - yTop) * (h1 / h2));
      yMid = Math.max(82, Math.min(134, yMid));

      var fig = "<svg viewBox='0 0 320 220' fill='none' stroke='currentColor' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'>" +
        "<line x1='160' y1='14' x2='160' y2='206' stroke-dasharray='6 4' stroke-width='1.5'/>" +
        "<path d='M145,22 C145,28 175,28 175,22' stroke='#1f6feb' stroke-width='1.6'/>" +
        "<polygon points='175,22 169,19 171,26' fill='#1f6feb' stroke='none'/>" +
        "<polygon points='160," + yTop + " 232," + yTop + " 232," + yBot + " 160," + yMid + "' fill='#1f6feb' fill-opacity='0.14' stroke='#1f6feb'/>" +
        "<ellipse cx='160' cy='" + yTop + "' rx='72' ry='15'/>" +
        "<line x1='88' y1='" + yTop + "' x2='88' y2='" + yBot + "'/>" +
        "<line x1='88' y1='" + yBot + "' x2='160' y2='" + yMid + "' stroke-dasharray='5 4' stroke-opacity='0.7'/>" +
        "<path d='M88," + yBot + " A72,16 0 0 0 232," + yBot + "'/>" +
        "<path d='M88," + yBot + " A72,16 0 0 1 232," + yBot + "' stroke-dasharray='5 4' stroke-opacity='0.7'/>" +
        "<polyline points='160," + (yTop + 10) + " 170," + (yTop + 10) + " 170," + yTop + "' stroke='#1f6feb' stroke-width='1.4'/>" +
        "<polyline points='222," + yTop + " 222," + (yTop + 10) + " 232," + (yTop + 10) + "' stroke='#1f6feb' stroke-width='1.4'/>" +
        "<g font-size='14' fill='currentColor' stroke='none'>" +
        "<text x='144' y='" + (yTop - 4) + "'>A</text><text x='238' y='" + (yTop + 4) + "'>B</text>" +
        "<text x='238' y='" + (yBot + 6) + "'>C</text><text x='144' y='" + (yMid + 14) + "'>D</text>" +
        "<text x='196' y='" + (yTop - 5) + "' text-anchor='middle' fill='#1f6feb'>" + r + " cm</text>" +
        "<text x='150' y='" + Math.round((yTop + yMid) / 2 + 4) + "' text-anchor='end'>" + h1 + " cm</text>" +
        "<text x='242' y='" + Math.round((yTop + yBot) / 2 + 4) + "'>" + h2 + " cm</text></g></svg>";

      var figSol = "<svg viewBox='0 0 320 205' fill='none' stroke='currentColor' stroke-width='1.7' stroke-linejoin='round'>" +
        "<ellipse cx='160' cy='40' rx='66' ry='14' stroke='#1f6feb'/>" +
        "<line x1='94' y1='40' x2='94' y2='156' stroke='#1f6feb'/><line x1='226' y1='40' x2='226' y2='156' stroke='#1f6feb'/>" +
        "<path d='M94,156 A66,14 0 0 0 226,156' stroke='#1f6feb'/>" +
        "<polygon points='94,156 160,104 226,156' fill='#d73a49' fill-opacity='0.14' stroke='#d73a49' stroke-dasharray='5 4'/>" +
        "<text x='160' y='194' text-anchor='middle' font-size='14' fill='#d73a49' stroke='none'>원기둥(높이 " + h2 + " cm) − 파낸 원뿔(높이 " + dh + " cm)</text></svg>";

      return {
        q: "그림과 같이 ∠A = ∠B = 90°이고 AB = <b>" + r + " cm</b>, AD = <b>" + h1 + " cm</b>, BC = <b>" + h2 + " cm</b>인 사다리꼴 ABCD를 직선 AD를 회전축으로 하여 1회전 시킬 때 생기는 회전체의 부피는?",
        figure: fig,
        choices: m.choices,
        answer: m.answer,
        steps: [
          "사다리꼴 ABCD를 짧은 밑변 AD를 회전축으로 1회전 시키면, 밑면의 반지름이 " + r + " cm이고 높이가 " + h2 + " cm인 원기둥에서 아래쪽 원뿔 부분이 파인 모양이 된다.",
          "원기둥의 부피는 π × " + r + "² × " + h2 + " = " + vCyl + "π (cm³)이다.",
          "파인 원뿔은 밑면의 반지름이 " + r + " cm이고 높이가 " + h2 + " − " + h1 + " = " + dh + " (cm)이므로 부피는 (1/3) × π × " + r + "² × " + dh + " = " + R.frac(r * r * dh, 3) + "π (cm³)이다.",
          "따라서 회전체의 부피는 " + vCyl + "π − " + R.frac(r * r * dh, 3) + "π = " + vAns + "π (cm³)이므로 정답은 " + m.mark + "번이다."
        ],
        figureSol: figSol
      };
    }
  });

  // ==================== 4-4. 겉넓이와 부피 ====================

  // u4-t4-L1: 원기둥 겉넓이(252) + 원기둥 부피(208) + 원뿔 겉넓이(143) + 원뿔 부피(100) → 703개
  BANK.generators.push({
    id: "u4-t4-L1",
    unit: 4,
    topic: "겉넓이와 부피",
    level: 1,
    gen: function (R) {
      var mode = R.pick(["cylS", "cylV", "coneS", "coneV"]);

      if (mode === "cylS" || mode === "cylV") {
        var r = mode === "cylS" ? R.int(2, 15) : R.int(2, 14);
        var h = mode === "cylS" ? R.int(3, 20) : R.int(3, 18);
        var sR = Math.min(72, Math.max(40, Math.round(46 + r * 1.8)));
        var sH = Math.min(114, Math.max(70, Math.round(74 + h * 2.1)));
        var yTop = 50, yBot = yTop + sH;
        var ry = r1(Math.max(12, sR * 0.27));

        var fig = "<svg viewBox='0 0 320 210' fill='none' stroke='currentColor' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'>" +
          "<ellipse cx='160' cy='" + yTop + "' rx='" + sR + "' ry='" + ry + "' fill='#1f6feb' fill-opacity='0.10'/>" +
          "<line x1='" + (160 - sR) + "' y1='" + yTop + "' x2='" + (160 - sR) + "' y2='" + yBot + "'/>" +
          "<line x1='" + (160 + sR) + "' y1='" + yTop + "' x2='" + (160 + sR) + "' y2='" + yBot + "'/>" +
          "<path d='M" + (160 - sR) + "," + yBot + " A" + sR + "," + ry + " 0 0 0 " + (160 + sR) + "," + yBot + "'/>" +
          "<path d='M" + (160 - sR) + "," + yBot + " A" + sR + "," + ry + " 0 0 1 " + (160 + sR) + "," + yBot + "' stroke-dasharray='5 4' stroke-opacity='0.7'/>" +
          "<line x1='160' y1='" + yTop + "' x2='" + (160 + sR) + "' y2='" + yTop + "' stroke='#1f6feb' stroke-width='2'/>" +
          "<circle cx='160' cy='" + yTop + "' r='2.8' fill='#1f6feb' stroke='none'/>" +
          "<g font-size='15' fill='currentColor' stroke='none'>" +
          "<text x='" + Math.round(160 + sR / 2) + "' y='" + (yTop - 6) + "' text-anchor='middle' fill='#1f6feb'>" + r + " cm</text>" +
          "<text x='" + (174 + sR) + "' y='" + Math.round((yTop + yBot) / 2 + 5) + "'>" + h + " cm</text></g></svg>";

        if (mode === "cylS") {
          var base = r * r, lat = 2 * r * h;
          var ans = 2 * base + lat;
          var cands = posInts([lat, base + lat, r * r * h, 2 * base + r * h, 4 * base + lat, ans + 2 * r, ans - 2 * r]);
          var m = R.mc(ans, cands, function (v) { return v + "π cm²"; });
          return {
            q: "그림과 같이 밑면의 반지름의 길이가 <b>" + r + " cm</b>이고 높이가 <b>" + h + " cm</b>인 원기둥의 겉넓이는?",
            figure: fig,
            choices: m.choices,
            answer: m.answer,
            steps: [
              "원기둥의 한 밑면의 넓이는 π × " + r + "² = " + base + "π (cm²)이므로 두 밑면의 넓이의 합은 " + base + "π × 2 = " + (2 * base) + "π (cm²)이다.",
              "옆면의 넓이는 (밑면의 둘레) × (높이) = (2π × " + r + ") × " + h + " = " + lat + "π (cm²)이다.",
              "따라서 원기둥의 겉넓이는 " + (2 * base) + "π + " + lat + "π = " + ans + "π (cm²)이므로 정답은 " + m.mark + "번이다."
            ],
            figureSol: null
          };
        }
        // cylV
        var ans = r * r * h;
        var cands = posInts([2 * r * h, 2 * r * r + 2 * r * h, r * h, Math.floor(ans / 3) === ans / 3 ? ans / 3 : 2 * ans, 2 * ans, ans + r * r]);
        var m = R.mc(ans, cands, function (v) { return v + "π cm³"; });
        return {
          q: "그림과 같이 밑면의 반지름의 길이가 <b>" + r + " cm</b>이고 높이가 <b>" + h + " cm</b>인 원기둥의 부피는?",
          figure: fig,
          choices: m.choices,
          answer: m.answer,
          steps: [
            "원기둥의 밑면의 넓이는 π × " + r + "² = " + (r * r) + "π (cm²)이다.",
            "원기둥의 부피는 (밑넓이) × (높이) = " + (r * r) + "π × " + h + " = " + ans + "π (cm³)이다.",
            "따라서 구하는 원기둥의 부피는 " + ans + "π cm³이므로 정답은 " + m.mark + "번이다."
          ],
          figureSol: null
        };
      }

      if (mode === "coneS") {
        var r = R.int(2, 12);
        var l = R.int(r + 2, r + 14);
        var base = r * r, lat = r * l;
        var ans = base + lat;
        var cands = posInts([lat, 2 * base + lat, base + 2 * lat, 2 * lat, ans + r, ans - r, ans + 2 * r]);
        var m = R.mc(ans, cands, function (v) { return v + "π cm²"; });

        var fig = "<svg viewBox='0 0 320 210' fill='none' stroke='currentColor' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'>" +
          "<polyline points='96,158 160,36 224,158'/>" +
          "<path d='M96,158 A64,18 0 0 0 224,158' fill='#1f6feb' fill-opacity='0.10'/>" +
          "<path d='M96,158 A64,18 0 0 1 224,158' stroke-dasharray='5 4' stroke-opacity='0.7'/>" +
          "<line x1='160' y1='158' x2='224' y2='158' stroke='#1f6feb' stroke-width='2'/>" +
          "<circle cx='160' cy='158' r='2.8' fill='#1f6feb' stroke='none'/>" +
          "<g font-size='15' fill='currentColor' stroke='none'>" +
          "<text x='192' y='184' text-anchor='middle' fill='#1f6feb'>" + r + " cm</text>" +
          "<text x='204' y='96'>" + l + " cm</text></g></svg>";

        return {
          q: "그림과 같이 밑면의 반지름의 길이가 <b>" + r + " cm</b>이고 모선의 길이가 <b>" + l + " cm</b>인 원뿔의 겉넓이는?",
          figure: fig,
          choices: m.choices,
          answer: m.answer,
          steps: [
            "원뿔의 밑넓이는 π × " + r + "² = " + base + "π (cm²)이다.",
            "원뿔의 옆넓이는 π × (반지름) × (모선의 길이) = π × " + r + " × " + l + " = " + lat + "π (cm²)이다.",
            "따라서 원뿔의 겉넓이는 " + base + "π + " + lat + "π = " + ans + "π (cm²)이므로 정답은 " + m.mark + "번이다."
          ],
          figureSol: null
        };
      }

      // coneV (3 | r^2 * h)
      var r, h;
      for (var tries = 0; tries < 100; tries++) {
        r = R.int(2, 12);
        h = R.int(3, 18);
        if ((r * r * h) % 3 === 0) break;
      }
      if ((r * r * h) % 3 !== 0) { r = 6; h = 7; }
      var ans = (r * r * h) / 3;
      var cands = posInts([r * r * h, 2 * ans, r * h, 2 * r * h, ans + r * r, ans - r]);
      var m = R.mc(ans, cands, function (v) { return v + "π cm³"; });

      var fig = "<svg viewBox='0 0 320 210' fill='none' stroke='currentColor' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'>" +
        "<polyline points='96,158 160,36 224,158'/>" +
        "<path d='M96,158 A64,18 0 0 0 224,158' fill='#1f6feb' fill-opacity='0.10'/>" +
        "<path d='M96,158 A64,18 0 0 1 224,158' stroke-dasharray='5 4' stroke-opacity='0.7'/>" +
        "<line x1='160' y1='36' x2='160' y2='158' stroke-dasharray='4 4' stroke-width='1.6'/>" +
        "<line x1='160' y1='158' x2='224' y2='158' stroke='#1f6feb' stroke-width='2'/>" +
        "<polyline points='160,147 171,147 171,158' stroke='#1f6feb' stroke-width='1.4'/>" +
        "<g font-size='15' fill='currentColor' stroke='none'>" +
        "<text x='192' y='184' text-anchor='middle' fill='#1f6feb'>" + r + " cm</text>" +
        "<text x='150' y='108' text-anchor='end'>" + h + " cm</text></g></svg>";

      return {
        q: "그림과 같이 밑면의 반지름의 길이가 <b>" + r + " cm</b>이고 높이가 <b>" + h + " cm</b>인 원뿔의 부피는?",
        figure: fig,
        choices: m.choices,
        answer: m.answer,
        steps: [
          "원뿔의 밑넓이는 π × " + r + "² = " + (r * r) + "π (cm²)이다.",
          "원뿔의 부피는 (1/3) × (밑넓이) × (높이) = (1/3) × " + (r * r) + "π × " + h + " = " + ans + "π (cm³)이다.",
          "따라서 구하는 원뿔의 부피는 " + ans + "π cm³이므로 정답은 " + m.mark + "번이다."
        ],
        figureSol: null
      };
    }
  });

  // u4-t4-L2: 반구+원뿔 겉넓이(182) + 반구+원뿔 부피(100) + 반구+원기둥(272) + 원기둥+원뿔 겉넓이(720) → 1274개
  BANK.generators.push({
    id: "u4-t4-L2",
    unit: 4,
    topic: "겉넓이와 부피",
    level: 2,
    gen: function (R) {
      var pick = R.int(1, 100);
      var mode = pick <= 22 ? "hemiConeS" : (pick <= 37 ? "hemiConeV" : (pick <= 62 ? "hemiCyl" : "cylConeS"));

      if (mode === "hemiConeS") {
        var r = R.int(2, 14);
        var l = R.int(r + 2, r + 15);
        var hSq = l * l - r * r;
        var hInt = Math.round(Math.sqrt(hSq));
        var isPyth = (hInt * hInt === hSq);

        var hemiS = 2 * r * r;
        var coneS = r * l;
        var ans = hemiS + coneS;
        var cands = posInts([ans + r * r, ans + 2 * r * r, hemiS + 2 * coneS, 4 * r * r + coneS, r * r + coneS, ans + 2 * r]);
        var m = R.mc(ans, cands, function (v) { return v + "π cm²"; });

        var hSvg = isPyth
          ? "<line x1='160' y1='102' x2='160' y2='190' stroke-dasharray='4 4' stroke-width='1.6'/><polyline points='160,113 171,113 171,102' stroke='#1f6feb' stroke-width='1.4'/><text x='152' y='154' text-anchor='end' font-size='15' fill='currentColor' stroke='none'>" + hInt + " cm</text>"
          : "";
        var fig = "<svg viewBox='0 0 320 230' fill='none' stroke='currentColor' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'>" +
          "<path d='M94,102 A66,66 0 0 1 226,102' fill='#1f6feb' fill-opacity='0.09'/>" +
          "<path d='M94,102 A66,16 0 0 0 226,102'/>" +
          "<path d='M94,102 A66,16 0 0 1 226,102' stroke-dasharray='5 4' stroke-opacity='0.7'/>" +
          "<polyline points='94,102 160,190 226,102'/>" +
          "<line x1='160' y1='102' x2='226' y2='102' stroke='#1f6feb' stroke-width='2'/>" +
          "<circle cx='160' cy='102' r='2.8' fill='#1f6feb' stroke='none'/>" + hSvg +
          "<g font-size='15' fill='currentColor' stroke='none'>" +
          "<text x='193' y='95' text-anchor='middle' fill='#1f6feb'>" + r + " cm</text>" +
          "<text x='204' y='158'>" + l + " cm</text></g></svg>";

        var coneDesc = isPyth
          ? "밑면의 반지름의 길이가 <b>" + r + " cm</b>, 높이가 <b>" + hInt + " cm</b>, 모선의 길이가 <b>" + l + " cm</b>인 원뿔"
          : "밑면의 반지름의 길이가 <b>" + r + " cm</b>, 모선의 길이가 <b>" + l + " cm</b>인 원뿔";

        return {
          q: "그림과 같이 반지름의 길이가 <b>" + r + " cm</b>인 반구와 " + coneDesc + "을 밑면이 일치하도록 붙인 입체도형의 겉넓이는?",
          figure: fig,
          choices: m.choices,
          answer: m.answer,
          steps: [
            "두 입체도형이 맞닿은 원 부분은 겉으로 드러나지 않으므로, 구하는 겉넓이는 (반구의 곡면의 넓이) + (원뿔의 옆넓이)이다.",
            "반구의 곡면의 넓이는 (1/2) × 4π × " + r + "² = " + hemiS + "π (cm²)이다.",
            "원뿔의 옆넓이는 π × " + r + " × " + l + " = " + coneS + "π (cm²)이다.",
            "따라서 입체도형의 겉넓이는 " + hemiS + "π + " + coneS + "π = " + ans + "π (cm²)이므로 정답은 " + m.mark + "번이다."
          ],
          figureSol: null
        };
      }

      if (mode === "hemiConeV") {
        var r, h;
        for (var t = 0; t < 100; t++) {
          r = R.int(2, 12);
          h = R.int(3, 18);
          if ((r * r * (2 * r + h)) % 3 === 0) break;
        }
        if ((r * r * (2 * r + h)) % 3 !== 0) { r = 6; h = 9; }
        var ans = (r * r * (2 * r + h)) / 3;
        var fullSphPlusCone = Math.round((4 * r * r * r + r * r * h) / 3);
        var noThirdCone = Math.round((2 * r * r * r) / 3 + r * r * h);
        var cands = posInts([fullSphPlusCone, noThirdCone, 2 * r * r * r + r * r * h, ans + r * r, ans - r * r, 2 * ans]);
        var m = R.mc(ans, cands, function (v) { return v + "π cm³"; });

        var fig = "<svg viewBox='0 0 320 230' fill='none' stroke='currentColor' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'>" +
          "<path d='M94,102 A66,66 0 0 1 226,102' fill='#1f6feb' fill-opacity='0.09'/>" +
          "<path d='M94,102 A66,16 0 0 0 226,102'/>" +
          "<path d='M94,102 A66,16 0 0 1 226,102' stroke-dasharray='5 4' stroke-opacity='0.7'/>" +
          "<polyline points='94,102 160,190 226,102'/>" +
          "<line x1='160' y1='102' x2='160' y2='190' stroke-dasharray='4 4' stroke-width='1.6'/>" +
          "<line x1='160' y1='102' x2='226' y2='102' stroke='#1f6feb' stroke-width='2'/>" +
          "<polyline points='160,113 171,113 171,102' stroke='#1f6feb' stroke-width='1.4'/>" +
          "<g font-size='15' fill='currentColor' stroke='none'>" +
          "<text x='193' y='95' text-anchor='middle' fill='#1f6feb'>" + r + " cm</text>" +
          "<text x='150' y='154' text-anchor='end'>" + h + " cm</text></g></svg>";

        return {
          q: "그림과 같이 반지름의 길이가 <b>" + r + " cm</b>인 반구와 밑면의 반지름의 길이가 <b>" + r + " cm</b>, 높이가 <b>" + h + " cm</b>인 원뿔을 밑면이 일치하도록 붙인 입체도형의 부피는?",
          figure: fig,
          choices: m.choices,
          answer: m.answer,
          steps: [
            "구하는 입체도형의 부피는 (반구의 부피) + (원뿔의 부피)이다.",
            "반구의 부피는 (1/2) × (4/3)π × " + r + "³ = " + R.frac(2 * r * r * r, 3) + "π (cm³)이다.",
            "원뿔의 부피는 (1/3) × π × " + r + "² × " + h + " = " + R.frac(r * r * h, 3) + "π (cm³)이다.",
            "따라서 전체 부피는 " + R.frac(2 * r * r * r, 3) + "π + " + R.frac(r * r * h, 3) + "π = " + ans + "π (cm³)이므로 정답은 " + m.mark + "번이다."
          ],
          figureSol: null
        };
      }

      if (mode === "hemiCyl") {
        var askVol = R.int(1, 4) === 1;
        var r = askVol ? R.pick([3, 6, 9, 12]) : R.int(2, 14);
        var h = R.int(3, 18);

        var fig = "<svg viewBox='0 0 320 230' fill='none' stroke='currentColor' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'>" +
          "<path d='M102,94 A58,58 0 0 1 218,94' fill='#1f6feb' fill-opacity='0.09'/>" +
          "<path d='M102,94 A58,14 0 0 0 218,94'/>" +
          "<path d='M102,94 A58,14 0 0 1 218,94' stroke-dasharray='5 4' stroke-opacity='0.7'/>" +
          "<line x1='102' y1='94' x2='102' y2='184'/><line x1='218' y1='94' x2='218' y2='184'/>" +
          "<path d='M102,184 A58,14 0 0 0 218,184'/>" +
          "<path d='M102,184 A58,14 0 0 1 218,184' stroke-dasharray='5 4' stroke-opacity='0.7'/>" +
          "<line x1='160' y1='94' x2='218' y2='94' stroke='#1f6feb' stroke-width='2'/>" +
          "<circle cx='160' cy='94' r='2.8' fill='#1f6feb' stroke='none'/>" +
          "<g font-size='15' fill='currentColor' stroke='none'>" +
          "<text x='189' y='88' text-anchor='middle' fill='#1f6feb'>" + r + " cm</text>" +
          "<text x='230' y='144'>" + h + " cm</text></g></svg>";

        if (!askVol) {
          var base = r * r, lat = 2 * r * h, hemiS = 2 * r * r;
          var ans = base + lat + hemiS;
          var cands = posInts([ans + base, ans - base, 4 * base + lat + base, lat + hemiS, 2 * base + r * h, ans + 2 * r]);
          var m = R.mc(ans, cands, function (v) { return v + "π cm²"; });
          return {
            q: "그림과 같이 밑면의 반지름의 길이가 <b>" + r + " cm</b>, 높이가 <b>" + h + " cm</b>인 원기둥 위에 반지름의 길이가 <b>" + r + " cm</b>인 반구를 빈틈없이 올려놓은 입체도형의 겉넓이는?",
            figure: fig,
            choices: m.choices,
            answer: m.answer,
            steps: [
              "맞닿은 원 부분은 겉으로 드러나지 않으므로, 겉넓이는 (원기둥의 밑넓이 1개) + (원기둥의 옆넓이) + (반구의 곡면의 넓이)이다.",
              "원기둥의 밑넓이는 π × " + r + "² = " + base + "π (cm²), 옆넓이는 2π × " + r + " × " + h + " = " + lat + "π (cm²)이다.",
              "반구의 곡면의 넓이는 (1/2) × 4π × " + r + "² = " + hemiS + "π (cm²)이다.",
              "따라서 입체도형의 겉넓이는 " + base + "π + " + lat + "π + " + hemiS + "π = " + ans + "π (cm²)이므로 정답은 " + m.mark + "번이다."
            ],
            figureSol: null
          };
        }
        var cylV = r * r * h;
        var hemiV = (2 * r * r * r) / 3;
        var ans = cylV + hemiV;
        var cands = posInts([cylV + 2 * hemiV, cylV + r * r * r, cylV - hemiV, Math.round(cylV / 3) + hemiV, ans + r * r, ans + 2 * r * r]);
        var m = R.mc(ans, cands, function (v) { return v + "π cm³"; });
        return {
          q: "그림과 같이 밑면의 반지름의 길이가 <b>" + r + " cm</b>, 높이가 <b>" + h + " cm</b>인 원기둥 위에 반지름의 길이가 <b>" + r + " cm</b>인 반구를 올려놓은 입체도형의 부피는?",
          figure: fig,
          choices: m.choices,
          answer: m.answer,
          steps: [
            "구하는 입체도형의 부피는 (원기둥의 부피) + (반구의 부피)이다.",
            "원기둥의 부피는 π × " + r + "² × " + h + " = " + cylV + "π (cm³)이다.",
            "반구의 부피는 (1/2) × (4/3)π × " + r + "³ = " + hemiV + "π (cm³)이다.",
            "따라서 입체도형의 부피는 " + cylV + "π + " + hemiV + "π = " + ans + "π (cm³)이므로 정답은 " + m.mark + "번이다."
          ],
          figureSol: null
        };
      }

      // cylConeS: 원기둥 + 원뿔 겉넓이
      var r = R.int(2, 10);
      var hCyl = R.int(3, 12);
      var lCone = R.int(r + 2, r + 9);
      var base = r * r, cylLat = 2 * r * hCyl, coneLat = r * lCone;
      var ans = base + cylLat + coneLat;
      var cands = posInts([ans + base, ans + 2 * base, cylLat + coneLat, base + cylLat + 2 * coneLat, 2 * base + r * hCyl + coneLat, ans + 2 * r]);
      var m = R.mc(ans, cands, function (v) { return v + "π cm²"; });

      var fig = "<svg viewBox='0 0 320 230' fill='none' stroke='currentColor' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'>" +
        "<polyline points='104,100 160,26 216,100' fill='#1f6feb' fill-opacity='0.08'/>" +
        "<path d='M104,100 A56,14 0 0 0 216,100'/>" +
        "<path d='M104,100 A56,14 0 0 1 216,100' stroke-dasharray='5 4' stroke-opacity='0.7'/>" +
        "<line x1='104' y1='100' x2='104' y2='184'/><line x1='216' y1='100' x2='216' y2='184'/>" +
        "<path d='M104,184 A56,14 0 0 0 216,184'/>" +
        "<path d='M104,184 A56,14 0 0 1 216,184' stroke-dasharray='5 4' stroke-opacity='0.7'/>" +
        "<line x1='160' y1='100' x2='216' y2='100' stroke='#1f6feb' stroke-width='2'/>" +
        "<circle cx='160' cy='100' r='2.8' fill='#1f6feb' stroke='none'/>" +
        "<g font-size='15' fill='currentColor' stroke='none'>" +
        "<text x='188' y='94' text-anchor='middle' fill='#1f6feb'>" + r + " cm</text>" +
        "<text x='198' y='62'>" + lCone + " cm</text>" +
        "<text x='228' y='146'>" + hCyl + " cm</text></g></svg>";

      return {
        q: "그림과 같이 밑면의 반지름의 길이가 <b>" + r + " cm</b>, 높이가 <b>" + hCyl + " cm</b>인 원기둥 위에 밑면의 반지름의 길이가 <b>" + r + " cm</b>, 모선의 길이가 <b>" + lCone + " cm</b>인 원뿔을 밑면이 일치하도록 올려놓은 입체도형의 겉넓이는?",
        figure: fig,
        choices: m.choices,
        answer: m.answer,
        steps: [
          "맞닿은 원 부분은 겉으로 드러나지 않으므로, 겉넓이는 (원기둥의 밑넓이 1개) + (원기둥의 옆넓이) + (원뿔의 옆넓이)이다.",
          "원기둥의 밑넓이는 π × " + r + "² = " + base + "π (cm²), 원기둥의 옆넓이는 2π × " + r + " × " + hCyl + " = " + cylLat + "π (cm²)이다.",
          "원뿔의 옆넓이는 π × " + r + " × " + lCone + " = " + coneLat + "π (cm²)이다.",
          "따라서 입체도형의 겉넓이는 " + base + "π + " + cylLat + "π + " + coneLat + "π = " + ans + "π (cm²)이므로 정답은 " + m.mark + "번이다."
        ],
        figureSol: null
      };
    }
  });

  // u4-t4-L3: 꼭 맞는 원기둥+구(R1 ∈ {3,6,9,12}) × 원뿔(r2 2~12, h 3~24, 3|r2²h) → 약 570개
  BANK.generators.push({
    id: "u4-t4-L3",
    unit: 4,
    topic: "겉넓이와 부피",
    level: 3,
    gen: function (R) {
      var R1s = [3, 6, 9, 12];
      var valid = [];
      for (var i = 0; i < R1s.length; i++) {
        var R1 = R1s[i];
        var vRem = (2 * R1 * R1 * R1) / 3;
        for (var r2 = 2; r2 <= 12; r2++) {
          for (var h = 3; h <= 24; h++) {
            if ((r2 * r2 * h) % 3 !== 0) continue;
            var vCone = (r2 * r2 * h) / 3;
            var diff = vRem - vCone;
            if (Math.abs(diff) >= 6) {
              valid.push({ R1: R1, r2: r2, h: h, vRem: vRem, vCone: vCone, diff: diff });
            }
          }
        }
      }

      var it = R.pick(valid);
      var R1 = it.R1, H1 = 2 * R1, r2 = it.r2, h = it.h;
      var vCyl = R1 * R1 * H1;
      var vSph = (4 * R1 * R1 * R1) / 3;
      var vRem = it.vRem;
      var vCone = it.vCone;
      var isLeft = it.diff > 0;
      var absDiff = Math.abs(it.diff);

      // 흔한 실수 오답: 1/3 누락(h/3), 3배(3h), 부호 반대로 계산, 남는 물 무시 등
      var wrongSignVol = isLeft ? (vRem + absDiff) : Math.abs(vRem - absDiff);
      var cands = posInts([
        Math.floor(h / 3) === h / 3 ? h / 3 : h + 3,
        3 * h,
        Math.floor((wrongSignVol * 3) / (r2 * r2)) === (wrongSignVol * 3) / (r2 * r2) ? (wrongSignVol * 3) / (r2 * r2) : h + 6,
        Math.floor((vRem * 3) / (r2 * r2)) === (vRem * 3) / (r2 * r2) ? (vRem * 3) / (r2 * r2) : h - 3,
        h + 3,
        h - 3,
        h + 4,
        h - 2,
        h + 6
      ]);
      var m = R.mc(h, cands, function (v) { return v + " cm"; });

      var coneRx = Math.min(42, Math.max(24, Math.round(36 * (r2 / Math.max(3, R1)))));
      var coneCx = 276;

      var fig = "<svg viewBox='0 0 370 215' fill='none' stroke='currentColor' stroke-width='2' stroke-linejoin='round' stroke-linecap='round'>" +
        "<ellipse cx='96' cy='46' rx='56' ry='14'/>" +
        "<line x1='40' y1='46' x2='40' y2='158'/><line x1='152' y1='46' x2='152' y2='158'/>" +
        "<path d='M40,158 A56,14 0 0 0 152,158'/>" +
        "<path d='M40,158 A56,14 0 0 1 152,158' stroke-dasharray='5 4' stroke-opacity='0.65'/>" +
        "<circle cx='96' cy='102' r='56' stroke='#1f6feb' fill='#1f6feb' fill-opacity='0.08'/>" +
        "<path d='M40,102 A56,14 0 0 0 152,102' stroke='#1f6feb' stroke-width='1.5'/>" +
        "<path d='M40,102 A56,14 0 0 1 152,102' stroke='#1f6feb' stroke-width='1.5' stroke-dasharray='4 4'/>" +
        "<line x1='96' y1='46' x2='152' y2='46' stroke='#1f6feb' stroke-width='1.8'/>" +
        "<path d='M188,102 L214,102 M206,95 L215,102 L206,109' stroke='#d73a49' stroke-width='2'/>" +
        "<polyline points='" + (coneCx - coneRx) + ",158 " + coneCx + ",46 " + (coneCx + coneRx) + ",158'/>" +
        "<path d='M" + (coneCx - coneRx) + ",158 A" + coneRx + ",11 0 0 0 " + (coneCx + coneRx) + ",158'/>" +
        "<path d='M" + (coneCx - coneRx) + ",158 A" + coneRx + ",11 0 0 1 " + (coneCx + coneRx) + ",158' stroke-dasharray='5 4' stroke-opacity='0.65'/>" +
        "<line x1='" + coneCx + "' y1='46' x2='" + coneCx + "' y2='158' stroke='#d73a49' stroke-dasharray='4 4' stroke-width='1.6'/>" +
        "<line x1='" + coneCx + "' y1='158' x2='" + (coneCx + coneRx) + "' y2='158' stroke='#1f6feb' stroke-width='1.8'/>" +
        "<g font-size='14' fill='currentColor' stroke='none'>" +
        "<text x='124' y='40' text-anchor='middle' fill='#1f6feb'>" + R1 + " cm</text>" +
        "<text x='160' y='107'>" + H1 + " cm</text>" +
        "<text x='" + Math.round(coneCx + coneRx / 2) + "' y='182' text-anchor='middle' fill='#1f6feb'>" + r2 + " cm</text>" +
        "<text x='" + (coneCx + coneRx + 6) + "' y='107' fill='#d73a49' font-weight='bold'>? cm</text></g></svg>";

      var pourClause = isLeft
        ? "남아 있는 물로 밑면의 반지름의 길이가 <b>" + r2 + " cm</b>인 원뿔 모양의 그릇을 가득 채웠더니 물이 <b>" + absDiff + "π cm<sup>3</sup></b> 남았다."
        : "남아 있는 물을 밑면의 반지름의 길이가 <b>" + r2 + " cm</b>인 원뿔 모양의 그릇에 모두 부었더니, 그릇을 가득 채우기 위해 물이 <b>" + absDiff + "π cm<sup>3</sup></b> 더 필요했다.";

      var step3 = isLeft
        ? "남은 물 " + vRem + "π cm³로 원뿔 모양 그릇을 가득 채우고 " + absDiff + "π cm³가 남았으므로 원뿔 모양 그릇의 부피는 " + vRem + "π − " + absDiff + "π = " + vCone + "π (cm³)이다."
        : "남은 물 " + vRem + "π cm³에 " + absDiff + "π cm³를 더 부어야 원뿔 모양 그릇이 가득 차므로 원뿔 모양 그릇의 부피는 " + vRem + "π + " + absDiff + "π = " + vCone + "π (cm³)이다.";

      return {
        q: "그림과 같이 밑면의 반지름의 길이가 <b>" + R1 + " cm</b>, 높이가 <b>" + H1 + " cm</b>인 원기둥 모양의 그릇에 물이 가득 차 있다. 이 그릇에 꼭 맞게 들어가는 반지름의 길이가 <b>" + R1 + " cm</b>인 구를 완전히 넣었다가 꺼낸 뒤, " + pourClause + " 이때 원뿔 모양 그릇의 높이는?",
        figure: fig,
        choices: m.choices,
        answer: m.answer,
        steps: [
          "원기둥 모양 그릇의 부피는 π × " + R1 + "² × " + H1 + " = " + vCyl + "π (cm³)이다.",
          "원기둥에 꼭 맞는 반지름 " + R1 + " cm인 구의 부피는 (4/3) × π × " + R1 + "³ = " + vSph + "π (cm³)이므로, 구를 꺼낸 뒤 그릇에 남아 있는 물의 부피는 " + vCyl + "π − " + vSph + "π = " + vRem + "π (cm³)이다.",
          step3,
          "원뿔의 높이를 h cm라 하면 (1/3) × π × " + r2 + "² × h = " + vCone + "π에서 (" + R.frac(r2 * r2, 3) + ")h = " + vCone + "이므로 h = " + h + "이다. 따라서 구하는 높이는 " + h + " cm이고 정답은 " + m.mark + "번이다."
        ],
        figureSol: null
      };
    }
  });
})();
