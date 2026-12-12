/**
 * verify-cs-dld-ch10.ts — the chapter verifier for Digital Logic Design
 * ch.10 "The Synthesis and the Doorstep" + THE BOOK CLOSE, WHOLE-CHAPTER
 * OPEN-AND-CLOSE 3-of-3 (CS RUN 33, 2026-12-08). Re-reads the SHIPPED
 * chapter and closes the Z census:
 *   (Z1) the 3-of-3 shape + lesson metas (10.1..10.3)
 *   (Z2) quiz-key census: keys equal the pinned V-DLD101..103 tuples,
 *        pairwise distinct, disjoint from the banked tuples
 *   (Z3) word/figure floors, entity law, $ pairing, placeholders, shapes
 *   (Z4) pins spot-checks (shipped prose carries the engine's verdicts)
 *   (Z5) BOOK WIRING: the whole book complete (10/10, 52 lessons, zero
 *        planned lessons anywhere) + global id uniqueness
 * Run: bun run scripts/verify-cs-dld-ch10.ts   (exit 0 = ALL GREEN)
 */
import { chapter10 } from '../src/data/library/books/computer-science/digital-logic-design/ch-10'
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
  '10.1': [4, 2, 0, 4, 1],
  '10.2': [0, 4, 1, 3, 0],
  '10.3': [3, 1, 2, 4, 3],
}
const PINNED_TITLES: Record<string, string> = {
  '10.1': 'The Map: from Axioms to Data Paths',
  '10.2': 'The Craft Census',
  '10.3': 'The Doorstep: Register-Level Machines',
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

// ---------- Z1: the 3-of-3 shape + metas ----------
section('Z1-shape', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  ok(chapter10.status === 'complete', `status ${chapter10.status} !== complete (whole-chapter close)`)
  ok(chapter10.number === 10 && chapter10.slug === 'the-synthesis-and-the-doorstep', 'chapter number/slug')
  ok(chapter10.lessons.length === 3, `lessons ${chapter10.lessons.length} !== 3 (whole-chapter close)`)
  ok(chapter10.plannedLessons.length === 0, `plannedLessons ${chapter10.plannedLessons.length} !== 0`)
  const nums = chapter10.lessons.map((l) => l.number)
  ok(nums.join(',') === '10.1,10.2,10.3', `lesson numbers ${nums.join(',')} !== 10.1,10.2,10.3`)
  for (const l of chapter10.lessons) {
    ok(l.id.length > 0 && l.title === PINNED_TITLES[l.number], `lesson ${l.number} title ${l.title}`)
    ok(l.concepts.length >= 5, `lesson ${l.number} concepts ${l.concepts.length} < 5`)
    ok(l.objectives.length >= 4, `lesson ${l.number} objectives ${l.objectives.length} < 4`)
    ok(l.prerequisites.length >= 2, `lesson ${l.number} prerequisites < 2`)
    ok(l.sources.length >= 2, `lesson ${l.number} sources < 2 (REFERENCE-SCAN law)`)
    ok(l.sources.includes('cs-dld-mano-ch5'), `lesson ${l.number} source cs-dld-mano-ch5 missing`)
    ok(l.sources.includes('cs-dld-proglogic-census'), `lesson ${l.number} source cs-dld-proglogic-census missing`)
  }
})

