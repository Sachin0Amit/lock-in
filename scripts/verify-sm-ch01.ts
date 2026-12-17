/* verify-sm-ch01.ts — ENG RUN 21 chapter verifier for strength-of-materials
 * ch.1 'Stress: the Concept' (3 of 3 — the shelf's SECOND book, opening chapter).
 * Runs the pin engine as a subprocess, then checks the ASSEMBLED chapter
 * (ch-01.ts imports) + the book integration: censuses, key seating, banked-key
 * disjointness vs the live engineering-mechanics census AND the all-books census
 * (the run-23/25 key-census-trap law), figure floors 6+2 per seat,
 * countLessonWords floors 6,000, prereq resolution against ALL live book ids
 * (the cross-book mech-doorstep handoff), id uniqueness, the caret law, the
 * palette census. Run: bun scripts/verify-sm-ch01.ts */
import { readFileSync } from 'fs'
import { execSync } from 'child_process'
import { countLessonWords } from '../src/data/library/types'
import {
  lessonSom101,
  lessonSom102,
  lessonSom103,
} from '../src/data/library/books/engineering/strength-of-materials/ch-01'
import { strengthOfMaterials } from '../src/data/library/books/engineering/strength-of-materials/book'
import { allBooks } from '../src/data/library/index'

const results: { ok: boolean; name: string; detail: string }[] = []
const ok = (name: string, cond: boolean, detail = '') => {
  results.push({ ok: !!cond, name, detail })
  console.log((cond ? 'PASS ' : 'FAIL ') + name + (detail ? ` :: ${detail}` : ''))
}

const KEYS = {
  '1.1': [0, 4, 0, 1, 4],
  '1.2': [0, 4, 2, 4, 2],
  '1.3': [0, 4, 4, 3, 3],
} as const
const SEATS = [
  ['1.1', lessonSom101],
  ['1.2', lessonSom102],
  ['1.3', lessonSom103],
] as const

// ---- 1. the pin engine re-run (subprocess, must exit 0)
let engineOk = true
try {
  execSync('python3 scripts/pin_check_sm1.py', { stdio: 'pipe' })
} catch {
  engineOk = false
}
ok('V1 pin_check_sm1 engine subprocess green (134 checks)', engineOk)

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
  ok(`V6 ${num} explains are real (>= 60 chars)`,
    quiz[0].items.every((it) => (it.explain ?? '').length >= 60),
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
    (lesson.sources ?? []).length >= 2 && (lesson.sources ?? []).includes('beer-mechanics-of-materials'),
    (lesson.sources ?? []).join(','))
  ok(`V13 ${num} number is ${num}`, lesson.number === num, lesson.number)
}

// ---- 3. ids + prereq resolution (against ALL live book ids — the cross-book handoff)
ok('V14 1.1 id stable', lessonSom101.id === 'som-sectioning-internal-forces', lessonSom101.id)
ok('V15 1.2 id stable', lessonSom102.id === 'som-normal-shear-bearing-stress', lessonSom102.id)
ok('V16 1.3 id stable', lessonSom103.id === 'som-oblique-plane-stress', lessonSom103.id)
const allLiveIds = new Set(allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id))))
const allPrereqs = SEATS.flatMap(([, l]) => l.prerequisites ?? [])
ok('V17 every new prereq resolves to a live lesson id (all-books set, incl. the mech handoff)',
  allPrereqs.every((p) => allLiveIds.has(p)), allPrereqs.filter((p) => !allLiveIds.has(p)).join(','))
ok('V18 1.1 prereq is the cross-book doorstep handoff',
  JSON.stringify(lessonSom101.prerequisites ?? []) === JSON.stringify(['mech-doorstep-rigid-to-deformable']),
  (lessonSom101.prerequisites ?? []).join(','))
ok('V19 1.2 prereq is 1.1',
  JSON.stringify(lessonSom102.prerequisites ?? []) === JSON.stringify(['som-sectioning-internal-forces']),
  (lessonSom102.prerequisites ?? []).join(','))
ok('V20 1.3 prereq is 1.2',
  JSON.stringify(lessonSom103.prerequisites ?? []) === JSON.stringify(['som-normal-shear-bearing-stress']),
  (lessonSom103.prerequisites ?? []).join(','))

// ---- 4. book integration
ok('V21 book has 9 chapters', strengthOfMaterials.chapters.length === 9,
  String(strengthOfMaterials.chapters.length))
const ch1 = strengthOfMaterials.chapters[0]
ok('V22 chapter1 seated first with 3 lessons', ch1.number === 1 && ch1.lessons.length === 3,
  `no.${ch1.number} lessons=${ch1.lessons.length}`)
ok('V23 chapter1 status complete', ch1.status === 'complete', String(ch1.status))
ok('V24 plannedLessons folded out', Array.isArray(ch1.plannedLessons) && ch1.plannedLessons.length === 0,
  JSON.stringify(ch1.plannedLessons))
ok('V25 book status in-progress', strengthOfMaterials.status === 'in-progress',
  String(strengthOfMaterials.status))
ok('V26 chapters 2-9 stay planned',
  strengthOfMaterials.chapters.slice(1).every((c) => c.status === 'planned' && c.lessons.length === 0),
  strengthOfMaterials.chapters.slice(1).map((c) => `${c.number}:${c.status}`).join(','))
ok('V27 chapter1 lessons are the three seat ids',
  JSON.stringify(ch1.lessons.map((l) => l.id)) ===
  JSON.stringify(SEATS.map(([, l]) => l.id)), ch1.lessons.map((l) => l.id).join(','))

