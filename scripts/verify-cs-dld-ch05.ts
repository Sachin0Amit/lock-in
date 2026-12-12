/**
 * verify-cs-dld-ch05.ts — the chapter verifier for Digital Logic Design
 * ch.5 "Combinational MSI and LSI Blocks", WHOLE-CHAPTER CLOSE 6-of-6 (CS
 * RUN 28, 2026-12-07: 5.1 shipped RUN 26; 5.3, 5.4 RUN 27; this run wired
 * 5.2/5.5 from banked part-a + staged parts and authored 5.R whole).
 * This file re-reads the SHIPPED chapter and closes the Z census:
 *   (Z1) the 6-of-6 shape + lesson metas (5.1..5.R)
 *   (Z2) quiz-key census: keys equal the pinned V-DLD51..5R tuples,
 *        pairwise distinct, disjoint from the banked tuples
 *   (Z3) word/figure floors, entity law, $ pairing, placeholders, shapes
 *   (Z4) pins spot-checks (shipped prose carries the engine's verdicts)
 *   (Z5) book wiring: complete status/plannedLessons [] + global id uniqueness
 * Run: bun run scripts/verify-cs-dld-ch05.ts   (exit 0 = ALL GREEN)
 */
import { chapter5 } from '../src/data/library/books/computer-science/digital-logic-design/ch-05'
import { digitalLogicDesign } from '../src/data/library/books/computer-science/digital-logic-design/book'
import { countLessonWords, type Block, type Lesson } from '../src/data/library/types'
import { readFileSync, globSync } from 'node:fs'

export {}

type R = { id: string; pass: number; fail: number }
const results: R[] = []
function section(id: string, fn: () => void) {
  const r: R = { id, pass: 0, fail: 0 }
  results.push(r)
  const ok = (cond: boolean, msg: string) => { if (cond) { r.pass++ } else { r.fail++; console.log(`  FAIL[${id}] ${msg}`) } }
  ;(globalThis as any).__ok = ok
  fn()
  console.log(`${r.fail === 0 ? 'ok  ' : 'FAIL'} ${id}: ${r.pass} pass, ${r.fail} fail`)
}

const PINNED: Record<string, number[]> = {
  '5.1': [1, 0, 3, 2, 4],
  '5.2': [4, 1, 0, 2, 3],
  '5.3': [2, 0, 4, 1, 3],
  '5.4': [2, 4, 1, 3, 0],
  '5.5': [3, 2, 1, 4, 0],
  '5.R': [4, 2, 1, 3, 0],
}
const PINNED_TITLES: Record<string, string> = {
  '5.1': 'Decoders and Encoders',
  '5.2': 'Multiplexers: the Data Selector',
  '5.3': 'Magnitude Comparators and Decimal Adders',
  '5.4': 'ROM and PLA: Logic as Memory',
  '5.5': 'Combinational Functions Available as ICs',
  '5.R': 'Unit 5 Completion Review',
}
const PLANNED: string[] = []

function textsOf(blocks: Block[]): string[] {
  const out: string[] = []
  const push = (s: string | undefined) => { if (s !== undefined) out.push(s) }
  for (const b of blocks) {
    switch (b.kind) {
      case 'para': case 'heading': push(b.text); break
      case 'callout': push(b.title); push(b.text); break
      case 'terms': b.items.forEach((t) => { push(t.term); push(t.def) }); break
      case 'equation': push(b.note); break
      case 'derivation': push(b.title); push(b.statement); b.steps.forEach((s) => { push(s.label); push(s.formula); push(s.explanation) }); push(b.result); break
      case 'example': push(b.title); b.steps.forEach((s) => push(s)); push(b.answer); break
      case 'figure': push(b.caption); break
      case 'table': push(b.caption); b.head.forEach((h) => push(h)); b.rows.forEach((r) => r.forEach((c) => push(c))); break
      case 'list': b.items.forEach((s) => push(s)); break
      case 'quiz': b.items.forEach((it) => { push(it.q); it.options.forEach((o) => push(o)); push(it.explain) }); break
      case 'exercises': b.sets.forEach((st) => st.questions.forEach((q) => { push(q.q); push(q.answer); q.solution.forEach((s) => push(s)); (q.figures ?? []).forEach((f) => push(f.caption)) })); break
      case 'formula': push(b.name); push(b.note); break
      case 'algorithm': push(b.title); push(b.note); break
    }
  }
  return out
}
function figCount(blocks: Block[]): number {
  let n = 0
  for (const b of blocks) {
    if (b.kind === 'figure') n++
    if (b.kind === 'exercises') b.sets.forEach((st) => st.questions.forEach((q) => { n += (q.figures ?? []).length }))
    if (b.kind === 'example') n += (b.figures ?? []).length
  }
  return n
}
function quizKey(blocks: Block[]): number[] {
  const quizzes = blocks.filter((b): b is Extract<Block, { kind: 'quiz' }> => b.kind === 'quiz')
  if (quizzes.length !== 1) return [-1]
  return quizzes[0].items.map((it) => it.answer)
}

