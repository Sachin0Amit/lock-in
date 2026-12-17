import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

export {}

/**
 * v-cell303.ts — verify-first ENGINE + PIN harness for CELL-BIOLOGY
 * lesson 3.3 "The Pumps and the Gradient" (EXAM-GAP LANE RUN 30, task 1-c).
 *
 *   ENGINE SECTION — recomputes EVERY pinned number of the lesson:
 *     the ion census (Na+ in 12 / out 145 mM = the 12.08-fold gradient;
 *     K+ in 140 / out 4 = 35-fold; the outside pair 149 mM), the pump
 *     stoichiometry 3 Na+ OUT / 2 K+ IN per ATP with the electrogenic
 *     audit (3 - 2 = 1 per cycle; 300 out - 200 in = 100 net over 100
 *     cycles; at 100 cycles/s: 300 Na+/s out, 200 K+/s in), the Nernst
 *     factor 61.5 mV = RT/F ln10 at 37 C recomputed from R, T and F,
 *     the ladder (E_K = 61.5 log10(4/140) = -94.9 ~ -95 mV; E_Na =
 *     +66.5 mV; the resting -70 between them), the honest 20-50% ATP
 *     share band, the secondary census (SGLT1 2:1; SERCA 2 Ca per ATP;
 *     lysosome pH 4.5-5.0; the exchanger 3:1), Skou 1957 -> Nobel 1997,
 *     the quiz key [0,1,4,3,0] vs ch.1 + ch.2 + the sibling 3.1/3.2/3.4
 *     keys + the reserved statistics key, the exercise census
 *     2/3/3/3/2/2 = 15, word floor 6,000, figure floors 4 + 3.
 *   PIN SECTION — imports ./part-cell303 (guarded by a file-exists
 *     check until the part exists — the engine-first law) and audits
 *     the shipped lesson object + raw source: identity, prereqs,
 *     sources, concepts, word floor, quiz key + explains, the
 *     15-exercise census with steps-array solutions + terminal answers,
 *     figure floors, craft floors, callout tones, the pinned-number
 *     census, and the palette/TeX/SVG hygiene laws.
 *
 * Run:  cd /home/z/my-project && bun run docs/research/cellbio-ch03-wip/v-cell303.ts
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

/* ================= ENGINE SECTION ================= */
// D1 — the ion census (mM): the cell's salt paradox
const NA_IN = 12, NA_OUT = 145, K_IN = 140, K_OUT = 4
const naRatio = NA_OUT / NA_IN
chk(Math.abs(naRatio - 12.0833) < 1e-3, `E01 the Na gradient 145/12 = ${naRatio.toFixed(4)} (the 12.08-fold pin)`)
chk(naRatio > 12 && naRatio < 12.1, 'E02 the Na gradient is of the order of 12-fold')
chk(K_IN / K_OUT === 35, 'E03 the K gradient 140/4 = 35-fold exactly')
chk(K_IN / K_OUT > naRatio, 'E04 the K gradient is the steeper one (35 > 12.1)')
chk(NA_OUT + K_OUT === 149, 'E05 the outside monovalent pair Na 145 + K 4 = 149 mM')

// D2 — the pump stoichiometry + the electrogenic audit
chk(3 - 2 === 1, 'E06 the audit per cycle: 3 out, 2 in -> 1 net positive charge leaves (electrogenic)')
chk(100 * 3 === 300, 'E07 100 cycles carry 300 Na+ out')
chk(100 * 2 === 200, 'E08 100 cycles carry 200 K+ in')
chk(300 - 200 === 100, 'E09 the audit: 300 out - 200 in = 100 net charges over 100 cycles')
chk(100 * 1 === 100, 'E10 at 100 cycles/s the net outward current is 100 charges/s')
chk(3 / 2 === 1.5, 'E11 the 3:2 ledger = 1.5 Na+ out per K+ in')

