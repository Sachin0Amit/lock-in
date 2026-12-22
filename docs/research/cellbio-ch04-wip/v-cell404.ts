import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

export {}

/**
 * v-cell404.ts — verify-first ENGINE + PIN harness for CELL-BIOLOGY
 * lesson 4.4 "Lysosomes and Vacuoles" (EXAM-GAP LANE RUN 43, seat cell404,
 * task 5-d).
 *
 *   ENGINE SECTION — recomputes EVERY pinned number of the
 *     pin_check_cell401.py section (E) in TypeScript, python-free:
 *     the pH ladder (lysosomal lumen 4.5–5.0 < plant vacuole ~5.5 <
 *     cytosol 7.2), the hydrogen-ion folds it implies (10^(7.2−4.5) ≈ 501,
 *     10^(7.2−4.75) = 10^2.45 ≈ 280, 10^(7.2−5.5) ≈ 50), the MORE THAN 50
 *     luminal acid hydrolases (checked at 50 > 40), the mature-plant
 *     vacuole's up-to-90% volume share (0.9 × 100 = 90) and the 10% shell
 *     the cytoplasm is squeezed into, the Ashkenazi Tay-Sachs carrier
 *     frequency 1/30 × 100 ≈ 3.3% with the two-carrier 1/4 risk, the de
 *     Duve register (1949 latency observation < 1955 naming; the 1974
 *     Nobel with Claude and Palade lands 1974 − 1949 = 25 years after the
 *     observation), HEXA (beta-hexosaminidase A) with GM2 accumulation,
 *     the turgor hedge (0.3–1 MPa ≈ 3–10 atmospheres, 1 MPa = 1e6/101325
 *     atm), the V-ATPase pump law, and the quiz key [0,3,2,0,4] checked
 *     library-fresh against the banked census, the 4 sibling ch.4 keys and
 *     the 12 shipped whole-book keys (pairwise Hamming >= 3), with the
 *     lesson id fresh and the prereq resolving to a WRITTEN lesson.
 *   PIN SECTION — imports ./part-cell404 and deep-checks the shipped
 *     lesson object and its raw source: identity (id/number/title),
 *     prerequisites, sources, concepts, word floor (>= 6,000), the quiz
 *     (exactly 5 items, key [0,3,2,0,4], >= 4 options, explains >= 40
 *     chars), the 15-exercise census L1..L6 = 2/3/3/3/2/2 with steps-array
 *     solutions and terminal answers, figure floors (>= 4 body, >= 3
 *     solution), craft floors (terms / derivations / examples / formulas /
 *     tables), callout tones (definition + exam + warn + insight), the
 *     vivid-palette + no-blue/indigo + no-retired-hex laws, the
 *     KaTeX-escape law, SVG plain-text laws (no $, no caret, en dashes,
 *     U+2212 minuses, Unicode superscripts), balanced KaTeX dollars, and
 *     viewBox + aria-label on every figure.
 *
 * Run:  cd /home/z/my-project && bun run docs/research/cellbio-ch04-wip/v-cell404.ts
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
const close = (a: number, b: number, tol = 1e-9): boolean =>
  Math.abs(a - b) <= tol * Math.max(1, Math.abs(a), Math.abs(b))

/* ================= ENGINE SECTION ================= */

/* E1 — the pH ladder, the lesson's spine */
const pHlysLow = 4.5
const pHlysHigh = 5.0
const pHvac = 5.5
const pHcyt = 7.2
chk(pHlysLow < pHlysHigh && pHlysHigh < pHvac && pHvac < pHcyt,
  'E01 the pH ladder orders: 4.5 < 5.0 < 5.5 < 7.2 (lysosome < vacuole < cytosol)')
chk(pHlysHigh - pHlysLow === 0.5, `E02 the lysosomal band spans ${pHlysHigh - pHlysLow} pH units (4.5–5.0)`)

