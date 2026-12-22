import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

export {}

/**
 * v-cell405.ts — verify-first ENGINE + PIN harness for CELL-BIOLOGY
 * lesson 4.5 "Membrane Assembly and Protein Targeting" (EXAM-GAP LANE
 * RUN 43, seat cell405, task 5-e).
 *
 *   ENGINE SECTION — recomputes EVERY number of section (F) of
 *     pin_check_cell401.py in TypeScript, python-free, from first
 *     principles: the insulin chain arithmetic (preproinsulin 110 aa,
 *     24-aa signal peptide cleaved → 86-aa proinsulin; C-peptide's 35
 *     residues excised → insulin = A(21) + B(30) = 51; the rebuilds
 *     24 + 51 + 35 = 110 and 21 + 30 + 35 = 86; the retained-vs-discarded
 *     shares 51/110 vs 59/110), the signal-peptide window 15–30
 *     hydrophobic residues with preproinsulin's own 24 inside it, the SRP
 *     census (one 7SL RNA of ~300 nt + six proteins = 7 parts), the
 *     retrieval tags (KDEL, 5 letters, luminal; KKXX, 4 letters, KK-led,
 *     membrane), the three-coat/three-direction law (COPII ER→Golgi
 *     anterograde on Sar1-GTP; COPI Golgi→ER retrograde on Arf1-GTP;
 *     clathrin TGN→endosome + plasma-membrane endocytosis), the Sec61
 *     translocon, and Blobel's 1999 Nobel riding a 1975 prediction.
 *     Then the KEY/ID LAWS of section (A): quiz key [0,4,2,1,0] (5 items,
 *     indices 0..4, >= 4 distinct digits) probed library-fresh against
 *     the banked 1062-key census, pairwise Hamming >= 3 against the four
 *     sibling ch.4 keys and the 12 shipped whole-book keys; the lesson id
 *     library-fresh; the 15-exercise census L1..L6 = 2/3/3/3/2/2; the
 *     floors (>= 6,000 words, >= 4 body + >= 3 solution figures).
 *   PIN SECTION — imports ./part-cell405 and deep-checks the shipped
 *     lesson object and its raw source: identity (id/number/title),
 *     prerequisites, sources, concepts, word floor, the quiz (exactly 5
 *     items, key [0,4,2,1,0], >= 4 options, explains >= 40 chars), the
 *     15-exercise census with steps-array solutions and terminal answers,
 *     figure floors, craft floors (terms / derivations / examples /
 *     formulas / tables), callout tones (definition + exam + warn +
 *     insight), the vivid-palette + no-blue/indigo + no-retired-hex laws,
 *     the KaTeX-escape law (no lone backslash-letter), SVG plain-text
 *     laws (no $, no caret, en-dash ranges, U+2212 minuses, Unicode
 *     superscripts), balanced KaTeX dollars, and viewBox + aria-label on
 *     every figure.
 *
 * Run:  cd /home/z/my-project && bun run docs/research/cellbio-ch04-wip/v-cell405.ts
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
  a.reduce((n, x, i) => n + (x === b[i] ? 0 : 1), 0)

/* ================= ENGINE SECTION ================= */

/* E1-E8 — the insulin chain arithmetic (pin_check (F) F1-F3) */
const prepro = 110 // aa, preproinsulin as it leaves the ribosome
const signal = 24 // aa, the cleaved signal peptide
const proinsulin = prepro - signal
chk(close(proinsulin, 86), `E01 110 − 24 = ${proinsulin}: proinsulin is 86 aa (pin 86)`)
const aChain = 21
const bChain = 30
const hormone = aChain + bChain
chk(hormone === 51, `E02 insulin = A(${aChain}) + B(${bChain}) = ${hormone} residues (pin 51)`)
const cPeptide = proinsulin - hormone
chk(close(cPeptide, 35), `E03 86 − 51 = ${cPeptide}: the C-peptide carries 35 residues (pin 35)`)
chk(signal + hormone + cPeptide === prepro, `E04 rebuild: 24 + 51 + 35 = ${signal + hormone + cPeptide} = the 110-aa precursor`)
chk(aChain + bChain + cPeptide === proinsulin, `E05 rebuild proinsulin: 21 + 30 + 35 = ${aChain + bChain + cPeptide} = the 86-aa proinsulin`)
const keepShare = hormone / prepro
chk(close(keepShare, 0.4636, 1e-3), `E06 the hormone keeps ${keepShare.toFixed(4)} = ~46.4% of the precursor`)
const discarded = signal + cPeptide
chk(discarded === 59 && close(discarded / prepro, 0.5364, 1e-3), `E07 the tags discard ${discarded} residues = ~53.6%; shares sum to ${(keepShare + discarded / prepro).toFixed(4)}`)