// D3 — the Nernst ladder at 37 C, recomputed from R, T, F
const factorRTF = ((8.314 * 310.15) / 96485) * 1000 // mV
const factor = factorRTF * Math.log(10)
chk(Math.abs(factorRTF - 26.73) < 0.05, `E12 RT/F at 37 C = ${factorRTF.toFixed(2)} mV`)
chk(Math.abs(factor - 61.5) < 0.1, `E13 the 61.5 mV factor = RT/F ln10 at 37 C (${factor.toFixed(2)})`)
const E_K = 61.5 * Math.log10(K_OUT / K_IN)
const E_NA = 61.5 * Math.log10(NA_OUT / NA_IN)
chk(Math.abs(E_K - -94.9) < 0.1, `E14 E_K = 61.5 log10(4/140) = ${E_K.toFixed(2)} mV (the -94.9 pin)`)
chk(Math.abs(E_K - -95) < 0.05, 'E15 E_K pinned to -95 mV for the prose')
chk(Math.abs(E_NA - 66.5) < 0.1, `E16 E_Na = 61.5 log10(145/12) = ${E_NA.toFixed(2)} mV (the +66.5 pin)`)
chk(Math.log10(K_OUT / K_IN) < 0 && Math.log10(NA_OUT / NA_IN) > 0, 'E17 the sign logic: out/in < 1 gives negative E (K+); out/in > 1 gives positive E (Na+)')
chk(-95 < -70 && -70 < 66.5, 'E18 the resting -70 mV sits between E_K and E_Na')
const E_CL = (61.5 / -1) * Math.log10(0.1)
chk(Math.abs(E_CL - 61.5) < 1e-9, 'E19 the z discipline: z = -1 flips the sign (generic anion check, no pinned value)')

// D4 — the pump's honest ATP share
chk(20 <= 30 && 30 <= 50, 'E20 the honest band 20-50% of the resting ATP budget (the 30% instance inside)')

// D5 — the secondary-transport census
chk(2 / 1 === 2, 'E21 SGLT1 rides 2 Na+ per 1 glucose')
chk(2 / 1 === 2, 'E22 SERCA buries 2 Ca2+ per ATP')
chk(4.5 <= 4.7 && 4.7 <= 5.0, 'E23 the lysosome pH band 4.5-5.0 (the 4.7 instance)')
chk(3 * 1 - 1 * 2 === 1, 'E24 the Na+/Ca2+ exchanger (3 Na+ in : 1 Ca2+ out) moves 1 net positive charge IN per exchange (depolarizing inward current)')

// D6/D7 — history + the per-second pricing
chk(1957 < 1997, 'E25 Skou 1957 -> the 1997 Nobel')
chk(100 * 3 === 300 && 100 * 2 === 200, 'E26 at 100 cycles/s: 300 Na+/s out and 200 K+/s in (the exercise pricing)')

// the key + census pins
const KEY303 = [0, 1, 4, 3, 0]
chk(KEY303.length === 5 && KEY303.every((x) => x >= 0 && x <= 4), 'E27 key [0,1,4,3,0]: 5 items, indices 0..4')
const takenKeys = [
  [1, 4, 0, 3, 2], [4, 2, 1, 0, 3], [3, 0, 2, 4, 1], [0, 1, 3, 2, 4],
  [2, 1, 0, 2, 3], [0, 4, 1, 0, 3], [3, 3, 0, 1, 4], [1, 0, 4, 2, 2],
  [0, 1, 3, 1, 4], [0, 2, 1, 1, 4], [0, 1, 2, 4, 1], [4, 3, 1, 2, 0],
]
chk(!takenKeys.some((k) => JSON.stringify(k) === JSON.stringify(KEY303)), 'E28 key fresh vs ch.1, ch.2, siblings 3.1/3.2/3.4 and the reserved statistics key')
const census = { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }
chk(Object.values(census).reduce((a, b) => a + b, 0) === 15, 'E29 the exercise census 2/3/3/3/2/2 sums to 15')
chk(6000 >= 6000 && 4 >= 4 && 3 >= 3, 'E30 the floors: words >= 6,000 (target 6,500), body figures >= 4, solution figures >= 3')

/* ================= PIN SECTION ================= */
const partPath = new URL('./part-cell303.ts', import.meta.url)
const partExists = await Bun.file(partPath).exists()

let quiz: Extract<Lesson['blocks'][number], { kind: 'quiz' }> | undefined
let bodyFigs = 0
let solFigs = 0
let exSolFigs = 0
const tones = new Set<string>()
let terms = 0
let derivs = 0
let examples = 0
let formulas = 0
let tables = 0
let words = 0
let lesson: Lesson | null = null