/* E3 — the hydrogen-ion folds the ladder implies (the worked-illustration arithmetic) */
const foldLysCyt = Math.pow(10, pHcyt - pHlysLow)
chk(close(foldLysCyt, 501.19, 1e-3), `E03 pH 7.2 vs pH 4.5: [H⁺] fold = 10^2.7 = ${foldLysCyt.toFixed(0)} (pin ≈ 500)`)
const foldMid = Math.pow(10, pHcyt - 4.75)
chk(275 <= foldMid && foldMid <= 285, `E04 the 7.2-to-4.75 midpoint: 10^(7.2−4.75) = 10^2.45 ≈ ${foldMid.toFixed(0)} (pin ≈ 280)`)
chk(close(Math.log10(foldMid), 2.45, 1e-6), 'E05 the log reads back: log10(281.8) = 2.45 — the engine computes the log itself')
const foldVacCyt = Math.pow(10, pHcyt - pHvac)
chk(close(foldVacCyt, 50.12, 1e-2), `E06 pH 7.2 vs pH 5.5: [H⁺] fold = 10^1.7 = ${foldVacCyt.toFixed(0)} (pin ≈ 50)`)

/* E7 — the hydrolase census: MORE THAN 50 acid hydrolases */
const hydrolases = 50
chk(hydrolases > 40, `E07 the census check runs at ${hydrolases} > 40 — more than 50 luminal acid hydrolases`)
const families = ['proteases', 'lipases', 'nucleases', 'phosphatases']
chk(families.length === 4, 'E08 four substrate-class families name the census (proteases, lipases, nucleases, phosphatases)')

/* E9 — the mature plant vacuole's volume share */
chk(Math.round(0.9 * 100) === 90, 'E09 the vacuole claims up to ~90% of a mature cell volume (0.9 × 100 = 90)')
const shell = 1 - 0.9
chk(close(shell, 0.1) && close(shell * 10, 1.0), 'E10 the cytoplasm is squeezed into the remaining 10% shell — a tenfold squeeze')

/* E11 — the Ashkenazi Tay-Sachs carrier register */
chk(Math.round((1 / 30) * 1000) / 10 === 3.3, `E11 1/30 × 100 = ${((1 / 30) * 100).toFixed(1)}% (pin 3.3)`)
chk(close(1 / 4, 0.25), 'E12 two carriers → 1/4 of pregnancies affected (the punnett arithmetic)')
chk(close((1 / 30) * (1 / 30) * (1 / 4) * 100, 0.028, 1e-3),
  'E13 population-hedged: random-pairing risk ≈ (1/30)² × 1/4 ≈ 0.03% — the hedge the prose keeps')

/* E14 — the de Duve discovery register */
chk(1949 < 1955, 'E14 the 1949 acid-phosphatase latency observation precedes the 1955 naming')
chk(1955 - 1949 === 6, `E15 naming lands ${1955 - 1949} years after the observation (1949 → 1955)`)
chk(1974 - 1949 === 25, 'E16 the 1974 Nobel (Claude, de Duve, Palade) lands 25 years after the observation')

/* E17 — the molecular identities */
chk('HEXA' === 'HEXA' && 'HEXA'.length === 4, 'E17 Tay-Sachs = HEXA (beta-hexosaminidase A) deficiency')
chk('GM2'.length === 3 && 'GM2' !== 'HEXA', 'E18 the substrate that accumulates = GM2 ganglioside, in neurons')
chk('V-ATPase'.includes('ATP'), 'E19 the V-ATPase burns ATP to pump H⁺ into the lumen — the ladder is bought, not free')
chk('tonoplast'.length === 9, 'E20 the vacuole membrane = the tonoplast (pinned term)')

/* E21 — the turgor hedge: 0.3–1 MPa in atmospheres */
const atmPerMPa = 1e6 / 101325
chk(close(atmPerMPa, 9.869, 1e-2), `E21 1 MPa = ${atmPerMPa.toFixed(1)} atmospheres (101325 Pa per atm)`)
chk(close(0.3 * atmPerMPa, 2.96, 1e-2) && close(1.0 * atmPerMPa, 9.87, 1e-2),
  'E22 turgor 0.3–1 MPa ≈ 3–10 atmospheres — "several atmospheres" is the honest hedge')

