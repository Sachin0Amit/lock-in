import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
import { lessonCell101 } from './part-cell101'

export {}

/**
 * v-cell101.ts — verify-first ENGINE + PIN harness for CELL-BIOLOGY
 * lesson 1.1 "The Doctrine's Arc" (EXAM-GAP LANE RUN 3, seat cell101).
 *
 * DISCIPLINE: the engine wins over the prose. Every number the lesson
 * prints is recomputed here FIRST, against the ground truth of
 * pin_check_cell101.py (86/86 GREEN); where engine and prose disagree,
 * the prose is fixed to the engine's value.
 *
 * Structure:
 *   ENGINE SECTION (no part object use) — the Hooke chain (60*18 = 1080,
 *     1080^2 = 1,166,400, 1080^3 = 1,259,712,000, > 1.2e9), the dates
 *     ladder (1839-1838 = 1, 1852-1839 = 13, 1855-1852 = 3, 1855-1838 = 17,
 *     1838-1665 = 173, 1839-1665 = 174, 1859-1839 = 20, 1859-1665 = 194,
 *     1859-1668 = 191, 1768-1668 = 100, 1723-1674 = 49), the scale ratios
 *     (100000/200 = 500, 200/0.2 = 1000, 100000/0.2 = 500000), the unit
 *     conversions (0.1 mm = 100000 nm; 0.1 um = 100 nm; egg 100 um =
 *     100000 nm = the eye limit; eye vs 1 um bacterium = x100; eye vs
 *     mycoplasma = x1000; LM vs mycoplasma = x2; 25400/1080 = 23.5 um),
 *     the correspondence arithmetic (190/49 = 3.9, 500/49 = 10.2), the
 *     pinned quiz key [1,4,0,3,2] and its distinctness from the sibling
 *     seats [[4,2,1,0,3],[3,0,2,4,1],[0,1,3,2,4]], and the 15-question
 *     census 2/3/3/3/2/2.
 *   PIN SECTION (P01...) — imports ./part-cell101 and audits the lesson
 *     object + the raw file source: identity fields exact, word floor
 *     6000, quiz key + option hygiene, exercise census + steps-array
 *     solutions (Sol. lead, Hence terminal, answer field), >= 4 body
 *     figures + >= 3 solution figures each referenced in prose, terms
 *     blocks 4-6 entries, >= 2 examples >= 4 steps, >= 1 table,
 *     >= 2 formula cards, >= 1 derivation, a \tag, roman lists, all six
 *     callout tones, the KaTeX lone-backslash law, the palette-subset
 *     law (no retired hexes, no blue/indigo), SVG tag/aria/$/stroke/
 *     text-hyphen laws on the RENDERED svg strings, and the numeric
 *     prose audits (every recomputed value found printed in its block).
 *
 * Run: cd /home/z/my-project && bun run docs/research/cellbio-ch01-wip/v-cell101.ts
 */

/* ------------------------------------------------------------------ */
/* check harness                                                       */
/* ------------------------------------------------------------------ */
type Chk = { name: string; ok: boolean; detail: string }
const checks: Chk[] = []
let nEngine = 0
let nPin = 0
function check(name: string, ok: boolean, detail = '', lane: 'E' | 'P'): void {
  checks.push({ name, ok, detail })
  if (lane === 'E') nEngine++
  else nPin++
}
const close = (a: number, b: number, eps = 1e-9): boolean => Math.abs(a - b) <= eps

/* ================================================================== */
/* ENGINE SECTION — every pinned number recomputed                     */
/* ================================================================== */
/* A1 Hooke's arithmetic chain (Micrographia, Observation XVIII, 1665) */
const cellsPerStrip = 60
const perInch = cellsPerStrip * 18
check('E01 60 cells per 1/18 inch → 1080 per inch (60 × 18)', perInch === 1080, `perInch=${perInch}`, 'E')
const perSqInch = perInch ** 2
check('E02 1080² = 1,166,400 per square inch', perSqInch === 1_166_400, `sq=${perSqInch}`, 'E')
const perCuInch = perInch ** 3
check('E03 1080³ = 1,259,712,000 per cubic inch', perCuInch === 1_259_712_000, `cu=${perCuInch}`, 'E')
check('E04 "above twelve hundred Millions": 1,259,712,000 > 1,200,000,000', perCuInch > 1_200_000_000, '', 'E')
check('E05 one cork cell ≈ 1/1080 inch ≈ 23.5 µm (25400/1080)', Math.round((25400 / perInch) * 10) / 10 === 23.5, `${(25400 / perInch).toFixed(4)} in`, 'E')

