/**
 * verify-cs-db-ch02.ts — the chapter verifier for Database Management
 * Systems ch.2 'The Relational Model', the book's SPINE chapter,
 * WHOLE-CHAPTER CLOSE 6-of-6 (CS RUN 44, 2026-12-10 — the swarm authored
 * against the banked specs + pins after the whole-library palette
 * migration; one chapter-world roster repair at the WIP source: seat
 * 21's Gulaal row reconciled to the pinned (m3, Ravan, drama, 12-02)).
 * Re-reads the SHIPPED chapter and closes the Z census:
 *   (Z1) the 6-of-6 shape + lesson metas (2.1..2.R)
 *   (Z2) quiz-key census: keys equal the pinned V-DB21..2R tuples,
 *        pairwise distinct, disjoint from the 143 banked tuples
 *        (OS ch.1-10 + CF + DLD + DBMS ch.1)
 *   (Z3) word/figure floors, entity law, $ pairing, placeholders, shapes
 *   (Z4) pins spot-checks (shipped prose carries the engine's verdicts)
 *   (Z5) book wiring: ch.2 complete (6 lessons), the book in-progress
 *        (2 of 10 chapters, 30 lessons still planned), global id
 *        uniqueness
 * Run: bun run scripts/verify-cs-db-ch02.ts   (exit 0 = ALL GREEN)
 */
import { chapter2 } from '../src/data/library/books/computer-science/database-management-systems/ch-02'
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
  '2.1': [2, 3, 4, 0, 1],
  '2.2': [2, 3, 4, 1, 0],
  '2.3': [3, 1, 0, 4, 2],
  '2.4': [3, 1, 2, 0, 4],
  '2.5': [4, 1, 2, 3, 0],
  '2.R': [3, 1, 2, 4, 0],
}
const PINNED_TITLES: Record<string, string> = {
  '2.1': 'Relations, Tuples and Keys',
  '2.2': 'The Relational Algebra, Proved',
  '2.3': 'Relational Calculus: the Tuple and Domain Flavors',
  '2.4': 'The Identification Craft: Superkeys to Foreign Keys',
  '2.5': 'Codd’s Twelve Rules, Audited',
  '2.R': 'Unit 2 Completion Review',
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
  ok(chapter2.status === 'complete', `status ${chapter2.status} !== complete (whole-chapter close)`)
  ok(chapter2.number === 2 && chapter2.slug === 'the-relational-model', 'chapter number/slug')
  ok(chapter2.lessons.length === 6, `lessons ${chapter2.lessons.length} !== 6 (whole-chapter close)`)
  ok(chapter2.plannedLessons.length === 0, `plannedLessons ${chapter2.plannedLessons.length} !== 0`)
  const nums = chapter2.lessons.map((l) => l.number)
  ok(nums.join(',') === '2.1,2.2,2.3,2.4,2.5,2.R', `lesson numbers ${nums.join(',')} !== 2.1,2.2,2.3,2.4,2.5,2.R`)
  for (const l of chapter2.lessons) {
    ok(l.id.length > 0 && l.title === PINNED_TITLES[l.number], `lesson ${l.number} title ${l.title}`)
    ok(l.concepts.length >= 5, `lesson ${l.number} concepts ${l.concepts.length} < 5`)
    ok(l.objectives.length >= 4, `lesson ${l.number} objectives ${l.objectives.length} < 4`)
    ok(l.prerequisites.length >= (l.number === '2.1' ? 1 : 1), `lesson ${l.number} prerequisites < 1 (the ch.1 cross-references)`)
    ok(l.sources.length >= 2, `lesson ${l.number} sources < 2 (REFERENCE-SCAN law)`)
    ok(l.sources.includes('cs-db-sks7e-ch2'), `lesson ${l.number} source missing cs-db-sks7e-ch2`)
    ok(l.sources.includes('cs-db-gate-s9'), `lesson ${l.number} source missing cs-db-gate-s9`)
  }
  const ids = chapter2.lessons.map((l) => l.id)
  ok(ids.join(',') === 'db-relations-tuples-keys,db-relational-algebra-proved,db-relational-calculus,db-identification-craft,db-codd-twelve-rules,db-unit-2-completion-review', `lesson ids ${ids.join(',')}`)
})

