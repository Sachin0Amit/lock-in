/**
 * v-cell103.ts — the verify-first ENGINE for lesson 1.3 "The Two Electron
 * Microscopes" (seat cell103, task 3-c).
 *
 * Recomputes every pinned number, asserts the quiz key and its distinctness,
 * the exercise census, the solution-format law, the figure census, the word
 * floor, the callout-tone floor, the palette law (no blue/indigo, no retired
 * hexes), the KaTeX double-backslash law, and the pinned vocabulary — then
 * prints the final line and exits non-zero on any failure.
 *
 * Run: cd /home/z/my-project && bun run docs/research/cellbio-ch01-wip/v-cell103.ts
 */
import * as fs from 'node:fs'
import { countLessonWords } from '../../../src/data/library/types'
import { lessonCell103 } from './part-cell103'

/* ------------------------------------------------------------------ */
/* harness                                                             */
/* ------------------------------------------------------------------ */
let pass = 0
let fail = 0
const fails: string[] = []

function check(name: string, cond: boolean): void {
  if (cond) {
    pass++
  } else {
    fail++
    fails.push(name)
    console.error(`  FAIL: ${name}`)
  }
}

const near = (a: number, b: number, tol = 1e-9): boolean => Math.abs(a - b) <= tol
const round2 = (a: number): number => Math.round(a * 100) / 100

/* ------------------------------------------------------------------ */
/* 1. identity                                                         */
/* ------------------------------------------------------------------ */
check('lesson id is cell-the-two-electron-microscopes', lessonCell103.id === 'cell-the-two-electron-microscopes')
check('lesson number is 1.3', lessonCell103.number === '1.3')
check('lesson title is The Two Electron Microscopes', lessonCell103.title === 'The Two Electron Microscopes')
check('prerequisites are exactly [cell-resolution-against-magnification]',
  lessonCell103.prerequisites?.length === 1 && lessonCell103.prerequisites[0] === 'cell-resolution-against-magnification')
check('sources are exactly utah-em-tutorial, nanoscience-tem, nobel-2017-cryoem',
  lessonCell103.sources?.length === 3 && lessonCell103.sources![0] === 'utah-em-tutorial' &&
  lessonCell103.sources![1] === 'nanoscience-tem' && lessonCell103.sources![2] === 'nobel-2017-cryoem')
check('concepts count is 5–8', lessonCell103.concepts.length >= 5 && lessonCell103.concepts.length <= 8)
check('objectives count is 4–6', (lessonCell103.objectives?.length ?? 0) >= 4 && (lessonCell103.objectives?.length ?? 0) <= 6)

/* ------------------------------------------------------------------ */
/* 2. word floor                                                       */
/* ------------------------------------------------------------------ */
const words = countLessonWords(lessonCell103)
check(`countLessonWords >= 6000 (actual ${words})`, words >= 6000)

/* ------------------------------------------------------------------ */
/* 3. block structure                                                  */
/* ------------------------------------------------------------------ */
const blocks = lessonCell103.blocks
const bodyFigures = blocks.filter((b) => b.kind === 'figure')
const quizBlocks = blocks.filter((b) => b.kind === 'quiz')
const exerciseBlocks = blocks.filter((b) => b.kind === 'exercises')
const termsBlocks = blocks.filter((b) => b.kind === 'terms')
const derivations = blocks.filter((b) => b.kind === 'derivation')
const examples = blocks.filter((b) => b.kind === 'example')
const tables = blocks.filter((b) => b.kind === 'table')
const formulas = blocks.filter((b) => b.kind === 'formula')
const callouts = blocks.filter((b) => b.kind === 'callout')

check('body figures >= 4', bodyFigures.length >= 4)
check('exactly one quiz block', quizBlocks.length === 1)
check('exactly one exercises block', exerciseBlocks.length === 1)
check('terms block exists (>= 1)', termsBlocks.length >= 1)
check('derivations >= 1', derivations.length >= 1)
check('examples >= 2', examples.length >= 2)
check('tables >= 2', tables.length >= 2)
check('formula cards >= 1', formulas.length >= 1)

/* callout tone floor: definition + exam + warn + insight (+ historical) */
const tones = new Set(callouts.map((b) => (b.kind === 'callout' ? b.tone : '')))
check('callout tone definition present', tones.has('definition'))
check('callout tone exam present', tones.has('exam'))
check('callout tone warn present', tones.has('warn'))
check('callout tone insight present', tones.has('insight'))
check('callout tone historical present', tones.has('historical'))

/* terms: 4–6 entries */
const termsItems = termsBlocks.flatMap((b) => (b.kind === 'terms' ? b.items : []))
check('terms entries total 4–6', termsItems.length >= 4 && termsItems.length <= 6)

