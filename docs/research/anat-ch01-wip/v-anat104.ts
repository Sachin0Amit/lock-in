/**
 * v-anat104 — verification engine for lesson 1.4 "The Surgical-Safety Honesty".
 * ENGINE section recomputes every pinned number WITHOUT the part file;
 * PIN section checks identity, words, quiz key, exercises, figures, craft
 * floors, KaTeX laws, palette and plain-svg-text laws.
 * Final line: ENGINE: <n> PASS / 0 FAIL   (exit 1 on any failure)
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { lessonAnat104 } from './part-anat104';
import { countLessonWords } from '../../../src/data/library/types';

let pass = 0;
let fail = 0;
function chk(name: string, ok: boolean, detail = ''): void {
  if (ok) { pass++; console.log(`PASS ${name}${detail ? ` (${detail})` : ''}`); }
  else { fail++; console.log(`FAIL ${name}${detail ? ` (${detail})` : ''}`); }
}
const r1 = (x: number) => Math.round(x * 10) / 10;
const wc = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

const SRC = readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'part-anat104.ts'), 'utf8');
const B = lessonAnat104.blocks;

/* ================= ENGINE: pinned arithmetic, recomputed standalone ================= */
chk('phases 7+7+5 = 19', 7 + 7 + 5 === 19);
chk('cohorts 3,733+3,955 = 7,688', 3733 + 3955 === 7688);
chk('deaths absolute 1.5-0.8 = 0.7', Math.abs(1.5 - 0.8 - 0.7) < 1e-9);
chk('complications absolute 11.0-7.0 = 4.0', Math.abs(11.0 - 7.0 - 4.0) < 1e-9);
chk('deaths relative (0.7/1.5)*100 = 46.7', r1((0.7 / 1.5) * 100) === 46.7, String(r1((0.7 / 1.5) * 100)));
chk('complications relative (4.0/11.0)*100 = 36.4', r1((4.0 / 11.0) * 100) === 36.4, String(r1((4.0 / 11.0) * 100)));
chk('weekly 40*52 = 2,080', 40 * 52 === 2080);
chk('register 1/113,000 = 0.0000088 (8.8 per million)',
  Math.abs(1 / 113000 - 0.0000088) / (1 / 113000) < 0.01 && r1((1 / 113000) * 1e6) === 8.8,
  String(r1((1 / 113000) * 1e6)));

/* ================= PIN: identity ================= */
chk('id pinned', lessonAnat104.id === 'anat-the-surgical-safety-honesty', lessonAnat104.id);
chk('number 1.4 + title pinned', lessonAnat104.number === '1.4' && lessonAnat104.title === 'The Surgical-Safety Honesty');
chk('prerequisites pinned', JSON.stringify(lessonAnat104.prerequisites) === JSON.stringify(['anat-the-three-planes-with-the-imaging-correlate', 'anat-the-nine-region-map-held']));
chk('concepts 5-8', lessonAnat104.concepts.length >= 5 && lessonAnat104.concepts.length <= 8, String(lessonAnat104.concepts.length));
chk('objectives list present', Array.isArray(lessonAnat104.objectives) && lessonAnat104.objectives.length >= 4, String(lessonAnat104.objectives?.length));

/* ================= PIN: word floor ================= */
const lessonWords = countLessonWords(lessonAnat104);
chk('countLessonWords >= 6000', lessonWords >= 6000, String(lessonWords));

/* ================= PIN: quiz ================= */
const quizzes = B.filter((b) => b.kind === 'quiz') as Extract<typeof B[number], { kind: 'quiz' }>[];
const quizKey = [1, 4, 0, 2, 3];
chk('exactly one quiz block with 5 items', quizzes.length === 1 && quizzes[0].items.length === 5);
const qz = quizzes[0].items;
chk('every item has 5 options', qz.every((it) => it.options.length === 5));
chk('quiz key [1,4,0,2,3]', qz.every((it, i) => it.answer === quizKey[i]), qz.map((it) => it.answer).join(','));
chk('every explain >= 25 words', qz.every((it) => wc(it.explain) >= 25), qz.map((it) => wc(it.explain)).join(','));
function autopsyOk(it: (typeof qz)[number]): { hits: number; need: number } {
  const correct = it.options[it.answer] ?? '';
  const toks = new Set<string>();
  for (let i = 0; i < it.options.length; i++) {
    if (i === it.answer) continue;
    const m = it.options[i].match(/\d[\d,.%]*|[a-zA-Z]{6,}/g) ?? [];
    for (const t of m) if (!correct.includes(t)) toks.add(t);
  }
  let hits = 0;
  for (const t of toks) if (it.explain.includes(t)) hits++;
  return { hits, need: Math.min(3, toks.size) };
}
const autopsy = qz.map(autopsyOk);
chk('explains autopsy the wrong options', autopsy.every((a) => a.hits >= a.need), autopsy.map((a) => `${a.hits}/${a.need}`).join(' '));