// ---------- Z1: the 6-of-6 shape + metas ----------
section('Z1-shape', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  ok(chapter5.status === 'complete', `status ${chapter5.status} !== complete (whole-chapter close)`)
  ok(chapter5.number === 5 && chapter5.slug === 'msi-and-lsi-blocks', 'chapter number/slug')
  ok(chapter5.lessons.length === 6, `lessons ${chapter5.lessons.length} !== 6 (whole-chapter close)`)
  ok(chapter5.plannedLessons.length === 0, `plannedLessons ${chapter5.plannedLessons.length} !== 0`)
  ok(chapter5.plannedLessons.join('|') === PLANNED.join('|'), `plannedLessons ${chapter5.plannedLessons.join('|')}`)
  const nums = chapter5.lessons.map((l) => l.number)
  ok(nums.join(',') === '5.1,5.2,5.3,5.4,5.5,5.R', `lesson numbers ${nums.join(',')} !== 5.1,5.2,5.3,5.4,5.5,5.R`)
  for (const l of chapter5.lessons) {
    ok(l.id.length > 0 && l.title === PINNED_TITLES[l.number], `lesson ${l.number} title ${l.title}`)
    ok(l.concepts.length >= 5, `lesson ${l.number} concepts ${l.concepts.length} < 5`)
    ok(l.objectives.length >= 4, `lesson ${l.number} objectives ${l.objectives.length} < 4`)
    ok(l.prerequisites.length >= 2, `lesson ${l.number} prerequisites < 2`)
    ok(l.sources.length >= 2, `lesson ${l.number} sources < 2 (REFERENCE-SCAN law)`)
    ok(l.sources.includes('cs-dld-mano-ch5'), `lesson ${l.number} source cs-dld-mano-ch5 (real book) missing`)
  }
})

// ---------- Z2: quiz-key census ----------
section('Z2-keys', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  const seen = new Map<string, string>()
  for (const l of chapter5.lessons) {
    const k = quizKey(l.blocks)
    ok(k.join(',') === PINNED[l.number].join(','), `lesson ${l.number} key [${k}] !== pinned V-DLD${l.number.replace('.', '')} [${PINNED[l.number]}]`)
    ok(!seen.has(k.join(',')), `key [${k}] duplicates another shipped ch.5 lesson`)
    seen.set(k.join(','), l.number)
  }
  // banked keys: DLD ch.1-4 + CF + OS ch.* (strict quiz-only scan)
  const bankedFiles = [
    ...globSync('src/data/library/books/computer-science/digital-logic-design/ch-0[1234].ts'),
    ...globSync('src/data/library/books/computer-science/computer-fundamentals/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/operating-systems/ch-*.ts'),
  ]
  const banked: string[] = []
  for (const f of bankedFiles) {
    const t = readFileSync(f, 'utf8')
    const answers = [...t.matchAll(/answer:\s*(\d)\s*,\s*explain:/g)].map((m) => m[1])
    for (let i = 0; i + 5 <= answers.length; i += 5) banked.push(answers.slice(i, i + 5).join(','))
  }
  const bankedSet = new Set(banked)
  ok(banked.length === 109, `banked tuples ${banked.length} !== 109 (the ledger, honestly advanced from the close-time 67)`) // ch-05 is NOT banked (it is the shipped census under test)
  for (const [k, num] of seen) ok(!bankedSet.has(k), `lesson ${num} key [${k}] collides with a banked lesson`)
})