/* ------------------------------------------------------------------ */
/* 4. quiz                                                             */
/* ------------------------------------------------------------------ */
const quiz = quizBlocks[0] && quizBlocks[0].kind === 'quiz' ? quizBlocks[0].items : []
const quizKey = quiz.map((it) => it.answer)
const pinnedKey = [3, 0, 2, 4, 1]
check('quiz has exactly 5 items', quiz.length === 5)
check('quiz answers are exactly [3,0,2,4,1]', JSON.stringify(quizKey) === JSON.stringify(pinnedKey))
check('quiz key distinct from [1,4,0,3,2]', JSON.stringify(quizKey) !== JSON.stringify([1, 4, 0, 3, 2]))
check('quiz key distinct from [4,2,1,0,3]', JSON.stringify(quizKey) !== JSON.stringify([4, 2, 1, 0, 3]))
check('quiz key distinct from [0,1,3,2,4]', JSON.stringify(quizKey) !== JSON.stringify([0, 1, 3, 2, 4]))
check('quiz items each have >= 4 options and a valid marked option',
  quiz.every((it) => it.options.length >= 4 && it.answer >= 0 && it.answer < it.options.length && it.options[it.answer]!.length > 0))
check('quiz explains teach (each >= 60 chars)', quiz.every((it) => it.explain.length >= 60))

/* ------------------------------------------------------------------ */
/* 5. exercises: census + format law                                   */
/* ------------------------------------------------------------------ */
const ex = exerciseBlocks[0] && exerciseBlocks[0].kind === 'exercises' ? exerciseBlocks[0].sets : []
const allQ = ex.flatMap((s) => s.questions)
const census: Record<string, number> = {}
for (const s of ex) census[s.level] = (census[s.level] ?? 0) + s.questions.length
check('exercises total exactly 15', allQ.length === 15)
check('L1 census = 2', census['L1'] === 2)
check('L2 census = 3', census['L2'] === 3)
check('L3 census = 3', census['L3'] === 3)
check('L4 census = 3', census['L4'] === 3)
check('L5 census = 2', census['L5'] === 2)
check('L6 census = 2', census['L6'] === 2)
check('levels appear in order L1..L6', JSON.stringify(ex.map((s) => s.level)) === JSON.stringify(['L1', 'L2', 'L3', 'L4', 'L5', 'L6']))
allQ.forEach((q, i) => {
  check(`exercise ${i + 1}: solution is a steps array`, Array.isArray(q.solution))
})
check('every solution has >= 2 steps', allQ.every((q) => Array.isArray(q.solution) && q.solution.length >= 2))
check('every exercise carries an answer string', allQ.every((q) => typeof q.answer === 'string' && q.answer.length > 0))

/* solution figures: examples + exercises */
const solutionFigures =
  examples.flatMap((b) => (b.kind === 'example' ? b.figures ?? [] : []))
    .concat(allQ.flatMap((q) => q.figures ?? []))
check('solution figures >= 3', solutionFigures.length >= 3)

/* SVG well-formedness (body + solution) */
const allSvg = bodyFigures.flatMap((b) => (b.kind === 'figure' ? [b.svg] : []))
  .concat(solutionFigures.map((f) => f.svg))
check('every svg is self-contained (viewBox, width=100%, role=img, aria-label, xmlns)',
  allSvg.every((s) => s.startsWith('<svg') && s.includes('viewBox=') && s.includes('width="100%"') &&
    s.includes('role="img"') && s.includes('aria-label=') && s.includes('xmlns')))
check('no $ (TeX) inside any svg', allSvg.every((s) => !s.includes('$')))
check('no hyphen-minus between digits inside any svg (ranges use the en dash)',
  allSvg.every((s) => !/\d\s*-\s*\d/.test(s)))

