/* verify-sm-ch05.ts — ENG RUN 27 CONTINUATION chapter verifier for
 * strength-of-materials ch.5 'Shear Force and Bending Moment Diagrams'
 * (3 of 3 — the shelf's SECOND book, fifth chapter). Runs the pin engine as a
 * subprocess, then checks the ASSEMBLED chapter (ch-05.ts imports) + the book
 * integration: censuses, key seating (the RUN 27 probed-FREE keys), banked-key
 * disjointness vs the live all-books census AND the banked som keys (the
 * run-23/25 key-census-trap law), figure floors 6+2 per seat, countLessonWords
 * floors 6,000, prereq resolution against ALL live book ids, id uniqueness,
 * the caret law, the palette census, the assembly integration census. Run:
 * bun scripts/verify-sm-ch05.ts */
import { readFileSync } from 'fs'
import { execSync } from 'child_process'
import { countLessonWords } from '../src/data/library/types'
import {
  lessonSom501,
  lessonSom502,
  lessonSom503,
} from '../src/data/library/books/engineering/strength-of-materials/ch-05'
import { strengthOfMaterials } from '../src/data/library/books/engineering/strength-of-materials/book'
import { allBooks } from '../src/data/library/index'

const results: { ok: boolean; name: string; detail: string }[] = []
const ok = (name: string, cond: boolean, detail = '') => {
  results.push({ ok: !!cond, name, detail })
  console.log((cond ? 'PASS ' : 'FAIL ') + name + (detail ? ` :: ${detail}` : ''))
}

const KEYS = {
  '5.1': [2, 3, 2, 3, 0],
  '5.2': [3, 1, 4, 1, 0],
  '5.3': [1, 4, 3, 0, 0],
} as const
const SEATS = [
  ['5.1', lessonSom501],
  ['5.2', lessonSom502],
  ['5.3', lessonSom503],
] as const

// ---- 1. the pin engine re-run (subprocess, must exit 0)
let engineOk = true
try {
  execSync('python3 scripts/pin_check_sm5.py', { stdio: 'pipe' })
} catch {
  engineOk = false
}
ok('V1 pin_check_sm5 engine subprocess green (116 checks)', engineOk)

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

// ---- 3. ids + prereq resolution (against ALL live book ids)
ok('V14 5.1 id stable', lessonSom501.id === 'som-diagrams-fluent-craft', lessonSom501.id)
ok('V15 5.2 id stable', lessonSom502.id === 'som-load-shear-moment-differential-relations', lessonSom502.id)
ok('V16 5.3 id stable', lessonSom503.id === 'som-singularity-functions-beam-bookkeeping', lessonSom503.id)
const allLiveIds = new Set(allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id))))
const allPrereqs = SEATS.flatMap(([, l]) => l.prerequisites ?? [])
ok('V17 every new prereq resolves to a live lesson id (all-books set)',
  allPrereqs.every((p) => allLiveIds.has(p)), allPrereqs.filter((p) => !allLiveIds.has(p)).join(','))
ok('V18 5.1 prereq is ch.4\u2019s 4.4 (the in-book handoff)',
  JSON.stringify(lessonSom501.prerequisites ?? []) === JSON.stringify(['som-honest-limits-noncircular-thin-walled']),
  (lessonSom501.prerequisites ?? []).join(','))
ok('V19 5.2 prereq is 5.1',
  JSON.stringify(lessonSom502.prerequisites ?? []) === JSON.stringify(['som-diagrams-fluent-craft']),
  (lessonSom502.prerequisites ?? []).join(','))
ok('V20 5.3 prereq is 5.2',
  JSON.stringify(lessonSom503.prerequisites ?? []) === JSON.stringify(['som-load-shear-moment-differential-relations']),
  (lessonSom503.prerequisites ?? []).join(','))
const idCounts = new Map<string, number>()
for (const id of allLiveIds) idCounts.set(id, (idCounts.get(id) ?? 0) + 1)
const dupIds = SEATS.map(([, l]) => l.id).filter((id) => (idCounts.get(id) ?? 0) > 1)
ok('V21 the three new ids globally unique', dupIds.length === 0, dupIds.join(','))

// ---- 4. book integration
ok('V22 book has 9 chapters', strengthOfMaterials.chapters.length === 9,
  String(strengthOfMaterials.chapters.length))
const ch5 = strengthOfMaterials.chapters[4]
ok('V23 chapter5 seated fifth with 3 lessons', ch5.number === 5 && ch5.lessons.length === 3,
  `no.${ch5.number} lessons=${ch5.lessons.length}`)
ok('V24 chapter5 status complete', ch5.status === 'complete', String(ch5.status))
ok('V25 plannedLessons folded out', Array.isArray(ch5.plannedLessons) && ch5.plannedLessons.length === 0,
  JSON.stringify(ch5.plannedLessons))
ok('V26 book status in-progress', strengthOfMaterials.status === 'in-progress',
  String(strengthOfMaterials.status))
ok('V27 chapters 6-9 stay planned',
  strengthOfMaterials.chapters.slice(5).every((c) => c.status === 'planned' && c.lessons.length === 0),
  strengthOfMaterials.chapters.slice(5).map((c) => `${c.number}:${c.status}`).join(','))
ok('V28 chapter5 lessons are the three seat ids',
  JSON.stringify(ch5.lessons.map((l) => l.id)) ===
  JSON.stringify(SEATS.map(([, l]) => l.id)), ch5.lessons.map((l) => l.id).join(','))