// ---------- Z3: floors, figures, entity law ----------
section('Z3-quality', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  for (const l of chapter5.lessons) {
    const w = countLessonWords(l)
    ok(w >= 7300, `lesson ${l.number} words ${w} < floor 7300`)
    console.log(`  lesson ${l.number}: ${w} counted words (floor 7,300), figures ${figCount(l.blocks)}, exercises ${l.blocks.filter(b => b.kind === 'exercises').reduce((n, b) => n + (b as Extract<Block, { kind: 'exercises' }>).sets.reduce((s, st) => s + st.questions.length, 0), 0)}`)
    ok(figCount(l.blocks) >= 6, `lesson ${l.number} figures ${figCount(l.blocks)} < floor 6`)
    const texts = textsOf(l.blocks)
    const bad = texts.filter((t) => /&#|&lt;|&gt;|&quot;|&amp;/.test(t))
    ok(bad.length === 0, `lesson ${l.number} has ${bad.length} entity-bearing text fields (first: ${bad[0]?.slice(0, 60)})`)
    const unp = texts.filter((t) => ((t.match(/\$/g) ?? []).length % 2) !== 0)
    ok(unp.length === 0, `lesson ${l.number} has ${unp.length} unpaired-$ fields`)
    const ph = texts.filter((t) => /TODO|FIXME|XXX|【|\\u/.test(t))
    ok(ph.length === 0, `lesson ${l.number} has placeholders`)
    // amendment 15: carets inside $...$ KaTeX spans are legal.
    // amendment 16: derivation step formulas render via <Math tex={step.formula}>
    // (blocks.tsx) — their carets are KaTeX superscripts too, never literal —
    // precedent: ch-01 ships seven caret formulas, verifier green.
    const caretExempt = new Set<string>()
    for (const b of l.blocks) if (b.kind === 'derivation') b.steps.forEach((s) => { if (s.formula !== undefined) caretExempt.add(s.formula) })
    const caret = texts
      .filter((t) => !caretExempt.has(t))
      .map((t) => t.replace(/\$[^$]*\$/g, ''))
      .filter((t) => /\^/.test(t))
    ok(caret.length === 0, `lesson ${l.number} has ${caret.length} caret-power fields outside KaTeX (superscript law)`)
    const quizzes = l.blocks.filter((b): b is Extract<Block, { kind: 'quiz' }> => b.kind === 'quiz')
    ok(quizzes.length === 1 && quizzes[0].items.length === 5, `lesson ${l.number} quiz shape`)
    quizzes[0].items.forEach((it, j) => ok(it.options.length === 5 && it.answer >= 0 && it.answer <= 4, `lesson ${l.number} quiz q${j} shape`))
    const ex = l.blocks.filter((b): b is Extract<Block, { kind: 'exercises' }> => b.kind === 'exercises')
    ok(ex.reduce((n, b) => n + b.sets.reduce((s, st) => s + st.questions.length, 0), 0) >= 5, `lesson ${l.number} exercise count < 5`)
    ex.forEach((b) => b.sets.forEach((st) => st.questions.forEach((q, j) => ok(q.solution.length >= 4, `lesson ${l.number} exercise ${st.level}#${j} solution shorter than 4 steps`))))
  }
})

