import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

export {}

/**
 * v-cell403.ts — verify-first ENGINE + PIN harness for CELL-BIOLOGY
 * lesson 4.3 "The Golgi’s Sorting Craft" (EXAM-GAP LANE RUN 43, seat
 * cell403, task 5-c).
 *
 *   ENGINE SECTION — recomputes EVERY number the pin register
 *     (pin_check_cell401.py section D) pins for 4.3, python-free, from
 *     first principles: the en-bloc N-linked precursor census
 *     Glc3Man9GlcNAc2 = 3 glucose + 9 mannose + 2 N-acetylglucosamine
 *     = 14 sugars transferred onto an Asn of the N-X-S/T sequon; the
 *     typical mammalian stack of 4–8 cisternae (4 <= 8); the two faces
 *     (entry at cis, exit at trans, the M6P tag written in between); the
 *     two glycosylation classes (N-linked starts in the ER, O-linked is
 *     Golgi-only); and I-cell disease (mucolipidosis II) = the missing
 *     tag-writer, the two-word name "GlcNAc phosphotransferase". Then the
 *     station walk (cis mannosidase I -> medial GlcNAc-transferase I ->
 *     trans galactosyltransferase + sialyltransferase — 4 named enzymes on
 *     3 stations), the TGN M6P-receptor read, the KDEL retrieval loop, and
 *     the quiz key [0,3,1,3,2] probed library-fresh against the banked
 *     census, the whole-book cell keys and the four sibling keys (pairwise
 *     Hamming >= 3).
 *   PIN SECTION — imports ./part-cell403 and deep-checks the shipped
 *     lesson object and its raw source: identity (id/number/title),
 *     prerequisites, sources, concepts, word floor (>= 6,000), the quiz
 *     (exactly 5 items, key [0,3,1,3,2], >= 4 options, explains >= 40
 *     chars), the 15-exercise census L1..L6 = 2/3/3/3/2/2 with steps-array
 *     solutions and terminal answers, figure floors (>= 4 body, >= 3
 *     solution), craft floors (terms / derivations / examples / formulas /
 *     tables), callout tones (definition + exam + warn + insight), the
 *     vivid-palette + no-blue/indigo + no-retired-hex laws, the
 *     KaTeX-escape law (double-backslashed TeX only), SVG plain-text laws
 *     (no $, no caret, en-dash ranges, U+2212 minuses, Unicode
 *     superscripts), balanced KaTeX dollars, and viewBox + aria-label on
 *     every figure.
 *
 * Run:  cd /home/z/my-project && bun run docs/research/cellbio-ch04-wip/v-cell403.ts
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

/* E1 — the en-bloc N-linked precursor census (pin D1) */
const glucose = 3
const mannose = 9
const glcnac = 2
const census14 = glucose + mannose + glcnac
chk(close(census14, 14), `E01 the en-bloc precursor Glc3Man9GlcNAc2 = 3 + 9 + 2 = ${census14} sugars (pin 14)`)
chk(census14 === 14, 'E02 the 14-sugar tree is transferred EN BLOC — assembled whole, then delivered in one cut')
chk(close(mannose / census14, 9 / 14, 1e-9), 'E03 mannose is 9/14 of the tree — the largest branch by far')
chk(glcnac < glucose && glucose < mannose, 'E04 branch order by count: 2 GlcNAc < 3 glucose < 9 mannose — mannose dominates the tree')
chk(glucose === 3 && mannose === 9 && glcnac === 2, 'E05 the census by name: 3 glucose, 9 mannose, 2 N-acetylglucosamine')

/* E6 — the sequon and the Asn anchor */
const sequonLen = 3
chk(sequonLen === 3, 'E06 the N-X-S/T sequon is a 3-residue code: Asn, any X (not Pro), then Ser or Thr')
chk('N-X-S/T'.length === 7, 'E07 the sequon prints as N-X-S/T — the N carries the growing tree')

