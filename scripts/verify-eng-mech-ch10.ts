/* verify-eng-mech-ch10.ts — ENG RUN 19 chapter verifier for engineering-mechanics
 * ch.10 'Lagrange's Equations and the Doorstep' (4 of 4 — the BOOK-CLOSING chapter).
 * Runs the pin engine as a subprocess, then checks the ASSEMBLED chapter
 * (ch-10.ts imports) + the book integration: censuses, key seating, banked-key
 * disjointness vs the live book census AND the all-books census (the run-23/25
 * key-census-trap law), figure floors 6+2 per seat, countLessonWords floors
 * 6,000, prereq resolution, id uniqueness, the caret law, the palette census.
 * Run: bun scripts/verify-eng-mech-ch10.ts */
import { readFileSync } from 'fs'
import { execSync } from 'child_process'
import { countLessonWords } from '../src/data/library/types'
import {
  lessonMech1001,
  lessonMech1002,
  lessonMech1003,
  lessonMech1004,
} from '../src/data/library/books/engineering/engineering-mechanics/ch-10'
import { engineeringMechanics } from '../src/data/library/books/engineering/engineering-mechanics/book'
import { allBooks } from '../src/data/library/index'

const results: { ok: boolean; name: string; detail: string }[] = []
const ok = (name: string, cond: boolean, detail = '') => {
  results.push({ ok: !!cond, name, detail })
  console.log((cond ? 'PASS ' : 'FAIL ') + name + (detail ? ` :: ${detail}` : ''))
}

const KEYS = {
  '10.1': [0, 1, 1, 4, 2],
  '10.2': [0, 1, 4, 0, 1],
  '10.3': [0, 2, 2, 0, 4],
  '10.4': [0, 3, 0, 1, 1],
} as const
const SEATS = [
  ['10.1', lessonMech1001],
  ['10.2', lessonMech1002],
  ['10.3', lessonMech1003],
  ['10.4', lessonMech1004],
] as const

// ---- 1. the pin engine re-run (subprocess, must exit 0)
let engineOk = true
try {
  execSync('python3 scripts/pin_check_mech10.py', { stdio: 'pipe' })
} catch {
  engineOk = false
}
ok('V1 pin_check_mech10 engine subprocess green (78 checks)', engineOk)

// ---- 2. per-seat censuses from the ASSEMBLED chapter
let totalWords = 0
for (const [num, lesson] of SEATS) {
  const w = countLessonWords(lesson)
  totalWords += w
  ok(`V2 ${num} counted words >= 6,000 floor`, w >= 6000, `${w} words`)
  const key = KEYS[num as keyof typeof KEYS]
  const quiz = lesson.blocks.filter((b) => b.kind === 'quiz')
  ok(`V3 ${num} exactly one quiz block`, quiz.length === 1, String(quiz.length))
  const answers = quiz.flatMap((q) => q.items.map((it) => it.answer))
  ok(`V4 ${num} quiz key seated ${JSON.stringify(key)}`,
    JSON.stringify(answers) === JSON.stringify(key), JSON.stringify(answers))
  ok(`V5 ${num} five options per item`, quiz[0].items.length === 5 &&
    quiz[0].items.every((it) => it.options.length === 5),
    JSON.stringify(quiz[0].items.map((it) => it.options.length)))
  ok(`V6 ${num} explains are real (>= 40 chars)`,
    quiz[0].items.every((it) => (it.explain ?? '').length >= 40),
    String(Math.min(...quiz[0].items.map((it) => (it.explain ?? '').length))))
  const ex = lesson.blocks.filter((b) => b.kind === 'exercises')
  ok(`V7 ${num} one exercises block`, ex.length === 1, String(ex.length))
  const census = ex[0].sets.map((s) => s.questions.length)
  ok(`V8 ${num} exercise census 3/3/2/2/2/1`,
    JSON.stringify(census) === JSON.stringify([3, 3, 2, 2, 2, 1]), JSON.stringify(census))
  const bodyFigs = lesson.blocks.filter((b) => b.kind === 'figure').length
  ok(`V9 ${num} body figures >= 6`, bodyFigs >= 6, String(bodyFigs))
  const solFigs = ex[0].sets.reduce((n, s) => n + s.questions.reduce((m, q) =>
    m + ((q as { figures?: unknown[] }).figures?.length ?? 0), 0), 0)
  ok(`V10 ${num} solution figures >= 2`, solFigs >= 2, String(solFigs))
  const noAria = [...lesson.blocks.filter((b) => b.kind === 'figure').map((b) => (b as { svg: string }).svg),
    ...ex[0].sets.flatMap((s) => s.questions.flatMap((q) =>
      ((q as { figures?: { svg: string }[] }).figures ?? []).map((f) => f.svg)))]
    .filter((svg) => !svg.includes('role="img" aria-label=')).length
  ok(`V11 ${num} every figure carries role="img" aria-label`, noAria === 0, `${noAria} missing`)
  ok(`V12 ${num} sources carry the real book + registers`,
    (lesson.sources ?? []).length >= 2 && (lesson.sources ?? []).includes('chula-42-111-virtual-work'),
    (lesson.sources ?? []).join(','))
  ok(`V13 ${num} number is ${num}`, lesson.number === num, lesson.number)
}

