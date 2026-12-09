/**
 * verify-cs-dld-ch06.ts — the chapter verifier for Digital Logic Design
 * ch.6 "Sequential Logic", WHOLE-CHAPTER OPEN-AND-CLOSE 5-of-5 (CS RUN 29,
 * 2026-12-07). Re-reads the SHIPPED chapter and closes the Z census:
 *   (Z1) the 5-of-5 shape + lesson metas (6.1..6.R)
 *   (Z2) quiz-key census: keys equal the pinned V-DLD61..6R tuples,
 *        pairwise distinct, disjoint from the banked tuples
 *   (Z3) word/figure floors, entity law, $ pairing, placeholders, shapes
 *   (Z4) pins spot-checks (shipped prose carries the engine's verdicts)
 *   (Z5) book wiring: complete status/plannedLessons [] + global id uniqueness
 * Run: bun run scripts/verify-cs-dld-ch06.ts   (exit 0 = ALL GREEN)
 */
import { chapter6 } from '../src/data/library/books/computer-science/digital-logic-design/ch-06'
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
  '6.1': [2, 0, 3, 1, 4],
  '6.2': [1, 3, 0, 2, 4],
  '6.3': [3, 2, 4, 0, 1],
  '6.4': [0, 4, 2, 3, 1],
  '6.R': [4, 2, 0, 1, 3],
}
const PINNED_TITLES: Record<string, string> = {
  '6.1': 'Flip-Flops and Their Triggering',
  '6.2': 'Analysis of Clocked Sequential Circuits',
  '6.3': 'State Reduction and Assignment',
  '6.4': 'The Counter Design Procedure',
  '6.R': 'Unit 6 Completion Review',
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
  ok(chapter6.status === 'complete', `status ${chapter6.status} !== complete (whole-chapter close)`)
  ok(chapter6.number === 6 && chapter6.slug === 'sequential-logic', 'chapter number/slug')
  ok(chapter6.lessons.length === 5, `lessons ${chapter6.lessons.length} !== 5 (whole-chapter close)`)
  ok(chapter6.plannedLessons.length === 0, `plannedLessons ${chapter6.plannedLessons.length} !== 0`)
  const nums = chapter6.lessons.map((l) => l.number)
  ok(nums.join(',') === '6.1,6.2,6.3,6.4,6.R', `lesson numbers ${nums.join(',')} !== 6.1,6.2,6.3,6.4,6.R`)
  for (const l of chapter6.lessons) {
    ok(l.id.length > 0 && l.title === PINNED_TITLES[l.number], `lesson ${l.number} title ${l.title}`)
    ok(l.concepts.length >= 5, `lesson ${l.number} concepts ${l.concepts.length} < 5`)
    ok(l.objectives.length >= 4, `lesson ${l.number} objectives ${l.objectives.length} < 4`)
    ok(l.prerequisites.length >= 2, `lesson ${l.number} prerequisites < 2`)
    ok(l.sources.length >= 2, `lesson ${l.number} sources < 2 (REFERENCE-SCAN law)`)
    ok(l.sources.includes('cs-dld-mano-ch6'), `lesson ${l.number} source cs-dld-mano-ch6 (real book) missing`)
  }
})

// ---------- Z2: quiz-key census ----------
section('Z2-keys', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  const seen = new Map<string, string>()
  for (const l of chapter6.lessons) {
    const k = quizKey(l.blocks)
    ok(k.join(',') === PINNED[l.number].join(','), `lesson ${l.number} key [${k}] !== pinned V-DLD${l.number.replace('.', '')} [${PINNED[l.number]}]`)
    ok(!seen.has(k.join(',')), `key [${k}] duplicates another shipped ch.6 lesson`)
    seen.set(k.join(','), l.number)
  }
  // banked keys: DLD ch.1-5 + CF + OS (strict quiz-only scan)
  const bankedFiles = [
    ...globSync('src/data/library/books/computer-science/digital-logic-design/ch-0[12345].ts'),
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
  ok(banked.length === 115, `banked tuples ${banked.length} !== 115 (the ledger, honestly advanced from the close-time 73)`)
  for (const [k, num] of seen) ok(!bankedSet.has(k), `lesson ${num} key [${k}] collides with a banked lesson`)
})

// ---------- Z3: floors, figures, entity law ----------
section('Z3-quality', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  for (const l of chapter6.lessons) {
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
  '6.1': [
    ['race-around witness', '1, 0, 1, 0, 1'],
    ['master-slave timeline', '000 → 110 → 110 → 011 → 011'],
    ['the JK law', 'race-around'],
    ['conversion wiring', 'S = TQ'],
    ['direct-input census', 'toggle'],
  ],
  '6.2': [
    ['the one-gate-two-jobs law', 'one gate, two jobs'],
    ['the run law', 'run of consecutive'],
    ['the trace witness', '0,1,1,0,1,1,1'],
    ['the unreachable census', 'unreachable'],
    ['the minterm law', 'JQ'],
  ],
  '6.3': [
    ['the one-literal winner', "D_B = A'"],
    ['the orbit census', '140'],
    ['the partition census', 'refinement'],
    ['the witness outputs', '0,0,0,1,0,0,0,0'],
    ['the six-state census', 'six states'],
  ],
  '6.4': [
    ['JK equation J2', 'J_2 = Q_1Q_0'],
    ['JK equation K2', "K_2 = Q_1'Q_0'"],
    ['self-correction witness 1', '010 → 001'],
    ['self-correction witness 2', '101 → 111'],
    ['the T law', 'A_2A_1A_0'],
    ['the D-route trio', 'D_2 = Q_2Q_1 + Q_2Q_0 + Q_1Q_0'],
  ],
  '6.R': [
    ['the census bar', 'five seats'],
    ['the conversion census', 'S = TQ'],
    ['the orbit census spot', '840'],
    ['the pricing verdict spot', "D_B = A'"],
    ['the Gray counter spot', '101 → 111'],
  ],
}
section('Z4-pins', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  for (const l of chapter6.lessons) {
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
  const ch6 = digitalLogicDesign.chapters.find((c) => c.number === 6)
  ok(ch6 !== undefined, 'chapter 6 not in book')
  ok(ch6!.status === 'complete', 'book-level ch.6 status (whole-chapter close)')
  ok(ch6!.lessons.length === 5, 'book-level ch.6 lessons (5 of 5)')
  ok(ch6!.plannedLessons.length === 0, 'book-level ch.6 plannedLessons (none remaining)')
  const ch5 = digitalLogicDesign.chapters.find((c) => c.number === 5)
  ok(ch5 !== undefined && ch5!.status === 'complete' && ch5!.lessons.length === 6, 'ch.5 still complete 6/6 after wiring')
  const ch7 = digitalLogicDesign.chapters.find((c) => c.number === 7)
  ok(ch7 !== undefined && ch7!.status === 'complete' && ch7!.lessons.length === 6, 'ch.7 complete 6/6 (closed by RUN 30; the never-start rule held through its own close)')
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
console.log(`\nverify-cs-dld-ch06: ${totalPass}/${totalPass + totalFail} — ${totalFail === 0 ? 'ALL GREEN' : totalFail + ' FAILURES'}`)
if (totalFail > 0) process.exit(1)