/* ------------------------------------------------------------------ */
/* 6. recomputed pinned numbers                                        */
/* ------------------------------------------------------------------ */
/* wavelength ladder */
check('3.70 pm / 1000 = 0.0037 nm', near(3.7 / 1000, 0.0037))
check('2.51 pm / 1000 = 0.00251 nm', near(2.51 / 1000, 0.00251))
check('1.96 pm / 1000 = 0.00196 nm', near(1.96 / 1000, 0.00196))
const ratio = 550 / 0.0037
check('550 / 0.0037 rounds to 148,649', Math.round(ratio) === 148649)
check('ratio 550/0.0037 > 100,000', ratio > 100000)
check('ratio 550/0.0037 < 1,000,000 (no million-fold overclaim)', ratio < 1000000)
/* section ladder */
check('15000 nm / 75 nm = 200 sections', 15000 / 75 === 200)
check('15 µm / 0.075 µm = 200 sections', near(15 / 0.075, 200))
check('15000 / 50 = 300 sections', 15000 / 50 === 300)
check('15000 / 100 = 150 sections', 15000 / 100 === 150)
/* Å register */
check('2.5 Å / 10 = 0.25 nm', near(2.5 / 10, 0.25))
check('0.2 nm * 10 = 2 Å', near(0.2 * 10, 2))
check('0.25 / 0.2 = 1.25 (TEM vs cryo factor)', near(0.25 / 0.2, 1.25))
check('2.5 Å / 1.5 Å ≈ 1.67 bond-lengths', round2(2.5 / 1.5) === 1.67)
/* resolution register */
check('200 / 0.2 = 1000 (TEM vs LM)', 200 / 0.2 === 1000)
check('200 / 10 = 20 (SEM coarse end vs LM)', 200 / 10 === 20)
check('200 / 1 = 200 (SEM fine end vs LM)', 200 / 1 === 200)
check('10 / 40 = 0.25 (coat share of the spine)', near(10 / 40, 0.25))
check('0.2 / 0.0037 rounds to 54 (wave ceiling vs craft)', Math.round(0.2 / 0.0037) === 54)
/* ribosome example */
check('25 / 0.2 = 125 resolution-elements (Example 1)', near(25 / 0.2, 125))
/* cryo engine */
check('sqrt(10,000) = 100 (noise reduction)', Math.sqrt(10000) === 100)
check('250 pm / 1.96 pm rounds to 128 (map vs 300-kV wave)', Math.round(250 / 1.96) === 128)
/* log register */
check('log10(200) ≈ 2.30', round2(Math.log10(200)) === 2.3)
check('log10(10) = 1.00', round2(Math.log10(10)) === 1)
check('log10(0.25) ≈ −0.60', round2(Math.log10(0.25)) === -0.6)
check('log10(0.2) ≈ −0.70', round2(Math.log10(0.2)) === -0.7)
check('log10(200/0.2) = 3.0 decades exactly', near(Math.log10(200 / 0.2), 3))
check('10^0.10 lands between 1.25 and 1.26', 10 ** 0.1 >= 1.25 && 10 ** 0.1 <= 1.26)

/* ------------------------------------------------------------------ */
/* 7. pinned vocabulary present in the lesson                          */
/* ------------------------------------------------------------------ */
const flat = JSON.stringify(lessonCell103)
const pins = [
  '3.70 pm', '2.51 pm', '1.96 pm', '0.0037', '148,649',
  '50–100 nm', '200 sections', '0.2 nm', '2 Å', '2.5 Å', '0.25 nm',
  '10–20 nm', '1–10 nm', 'gold–palladium', '−190 °C', 'liquid ethane',
  'glutaraldehyde', 'osmium tetroxide', 'uranyl acetate', 'lead citrate',
  'epoxy', 'ultramicrotome', 'diamond', 'copper grid',
  'secondary electrons', 'backscattered', 'sputter coat', 'ultrastructure',
  'vitrification', 'negative staining', 'freeze-fracture', 'P-face', 'E-face',
  'Dubochet', 'Frank', 'Henderson', 'apoferritin', 'resolution revolution',
]
for (const pin of pins) check(`pinned string present: ${pin}`, flat.includes(pin))

/* ------------------------------------------------------------------ */
/* 8. palette law + KaTeX law (source-level scan)                      */
/* ------------------------------------------------------------------ */
const srcPath = new URL('./part-cell103.ts', import.meta.url).pathname
const src = fs.readFileSync(srcPath, 'utf8')
const allowed = new Set([
  '#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c',
  '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff', '#fffdf5',
])
const retired = [
  '#3f6212', '#365314', '#6b7a72', '#b45309', '#9a6b2f', '#4d7c0f', '#1f5c4d',
  '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd',
  '#b9c4bd', '#7c5a2e',
]
const hexes = src.match(/#[0-9a-fA-F]{6}\b/g) ?? []
check('every hex in part-cell103.ts is from the allowed vivid palette',
  hexes.length > 0 && hexes.every((h) => allowed.has(h.toLowerCase())))
check('no retired hex appears in part-cell103.ts', retired.every((h) => !src.toLowerCase().includes(h)))
check('helper prefix cell1C used (cell1CSvg defined, stat1 not leaked)', src.includes('const cell1CSvg') && !src.includes('stat1A') && !src.includes('stat1B') && !src.includes('stat1C'))
/* KaTeX law: after \uXXXX escapes are neutralised, no lone \letter survives */
const srcNoUnicode = src.replace(/\\u[0-9a-fA-F]{4}/g, 'U')
check('no lone backslash-letter outside double-backslash TeX', !/(^|[^\\])\\[a-zA-Z]/.test(srcNoUnicode))

/* ------------------------------------------------------------------ */
/* verdict                                                             */
/* ------------------------------------------------------------------ */
console.log(`word count: ${words}`)
console.log(`body figures: ${bodyFigures.length} · solution figures: ${solutionFigures.length}`)
console.log(`quiz key: [${quizKey.join(',')}] · census: L1:${census['L1']} L2:${census['L2']} L3:${census['L3']} L4:${census['L4']} L5:${census['L5']} L6:${census['L6']}`)
if (fail === 0) {
  console.log(`ENGINE: ${pass} PASS / 0 FAIL`)
} else {
  console.error(`ENGINE: ${pass} PASS / ${fail} FAIL`)
  for (const f of fails) console.error(`  - ${f}`)
  process.exit(1)
}