// ---- 3. ids + prereq resolution (against ALL live book ids)
ok('V14 10.1 id stable', lessonMech1001.id === 'mech-generalised-coordinates-constraints', lessonMech1001.id)
ok('V15 10.2 id stable', lessonMech1002.id === 'mech-lagrange-equations-derived-worked', lessonMech1002.id)
ok('V16 10.3 id stable', lessonMech1003.id === 'mech-four-formulations-one-mechanics', lessonMech1003.id)
ok('V17 10.4 id stable', lessonMech1004.id === 'mech-doorstep-rigid-to-deformable', lessonMech1004.id)
const liveIds = new Set(engineeringMechanics.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
const allPrereqs = SEATS.flatMap(([, l]) => l.prerequisites ?? [])
ok('V18 every new prereq resolves to a live lesson id',
  allPrereqs.every((p) => liveIds.has(p)), allPrereqs.filter((p) => !liveIds.has(p)).join(','))
ok('V19 10.1 prereqs are the ch.6 lessons', JSON.stringify([...(lessonMech1001.prerequisites ?? [])].sort()) ===
  JSON.stringify(['mech-potential-energy-reading', 'mech-virtual-work-principle']),
  (lessonMech1001.prerequisites ?? []).join(','))
ok('V20 10.4 prereqs are its chapter siblings',
  JSON.stringify([...(lessonMech1004.prerequisites ?? [])].sort()) ===
  JSON.stringify(['mech-four-formulations-one-mechanics', 'mech-lagrange-equations-derived-worked']),
  (lessonMech1004.prerequisites ?? []).join(','))
ok('V21 29 lesson ids, all unique', liveIds.size === 29, String(liveIds.size))

// ---- 4. book integration
ok('V22 book has 10 chapters', engineeringMechanics.chapters.length === 10,
  String(engineeringMechanics.chapters.length))
const ch10 = engineeringMechanics.chapters[9]
ok('V23 chapter10 seated last with 4 lessons', ch10.number === 10 && ch10.lessons.length === 4,
  `no.${ch10.number} lessons=${ch10.lessons.length}`)
ok('V24 chapter10 status complete', ch10.status === 'complete', String(ch10.status))
ok('V25 plannedLessons folded out', Array.isArray(ch10.plannedLessons) && ch10.plannedLessons.length === 0,
  JSON.stringify(ch10.plannedLessons))
ok('V26 book status complete', engineeringMechanics.status === 'complete',
  String(engineeringMechanics.status))
ok('V27 chapter10 lessons are the four seat ids',
  JSON.stringify(ch10.lessons.map((l) => l.id)) ===
  JSON.stringify(SEATS.map(([, l]) => l.id)), ch10.lessons.map((l) => l.id).join(','))

// ---- 5. banked-key disjointness vs the LIVE mech census (chs 1-9) + spread >= 3
const liveMechKeys: number[][] = []
for (const c of engineeringMechanics.chapters) for (const l of c.lessons)
  for (const blk of l.blocks) if (blk.kind === 'quiz') liveMechKeys.push(blk.items.map((it) => it.answer))
ok('V28 25 live banked keys in chs 1-9 + 4 new = 29',
  liveMechKeys.length === 29, String(liveMechKeys.length))
const spread = (k: number[], ks: number[][]) => Math.min(...ks.map((b) => k.reduce((n, v, i) => n + (v === b[i] ? 0 : 1), 0)))
const oldKeys = liveMechKeys.slice(0, 25)
const newKeys = Object.values(KEYS).map((k) => [...k])
for (const k of newKeys) {
  ok(`V29 key ${JSON.stringify(k)} disjoint from all 25 banked chs-1-9 keys`,
    !oldKeys.some((b) => JSON.stringify(b) === JSON.stringify(k)))
  ok(`V30 key ${JSON.stringify(k)} min spread vs banked >= 3`, spread(k, oldKeys) >= 3,
    String(spread(k, oldKeys)))
}
ok('V31 the four new keys pairwise distinct',
  new Set(newKeys.map((k) => JSON.stringify(k))).size === 4)

// ---- 6. the ALL-BOOKS key census (the run-23/25 key-census-trap law): no other
// book's quiz may already carry one of the four new keys
const others = new Map<string, string>()
for (const b of allBooks) {
  if (b.id === 'engineering-mechanics') continue
  for (const c of b.chapters) for (const l of c.lessons)
    for (const blk of l.blocks) if (blk.kind === 'quiz')
      others.set(JSON.stringify(blk.items.map((it) => it.answer)), `${b.id}/${l.id}`)
}
const collisions = newKeys.filter((k) => others.has(JSON.stringify(k)))
ok('V32 zero key collisions across the whole library census',
  collisions.length === 0, collisions.map((k) => `${JSON.stringify(k)} @ ${others.get(JSON.stringify(k))}`).join(' | '))
console.log(`  (all-books census: ${others.size} distinct quiz keys outside engineering-mechanics)`)

// ---- 7. the caret law (amendment 15) on the assembled file text
const ch10Text = readFileSync('src/data/library/books/engineering/engineering-mechanics/ch-10.ts', 'utf8')
const latexCaretFree = ch10Text.replace(/(?:latex|formula): '(?:[^'\\]|\\.)*'/g, 'LATEXFIELD')
const strings = latexCaretFree.match(/'(?:[^'\\]|\\.|\\\n)*'/g) ?? []
let caretHits = 0
for (const s of strings) {
  const noMath = s.replace(/\$[^$]*\$/g, '')
  if (noMath.includes('^')) caretHits++
}
ok('V33 no visible carets in plain strings (latex/formula whitelisted)', caretHits === 0, `${caretHits} hits`)

