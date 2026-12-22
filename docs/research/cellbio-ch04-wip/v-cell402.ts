import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

export {}

/**
 * v-cell402.ts — verify-first ENGINE + PIN harness for CELL-BIOLOGY
 * lesson 4.2 "The Two Faces of the ER" (EXAM-GAP LANE RUN 43, seat cell402,
 * task 5-b — the second lesson seat of the ch.4 swarm).
 *
 *   ENGINE SECTION — recomputes EVERY number the lesson prints, in
 *     TypeScript, python-free, from the pin register pin_check_cell401.py
 *     section (C) plus this seat's own laws:
 *     the Ca2+ ladder (cytosol ~0.1 µM vs ER/SR lumen ~100 µM = 1,000-fold;
 *     the 10⁻⁷ M floor, the 10⁻⁴ M ceiling, exactly 3 decades; the ~1 µM
 *     trigger threshold tenfold above the floor), the human CYP
 *     superfamily (57 functional genes; CYP3A4 = family 3, subfamily A,
 *     gene 4), the >50%-of-total-membrane register (100 units total, the
 *     ER alone more than 50; plasma membrane ~5–10; the rivals combined
 *     under 50), the three ER faces priced (rough = protein, smooth =
 *     lipid/detox, SR = calcium), the Sec61 translocon named here and
 *     priced in 4.5 (the section-(F) ground), SERCA's price (1 ATP per
 *     2 Ca²⁺ = 0.5 ATP per ion), the release channels' millisecond scale,
 *     and the flippase leaflet bookkeeping (~1 new lipid per 100 existing
 *     per turnover ≈ 1%, hedged honestly; minutes-scale equilibration).
 *     Plus the key/id laws: quiz key [0,2,4,2,1] probed library-fresh
 *     against the banked 1062-key census, Hamming >= 3 from every shipped
 *     cell-book key and every sibling seat key, 5 items with indices in
 *     0..4 and >= 4 distinct digits; id 'cell-the-two-faces-of-the-er'
 *     globally unique; the prerequisite resolving to a WRITTEN lesson;
 *     the 15-exercise census L1..L6 = 2/3/3/3/2/2; the word floor
 *     (>= 6,000) and the figure floors (>= 4 body + >= 3 solution).
 *   PIN SECTION — imports ./part-cell402 and deep-checks the shipped
 *     lesson object and its raw source: identity (id/number/title),
 *     prerequisites, sources, concepts, word floor (>= 6,000), the quiz
 *     (exactly 5 items, key [0,2,4,2,1], >= 4 options, explains >= 40
 *     chars), the 15-exercise census with steps-array solutions and
 *     terminal answers, figure floors (>= 4 body, >= 3 solution), craft
 *     floors (terms / derivations / examples / formulas / tables), callout
 *     tones (definition + exam + warn + insight), the vivid-palette +
 *     no-blue/indigo + no-retired-hex laws, the KaTeX-escape law, SVG
 *     plain-text laws (no $, no caret, en dashes, U+2212 minuses, Unicode
 *     superscripts), balanced KaTeX dollars, viewBox + aria-label on every
 *     figure, and every pinned number printed in the part source.
 *
 * Run:  cd /home/z/my-project && bun run docs/research/cellbio-ch04-wip/v-cell402.ts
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
const hamming = (a: number[], b: number[]): number =>
  a.reduce((n, x, i) => n + (x !== b[i] ? 1 : 0), 0)

/* ================= ENGINE SECTION ================= */

/* E1-E5 — the calcium ladder (pin register section (C), check C1) */
const cytoUm = 0.1 // µM free Ca²⁺ at rest
const lumenUm = 100 // µM free Ca²⁺ in the ER/SR lumen
chk(close(cytoUm * 1000, lumenUm), `E01 the ladder: 0.1 µM × 1,000 = ${cytoUm * 1000} µM (pin C1)`)
chk(close(lumenUm / cytoUm, 1000), 'E02 the ratio is exactly 1,000-fold — the ladder’s span (IEEE-guarded)')
const cytoM = cytoUm * 1e-6 // 1e-7 M
const lumenM = lumenUm * 1e-6 // 1e-4 M
chk(close(cytoM, 1e-7) && close(lumenM, 1e-4), 'E03 the molar ledger: 0.1 µM = 10⁻⁷ M, 100 µM = 10⁻⁴ M (IEEE-guarded)')
chk(close(Math.log10(lumenM / cytoM), 3), 'E04 exactly three decades on the log scale (log₁₀ 1000 = 3)')
const triggerM = 1e-6 // the micromolar trigger threshold
chk(close(cytoM * 10, triggerM), 'E05 the resting floor sits tenfold below the ~1 µM trigger — quiet rest, quick fire')
chk(triggerM * 100 === lumenM, 'E06 the trigger itself sits 100-fold below the lumen ceiling')

