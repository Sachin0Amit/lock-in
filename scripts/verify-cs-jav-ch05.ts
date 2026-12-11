/**
 * verify-cs-jav-ch05.ts — the chapter verifier for Java Programming ch.4
 * 'Inheritance, Interfaces, Generics', whole-chapter CLOSE 4-of-4 (CS RUN
 * 49, 2026-12-11 — the swarm authored against the banked specs + pins after
 * the owner's Java directive paused DBMS at 2 of 10; the bank was already pushed
 * before the swarm per the push-after-bank discipline; the COMMON_SPEC's
 * new escape law (double every backslash) held — the orchestrator's
 * post-swarm escape scan (scripts/scan_cs50.py) found ZERO corruptions).
 * Re-reads the SHIPPED chapter and closes the Z census:
 *   (Z1) the 4-of-4 shape + lesson metas (5.1..5.R)
 *   (Z2) quiz-key census: keys equal the pinned V-JAV51..5R tuples,
 *        pairwise distinct, disjoint from the 167 banked tuples
 *        (OS ch.1-10 + CF + DLD + DBMS ch.1-2 + jav ch.1-4 — the Java
 *        census law: repeat-digit tuples are legal, banked-disjointness
 *        is what counts)
 *   (Z3) word/figure floors, entity law, $ pairing, placeholders, shapes
 *   (Z4) pins spot-checks (shipped prose carries the engine's verdicts)
 *   (Z5) book wiring: ch.5 complete (4 lessons), the book in-progress
 *        (5 of 9 chapters, 4 chapters still planned), global id
 *        uniqueness, the DLD slate palette census byte-honest
 * Run: bun run scripts/verify-cs-jav-ch05.ts   (exit 0 = ALL GREEN)
 */
import { chapter5 } from '../src/data/library/books/computer-science/java-programming/ch-05'
import { javaProgramming } from '../src/data/library/books/computer-science/java-programming/book'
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
  '5.1': [3, 2, 0, 4, 1],
  '5.2': [4, 3, 0, 1, 2],
  '5.3': [4, 3, 2, 0, 1],
  '5.R': [3, 4, 2, 1, 0],
}
const PINNED_TITLES: Record<string, string> = {
  '5.1': 'Checked versus Unchecked, Priced',
  '5.2': 'try-with-resources and the IO Census',
  '5.3': 'Annotations: the Wiring Layer',
  '5.R': 'Unit 5 Completion Review',
}
const PINNED_IDS: Record<string, string> = {
  '5.1': 'jav-checked-unchecked-priced',
  '5.2': 'jav-try-with-resources-io-census',
  '5.3': 'jav-annotations-wiring-layer',
  '5.R': 'jav-unit-5-completion-review',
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

// ---------- Z1: the 4-of-4 shape + metas ----------
section('Z1-shape', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  ok(chapter5.status === 'complete', `status ${chapter5.status} !== complete (whole-chapter close)`)
  ok(chapter5.number === 5 && chapter5.slug === 'exceptions-and-io', 'chapter number/slug')
  ok(chapter5.lessons.length === 4, `lessons ${chapter5.lessons.length} !== 4 (whole-chapter close)`)
  ok(chapter5.plannedLessons.length === 0, `plannedLessons ${chapter5.plannedLessons.length} !== 0`)
  const nums = chapter5.lessons.map((l) => l.number)
  ok(nums.join(',') === '5.1,5.2,5.3,5.R', `lesson numbers ${nums.join(',')} !== 5.1,5.2,5.3,5.R`)
  for (const l of chapter5.lessons) {
    ok(l.id === PINNED_IDS[l.number], `lesson ${l.number} id ${l.id} !== ${PINNED_IDS[l.number]}`)
    ok(l.title === PINNED_TITLES[l.number], `lesson ${l.number} title ${l.title}`)
    ok(l.concepts.length >= 5, `lesson ${l.number} concepts ${l.concepts.length} < 5`)
    ok(l.objectives.length >= 4, `lesson ${l.number} objectives ${l.objectives.length} < 4`)
    ok(l.prerequisites.length >= (l.number === '5.1' ? 0 : 1), `lesson ${l.number} prerequisites chain`)
    ok(l.sources.length >= 2, `lesson ${l.number} sources < 2 (REFERENCE-SCAN law)`)
    ok(l.sources.includes('cs-jav-cj12e'), `lesson ${l.number} source missing cs-jav-cj12e`)
  }
  const prereqOk = chapter5.lessons[1].prerequisites.includes('jav-checked-unchecked-priced')
    && chapter5.lessons[2].prerequisites.includes('jav-try-with-resources-io-census')
    && chapter5.lessons[3].prerequisites.length === 3
  ok(prereqOk, 'the prerequisite chain (5.2 -> 5.1, 5.3 -> 5.2, 5.R -> all three)')
})

