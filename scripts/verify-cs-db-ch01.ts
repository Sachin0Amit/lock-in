/**
 * verify-cs-db-ch01.ts — the chapter verifier for Database Management
 * Systems ch.1 'The Database Idea', the OPENING chapter of the CS shelf's
 * book #10, WHOLE-CHAPTER OPEN-AND-CLOSE 6-of-6 (CS RUN 43, 2026-12-09 —
 * the relaunched swarm after the sixth recycle; the bank survived
 * committed). Re-reads the SHIPPED chapter and closes the Z census:
 *   (Z1) the 6-of-6 shape + lesson metas (1.1..1.R)
 *   (Z2) quiz-key census: keys equal the pinned V-DB11..1R tuples,
 *        pairwise distinct, disjoint from the 137 banked tuples
 *        (OS ch.1-10 + CF + DLD)
 *   (Z3) word/figure floors, entity law, $ pairing, placeholders, shapes
 *   (Z4) pins spot-checks (shipped prose carries the engine's verdicts)
 *   (Z5) book wiring: ch.1 complete (6 lessons), the book in-progress
 *        (1 of 10 chapters, 34 lessons still planned), global id uniqueness
 * Run: bun run scripts/verify-cs-db-ch01.ts   (exit 0 = ALL GREEN)
 */
import { chapter1 } from '../src/data/library/books/computer-science/database-management-systems/ch-01'
import { databaseManagementSystems } from '../src/data/library/books/computer-science/database-management-systems/book'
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
  '1.1': [1, 2, 3, 0, 4],
  '1.2': [1, 4, 2, 3, 0],
  '1.3': [2, 0, 3, 4, 1],
  '1.4': [2, 1, 3, 0, 4],
  '1.5': [2, 1, 3, 4, 0],
  '1.R': [2, 3, 0, 1, 4],
}
const PINNED_TITLES: Record<string, string> = {
  '1.1': 'Why Files Stop Being Enough',
  '1.2': 'Schemas, Instances and Data Models',
  '1.3': 'The Three-Schema Architecture and Data Independence',
  '1.4': 'The Enhanced-Model Census: Temporal, Deductive, Spatial',
  '1.5': 'The Engine Census',
  '1.R': 'Unit 1 Completion Review',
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
  ok(chapter1.status === 'complete', `status ${chapter1.status} !== complete (whole-chapter close)`)
  ok(chapter1.number === 1 && chapter1.slug === 'the-database-idea', 'chapter number/slug')
  ok(chapter1.lessons.length === 6, `lessons ${chapter1.lessons.length} !== 6 (whole-chapter close)`)
  ok(chapter1.plannedLessons.length === 0, `plannedLessons ${chapter1.plannedLessons.length} !== 0`)
  const nums = chapter1.lessons.map((l) => l.number)
  ok(nums.join(',') === '1.1,1.2,1.3,1.4,1.5,1.R', `lesson numbers ${nums.join(',')} !== 1.1,1.2,1.3,1.4,1.5,1.R`)
  for (const l of chapter1.lessons) {
    ok(l.id.length > 0 && l.title === PINNED_TITLES[l.number], `lesson ${l.number} title ${l.title}`)
    ok(l.concepts.length >= 5, `lesson ${l.number} concepts ${l.concepts.length} < 5`)
    ok(l.objectives.length >= 4, `lesson ${l.number} objectives ${l.objectives.length} < 4`)
    ok(l.prerequisites.length >= (l.number === '1.1' ? 0 : 1), `lesson ${l.number} prerequisites < expected`)
    ok(l.sources.length >= 2, `lesson ${l.number} sources < 2 (REFERENCE-SCAN law)`)
    ok(l.sources.includes('cs-db-sks7e-ch1'), `lesson ${l.number} source missing cs-db-sks7e-ch1`)
    ok(l.sources.includes('cs-db-gate-s9'), `lesson ${l.number} source missing cs-db-gate-s9`)
  }
})

// ---------- Z2: quiz-key census ----------
section('Z2-keys', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  const seen = new Map<string, string>()
  for (const l of chapter1.lessons) {
    const k = quizKey(l.blocks)
    ok(k.join(',') === PINNED[l.number].join(','), `lesson ${l.number} key [${k}] !== pinned V-DB${l.number.replace('.', '')} [${PINNED[l.number]}]`)
    ok(!seen.has(k.join(',')), `key [${k}] duplicates another shipped ch.1 lesson`)
    seen.set(k.join(','), l.number)
  }
  // banked keys: OS ch.1-10 + CF + DLD (strict quiz-only scan; DBMS ch.1 excluded)
  const bankedFiles = [
    ...globSync('src/data/library/books/computer-science/operating-systems/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/computer-fundamentals/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/digital-logic-design/ch-*.ts'),
  ]
  const banked: string[] = []
  for (const f of bankedFiles) {
    const t = readFileSync(f, 'utf8')
    const answers = [...t.matchAll(/answer:\s*(\d)\s*,\s*explain:/g)].map((m) => m[1])
    for (let i = 0; i + 5 <= answers.length; i += 5) banked.push(answers.slice(i, i + 5).join(','))
  }
  const bankedSet = new Set(banked)
  ok(banked.length === 137, `banked tuples ${banked.length} !== 137 (the full regex-visible ledger over OS ch.1-10 + CF + DLD)`)
  for (const [k, num] of seen) ok(!bankedSet.has(k), `lesson ${num} key [${k}] collides with a banked lesson`)
})

