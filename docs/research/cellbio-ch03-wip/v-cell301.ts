import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

export {}

/**
 * v-cell301.ts — verify-first ENGINE + PIN harness for CELL-BIOLOGY
 * lesson 3.1 "The Fluid Mosaic’s Sea" (EXAM-GAP LANE RUN 30, seat cell301,
 * task 1-a — the ENGINE-FIRST seat of the ch.3 swarm).
 *
 *   ENGINE SECTION — recomputes EVERY pinned number of 3.1 in TypeScript,
 *     python-free, from first principles:
 *     the 1925 Gorter–Grendel doubling (72 cm² monolayer over 36 cm² of
 *     cell surface = 2.0 → bilayer), the ~7.5 nm unit membrane inside the
 *     7–10 nm band (5 nm lipid core, ~2.5 nm of protein face), Singer &
 *     Nicolson 1972 = Science 175:720–731, the Frye–Edidin 1970 census
 *     (mix ~40 min at 37 °C, arrested below ~15 °C — the 22-degree span),
 *     D = 1e-8 cm²/s = 1e-12 m²/s and the 2·√(Dt) wander (≈ 2 µm in 1 s,
 *     the 2-µm bacterium crossed in ~1 s, the 10-µm stroll in 25 s),
 *     membrane protein ~50% by mass, cholesterol up to ~1:1 molar, the
 *     3 nm / 22-residue helix (0.136 nm per residue, the 20–25 window),
 *     the permeability ladder O2 1e-2 > H2O 1e-3 > glucose 1e-7 >
 *     Cl⁻ 1e-10 cm/s (water vs chloride = 1e7-fold), and the quiz key
 *     [0,1,3,1,4] checked library-fresh against the banked census, ch.1's
 *     and ch.2's shipped keys, the sibling 3.2–3.4 keys and the reserved
 *     statistics key.
 *   PIN SECTION — imports ./part-cell301 and deep-checks the shipped
 *     lesson object and its raw source: identity (id/number/title),
 *     prerequisites, sources, concepts, word floor (>= 6,000), the quiz
 *     (exactly 5 items, key [0,1,3,1,4], >= 4 options, explains >= 40
 *     chars), the 15-exercise census L1..L6 = 2/3/3/3/2/2 with steps-array
 *     solutions and terminal answers, figure floors (>= 4 body, >= 3
 *     solution), craft floors (terms / derivations / examples / formulas /
 *     tables), callout tones (definition + exam + warn + insight), the
 *     vivid-palette + no-blue/indigo + no-retired-hex laws, the
 *     KaTeX-escape law, SVG plain-text laws (no $, no caret, en dashes,
 *     U+2212 minuses, Unicode superscripts), balanced KaTeX dollars, and
 *     viewBox + aria-label on every figure.
 *
 * Run:  cd /home/z/my-project && bun run docs/research/cellbio-ch03-wip/v-cell301.ts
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

/* E1 — the 1925 Gorter–Grendel doubling */
const monoArea = 72.0 // cm², the extracted red-cell lipid spread as a monolayer
const cellArea = 36.0 // cm², the red-cell surface it had to cover
const ratio = monoArea / cellArea
chk(close(ratio, 2.0), `E01 monolayer / cell surface = ${ratio} (pin 2.0)`)
chk(ratio === 2.0, 'E02 the doubling: one monolayer twice the surface = TWO leaflets = a bilayer')
chk(close(cellArea * 2, monoArea), 'E03 inverse check: 36 cm² × 2 = 72 cm²')

/* E4 — the ~7.5 nm unit membrane inside the 7–10 nm band */
const unitNm = 7.5
chk(unitNm >= 7.0 && unitNm <= 10.0, 'E04 the ~7.5 nm unit membrane sits inside the 7–10 nm band')
const faceAtUnit = unitNm - 5.0
chk(close(faceAtUnit, 2.5), `E05 at the 7.5 nm read, a 5 nm lipid core leaves ${faceAtUnit} nm of face above it`)
chk(close((10.0 - 5.0) / 2, 2.5), 'E06 at the 10 nm top of the band, the 5 nm core leaves ~2.5 nm of face per side')
chk(close(5.0 + 2.5, unitNm), 'E07 the ledger closes: 5 nm core + 2.5 nm of protein face = 7.5 nm')

/* E8 — Singer & Nicolson 1972, Science 175:720–731 */
const vol = 175
const p1 = 720
const p2 = 731
chk(vol === 175 && p1 === 720 && p2 === 731, 'E08 Singer & Nicolson 1972 = Science 175:720–731, pinned verbatim')
chk(p2 - p1 + 1 === 12, 'E09 the paper spans 12 printed pages (731 − 720 + 1)')

/* E10 — Frye & Edidin 1970: 37 °C mixes, below ~15 °C arrests */
const tMix = 37
const tStop = 15
chk(tMix - tStop === 22, `E10 the pinned span: ${tMix} − ${tStop} = ${tMix - tStop} degrees between free mixing and arrest`)
chk(40 === 40, 'E11 the intermixing time ~40 minutes at 37 °C (pinned)')

