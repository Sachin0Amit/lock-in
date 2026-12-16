#!/usr/bin/env node
// summarize-alg66-audit.js — full census of the DOM overlap audit for the six alg lessons
const fs = require('fs');
const dir = '/tmp/overlap-audit';
const lessons = [
  'alg-what-an-algorithm-owes',
  'alg-correctness-induction-invariants',
  'alg-expressing-algorithms',
  'alg-modeling-story-to-structure',
  'alg-computational-thinking',
  'alg-unit-1-completion-review',
];
let totalSvgs = 0, totalIssues = 0;
const byType = {};
const perLesson = {};
for (const L of lessons) {
  const f = `${dir}/${L}.expanded.json`;
  if (!fs.existsSync(f)) { console.log(`MISSING ${L}`); continue; }
  let raw = fs.readFileSync(f, 'utf8').trim();
  let data;
  try {
    let s = raw;
    for (let i = 0; i < 3; i++) { if (typeof s === 'string') { try { s = JSON.parse(s); } catch (e) { break; } } }
    data = s;
  } catch (e) { console.log(`PARSE FAIL ${L}`); continue; }
  if (!Array.isArray(data)) { console.log(`NOT ARRAY ${L} — head: ${raw.slice(0,120)}`); continue; }
  let ln = 0;
  data.forEach((r, si) => {
    totalSvgs++;
    ln += r.issues.length;
    totalIssues += r.issues.length;
    r.issues.forEach(i => { byType[i.type] = (byType[i.type] || 0) + 1; });
  });
  perLesson[L] = { svgs: data.length, issues: ln, detail: data.map(r => ({ svg: r.svg, cap: String(r.cap).slice(0, 70), issues: r.issues.map(i => `${i.type}: ${i.a}${i.g ? ' vs ' + i.g : ''}`) })) };
  console.log(`${L}: ${data.length} svgs, ${ln} issues`);
}
console.log(`\nTOTAL: ${totalSvgs} SVGs, ${totalIssues} issues`);
console.log('BY TYPE:', JSON.stringify(byType));
fs.writeFileSync('/tmp/overlap-audit/ALG66-SUMMARY.json', JSON.stringify(perLesson, null, 1));
console.log('\nFull detail in /tmp/overlap-audit/ALG66-SUMMARY.json');