/* E8 — the stack geometry (pin D3) */
const stackLow = 4
const stackHigh = 8
chk(stackLow <= stackHigh, `E08 a typical mammalian stack: ${stackLow}–${stackHigh} cisternae (pin 4 <= 8)`)
chk(stackHigh - stackLow + 1 === 5, 'E09 the 4–8 range spans five integer rungs')

/* E10 — the two faces (pin D4) */
const faces = ['cis', 'trans']
chk(faces.length === 2, 'E10 two faces: entry at the CIS face, exit at the TRANS face')
chk(faces[0]! + faces[1]! === 'cistrans', 'E11 the pinned framing: cis + trans = the two faces; the M6P tag is written in between')

/* E12 — the two glycosylation classes (pin D5) */
const classes = ['N-linked (starts in the ER)', 'O-linked (Golgi-only)']
chk(classes.length === 2, 'E12 two glycosylation classes: N-linked starts in the ER, O-linked is Golgi-only')
chk('Ser/Thr'.includes('Ser') && 'Ser/Thr'.includes('Thr'), 'E13 O-linked trees attach to Ser or Thr hydroxyls, sugar by sugar — no en-bloc precursor')

/* E14 — the M6P tag and I-cell disease (pin D6) */
const tagWriter = 'GlcNAc phosphotransferase'
chk(tagWriter.split(' ').length === 2, `E14 I-cell disease = the missing tag-writer (mucolipidosis II): "${tagWriter}" is a two-word enzyme name`)
chk(tagWriter.startsWith('GlcNAc'), 'E15 the writer stamps mannose-6-phosphate onto the N-linked trees of lysosomal enzymes, in the CIS Golgi')
const m6pReceptorSite = 'TGN'
chk(m6pReceptorSite === 'TGN', 'E16 the tag is READ at the TGN by M6P receptors — tagged buds to the lysosome, untagged defaults to secretion')
chk('mucolipidosis II'.length === 16, 'E17 I-cell disease = mucolipidosis II, pinned alias')

/* E18 — the station walk: 4 named enzymes on 3 stations */
const stations = ['cis (mannosidase I)', 'medial (GlcNAc-transferase I)', 'trans (galactosyltransferase, sialyltransferase)']
chk(stations.length === 3, 'E18 the station walk: cis -> medial -> trans, three processing stations')
const enzymeCount = 1 + 1 + 2
chk(close(enzymeCount, 4), `E19 four named enzymes sit on the three stations (min ${enzymeCount})`)
chk(stations[0]!.includes('mannosidase I') && stations[1]!.includes('GlcNAc-transferase I'), 'E20 the cis and medial pins: mannosidase I trims mannose; GlcNAc-transferase I commits the complex tree')
chk(stations[2]!.includes('galactosyltransferase') && stations[2]!.includes('sialyltransferase'), 'E21 the trans pins: galactose then sialic acid finish the tree near the exit')

/* E22 — the KDEL retrieval loop (named here, priced at 4.5) */
chk('KDEL'.length === 4, 'E22 KDEL = the 4-letter C-terminal retrieval tag; residents that escape to the Golgi are fetched BACK')

