/**
 * verify-cs-os-ch02.ts — the chapter verifier for Operating Systems
 * ch.2 "Processes and Threads", WHOLE-CHAPTER OPEN-AND-CLOSE 5-of-5
 * (CS RUN 34, 2026-12-08). Re-reads the SHIPPED chapter and closes the
 * Z census:
 *   (Z1) the 5-of-5 shape + lesson metas (2.1..2.R)
 *   (Z2) quiz-key census: keys equal the pinned V-OS21..2R tuples,
 *        pairwise distinct, disjoint from the banked tuples
 *   (Z3) word/figure floors, entity law, $ pairing, placeholders, shapes
 *   (Z4) pins spot-checks (shipped prose carries the engine's verdicts)
 *   (Z5) book wiring: ch.2 complete, ch.1 regression, ch.3 untouched,
 *        global id uniqueness
 * Run: bun run scripts/verify-cs-os-ch02.ts   (exit 0 = ALL GREEN)
 */
import { chapter2 } from '../src/data/library/books/computer-science/operating-systems/ch-02'
import { operatingSystems } from '../src/data/library/books/computer-science/operating-systems/book'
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
  '2.1': [4, 1, 0, 4, 2],
  '2.2': [0, 3, 4, 2, 0],
  '2.3': [3, 4, 2, 0, 1],
  '2.4': [1, 2, 0, 3, 4],
  '2.R': [4, 2, 1, 0, 2],
}
const PINNED_TITLES: Record<string, string> = {
  '2.1': 'The Process Concept and Its State Diagram',
  '2.2': 'Fork and Exec: Creation the Unix Way',
  '2.3': 'Threads: Sharing the Address Space',
  '2.4': 'Thread Libraries, Implicit Threading and IPC',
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

// ---------- Z1: the 5-of-5 shape + metas ----------
section('Z1-shape', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  ok(chapter2.status === 'complete', `status ${chapter2.status} !== complete (whole-chapter close)`)
  ok(chapter2.number === 2 && chapter2.slug === 'processes-and-threads', 'chapter number/slug')
  ok(chapter2.lessons.length === 5, `lessons ${chapter2.lessons.length} !== 5 (whole-chapter close)`)
  ok(chapter2.plannedLessons.length === 0, `plannedLessons ${chapter2.plannedLessons.length} !== 0`)
  const nums = chapter2.lessons.map((l) => l.number)
  ok(nums.join(',') === '2.1,2.2,2.3,2.4,2.R', `lesson numbers ${nums.join(',')} !== 2.1,2.2,2.3,2.4,2.R`)
  for (const l of chapter2.lessons) {
    ok(l.id.length > 0 && l.title === PINNED_TITLES[l.number], `lesson ${l.number} title ${l.title}`)
    ok(l.concepts.length >= 5, `lesson ${l.number} concepts ${l.concepts.length} < 5`)
    ok(l.objectives.length >= 4, `lesson ${l.number} objectives ${l.objectives.length} < 4`)
    ok(l.prerequisites.length >= 2, `lesson ${l.number} prerequisites < 2`)
    ok(l.sources.length >= 2, `lesson ${l.number} sources < 2 (REFERENCE-SCAN law)`)
    ok(l.sources.includes('cs-os-osc10e-ch3-4'), `lesson ${l.number} source cs-os-osc10e-ch3-4 (the banked real-book ground) missing`)
    ok(l.sources.includes('cs-os-hlw3e-ch1-5-6'), `lesson ${l.number} source cs-os-hlw3e-ch1-5-6 missing`)
  }
})

// ---------- Z2: quiz-key census ----------
section('Z2-keys', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  const seen = new Map<string, string>()
  for (const l of chapter2.lessons) {
    const k = quizKey(l.blocks)
    ok(k.join(',') === PINNED[l.number].join(','), `lesson ${l.number} key [${k}] !== pinned V-OS${l.number.replace('.', '')} [${PINNED[l.number]}]`)
    ok(!seen.has(k.join(',')), `key [${k}] duplicates another shipped ch.2 lesson`)
    seen.set(k.join(','), l.number)
  }
  // banked keys: OS ch.1 + CF + DLD (strict quiz-only scan; OS ch.2 excluded)
  const bankedFiles = [
    ...globSync('src/data/library/books/computer-science/operating-systems/ch-01.ts'),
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
  ok(banked.length === 95, `banked tuples ${banked.length} !== 95 (the full regex-visible ledger over OS ch.1 + CF + DLD)`)
  for (const [k, num] of seen) ok(!bankedSet.has(k), `lesson ${num} key [${k}] collides with a banked lesson`)
})