// ---------- Z2: quiz-key census ----------
section('Z2-keys', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  const seen = new Map<string, string>()
  for (const l of chapter2.lessons) {
    const k = quizKey(l.blocks)
    ok(k.join(',') === PINNED[l.number].join(','), `lesson ${l.number} key [${k}] !== pinned V-DB${l.number.replace('.', '')} [${PINNED[l.number]}]`)
    ok(!seen.has(k.join(',')), `key [${k}] duplicates another shipped ch.2 lesson`)
    seen.set(k.join(','), l.number)
  }
  // banked keys: OS ch.1-10 + CF + DLD + DBMS ch.1 (strict quiz-only scan; DBMS ch.2 excluded)
  const bankedFiles = [
    ...globSync('src/data/library/books/computer-science/operating-systems/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/computer-fundamentals/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/digital-logic-design/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/database-management-systems/ch-01.ts'),
  ]
  const banked: string[] = []
  for (const f of bankedFiles) {
    const t = readFileSync(f, 'utf8')
    const answers = [...t.matchAll(/answer:\s*(\d)\s*,\s*explain:/g)].map((m) => m[1])
    for (let i = 0; i + 5 <= answers.length; i += 5) banked.push(answers.slice(i, i + 5).join(','))
  }
  const bankedSet = new Set(banked)
  ok(banked.length === 143, `banked tuples ${banked.length} !== 143 (the full regex-visible ledger over OS ch.1-10 + CF + DLD + DBMS ch.1)`)
  for (const [k, num] of seen) ok(!bankedSet.has(k), `lesson ${num} key [${k}] collides with a banked lesson`)
})