// ---- 8. the palette census (DLD slate, zero strays) on the assembled file
const DLD = ['#ffffff', '#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0',
  '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626']
const hexes = [...new Set((ch10Text.match(/#[0-9a-fA-F]{6}/g) ?? []).map((h) => h.toLowerCase()))]
const strays = hexes.filter((h) => !DLD.includes(h))
ok('V34 palette census DLD-only, zero strays', strays.length === 0, strays.join(','))

// ---- 9. assembly integration census on the file text
ok('V35 four lesson exports seated exactly once',
  ['lessonMech1001', 'lessonMech1002', 'lessonMech1003', 'lessonMech1004']
    .every((e) => ch10Text.split(`export const ${e}: Lesson = {`).length === 2))
ok('V36 chapter10 tail complete + plannedLessons []',
  ch10Text.includes("export const chapter10: Chapter = {") &&
  ch10Text.includes("lessons: [lessonMech1001, lessonMech1002, lessonMech1003, lessonMech1004]") &&
  ch10Text.includes('plannedLessons: [],'))
ok('V37 no drift traps survive', !/(?<![a-z])tex: /.test(ch10Text) &&
  !/\bkey: \d/.test(ch10Text) && !ch10Text.includes("kind: 'terms', title:"))
const secs = (ch10Text.match(/const \w+Blocks\d*?: Block\[\] = \[/g) ?? []).length
ok('V38 33 section consts annotated (11 x 3 suffixed seats)', secs === 33, String(secs))
ok('V39 chapter word total over the 25,000 floor (the verifier log is the census record)', totalWords >= 25000, String(totalWords))

// ---- summary
const fails = results.filter((r) => !r.ok)
console.log(`\nverify-eng-mech-ch10: ${results.length - fails.length}/${results.length} checks, ${fails.length} FAIL`)
if (fails.length) {
  for (const f of fails) console.log(`  FAIL ${f.name} :: ${f.detail}`)
  process.exit(1)
}