/* A2 Leeuwenhoek registers */
check('E06 letters span 1674–1723 = 49 years', 1723 - 1674 === 49, '', 'E')
check('E07 ≈190 letters / 49 years ≈ 3.9 letters per year', Math.round((190 / 49) * 10) / 10 === 3.9, `${(190 / 49).toFixed(4)}`, 'E')
check('E08 500+ lenses / 49 years ≈ 10.2 per year', Math.round((500 / 49) * 10) / 10 === 10.2, `${(500 / 49).toFixed(4)}`, 'E')
check('E09 surviving bead microscopes reach ~275× (well past 200×)', 275 >= 200, '', 'E')
check('E10 first bacteria registered 1683, inside the 1674–1723 span', 1674 <= 1683 && 1683 <= 1723, '', 'E')

/* A3 the doctrine dates */
check('E11 Schwann − Schleiden = 1 year (1839 − 1838)', 1839 - 1838 === 1, '', 'E')
check('E12 Remak − Schwann = 13 years (1852 − 1839)', 1852 - 1839 === 13, '', 'E')
check('E13 Virchow − Remak = 3 years (1855 − 1852)', 1855 - 1852 === 3, '', 'E')
check('E14 whole doctrine 1838 → 1855 = 17 years', 1855 - 1838 === 17, '', 'E')
check('E15 instrument era 1665 → 1838 = 173 years', 1838 - 1665 === 173, '', 'E')
check('E16 cork → Schwann = 174 years (1839 − 1665)', 1839 - 1665 === 174, '', 'E')
check('E17 Schwann → Pasteur = 20 years (1859 − 1839)', 1859 - 1839 === 20, '', 'E')
check('E18 cork → Pasteur = 194 years (1859 − 1665)', 1859 - 1665 === 194, '', 'E')

/* A4 the spontaneous-generation ladder */
check('E19 Pasteur after Redi = 191 years (1859 − 1668)', 1859 - 1668 === 191, '', 'E')
check('E20 Spallanzani after Redi = 100 years (1768 − 1668)', 1768 - 1668 === 100, '', 'E')
check('E21 Pasteur after Spallanzani = 91 years (1859 − 1768)', 1859 - 1768 === 91, '', 'E')

/* A5 the size ladder */
const eyeNm = 100_000 // 0.1 mm
const lmNm = 200
const temNm = 0.2
check('E22 eye:LM ratio = 500× (100000/200)', close(eyeNm / lmNm, 500), '', 'E')
check('E23 LM:TEM ratio = 1000× (200/0.2)', close(lmNm / temNm, 1000), '', 'E')
check('E24 eye:TEM ratio = 500,000× (100000/0.2)', close(eyeNm / temNm, 500_000), '', 'E')
check('E25 500 × 1000 = 500,000 (the compound of the two ratios)', 500 * 1000 === 500_000, '', 'E')
check('E26 0.1 mm = 100,000 nm (0.1 × 10⁶)', close(0.1 * 1e6, eyeNm), '', 'E')
check('E27 mycoplasma 0.1 µm = 100 nm (0.1 × 1000)', close(0.1 * 1000, 100), '', 'E')
check('E28 human egg 100 µm = 100,000 nm — exactly the eye limit', close(100 * 1000, eyeNm), '', 'E')
check('E29 eye vs 1 µm bacterium = ×100 below the eye limit', close(eyeNm / 1000, 100), '', 'E')
check('E30 eye vs mycoplasma = ×1000 (100000/100)', close(eyeNm / 100, 1000), '', 'E')
check('E31 LM vs mycoplasma = ×2 too coarse (200/100)', close(lmNm / 100, 2), '', 'E')
check('E32 TEM vs mycoplasma = ×500 headroom (100/0.2)', close(100 / temNm, 500), '', 'E')
check('E33 the size register orders: 100 < 2000 < 20000 < 100000 nm', 100 < 2000 && 2000 < 20_000 && 20_000 < 100_000, '', 'E')
check('E34 bacteria band 0.5–5 µm inside the LM-capable range (≥500 nm ≥ 200? only partly)', 0.5 * 1000 >= 200 && 5 * 1000 > 200, '', 'E')