// ---------- Z3: floors, figures, entity law ----------
section('Z3-quality', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  for (const l of chapter1.lessons) {
    const w = countLessonWords(l)
    const figFloor = l.number === '1.R' ? 4 : 5
    const exFloor = l.number === '1.R' ? 10 : 5
    ok(w >= 7000, `lesson ${l.number} words ${w} < floor 7000`)
    console.log(`  lesson ${l.number}: ${w} counted words (floor 7,000), figures ${figCount(l.blocks)}, exercises ${l.blocks.filter(b => b.kind === 'exercises').reduce((n, b) => n + (b as Extract<Block, { kind: 'exercises' }>).sets.reduce((s, st) => s + st.questions.length, 0), 0)}`)
    ok(figCount(l.blocks) >= figFloor, `lesson ${l.number} figures ${figCount(l.blocks)} < floor ${figFloor}`)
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
    ok(ex.reduce((n, b) => n + b.sets.reduce((s, st) => s + st.questions.length, 0), 0) >= exFloor, `lesson ${l.number} exercise count < ${exFloor}`)
    ex.forEach((b) => b.sets.forEach((st) => st.questions.forEach((q, j) => ok(q.solution.length >= 4, `lesson ${l.number} exercise ${st.level}#${j} solution shorter than 4 steps`))))
  }
})

// ---------- Z4: pins spot-checks (the engine's verdicts ship) ----------
const PIN_SPOTS: Record<string, [string, string][]> = {
  '1.1': [
    ['the two-file roster', 'payroll.txt'],
    ['the second file', 'benefits.txt'],
    ['the roster size', '12 rows'],
    ['the redundancy priced', '6 duplicated'],
    ['the anomaly census', 'd = 2'],
    ['the file-problem census', 'isolation'],
  ],
  '1.2': [
    ['the instructor relation', 'instructor'],
    ['the fourth column', 'dept_name'],
    ['the contract', 'schema'],
    ['the moment census', 't_1'],
    ['the later moment', 't_2'],
  ],
  '1.3': [
    ['the levels census', 'external'],
    ['the middle level', 'conceptual'],
    ['the bottom level', 'internal'],
    ['the two shields', 'independence'],
    ['the language census', 'DDL'],
    ['the other half', 'DML'],
  ],
  '1.4': [
    ['the temporal honesty', 'valid'],
    ['the deductive family', 'deductive'],
    ['the spatial family', 'spatial'],
    ['the NoSQL trade', 'eventual'],
    ['the multimedia ground', 'multimedia'],
    ['the mobile family', 'mobile'],
  ],
  '1.5': [
    ['the engine census', 'storage manager'],
    ['the second component', 'query processor'],
    ['the third component', 'transaction manager'],
    ['the storage sub-census', 'buffer manager'],
    ['the optimizer', 'optimizer'],
    ['the architecture census', 'three-tier'],
  ],
  '1.R': [
    ['the unit census', '12 rows'],
    ['the contract seat', 'instructor'],
    ['the ladder seat', 'independence'],
    ['the engine seat', '4 / 3 / 3'],
    ['the review law', 'bloodline'],
    ['the next door', 'doorstep'],
  ],
}
section('Z4-pins', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  for (const l of chapter1.lessons) {
    const all = textsOf(l.blocks).join('\n')
    for (const [name, s] of PIN_SPOTS[l.number]) {
      ok(all.includes(s), `lesson ${l.number} pins: ${name} string "${s}" not found in shipped prose`)
    }
  }
})

// ---------- Z5: book wiring + the book opening + global id uniqueness ----------
section('Z5-wiring', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  ok(databaseManagementSystems.title === 'Database Management Systems', 'book title')
  ok(databaseManagementSystems.status === 'in-progress', `book status ${databaseManagementSystems.status} !== in-progress (ch.1 of 10 shipped)`)
  const ch1 = databaseManagementSystems.chapters.find((c) => c.number === 1)
  ok(ch1 !== undefined, 'chapter 1 not in book')
  ok(ch1!.status === 'complete', 'book-level ch.1 status (whole-chapter close)')
  ok(ch1!.lessons.length === 6, `book-level ch.1 lessons ${ch1!.lessons.length} !== 6 (6 of 6)`)
  ok(ch1!.plannedLessons.length === 0, 'book-level ch.1 plannedLessons (none remaining)')
  ok(databaseManagementSystems.chapters.length === 10, 'the book keeps its 10-chapter plan')
  const stillPlanned = databaseManagementSystems.chapters.filter((c) => c.status === 'planned')
  ok(stillPlanned.length === 8, `${stillPlanned.length} chapters still planned (expected 8: ch.3-10 — advanced at the RUN 44 close, ch.2 shipped)`)
  const remaining = databaseManagementSystems.chapters.reduce((n, c) => n + (c.plannedLessons?.length ?? 0), 0)
  ok(remaining === 30, `remaining planned lessons ${remaining} !== 30 (the 42-lesson plan: 40 original + the banked ch.1 and ch.2 review appends, minus the twelve shipped — advanced at the RUN 44 close)`)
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
console.log(`\nverify-cs-db-ch01: ${totalPass}/${totalPass + totalFail} — ${totalFail === 0 ? 'ALL GREEN' : totalFail + ' FAILURES'}`)
if (totalFail > 0) process.exit(1)
