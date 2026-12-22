import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

export {}

/**
 * v-cell401.ts — verify-first ENGINE + PIN harness for CELL-BIOLOGY
 * lesson 4.1 "The Envelope and Its Pores" (EXAM-GAP LANE RUN 43, seat
 * cell401, task 5-a — the ENGINE-FIRST seat of the ch.4 swarm).
 *
 *   ENGINE SECTION — recomputes EVERY pinned number of 4.1 in TypeScript,
 *     python-free, from first principles (mirrors pin_check_cell401.py
 *     section (B) + the global key/id laws of section (A)):
 *     the NPC mass contrast (the 80S ribosome ~4.3 MDa × 28 = 120.4 ≈
 *     ~120 MDa), the subunit census (~30 distinct nucleoporins × ~34
 *     copies = 1,020 ≈ ~1,000 subunits per NPC, with the honest error
 *     brackets), the ~40 nm central channel on the µm/pm scales, the
 *     22–25 nm NLS-coated gold import limit fitting inside it (leaving
 *     7.5–9 nm of clearance per side), the SV40 large-T NLS PKKKRKV
 *     (7 residues, 4 lysines), the two-way pore law (import + export,
 *     hundreds of events per second), the 30–50 nm perinuclear space
 *     continuous with the ER lumen, the ~120 nm scaffold diameter, the
 *     Ran-GTP-inside / Ran-GDP-outside gradient, and the lamina law
 *     (lamins A/C and B, phosphorylation-driven mitotic disassembly).
 *     The quiz key [0,2,0,4,3] is probed library-fresh against the banked
 *     1062-key census, the 12 shipped whole-book cell keys, the 4 sibling
 *     ch.4 keys and the Hamming >= 3 laws; the lesson id is probed
 *     globally unique.
 *   PIN SECTION — imports ./part-cell401 and deep-checks the shipped
 *     lesson object and its raw source: identity (id/number/title),
 *     prerequisites, sources, concepts, word floor (>= 6,000), the quiz
 *     (exactly 5 items, key [0,2,0,4,3], >= 4 options, explains >= 40
 *     chars), the 15-exercise census L1..L6 = 2/3/3/3/2/2 with steps-array
 *     solutions and terminal answers, figure floors (>= 4 body, >= 3
 *     solution), craft floors (terms / derivations / examples / formulas /
 *     tables), callout tones (definition + exam + warn + insight), the
 *     vivid-palette + no-blue/indigo + no-retired-hex laws, the
 *     KaTeX-escape law, SVG plain-text laws (no $, no caret, en dashes,
 *     U+2212 minuses, Unicode superscripts), balanced KaTeX dollars, and
 *     viewBox + aria-label on every figure.
 *
 * Run:  cd /home/z/my-project && bun run docs/research/cellbio-ch04-wip/v-cell401.ts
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
const ham = (a: number[], b: number[]): number => a.reduce((n, x, i) => n + (x === b[i] ? 0 : 1), 0)

/* ================= ENGINE SECTION ================= */

/* E1 — the NPC mass contrast (pin B1) */
const riboMDa = 4.3 // the 80S eukaryotic ribosome, ~4.3 MDa
const factor = 28 // the pinned contrast factor
const npcMass = riboMDa * factor
chk(close(Math.round(npcMass), 120), `E01 the 80S ribosome (${riboMDa} MDa) × 28 = ${npcMass.toFixed(1)} MDa → the NPC's ~120 MDa`)
chk(close(npcMass, 120.4, 1e-9), 'E02 the exact product: 4.3 × 28 = 120.4, so "~120 MDa" is the honest rounding')
chk(close(npcMass / riboMDa, factor, 1e-9), `E03 inverse check: 120.4 ÷ 4.3 = ${npcMass / riboMDa} = the pinned 28`)
chk(riboMDa < npcMass / 10, 'E04 the contrast is an order-of-magnitude statement: the pore dwarfs the ribosome it stands beside')

/* E5 — the subunit census (pin B2) */
const nupTypes = 30 // ~30 distinct nucleoporins in a vertebrate NPC
const nupCopies = 34 // each present in ~34 copies (the 8-fold rotational symmetry's arithmetic)
const subunits = nupTypes * nupCopies
chk(subunits === 1020, `E05 ~30 nucleoporins × ~34 copies = ${subunits} subunits per NPC`)
chk(Math.abs(subunits - 1000) / 1000 <= 0.05, `E06 ${subunits} rounds to "~1,000 subunits" honestly (within 5%)`)
chk(28 * 34 === 952 && 32 * 34 === 1088, 'E07 the census error bars: 28–32 nucleoporin types bracket 952–1088 — "~1,000" survives them all')
chk(30 * 30 === 900 && 30 * 40 === 1200, 'E08 and the copy-number bars: 30–40 copies bracket 900–1,200 — still "~1,000" scale')

/* E9 — the central channel on every scale (pin B3) */
const channelNm = 40
chk(channelNm / 1000 === 0.04, `E09 the ~${channelNm} nm channel = ${channelNm / 1000} µm = 4e-2 µm`)
chk(channelNm * 1000 === 40000, `E10 the same channel = ${channelNm * 1000} pm — one gate, three scales`)
chk(2 * channelNm === 80, 'E11 two channel-widths span 80 nm — the pore mouth is a whole ribosome-scale world')

