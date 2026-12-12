/**
 * verify-cs-dld-ch07.ts — the chapter verifier for Digital Logic Design
 * ch.7 "Registers, Counters and the Memory Unit", WHOLE-CHAPTER
 * OPEN-AND-CLOSE 6-of-6 (CS RUN 30, 2026-12-08). Re-reads the SHIPPED
 * chapter and closes the Z census:
 *   (Z1) the 6-of-6 shape + lesson metas (7.1..7.R)
 *   (Z2) quiz-key census: keys equal the pinned V-DLD71..7R tuples,
 *        pairwise distinct, disjoint from the banked tuples
 *   (Z3) word/figure floors, entity law, $ pairing, placeholders, shapes
 *   (Z4) pins spot-checks (shipped prose carries the engine's verdicts)
 *   (Z5) book wiring: complete status/plannedLessons [] + global id uniqueness
 * Run: bun run scripts/verify-cs-dld-ch07.ts   (exit 0 = ALL GREEN)
 */
import { chapter7 } from '../src/data/library/books/computer-science/digital-logic-design/ch-07'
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
  '7.1': [1, 3, 0, 4, 2],
  '7.2': [4, 0, 1, 3, 2],
  '7.3': [0, 2, 4, 3, 1],
  '7.4': [3, 1, 4, 0, 2],
  '7.5': [2, 3, 1, 4, 0],
  '7.R': [4, 2, 3, 0, 1],
}
const PINNED_TITLES: Record<string, string> = {
  '7.1': 'The Register Family and Shift Registers',
  '7.2': 'Counters: Ripple versus Synchronous',
  '7.3': 'The Memory Unit at Logic Level',
  '7.4': 'Register-Transfer: the Machine Language of Design',
  '7.5': 'Modulo-n counter: a timing example',
  '7.R': 'Unit 7 Completion Review',
}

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
  ok(chapter7.status === 'complete', `status ${chapter7.status} !== complete (whole-chapter close)`)
  ok(chapter7.number === 7 && chapter7.slug === 'registers-counters-memory', 'chapter number/slug')
  ok(chapter7.lessons.length === 6, `lessons ${chapter7.lessons.length} !== 6 (whole-chapter close)`)
  ok(chapter7.plannedLessons.length === 0, `plannedLessons ${chapter7.plannedLessons.length} !== 0`)
  const nums = chapter7.lessons.map((l) => l.number)
  ok(nums.join(',') === '7.1,7.2,7.3,7.4,7.5,7.R', `lesson numbers ${nums.join(',')} !== 7.1,7.2,7.3,7.4,7.5,7.R`)
  for (const l of chapter7.lessons) {
    ok(l.id.length > 0 && l.title === PINNED_TITLES[l.number], `lesson ${l.number} title ${l.title}`)
    ok(l.concepts.length >= 5, `lesson ${l.number} concepts ${l.concepts.length} < 5`)
    ok(l.objectives.length >= 4, `lesson ${l.number} objectives ${l.objectives.length} < 4`)
    ok(l.prerequisites.length >= 2, `lesson ${l.number} prerequisites < 2`)
    ok(l.sources.length >= 2, `lesson ${l.number} sources < 2 (REFERENCE-SCAN law)`)
    ok(l.sources.includes('cs-dld-mano-ch7'), `lesson ${l.number} source cs-dld-mano-ch7 (real book) missing`)
  }
})

// ---------- Z2: quiz-key census ----------
section('Z2-keys', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  const seen = new Map<string, string>()
  for (const l of chapter7.lessons) {
    const k = quizKey(l.blocks)
    ok(k.join(',') === PINNED[l.number].join(','), `lesson ${l.number} key [${k}] !== pinned V-DLD${l.number.replace('.', '')} [${PINNED[l.number]}]`)
    ok(!seen.has(k.join(',')), `key [${k}] duplicates another shipped ch.7 lesson`)
    seen.set(k.join(','), l.number)
  }
  // banked keys: DLD ch.1-6 + CF + OS (strict quiz-only scan; ch.7 excluded)
  const bankedFiles = [
    ...globSync('src/data/library/books/computer-science/digital-logic-design/ch-0[123456].ts'),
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
  ok(banked.length === 120, `banked tuples ${banked.length} !== 120 (the ledger, honestly advanced from the close-time 78)`)
  for (const [k, num] of seen) ok(!bankedSet.has(k), `lesson ${num} key [${k}] collides with a banked lesson`)
})

