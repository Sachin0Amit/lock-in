/**
 * verify-cs-dld-ch04.ts — the chapter verifier for Digital Logic Design
 * (the CS shelf's book #2), chapter 4 "Combinational Design" (CS RUN 24
 * CLOSED it COMPLETE 6/6 in one manual fire, the owner hold-release run).
 * VERIFY-FIRST per the standing protocol: the seat engines ran green BEFORE
 * prose (scripts/pins_dld4.py — ALL GREEN, pins-dld4.txt) and the six seat
 * harnesses _check41.._check4R ran 0-FAIL on the staged parts; THIS file
 * re-reads the SHIPPED chapter and closes the Z census:
 *   (Z1) the closed chapter shape + lesson metas
 *   (Z2) quiz-key census: pairwise distinct, disjoint from DLD ch.1-3 +
 *        CF + OS ch.1 (the 62 banked tuples)
 *   (Z3) word floors, figure censuses, entity law, $ pairing
 *   (Z4) pins spot-checks (shipped prose carries the engine's verdicts)
 *   (Z5) book wiring: status/lessons/plannedLessons + global id uniqueness
 * Run: bun run scripts/verify-cs-dld-ch04.ts   (exit 0 = ALL GREEN)
 */
import { chapter4 } from '../src/data/library/books/computer-science/digital-logic-design/ch-04'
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

const PINNED_KEYS: [string, number[]][] = [
  ['4.1', [0, 2, 4, 1, 3]],
  ['4.2', [2, 4, 0, 3, 1]],
  ['4.3', [3, 1, 4, 2, 0]],
  ['4.4', [1, 3, 2, 4, 0]],
  ['4.5', [3, 0, 1, 2, 4]],
  ['4.R', [4, 0, 2, 3, 1]],
]
const EXPECTED: [string, string, string, number, number][] = [
  // number, id, title, wordFloor, figureFloor
  ['4.1', 'dld-design-procedure-discipline', 'The Design Procedure as a Discipline', 7000, 7],
  ['4.2', 'dld-adders-subtractors', 'Adders and Subtractors', 7000, 6],
  ['4.3', 'dld-multiplication-division-shift-add', 'Multiplication and Division: the Shift-and-Add Discipline', 7000, 6],
  ['4.4', 'dld-code-converters-multilevel', 'Code Converters and Multilevel Circuits', 7000, 6],
  ['4.5', 'dld-xor-equivalence-functions', 'Exclusive-OR and Equivalence Functions', 7000, 6],
  ['4.R', 'dld-unit-4-completion-review', 'Unit 4 Completion Review', 7000, 5],
]