/* ================= PIN: exercises census + steps + answers ================= */
const exBlocks = B.filter((b) => b.kind === 'exercises') as Extract<typeof B[number], { kind: 'exercises' }>[];
const census: Record<string, number> = {};
let exTotal = 0;
const stepProblems: string[] = [];
for (const eb of exBlocks) {
  for (const set of eb.sets) {
    census[set.level] = (census[set.level] ?? 0) + set.questions.length;
    exTotal += set.questions.length;
    for (const q of set.questions) {
      if (!Array.isArray(q.solution) || q.solution.length < 3) stepProblems.push('short-solution');
      else if (!q.solution[q.solution.length - 1].startsWith('Hence')) stepProblems.push('no-Hence');
      if (typeof q.answer !== 'string' || q.answer.length === 0) stepProblems.push('no-answer');
    }
  }
}
chk('exactly 15 exercises', exTotal === 15, String(exTotal));
chk('census L1=2 L2=3 L3=3 L4=3 L5=2 L6=2', census.L1 === 2 && census.L2 === 3 && census.L3 === 3 && census.L4 === 3 && census.L5 === 2 && census.L6 === 2, JSON.stringify(census));
chk('every solution a steps array (>=3, Hence-final, answer set)', stepProblems.length === 0, stepProblems.join(','));

