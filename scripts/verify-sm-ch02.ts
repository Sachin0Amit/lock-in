/* verify-sm-ch02.ts — ENG RUN 22 chapter verifier for strength-of-materials
 * ch.2 'Strain and the Elastic Constants' (4 of 4 — the shelf's SECOND book,
 * second chapter). Runs the pin engine as a subprocess, then checks the
 * ASSEMBLED chapter (ch-02.ts imports) + the book integration: censuses,
 * key seating, banked-key disjointness vs the live all-books census AND the
 * banked som/mech keys (the run-23/25 key-census-trap law), figure floors
 * 6+2 per seat, countLessonWords floors 6,000, prereq resolution against ALL
 * live book ids, id uniqueness, the caret law, the palette census. Run:
 * bun scripts/verify-sm-ch02.ts */
import { readFileSync } from 'fs'
import { execSync } from 'child_process'
import { countLessonWords } from '../src/data/library/types'
import {
  lessonSom201,
  lessonSom202,
  lessonSom203,
  lessonSom204,
} from '../src/data/library/books/engineering/strength-of-materials/ch-02'
import { strengthOfMaterials } from '../src/data/library/books/engineering/strength-of-materials/book'
import { allBooks } from '../src/data/library/index'

const results: { ok: boolean; name: string; detail: string }[] = []
const ok = (name: string, cond: boolean, detail = '') => {
  results.push({ ok: !!cond, name, detail })
  console.log((cond ? 'PASS ' : 'FAIL ') + name + (detail ? ` :: ${detail}` : ''))
}

const KEYS = {
  '2.1': [3, 3, 3, 2, 1],
  '2.2': [1, 0, 4, 4, 1],
  '2.3': [1, 1, 1, 3, 4],
  '2.4': [1, 3, 1, 1, 3],
} as const
const SEATS = [
  ['2.1', lessonSom201],
  ['2.2', lessonSom202],
  ['2.3', lessonSom203],
  ['2.4', lessonSom204],
] as const

// ---- 1. the pin engine re-run (subprocess, must exit 0)
let engineOk = true
try {
  execSync('python3 scripts/pin_check_sm2.py', { stdio: 'pipe' })
} catch {
  engineOk = false
}
ok('V1 pin_check_sm2 engine subprocess green (100 checks)', engineOk)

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
ok('V14 2.1 id stable', lessonSom201.id === 'som-stress-strain-diagram', lessonSom201.id)
ok('V15 2.2 id stable', lessonSom202.id === 'som-hooke-poisson-shear-relation', lessonSom202.id)
ok('V16 2.3 id stable', lessonSom203.id === 'som-testing-laboratory-utm-hardness-impact', lessonSom203.id)
ok('V17 2.4 id stable', lessonSom204.id === 'som-deformation-elastic-plastic', lessonSom204.id)
const allLiveIds = new Set(allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id))))
const allPrereqs = SEATS.flatMap(([, l]) => l.prerequisites ?? [])
ok('V18 every new prereq resolves to a live lesson id (all-books set)',
  allPrereqs.every((p) => allLiveIds.has(p)), allPrereqs.filter((p) => !allLiveIds.has(p)).join(','))
ok('V19 2.1 prereq is ch.1\u2019s 1.3 (the in-book handoff)',
  JSON.stringify(lessonSom201.prerequisites ?? []) === JSON.stringify(['som-oblique-plane-stress']),
  (lessonSom201.prerequisites ?? []).join(','))
ok('V20 2.2 prereq is 2.1',
  JSON.stringify(lessonSom202.prerequisites ?? []) === JSON.stringify(['som-stress-strain-diagram']),
  (lessonSom202.prerequisites ?? []).join(','))
ok('V21 2.3 prereq is 2.2',
  JSON.stringify(lessonSom203.prerequisites ?? []) === JSON.stringify(['som-hooke-poisson-shear-relation']),
  (lessonSom203.prerequisites ?? []).join(','))
ok('V22 2.4 prereq is 2.3',
  JSON.stringify(lessonSom204.prerequisites ?? []) === JSON.stringify(['som-testing-laboratory-utm-hardness-impact']),
  (lessonSom204.prerequisites ?? []).join(','))

// ---- 4. book integration
ok('V23 book has 9 chapters', strengthOfMaterials.chapters.length === 9,
  String(strengthOfMaterials.chapters.length))
const ch2 = strengthOfMaterials.chapters[1]
ok('V24 chapter2 seated second with 4 lessons', ch2.number === 2 && ch2.lessons.length === 4,
  `no.${ch2.number} lessons=${ch2.lessons.length}`)
ok('V25 chapter2 status complete', ch2.status === 'complete', String(ch2.status))
ok('V26 plannedLessons folded out', Array.isArray(ch2.plannedLessons) && ch2.plannedLessons.length === 0,
  JSON.stringify(ch2.plannedLessons))
ok('V27 book status in-progress', strengthOfMaterials.status === 'in-progress',
  String(strengthOfMaterials.status))