// ---------- Z4: pins spot-checks (the engine's verdicts ship) ----------
const PIN_SPOTS: Record<string, [string, string][]> = {
  '5.1': [
    ['two-literal wins D8/D9', 'wz′'],
    ['one-hot census', 'one-hot on all 8 rows'],
    ['priority derivation result', 'the priority discipline in two product terms'],
    ['demux equivalence', 'a demultiplexer is EXACTLY a decoder whose enable input carries the data'],
    ['guard absorption identity', 'A + A′B = A + B'],
  ],
  '5.2': [
    ['the structural identity', 'decoder with the OR gate already wired in'],
    ['the data word law', 'the data word IS the minterm list'],
    ['the flagship data word', '[1,1,0,1,0,0,1,0]'],
    ['the residual word', '[1, z, 0, z'],
    ['the size law', 'one doubling handed back'],
    ['the quad E/S law', 'the pinned E/S law'],
    ['the 74157-class fact', '74157-class'],
  ],
  '5.3': [
    ['1-bit cell exactly-one law', 'exactly one verdict high per row'],
    ['4-bit identity census', '256'],
    ['BCD correction rule', 'Z₈Z₄ + Z₈Z₂'],
    ['correction census', 'all 200 rows'],
    ['digit-serial trace 47+35', '82'],
    ['double-carry trace 59+78', '137'],
    ['one-package BCD adder', '82S83'],
  ],
  '5.4': [
    ['logic-as-memory definition', 'a truth table you can purchase'],
    ['sizing trio row', '$32 \\times 8 = 256$ bits'],
    ['eight-word census start', '000'],
    ['two-costumes agreement', '8/8'],
    ['PLA pair product terms', 'four'],
    ['82S100 census', '16 inputs × 48 product terms × 8 outputs'],
  ],
  '5.5': [
    ['the classical table count', '512'],
    ['the delay model honesty', 'model arithmetic, not a datasheet'],
    ['the C2 expansion', 'C_2 = G_1 + P_1G_0 + P_1P_0C_0'],
    ['the CLA equivalence census', 'all 256 census rows'],
    ['the excess-3 wiring', 'the constant 0011'],
    ['the composition law', 'catalogue parts compose into catalogue parts'],
    ['the sixteen-bit chain', 'four hand-offs'],
    ['the package census row', '82S100'],
  ],
  '5.R': [
    ['the census bar', 'five seats, five engine verdicts'],
    ['the census walkthrough', 'five seats, five flagships'],
    ['the ROM census spot', '000 \\to 0000 \\ldots 111 \\to 1001'],
    ['the BCD trace spot', '47+35 = 82'],
    ['the PLA sharing spot', 'four shared product terms'],
    ['the self-test census', 'ten questions'],
    ['the spaced-repetition split', 'two forgettables'],
  ],
}
section('Z4-pins', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  for (const l of chapter5.lessons) {
    const all = textsOf(l.blocks).join('\n')
    for (const [name, s] of PIN_SPOTS[l.number]) {
      ok(all.includes(s), `lesson ${l.number} pins: ${name} string "${s}" not found in shipped prose`)
    }
  }
})

// ---------- Z5: book wiring + global id uniqueness ----------
section('Z5-wiring', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  ok(digitalLogicDesign.title === 'Digital Logic Design', 'book title')
  const ch5 = digitalLogicDesign.chapters.find((c) => c.number === 5)
  ok(ch5 !== undefined, 'chapter 5 not in book')
  ok(ch5!.status === 'complete', 'book-level ch.5 status (whole-chapter close)')
  ok(ch5!.lessons.length === 6, 'book-level ch.5 lessons (6 of 6)')
  ok(ch5!.plannedLessons.length === 0, 'book-level ch.5 plannedLessons (none remaining)')
  const ch4 = digitalLogicDesign.chapters.find((c) => c.number === 4)
  ok(ch4 !== undefined && ch4!.status === 'complete' && ch4!.lessons.length === 6, 'ch.4 still complete 6/6 after wiring')
  const total = digitalLogicDesign.chapters.reduce((n, c) => n + c.lessons.length, 0)
  ok(total === 52, `DLD book lessons ${total} !== 52 (the book's final census, honestly advanced from the close-time 45)`)
  // global id uniqueness across the whole library barrel
  const files = globSync('src/data/library/books/**/ch-*.ts')
  const ids = new Map<string, string>()
  let dup = 0
  for (const f of files) {
    const t = readFileSync(f, 'utf8')
    for (const m of t.matchAll(/^\s{2}id: '([a-z0-9-]+)',$/gm)) {
      if (ids.has(m[1])) { dup++; console.log(`  dup id ${m[1]}: ${ids.get(m[1])} vs ${f}`) }
      ids.set(m[1], f)
    }
  }
  ok(dup === 0, `${dup} duplicate lesson ids across the library`)
  console.log(`  library census: ${ids.size} lesson ids across ${files.length} chapter files`)
})

// ---------- verdict ----------
const totalFail = results.reduce((n, r) => n + r.fail, 0)
const totalPass = results.reduce((n, r) => n + r.pass, 0)
console.log(`\nverify-cs-dld-ch05: ${totalPass}/${totalPass + totalFail} — ${totalFail === 0 ? 'ALL GREEN' : totalFail + ' FAILURES'}`)
if (totalFail > 0) process.exit(1)