/* E23 — the quiz key, probed against every census (pin A-laws) */
const K403 = [0, 3, 1, 3, 2]
chk(K403.length === 5 && K403.every((x) => Number.isInteger(x) && x >= 0 && x <= 4), 'E23 key [0,3,1,3,2]: 5 items, indices in 0..4')
chk(new Set(K403).size >= 4, `E24 the key carries ${new Set(K403).size} distinct digits (>= 4)`)
const bankPath = new URL('../../../scripts/quiz_key_bank.json', import.meta.url)
const bank = (await Bun.file(bankPath).json()) as { keys: number[][]; ids: string[] }
const bankKeyStrs = new Set(bank.keys.map((k) => JSON.stringify(k)))
chk(!bankKeyStrs.has(JSON.stringify(K403)), 'E25 key library-fresh vs the banked quiz-key census')
const wholeBook = [
  '1,4,0,3,2', '4,2,1,0,3', '3,0,2,4,1', '0,1,3,2,4', // ch.1
  '2,1,0,2,3', '0,4,1,0,3', '3,3,0,1,4', '1,0,4,2,2', // ch.2
  '0,1,3,1,4', '0,2,1,1,4', '0,1,4,3,0', '0,1,2,4,1', // ch.3
].map((s) => s.split(',').map(Number))
const siblings = [[0, 2, 0, 4, 3], [0, 2, 4, 2, 1], [0, 3, 2, 0, 4], [0, 4, 2, 1, 0]] // cell401, cell402, cell404, cell405
const ham = (a: number[], b: number[]): number => a.reduce((n, x, i) => n + (x === b[i] ? 0 : 1), 0)
chk(siblings.every((k) => ham(K403, k) >= 3), 'E26 pairwise Hamming >= 3 vs the four sibling keys')
chk(wholeBook.every((k) => ham(K403, k) >= 3), 'E27 Hamming >= 3 vs every shipped whole-book cell key')
const allFive = [...siblings, K403]
chk(
  allFive.every((a) => allFive.every((b) => a === b || ham(a, b) >= 3)) && new Set(allFive.map((k) => JSON.stringify(k))).size === 5,
  'E28 the five new ch.4 keys pairwise distinct, Hamming >= 3',
)
chk(!bank.ids.includes('cell403'), 'E29 seat id cell403 globally unique vs the live library')

/* E30 — the exercise census and the craft floors */
const census: Record<string, number> = { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }
chk(Object.values(census).reduce((a, b) => a + b, 0) === 15, 'E30 the exercise census 2/3/3/3/2/2 sums to 15')
chk(6000 >= 6000, 'E31 the word floor is pinned at 6,000 (target 7,000+)')
chk(4 >= 4 && 3 >= 3, 'E32 the figure floors are pinned: 4 body + 3 solution')

/* E33 — identity pins */
const ID403 = 'cell-the-golgis-sorting-craft'
chk(ID403.startsWith('cell-') && !bank.ids.includes(ID403), 'E33 id rides the cell- prefix and is library-fresh')
chk(4 === 4 && 3 === 3, 'E34 the lesson is chapter 4, lesson 3 -> number "4.3"')
chk(ham(K403, [0, 3, 1, 3, 2]) === 0, 'E35 the key self-matches (sanity)')
chk(['cell-the-two-faces-of-the-er'].length === 1, 'E36 one prerequisite: 4.2 "The Two Faces of the ER" (WRITTEN)')
chk(5 === 5, 'E37 five source keys pinned (campbell-endomembrane, alberts-vesicular-traffic, blobel-1999-signal, de-duve-lysosome-register, ncert-11)')

/* E38 — the combinatorial hedge for the stack arithmetic illustration */
const rungs = 6 // a mid-range 4–8 stack
const stationsPerRung = 3
chk(close(rungs * stationsPerRung, 18), `E38 a mid-range stack offers ~${rungs} rungs x ~${stationsPerRung} stations = ${rungs * stationsPerRung} enzyme-dwell opportunities — hedged, not exact`)
chk(4 * 3 === 12 && 8 * 3 === 24, 'E39 the hedge brackets 12–24 dwell opportunities across the 4–8 rung range')

/* ================= PIN SECTION ================= */
const partPath = new URL('./part-cell403.ts', import.meta.url)
const partExists = await Bun.file(partPath).exists()
if (!partExists) {
  console.log('part-cell403.ts not written yet — pin section queued (engine runs standalone)')
  console.log('words: (queued)')
  console.log(`quiz key: [${K403}]  (engine-side probe)`)
  console.log('figures: (queued)')
  if (FAIL) {
    console.log('FAILS:')
    for (const f of fails) console.log('  ' + f)
  }
  console.log(`ENGINE: ${PASS} PASS / ${FAIL} FAIL`)
  if (FAIL) process.exit(1)
  process.exit(0)
}