/* ================= PIN: figures ================= */
const figures = B.filter((b) => b.kind === 'figure') as Extract<typeof B[number], { kind: 'figure' }>[];
const examples = B.filter((b) => b.kind === 'example') as Extract<typeof B[number], { kind: 'example' }>[];
chk('body figures >= 4 (exactly 4 built)', figures.length >= 4, String(figures.length));
chk('figure captions are teaching captions (>=8 words)', figures.every((f) => wc(f.caption) >= 8));
chk('figure svgs built by anat1DFig1..4', (SRC.match(/anat1DFig[1-4]\(\{ aria:/g) ?? []).length === figures.length, String((SRC.match(/anat1DFig[1-4]\(\{ aria:/g) ?? []).length));
const solFigCount =
  examples.reduce((n, e) => n + (e.figures?.length ?? 0), 0) +
  exBlocks.reduce((n, eb) => n + eb.sets.reduce((m, set) => m + set.questions.reduce((m2, q) => m2 + (q.figures?.length ?? 0), 0), 0), 0);
chk('solution figures >= 3', solFigCount >= 3, String(solFigCount));

/* ================= PIN: craft floors ================= */
const termsBlocks = B.filter((b) => b.kind === 'terms') as Extract<typeof B[number], { kind: 'terms' }>[];
chk('terms block(s) 4-6 entries, real defs', termsBlocks.length >= 1 && termsBlocks.every((t) => t.items.length >= 4 && t.items.length <= 6 && t.items.every((i) => wc(i.def) >= 12)));
const derivs = B.filter((b) => b.kind === 'derivation') as Extract<typeof B[number], { kind: 'derivation' }>[];
chk('derivation >= 1 with >= 4 steps', derivs.length >= 1 && derivs.every((d) => d.steps.length >= 4), String(derivs.length));
chk('derivation carries \\tag{n} display equations', derivs.every((d) => d.steps.every((s) => !s.formula || s.formula.includes('\\tag{'))));
chk('display tags 1..6 present', [1, 2, 3, 4, 5, 6].every((n) => SRC.includes(`\\tag{${n}}`)));
chk('examples >= 2 with >= 4 steps', examples.length >= 2 && examples.every((e) => e.steps.length >= 4), `${examples.length} @ ${examples.map((e) => e.steps.length).join(',')}`);
const formulas = B.filter((b) => b.kind === 'formula') as Extract<typeof B[number], { kind: 'formula' }>[];
chk('formula block(s) with \\tag', formulas.length >= 1 && formulas.every((f) => f.latex.includes('\\tag{')), String(formulas.length));
const tables = B.filter((b) => b.kind === 'table') as Extract<typeof B[number], { kind: 'table' }>[];
chk('table phases x items (head>=3, rows>=4)', tables.length >= 1 && tables.every((t) => t.head.length >= 3 && t.rows.length >= 4), `${tables.length} blocks`);
const tones = new Set(B.filter((b) => b.kind === 'callout').map((b) => (b as { tone: string }).tone));
chk('callout tones definition+exam+warn+insight+historical', ['definition', 'exam', 'warn', 'insight', 'historical'].every((t) => tones.has(t)), [...tones].join(','));
const pinnedStrings = ['1 in 113,000', '113,000', '0.0000088', '8.8 per million', '40 times each week', '2,080', '7,688', '3,733', '3,955', '1.5%', '0.8%', '11.0%', '7.0%', '46.7%', '36.4%', '47%', '36%', 'P = 0.003', 'P < 0.001', 'July 1, 2004', 'Safe Surgery Saves Lives', 'Universal Protocol', 'Time Out', 'Sign In', 'Sign Out', 'Haynes', 'NEJM', 'Seattle', 'Toronto', 'London', 'Auckland', 'Amman', 'New Delhi', 'Manila', 'Ifakara', 'October 2007', 'September 2008', 'appendicectomy', 'Joint Commission', 'AHRQ'];
const lessonJSON = JSON.stringify(lessonAnat104);
const missingPins = pinnedStrings.filter((s) => !lessonJSON.includes(s));
chk('pinned numbers + names printed exactly', missingPins.length === 0, missingPins.join(' '));

/* ================= PIN: KaTeX + palette + svg laws ================= */
const loneHits = [...SRC.matchAll(new RegExp('(?<!\\\\)\\\\[a-zA-Z]', 'g'))].map((m) => m[0]);
chk('KaTeX lone backslash law (regex finds nothing)', loneHits.length === 0, loneHits.join(' '));
let backslashOk = true;
const bsBad: string[] = [];
for (let i = 0; i < SRC.length; i++) {
  if (SRC[i] !== '\\') continue;
  const prev = SRC[i - 1] ?? '';
  const next = SRC[i + 1] ?? '';
  if (prev !== '\\' && /[a-zA-Z]/.test(next)) bsBad.push(SRC.slice(Math.max(0, i - 6), i + 6));
  if (prev === '\\' && next === 'u' && !/[0-9a-fA-F]{4}/.test(SRC.slice(i + 2, i + 6))) bsBad.push(SRC.slice(Math.max(0, i - 6), i + 12));
}
chk('backslash-letter only as doubled pairs; \\u only as \\uXXXX', backslashOk && bsBad.length === 0, bsBad.join(' | '));

const ALLOW = new Set(['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff', '#1c1917', '#fffdf5']);
const DENY = new Set(['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']);
const hexes = [...SRC.matchAll(/#[0-9a-fA-F]{3,8}\b/g)].map((m) => m[0].toLowerCase());
const badHex = hexes.filter((h) => !ALLOW.has(h));
const denyHit = hexes.filter((h) => DENY.has(h));
chk('palette allow-list only', badHex.length === 0, badHex.join(' '));
chk('no retired palette hexes', denyHit.length === 0, denyHit.join(' '));

const svgs: string[] = [];
for (const f of figures) svgs.push(f.svg);
for (const e of examples) for (const fig of e.figures ?? []) svgs.push(fig.svg);
for (const eb of exBlocks) for (const set of eb.sets) for (const q of set.questions) for (const fig of q.figures ?? []) svgs.push(fig.svg);
let textProblems = '';
let ariaProblems = '';
let vbProblems = '';
let swProblems = '';
for (const s of svgs) {
  for (const t of s.match(/<text[^>]*>([^<]*)<\/text>/g) ?? []) {
    const content = t.replace(/<[^>]*>/g, '');
    if (content.includes('$') || content.includes('\\') || content.includes('-') || content.includes('_')) textProblems = content;
  }
  const aria = s.match(/aria-label="([^"]*)"/)?.[1] ?? '';
  if (!aria || aria.includes('$') || aria.includes('-') || aria.includes('\\')) ariaProblems = aria || '(missing)';
  if (!/viewBox="0 0 \d+ \d+"/.test(s)) vbProblems = s.slice(0, 40);
  for (const m of s.matchAll(/stroke-width="([\d.]+)"/g)) if (parseFloat(m[1]) < 1.2) swProblems = m[1];
}
chk('plain svg text (no $, no TeX, no minus hyphen, no underscore)', textProblems === '', textProblems);
chk('aria labels clean and present on every svg', ariaProblems === '' && svgs.every((s) => s.includes('aria-label=')), ariaProblems);
chk('viewBox on every svg', vbProblems === '', vbProblems);
chk('strokes >= 1.2', swProblems === '', swProblems);
chk('no TODO/XXX/FIXME placeholders', !/TODO|XXX|FIXME/.test(SRC));
const helperDefs = ['function anat1DTxt', 'function anat1DLine', 'function anat1DDot', 'function anat1DSvg', 'function anat1DBox', 'function anat1DArrow', 'function anat1DFig1', 'function anat1DFig2', 'function anat1DFig3', 'function anat1DFig4', 'function anat1DSF1', 'function anat1DSF2', 'function anat1DSF3'];
chk('anat1D helper set defined', helperDefs.every((h) => SRC.includes(h)));
chk('all 7 builders take { aria }: Fig1DProps', (SRC.match(/\(\{ aria \}: Fig1DProps\)/g) ?? []).length === 7, String((SRC.match(/\(\{ aria \}: Fig1DProps\)/g) ?? []).length));

console.log(`ENGINE: ${pass} PASS / ${fail} FAIL`);
if (fail > 0) process.exit(1);