// ---------- Z3: floors, figures, entity law ----------
section('Z3-quality', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  for (const l of chapter2.lessons) {
    const w = countLessonWords(l)
    const figFloor = l.number === '2.R' ? 4 : 6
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
    ok(ex.reduce((n, b) => n + b.sets.reduce((s, st) => s + st.questions.length, 0), 0) >= 5, `lesson ${l.number} exercise count < 5`)
    ex.forEach((b) => b.sets.forEach((st) => st.questions.forEach((q, j) => ok(q.solution.length >= 4, `lesson ${l.number} exercise ${st.level}#${j} solution shorter than 4 steps`))))
  }
})

// ---------- Z4: pins spot-checks (the engine's verdicts ship) ----------
const PIN_SPOTS: Record<string, [string, string][]> = {
  '2.1': [
    ['the passive-active pair', 'passive'],
    ['the Linux PCB', 'task_struct'],
    ['the initial process', 'systemd'],
    ['the state census', 'terminated'],
    ['the single-core law', 'one process'],
  ],
  '2.2': [
    ['the fork return census', '0'],
    ['the exec law', 'execlp'],
    ['the wait pairing', 'wait('],
    ['the fork arithmetic', '16'],
    ['the wait-collapse', 'n + 1'],
  ],
  '2.3': [
    ['the own census', 'stack'],
    ['the share census', 'share'],
    ['the responsiveness benefit', 'responsiv'],
    ['the interleaving honesty', 'interleav'],
    ['the parallelism census', 'parallel'],
  ],
  '2.4': [
    ['the Pthreads standard', '1003.1c'],
    ['the summation flagship', '36'],
    ['the model census', 'many-to-one'],
    ['the implicit census', 'thread pool'],
    ['the pipe census', 'unidirectional'],
  ],
  '2.R': [
    ['the census bar', 'four seats'],
    ['the bloodlines', 'bloodline'],
    ['the doorstep', 'doorstep'],
    ['the GATE radar', 'GATE'],
    ['the self-test ladder', 'self-test'],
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

// ---------- Z5: book wiring + regression + global id uniqueness ----------
section('Z5-wiring', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  ok(operatingSystems.title === 'Operating Systems', 'book title')
  const ch2 = operatingSystems.chapters.find((c) => c.number === 2)
  ok(ch2 !== undefined, 'chapter 2 not in book')
  ok(ch2!.status === 'complete', 'book-level ch.2 status (whole-chapter close)')
  ok(ch2!.lessons.length === 5, 'book-level ch.2 lessons (5 of 5)')
  ok(ch2!.plannedLessons.length === 0, 'book-level ch.2 plannedLessons (none remaining)')
  const ch1 = operatingSystems.chapters.find((c) => c.number === 1)
  ok(ch1 !== undefined && ch1!.status === 'complete' && ch1!.lessons.length === 5, 'ch.1 still complete 5/5 after wiring')
  const ch3 = operatingSystems.chapters.find((c) => c.number === 3)
  ok(ch3 !== undefined && ch3!.status === 'complete' && ch3!.lessons.length === 4, 'ch.3 complete 4/4 (closed by RUN 35; assertion advanced to the RUN 36 close)')
  const ch4 = operatingSystems.chapters.find((c) => c.number === 4)
  ok(ch4 !== undefined && ch4!.status === 'complete' && ch4!.lessons.length === 5, 'ch.4 complete 5/5 (closed by RUN 36; assertion advanced to the RUN 36 close)')
  const ch8 = operatingSystems.chapters.find((c) => c.number === 8)
  ok(ch8 !== undefined && ch8!.status === 'complete' && ch8!.lessons.length === 5, 'ch.8 complete 5/5 (closed by RUN 40; assertion advanced to the RUN 40 close)')
  const ch9 = operatingSystems.chapters.find((c) => c.number === 9)
  ok(ch9 !== undefined && ch9!.status === 'complete' && ch9!.lessons.length === 4, 'ch.9 closed complete by RUN 41')
  const ch10 = operatingSystems.chapters.find((c) => c.number === 10)
  ok(ch10 !== undefined && ch10!.status === 'planned' && ch10!.lessons.length === 0, 'ch.10 still planned (never start a new chapter in the same run that closes another)')
  const total = operatingSystems.chapters.reduce((n, c) => n + c.lessons.length, 0)
  ok(total === 43, `OS book lessons ${total} !== 43 (39 + ch.9's four)`)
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
console.log(`\nverify-cs-os-ch02: ${totalPass}/${totalPass + totalFail} — ${totalFail === 0 ? 'ALL GREEN' : totalFail + ' FAILURES'}`)
if (totalFail > 0) process.exit(1)