// ---------- Z2: quiz-key census ----------
section('Z2-keys', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  const seen = new Map<string, string>()
  for (const l of chapter5.lessons) {
    const k = quizKey(l.blocks)
    ok(k.join(',') === PINNED[l.number].join(','), `lesson ${l.number} key [${k}] !== pinned V-JAV${l.number.replace('.', '')} [${PINNED[l.number]}]`)
    ok(!seen.has(k.join(',')), `key [${k}] duplicates another shipped ch.5 lesson`)
    seen.set(k.join(','), l.number)
  }
  // banked keys: OS ch.1-10 + CF + DLD + DBMS ch.1-2 + jav ch.1-3 (strict quiz-only scan)
  const bankedFiles = [
    ...globSync('src/data/library/books/computer-science/operating-systems/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/computer-fundamentals/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/digital-logic-design/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/database-management-systems/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/java-programming/ch-01.ts'),
    ...globSync('src/data/library/books/computer-science/java-programming/ch-02.ts'),
    ...globSync('src/data/library/books/computer-science/java-programming/ch-03.ts'),
    ...globSync('src/data/library/books/computer-science/java-programming/ch-04.ts'),
  ]
  const banked: string[] = []
  for (const f of bankedFiles) {
    const t = readFileSync(f, 'utf8')
    const answers = [...t.matchAll(/answer:\s*(\d)\s*,\s*explain:/g)].map((m) => m[1])
    for (let i = 0; i + 5 <= answers.length; i += 5) banked.push(answers.slice(i, i + 5).join(','))
  }
  const bankedSet = new Set(banked)
  ok(banked.length === 167, `banked tuples ${banked.length} !== 167 (OS + CF + DLD + DBMS ch.1-2 + jav ch.1-4)`)
  for (const [k, num] of seen) ok(!bankedSet.has(k), `lesson ${num} key [${k}] collides with a banked lesson`)
})

// ---------- Z3: floors, figures, entity law ----------
section('Z3-quality', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  for (const l of chapter5.lessons) {
    const w = countLessonWords(l)
    const figFloor = l.number === '5.R' ? 4 : 5
    const exFloor = l.number === '5.R' ? 10 : 5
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
  '5.1': [
    ['the checked refusal', 'RefundDeniedException'],
    ['the unchecked bug', 'RatingBugException'],
    ['the index refusal', 'Index 5 out of bounds for length 5'],
    ['the gate law', 'catch or declare'],
    ['the chaining', 'getCause'],
    ['the first standard door', 'IllegalArgumentException'],
  ],
  '5.2': [
    ['the roster file', 'roster.txt'],
    ['the fee census', '10,400'],
    ['the honest mean', '2,080'],
    ['the autoclose door', 'AutoCloseable'],
    ['the suppressed rider', 'getSuppressed'],
    ['the modern doors', 'Files.readString'],
  ],
  '5.3': [
    ['the naming lie', 'leadCleanup'],
    ['the declaration', '@interface LedCapable'],
    ['the element census', 'maxSeats'],
    ['the wiring read', 'isAnnotationPresent'],
    ['the retention ladder', 'SOURCE'],
    ['the marker interface', 'Serializable'],
  ],
  '5.R': [
    ['the refund walk', '500'],
    ['the ratings census', '4.2'],
    ['the file census', 'roster.txt'],
    ['the annotation census', 'maxSeats'],
    ['the concept map', 'concept map'],
    ['the doorstep', 'doorstep'],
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

// ---------- Z5: book wiring + global id uniqueness + palette ----------
section('Z5-wiring', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  ok(javaProgramming.title === 'Java Programming', 'book title')
  ok(javaProgramming.status === 'in-progress', `book status ${javaProgramming.status} !== in-progress (ch.5 of 9 shipped)`)
  const ch5 = javaProgramming.chapters.find((c) => c.number === 5)
  ok(ch5 !== undefined, 'chapter 5 not in book')
  ok(ch5!.status === 'complete', 'book-level ch.5 status (whole-chapter close)')
  ok(ch5!.lessons.length === 4, `book-level ch.5 lessons ${ch5!.lessons.length} !== 4 (4 of 4)`)
  ok(ch5!.plannedLessons.length === 0, 'book-level ch.5 plannedLessons (none remaining)')
  ok(javaProgramming.chapters.length === 9, 'the book keeps its 9-chapter plan')
  const stillPlanned = javaProgramming.chapters.filter((c) => c.status === 'planned')
  ok(stillPlanned.length === 4, `${stillPlanned.length} chapters still planned (expected 4: ch.6-9)`)
  const remaining = javaProgramming.chapters.reduce((n, c) => n + (c.plannedLessons?.length ?? 0), 0)
  ok(remaining === 13, `remaining planned lessons ${remaining} !== 13 (ch.6-9's seats after the review appends cancel out)`)
  const written = javaProgramming.chapters.reduce((n, c) => n + (c.lessons?.length ?? 0), 0)
  ok(written === 22, `written lessons in book ${written} !== 22 (ch.1 through ch.5)`)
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
  const shipped = readFileSync('src/data/library/books/computer-science/java-programming/ch-05.ts', 'utf8')
  const hexes = [...shipped.matchAll(/#[0-9a-fA-F]{6}\b/g)].map((m) => m[0].toLowerCase())
  const allowed = new Set(['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626', '#ffffff'])
  const strays = hexes.filter((h) => !allowed.has(h))
  ok(strays.length === 0, `palette census: ${strays.length} non-DLD hexes in the shipped chapter (${[...new Set(strays)].slice(0, 4).join(', ')})`)
  console.log(`  palette census: ${hexes.length} hex tokens, ${new Set(hexes).size} distinct, zero non-DLD`)
})

// ---------- verdict ----------
const totalFail = results.reduce((n, r) => n + r.fail, 0)
const totalPass = results.reduce((n, r) => n + r.pass, 0)
console.log(`\nverify-cs-jav-ch05: ${totalPass}/${totalPass + totalFail} — ${totalFail === 0 ? 'ALL GREEN' : totalFail + ' FAILURES'}`)
if (totalFail > 0) process.exit(1)
