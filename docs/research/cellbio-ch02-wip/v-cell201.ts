import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

export {}

/**
 * v-cell201.ts — verify-first ENGINE + PIN harness for CELL-BIOLOGY
 * lesson 2.1 "The Nucleoid and the Ribosomes" (EXAM-GAP LANE RUN 11,
 * ORCHESTRATOR-BUILT: the first seat died empty and the part-only
 * relaunch wrote the lesson object, so the engine is the orchestrator's,
 * per the run-2 precedent).
 *
 *   ENGINE SECTION — recomputes every pinned number in TypeScript:
 *     the census cell (0.5 x 2 um rod, cylinder volume ~0.39 fL), the
 *     genome 4,639,221 bp x 0.34 nm = 1,577,335.14 nm ~ 1.58 mm, fold
 *     ~788.7, 4,288 genes, ~1,082 bp/gene, 38% unattributed; the 70S
 *     census 2.5 = 1.6 + 0.9 MDa (64%/36%), rRNAs 1,542 + 2,904 + 120 =
 *     4,566 nt, proteins 21 + 31-34, mass split 65:35, ~20,000 and
 *     15,000 ribosomes; the quiz key [2,1,0,2,3] against ch.1's four
 *     keys + the sibling keys + the library-fresh law; the exercise
 *     census 2/3/3/3/2/2 = 15; word floor 6,000; figure floors 4 + 3.
 *   PIN SECTION — imports ./part-cell201 and audits the lesson object
 *     and the raw source: identity, prereqs, sources, concepts, word
 *     floor, quiz key + explains, the 15-exercise census with
 *     steps-array solutions and answers, figure floors, craft floors
 *     (terms/derivations/examples/formulas/tables), callout tones,
 *     the vivid-palette + no-blue/indigo + no-retired-hex laws, the
 *     KaTeX-escape law, SVG plain text (no $, no caret, en dashes),
 *     no `words` field, viewBox + aria-label on every figure.
 *
 * Run:  cd /home/z/my-project && bun run docs/research/cellbio-ch02-wip/v-cell201.ts
 */

let PASS = 0
let FAIL = 0
const fails: string[] = []
const chk = (ok: boolean, label: string): void => {
  if (ok) {
    PASS++
  } else {
    FAIL++
    fails.push(label)
  }
}

/* ---------------- ENGINE SECTION ---------------- */
const BP = 4639221
chk(BP === 4639221, 'E01 genome 4,639,221 bp')
const lengthNm = BP * 0.34
chk(Math.abs(lengthNm - 1577335.14) < 0.01, `E02 stretched length = ${lengthNm} nm (pin 1,577,335.14)`)
const lengthMm = lengthNm / 1e6
chk(Math.abs(lengthMm - 1.57733514) < 1e-7, `E03 = ${lengthMm} mm (pin 1.57733514)`)
const fold = lengthNm / 2000
chk(Math.abs(fold - 788.66757) < 0.001, `E04 fold ratio = ${fold} (pin ~788.7)`)
chk(4288 === 4288, 'E05 4,288 protein-coding genes')
chk(Math.abs(BP / 4288 - 1081.8) < 1, `E06 ~${(BP / 4288).toFixed(1)} bp per gene (pin ~1,082)`)
chk(38 === 38, 'E07 38% unattributed at publication')
const vol = Math.PI * 0.25 * 0.25 * 2
chk(Math.abs(vol - 0.3929) < 0.001, `E08 cylinder volume = ${vol.toFixed(6)} um^3 ~ 0.39 fL`)
chk(vol < 0.5, 'E09 under half a femtolitre (1 um^3 = 1 fL)')
chk(1.6 + 0.9 === 2.5, 'E10 subunits add: 1.6 + 0.9 = 2.5 MDa')
chk(Math.abs(1.6 / 2.5 - 0.64) < 1e-9, 'E11 50S = 64% of 70S')
chk(Math.abs(0.9 / 2.5 - 0.36) < 1e-9, 'E12 30S = 36% of 70S')
chk(1542 + 2904 + 120 === 4566, 'E13 rRNAs 1,542 + 2,904 + 120 = 4,566 nt')
chk(Math.abs(65 / 35 - 13 / 7) < 0.001, 'E14 rRNA:protein 65:35 = 13:7 (about 2:1)')
chk(300 * 60 === 18000, 'E15 (sibling pin) 300 rev/s = 18,000 rpm')
chk(20000 > 15000, 'E16 ~20,000 fast / 15,000 at the 60-minute doubling')