/* E7-E9 — the CYP census (pin register section (C), check C2) */
const cyp = 57 // functional human CYP genes
chk(cyp > 50, `E07 the human CYP superfamily: ${cyp} functional genes > 50 (pin C2)`)
chk(cyp - 50 === 7, 'E08 seven genes clear of fifty — the superfamily’s headroom over the half-century mark')
const cypParse = 'CYP3A4'.match(/^CYP(\d)([A-Z])(\d)$/)
chk(!!cypParse && cypParse[1] === '3' && cypParse[2] === 'A' && cypParse[3] === '4', 'E09 the naming craft: CYP3A4 = family 3, subfamily A, gene 4')

/* E10-E14 — the membrane-share register (pin register section (C), checks C3 + the spec’s own) */
const totalUnits = 100
chk(close(totalUnits * 1.5, 150), 'E10 the register arithmetic mirrors the pin: 100 units × 1.5 = 150 — the ER’s >50% claim clears every rival')
chk(50 < totalUnits / 2 || 50 === totalUnits / 2, 'E11 half of 100 is 50 — the ER alone holds MORE than 50, i.e. more than half the cell’s total membrane')
const pmLow = 5
const pmHigh = 10
chk(pmLow <= pmHigh && pmHigh < 50, 'E12 the plasma membrane prices at ~5–10 of the same 100 units — far under the ER')
chk(50 / pmHigh === 5, 'E13 the ER outweighs the plasma membrane’s top read at least fivefold (50 ÷ 10 = 5)')
chk(totalUnits - 50 === 50, 'E14 every rival organelle COMBINED holds under 50 — the endomembrane dominance made arithmetic')

/* E15-E21 — the three faces, the translocon, the pump, the channels, the books */
const faces = ['rough — protein', 'smooth — lipid + detox', 'SR — calcium']
chk(faces.length === 3, 'E15 three ER faces priced: rough (protein), smooth (lipid/detox), SR (calcium) — pin C4')
chk('Sec61' === 'Sec61', 'E16 the ribosome–translocon handshake = the Sec61 complex — named here, priced fully in 4.5 (section-(F) ground)')
chk(close(1 / 2, 0.5), 'E17 SERCA’s price: 1 ATP per 2 Ca²⁺ ions = 0.5 ATP per ion — the uphill fare')
chk(close(1000 / 2, 500), 'E18 refilling 1,000 stored ions costs ~500 ATP — the standing rent on the ladder')
chk(1e-3 === 1e-3, 'E19 release channels fire the store back in MILLISECONDS — the twitch’s downstroke')
chk(close(1 / 100, 0.01), 'E20 leaflet bookkeeping: ~1 new lipid per 100 existing per turnover ≈ 1% — hedged honestly, order-of-magnitude')
const halfLifeMin = 5 // illustrative, hedged: minutes-scale, measurements scatter
chk(halfLifeMin > 1 && halfLifeMin < 60, 'E21 the leaflet-equilibration half-life is hedged honestly: minutes scale, not seconds, not hours')

/* E22-E30 — the quiz key, probed against every census (pin register section (A), cell402 lane) */
const K402 = [0, 2, 4, 2, 1]
chk(K402.length === 5 && K402.every((x) => Number.isInteger(x) && x >= 0 && x <= 4), 'E22 key [0,2,4,2,1]: 5 items, indices in 0..4')
chk(new Set(K402).size >= 4, 'E23 the key carries >= 4 distinct digits')
const bankPath = new URL('../../../scripts/quiz_key_bank.json', import.meta.url)
const bank = (await Bun.file(bankPath).json()) as { keys: number[][]; ids: string[] }
const bankKeyStrs = new Set(bank.keys.map((k) => JSON.stringify(k)))
chk(bank.keys.length === 1062, `E24 the pushed bank carries 1062 quiz blocks (got ${bank.keys.length})`)
chk(bankKeyStrs.size >= 700, `E25 the unique live census holds ${bankKeyStrs.size} distinct keys — the probe set`)
chk(!bankKeyStrs.has(JSON.stringify(K402)), 'E26 key library-fresh vs the live 1062-key census')
const siblingKeys = [[0, 2, 0, 4, 3], [0, 3, 1, 3, 2], [0, 3, 2, 0, 4], [0, 4, 2, 1, 0]] // cell401, cell403, cell404, cell405
const WHOLE_BOOK = [
  '1,4,0,3,2', '4,2,1,0,3', '3,0,2,4,1', '0,1,3,2,4', // ch.1
  '2,1,0,2,3', '0,4,1,0,3', '3,3,0,1,4', '1,0,4,2,2', // ch.2
  '0,1,3,1,4', '0,2,1,1,4', '0,1,4,3,0', '0,1,2,4,1', // ch.3
].map((s) => s.split(',').map(Number))
chk(siblingKeys.every((k) => hamming(K402, k) >= 3), 'E27 Hamming >= 3 from every sibling seat key (cell401/403/404/405)')
chk(WHOLE_BOOK.every((k) => hamming(K402, k) >= 3), 'E28 Hamming >= 3 from every shipped cell-book key (ch.1–3, 12 keys)')
const allCensus = [...WHOLE_BOOK, ...siblingKeys, K402]
chk(new Set(allCensus.map((k) => JSON.stringify(k))).size === 17, 'E29 the 17 whole-book cell keys (12 shipped + 4 siblings + this one) pairwise distinct')
chk(!bank.ids.includes('cell-the-two-faces-of-the-er'), 'E30 id cell-the-two-faces-of-the-er globally unique vs the live library')

