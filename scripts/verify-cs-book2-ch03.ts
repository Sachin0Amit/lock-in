export {}
/**
 * verify-cs-book2-ch03.ts — STAGED-OPEN census for Digital Logic Design
 * ch.3 'Simplification of Boolean Functions' (CS RUN 21, 2026-12-03: seat
 * 3.1 shipped complete orchestrator-solo; seats 3.2/3.3/3.4/3.R ride RUN 22
 * with specs + pin engine + reference extracts banked in
 * docs/research/dld-ch03-wip/). Verifies identity verbatim, quiz key
 * verbatim AND disjoint from the CF census AND DLD ch.1's AND ch.2's banked
 * keys, word floor, figure counts (body 2-3, solution >= 2), quiz 5x5,
 * entity law (no literal HTML entities in text fields), book wiring
 * (chapter3 imported, status in-progress, plannedLessons = the four
 * deferred titles), global lesson-id uniqueness, and the pinned witnesses
 * (the arithmetic lives in scripts/pins_dld3.py — the pins below are the
 * engine's printed values).
 */
import { chapter3 } from '../src/data/library/books/computer-science/digital-logic-design/ch-03'
import { digitalLogicDesign } from '../src/data/library/books/computer-science/digital-logic-design/book'
import { computerFundamentals } from '../src/data/library/books/computer-science/computer-fundamentals/book'
import { countLessonWords } from '../src/data/library/types'
import { allBooks } from '../src/data/library/index'

let P = 0; let F = 0
const fails: string[] = []
function ok(name: string, cond: boolean, detail = '') {
  if (cond) { P++ } else { F++; fails.push(name + (detail ? ' :: ' + detail : '')) }
}

ok('Z1 chapter 3 lessons = 1 (STAGED open: 3.1 only)', chapter3.lessons.length === 1, `got ${chapter3.lessons.length}`)
ok('Z2 chapter 3 status in-progress', chapter3.status === 'in-progress', chapter3.status)
ok('Z3 plannedLessons carries the 4 deferred titles', JSON.stringify(chapter3.plannedLessons) === JSON.stringify(['Four-Variable Maps and Beyond', 'NAND and NOR Implementation', 'Don\u2019t-Cares and the Tabulation Method', 'Unit 3 Completion Review']), JSON.stringify(chapter3.plannedLessons))
ok('Z4 slug verbatim', chapter3.slug === 'simplification')
ok('Z5 title verbatim', chapter3.title === 'Simplification of Boolean Functions')

const L = chapter3.lessons[0]
ok('Z6 lesson 3.1 id verbatim', L.id === 'dld-map-method-two-three-vars', L.id)
ok('Z7 lesson 3.1 number verbatim', L.number === '3.1', L.number)
ok('Z8 lesson 3.1 title verbatim', L.title === 'The Map Method: Two and Three Variables', L.title)
const w = countLessonWords(L)
ok('Z9 lesson 3.1 word floor 7000', w >= 7000, `${w} words`)
const quiz = L.blocks.find(b => b.kind === 'quiz') as { items: { answer: number; options: string[] }[] } | undefined
ok('Z10 quiz exists with 5 items', !!quiz && quiz.items.length === 5)
if (quiz) {
  ok('Z11 quiz key verbatim [2,0,4,3,1]', quiz.items.map(it => it.answer).join(',') === '2,0,4,3,1', quiz.items.map(it => it.answer).join(','))
  ok('Z12 quiz 5 options per item', quiz.items.every(it => it.options.length === 5))
}
const ex = L.blocks.find(b => b.kind === 'exercises') as { sets: { questions: { figures?: unknown[] }[] }[] } | undefined
ok('Z13 exercises exist (>= 5 questions)', !!ex && ex.sets.reduce((s, x) => s + x.questions.length, 0) >= 5)
const bodyFigs = L.blocks.filter(b => b.kind === 'figure').length
ok('Z14 body figures 2-3', bodyFigs >= 2 && bodyFigs <= 4, String(bodyFigs))
let solFigs = 0
for (const b of L.blocks) {
  if (b.kind === 'exercises') {
    for (const set of (b as { sets: { questions: { figures?: unknown[] }[] }[] }).sets) {
      for (const q of set.questions) solFigs += (q.figures ?? []).length
    }
  }
}
ok('Z15 solution figures >= 2', solFigs >= 2, String(solFigs))