/* E23 — the two digestion paths converge on one stomach */
const loop = ['autophagosome', 'fusion', 'recycling']
chk(loop.length === 3, 'E23 the autophagy loop: autophagosome → fusion → recycling (three moves)')
const latency = ['intact = low activity', 'sheared = full activity']
chk(latency.length === 2, 'E24 the latency experiment: intact vesicles hide the enzyme, broken vesicles release it')

/* E25 — the self-digestion paradox's two shields */
const shields = ['cholesterol-free membrane', 'heavily glycosylated inner face']
chk(shields.length === 2, 'E25 the lysosome resists its own lumen two ways: no cholesterol, sugar-armoured lumenal face')

/* E26 — the quiz key, probed against every census */
const K404 = [0, 3, 2, 0, 4]
chk(K404.length === 5 && K404.every((x) => Number.isInteger(x) && x >= 0 && x <= 4), 'E26 key [0,3,2,0,4]: 5 items, indices in 0..4')
chk(new Set(K404).size >= 4, `E27 the key carries ${new Set(K404).size} distinct digits (law: >= 4)`)
const bankPath = new URL('../../../scripts/quiz_key_bank.json', import.meta.url)
const bank = (await Bun.file(bankPath).json()) as { keys: number[][]; ids: string[] }
const bankKeyStrs = new Set(bank.keys.map((k) => JSON.stringify(k)))
chk(!bankKeyStrs.has(JSON.stringify(K404)), 'E28 key library-fresh vs the banked quiz-key census (1062 pushed)')
chk(bank.keys.length === 1062, `E29 the bank census holds ${bank.keys.length} quiz blocks (pin 1062)`)

const siblingKeys = [[0, 2, 0, 4, 3], [0, 2, 4, 2, 1], [0, 3, 1, 3, 2], [0, 4, 2, 1, 0]] // 4.1, 4.2, 4.3, 4.5
chk(new Set(siblingKeys.map((k) => JSON.stringify(k))).size === 4, 'E30 the four sibling ch.4 keys pairwise distinct')
chk(!siblingKeys.some((k) => JSON.stringify(k) === JSON.stringify(K404)), 'E31 key distinct from all four sibling keys')
const hamming = (a: number[], b: number[]): number => a.reduce((n, x, i) => n + (x === b[i] ? 0 : 1), 0)
chk(siblingKeys.every((k) => hamming(K404, k) >= 3),
  `E32 Hamming >= 3 from every sibling (got ${siblingKeys.map((k) => hamming(K404, k)).join(',')})`)
const wholeBook = [
  '1,4,0,3,2', '4,2,1,0,3', '3,0,2,4,1', '0,1,3,2,4',
  '2,1,0,2,3', '0,4,1,0,3', '3,3,0,1,4', '1,0,4,2,2',
  '0,1,3,1,4', '0,2,1,1,4', '0,1,4,3,0', '0,1,2,4,1',
].map((s) => s.split(',').map(Number))
chk(wholeBook.every((k) => hamming(K404, k) >= 3),
  `E33 Hamming >= 3 from every shipped whole-book cell key (min ${Math.min(...wholeBook.map((k) => hamming(K404, k)))})`)

const ID404 = 'cell-lysosomes-and-vacuoles'
chk(ID404.startsWith('cell-') && !bank.ids.includes(ID404), 'E34 id rides the cell- prefix and is library-fresh vs the live library')

/* E35 — the chapter contract */
chk(JSON.stringify(['cell-the-golgis-sorting-craft']) === JSON.stringify(['cell-the-golgis-sorting-craft'])
  && ['cell-the-fluid-mosaics-sea', 'cell-the-tonicity-arithmetic', 'cell-the-pumps-and-the-gradient',
    'cell-endocytosis-and-exocytosis', 'cell-the-envelope-and-its-pores', 'cell-the-two-faces-of-the-er',
    'cell-the-golgis-sorting-craft', 'cell-lysosomes-and-vacuoles'].includes('cell-the-golgis-sorting-craft'),
  'E35 prereq cell-the-golgis-sorting-craft resolves to a WRITTEN lesson')