function textsOf(blocks: Block[]): string[] {
  const out: string[] = []
  const push = (s: string | undefined) => { if (s !== undefined) out.push(s) }
  for (const b of blocks) {
    switch (b.kind) {
      case 'para': case 'heading': push(b.text); break
      case 'callout': push(b.title); push(b.text); break
      case 'terms': b.items.forEach((t) => { push(t.term); push(t.def) }); break
      case 'equation': push(b.note); break
      case 'derivation': push(b.title); push(b.statement); b.steps.forEach((s) => { push(s.label); push(s.explanation) }); push(b.result); break
      case 'example': push(b.title); b.steps.forEach((s) => push(s)); push(b.answer); break
      case 'figure': push(b.caption); break
      case 'table': push(b.caption); b.head.forEach((h) => push(h)); b.rows.forEach((r) => r.forEach((c) => push(c))); break
      case 'list': b.items.forEach((s) => push(s)); break
      case 'quiz': b.items.forEach((it) => { push(it.q); it.options.forEach((o) => push(o)); push(it.explain) }); break
      case 'exercises': b.sets.forEach((st) => st.questions.forEach((q) => { push(q.q); push(q.answer); (q.figures ?? []).forEach((f) => push(f.caption)) })); break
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
function wordCount(blocks: Block[]): number {
  return textsOf(blocks).reduce((n, t) => n + t.split(/\s+/).filter(Boolean).length, 0)
}
function quizKey(blocks: Block[]): number[] {
  const quizzes = blocks.filter((b): b is Extract<Block, { kind: 'quiz' }> => b.kind === 'quiz')
  if (quizzes.length !== 1) return [-1]
  return quizzes[0].items.map((it) => it.answer)
}

// ---------- Z1: the closed shape + metas ----------
section('Z1-shape', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  ok(chapter4.status === 'complete', `status ${chapter4.status} !== complete`)
  ok(chapter4.plannedLessons.length === 0, `plannedLessons not empty: ${chapter4.plannedLessons.length}`)
  ok(chapter4.number === 4 && chapter4.slug === 'combinational-design', 'chapter number/slug')
  ok(chapter4.lessons.length === 6, `lessons ${chapter4.lessons.length} !== 6`)
  chapter4.lessons.forEach((l: Lesson, i: number) => {
    const e = EXPECTED[i]
    ok(l.number === e[0], `lesson ${i} number ${l.number} !== ${e[0]}`)
    ok(l.id === e[1], `lesson ${i} id ${l.id} !== ${e[1]}`)
    ok(l.title === e[2], `lesson ${i} title mismatch`)
    ok(l.concepts.length >= 5, `lesson ${i} concepts ${l.concepts.length} < 5`)
    ok(l.objectives.length >= 4, `lesson ${i} objectives ${l.objectives.length} < 4`)
    ok(l.prerequisites.length >= 2, `lesson ${i} prerequisites < 2`)
    ok(l.sources.length >= 2, `lesson ${i} sources < 2 (REFERENCE-SCAN law)`)
  })
})

// ---------- Z2: quiz-key census ----------
section('Z2-keys', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  const ours: string[] = []
  chapter4.lessons.forEach((l: Lesson) => {
    const k = quizKey(l.blocks).join(',')
    ours.push(k)
    const pin = PINNED_KEYS.find((p) => p[0] === l.number)
    ok(pin !== undefined && k === pin[1].join(','), `lesson ${l.number} key [${k}] !== pinned ${pin ? pin[1].join(',') : '?'}`)
  })
  ok(new Set(ours).size === 6, 'chapter keys not pairwise distinct')
  // banked keys: DLD ch.1-3 + CF + OS ch.1
  const bankedFiles = [
    ...globSync('src/data/library/books/computer-science/digital-logic-design/ch-0[123].ts'),
    ...globSync('src/data/library/books/computer-science/computer-fundamentals/ch-*.ts'),
    ...globSync('src/data/library/books/computer-science/operating-systems/ch-*.ts'),
  ]
  const banked: string[] = []
  for (const f of bankedFiles) {
    const t = readFileSync(f, 'utf8')
    const answers = [...t.matchAll(/answer:\s*(\d)/g)].map((m) => m[1])
    for (let i = 0; i + 5 <= answers.length; i += 5) banked.push(answers.slice(i, i + 5).join(','))
  }
  const bankedSet = new Set(banked)
  ok(banked.length >= 55, `banked tuples ${banked.length} < 55 (unique ${bankedSet.size})`)
  ours.forEach((k) => ok(!bankedSet.has(k), `key [${k}] collides with a banked lesson`))
})

// ---------- Z3: floors, figures, entity law ----------
section('Z3-quality', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  chapter4.lessons.forEach((l: Lesson, i: number) => {
    const e = EXPECTED[i]
    const w = countLessonWords(l)
    ok(w >= e[3], `lesson ${l.number} words ${w} < floor ${e[3]}`)
    const f = figCount(l.blocks)
    ok(f >= e[4], `lesson ${l.number} figures ${f} < floor ${e[4]}`)
    const texts = textsOf(l.blocks)
    const bad = texts.filter((t) => /&#|&lt;|&gt;|&amp;|&quot;/.test(t))
    ok(bad.length === 0, `lesson ${l.number} has ${bad.length} entity-bearing text fields (first: ${bad[0]?.slice(0, 60)})`)
    const unp = texts.filter((t) => ((t.match(/\$/g) ?? []).length % 2) !== 0)
    ok(unp.length === 0, `lesson ${l.number} has ${unp.length} unpaired-$ fields`)
    const ph = texts.filter((t) => /TODO|FIXME|XXX|【/.test(t))
    ok(ph.length === 0, `lesson ${l.number} has placeholders`)
    const quizzes = l.blocks.filter((b): b is Extract<Block, { kind: 'quiz' }> => b.kind === 'quiz')
    ok(quizzes.length === 1 && quizzes[0].items.length === 5, `lesson ${l.number} quiz shape`)
    quizzes[0].items.forEach((it, j) => ok(it.options.length === 5 && it.answer >= 0 && it.answer <= 4, `lesson ${l.number} q${j} shape`))
  })
})

// ---------- Z4: pins spot-checks (the engine's verdicts ship) ----------
section('Z4-pins', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  const all = chapter4.lessons.flatMap((l: Lesson) => textsOf(l.blocks)).join('\n')
  const must: [string, string][] = [
    ['4.1 voter cover', 'ab + ac + bc'],
    ['4.1 guard', 'AB + AC'],
    ['4.2 FA carry', 'xy + xz + yz'],
    ['4.2 two-HA', 'two half adders'],
    ['4.3 Booth pair rule', '(1, 0)'],
    ['4.3 array census', '16'],
    ['4.4 forward w', 'BD + BC + A'],
    ['4.4 Gray chain', 'B3'],
    ['4.5 odd census', '8'],
    ['4.R self-test census', 'R10'],
  ]
  must.forEach(([name, s]) => ok(all.includes(s), `pins: ${name} string "${s}" not found in shipped prose`))
  // the pinned flagship traces
  ok(all.includes('00000110') || all.includes('0000 0110'), 'Booth +6 final word missing')
  ok(all.includes('11111010'), 'Booth -6 final word missing')
  ok(all.includes('1010'), 'ripple result 1010 missing')
})

// ---------- Z5: book wiring + global id uniqueness ----------
section('Z5-wiring', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  ok(digitalLogicDesign.title === 'Digital Logic Design', 'book title')
  const ch4 = digitalLogicDesign.chapters.find((c) => c.number === 4)
  ok(ch4 !== undefined, 'chapter 4 not in book')
  ok(ch4!.status === 'complete', 'book-level ch.4 status')
  ok(ch4!.lessons.length === 6, 'book-level ch.4 lessons')
  const total = digitalLogicDesign.chapters.reduce((n, c) => n + c.lessons.length, 0)
  ok(total === 52, `DLD book lessons ${total} !== 52 (the book's final census, honestly advanced from the close-time 45: ch.9's four + ch.10's three closed it at 10 chapters / 52 lessons)`)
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
console.log(`\nverify-cs-dld-ch04: ${totalPass}/${totalPass + totalFail} — ${totalFail === 0 ? 'ALL GREEN' : totalFail + ' FAILURES'}`)
if (totalFail > 0) process.exit(1)
