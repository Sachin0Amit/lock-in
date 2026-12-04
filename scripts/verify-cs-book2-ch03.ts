export {}
/**
 * verify-cs-book2-ch03.ts — FULL-CLOSE census for Digital Logic Design ch.3
 * 'Simplification of Boolean Functions' (CS RUN 22, 2026-12-04: seats 3.2,
 * 3.3, 3.4 and 3.R landed on RUN 21's staged open — the chapter CLOSED
 * COMPLETE, five lessons). Verifies identity verbatim per lesson, quiz keys
 * verbatim AND pairwise distinct AND disjoint from the CF census AND DLD
 * ch.1's and ch.2's banked keys, word floors, figure counts, quiz 5x5,
 * entity law (no literal HTML entities in text fields), book wiring
 * (chapter3 imported, status complete, plannedLessons empty), global
 * lesson-id uniqueness, and the pinned witnesses per seat (the arithmetic
 * lives in scripts/pins_dld3.py — the pins below are the engine's printed
 * values, re-run GREEN at close).
 */
import { chapter3 } from '../src/data/library/books/computer-science/digital-logic-design/ch-03'
import { digitalLogicDesign } from '../src/data/library/books/computer-science/digital-logic-design/book'
import { computerFundamentals } from '../src/data/library/books/computer-science/computer-fundamentals/book'
import { countLessonWords, type Lesson } from '../src/data/library/types'
import { allBooks } from '../src/data/library/index'

let P = 0; let F = 0
const fails: string[] = []
function ok(name: string, cond: boolean, detail = '') {
  if (cond) { P++ } else { F++; fails.push(name + (detail ? ' :: ' + detail : '')) }
}

// ---- chapter-level shape: CLOSED COMPLETE ----
ok('Z1 chapter 3 lessons = 5 (CLOSED COMPLETE)', chapter3.lessons.length === 5, `got ${chapter3.lessons.length}`)
ok('Z2 chapter 3 status complete', chapter3.status === 'complete', chapter3.status)
ok('Z3 plannedLessons empty', Array.isArray(chapter3.plannedLessons) && chapter3.plannedLessons.length === 0, JSON.stringify(chapter3.plannedLessons))
ok('Z4 slug verbatim', chapter3.slug === 'simplification', chapter3.slug)
ok('Z5 title verbatim', chapter3.title === 'Simplification of Boolean Functions', chapter3.title)

type Seat = { id: string; number: string; title: string; key: string; minWords: number; minEx: number }
const SEATS: Seat[] = [
  { id: 'dld-map-method-two-three-vars', number: '3.1', title: 'The Map Method: Two and Three Variables', key: '2,0,4,3,1', minWords: 7000, minEx: 7 },
  { id: 'dld-four-variable-maps-beyond', number: '3.2', title: 'Four-Variable Maps and Beyond', key: '4,2,1,0,3', minWords: 7000, minEx: 7 },
  { id: 'dld-nand-nor-implementation', number: '3.3', title: 'NAND and NOR Implementation', key: '1,4,3,2,0', minWords: 7000, minEx: 7 },
  { id: 'dld-dont-cares-tabulation-method', number: '3.4', title: 'Don\u2019t-Cares and the Tabulation Method', key: '3,1,0,2,4', minWords: 7000, minEx: 6 },
  { id: 'dld-unit-3-completion-review', number: '3.R', title: 'Unit 3 Completion Review', key: '4,0,3,1,2', minWords: 7000, minEx: 10 },
]

const textsOf = (L: Lesson): string[] => {
  const texts: string[] = []
  for (const b of L.blocks) {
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
    if (b.kind === 'list') texts.push(...(b as { items: string[] }).items)
  }
  return texts
}