// ---------- Z2: quiz-key census ----------
section('Z2-keys', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  const seen = new Map<string, string>()
  for (const l of chapter10.lessons) {
    const k = quizKey(l.blocks)
    ok(k.join(',') === PINNED[l.number].join(','), `lesson ${l.number} key [${k}] !== pinned V-DLD${l.number.replace('.', '')} [${PINNED[l.number]}]`)
    ok(!seen.has(k.join(',')), `key [${k}] duplicates another shipped ch.10 lesson`)
    seen.set(k.join(','), l.number)
  }
  // banked keys: DLD ch.1-9 + CF + OS (strict quiz-only scan; ch.10 excluded)
  const bankedFiles = [
    ...globSync('src/data/library/books/computer-science/digital-logic-design/ch-0[123456789].ts'),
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
  ok(banked.length === 134, `banked tuples ${banked.length} !== 134 (the ledger over ch.01..09 + CF + OS — honestly advanced from the close-time 92: the OS book's RUNS 34-42 added its ch.2-10 lessons to the shared ledger; DBMS is not in this scan's file set)`)
  for (const [k, num] of seen) ok(!bankedSet.has(k), `lesson ${num} key [${k}] collides with a banked lesson`)
})

// ---------- Z3: floors, figures, entity law ----------
section('Z3-quality', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  for (const l of chapter10.lessons) {
    const w = countLessonWords(l)
    ok(w >= 7000, `lesson ${l.number} words ${w} < floor 7000`)
    console.log(`  lesson ${l.number}: ${w} counted words (floor 7,000), figures ${figCount(l.blocks)}, exercises ${l.blocks.filter(b => b.kind === 'exercises').reduce((n, b) => n + (b as Extract<Block, { kind: 'exercises' }>).sets.reduce((s, st) => s + st.questions.length, 0), 0)}`)
    ok(figCount(l.blocks) >= 6, `lesson ${l.number} figures ${figCount(l.blocks)} < floor 6`)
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
  '10.1': [
    ['the book census', '52'],
    ['the postulates', 'P1'],
    ['the layer census', 'seven'],
    ['the timing law', '200'],
    ['the reading order', 'reading order'],
  ],
  '10.2': [
    ['the flagship cover', 'B′D′ + BD'],
    ['the punchline', '⊙'],
    ['the mod-6 census', 'mod-6'],
    ['the timing witness', '6.8'],
    ['the complement witness', 'discarded'],
  ],
  '10.3': [
    ['the register census', 'accumulator'],
    ['the fetch census', 'PC + 1'],
    ['the seven-transfer census', 'seven'],
    ['the control census', 'state'],
    ['the doorstep census', 'doorstep'],
  ],
}
section('Z4-pins', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  for (const l of chapter10.lessons) {
    const all = textsOf(l.blocks).join('\n')
    for (const [name, s] of PIN_SPOTS[l.number]) {
      ok(all.includes(s), `lesson ${l.number} pins: ${name} string "${s}" not found in shipped prose`)
    }
  }
})

// ---------- Z5: THE BOOK CLOSE + global id uniqueness ----------
section('Z5-bookclose', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  ok(digitalLogicDesign.title === 'Digital Logic Design', 'book title')
  ok(digitalLogicDesign.status === 'complete', `book status ${digitalLogicDesign.status} !== complete (THE BOOK CLOSES)`)
  ok(digitalLogicDesign.chapters.length === 10, `chapters ${digitalLogicDesign.chapters.length} !== 10`)
  for (const c of digitalLogicDesign.chapters) {
    ok(c.status === 'complete', `chapter ${c.number} status ${c.status} !== complete (the book is closed)`)
    ok(c.plannedLessons.length === 0, `chapter ${c.number} still carries ${c.plannedLessons.length} planned lessons`)
  }
  const total = digitalLogicDesign.chapters.reduce((n, c) => n + c.lessons.length, 0)
  ok(total === 52, `DLD book lessons ${total} !== 52 (49 + ch.10's three)`)
  const ch10 = digitalLogicDesign.chapters.find((c) => c.number === 10)!
  ok(ch10.lessons.map((l) => l.number).join(',') === '10.1,10.2,10.3', 'ch.10 lesson numbers')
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
console.log(`\nverify-cs-dld-ch10: ${totalPass}/${totalPass + totalFail} — ${totalFail === 0 ? 'ALL GREEN' : totalFail + ' FAILURES'}`)
if (totalFail > 0) process.exit(1)