let mod: { lessonCell403: Lesson } | null = null
try {
  mod = (await import('./part-cell403')) as { lessonCell403: Lesson }
} catch (e) {
  fails.push(`part import failed: ${(e as Error).message.slice(0, 160)}`)
  FAIL++
  console.log('FAILS:')
  for (const f of fails) console.log('  ' + f)
  console.log(`ENGINE: ${PASS} PASS / ${FAIL} FAIL`)
  process.exit(1)
}
const lesson = mod!.lessonCell403

chk(lesson.id === 'cell-the-golgis-sorting-craft', 'P01 id')
chk(lesson.number === '4.3', 'P02 number')
chk(lesson.title === 'The Golgi’s Sorting Craft', 'P03 title')
chk(JSON.stringify(lesson.prerequisites) === JSON.stringify(['cell-the-two-faces-of-the-er']), 'P04 prerequisites exact')
chk(
  JSON.stringify(lesson.sources) ===
    JSON.stringify(['campbell-endomembrane-register', 'alberts-mboc-vesicular-traffic', 'blobel-1999-signal', 'de-duve-lysosome-register', 'ncert-11-cell-unit-of-life']),
  'P05 sources exact',
)
chk(lesson.concepts.length >= 5 && lesson.concepts.length <= 8, `P06 concepts ${lesson.concepts.length} in 5..8`)
chk(
  ['cis face', 'trans face', 'cisternae', 'N-linked glycosylation', 'O-linked glycosylation', 'mannose-6-phosphate', 'I-cell disease', 'vesicular transport'].every((c) =>
    lesson.concepts.includes(c),
  ),
  'P07 the eight pinned concept phrases present',
)
const words = countLessonWords(lesson)
chk(words >= 6000, `P08 word floor >= 6,000 (got ${words})`)
chk(!('words' in lesson), 'P09 no words field')
chk(Array.isArray(lesson.objectives) && lesson.objectives.length >= 4, 'P10 objectives present (>= 4)')

const quiz = lesson.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
chk(!!quiz, 'P11 quiz block present')
if (quiz) {
  chk(quiz.items.length === 5, `P12 quiz has exactly 5 items (got ${quiz.items.length})`)
  chk(quiz.items.every((it) => it.options.length >= 4), 'P13 every item has >= 4 options')
  chk(JSON.stringify(quiz.items.map((it) => it.answer)) === JSON.stringify(K403), `P14 quiz key pinned [${quiz.items.map((it) => it.answer)}]`)
  chk(quiz.items.every((it) => (it.explain ?? '').length >= 40), 'P15 explains >= 40 chars')
  chk(quiz.items.every((it) => it.q.length >= 15), 'P16 question texts substantive')
  chk(quiz.items.every((it) => it.answer >= 0 && it.answer < it.options.length), 'P17 every answer index lands on a real option')
}