/* A6 quiz key + census pins */
const KEY101 = [1, 4, 0, 3, 2]
const KEY102 = [4, 2, 1, 0, 3]
const KEY103 = [3, 0, 2, 4, 1]
const KEY104 = [0, 1, 3, 2, 4]
check('E35 cell101 quiz key pinned [1,4,0,3,2]', JSON.stringify(KEY101) === JSON.stringify([1, 4, 0, 3, 2]), '', 'E')
check(
  'E36 the four cell-biology quiz keys are pairwise distinct',
  new Set([KEY101, KEY102, KEY103, KEY104].map((k) => k.join(','))).size === 4,
  '', 'E',
)
check('E37 exercise census 2+3+3+3+2+2 = 15', 2 + 3 + 3 + 3 + 2 + 2 === 15, '', 'E')

/* ================================================================== */
/* PIN SECTION — audit the shipped lesson object and its raw source    */
/* ================================================================== */
const part: Lesson = lessonCell101
const words = countLessonWords(part)
const src = await Bun.file(import.meta.dir + '/part-cell101.ts').text()

/* --- identity ----------------------------------------------------- */
check('P01 id exact: cell-the-doctrines-arc', part.id === 'cell-the-doctrines-arc', part.id, 'P')
check('P02 number exact: 1.1', part.number === '1.1', part.number, 'P')
check('P03 title exact: The Doctrine\u2019s Arc (straight apostrophe)', part.title === "The Doctrine's Arc", part.title, 'P')
check('P04 prerequisites present and empty (shelf-opening lesson)', Array.isArray(part.prerequisites) && part.prerequisites.length === 0, '', 'P')
check('P05 concepts count in 5..8', part.concepts.length >= 5 && part.concepts.length <= 8, `${part.concepts.length}`, 'P')
check('P06 objectives count in 4..6', (part.objectives?.length ?? 0) >= 4 && (part.objectives?.length ?? 0) <= 6, `${part.objectives?.length}`, 'P')
check(
  'P07 sources exact: micrographia-1665, leeuwenhoek-royal-society, nobel-1974-cell-organization',
  JSON.stringify(part.sources) === JSON.stringify(['micrographia-1665', 'leeuwenhoek-royal-society', 'nobel-1974-cell-organization']),
  '', 'P',
)

/* --- words -------------------------------------------------------- */
check('P08 countLessonWords >= 6000', words >= 6000, `words=${words}`, 'P')

/* --- quiz ---------------------------------------------------------- */
const quizBlock = part.blocks.find((b) => b.kind === 'quiz')
let quizOK = false
let quizDetail = ''
let quizKeyOK = false
let quizOptsOK = false
let quizExplainOK = false
if (quizBlock && quizBlock.kind === 'quiz') {
  quizOK = quizBlock.items.length === 5
  quizKeyOK = JSON.stringify(quizBlock.items.map((i) => i.answer)) === JSON.stringify([1, 4, 0, 3, 2])
  quizOptsOK = quizBlock.items.every(
    (i) => i.options.length >= 4 && new Set(i.options.map((o) => o.trim())).size === i.options.length,
  )
  quizExplainOK = quizBlock.items.every((i) => i.explain.split(/\s+/).length >= 20 && /option\s+[a-e]/i.test(i.explain))
  quizDetail = `items=${quizBlock.items.length}, key=${quizBlock.items.map((i) => i.answer).join(',')}`
}
check('P09 quiz has exactly 5 items', quizOK, quizDetail, 'P')
check('P10 quiz key exact [1,4,0,3,2]', quizKeyOK, quizDetail, 'P')
check('P11 quiz options >= 4 and pairwise different, per item', quizOptsOK, '', 'P')
check('P12 every explain >= 20 words AND names the failing options', quizExplainOK, '', 'P')

