// 팀장 검수: 데이터 계약 검사. node tests/run.js
const fs = require('fs'), path = require('path');
globalThis.BANK = undefined;
for (const f of ['units.js', 'geometry.js', 'solid-stats.js']) {
  const p = path.join(__dirname, '..', 'data', f);
  if (fs.existsSync(p)) require(p); else console.warn('없음:', f);
}
const P = BANK.problems, err = [];
const ids = new Set(), groups = {};
for (const x of P) {
  const w = m => err.push(`${x.id}: ${m}`);
  if (ids.has(x.id)) w('id 중복'); ids.add(x.id);
  if (!(x.unit >= 1 && x.unit <= 5)) w('unit');
  if (![1, 2, 3].includes(x.level)) w('level');
  if (!x.q || !x.topic) w('q/topic 없음');
  if (!Array.isArray(x.choices) || x.choices.length !== 5) w('보기 5개 아님');
  else if (new Set(x.choices.map(String)).size !== 5) w('보기 중복');
  if (!(Number.isInteger(x.answer) && x.answer >= 0 && x.answer <= 4)) w('answer 범위');
  if (!Array.isArray(x.steps) || x.steps.length < 2) w('풀이 2단계 미만');
  if (x.level === 3 && x.steps && x.steps.length < 3) w('L3 풀이 3단계 미만');
  for (const k of ['figure', 'figureSol']) if (x[k]) {
    if (!/^\s*<svg[^>]*viewBox/.test(x[k])) w(k + ' viewBox 없음');
    if (/<svg[^>]*\s(width|height)=/.test(x[k])) w(k + ' width/height 속성');
    if (/https?:|<script/i.test(x[k])) w(k + ' 외부/스크립트');
  }
  (groups[x.unit + '|' + x.topic] ??= []).push(x.level);
}
for (const [g, ls] of Object.entries(groups))
  if (ls.sort().join() !== '1,2,3') err.push(`토픽 ${g}: 레벨 ${ls}`);
for (let u = 1; u <= 5; u++) {
  const n = P.filter(x => x.unit === u).length;
  if (n !== 12) err.push(`${u}단원 문제 수 ${n} (12 필요)`);
}
const dist = [0, 0, 0, 0, 0]; P.forEach(x => dist[x.answer]++);
console.log(`문제 ${P.length}개, 정답분포 ${dist}`);
if (err.length) { console.log(err.join('\n')); process.exit(1); }
console.log('OK');