// ---------- Z3: floors, figures, entity law ----------
section('Z3-quality', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  for (const l of chapter2.lessons) {
    const w = countLessonWords(l)
    const figFloor = l.number === '2.R' ? 4 : 5
    const exFloor = l.number === '2.R' ? 10 : 5
    ok(w >= 7000, `lesson ${l.number} words ${w} < floor 7000`)
    console.log(`  lesson ${l.number}: ${w} counted words (floor 7,000), figures ${figCount(l.blocks)}, exercises ${l.blocks.filter(b => b.kind === 'exercises').reduce((n, b) => n + (b as Extract<Block, { kind: 'exercises' }>).sets.reduce((s, st) => s + st.questions.length, 0), 0)}`)
    ok(figCount(l.blocks) >= figFloor, `lesson ${l.number} figures ${figCount(l.blocks)} < floor ${figFloor}`)
    const texts = textsOf(l.blocks)
    const bad = texts.filter((t) => /&#|&lt;|&gt;|&quot;|&amp;/.test(t))
    ok(bad.length === 0, `lesson ${l.number} has ${bad.length} entity-bearing text fields (first: ${bad[0]?.slice(0, 60)})`)
    const unp = texts.filter((t) => ((t.match(/\$/g) ?? []).length % 2) !== 0)
    ok(unp.length === 0, `lesson ${l.number} has ${unp.length} unpaired-$ fields`)
    const ph = texts.filter((t) => /TODO|FIXME|XXX|【|\\u/.test(t.replace(/\$[^$]*\$/g, '')))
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
  '2.1': [
    ['the member relation', 'member(mid'],
    ['the loan relation', 'loan(mid'],
    ['the degree census', 'degree 3'],
    ['the set law', 'the set law'],
    ['the atomic-value law', 'atomic'],
    ['the key first pass', 'mid'],
  ],
  '2.2': [
    ['the selection census', 'Pune'],
    ['the projection collapse', 'Pune, Delhi, Nashik'],
    ['the union arity law', 'arity'],
    ['the cartesian census', '25'],
    ['the join census', 'Cara'],
    ['the difference witness', 'm5'],
  ],
  '2.3': [
    ['the tuple walk', '03-02'],
    ['the first survivor', 'Sahib'],
    ['the second survivor', 'Vastra'],
    ['the domain flavor', 'domain'],
    ['the completeness census', 'completeness'],
    ['the quantifier census', '∃'],
  ],
  '2.4': [
    ['the patron roster', 'patron('],
    ['the duplicate witness', 'Ravi'],
    ['the two candidates', 'candidate key'],
    ['the composite census', '{hall, hour}'],
    ['the dangling refusal', 'm9'],
    ['the foreign key', 'foreign key'],
  ],
  '2.5': [
    ['the rule zero gate', 'rule zero'],
    ['the representation block', 'representation block'],
    ['the independence block', 'independence'],
    ['the refusal witness', 'm9'],
    ['the sublanguage', 'sublanguage'],
    ['the cross-reference', 'Distributed Systems'],
  ],
  '2.R': [
    ['the unit census', 'census'],
    ['the concept map', 'concept map'],
    ['the bloodlines', 'bloodline'],
    ['the week plan', 'week'],
    ['the doorstep', 'doorstep'],
    ['the spine chapter', 'spine'],
  ],
}
section('Z4-pins', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  for (const l of chapter2.lessons) {
    const all = textsOf(l.blocks).join('\n')
    for (const [name, s] of PIN_SPOTS[l.number]) {
      ok(all.includes(s), `lesson ${l.number} pins: ${name} string "${s}" not found in shipped prose`)
    }
  }
})

// ---------- Z5: book wiring + global id uniqueness ----------
section('Z5-wiring', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  ok(databaseManagementSystems.title === 'Database Management Systems', 'book title')
  ok(databaseManagementSystems.status === 'in-progress', `book status ${databaseManagementSystems.status} !== in-progress (ch.2 of 10 shipped)`)
  const ch2 = databaseManagementSystems.chapters.find((c) => c.number === 2)
  ok(ch2 !== undefined, 'chapter 2 not in book')
  ok(ch2!.status === 'complete', 'book-level ch.2 status (whole-chapter close)')
  ok(ch2!.lessons.length === 6, `book-level ch.2 lessons ${ch2!.lessons.length} !== 6 (6 of 6)`)
  ok(ch2!.plannedLessons.length === 0, 'book-level ch.2 plannedLessons (none remaining)')
  ok(databaseManagementSystems.chapters.length === 10, 'the book keeps its 10-chapter plan')
  const stillPlanned = databaseManagementSystems.chapters.filter((c) => c.status === 'planned')
  ok(stillPlanned.length === 8, `${stillPlanned.length} chapters still planned (expected 8: ch.3-10)`)
  const remaining = databaseManagementSystems.chapters.reduce((n, c) => n + (c.plannedLessons?.length ?? 0), 0)
  ok(remaining === 31, `remaining planned lessons ${remaining} !== 31 (the 43-lesson plan: 40 original + the three banked review appends, minus the twelve shipped — advanced at the RUN 45 bank)`)
  const written = databaseManagementSystems.chapters.reduce((n, c) => n + (c.lessons?.length ?? 0), 0)
  ok(written === 12, `written lessons in book ${written} !== 12 (ch.1 + ch.2, six each)`)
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
  // the palette census: only the 11 DLD-scheme colors in the shipped chapter
  const shipped = readFileSync('src/data/library/books/computer-science/database-management-systems/ch-02.ts', 'utf8')
  const hexes = [...shipped.matchAll(/#[0-9a-fA-F]{6}\b/g)].map((m) => m[0].toLowerCase())
  const allowed = new Set(['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626', '#ffffff'])
  const strays = hexes.filter((h) => !allowed.has(h))
  ok(strays.length === 0, `palette census: ${strays.length} non-DLD hexes in the shipped chapter (${[...new Set(strays)].slice(0, 4).join(', ')})`)
  console.log(`  palette census: ${hexes.length} hex tokens, ${new Set(hexes).size} distinct, zero non-DLD`)
})

// ---------- verdict ----------
const totalFail = results.reduce((n, r) => n + r.fail, 0)
const totalPass = results.reduce((n, r) => n + r.pass, 0)
console.log(`\nverify-cs-db-ch02: ${totalPass}/${totalPass + totalFail} — ${totalFail === 0 ? 'ALL GREEN' : totalFail + ' FAILURES'}`)
if (totalFail > 0) process.exit(1)