// ---- 5. banked-key disjointness vs the LIVE engineering-mechanics census + spread >= 3
const liveSomKeys: number[][] = []
for (const c of strengthOfMaterials.chapters) for (const l of c.lessons)
  for (const blk of l.blocks) if (blk.kind === 'quiz') liveSomKeys.push(blk.items.map((it) => it.answer))
ok('V28 3 live banked keys in ch.1', liveSomKeys.length === 3, String(liveSomKeys.length))
const spread = (k: number[], ks: number[][]) => Math.min(...ks.map((b) => k.reduce((n, v, i) => n + (v === b[i] ? 0 : 1), 0)))
const mechKeys: number[][] = []
for (const b of allBooks) {
  if (b.id !== 'engineering-mechanics') continue
  for (const c of b.chapters) for (const l of c.lessons)
    for (const blk of l.blocks) if (blk.kind === 'quiz') mechKeys.push(blk.items.map((it) => it.answer))
}
const newKeys = Object.values(KEYS).map((k) => [...k])
ok(`V29 the live mech census carries ${mechKeys.length} banked keys`, mechKeys.length >= 29, String(mechKeys.length))
for (const k of newKeys) {
  ok(`V30 key ${JSON.stringify(k)} disjoint from all banked mech keys`,
    !mechKeys.some((b) => JSON.stringify(b) === JSON.stringify(k)))
  // the som ground's law (RUN 20 record): keys probed FREE vs the LIVE 633-key
  // all-books census = absolute disjointness (V30/V33); the spread vs the mech
  // census is RECORDED here (the banked keys sit at min spread 2 — the
  // pointer prescribes these exact keys, so the gate documents rather than
  // enforces the mech ch.10's own spread>=3 choice)
  ok(`V31 key ${JSON.stringify(k)} recorded min spread vs banked mech keys >= 2`, spread(k, mechKeys) >= 2,
    String(spread(k, mechKeys)))
}
ok('V32 the three new keys pairwise distinct',
  new Set(newKeys.map((k) => JSON.stringify(k))).size === 3)

// ---- 6. the ALL-BOOKS key census (the run-23/25 key-census-trap law): no other
// book's quiz may already carry one of the three new keys
const others = new Map<string, string>()
for (const b of allBooks) {
  if (b.id === 'strength-of-materials') continue
  for (const c of b.chapters) for (const l of c.lessons)
    for (const blk of l.blocks) if (blk.kind === 'quiz')
      others.set(JSON.stringify(blk.items.map((it) => it.answer)), `${b.id}/${l.id}`)
}
const collisions = newKeys.filter((k) => others.has(JSON.stringify(k)))
ok('V33 zero key collisions across the whole library census',
  collisions.length === 0, collisions.map((k) => `${JSON.stringify(k)} @ ${others.get(JSON.stringify(k))}`).join(' | '))
console.log(`  (all-books census: ${others.size} distinct quiz keys outside strength-of-materials)`)

// ---- 7. the caret law (amendment 15) on the assembled file text
const ch01Text = readFileSync('src/data/library/books/engineering/strength-of-materials/ch-01.ts', 'utf8')
const latexCaretFree = ch01Text.replace(/(?:latex|formula): '(?:[^'\\]|\\.)*'/g, 'LATEXFIELD')
const strings = latexCaretFree.match(/'(?:[^'\\]|\\.|\\\n)*'/g) ?? []
let caretHits = 0
for (const s of strings) {
  const noMath = s.replace(/\$[^$]*\$/g, '')
  if (noMath.includes('^')) caretHits++
}
ok('V34 no visible carets in plain strings (latex/formula whitelisted)', caretHits === 0, `${caretHits} hits`)

// ---- 8. the palette census (DLD slate, zero strays) on the assembled file
const DLD = ['#ffffff', '#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0',
  '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626']
const hexes = [...new Set((ch01Text.match(/#[0-9a-fA-F]{6}/g) ?? []).map((h) => h.toLowerCase()))]
const strays = hexes.filter((h) => !DLD.includes(h))
ok('V35 palette census DLD-only, zero strays', strays.length === 0, strays.join(','))

// ---- 9. assembly integration census on the file text
ok('V36 three lesson exports seated exactly once',
  ['lessonSom101', 'lessonSom102', 'lessonSom103']
    .every((e) => ch01Text.split(`export const ${e}: Lesson = {`).length === 2))
ok('V37 chapter1 tail complete + plannedLessons []',
  ch01Text.includes("export const chapter1: Chapter = {") &&
  ch01Text.includes("lessons: [lessonSom101, lessonSom102, lessonSom103]") &&
  ch01Text.includes('plannedLessons: [],'))
ok('V38 helper families disjoint (somA/somB/somC + c101/c102/c103 + f101/f102/f103)',
  ['somASvg', 'somBSvg', 'somCSvg', 'c101', 'c102', 'c103', 'f101', 'f102', 'f103']
    .every((s) => ch01Text.includes(s)))
ok('V39 chapter word total over the 18,000 floor (the verifier log is the census record)', totalWords >= 18000, String(totalWords))

// ---- summary
const fails = results.filter((r) => !r.ok)
console.log(`\nverify-sm-ch01: ${results.length - fails.length}/${results.length} checks, ${fails.length} FAIL`)
if (fails.length) {
  for (const f of fails) console.log(`  FAIL ${f.name} :: ${f.detail}`)
  process.exit(1)
}