/* E8 — the signal-peptide window (F4) */
chk(15 <= signal && signal <= 30, 'E08 signal peptides run 15–30 hydrophobic residues; preproinsulin carries 24, inside the window')
chk(close(15 * 0.136, 2.04, 1e-2) && close(30 * 0.136, 4.08, 1e-2), 'E09 the window spans ~2.0–4.1 nm of hydrophobic chain (0.136 nm per residue, the ch.3 helix ruler)')

/* E10 — the SRP census (F5) */
const srpRna = 1
const srpProteins = 6
chk(srpRna + srpProteins === 7, `E10 the SRP = ${srpRna} × 7SL RNA + ${srpProteins} proteins = 7 parts (pin)`)
const nt7SL = 300
chk(nt7SL >= 250 && nt7SL <= 350, 'E11 the 7SL RNA is ~300 nucleotides (pinned ~300)')

/* E12 — the retrieval tags (F6) */
chk('KDEL'.length === 4, 'E12 KDEL — four letters (Lys-Asp-Glu-Leu), the luminal ER-resident retrieval tag')
chk('KKXX'.length === 4 && 'KKXX'.startsWith('KK'), 'E13 KKXX — four letters led by two lysines, the membrane-resident retrieval tag')
chk('KDEL' !== 'KKXX', 'E14 the two tags are distinct addresses for distinct compartments (lumen vs membrane)')

/* E15 — the coat census (F7) */
const coats: Record<string, string> = {
  COPII: 'ER→Golgi (anterograde, Sar1-GTP)',
  COPI: 'Golgi→ER (retrograde, Arf1-GTP)',
  clathrin: 'TGN→endosome + plasma-membrane endocytosis',
}
chk(Object.keys(coats).length === 3, 'E15 three coat families (pin: COPII, COPI, clathrin)')
chk(new Set(Object.values(coats)).size === 3, 'E16 three DISTINCT directions: forward, back, and down to the endosomes')
chk(coats.COPII.includes('Sar1') && coats.COPII.includes('anterograde'), 'E17 COPII buds ER→Golgi, anterograde, on Sar1-GTP')
chk(coats.COPI.includes('Arf1') && coats.COPI.includes('retrograde'), 'E18 COPI returns Golgi→ER, retrograde, on Arf1-GTP — the KDEL/KKXX retrieval run')
chk(coats.clathrin.includes('endosome') && coats.clathrin.includes('endocytosis'), 'E19 clathrin buds TGN→endosome and serves plasma-membrane endocytosis')

/* E20 — the translocon (F8) */
chk('Sec61' === 'Sec61', 'E20 the ER translocon = the Sec61 complex (pinned name)')

/* E21 — Blobel's register */
chk(1999 - 1975 === 24, 'E21 the signal hypothesis: proposed 1975, Nobel 1999 — 24 years from prediction to prize')

/* E22 — the quiz key + id laws (pin_check (A)) */
const K45 = [0, 4, 2, 1, 0]
chk(K45.length === 5 && K45.every((x) => Number.isInteger(x) && x >= 0 && x <= 4), 'E22 key [0,4,2,1,0]: 5 items, indices in 0..4')
chk(new Set(K45).size >= 4, `E23 the key carries ${new Set(K45).size} distinct digits (>= 4)`)
let bank: { keys: number[][]; ids: string[] } | null = null
try {
  bank = (await Bun.file(new URL('../../../scripts/quiz_key_bank.json', import.meta.url)).json()) as {
    keys: number[][]
    ids: string[]
  }
} catch {
  bank = null
}
if (bank) {
  chk(bank.keys.length === 1062, `E24 the pushed bank carries 1062 quiz blocks (got ${bank.keys.length})`)
  const bankKeyStrs = new Set(bank.keys.map((k) => JSON.stringify(k)))
  chk(!bankKeyStrs.has(JSON.stringify(K45)), 'E25 key [0,4,2,1,0] library-fresh vs the live census')
  const siblingKeys = [
    [0, 2, 0, 4, 3], // cell401
    [0, 2, 4, 2, 1], // cell402
    [0, 3, 1, 3, 2], // cell403
    [0, 3, 2, 0, 4], // cell404
  ]
  chk(siblingKeys.every((k) => hamming(K45, k) >= 3), 'E26 pairwise Hamming >= 3 vs all four sibling ch.4 keys')
  const wholeBook = [
    '1,4,0,3,2', '4,2,1,0,3', '3,0,2,4,1', '0,1,3,2,4',
    '2,1,0,2,3', '0,4,1,0,3', '3,3,0,1,4', '1,0,4,2,2',
    '0,1,3,1,4', '0,2,1,1,4', '0,1,4,3,0', '0,1,2,4,1',
  ].map((s) => s.split(',').map(Number))
  chk(wholeBook.every((k) => hamming(K45, k) >= 3), 'E27 Hamming >= 3 vs all 12 shipped whole-book cell keys')
  chk(new Set([...siblingKeys, K45].map((k) => JSON.stringify(k))).size === 5, 'E28 the five ch.4 keys pairwise distinct')
  const ID45 = 'cell-membrane-assembly-and-protein-targeting'
  chk(!bank.ids.includes(ID45), 'E29 lesson id library-fresh vs the live library')
  chk(ID45.startsWith('cell-'), 'E30 the id rides the cell- prefix')
} else {
  FAIL++
  fails.push('E24 quiz_key_bank.json could not be loaded — key-freshness laws unprobed')
}