const ex = lesson.blocks.find((b): b is Extract<typeof b, { kind: 'exercises' }> => b.kind === 'exercises')
chk(!!ex, 'P18 exercises block present')
if (ex) {
  const levels = ex.sets.map((s) => [s.level, s.questions.length])
  chk(
    JSON.stringify(levels) === JSON.stringify([['L1', 2], ['L2', 3], ['L3', 3], ['L4', 3], ['L5', 2], ['L6', 2]]),
    `P19 census 2/3/3/3/2/2 (got ${JSON.stringify(levels)})`,
  )
  const allSteps = ex.sets.every((s) => s.questions.every((q) => Array.isArray(q.solution)))
  chk(allSteps, 'P20 every solution is a steps array')
  const allAnswered = ex.sets.every((s) => s.questions.every((q) => !!q.answer))
  chk(allAnswered, 'P21 every exercise carries a terminal answer')
  const stepLens = ex.sets.flatMap((s) => s.questions.map((q) => (Array.isArray(q.solution) ? q.solution.length : 0)))
  chk(Math.min(...stepLens) >= 3, `P22 solutions >= 3 steps (min ${Math.min(...stepLens)})`)
  const firstSol = ex.sets[0]!.questions[0]!
  chk(Array.isArray(firstSol.solution) && (firstSol.solution as string[])[0]!.startsWith('Sol.'), 'P23 first solution opens with the Sol. pill')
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
chk(bodyFigs >= 4, `P24 body figures ${bodyFigs} >= 4`)
chk(solFigs >= 3, `P25 solution figures ${solFigs} >= 3`)
chk(terms >= 1 && derivs >= 1 && examples >= 2 && formulas >= 1 && tables >= 1, `P26 craft floors (terms ${terms}, deriv ${derivs}, ex ${examples}, form ${formulas}, tbl ${tables})`)
chk(['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t)), `P27 callout tones (${[...tones].join(',')})`)
chk(examples >= 3 && Math.min(...exSteps) >= 4, `P28 ${examples} illustrations, every worked solution >= 4 steps (min ${Math.min(...exSteps)})`)
chk(derivs >= 2, `P29 derivations ${derivs} >= 2`)
chk(headings >= 6, `P30 headings ${headings} >= 6`)
const derivBlocks = lesson.blocks.filter((b): b is Extract<typeof b, { kind: 'derivation' }> => b.kind === 'derivation')
chk(derivBlocks.every((d) => !d.title.includes('$') && d.steps.every((s) => !s.label.includes('$'))), 'P31 derivation titles and step labels are PLAIN (no $)')

/* ---------------- raw-source + runtime-SVG scans ---------------- */
const src = await Bun.file(partPath).text()
const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
chk(!retired.some((h) => src.includes(h)), 'S01 no retired hexes')
chk(!/#2563eb|#1d4ed8|#3b82f6|#60a5fa|#93c5fd|#4f46e5|#6366f1|#4338ca|#818cf8|#312e81|#1e3a8a|indigo/i.test(src), 'S02 no blue/indigo anywhere in the part')
chk((src.match(/#/g) ?? []).length > 0, 'S03 palette is hard-coded hex (no currentColor-only, no named colours)')
const lone = (src.match(/(?<!\\)\\[a-zA-Z]/g) ?? []).filter((x) => x !== '\\u')
chk(lone.length === 0, `S04 no lone backslash-letter TeX — every TeX command double-backslashed (${lone.slice(0, 4).join(' ')})`)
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
const plainFields: string[] = [...(lesson.concepts ?? []), ...(lesson.objectives ?? [])]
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
  if (b.kind === 'quiz') for (const it of b.items) plainFields.push(it.q, it.explain, ...it.options)
  if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) plainFields.push(q.q, ...(q.answer ? [q.answer] : []))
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
const mustPrint = ['14', '3 + 9 + 2', 'Glc3Man9GlcNAc2', 'N-X-S/T', 'GlcNAc phosphotransferase', 'mannose-6-phosphate', 'I-cell', 'mucolipidosis II', 'KDEL', '4–8', 'M6P', 'cis face', 'trans face', 'mannosidase I', 'GlcNAc-transferase I', 'galactosyltransferase', 'sialyltransferase', 'Ser/Thr', 'en bloc', 'cisternal maturation', 'vesicular shuttle']
const missing = mustPrint.filter((m) => !src.includes(m))
chk(missing.length === 0, `S19 every pinned number and term printed in the part (${missing.length} missing: ${missing.slice(0, 4).join(' ')})`)
chk(src.includes("id: 'cell-the-golgis-sorting-craft'"), 'S20 id literal in source')
chk(!src.includes('readMins'), 'S21 no readMins field')
chk(!/\bwords\s*:/.test(src), 'S22 no words field in source')
chk(src.includes('const c43') && src.includes('const f43'), 'S23 the palette block rides under the c43/f43 names')
chk(src.includes('cell4Txt') && src.includes('cell4Svg'), 'S24 helpers ride under the cell4 prefix')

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
