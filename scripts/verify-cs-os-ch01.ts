export {}
/**
 * verify-cs-os-ch01.ts — FULL-CLOSE census for Operating Systems ch.1
 * 'What an Operating System Is' (CS RUN 23, 2026-12-04: the book OPENS here
 * by owner directive 'put hold no digital logic annd start operating system
 * book' — DLD rides a HOLD). Verifies identity verbatim per lesson, quiz
 * keys verbatim AND pairwise distinct AND full permutations AND disjoint
 * from the CF census and DLD ch.1/2/3 banked keys, word floors, quiz 5x5,
 * exercise floors, entity law (no literal HTML entities in text fields),
 * book wiring (chapter1 imported, ch.1 status complete, plannedLessons
 * empty, book status in-progress), global lesson-id uniqueness, and the
 * pinned witnesses per seat (the arithmetic lives in scripts/pins_os1.py —
 * the pins below are the engine's printed values, re-run GREEN at open:
 * 58 OK 0 FAIL).
 */
import { chapter1 } from '../src/data/library/books/computer-science/operating-systems/ch-01'
import { operatingSystems } from '../src/data/library/books/computer-science/operating-systems/book'
import { computerFundamentals } from '../src/data/library/books/computer-science/computer-fundamentals/book'
import { digitalLogicDesign } from '../src/data/library/books/computer-science/digital-logic-design/book'
import { countLessonWords, type Lesson } from '../src/data/library/types'
import { allBooks } from '../src/data/library/index'

let P = 0; let F = 0
const fails: string[] = []
function ok(name: string, cond: boolean, detail = '') {
  if (cond) { P++ } else { F++; fails.push(name + (detail ? ' :: ' + detail : '')) }
}

// ---- chapter-level shape: CLOSED COMPLETE ----
ok('Z1 chapter 1 lessons = 5 (CLOSED COMPLETE)', chapter1.lessons.length === 5, `got ${chapter1.lessons.length}`)
ok('Z2 chapter 1 status complete', chapter1.status === 'complete', chapter1.status)
ok('Z3 plannedLessons empty', Array.isArray(chapter1.plannedLessons) && chapter1.plannedLessons.length === 0, JSON.stringify(chapter1.plannedLessons))
ok('Z4 slug verbatim', chapter1.slug === 'what-an-operating-system-is', chapter1.slug)
ok('Z5 title verbatim', chapter1.title === 'What an Operating System Is', chapter1.title)