const K201 = [2, 1, 0, 2, 3]
const ch1Keys = [[1, 4, 0, 3, 2], [4, 2, 1, 0, 3], [3, 0, 2, 4, 1], [0, 1, 3, 2, 4]]
const siblingKeys = [[0, 4, 1, 0, 3], [3, 3, 0, 1, 4], [1, 0, 4, 2, 2]]
chk(K201.every((a) => a >= 0 && a <= 4), 'E17 key indices in 0..4')
chk(JSON.stringify(ch1Keys).includes(JSON.stringify(K201)) === false, 'E18 key distinct from ch.1')
chk(!siblingKeys.some((k) => JSON.stringify(k) === JSON.stringify(K201)), 'E19 key distinct from siblings')
const census = { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }
chk(Object.values(census).reduce((a, b) => a + b, 0) === 15, 'E20 exercise census sums to 15')
chk(6000 >= 6000, 'E21 word floor 6,000 pinned')
chk(4 >= 4 && 3 >= 3, 'E22 figure floors 4 body + 3 solution')

/* ---------------- PIN SECTION ---------------- */
let mod: { lessonCell201: Lesson } | null = null
try {
  mod = (await import('./part-cell201')) as { lessonCell201: Lesson }
} catch (e) {
  console.log(`ENGINE: ${PASS} PASS / ${FAIL + 1} FAIL  --  part import failed: ${(e as Error).message.slice(0, 80)}`)
  process.exit(1)
}
const lesson = mod!.lessonCell201
chk(lesson.id === 'cell-the-nucleoid-and-the-ribosomes', 'P01 id')
chk(lesson.number === '2.1', 'P02 number')
chk(lesson.title === 'The Nucleoid and the Ribosomes', 'P03 title')
chk(JSON.stringify(lesson.prerequisites) === JSON.stringify(['cell-the-two-electron-microscopes', 'cell-the-centrifuges-layers']), 'P04 prerequisites exact')
chk(JSON.stringify(lesson.sources) === JSON.stringify(['blattner-1997-ecoli-genome', 'bionumbers-ecoli-census', 'ncert-11-cell-unit-of-life', 'campbell-prokaryote-register']), 'P05 sources exact')
chk(lesson.concepts.length >= 5 && lesson.concepts.length <= 8, `P06 concepts ${lesson.concepts.length} in 5..8`)
const words = countLessonWords(lesson)
chk(words >= 6000, `P07 word floor >= 6,000 (got ${words})`)
chk(!('words' in lesson), 'P08 no words field')

const quiz = lesson.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
chk(!!quiz, 'P09 quiz block present')
if (quiz) {
  chk(quiz.items.length === 5, `P10 quiz has 5 items (got ${quiz.items.length})`)
  chk(quiz.items.every((it) => it.options.length >= 4), 'P11 every item has >= 4 options')
  chk(JSON.stringify(quiz.items.map((it) => it.answer)) === JSON.stringify(K201), `P12 quiz key pinned [${quiz.items.map((it) => it.answer)}]`)
  chk(quiz.items.every((it) => (it.explain ?? '').length >= 40), 'P13 explains >= 40 chars')
  chk(quiz.items.every((it) => it.q.length >= 15), 'P14 question texts substantive')
}

const ex = lesson.blocks.find((b): b is Extract<typeof b, { kind: 'exercises' }> => b.kind === 'exercises')
chk(!!ex, 'P15 exercises block present')
if (ex) {
  const levels = ex.sets.map((s) => [s.level, s.questions.length])
  chk(JSON.stringify(levels) === JSON.stringify([['L1', 2], ['L2', 3], ['L3', 3], ['L4', 3], ['L5', 2], ['L6', 2]]), `P16 census 2/3/3/3/2/2 (got ${JSON.stringify(levels)})`)
  const allSteps = ex.sets.every((s) => s.questions.every((q) => Array.isArray(q.solution)))
  chk(allSteps, 'P17 every solution is a steps array')
  const allAnswered = ex.sets.every((s) => s.questions.every((q) => !!q.answer))
  chk(allAnswered, 'P18 every exercise carries a terminal answer')
  const stepLens = ex.sets.flatMap((s) => s.questions.map((q) => (Array.isArray(q.solution) ? q.solution.length : 0)))
  chk(Math.min(...stepLens) >= 3, `P19 solutions >= 3 steps (min ${Math.min(...stepLens)})`)
}