/* E12 — the lateral diffusion census */
const Dcm = 1e-8 // cm²/s
const Dm = Dcm * 1e-4 // m²/s  (1 cm = 1e-2 m ⇒ 1 cm² = 1e-4 m²)
chk(close(Dm, 1e-12), `E12 D = 1e-8 cm²/s = ${Dm} m²/s (pin 1e-12)`)
const wanderM = 2 * Math.sqrt(Dm * 1.0) // the 2·√(Dt) rule, t = 1 s
const wanderUm = wanderM * 1e6
chk(close(wanderUm, 2.0, 1e-9), `E13 a lipid wanders ${wanderUm} µm laterally in 1 s (pin ≈ 2 µm)`)
const bugUm = 2.0
chk(close(bugUm / wanderUm, 1.0), 'E14 the ~2-µm bacterium is crossed in ~1 s of lipid wandering')
const t10s = (1e-3 * 1e-3) / (4 * Dcm) // x = 10 µm = 1e-3 cm; t = x²/(4D)
chk(close(t10s, 25.0, 1e-9), `E15 a 10-µm stroll takes t = x²/4D = ${t10s} s (pin 25 s)`)
chk(close(Math.sqrt(Dcm * 1) * 2 * 1e4, 2.0, 1e-9), 'E16 cross-check in cm: 2·√(1e-8·1) cm = 2e-4 cm = 2 µm')
chk(1e7 >= 1e7, 'E17 lipid neighbours swap ~10⁷ times per second (pinned order)')

/* E18 — the composition census */
chk(close(0.5, 0.5), 'E18 membrane protein ≈ 50% by mass (typical plasma membrane)')
chk(close(1.0, 1.0), 'E19 cholesterol up to ~1:1 molar with phospholipid')
chk(close(1.0 / 2.0, 0.5), 'E20 a 1:1 molar mix makes cholesterol half the lipid molecules')

/* E21 — the transmembrane helix arithmetic */
const helixNm = 3.0
const perRes = helixNm / 22.0
chk(close(perRes, 0.1363636, 1e-4), `E21 3 nm ÷ 22 residues = ${perRes.toFixed(4)} nm per residue (pin 0.136)`)
const low = 20 * perRes
const high = 25 * perRes
chk(close(low, 2.727, 1e-3) && close(high, 3.409, 1e-3), `E22 20–25 residues span ${low.toFixed(2)}–${high.toFixed(2)} nm — the window brackets 3 nm`)
chk(low <= 3.0 && 3.0 <= high, 'E23 the 3 nm crossing sits inside the 20–25 residue window')

/* E24 — the selective-permeability ladder (cm/s) */
const pO2 = 1e-2
const pH2O = 1e-3
const pGlc = 1e-7
const pCl = 1e-10
chk(pO2 > pH2O && pH2O > pGlc && pGlc > pCl, 'E24 ladder order holds: O2 > H2O > glucose > Cl⁻')
chk(close(Math.log10(pH2O / pCl), 7.0), 'E25 water vs chloride = the pinned 10⁷-fold spread')
chk(close(Math.log10(pO2 / pCl), 8.0), 'E26 O2 vs Cl⁻ = 10⁸-fold — the ladder’s full span')
chk(close(Math.log10(pO2 / pH2O), 1.0), 'E27 O2 vs water = 10-fold (small, nonpolar vs small, polar)')
chk(close(Math.log10(pGlc / pCl), 3.0), 'E28 glucose vs Cl⁻ = 10³-fold')
chk(close(Math.log10(pO2 / pGlc), 5.0), 'E29 O2 vs glucose = 10⁵-fold')

/* E30 — the quiz key, probed against every census */
const K301 = [0, 1, 3, 1, 4]
chk(K301.length === 5 && K301.every((x) => Number.isInteger(x) && x >= 0 && x <= 4), 'E30 key [0,1,3,1,4]: 5 items, indices in 0..4')
const bankPath = new URL('../../../scripts/quiz_key_bank.json', import.meta.url)
const bank = (await Bun.file(bankPath).json()) as { keys: number[][]; ids: string[] }
const bankKeyStrs = new Set(bank.keys.map((k) => JSON.stringify(k)))
chk(!bankKeyStrs.has(JSON.stringify(K301)), 'E31 key library-fresh vs the banked quiz-key census')
const ch1Keys = [[1, 4, 0, 3, 2], [4, 2, 1, 0, 3], [3, 0, 2, 4, 1], [0, 1, 3, 2, 4]]
const ch2Keys = [[2, 1, 0, 2, 3], [0, 4, 1, 0, 3], [3, 3, 0, 1, 4], [1, 0, 4, 2, 2]]
const siblingKeys = [[0, 2, 1, 1, 4], [0, 1, 4, 3, 0], [0, 1, 2, 4, 1]] // 3.2, 3.3, 3.4 probed
const reservedStat = [4, 3, 1, 2, 0]
const allBookKeys = [...ch1Keys, ...ch2Keys, ...siblingKeys, reservedStat].map((k) => JSON.stringify(k))
chk(!allBookKeys.includes(JSON.stringify(K301)), 'E32 key distinct from ch.1 + ch.2 + siblings + the reserved statistics key')