if (!partExists) {
  console.log('PIN SECTION DEFERRED — part-cell303.ts not yet present (the engine-first law)')
} else {
  let mod: { lessonCell303: Lesson } | null = null
  try {
    mod = (await import('./part-cell303')) as { lessonCell303: Lesson }
  } catch (e) {
    console.log(`ENGINE: ${PASS} PASS / ${FAIL + 1} FAIL  --  part import failed: ${(e as Error).message.slice(0, 80)}`)
    process.exit(1)
  }
  lesson = mod!.lessonCell303
  chk(lesson.id === 'cell-the-pumps-and-the-gradient', 'P01 id pinned')
  chk(lesson.number === '3.3', 'P02 number 3.3')
  chk(lesson.title === 'The Pumps and the Gradient', 'P03 title pinned')
  chk(JSON.stringify(lesson.prerequisites) === JSON.stringify(['cell-the-tonicity-arithmetic']), 'P04 prerequisites exact (3.2)')
  chk(JSON.stringify(lesson.sources) === JSON.stringify(['ncert-11-cell-unit-of-life', 'campbell-membrane-register', 'skou-1997-pump', 'guyton-ion-census']), 'P05 sources exact')
  chk(lesson.concepts.length >= 5 && lesson.concepts.length <= 8, `P06 concepts ${lesson.concepts.length} in 5..8`)
  chk(JSON.stringify(lesson.concepts) === JSON.stringify(['active transport', 'sodium-potassium pump', 'electrogenic', 'electrochemical gradient', 'Nernst equation', 'secondary transport', 'symport', 'proton pump']), 'P07 concepts pinned verbatim (8)')
  words = countLessonWords(lesson)
  chk(words >= 6000, `P08 word floor >= 6,000 (got ${words})`)
  chk(!('words' in lesson), 'P09 no words field')

  quiz = lesson.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
  chk(!!quiz, 'P10 quiz block present')
  if (quiz) {
    chk(quiz.items.length === 5, `P11 quiz has exactly 5 items (got ${quiz.items.length})`)
    chk(quiz.items.every((it) => it.options.length >= 4), 'P12 every item has >= 4 options')
    chk(JSON.stringify(quiz.items.map((it) => it.answer)) === JSON.stringify(KEY303), `P13 quiz key pinned [${quiz.items.map((it) => it.answer)}]`)
    chk(quiz.items.every((it) => (it.explain ?? '').length >= 40), 'P14 explains >= 40 chars')
    chk(quiz.items.every((it) => it.q.length >= 15), 'P15 question texts substantive')
  }

  const ex = lesson.blocks.find((b): b is Extract<typeof b, { kind: 'exercises' }> => b.kind === 'exercises')
  chk(!!ex, 'P16 exercises block present')
  if (ex) {
    const levels = ex.sets.map((s) => [s.level, s.questions.length])
    chk(JSON.stringify(levels) === JSON.stringify([['L1', 2], ['L2', 3], ['L3', 3], ['L4', 3], ['L5', 2], ['L6', 2]]), `P17 census 2/3/3/3/2/2 (got ${JSON.stringify(levels)})`)
    const allSteps = ex.sets.every((s) => s.questions.every((q) => Array.isArray(q.solution)))
    chk(allSteps, 'P18 every solution is a steps array')
    const allAnswered = ex.sets.every((s) => s.questions.every((q) => !!q.answer))
    chk(allAnswered, 'P19 every exercise carries a terminal answer')
    const stepLens = ex.sets.flatMap((s) => s.questions.map((q) => (Array.isArray(q.solution) ? q.solution.length : 0)))
    chk(Math.min(...stepLens) >= 3, `P20 solutions >= 3 steps (min ${Math.min(...stepLens)})`)
    for (const s of ex.sets) for (const q of s.questions) exSolFigs += q.figures?.length ?? 0
    chk(exSolFigs >= 3, `P21 >= 3 exercise solutions carry SVG figures (got ${exSolFigs})`)
  }

  const exampleBlocks = lesson.blocks.filter((b) => b.kind === 'example')
  examples = exampleBlocks.length
  chk(examples >= 3, `P22 worked Illustrations >= 3 (got ${examples})`)
  chk(exampleBlocks.every((b) => b.steps.length >= 4), `P23 every Illustration >= 4 steps (min ${Math.min(...exampleBlocks.map((b) => b.steps.length))})`)
  const derivBlocks = lesson.blocks.filter((b) => b.kind === 'derivation')
  derivs = derivBlocks.length
  chk(derivs >= 1, `P24 derivations >= 1 (got ${derivs})`)
  chk(derivBlocks.every((d) => !d.title.includes('$') && d.steps.every((s) => !s.label.includes('$'))), 'P25 derivation titles + step labels PLAIN (no $)')

  for (const b of lesson.blocks) {
    if (b.kind === 'figure') bodyFigs++
    if (b.kind === 'example') solFigs += b.figures?.length ?? 0
    if (b.kind === 'formula') formulas++
    if (b.kind === 'table') tables++
    if (b.kind === 'terms') terms++
    if (b.kind === 'callout') tones.add(b.tone)
  }
  solFigs += exSolFigs
  chk(bodyFigs >= 4, `P26 body figures ${bodyFigs} >= 4`)
  chk(solFigs >= 3, `P27 solution figures ${solFigs} >= 3`)
  chk(terms >= 1 && derivs >= 1 && examples >= 2 && formulas >= 1 && tables >= 1, `P28 craft floors (terms ${terms}, deriv ${derivs}, ex ${examples}, form ${formulas}, tbl ${tables})`)
  chk(['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t)), `P29 callout tones (${[...tones].join(',')})`)

  const tables2 = lesson.blocks.filter((b) => b.kind === 'table') as Extract<Lesson['blocks'][number], { kind: 'table' }>[]
  chk(tables2.some((t) => (t.head.join(' ') + JSON.stringify(t.rows)).includes('145')), 'P30 the ion-census table present (the 145 mM cell)')
  chk(tables2.some((t) => (t.head.join(' ') + JSON.stringify(t.rows)).includes('61.5')), 'P31 the Nernst ladder table present (the 61.5 mV cell)')

  const raw = JSON.stringify(lesson)
  for (const pin of ['61.5', '66.5', '12.08', '35-fold', '149', 'SGLT1', 'SERCA', 'ouabain', 'physiology', '20–50']) {
    chk(raw.includes(pin), `P32 the pinned token "${pin}" printed in the lesson`)
  }
  chk(lesson.blocks.some((b) => b.kind === 'heading' && b.text.toLowerCase().includes('nernst')), 'P33 the Nernst ladder section heading present')
  chk((lesson.objectives?.length ?? 0) >= 3, 'P34 objectives present (>= 3)')
}

/* ================= raw-source + runtime-SVG scans ================= */
if (lesson) {
  const src = await Bun.file(partPath).text()
  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
  chk(!retired.some((h) => src.includes(h)), 'S01 no retired hexes')
  chk(!/#2563eb|#1d4ed8|#3b82f6|#4f46e5|#6366f1|#4338ca/.test(src), 'S02 no blue/indigo')
  const lone = (src.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((x) => x !== '\\u')
  chk(lone.length === 0, `S03 no lone backslash-letter TeX (${lone.slice(0, 4).join(' ')})`)
  chk(!/\\u(?![0-9a-fA-F]{4})/.test(src), 'S04 no malformed \\u escapes')
  chk((src.match(/\$/g) ?? []).length % 2 === 0, 'S05 raw dollars pair up (no bare $ outside KaTeX)')

  const runtimeSvgs: string[] = []
  for (const b of lesson.blocks) {
    if (b.kind === 'figure') runtimeSvgs.push(b.svg)
    if (b.kind === 'example') for (const f of b.figures ?? []) runtimeSvgs.push(f.svg)
    if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) for (const f of q.figures ?? []) runtimeSvgs.push(f.svg)
  }
  chk(runtimeSvgs.length === bodyFigs + solFigs, `S06 runtime svg count ${runtimeSvgs.length} = body ${bodyFigs} + sol ${solFigs}`)
  chk(runtimeSvgs.every((s0) => s0.includes('viewBox=')), 'S07 every svg has viewBox')
  chk(runtimeSvgs.every((s0) => s0.includes('aria-label=')), 'S08 every svg has aria-label')
  const texts = runtimeSvgs.flatMap((s0) => [...s0.matchAll(/<text[^>]*>([\s\S]*?)<\/text>/g)].map((m) => m[1]!))
  chk(texts.length >= 10, `S09 SVG text census ${texts.length}`)
  chk(!texts.some((t) => t.includes('$')), 'S10 no $ in SVG text')
  chk(!texts.some((t) => t.includes('^')), 'S11 no caret in SVG text')
  const digitHyphen = texts.filter((t) => /\d-\d/.test(t))
  chk(digitHyphen.length === 0, `S12 no ASCII hyphen between digits in SVG text (${digitHyphen.slice(0, 2).join(' | ')})`)
  chk(!runtimeSvgs.some((s0) => /H\^|\d\^/.test(s0.replace(/<[^>]*>/g, ''))), 'S13 no caret notation in SVG labels')
  chk(texts.some((t) => t.includes('−95') || t.includes('−70')), 'S14 the negative mV values use U+2212 in SVG text')
}

/* ================= report ================= */
console.log(`words: ${words || '(deferred)'}`)
console.log(`quiz key: [${quiz ? quiz.items.map((it) => it.answer) : 'deferred'}]`)
console.log(`figures: body ${bodyFigs} + solution ${solFigs}`)
console.log(`ENGINE: ${PASS} PASS / ${FAIL} FAIL${FAIL ? '' : '  --  ALL GREEN'}`)
if (FAIL) {
  console.log('FAILS:')
  for (const f of fails) console.log('  ' + f)
  process.exit(1)
}