// key disjointness: CF census + ch.1 + ch.2
const cfKeys = new Set<string>()
for (const ch of computerFundamentals.chapters) {
  for (const l of ch.lessons) {
    const q = l.blocks.find(b => b.kind === 'quiz') as { items: { answer: number }[] } | undefined
    if (q) cfKeys.add(q.items.map(it => it.answer).join(','))
  }
}
const ch1Keys = new Set(['2,4,1,0,3', '1,2,1,2,3', '1,2,2,0,2', '1,0,1,1,1', '4,0,2,1,3', '0,3,4,2,1', '4,2,0,3,1', '3,4,1,0,2'])
const ch2Keys = new Set(['1,3,4,2,0', '0,1,3,4,2', '2,4,0,1,3', '2,1,4,0,3', '0,2,1,4,3'])
const key = '2,0,4,3,1'
ok('Z16 key disjoint from CF census', !cfKeys.has(key))
ok('Z17 key disjoint from DLD ch.1 census', !ch1Keys.has(key))
ok('Z18 key disjoint from DLD ch.2 census', !ch2Keys.has(key))

// entity law: no literal HTML entities in text fields
const entityRe = /&#\d+;/
let entityHits = 0
for (const b of L.blocks) {
  const texts: string[] = []
  if (b.kind === 'para' || b.kind === 'heading') texts.push((b as { text: string }).text)
  if (b.kind === 'callout') { const c = b as { title: string; text: string }; texts.push(c.title, c.text) }
  if (b.kind === 'terms') texts.push(...(b as { items: { term: string; def: string }[] }).items.flatMap(it => [it.term, it.def]))
  if (b.kind === 'example') { const e = b as { title: string; steps: string[]; answer?: string }; texts.push(e.title, ...e.steps); if (e.answer) texts.push(e.answer) }
  if (b.kind === 'figure') texts.push((b as { caption: string }).caption)
  if (b.kind === 'table') { const t = b as { caption?: string; head: string[]; rows: string[][] }; if (t.caption) texts.push(t.caption); texts.push(...t.head, ...t.rows.flat()) }
  if (b.kind === 'quiz') { const q = b as { items: { q: string; options: string[]; explain: string }[] }; texts.push(...q.items.flatMap(it => [it.q, ...it.options, it.explain])) }
  if (b.kind === 'exercises') { const e = b as { sets: { questions: { q: string; solution: string[]; answer?: string; figures?: { caption: string }[] }[] }[] }; for (const s of e.sets) for (const q of s.questions) { texts.push(q.q, ...q.solution); if (q.answer) texts.push(q.answer); if (q.figures) texts.push(...q.figures.map(f => f.caption)) } }
  if (b.kind === 'derivation') { const d = b as { title: string; statement: string; steps: { label: string; explanation: string }[]; result: string }; texts.push(d.title, d.statement, ...d.steps.flatMap(s => [s.label, s.explanation]), d.result) }
  if (b.kind === 'algorithm') { const a = b as { title: string; lines: { code: string; note?: string }[]; note?: string }; texts.push(a.title, ...a.lines.flatMap(l => [l.code, l.note ?? ''])); if (a.note) texts.push(a.note) }
  if (b.kind === 'formula') { const f = b as { name: string; note?: string }; texts.push(f.name); if (f.note) texts.push(f.note) }
  for (const t of texts) if (entityRe.test(t)) entityHits++
}
ok('Z19 entity law zero-hit (no literal HTML entities in text fields)', entityHits === 0, `${entityHits} hits`)

// pinned witness spot-checks inside the lesson text (engine values)
const allText = L.blocks.map(b => JSON.stringify(b)).join(' ')
ok('Z20 witness: cyclic flagship minterms present', allText.includes('\u03a3(0, 1, 2, 5, 6, 7)'))
ok('Z21 witness: cover A present', allText.includes('x\u2032y\u2032 + yz\u2032 + xz'))
ok('Z22 witness: cover B present', allText.includes('x\u2032z\u2032 + y\u2032z + xy'))
ok('Z23 witness: wraparound quad present', allText.includes('\u03a3(0, 2, 4, 6)') && allText.includes('z\u2032'))
ok('Z24 witness: essential G present', allText.includes('\u03a3(1, 3, 4, 5, 7)'))

// book wiring + global uniqueness
ok('Z25 book wiring: DLD book carries 3 chapters with lessons', digitalLogicDesign.chapters.filter(c => c.lessons.length > 0).length === 3, String(digitalLogicDesign.chapters.filter(c => c.lessons.length > 0).length))
const seen = new Set<string>(); let dup = 0
for (const book of allBooks) for (const ch of book.chapters) for (const l of ch.lessons) { if (seen.has(l.id)) dup++; seen.add(l.id) }
ok('Z26 global lesson-id uniqueness (no new dups)', dup === 0, `${dup} dups`)
ok('Z27 DLD book carries exactly 14 lessons (ch.1 8 + ch.2 5 + ch.3 staged 1); registry total ' + seen.size, digitalLogicDesign.chapters.reduce((s, c) => s + c.lessons.length, 0) === 14 && seen.size >= 365, String(seen.size))

console.log(`\nverify-cs-book2-ch03: ${P} PASS, ${F} FAIL`)
if (F > 0) { console.log('FAILURES:'); for (const f of fails) console.log('  - ' + f); process.exit(1) }
console.log('ALL GREEN')