// ---------- Z3: floors, figures, entity law ----------
section('Z3-quality', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  for (const l of chapter7.lessons) {
    const w = countLessonWords(l)
    const floor = l.number === '7.R' ? 5 : 6
    ok(w >= 7300, `lesson ${l.number} words ${w} < floor 7300`)
    console.log(`  lesson ${l.number}: ${w} counted words (floor 7,300), figures ${figCount(l.blocks)}, exercises ${l.blocks.filter(b => b.kind === 'exercises').reduce((n, b) => n + (b as Extract<Block, { kind: 'exercises' }>).sets.reduce((s, st) => s + st.questions.length, 0), 0)}`)
    ok(figCount(l.blocks) >= floor, `lesson ${l.number} figures ${figCount(l.blocks)} < floor ${floor}`)
    const texts = textsOf(l.blocks)
    const bad = texts.filter((t) => /&#|&lt;|&gt;|&quot;|&amp;/.test(t))
    ok(bad.length === 0, `lesson ${l.number} has ${bad.length} entity-bearing text fields (first: ${bad[0]?.slice(0, 60)})`)
    const unp = texts.filter((t) => ((t.match(/\$/g) ?? []).length % 2) !== 0)
    ok(unp.length === 0, `lesson ${l.number} has ${unp.length} unpaired-$ fields`)
    const ph = texts.filter((t) => /TODO|FIXME|XXX|【|\\u/.test(t))
    ok(ph.length === 0, `lesson ${l.number} has placeholders`)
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
  '7.1': [
    ['the shift trace witness', '0000 → 1000 → 1100 → 0110 → 1011'],
    ['the parallel-load witness', '1011'],
    ['the serial-adder overflow', '1011 + 0110'],
    ['the serial-adder flagship', '1010'],
    ['the load law', 'L'],
  ],
  '7.2': [
    ['the four-fall witness', '0111 \\to 1000'],
    ['the ripple timing law', '200 ns'],
    ['the synchronous timing', '70 ns'],
    ['the self-correction route', '12 \\to 13 \\to 4'],
    ['the D-quartet flagship', "Q_3Q_0' + Q_2Q_1Q_0"],
  ],
  '7.3': [
    ['the expansion ledger', '131,072'],
    ['the address split', '14 = 12 + 2'],
    ['the coincident-current law', 'I/2'],
    ['the 4x3 flagship', '110'],
    ['the cell census', '8'],
  ],
  '7.4': [
    ['the subtraction route', '10011'],
    ['the truncation witness', '10100'],
    ['the circulate-left', '0111'],
    ['the circulate-right', '1101'],
    ['the doubling', '1010'],
  ],
  '7.5': [
    ['the Johnson walk', '0000 \\to 1000 \\to 1100 \\to 1110 \\to 1111 \\to 0111 \\to 0011 \\to 0001'],
    ['the odd-n trap', '010 \\leftrightarrow 101'],
    ['the frequency ladder', 'f/16'],
    ['the ring trace', '1000 \\to 0100 \\to 0010 \\to 0001'],
    ['the duty law', '25%'],
  ],
  '7.R': [
    ['the census bar', 'five seats'],
    ['the concept map', 'flip-flop'],
    ['the bloodlines', 'bloodline'],
    ['the doorstep', 'Asynchronous'],
    ['the GATE radar', 'GATE'],
  ],
}
section('Z4-pins', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  for (const l of chapter7.lessons) {
    const all = textsOf(l.blocks).join('\n')
    for (const [name, s] of PIN_SPOTS[l.number]) {
      ok(all.includes(s), `lesson ${l.number} pins: ${name} string "${s}" not found in shipped prose`)
    }
  }
})

// ---------- Z5: book wiring + regression + global id uniqueness ----------
section('Z5-wiring', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  ok(digitalLogicDesign.title === 'Digital Logic Design', 'book title')
  const ch7 = digitalLogicDesign.chapters.find((c) => c.number === 7)
  ok(ch7 !== undefined, 'chapter 7 not in book')
  ok(ch7!.status === 'complete', 'book-level ch.7 status (whole-chapter close)')
  ok(ch7!.lessons.length === 6, 'book-level ch.7 lessons (6 of 6)')
  ok(ch7!.plannedLessons.length === 0, 'book-level ch.7 plannedLessons (none remaining)')
  const ch6 = digitalLogicDesign.chapters.find((c) => c.number === 6)
  ok(ch6 !== undefined && ch6!.status === 'complete' && ch6!.lessons.length === 5, 'ch.6 still complete 5/5 after wiring')
  const ch8 = digitalLogicDesign.chapters.find((c) => c.number === 8)
  ok(ch8 !== undefined && ch8!.status === 'complete' && ch8!.lessons.length === 4, 'ch.8 complete 4/4 (closed by RUN 31; the never-start rule held through its own close)')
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
console.log(`\nverify-cs-dld-ch07: ${totalPass}/${totalPass + totalFail} — ${totalFail === 0 ? 'ALL GREEN' : totalFail + ' FAILURES'}`)
if (totalFail > 0) process.exit(1)