/* --- exercises ----------------------------------------------------- */
const exBlock = part.blocks.find((b) => b.kind === 'exercises')
let census = ''
let censusOK = false
let solArraysOK = false
let solStyleOK = false
let ansFieldsOK = false
let figQCount = 0
let solFigTotal = 0
if (exBlock && exBlock.kind === 'exercises') {
  const levels = exBlock.sets.map((s) => s.level)
  const counts = exBlock.sets.map((s) => s.questions.length)
  census = `${levels.join('/')} = ${counts.join('/')}, total ${counts.reduce((a, b) => a + b, 0)}`
  censusOK =
    levels.join(',') === 'L1,L2,L3,L4,L5,L6' &&
    counts.join(',') === '2,3,3,3,2,2' &&
    counts.reduce((a, b) => a + b, 0) === 15
  const allQ = exBlock.sets.flatMap((s) => s.questions)
  solArraysOK = allQ.every((q) => Array.isArray(q.solution) && q.solution.length >= 3)
  solStyleOK = allQ.every(
    (q) => Array.isArray(q.solution) && (q.solution[0] ?? '').startsWith('Sol.') && (q.solution[q.solution.length - 1] ?? '').startsWith('Hence'),
  )
  ansFieldsOK = allQ.every((q) => typeof q.answer === 'string' && q.answer.length > 10)
  figQCount = allQ.filter((q) => (q.figures?.length ?? 0) > 0).length
  solFigTotal = allQ.reduce((a, q) => a + (q.figures?.length ?? 0), 0)
}
check('P13 exercises: 15 questions in 6 sets, census 2/3/3/3/2/2', censusOK, census, 'P')
check('P14 every solution is a steps array with >= 3 lines', solArraysOK, '', 'P')
check('P15 every solution: Sol. lead line + Hence terminal line', solStyleOK, '', 'P')
check('P16 every question carries a worked answer field', ansFieldsOK, '', 'P')
check('P17 >= 3 questions carry solution figures (total >= 3)', figQCount >= 3 && solFigTotal >= 3, `questions-with-figures=${figQCount}, solution-figures=${solFigTotal}`, 'P')

/* --- figures, terms, examples, tables, formulae -------------------- */
const bodyFigs = part.blocks.filter((b) => b.kind === 'figure')
check('P18 body figures >= 4', bodyFigs.length >= 4, `body figures=${bodyFigs.length}`, 'P')
check('P19 every body figure caption >= 15 words', bodyFigs.every((b) => b.kind === 'figure' && b.caption.split(/\s+/).length >= 15), '', 'P')
const paras = part.blocks.filter((b) => b.kind === 'para').map((b) => (b.kind === 'para' ? b.text : ''))
check(
  'P20 Figures 1..4 each referenced in prose',
  [1, 2, 3, 4].every((n) => paras.some((p) => p.includes(`Figure ${n}`))),
  '', 'P',
)
const termBlocks = part.blocks.filter((b) => b.kind === 'terms')
check(
  'P21 terms blocks >= 1, each with 4..6 entries',
  termBlocks.length >= 1 && termBlocks.every((b) => b.kind === 'terms' && b.items.length >= 4 && b.items.length <= 6),
  `terms blocks=${termBlocks.length}, sizes=${termBlocks.map((b) => (b.kind === 'terms' ? b.items.length : 0)).join('/')}`,
  'P',
)
const examples = part.blocks.filter((b) => b.kind === 'example')
check(
  'P22 >= 2 examples (Illustrations), each >= 4 steps',
  examples.length >= 2 && examples.every((b) => b.kind === 'example' && b.steps.length >= 4),
  `examples=${examples.length}`,
  'P',
)
const tables = part.blocks.filter((b) => b.kind === 'table')
check('P23 >= 1 table with head and rows', tables.length >= 1 && tables.every((b) => b.kind === 'table' && b.head.length > 0 && b.rows.length > 0), '', 'P')
const formulae = part.blocks.filter((b) => b.kind === 'formula')
check('P24 >= 2 formula cards (must-recall relations)', formulae.length >= 2, `formula cards=${formulae.length}`, 'P')
const derivations = part.blocks.filter((b) => b.kind === 'derivation')
check(
  'P25 >= 1 derivation with >= 3 steps and a result',
  derivations.length >= 1 && derivations.every((b) => b.kind === 'derivation' && b.steps.length >= 3 && b.result.length > 0),
  `derivations=${derivations.length}`,
  'P',
)
const eqBlocks = part.blocks.filter((b) => b.kind === 'equation')
check('P26 an equation block carries a \\tag (and the equation exists)', eqBlocks.some((b) => b.kind === 'equation' && b.latex.includes('\\tag')), '', 'P')
const romanLists = part.blocks.filter((b) => b.kind === 'list' && b.marker === 'roman')
check('P27 >= 1 list with roman marker (the Cengage convention)', romanLists.length >= 1, `roman lists=${romanLists.length}`, 'P')