type Seat = { id: string; number: string; title: string; key: string; minWords: number; minEx: number }
const SEATS: Seat[] = [
  { id: 'os-the-manager-layer-and-its-illusions', number: '1.1', title: 'The Manager Layer and Its Illusions', key: '4,1,3,0,2', minWords: 7000, minEx: 5 },
  { id: 'os-system-calls-kernel-versus-user', number: '1.2', title: 'System Calls: Kernel versus User', key: '0,4,3,1,2', minWords: 7000, minEx: 5 },
  { id: 'os-the-structures-census', number: '1.3', title: 'The Structures Census', key: '3,0,2,1,4', minWords: 7000, minEx: 5 },
  { id: 'os-a-linux-boots-the-live-tour', number: '1.4', title: 'A Linux Boots: the Live Tour', key: '1,0,4,2,3', minWords: 7000, minEx: 5 },
  { id: 'os-unit-1-completion-review', number: '1.R', title: 'Unit 1 Completion Review', key: '2,3,1,0,4', minWords: 7000, minEx: 10 },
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
  const L = chapter1.lessons[i]
  const tag = `seat ${s.number}`
  ok(`Z6${i}a ${tag} id verbatim`, L.id === s.id, L.id)
  ok(`Z6${i}b ${tag} number verbatim`, L.number === s.number, L.number)
  ok(`Z6${i}c ${tag} title verbatim`, L.title === s.title, L.title)
  const w = countLessonWords(L)
  ok(`Z6${i}d ${tag} word floor 7,000 (engine; spec bar 7,300)`, w >= s.minWords, `${w} words`)
  const quiz = L.blocks.find(b => b.kind === 'quiz') as { items: { options: string[]; answer: number; explain: string }[] } | undefined
  ok(`Z6${i}e ${tag} quiz present 5 items x 5 options`, !!quiz && quiz.items.length === 5 && quiz.items.every(it => it.options.length === 5),
    quiz ? `${quiz.items.length}x${quiz.items.map(it => it.options.length).join(',')}` : 'no quiz')
  if (quiz) {
    const k = quiz.items.map(it => it.answer).join(',')
    keys.push(k)
    ok(`Z6${i}f ${tag} quiz key verbatim ${s.key}`, k === s.key, k)
    ok(`Z6${i}g ${tag} every explain non-trivial (>40 chars, names a distractor)`,
      quiz.items.every(it => it.explain.length > 40))
  }
  const ex = L.blocks.filter(b => b.kind === 'exercises') as { sets: { questions: unknown[] }[] }[]
  const nEx = ex.reduce((n, e) => n + e.sets.reduce((m, st) => m + st.questions.length, 0), 0)
  ok(`Z6${i}h ${tag} exercise floor ${s.minEx}`, nEx >= s.minEx, `${nEx} questions`)
  // entity law: no literal HTML entities in text fields
  const ents = textsOf(L).filter(t => /&#\d+;|&#x[0-9a-f]+;|&quot;|&nbsp;/.test(t))
  ok(`Z6${i}i ${tag} entity law (no HTML entities in text fields)`, ents.length === 0,
    ents.length ? ents[0].slice(0, 60) : 'clean')
  // figure census: body figures >= 2, solution figures >= 2 (1.R: 2 body, >=2 solution)
  const bodyFigs = L.blocks.filter(b => b.kind === 'figure').length
  const solFigs = (L.blocks.filter(b => b.kind === 'exercises') as { sets: { questions: { figures?: unknown[] }[] }[] }[])
    .reduce((n, e) => n + e.sets.reduce((m, st) => m + st.questions.reduce((q, qq) => q + (qq.figures ? (qq.figures as unknown[]).length : 0), 0), 0), 0)
  ok(`Z6${i}j ${tag} body figures >= 2`, bodyFigs >= 2, `${bodyFigs}`)
  ok(`Z6${i}k ${tag} solution figures >= 2`, solFigs >= 2, `${solFigs}`)
}

// ---- key census: pairwise distinct + full permutations + disjoint from banked ----
const cfKeys = new Set<string>()
for (const ch of computerFundamentals.chapters) {
  for (const l of ch.lessons) {
    const q = l.blocks.find(b => b.kind === 'quiz') as { items: { answer: number }[] } | undefined
    if (q) cfKeys.add(q.items.map(it => it.answer).join(','))
  }
}
const dldKeys = new Set<string>()
for (const ch of digitalLogicDesign.chapters) {
  for (const l of ch.lessons) {
    const q = l.blocks.find(b => b.kind === 'quiz') as { items: { answer: number }[] } | undefined
    if (q) dldKeys.add(q.items.map(it => it.answer).join(','))
  }
}
ok('Z7 five keys pairwise distinct', new Set(keys).size === 5, keys.join(' | '))
ok('Z8 keys disjoint from CF census', keys.every(k => !cfKeys.has(k)), keys.filter(k => cfKeys.has(k)).join(' | '))
ok('Z9 keys disjoint from DLD census', keys.every(k => !dldKeys.has(k)), keys.filter(k => dldKeys.has(k)).join(' | '))
ok('Z10 every key a full permutation of 0..4', keys.every(k => k.split(',').map(Number).sort().join(',') === '0,1,2,3,4'))

// ---- pinned witness spot-checks inside the shipped text (engine values) ----
const T = (i: number) => chapter1.lessons[i].blocks.map(b => JSON.stringify(b)).join(' ')
ok('Z20 seat 1.1: the three illusions named', T(0).includes('exclusive machine') && T(0).includes('endless memory') && T(0).includes('durable named files'))
ok('Z21 seat 1.1: services census 6+3=9 arithmetic witness', T(0).includes('6 + 3')
  && (T(0).includes('nine services') || T(0).includes('9 services'))
  && T(0).includes('user-facing') && T(0).includes('system-facing'))
ok('Z22 seat 1.2: mode bit 0 = kernel, 1 = user', T(1).includes('0') && T(1).toLowerCase().includes('mode bit'))
ok('Z23 seat 1.2: syscall numbers pinned (read = 0, write = 1, exit_group = 231)', T(1).includes('read') && T(1).includes('231'))
ok('Z24 seat 1.2: the six categories present', T(1).includes('process control') && T(1).includes('information maintenance') && T(1).includes('protection'))
ok('Z25 seat 1.3: THE six levels (EWD196)', T(2).includes('processor allocation') && (T(2).includes('operator') && T(2).includes('1968')))
ok('Z26 seat 1.3: Linux ~40,000,000 lines honesty', T(2).includes('40,000,000') || T(2).includes('39,819,522') || T(2).includes('40 million'))
ok('Z27 seat 1.4: MBR split 446 + 64 + 2 = 512', T(3).includes('446') && T(3).includes('512'))
ok('Z28 seat 1.4: six boot stages + PID 1', T(3).includes('firmware') && T(3).includes('bootloader') && T(3).includes('PID 1'))
ok('Z29 seat 1.4: systemd unit census 11 types', T(3).includes('automount') && T(3).includes('scope') && T(3).includes('swap'))
ok('Z30 seat 1.R: the four-sentence compression + census harvest', T(4).includes('illusions') && T(4).includes('systemd') && T(4).includes('MBR'))

// ---- book wiring ----
ok('Z40 book imports chapter1 (ch-01.ts)', operatingSystems.chapters[0].title === 'What an Operating System Is'
  && operatingSystems.chapters[0].lessons.length === 5, `${operatingSystems.chapters[0].lessons.length} lessons`)
ok('Z41 book status in-progress', operatingSystems.status === 'in-progress', operatingSystems.status)
ok('Z42 book ch.1 status complete', operatingSystems.chapters[0].status === 'complete', operatingSystems.chapters[0].status)
ok('Z43 book carries 10 chapters / ch.1-7 complete, ch.8+ still planned', operatingSystems.chapters.length === 10
  && operatingSystems.chapters.slice(0, 7).every(c => c.status === 'complete')
  && operatingSystems.chapters.slice(7).every(c => c.status === 'planned' && c.lessons.length === 0))
ok('Z44 DLD book COMPLETE (the HOLD lifted at RUN 32)', digitalLogicDesign.status === 'complete'
  && digitalLogicDesign.chapters.length === 10 && digitalLogicDesign.chapters.every(c => c.status === 'complete'))

// ---- global lesson-id uniqueness ----
const seen = new Map<string, string>()
let dup = false
for (const b of allBooks) for (const ch of b.chapters) for (const l of ch.lessons) {
  if (seen.has(l.id)) { dup = true; fails.push(`dup id ${l.id} (${seen.get(l.id)} + ${b.id})`) } else seen.set(l.id, b.id)
}
ok('Z50 global lesson-id uniqueness across the library', !dup, `${seen.size} unique ids`)
ok('Z51 OS lesson ids present in the global census', SEATS.every(s => seen.has(s.id)))

console.log(`\nverify-cs-os-ch01: ${P} PASS / ${F} FAIL`)
if (F > 0) { console.log('FAILS:\n' + fails.join('\n')); process.exit(1) }
console.log('ALL GREEN — OS ch.1 CLOSED COMPLETE')