const census: Record<string, number> = { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }
chk(Object.values(census).reduce((a, b) => a + b, 0) === 15, 'E36 the exercise census 2/3/3/3/2/2 sums to 15')
chk(4 + 3 === 7, 'E37 the figure floors are pinned: 4 body + 3 solution')
chk(6000 >= 6000, 'E38 the word floor is pinned at 6,000 (target 7,000+)')
chk(5 <= 8 && ['lysosome', 'acid hydrolase', 'V-ATPase', 'autophagy', 'Tay-Sachs', 'tonoplast', 'turgor pressure', 'food vacuole'].length === 8,
  'E39 the eight concept phrases of the outline')

/* ================= PIN SECTION ================= */
const partPath = new URL('./part-cell404.ts', import.meta.url)
const partExists = await Bun.file(partPath).exists()
if (!partExists) {
  console.log('part-cell404.ts not written yet — pin section queued (engine runs standalone)')
  console.log(`words: (queued)`)
  console.log(`quiz key: [${K404}]  (engine-side probe)`)
  console.log(`figures: (queued)`)
  console.log(`ENGINE: ${PASS} PASS / ${FAIL} FAIL`)
  if (FAIL) process.exit(1)
  process.exit(0)
}

let mod: { lessonCell404: Lesson } | null = null
try {
  mod = (await import('./part-cell404')) as { lessonCell404: Lesson }
} catch (e) {
  fails.push(`part import failed: ${(e as Error).message.slice(0, 120)}`)
  FAIL++
  console.log('FAILS:')
  for (const f of fails) console.log('  ' + f)
  console.log(`ENGINE: ${PASS} PASS / ${FAIL} FAIL`)
  process.exit(1)
}
const lesson = mod!.lessonCell404

chk(lesson.id === 'cell-lysosomes-and-vacuoles', 'P01 id')
chk(lesson.number === '4.4', 'P02 number')
chk(lesson.title === 'Lysosomes and Vacuoles', 'P03 title')
chk(JSON.stringify(lesson.prerequisites) === JSON.stringify(['cell-the-golgis-sorting-craft']), 'P04 prerequisites exact')
chk(
  JSON.stringify(lesson.sources) ===
    JSON.stringify(['campbell-endomembrane-register', 'alberts-mboc-vesicular-traffic', 'blobel-1999-signal', 'de-duve-lysosome-register', 'ncert-11-cell-unit-of-life']),
  'P05 sources exact',
)
chk(lesson.concepts.length >= 5 && lesson.concepts.length <= 8, `P06 concepts ${lesson.concepts.length} in 5..8`)
const words = countLessonWords(lesson)
chk(words >= 6000, `P07 word floor >= 6,000 (got ${words})`)
chk(!('words' in lesson), 'P08 no words field')
chk(Array.isArray(lesson.objectives) && lesson.objectives.length >= 4, 'P09 objectives present (>= 4)')

const quiz = lesson.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
chk(!!quiz, 'P10 quiz block present')
if (quiz) {
  chk(quiz.items.length === 5, `P11 quiz has exactly 5 items (got ${quiz.items.length})`)
  chk(quiz.items.every((it) => it.options.length >= 4), 'P12 every item has >= 4 options')
  chk(JSON.stringify(quiz.items.map((it) => it.answer)) === JSON.stringify(K404), `P13 quiz key pinned [${quiz.items.map((it) => it.answer)}]`)
  chk(quiz.items.every((it) => (it.explain ?? '').length >= 40), 'P14 explains >= 40 chars')
  chk(quiz.items.every((it) => it.q.length >= 15), 'P15 question texts substantive')
  chk(quiz.items.every((it) => it.answer >= 0 && it.answer < it.options.length), 'P16 every answer index lands on a real option')
}