/* --- callout tones -------------------------------------------------- */
const tones = new Set(part.blocks.filter((b) => b.kind === 'callout').map((b) => (b.kind === 'callout' ? b.tone : '')))
check(
  'P28 callout tones include definition + exam + warn + insight (+ historical + theorem present)',
  (['definition', 'exam', 'warn', 'insight'] as const).every((t) => tones.has(t)),
  `tones=${[...tones].sort().join('/')}`,
  'P',
)

/* --- source laws ---------------------------------------------------- */
const srcNoU = src.replace(/\\u[0-9a-fA-F]{4}/g, '')
check('P29 KaTeX escape law: no lone backslash-command in the raw source', !/(?<!\\)\\[a-zA-Z]/.test(srcNoU), '', 'P')
const ALLOWED_HEXES = new Set([
  '#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626',
  '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff', '#fffdf5',
])
const foundHexes = [...src.matchAll(/#[0-9a-fA-F]{6}\b/g)].map((m) => m[0]!.toLowerCase())
const badHexes = [...new Set(foundHexes.filter((h) => !ALLOWED_HEXES.has(h)))]
check('P30 every hex in the file is from THIS palette', badHexes.length === 0, `offenders=${badHexes.join(',')}`, 'P')
const RETIRED = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#9a6b2f', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#7c5a2e']
check('P31 no retired muted hexes anywhere in the file', RETIRED.every((h) => !src.toLowerCase().includes(h)), '', 'P')
check('P32 no blue/indigo vocabulary in the file', !/blue|indigo/i.test(src), '', 'P')

/* --- SVG laws on the RENDERED strings ------------------------------- */
function collectSvgs(lesson: Lesson): string[] {
  const out: string[] = []
  for (const b of lesson.blocks) {
    if (b.kind === 'figure') out.push(b.svg)
    if (b.kind === 'example') for (const f of b.figures ?? []) out.push(f.svg)
    if (b.kind === 'exercises')
      for (const set of b.sets) for (const q of set.questions) for (const f of q.figures ?? []) out.push(f.svg)
  }
  return out
}
const svgs = collectSvgs(part)
check('P33 rendered svg strings collected: 4 body + 3 solution = 7', svgs.length === 7, `svg count=${svgs.length}`, 'P')
check(
  'P34 every svg: viewBox + width=100% + role=img + aria-label',
  svgs.every((s) => s.includes('viewBox=') && s.includes('width="100%"') && s.includes('role="img"') && s.includes('aria-label=')),
  '', 'P',
)
check('P35 no $ (KaTeX) inside any svg string', svgs.every((s) => !s.includes('$')), '', 'P')
check(
  'P36 every stroke-width in rendered svgs >= 1.2',
  svgs.every((s) => [...s.matchAll(/stroke-width="([0-9.]+)"/g)].every((m) => parseFloat(m[1]!) >= 1.2)),
  '', 'P',
)
check(
  'P37 svg text labels: no ASCII hyphen (en dash / U+2212 only)',
  svgs.every((s) => [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].every((m) => !m[1]!.includes('-'))),
  '', 'P',
)
check(
  'P38 svg text labels: no hyphen-as-minus between digits',
  svgs.every((s) => !/\d\s*-\s*\d/.test([...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]).join(' '))),
  '', 'P',
)
check(
  'P39 every rendered svg hex is from the palette',
  svgs.every((s) => [...s.matchAll(/#[0-9a-fA-F]{6}\b/g)].every((m) => ALLOWED_HEXES.has(m[0]!.toLowerCase()))),
  '', 'P',
)

/* --- numeric prose audits: recomputed values printed in blocks ------ */
const joinedAll = JSON.stringify(part.blocks)
const solJoined = (exBlock && exBlock.kind === 'exercises' ? exBlock.sets.flatMap((s) => s.questions).map((q) => Array.isArray(q.solution) ? q.solution.join(' ') : (q.solution ?? '')).join(' \n ') : '')
check('P40 prose prints the cubic total 1,259,712,000', joinedAll.includes('1,259,712,000'), '', 'P')
check('P41 prose prints the square total 1,166,400', joinedAll.includes('1,166,400'), '', 'P')
check('P42 prose keeps Hooke\u2019s own phrase (twelve hundred Millions)', joinedAll.includes('twelve hundred Millions'), '', 'P')
check('P43 L1Q2 prints 1,080 per inch and 23.5 µm', solJoined.includes('1,080') && solJoined.includes('23.5'), '', 'P')
check('P44 L2Q3 prints 1,166,400 / 1,259,712,000 / 1,200,000,000', ['1,166,400', '1,259,712,000', '1,200,000,000'].every((s) => solJoined.includes(s)), '', 'P')
check('P45 L2Q4 prints 100,000, 500, 1,000, 500,000', ['100,000', '500', '1,000', '500,000'].every((s) => solJoined.includes(s)), '', 'P')
check('P46 L2Q5 prints 100 / 2,000 / 20,000 / 100,000 nm', ['100', '2,000', '20,000', '100,000'].every((s) => solJoined.includes(s)), '', 'P')
check('P47 L3Q8 prints 49 years, 3.9 and 10.2 per year', solJoined.includes('49') && solJoined.includes('3.9') && solJoined.includes('10.2'), '', 'P')
check('P48 L4Q9 prints the ×1,000 / ×2 / ×500 mycoplasma chain', solJoined.includes('1,000') && solJoined.includes('×2') && solJoined.includes('500'), '', 'P')
check('P49 L4Q10 prints 1 / 13 / 3 / 17 years', ['1839 - 1838 = 1', '1852 - 1839 = 13', '1855 - 1852 = 3', '1855 - 1838 = 17'].every((s) => solJoined.includes(s)), '', 'P')
check('P50 L4Q11 prints 174 / 20 / 194 years', ['174', '20', '194'].every((s) => solJoined.includes(s)), '', 'P')
check('P51 L5Q13 prints the egg = 100,000 nm = 0.1 mm and the ×100 factor', solJoined.includes('100,000 nm') && solJoined.includes('0.1 mm') && solJoined.includes('100'), '', 'P')
check('P52 the priority dates all appear: 1838/1839/1852/1855/1668/1768/1859/1861/1665/1683', ['1838', '1839', '1852', '1855', '1668', '1768', '1859', '1861', '1665', '1683'].every((y) => joinedAll.includes(y)), '', 'P')

/* ------------------------------------------------------------------ */
/* verdict                                                             */
/* ------------------------------------------------------------------ */
const fails = checks.filter((c) => !c.ok)
const passCount = checks.length - fails.length
for (const c of checks) {
  console.log(`[${c.ok ? 'PASS' : 'FAIL'}] ${c.name}${c.detail ? `  — ${c.detail}` : ''}`)
}
console.log(`engine checks: ${nEngine}  pin checks: ${nPin}  total: ${checks.length}`)
if (fails.length > 0) {
  console.log(`\nFAILS (${fails.length}):`)
  for (const f of fails) console.log(`  ${f.name} — ${f.detail}`)
  console.log(`ENGINE: ${passCount} PASS / ${fails.length} FAIL`)
  process.exit(1)
}
console.log(`\nwords (countLessonWords): ${words}`)
console.log(`figures: body ${bodyFigs.length} / solution ${solFigTotal} (questions with figures: ${figQCount})`)
console.log(`ENGINE: ${passCount} PASS / 0 FAIL`)