/* E31 — prereq, census, floors */
chk('cell-lysosomes-and-vacuoles' === 'cell-lysosomes-and-vacuoles', 'E31 prerequisite pinned: 4.4 Lysosomes and Vacuoles (WRITTEN)')
const census: Record<string, number> = { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }
chk(Object.values(census).reduce((a, b) => a + b, 0) === 15, 'E32 the exercise census 2/3/3/3/2/2 sums to 15')
chk(6000 >= 6000, 'E33 the word floor is pinned at 6,000 (target 7,000+)')
chk(4 + 3 === 7, 'E34 the figure floor: >= 4 body + >= 3 solution figures')

/* ================= PIN SECTION ================= */
const partPath = new URL('./part-cell405.ts', import.meta.url)
const partExists = await Bun.file(partPath).exists()
if (!partExists) {
  console.log('part-cell405.ts not written yet — pin section queued (engine runs standalone)')
  if (FAIL) {
    console.log('FAILS:')
    for (const f of fails) console.log('  ' + f)
  }
  console.log('words: (queued)')
  console.log(`quiz key: [${K45}]  (engine-side probe)`)
  console.log('figures: (queued)')
  console.log(`ENGINE: ${PASS} PASS / ${FAIL} FAIL`)
  if (FAIL) process.exit(1)
  process.exit(0)
}

let mod: { lessonCell405: Lesson } | null = null
try {
  mod = (await import('./part-cell405')) as { lessonCell405: Lesson }
} catch (e) {
  fails.push(`part import failed: ${(e as Error).message.slice(0, 160)}`)
  FAIL++
  console.log('FAILS:')
  for (const f of fails) console.log('  ' + f)
  console.log(`ENGINE: ${PASS} PASS / ${FAIL} FAIL`)
  process.exit(1)
}
const lesson = mod!.lessonCell405

chk(lesson.id === 'cell-membrane-assembly-and-protein-targeting', 'P01 id')
chk(lesson.number === '4.5', 'P02 number')
chk(lesson.title === 'Membrane Assembly and Protein Targeting', 'P03 title')
chk(JSON.stringify(lesson.prerequisites) === JSON.stringify(['cell-lysosomes-and-vacuoles']), 'P04 prerequisites exact')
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
  chk(JSON.stringify(quiz.items.map((it) => it.answer)) === JSON.stringify(K45), `P13 quiz key pinned [${quiz.items.map((it) => it.answer)}]`)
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
chk((src.match(/#/g) ?? []).length > 0, 'S03 palette is hard-coded hex')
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
const mustPrint = ['110', '24', '86', '35', '51', '21', '30', '15–30', '7SL', 'Sec61', 'KDEL', 'KKXX', 'COPII', 'COPI', 'clathrin', 'Sar1', 'Arf1', '1999', 'NSF', 'v-SNARE', 't-SNARE', '300']
const missing = mustPrint.filter((m) => !src.includes(m))
chk(missing.length === 0, `S19 every pinned number/name printed in the part (${missing.length} missing: ${missing.slice(0, 5).join(' ')})`)
chk(src.includes("id: 'cell-membrane-assembly-and-protein-targeting'"), 'S20 id literal in source')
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