ok('V28 chapters 3-9 stay planned',
  strengthOfMaterials.chapters.slice(2).every((c) => c.status === 'planned' && c.lessons.length === 0),
  strengthOfMaterials.chapters.slice(2).map((c) => `${c.number}:${c.status}`).join(','))
ok('V29 chapter2 lessons are the four seat ids',
  JSON.stringify(ch2.lessons.map((l) => l.id)) ===
  JSON.stringify(SEATS.map(([, l]) => l.id)), ch2.lessons.map((l) => l.id).join(','))
ok('V30 chapter1 stays complete with its 3 lessons',
  strengthOfMaterials.chapters[0].status === 'complete' && strengthOfMaterials.chapters[0].lessons.length === 3)

// ---- 5. banked-key disjointness vs the som book's own banked keys + spread
const spread = (k: number[], ks: number[][]) => Math.min(...ks.map((b) => k.reduce((n, v, i) => n + (v === b[i] ? 0 : 1), 0)))
const somKeys: number[][] = []
for (const c of strengthOfMaterials.chapters) for (const l of c.lessons)
  for (const blk of l.blocks) if (blk.kind === 'quiz') somKeys.push(blk.items.map((it) => it.answer))
ok('V31 7 live banked keys in the som book (3 from ch.1 + 4 new)', somKeys.length === 7, String(somKeys.length))
const newKeys = Object.values(KEYS).map((k) => [...k])
ok('V32 the four new keys pairwise distinct',
  new Set(newKeys.map((k) => JSON.stringify(k))).size === 4)
for (const k of newKeys) {
  const others = somKeys.filter((b) => JSON.stringify(b) !== JSON.stringify(k))
  ok(`V33 key ${JSON.stringify(k)} recorded min spread vs the som bank >= 3`, spread(k, others) >= 3,
    String(spread(k, others)))
}

// ---- 6. the ALL-BOOKS key census (the run-23/25 key-census-trap law)
const others = new Map<string, string>()
for (const b of allBooks) {
  if (b.id === 'strength-of-materials') continue
  for (const c of b.chapters) for (const l of c.lessons)
    for (const blk of l.blocks) if (blk.kind === 'quiz')
      others.set(JSON.stringify(blk.items.map((it) => it.answer)), `${b.id}/${l.id}`)
}
const collisions = newKeys.filter((k) => others.has(JSON.stringify(k)))
ok('V34 zero key collisions across the whole library census',
  collisions.length === 0, collisions.map((k) => `${JSON.stringify(k)} @ ${others.get(JSON.stringify(k))}`).join(' | '))
console.log(`  (all-books census: ${others.size} distinct quiz keys outside strength-of-materials)`)

// ---- 7. the caret law (amendment 15) on the assembled file text
const ch02Text = readFileSync('src/data/library/books/engineering/strength-of-materials/ch-02.ts', 'utf8')
const latexCaretFree = ch02Text.replace(/(?:latex|formula): '(?:[^'\\]|\\.)*'/g, 'LATEXFIELD')
const strings = latexCaretFree.match(/'(?:[^'\\]|\\.|\\\n)*'/g) ?? []
let caretHits = 0
for (const s of strings) {
  const noMath = s.replace(/\$[^$]*\$/g, '')
  if (noMath.includes('^')) caretHits++
}
ok('V35 no visible carets in plain strings (latex/formula whitelisted)', caretHits === 0, `${caretHits} hits`)

// ---- 8. the palette census (DLD slate, zero strays) on the assembled file
const DLD = ['#ffffff', '#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0',
  '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626']
const hexes = [...new Set((ch02Text.match(/#[0-9a-fA-F]{6}/g) ?? []).map((h) => h.toLowerCase()))]
const strays = hexes.filter((h) => !DLD.includes(h))
ok('V36 palette census DLD-only, zero strays', strays.length === 0, strays.join(','))

// ---- 9. assembly integration census on the file text
ok('V37 four lesson exports seated exactly once',
  ['lessonSom201', 'lessonSom202', 'lessonSom203', 'lessonSom204']
    .every((e) => ch02Text.split(`export const ${e}: Lesson = {`).length === 2))
ok('V38 chapter2 tail complete + plannedLessons []',
  ch02Text.includes("export const chapter2: Chapter = {") &&
  ch02Text.includes("lessons: [lessonSom201, lessonSom202, lessonSom203, lessonSom204]") &&
  ch02Text.includes('plannedLessons: [],'))
ok('V39 helper families disjoint (somD/somE/somF/somG + c201..c204 + f201..f204)',
  ['somDSvg', 'somESvg', 'somFSvg', 'somGSvg', 'c201', 'c202', 'c203', 'c204', 'f201', 'f202', 'f203', 'f204']
    .every((s) => ch02Text.includes(s)))
ok('V40 chapter word total over the 24,000 floor (the verifier log is the census record)', totalWords >= 24000, String(totalWords))

// ---- summary
const fails = results.filter((r) => !r.ok)
console.log(`\nverify-sm-ch02: ${results.length - fails.length}/${results.length} checks, ${fails.length} FAIL`)
if (fails.length) {
  for (const f of fails) console.log(`  FAIL ${f.name} :: ${f.detail}`)
  process.exit(1)
}