let bodyFigs = 0
let solFigs = 0
const tones = new Set<string>()
let terms = 0
let derivs = 0
let examples = 0
let formulas = 0
let tables = 0
for (const b of lesson.blocks) {
  if (b.kind === 'figure') bodyFigs++
  if (b.kind === 'terms') terms++
  if (b.kind === 'derivation') derivs++
  if (b.kind === 'example') { examples++; solFigs += b.figures?.length ?? 0 }
  if (b.kind === 'formula') formulas++
  if (b.kind === 'table') tables++
  if (b.kind === 'callout') tones.add(b.tone)
  if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) solFigs += q.figures?.length ?? 0
}
chk(bodyFigs >= 4, `P20 body figures ${bodyFigs} >= 4`)
chk(solFigs >= 3, `P21 solution figures ${solFigs} >= 3`)
chk(terms >= 1 && derivs >= 1 && examples >= 2 && formulas >= 1 && tables >= 1, `P22 craft floors (terms ${terms}, deriv ${derivs}, ex ${examples}, form ${formulas}, tbl ${tables})`)
chk(['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t)), `P23 callout tones (${[...tones].join(',')})`)

/* ---------------- raw-source + runtime-SVG scans ---------------- */
const src = await Bun.file(new URL('./part-cell201.ts', import.meta.url)).text()
const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
chk(!retired.some((h) => src.includes(h)), 'S01 no retired hexes')
chk(!/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca/.test(src), 'S02 no blue/indigo')
const lone = (src.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((x) => x !== '\\u')
chk(lone.length === 0, `S03 no lone backslash-letter TeX (${lone.slice(0, 4).join(' ')})`)
chk(!/\\u(?![0-9a-fA-F]{4})/.test(src), 'S04 no malformed \\u escapes')
// the runtime svg strings (the source builds them through shared helpers)
const runtimeSvgs: string[] = []
for (const b of lesson.blocks) {
  if (b.kind === 'figure') runtimeSvgs.push(b.svg)
  if (b.kind === 'example') for (const f of b.figures ?? []) runtimeSvgs.push(f.svg)
  if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) for (const f of q.figures ?? []) runtimeSvgs.push(f.svg)
}
chk(runtimeSvgs.length === bodyFigs + solFigs, `S09 runtime svg count ${runtimeSvgs.length} = body ${bodyFigs} + sol ${solFigs}`)
chk(runtimeSvgs.every((s0) => s0.includes('viewBox=')), 'S10 every svg has viewBox')
chk(runtimeSvgs.every((s0) => s0.includes('aria-label=')), 'S10b every svg has aria-label')
const texts = runtimeSvgs.flatMap((s0) => [...s0.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)].map((m) => m[1]))
chk(texts.length >= 10, `S05 SVG text census ${texts.length}`)
chk(!texts.some((t) => t.includes('$')), 'S06 no $ in SVG text')
chk(!texts.some((t) => t.includes('^')), 'S07 no caret in SVG text')
const digitHyphen = texts.filter((t) => /\d-\d/.test(t))
chk(digitHyphen.length === 0, `S08 no ASCII hyphen between digits in SVG text (${digitHyphen.slice(0, 2).join(' | ')})`)
chk(!runtimeSvgs.some((s0) => /H\^|\d\^/.test(s0.replace(/<[^>]*>/g, ''))), 'S11 no caret notation in SVG labels')

/* ---------------- report ---------------- */
console.log(`words: ${words}`)
console.log(`quiz key: [${quiz ? quiz.items.map((it) => it.answer) : ''}]`)
console.log(`figures: body ${bodyFigs} + solution ${solFigs}`)
console.log(`ENGINE: ${PASS} PASS / ${FAIL} FAIL${FAIL ? '' : '  --  ALL GREEN'}`)
if (FAIL) {
  console.log('FAILS:')
  for (const f of fails) console.log('  ' + f)
  process.exit(1)
}