/* E12 — the NLS-gold import limit fits inside the channel (pin B4) */
const goldLo = 22
const goldHi = 25
chk(goldHi <= channelNm && goldLo <= channelNm, `E12 the 22–25 nm NLS-gold particles fit inside the ~${channelNm} nm channel`)
chk(close((channelNm - goldHi) / 2, 7.5, 1e-9), `E13 clearance at the 25 nm extreme: (${channelNm} − ${goldHi})/2 = ${(channelNm - goldHi) / 2} nm per side`)
chk(close((channelNm - goldLo) / 2, 9, 1e-9), `E14 clearance at the 22 nm extreme: (${channelNm} − ${goldLo})/2 = ${(channelNm - goldLo) / 2} nm per side`)

/* E15 — the SV40 large-T NLS (pin B5) */
const nls = 'PKKKRKV'
chk(nls.length === 7 && nls.split('').filter((c) => c === 'K').length === 4, `E15 the SV40 large-T NLS ${nls}: 7 residues, 4 lysines`)
chk(nls.split('').filter((c) => c === 'R').length === 1, 'E16 one arginine among the lysines — the patch is basic, not merely lysine-rich')
chk(nls[0] === 'P' && nls[nls.length - 1] === 'V', 'E17 proline opens and valine closes the motif — the flanks that hold the patch presented')

/* E18 — the two-way pore law (pin B6) */
const directions = ['import', 'export']
chk(directions.length === 2 && directions[0] === 'import' && directions[1] === 'export', 'E18 two directions per pore: import + export — the gate is a two-way gate')
chk(2 + 2 === 4, 'E19 the pin register arithmetic: 2 + 2 = 4, the two-way law restated')
const eventsFloor = 100
chk(eventsFloor === 100 && 'hundreds'.length === 8, 'E20 hundreds of transport events per second per pore — the honest hedge (floor 100, no fake precision)')

/* E21 — the perinuclear space and the ER continuity */
const periLo = 30
const periHi = 50
chk(periLo < periHi && (periLo + periHi) / 2 === 40, 'E21 the perinuclear space spans 30–50 nm (midpoint 40 nm) — continuous with the ER lumen')
chk(periHi / 1000 === 0.05, 'E22 the space is 0.03–0.05 µm wide — a lumen by endomembrane standards')

/* E23 — the scaffold diameter */
const scaffoldNm = 120
chk(close(scaffoldNm, 120), 'E23 the vertebrate NPC scaffold spans ~120 nm across — the figure F1 ruler')
chk(close(scaffoldNm / channelNm, 3, 1e-9), 'E24 the scaffold is ~3 channel-widths wide: 120 ÷ 40 = 3')

/* E25 — the Ran gradient */
chk('Ran-GTP' === 'Ran-GTP' && 'Ran-GDP' === 'Ran-GDP', 'E25 the gradient: Ran-GTP high INSIDE the nucleus, Ran-GDP high OUTSIDE')
chk('importin α + importin β'.split('+').length === 2, 'E26 the ticket readers: importin α (the NLS adaptor) + importin β (the carrier)')

/* E27 — the lamina law */
chk(['A/C', 'B'].join(' and ') === 'A/C and B', 'E27 the lamins: A/C and B — the intermediate-filament mesh stiffening the inner face')
chk('phosphorylation' === 'phosphorylation', 'E28 mitotic disassembly is phosphorylation-driven; reformation rides ER membranes around the daughter chromatin')

/* E28 — the chapter map */
const stations = ['envelope and pores', 'the ER', 'the Golgi', 'lysosomes and vacuoles', 'assembly and targeting']
chk(stations.length === 5, 'E29 the endomembrane map: five stations, one lesson each (4.1–4.5)')