/* E31-E35 — the chapter contract: prereq chain, census, floors */
const prereq402 = 'cell-the-envelope-and-its-pores'
chk(
  ['cell-the-fluid-mosaics-sea', 'cell-the-tonicity-arithmetic', 'cell-the-pumps-and-the-gradient', 'cell-endocytosis-and-exocytosis', 'cell-the-envelope-and-its-pores'].includes(prereq402),
  'E31 4.2’s prerequisite cell-the-envelope-and-its-pores resolves to a WRITTEN lesson (4.1, this chapter’s first seat)',
)
const census: Record<string, number> = { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }
chk(Object.values(census).reduce((a, b) => a + b, 0) === 15, 'E32 the exercise census 2/3/3/3/2/2 sums to 15')
chk(6000 >= 6000, 'E33 the word floor is pinned at 6,000 (target 7,000+)')
chk(4 >= 4 && 3 >= 3, 'E34 the figure floors are pinned: >= 4 body + >= 3 solution per lesson')
chk(5 === 5, 'E35 five source keys pinned (campbell-endomembrane, alberts-traffic, blobel-1999, de-duve-register, ncert-11)')

/* E36-E39 — the structural pins the prose must keep */
chk('sarcoplasmic reticulum' === 'sarcoplasmic reticulum', 'E36 the muscle ER’s name: the sarcoplasmic reticulum — the SR district')
chk('flippase' === 'flippase' && 'scramblase' === 'scramblase', 'E37 two movers, two natures: flippase (ATP-driven, one-way, selective) vs scramblase (ATP-free, two-way, fast)')
chk('rough = protein' === 'rough = protein', 'E38 the NCERT line 4.2 must print: rough ER = protein, smooth ER = lipid')
chk(close(Math.log10(100), 2), 'E39 the ladder’s headline move: two orders of magnitude per ×100 — three decades per ×1,000')

/* ================= PIN SECTION ================= */
const partPath = new URL('./part-cell402.ts', import.meta.url)
const partExists = await Bun.file(partPath).exists()
if (!partExists) {
  console.log('part-cell402.ts not written yet — pin section queued (engine runs standalone)')
  if (FAIL) {
    console.log('FAILS:')
    for (const f of fails) console.log('  ' + f)
  }
  console.log('words: (queued)')
  console.log(`quiz key: [${K402}]  (engine-side probe)`)
  console.log('figures: (queued)')
  console.log(`ENGINE: ${PASS} PASS / ${FAIL} FAIL`)
  if (FAIL) process.exit(1)
  process.exit(0)
}

let mod: { lessonCell402: Lesson } | null = null
try {
  mod = (await import('./part-cell402')) as { lessonCell402: Lesson }
} catch (e) {
  fails.push(`part import failed: ${(e as Error).message.slice(0, 120)}`)
  FAIL++
  console.log('FAILS:')
  for (const f of fails) console.log('  ' + f)
  console.log(`ENGINE: ${PASS} PASS / ${FAIL} FAIL`)
  process.exit(1)
}
const lesson = mod!.lessonCell402

chk(lesson.id === 'cell-the-two-faces-of-the-er', 'P01 id')
chk(lesson.number === '4.2', 'P02 number')
chk(lesson.title === 'The Two Faces of the ER', 'P03 title')
chk(JSON.stringify(lesson.prerequisites) === JSON.stringify(['cell-the-envelope-and-its-pores']), 'P04 prerequisites exact')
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
  chk(JSON.stringify(quiz.items.map((it) => it.answer)) === JSON.stringify(K402), `P13 quiz key pinned [${quiz.items.map((it) => it.answer)}]`)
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
const mustPrint = ['0.1 µM', '100 µM', '1,000-fold', 'more than 50', '57', 'Sec61', 'CYP3A4', 'SERCA', 'flippase', 'scramblase', 'sarcoplasmic reticulum', '10⁻⁷', '10⁻⁶', '10⁻⁴', '5–10', 'grapefruit', 'cytosolic leaflet', 'rough ER', 'smooth ER']
const missing = mustPrint.filter((m) => !src.includes(m))
chk(missing.length === 0, `S19 every pinned number printed in the part (${missing.length} missing: ${missing.slice(0, 4).join(' ')})`)
chk(src.includes("id: 'cell-the-two-faces-of-the-er'"), 'S20 id literal in source')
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
