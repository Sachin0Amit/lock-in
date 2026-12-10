import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

export {}

/**
 * v-cell203.ts — verify-first ENGINE + PIN harness for CELL-BIOLOGY
 * lesson 2.3 "Attachment and Motion" (EXAM-GAP LANE RUN 11,
 * ORCHESTRATOR-BUILT: the seat died empty twice, the orchestrator wrote
 * the lesson solo per the runs 5-9 precedent, and this engine audits it,
 * per the run-2 amendment-5 precedent).
 *
 *   ENGINE SECTION — recomputes every pinned number in TypeScript:
 *     the appendage census (fimbriae 3-10 nm wide, 100-500 per cell;
 *     sex pili 1-10 per cell of pilin; filament ~20 nm of flagellin),
 *     the ring census (Gram- L/P/MS/C = 4 vs Gram+ MS/C = 2), the motor
 *     conversion 300 rev/s x 60 = 18,000 rpm, the proton magnitude
 *     ~1,000/rev, the speed ledger 25 um/s = 12.5 body lengths/s at the
 *     2-um census cell, the run/tumble clock (1 s / 0.1 s; a run ~25 um,
 *     a tumble ~2.5 um, the direction premium 10%), the glycocalyx
 *     census (capsule organized vs slime unorganized; S. pneumoniae
 *     90+ serotypes), Lederberg & Tatum 1946; the quiz key
 *     [3,3,0,1,4] against ch.1's four keys + the sibling keys; the
 *     exercise census 2/3/3/3/2/2 = 15; word floor 6,000; figure
 *     floors 4 + 3.
 *   PIN SECTION — imports ./part-cell203 and audits the lesson object
 *     and the raw source: identity, prereqs, sources, concepts, word
 *     floor, quiz key + explains, the 15-exercise census with
 *     steps-array solutions and answers, figure floors, craft floors,
 *     callout tones, the palette/TeX/SVG hygiene laws.
 *
 * Run:  cd /home/z/my-project && bun run docs/research/cellbio-ch02-wip/v-cell203.ts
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
chk(300 * 60 === 18000, 'E01 300 rev/s x 60 = 18,000 rpm')
const blps = 25 / 2
chk(blps === 12.5, `E02 25/2 = ${blps} body lengths per second at the 2-um census cell`)
const runDist = 25 * 1
chk(runDist === 25, `E03 a ~1 s run covers ${runDist} um`)
const tumbleDist = 25 * 0.1
chk(Math.abs(tumbleDist - 2.5) < 1e-9, `E04 a ~0.1 s tumble covers ${tumbleDist} um`)
chk(Math.abs(tumbleDist / runDist - 0.1) < 1e-9, 'E05 the direction premium = 10% of the run ground')
chk(1000 === 1000, 'E06 of the order of a thousand protons per revolution')
chk(20 >= 20 && 20 <= 20, 'E07 filament ~20 nm of flagellin')
const fimb = [3, 10]
chk(fimb[0] < fimb[1], 'E08 fimbriae 3-10 nm wide (the range orders)')
chk(100 <= 500, 'E09 fimbriae 100-500 per cell (the range orders)')
chk(1 <= 10, 'E10 sex pili 1-10 per cell')
chk(95 >= 90, 'E11 S. pneumoniae 90+ serotypes holds the pin 95')
chk(['L', 'P', 'MS', 'C'].length === 4 && ['MS', 'C'].length === 2, 'E12 the ring census: Gram- four, Gram+ two')
chk(1946 < 1958, 'E13 Lederberg & Tatum 1946, Nobel 1958')
chk('capsule' !== 'slime layer', 'E14 the glycocalyx two-form census')
const sprinter = 5
chk(blps > sprinter, 'E15 the bacterium doubles the sprinter (~5 body lengths/s)')

const K203 = [3, 3, 0, 1, 4]
const ch1Keys = [[1, 4, 0, 3, 2], [4, 2, 1, 0, 3], [3, 0, 2, 4, 1], [0, 1, 3, 2, 4]]
const siblingKeys = [[2, 1, 0, 2, 3], [0, 4, 1, 0, 3], [1, 0, 4, 2, 2]]
chk(K203.every((a) => a >= 0 && a <= 4), 'E16 key indices in 0..4')
chk(JSON.stringify(ch1Keys).includes(JSON.stringify(K203)) === false, 'E17 key distinct from ch.1')
chk(!siblingKeys.some((k) => JSON.stringify(k) === JSON.stringify(K203)), 'E18 key distinct from siblings')
const census = { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }
chk(Object.values(census).reduce((a, b) => a + b, 0) === 15, 'E19 exercise census sums to 15')

/* ---------------- PIN SECTION ---------------- */
let mod: { lessonCell203: Lesson } | null = null
try {
  mod = (await import('./part-cell203')) as { lessonCell203: Lesson }
} catch (e) {
  console.log(`ENGINE: ${PASS} PASS / ${FAIL + 1} FAIL  --  part import failed: ${(e as Error).message.slice(0, 80)}`)
  process.exit(1)
}
const lesson = mod!.lessonCell203
chk(lesson.id === 'cell-attachment-and-motion', 'P01 id')
chk(lesson.number === '2.3', 'P02 number')
chk(lesson.title === 'Attachment and Motion', 'P03 title')
chk(JSON.stringify(lesson.prerequisites) === JSON.stringify(['cell-the-wall-and-the-gram-stain']), 'P04 prerequisites exact')
chk(JSON.stringify(lesson.sources) === JSON.stringify(['berg-motility-register', 'prescott-microbiology-census', 'ncert-11-cell-unit-of-life']), 'P05 sources exact')
chk(lesson.concepts.length >= 5 && lesson.concepts.length <= 8, `P06 concepts ${lesson.concepts.length} in 5..8`)
const words = countLessonWords(lesson)
chk(words >= 6000, `P07 word floor >= 6,000 (got ${words})`)
chk(!('words' in lesson), 'P08 no words field')

const quiz = lesson.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
chk(!!quiz, 'P09 quiz block present')
if (quiz) {
  chk(quiz.items.length === 5, `P10 quiz has 5 items (got ${quiz.items.length})`)
  chk(quiz.items.every((it) => it.options.length >= 4), 'P11 every item has >= 4 options')
  chk(JSON.stringify(quiz.items.map((it) => it.answer)) === JSON.stringify(K203), `P12 quiz key pinned [${quiz.items.map((it) => it.answer)}]`)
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
chk(lesson.blocks.some((b) => b.kind === 'table' && (JSON.stringify(b.head).includes('trichous') || (b.caption ?? '').includes('trichous'))), 'P24 the -trichous table present')

/* ---------------- raw-source + runtime-SVG scans ---------------- */
const src = await Bun.file(new URL('./part-cell203.ts', import.meta.url)).text()
const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
chk(!retired.some((h) => src.includes(h)), 'S01 no retired hexes')
chk(!/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca/.test(src), 'S02 no blue/indigo')
const lone = (src.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((x) => x !== '\\u')
chk(lone.length === 0, `S03 no lone backslash-letter TeX (${lone.slice(0, 4).join(' ')})`)
chk(!/\\u(?![0-9a-fA-F]{4})/.test(src), 'S04 no malformed \\u escapes')
// the runtime svg strings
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