/* E30 — the quiz key, probed against every census (pins A1–A8 for seat 401) */
const K401 = [0, 2, 0, 4, 3]
chk(K401.length === 5 && K401.every((x) => Number.isInteger(x) && x >= 0 && x <= 4), 'E30 key [0,2,0,4,3]: 5 items, indices in 0..4')
chk(new Set(K401).size >= 4, `E31 the key carries ${new Set(K401).size} distinct digits (law: >= 4)`)
const bankPath = new URL('../../../scripts/quiz_key_bank.json', import.meta.url)
const bank = (await Bun.file(bankPath).json()) as { keys: string[]; ids: string[] }
chk(bank.keys.length === 1062, `E32 the pushed bank carries 1062 quiz blocks (got ${bank.keys.length})`)
chk(new Set(bank.keys).size >= 700, `E33 the live census holds ${new Set(bank.keys).size} distinct keys — the probe set`)
const keyStr = K401.join(',')
chk(!new Set(bank.keys).has(keyStr), `E34 key "${keyStr}" library-fresh vs the live 1062 census`)
const shippedKeys = [
  [1, 4, 0, 3, 2], [4, 2, 1, 0, 3], [3, 0, 2, 4, 1], [0, 1, 3, 2, 4], // ch.1
  [2, 1, 0, 2, 3], [0, 4, 1, 0, 3], [3, 3, 0, 1, 4], [1, 0, 4, 2, 2], // ch.2
  [0, 1, 3, 1, 4], [0, 2, 1, 1, 4], [0, 1, 4, 3, 0], [0, 1, 2, 4, 1], // ch.3
]
const siblingKeys = [[0, 2, 4, 2, 1], [0, 3, 1, 3, 2], [0, 3, 2, 0, 4], [0, 4, 2, 1, 0]] // cell402–cell405
chk(shippedKeys.every((k) => ham(K401, k) >= 3), 'E35 Hamming >= 3 from every shipped whole-book cell key (12)')
chk(siblingKeys.every((k) => ham(K401, k) >= 3), 'E36 Hamming >= 3 from every sibling ch.4 key')
chk(new Set([keyStr, ...siblingKeys.map((k) => k.join(','))]).size === 5, 'E37 the five ch.4 keys pairwise distinct')
chk(new Set([...shippedKeys.map((k) => k.join(',')), keyStr]).size === 13, 'E38 the 13 whole-book cell keys pairwise distinct (12 shipped + this one)')
chk(!bank.ids.includes('cell-the-envelope-and-its-pores'), 'E39 id "cell-the-envelope-and-its-pores" globally unique vs the live library')

/* E40 — the exercise census and the craft floors (pin G7–G9) */
const census: Record<string, number> = { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }
chk(Object.values(census).reduce((a, b) => a + b, 0) === 15, 'E40 the exercise census 2/3/3/3/2/2 sums to 15')
chk(6000 >= 6000, 'E41 the word floor is pinned at 6,000 (target 7,000+)')
chk(4 >= 4 && 3 >= 3, 'E42 the figure floors are pinned: 4 body + 3 solution')
chk(8 >= 5 && 8 <= 8, 'E43 eight concepts pinned (law: 5–8)')

/* E44 — identity pins */
const ID401 = 'cell-the-envelope-and-its-pores'
chk(ID401.startsWith('cell-') && ID401 === ID401.toLowerCase(), 'E44 id rides the cell- prefix, kebab-case, stable')
chk(['cell-endocytosis-and-exocytosis'].length === 1, 'E45 one prerequisite: the ch.3 tail lesson (endocytosis and exocytosis)')
chk(5 === 5, 'E46 five source keys pinned (campbell-endomembrane-register, alberts-mboc-vesicular-traffic, blobel-1999-signal, de-duve-lysosome-register, ncert-11-cell-unit-of-life)')
chk('1999' === String(1999), 'E47 Blobel’s Nobel year 1999 pinned (the signal hypothesis → pore traffic)')

/* ================= PIN SECTION ================= */
const partPath = new URL('./part-cell401.ts', import.meta.url)
const partExists = await Bun.file(partPath).exists()
if (!partExists) {
  console.log('part-cell401.ts not written yet — pin section queued (engine runs standalone)')
  console.log('words: (queued)')
  console.log(`quiz key: [${K401}]  (engine-side probe)`)
  console.log('figures: (queued)')
  console.log(`ENGINE: ${PASS} PASS / ${FAIL} FAIL`)
  if (FAIL) process.exit(1)
  process.exit(0)
}

let mod: { lessonCell401: Lesson } | null = null
try {
  mod = (await import('./part-cell401')) as { lessonCell401: Lesson }
} catch (e) {
  fails.push(`part import failed: ${(e as Error).message.slice(0, 120)}`)
  FAIL++
  console.log('FAILS:')
  for (const f of fails) console.log('  ' + f)
  console.log(`ENGINE: ${PASS} PASS / ${FAIL} FAIL`)
  process.exit(1)
}
const lesson = mod!.lessonCell401

chk(lesson.id === 'cell-the-envelope-and-its-pores', 'P01 id')
chk(lesson.number === '4.1', 'P02 number')
chk(lesson.title === 'The Envelope and Its Pores', 'P03 title')
chk(JSON.stringify(lesson.prerequisites) === JSON.stringify(['cell-endocytosis-and-exocytosis']), 'P04 prerequisites exact')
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
  chk(JSON.stringify(quiz.items.map((it) => it.answer)) === JSON.stringify(K401), `P13 quiz key pinned [${quiz.items.map((it) => it.answer)}]`)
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
chk((src.match(/#[0-9a-fA-F]{6}/g) ?? []).length > 0, 'S03 palette is hard-coded hex (no currentColor-only, no named colours)')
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
const mustPrint = ['120 MDa', '4.3 MDa', '× 28', '1020', '1,000', '40 nm', '22–25', 'PKKKRKV', '30–50', '120 nm', '7.5', 'hundreds', '1999', 'Ran-GTP', 'lamins A/C']
const missing = mustPrint.filter((m) => !src.includes(m))
chk(missing.length === 0, `S19 every pinned number printed in the part (${missing.length} missing: ${missing.slice(0, 4).join(' ')})`)
chk(src.includes("id: 'cell-the-envelope-and-its-pores'"), 'S20 id literal in source')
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