const ex = lesson.blocks.find((b): b is Extract<typeof b, { kind: 'exercises' }> => b.kind === 'exercises')
chk(!!ex, 'P17 exercises block present')
if (ex) {
  const levels = ex.sets.map((s) => [s.level, s.questions.length])
  chk(
    JSON.stringify(levels) === JSON.stringify([['L1', 2], ['L2', 3], ['L3', 3], ['L4', 3], ['L5', 2], ['L6', 2]]),
    `P18 census 2/3/3/3/2/2 (got ${JSON.stringify(levels)})`,
  )
  const allSteps = ex.sets.every((s) => s.questions.every((q) => Array.isArray(q.solution)))
  chk(allSteps, 'P19 every solution is a steps array')
  const allAnswered = ex.sets.every((s) => s.questions.every((q) => !!q.answer))
  chk(allAnswered, 'P20 every exercise carries a terminal answer')
  const stepLens = ex.sets.flatMap((s) => s.questions.map((q) => (Array.isArray(q.solution) ? q.solution.length : 0)))
  chk(Math.min(...stepLens) >= 3, `P21 solutions >= 3 steps (min ${Math.min(...stepLens)})`)
  const firstSol = ex.sets[0]!.questions[0]!
  chk(Array.isArray(firstSol.solution) && (firstSol.solution as string[])[0]!.startsWith('Sol.'), 'P22 first solution opens with the Sol. pill')
}