const keys: string[] = []
for (let i = 0; i < SEATS.length; i++) {
  const s = SEATS[i]
  const L = chapter3.lessons[i]
  const tag = `seat ${s.number}`
  ok(`Z6${i}a ${tag} id verbatim`, L.id === s.id, L.id)
  ok(`Z6${i}b ${tag} number verbatim`, L.number === s.number, L.number)
  ok(`Z6${i}c ${tag} title verbatim`, L.title === s.title, L.title)
  const w = countLessonWords(L)
  ok(`Z6${i}d ${tag} word floor ${s.minWords}`, w >= s.minWords, `${w} words`)
  const quiz = L.blocks.find(b => b.kind === 'quiz') as { items: { answer: number; options: string[] }[] } | undefined
  ok(`Z6${i}e ${tag} quiz exists with 5 items`, !!quiz && quiz.items.length === 5)
  if (quiz) {
    const k = quiz.items.map(it => it.answer).join(',')
    keys.push(k)
    ok(`Z6${i}f ${tag} quiz key verbatim [${s.key}]`, k === s.key, k)
    ok(`Z6${i}g ${tag} quiz 5 options per item`, quiz.items.every(it => it.options.length === 5))
  }
  const ex = L.blocks.find(b => b.kind === 'exercises') as { sets: { questions: { figures?: unknown[] }[] }[] } | undefined
  const nQ = ex ? ex.sets.reduce((a, x) => a + x.questions.length, 0) : 0
  ok(`Z6${i}h ${tag} exercises >= ${s.minEx} questions`, nQ >= s.minEx, String(nQ))
  const bodyFigs = L.blocks.filter(b => b.kind === 'figure').length
  ok(`Z6${i}i ${tag} body figures 2-4`, bodyFigs >= 2 && bodyFigs <= 4, String(bodyFigs))
  let solFigs = 0
  for (const b of L.blocks) {
    if (b.kind === 'exercises') {
      for (const set of (b as { sets: { questions: { figures?: unknown[] }[] }[] }).sets) {
        for (const q of set.questions) solFigs += (q.figures ?? []).length
      }
    }
  }
  ok(`Z6${i}j ${tag} solution figures >= 2`, solFigs >= 2, String(solFigs))
  const entityHits = textsOf(L).filter(t => /&#\d+;/.test(t)).length
  ok(`Z6${i}k ${tag} entity law zero-hit`, entityHits === 0, `${entityHits} hits`)
}

// ---- key census: pairwise distinct + disjoint from CF + ch.1 + ch.2 ----
const cfKeys = new Set<string>()
for (const ch of computerFundamentals.chapters) {
  for (const l of ch.lessons) {
    const q = l.blocks.find(b => b.kind === 'quiz') as { items: { answer: number }[] } | undefined
    if (q) cfKeys.add(q.items.map(it => it.answer).join(','))
  }
}
const ch1Keys = new Set(['2,4,1,0,3', '1,2,1,2,3', '1,2,2,0,2', '1,0,1,1,1', '4,0,2,1,3', '0,3,4,2,1', '4,2,0,3,1', '3,4,1,0,2'])
const ch2Keys = new Set(['1,3,4,2,0', '0,1,3,4,2', '2,4,0,1,3', '2,1,4,0,3', '0,2,1,4,3'])
ok('Z7 five keys pairwise distinct', new Set(keys).size === 5, keys.join(' | '))
ok('Z8 keys disjoint from CF census', keys.every(k => !cfKeys.has(k)))
ok('Z9 keys disjoint from DLD ch.1 census', keys.every(k => !ch1Keys.has(k)))
ok('Z10 keys disjoint from DLD ch.2 census', keys.every(k => !ch2Keys.has(k)))
ok('Z11 every key a full permutation of 0..4', keys.every(k => k.split(',').map(Number).sort().join(',') === '0,1,2,3,4'))

// ---- pinned witness spot-checks inside the shipped text (engine values) ----
const T = (i: number) => chapter3.lessons[i].blocks.map(b => JSON.stringify(b)).join(' ')
ok('Z20 witness 3.1: cyclic flagship minterms', T(0).includes('\u03a3(0, 1, 2, 5, 6, 7)'))
ok('Z21 witness 3.1: cover A', T(0).includes('x\u2032y\u2032 + yz\u2032 + xz'))
ok('Z22 witness 3.1: cover B', T(0).includes('x\u2032z\u2032 + y\u2032z + xy'))
ok('Z23 witness 3.2: flagship F = y + y\u2032w\u2032', T(1).includes('y + y\u2032w\u2032'))
ok('Z24 witness 3.2: corner quad {0,2,8,10}', T(1).includes('{0, 2, 8, 10}') || T(1).includes('{0,2,8,10}'))
ok('Z25 witness 3.2: POS H = (x + y)(z + w\u2032)', T(1).includes('(x + y)(z + w\u2032)'))
ok('Z26 witness 3.2: five-variable K2', T(1).includes('z\u2032w\u2032 + A\u2032x\u2032zw') || T(1).includes("A'x'zw") || T(1).includes("A\u2032x\u2032zw"))
ok('Z27 witness 3.3: AOI factorization', T(2).includes('(x\u2032 + y\u2032)(z\u2032 + w\u2032)'))
ok('Z28 witness 3.3: the two-level law flagship net', T(2).includes('x\u2032y\u2032 + yz\u2032 + xz') || T(2).includes('NAND-NAND'))
ok('Z29 witness 3.4: BCD detector with dc', T(3).includes('B3 + B2B1 + B2B0') || T(3).includes('B\u2083 + B\u2082B\u2081 + B\u2082B\u2080'))
ok('Z30 witness 3.4: QM Run 2 forced cover', T(3).includes('x\u2032w\u2032 + zw\u2032 + y\u2032') || T(3).includes("x'w' + zw' + y'"))
ok('Z31 witness 3.R: the skills-ladder recompute present', (T(4).includes('x\u2032y\u2032 + yz\u2032 + xz') || T(4).includes("x'y' + yz' + xz")) && (T(4).includes('x\u2032w\u2032 + zw\u2032 + y\u2032') || T(4).includes("x'w' + zw' + y'")))

// ---- book wiring + global uniqueness ----
ok('Z32 book wiring: DLD book carries 3 chapters with lessons', digitalLogicDesign.chapters.filter(c => c.lessons.length > 0).length === 3, String(digitalLogicDesign.chapters.filter(c => c.lessons.length > 0).length))
const seen = new Set<string>(); let dup = 0
for (const book of allBooks) for (const ch of book.chapters) for (const l of ch.lessons) { if (seen.has(l.id)) dup++; seen.add(l.id) }
ok('Z33 global lesson-id uniqueness (no new dups)', dup === 0, `${dup} dups`)
ok('Z34 DLD book carries exactly 18 lessons (ch.1 8 + ch.2 5 + ch.3 5); registry total ' + seen.size, digitalLogicDesign.chapters.reduce((s, c) => s + c.lessons.length, 0) === 18 && seen.size >= 369, String(seen.size))

console.log(`\nverify-cs-book2-ch03 (FULL CLOSE): ${P} PASS, ${F} FAIL`)
if (F > 0) { console.log('FAILURES:'); for (const f of fails) console.log('  - ' + f); process.exit(1) }
console.log('ALL GREEN')
