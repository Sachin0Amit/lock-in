/**
 * verify-cs-dld-ch05.ts — the chapter verifier for Digital Logic Design
 * ch.5 "Combinational MSI and LSI Blocks", OPEN 1-of-6 shape (CS RUN 26,
 * 2026-12-05: the RUN 25 resume contract executed — seat 5.1 shipped from
 * the banked parts; 5.2-5.5 + 5.R remain staged). This file re-reads the
 * SHIPPED chapter and closes the Z census:
 *   (Z1) the OPEN chapter shape + lesson 5.1 metas
 *   (Z2) quiz-key census: 5.1 key equals the pinned V-DLD51 tuple, disjoint
 *        from the 67 banked tuples (DLD ch.1-4 + CF + OS)
 *   (Z3) word/figure floors, entity law, $ pairing, placeholders, quiz shape
 *   (Z4) pins spot-checks (shipped prose carries the engine's verdicts)
 *   (Z5) book wiring: OPEN status/plannedLessons + global id uniqueness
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

const PINNED_KEY_51 = [1, 0, 3, 2, 4]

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

// ---------- Z1: the OPEN shape + metas ----------
section('Z1-shape', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  ok(chapter5.status === 'in-progress', `status ${chapter5.status} !== in-progress (OPEN 1-of-6)`)
  ok(chapter5.number === 5 && chapter5.slug === 'msi-and-lsi-blocks', 'chapter number/slug')
  ok(chapter5.lessons.length === 1, `lessons ${chapter5.lessons.length} !== 1 (OPEN 1-of-6)`)
  ok(chapter5.plannedLessons.length === 5, `plannedLessons ${chapter5.plannedLessons.length} !== 5`)
  const l = chapter5.lessons[0]
  ok(l.number === '5.1', `lesson number ${l.number} !== 5.1`)
  ok(l.id === 'dld-decoders-encoders', `lesson id ${l.id}`)
  ok(l.title === 'Decoders and Encoders', `lesson title ${l.title}`)
  ok(l.concepts.length >= 5, `concepts ${l.concepts.length} < 5`)
  ok(l.objectives.length >= 4, `objectives ${l.objectives.length} < 4`)
  ok(l.prerequisites.length >= 2, `prerequisites < 2`)
  ok(l.sources.length >= 2, `sources < 2 (REFERENCE-SCAN law)`)
  ok(l.sources.includes('cs-dld-mano-ch5'), 'source cs-dld-mano-ch5 (real book) missing')
})

// ---------- Z2: quiz-key census ----------
section('Z2-keys', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  const l = chapter5.lessons[0]
  const k = quizKey(l.blocks)
  ok(k.join(',') === PINNED_KEY_51.join(','), `key [${k}] !== pinned V-DLD51 [${PINNED_KEY_51}]`)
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
  ok(banked.length === 67, `banked tuples ${banked.length} !== 67 (measured 2026-12-05)`)
  ok(!bankedSet.has(k.join(',')), `key [${k}] collides with a banked lesson`)
})

// ---------- Z3: floors, figures, entity law ----------
section('Z3-quality', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  const l = chapter5.lessons[0]
  const w = countLessonWords(l)
  ok(w >= 7300, `lesson 5.1 words ${w} < floor 7300`)
  console.log(`  lesson 5.1: ${w} counted words (floor 7,300), figures ${figCount(l.blocks)}, exercises ${l.blocks.filter(b => b.kind === 'exercises').reduce((n, b) => n + (b as Extract<Block, { kind: 'exercises' }>).sets.reduce((s, st) => s + st.questions.length, 0), 0)}`)
  ok(figCount(l.blocks) >= 7, `figures ${figCount(l.blocks)} < floor 7`)
  const texts = textsOf(l.blocks)
  const bad = texts.filter((t) => /&#|&lt;|&gt;|&quot;|&amp;/.test(t))
  ok(bad.length === 0, `lesson 5.1 has ${bad.length} entity-bearing text fields (first: ${bad[0]?.slice(0, 60)})`)
  const unp = texts.filter((t) => ((t.match(/\$/g) ?? []).length % 2) !== 0)
  ok(unp.length === 0, `lesson 5.1 has ${unp.length} unpaired-$ fields`)
  const ph = texts.filter((t) => /TODO|FIXME|XXX|【|\\u/.test(t))
  ok(ph.length === 0, `lesson 5.1 has placeholders`)
  const caret = texts
    .map((t) => t.replace(/\$[^$]*\$/g, '')) // carets inside $...$ KaTeX spans are legal (amendment 15)
    .filter((t) => /\^/.test(t))
  ok(caret.length === 0, `lesson 5.1 has ${caret.length} caret-power fields outside KaTeX (superscript law)`)
  const quizzes = l.blocks.filter((b): b is Extract<Block, { kind: 'quiz' }> => b.kind === 'quiz')
  ok(quizzes.length === 1 && quizzes[0].items.length === 5, `quiz shape`)
  quizzes[0].items.forEach((it, j) => ok(it.options.length === 5 && it.answer >= 0 && it.answer <= 4, `quiz q${j} shape`))
  const ex = l.blocks.filter((b): b is Extract<Block, { kind: 'exercises' }> => b.kind === 'exercises')
  ok(ex.reduce((n, b) => n + b.sets.reduce((s, st) => s + st.questions.length, 0), 0) >= 5, 'exercise count < 5')
  ex.forEach((b) => b.sets.forEach((st) => st.questions.forEach((q, j) => ok(q.solution.length >= 4, `exercise ${st.level}#${j} solution shorter than 4 steps`))))
})

// ---------- Z4: pins spot-checks (the engine's verdicts ship) ----------
section('Z4-pins', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  const l = chapter5.lessons[0]
  const all = textsOf(l.blocks).join('\n')
  const must: [string, string][] = [
    ['two-literal wins D8/D9', 'wz′'],
    ['unshrinkable D0 cover', 'w′x′y′z′'],
    ['priority derivation result', 'the priority discipline in two product terms'],
    ['demux equivalence', 'a demultiplexer is EXACTLY a decoder whose enable input carries the data'],
    ['one-cold mirror word', '11111011'],
    ['absorption census', 'EXACTLY TWICE'],
    ['one-hot census', 'one-hot on all 8 rows'],
    ['composition identity', 'D_i = m_i(x, y, z)'],
    ['expander caption', 'composition preserves the one-hot law'],
    ['carry flagship (majority taps)', 'majority rows'],
    ['bottom-band walk', 'absorbs THREE invalid cells'],
    ['guard absorption identity', 'A + A′B = A + B'],
  ]
  must.forEach(([name, s]) => ok(all.includes(s), `pins: ${name} string "${s}" not found in shipped prose`))
})

// ---------- Z5: book wiring + global id uniqueness ----------
section('Z5-wiring', () => {
  const ok = (globalThis as any).__ok as (c: boolean, m: string) => void
  ok(digitalLogicDesign.title === 'Digital Logic Design', 'book title')
  const ch5 = digitalLogicDesign.chapters.find((c) => c.number === 5)
  ok(ch5 !== undefined, 'chapter 5 not in book')
  ok(ch5!.status === 'in-progress', 'book-level ch.5 status (OPEN)')
  ok(ch5!.lessons.length === 1, 'book-level ch.5 lessons (1 of 6)')
  ok(ch5!.plannedLessons.length === 5, 'book-level ch.5 plannedLessons (5 remaining)')
  const ch4 = digitalLogicDesign.chapters.find((c) => c.number === 4)
  ok(ch4 !== undefined && ch4!.status === 'complete' && ch4!.lessons.length === 6, 'ch.4 still complete 6/6 after wiring')
  const total = digitalLogicDesign.chapters.reduce((n, c) => n + c.lessons.length, 0)
  ok(total === 25, `DLD book lessons ${total} !== 25 (24 + 5.1)`)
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
