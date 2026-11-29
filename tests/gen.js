// v2 검수: node tests/gen.js [genId] [샘플수]
const fs = require('fs'), path = require('path');
require('../data/units.js'); require('../data/engine.js');
for (let u = 1; u <= 5; u++) {
  const p = path.join(__dirname, '..', 'data', `gen-u${u}.js`);
  if (fs.existsSync(p)) require(p); else console.warn('없음:', p);
}
const SEEDS = 3000, MIN = 300, MIN_CONCEPT = 40;
const only = process.argv[2], sample = +process.argv[3] || 0;
const strip = t => String(t).replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const err = [], warn = [], slots = new Set();
for (const g of BANK.generators) {
  if (only && !g.id.startsWith(only)) continue;
  slots.add(g.id);
  const stems = new Set(); let bad = 0;
  for (let s = 0; s < SEEDS; s++) {
    let p;
    try { p = BANK.make(g.id, s); } catch (e) { if (bad++ < 2) err.push(`${g.id}#${s}: 예외 ${e.message}`); continue; }
    const w = m => { if (bad++ < 3) err.push(`${g.id}#${s}: ${m}`); };
    if (!p.q) w('q 없음');
    if (!Array.isArray(p.choices) || p.choices.length !== 5 || new Set(p.choices).size !== 5) w('보기 5개/중복');
    if (!(p.answer >= 0 && p.answer <= 4)) w('answer');
    if (!Array.isArray(p.steps) || p.steps.length < (g.level === 3 ? 3 : 2)) w('풀이 단계 부족');
    if (/NaN|undefined|Infinity|\[object/.test(JSON.stringify(p))) w('NaN/undefined 포함');
    for (const k of ['figure', 'figureSol']) if (p[k] && (!/^\s*<svg[^>]*viewBox/.test(p[k]) || /<svg[^>]*\s(width|height)=/.test(p[k]))) w(k + ' SVG 규칙');
    if (s < 3 && JSON.stringify(BANK.make(g.id, s)) !== JSON.stringify(p)) w('같은 시드 다른 결과');
    stems.add(strip(p.q) + '|' + (p.figure || ''));
  }
  const line = `${g.id} 변형 ${stems.size}${stems.size >= SEEDS ? '+' : ''}`;
  if (stems.size < MIN_CONCEPT) err.push(line + ' (40 미만)'); else if (stems.size < MIN) warn.push(line);
  for (let s = 0; s < sample; s++) {
    const p = BANK.make(g.id, 1000 + s * 77);
    console.log(`\n#${p.id} [${g.topic} L${g.level}] ${strip(p.q)}\n  보기: ${p.choices.map((c, i) => (i === p.answer ? '*' : '') + strip(c)).join(' | ')}\n  풀이: ${p.steps.map(strip).join(' / ')}`);
  }
}
if (!only) {
  for (let u = 1; u <= 5; u++) for (let t = 1; t <= 4; t++) for (let l = 1; l <= 3; l++)
    if (!slots.has(`u${u}-t${t}-L${l}`)) err.push(`생성기 없음: u${u}-t${t}-L${l}`);
}
console.log(`\n생성기 ${slots.size}개 검사. 300 미만 변형: ${warn.length ? '\n  ' + warn.join('\n  ') : '없음'}`);
if (err.length) { console.log('오류:\n  ' + err.join('\n  ')); process.exit(1); }
console.log('OK');