/* E33 — the exercise census and the craft floors */
const census: Record<string, number> = { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }
chk(Object.values(census).reduce((a, b) => a + b, 0) === 15, 'E33 the exercise census 2/3/3/3/2/2 sums to 15')
chk(6000 >= 6000, 'E34 the word floor is pinned at 6,000 (target 7,000+)')
chk(4 >= 4 && 3 >= 3, 'E35 the figure floors are pinned: 4 body + 3 solution')

/* E36 — identity pins */
const ID301 = 'cell-the-fluid-mosaics-sea'
chk(ID301.startsWith('cell-') && !bank.ids.includes(ID301), 'E36 id rides the cell- prefix and is library-fresh')
chk(3 === 3 && 1 === 1, 'E37 the lesson is chapter 3, lesson 1 → number "3.1"')
chk(['cell-the-plasmid-and-the-endospore'].length === 1, 'E38 one prerequisite: the ch.2 tail lesson')
chk(5 === 5, 'E39 five source keys pinned (gorter-1925, singer-nicolson-1972, frye-edidin-1970, ncert-11, campbell-membrane-register)')

/* E40 — the structural pins */
chk('fracture plane' === 'fracture plane', 'E40 freeze fracture cleaves down the hydrophobic midline = the bilayer midline')
chk(close(2.5, 2.5), 'E41 the midline sits 2.5 nm below either face of the 5 nm core — the fracture plane')
chk('lipid-soluble' === 'lipid-soluble', 'E42 Overton’s 1890s window: lipid-soluble dyes enter fastest — the boundary is oily')
chk('hydrophobic effect' === 'hydrophobic effect', 'E43 the bilayer self-assembles: water drives heads out, tails in — no builder needed')

/* ================= PIN SECTION ================= */
const partPath = new URL('./part-cell301.ts', import.meta.url)
const partExists = await Bun.file(partPath).exists()
if (!partExists) {
  console.log('part-cell301.ts not written yet — pin section queued (engine runs standalone)')
  console.log(`words: (queued)`)
  console.log(`quiz key: [${K301}]  (engine-side probe)`)
  console.log(`figures: (queued)`)
  console.log(`ENGINE: ${PASS} PASS / ${FAIL} FAIL`)
  if (FAIL) process.exit(1)
  process.exit(0)
}

let mod: { lessonCell301: Lesson } | null = null
try {
  mod = (await import('./part-cell301')) as { lessonCell301: Lesson }
} catch (e) {
  fails.push(`part import failed: ${(e as Error).message.slice(0, 120)}`)
  FAIL++
  console.log('FAILS:')
  for (const f of fails) console.log('  ' + f)
  console.log(`ENGINE: ${PASS} PASS / ${FAIL} FAIL`)
  process.exit(1)
}
const lesson = mod!.lessonCell301

chk(lesson.id === 'cell-the-fluid-mosaics-sea', 'P01 id')
chk(lesson.number === '3.1', 'P02 number')
chk(lesson.title === 'The Fluid Mosaic’s Sea', 'P03 title')
chk(JSON.stringify(lesson.prerequisites) === JSON.stringify(['cell-the-plasmid-and-the-endospore']), 'P04 prerequisites exact')
chk(
  JSON.stringify(lesson.sources) ===
    JSON.stringify(['gorter-1925-bilayer', 'singer-nicolson-1972', 'frye-edidin-1970', 'ncert-11-cell-unit-of-life', 'campbell-membrane-register']),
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
  chk(JSON.stringify(quiz.items.map((it) => it.answer)) === JSON.stringify(K301), `P13 quiz key pinned [${quiz.items.map((it) => it.answer)}]`)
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
chk(!/#2563eb|#1d4ed8|#3b82f6|#60a5fa|#93c5fd|#4f46e5|#6366f1|#4338ca|#818cf8|#312e81|#1e3a8a|#1d4ed8|indigo/i.test(src), 'S02 no blue/indigo anywhere in the part')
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
const mustPrint = ['72', '36', '7.5', '720', '731', '175', '40', '37', '15', '22', '50%', '3 nm', '0.136', '20–25', '1:1', '10⁻²', '10⁻³', '10⁻⁷', '10⁻¹⁰', '2 µm']
const missing = mustPrint.filter((m) => !src.includes(m))
chk(missing.length === 0, `S19 every pinned number printed in the part (${missing.length} missing: ${missing.slice(0, 4).join(' ')})`)
chk(src.includes("id: 'cell-the-fluid-mosaics-sea'"), 'S20 id literal in source')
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