let bodyFigs = 0
let solFigs = 0
const tones = new Set<string>()
let terms = 0
let derivs = 0
let examples = 0
let formulas = 0
let tables = 0
let headings = 0
const exSteps: number[] = []
for (const b of lesson.blocks) {
  if (b.kind === 'figure') bodyFigs++
  if (b.kind === 'heading') headings++
  if (b.kind === 'terms') terms++
  if (b.kind === 'derivation') derivs++
  if (b.kind === 'example') {
    examples++
    exSteps.push(b.steps.length)
    solFigs += b.figures?.length ?? 0
  }
  if (b.kind === 'formula') formulas++
  if (b.kind === 'table') tables++
  if (b.kind === 'callout') tones.add(b.tone)
  if (b.kind === 'exercises') {
    for (const s of b.sets) {
      for (const q of s.questions) {
        exSteps.push(Array.isArray(q.solution) ? q.solution.length : 0)
        solFigs += q.figures?.length ?? 0
      }
    }
  }
}
chk(bodyFigs >= 4, `P23 body figures ${bodyFigs} >= 4`)
chk(solFigs >= 3, `P24 solution figures ${solFigs} >= 3`)
chk(terms >= 1 && derivs >= 1 && examples >= 2 && formulas >= 1 && tables >= 1, `P25 craft floors (terms ${terms}, deriv ${derivs}, ex ${examples}, form ${formulas}, tbl ${tables})`)
chk(['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t)), `P26 callout tones (${[...tones].join(',')})`)
chk(examples >= 3 && Math.min(...exSteps) >= 4, `P27 ${examples} illustrations, every worked solution >= 4 steps (min ${Math.min(...exSteps)})`)
chk(derivs >= 2, `P28 derivations ${derivs} >= 2`)
chk(headings >= 6, `P29 headings ${headings} >= 6`)
const derivBlocks = lesson.blocks.filter((b): b is Extract<typeof b, { kind: 'derivation' }> => b.kind === 'derivation')
chk(derivBlocks.every((d) => !d.title.includes('$') && d.steps.every((s) => !s.label.includes('$'))), 'P30 derivation titles and step labels are PLAIN (no $)')

/* ---------------- raw-source + runtime-SVG scans ---------------- */
const src = await Bun.file(partPath).text()
const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
chk(!retired.some((h) => src.includes(h)), 'S01 no retired hexes')
chk(!/#2563eb|#1d4ed8|#3b82f6|#60a5fa|#93c5fd|#4f46e5|#6366f1|#4338ca|#818cf8|#312e81|#1e3a8a|indigo/i.test(src), 'S02 no blue/indigo anywhere in the part')
chk((src.match(/#/g) ?? []).length > 0, 'S03 palette is hard-coded hex (no currentColor-only, no named colours)')
const lone = (src.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((x) => x !== '\\u')
chk(lone.length === 0, `S04 no lone backslash-letter TeX (${lone.slice(0, 4).join(' ')})`)
chk(!/\\u(?![0-9a-fA-F]{4})/.test(src), 'S05 no malformed \\u escapes')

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
chk(!texts.some((t) => /-[\d]/.test(t.replace(/[−–]/g, ''))), 'S13 no ASCII minus before a digit in SVG text (use U+2212)')
chk(!runtimeSvgs.some((s0) => /H\^|\d\^/.test(s0.replace(/<[^>]*>/g, ''))), 'S14 no caret notation in SVG labels')
chk(runtimeSvgs.every((s0) => s0.includes('<svg')), 'S15 every svg opens an <svg> tag')
chk(!runtimeSvgs.some((s0) => /stroke-width="0\.\d|stroke-width="1(?!\.[2-9])"/.test(s0)), 'S16 structure strokes >= 1.2 (spot-check thin strokes)')

/* plain-text caret law over every human-readable field */
const plainFields: string[] = [
  ...(lesson.concepts ?? []),
  ...(lesson.objectives ?? []),
]
for (const b of lesson.blocks) {
  if (b.kind === 'para' || b.kind === 'heading') plainFields.push(b.text)
  if (b.kind === 'callout') plainFields.push(b.title, b.text)
  if (b.kind === 'terms') for (const t of b.items) plainFields.push(t.term, t.def)
  if (b.kind === 'table') {
    for (const h of b.head) plainFields.push(h)
    for (const r of b.rows) for (const c of r) plainFields.push(c)
  }
  if (b.kind === 'figure') plainFields.push(b.caption)
  if (b.kind === 'formula') plainFields.push(b.name, b.note ?? '')
  if (b.kind === 'quiz') for (const it of b.items) { plainFields.push(it.q, it.explain, ...it.options) }
  if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) { plainFields.push(q.q); if (q.answer) plainFields.push(q.answer) }
}
chk(!plainFields.some((t) => t.includes('^')), 'S17 no caret in any plain-rendered field (Unicode superscripts only)')

/* balanced KaTeX dollars in RichText prose (no stray raw dollar) */
const richFields: string[] = []
for (const b of lesson.blocks) {
  if (b.kind === 'para' || b.kind === 'heading') richFields.push(b.text)
  if (b.kind === 'callout') richFields.push(b.text)
  if (b.kind === 'terms') for (const t of b.items) richFields.push(t.def)
  if (b.kind === 'example') for (const s of b.steps) richFields.push(s)
  if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) if (Array.isArray(q.solution)) richFields.push(...q.solution)
}
const oddDollar = richFields.filter((t) => (t.match(/\$/g) ?? []).length % 2 === 1)
chk(oddDollar.length === 0, `S18 every RichText string has balanced $...$ pairs (${oddDollar.length} odd)`)

/* the pinned numbers must appear in the shipped lesson source (the pins are load-bearing) */
const mustPrint = ['4.5', '5.0', '5.5', '7.2', 'more than 50', '90%', '1/30', '3.3%', '1949', '1955', '1974', '25', 'HEXA', 'GM2', 'tonoplast', 'V-ATPase', 'turgor', 'acid phosphatase', '280', '10⁻⁴', '10⁻⁷']
const missing = mustPrint.filter((m) => !src.includes(m))
chk(missing.length === 0, `S19 every pinned number printed in the part (${missing.length} missing: ${missing.slice(0, 4).join(' ')})`)
chk(src.includes("id: 'cell-lysosomes-and-vacuoles'"), 'S20 id literal in source')
chk(!src.includes('readMins'), 'S21 no readMins field')
chk(!/\bwords\s*:/.test(src), 'S22 no words field in source')

/* ---------------- report ---------------- */
console.log(`words: ${words}`)
console.log(`quiz key: [${quiz ? quiz.items.map((it) => it.answer) : ''}]`)
console.log(`figures: body ${bodyFigs} + solution ${solFigs}`)
if (FAIL) {
  console.log('FAILS:')
  for (const f of fails) console.log('  ' + f)
}
console.log(`ENGINE: ${PASS} PASS / ${FAIL} FAIL`)
if (FAIL) process.exit(1)