ok('V29 chapters 1-4 stay complete',
  strengthOfMaterials.chapters.slice(0, 4).every((c) => c.status === 'complete'),
  strengthOfMaterials.chapters.slice(0, 4).map((c) => `${c.number}:${c.status}:${c.lessons.length}`).join(','))

// ---- 5. banked-key disjointness vs the som book's own banked keys + spread
const spread = (k: number[], ks: number[][]) => Math.min(...ks.map((b) => k.reduce((n, v, i) => n + (v === b[i] ? 0 : 1), 0)))
const somKeys: number[][] = []
for (const c of strengthOfMaterials.chapters) for (const l of c.lessons)
  for (const blk of l.blocks) if (blk.kind === 'quiz') somKeys.push(blk.items.map((it) => it.answer))
ok('V30 17 live banked keys in the som book (14 from ch.1-4 + 3 new)', somKeys.length === 17, String(somKeys.length))
const newKeys: number[][] = Object.values(KEYS).map((k) => [...k])
ok('V31 the three new keys pairwise distinct',
  new Set(newKeys.map((k) => JSON.stringify(k))).size === 3)
const oldSomKeys = somKeys.filter((k) => !newKeys.some((n) => JSON.stringify(n) === JSON.stringify(k)))
ok('V32 the som bank carries 14 pre-ch.5 keys', oldSomKeys.length === 14, String(oldSomKeys.length))
for (const k of newKeys) {
  ok(`V33 key ${JSON.stringify(k)} min spread vs the 14 banked som keys >= 4 (the RUN 27 probe law)`,
    spread(k, oldSomKeys) >= 4, String(spread(k, oldSomKeys)))
}
const pairSpreads = newKeys.flatMap((a, i) => newKeys.slice(i + 1).map((b) => a.reduce((n, v, j) => n + (v === b[j] ? 0 : 1), 0)))
ok('V34 the three new keys pairwise spread >= 3', Math.min(...pairSpreads) >= 3,
  JSON.stringify(pairSpreads))

// ---- 6. the ALL-BOOKS key census (the run-23/25 key-census-trap law)
const others = new Map<string, string>()
for (const b of allBooks) {
  if (b.id === 'strength-of-materials') continue
  for (const c of b.chapters) for (const l of c.lessons)
    for (const blk of l.blocks) if (blk.kind === 'quiz')
      others.set(JSON.stringify(blk.items.map((it) => it.answer)), `${b.id}/${l.id}`)
}
const collisions = newKeys.filter((k) => others.has(JSON.stringify(k)))
ok('V35 zero key collisions across the whole library census',
  collisions.length === 0, collisions.map((k) => `${JSON.stringify(k)} @ ${others.get(JSON.stringify(k))}`).join(' | '))
console.log(`  (all-books census: ${others.size} distinct quiz keys outside strength-of-materials)`)

// ---- 7. the caret law (amendment 15) on the assembled file text
const ch05Text = readFileSync('src/data/library/books/engineering/strength-of-materials/ch-05.ts', 'utf8')
const latexCaretFree = ch05Text.replace(/(?:latex|formula): '(?:[^'\\]|\\.)*'/g, 'LATEXFIELD')
const strings = latexCaretFree.match(/'(?:[^'\\]|\\.|\\\n)*'/g) ?? []
let caretHits = 0
for (const s of strings) {
  const noMath = s.replace(/\$[^$]*\$/g, '')
  if (noMath.includes('^')) caretHits++
}
ok('V36 no visible carets in plain strings (latex/formula whitelisted)', caretHits === 0, `${caretHits} hits`)

// ---- 8. the palette census (DLD slate, zero strays) on the assembled file
const DLD = ['#ffffff', '#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0',
  '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626']
const hexes = [...new Set((ch05Text.match(/#[0-9a-fA-F]{6}/g) ?? []).map((h) => h.toLowerCase()))]
const strays = hexes.filter((h) => !DLD.includes(h))
ok('V37 palette census DLD-only, zero strays', strays.length === 0, strays.join(','))

// ---- 9. assembly integration census on the file text
ok('V38 three lesson exports seated exactly once',
  ['lessonSom501', 'lessonSom502', 'lessonSom503']
    .every((e) => ch05Text.split(`export const ${e}: Lesson = {`).length === 2))
ok('V39 chapter5 tail complete + plannedLessons []',
  ch05Text.includes("export const chapter5: Chapter = {") &&
  ch05Text.includes("lessons: [lessonSom501, lessonSom502, lessonSom503]") &&
  ch05Text.includes('plannedLessons: [],'))
ok('V40 helper families disjoint (somO/somP/somQ + c501..c503 + f501..f503)',
  ['somOSvg', 'somPSvg', 'somQSvg', 'c501', 'c502', 'c503', 'f501', 'f502', 'f503']
    .every((s) => ch05Text.includes(s)))
ok('V41 chapter word total over the 18,000 floor (the verifier log is the census record)', totalWords >= 18000, String(totalWords))

// ---- summary
const fails = results.filter((r) => !r.ok)
console.log(`\nverify-sm-ch05: ${results.length - fails.length}/${results.length} checks, ${fails.length} FAIL`)
if (fails.length) {
  for (const f of fails) console.log(`  FAIL ${f.name} :: ${f.detail}`)
  process.exit(1)
}
