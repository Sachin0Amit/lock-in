/* verify-sm-ch08.ts — ENG RUN 32 chapter verifier for strength-of-materials
 * ch.8 'Deflection of Beams' (4 of 4 — the shelf's SECOND book, EIGHTH
 * chapter). Runs the pin engine as a subprocess, then checks the ASSEMBLED
 * chapter (ch-08.ts imports) + the book integration: censuses, key seating
 * (the RUN 31 probed-FREE keys, RE-SEATED at source this run after the
 * orchestrator-writes drift), banked-key disjointness vs the live all-books
 * census AND the banked som keys (the run-23/25 key-census-trap law; the
 * >= 2-vs-bank spread is the recorded achievable optimum at 25 bank keys),
 * figure floors 6+2 per seat with the chapter total exactly 32,
 * countLessonWords floors 6,000 x4, prereq chain som-thin-cylinders-pressure
 * -> som801 -> som802 -> som803 -> som804 resolved against ALL live book
 * ids, id uniqueness, the caret law, the palette census, the assembly
 * integration census (incl. the STATUS comment claim vs the honest count:
 * 39 - 4 = 35 remaining, ch.9 planned).
 * Run: bun scripts/verify-sm-ch08.ts */
import { readFileSync } from 'fs'
import { execSync } from 'child_process'
import { countLessonWords } from '../src/data/library/types'
import {
  lessonSom801,
  lessonSom802,
  lessonSom803,
  lessonSom804,
} from '../src/data/library/books/engineering/strength-of-materials/ch-08'
import { strengthOfMaterials } from '../src/data/library/books/engineering/strength-of-materials/book'
import { allBooks } from '../src/data/library/index'

const results: { ok: boolean; name: string; detail: string }[] = []
const ok = (name: string, cond: boolean, detail = '') => {
  results.push({ ok: !!cond, name, detail })
  console.log((cond ? 'PASS ' : 'FAIL ') + name + (detail ? ` :: ${detail}` : ''))
}

const KEYS = {
  '8.1': [4, 0, 1, 3, 0],
  '8.2': [3, 0, 3, 1, 2],
  '8.3': [3, 1, 4, 2, 3],
  '8.4': [2, 0, 3, 2, 1],
} as const
const SEATS = [
  ['8.1', lessonSom801],
  ['8.2', lessonSom802],
  ['8.3', lessonSom803],
  ['8.4', lessonSom804],
] as const
const CENSUS: Record<string, number[]> = {
  '8.1': [3, 3, 3, 3, 3, 1],
  '8.2': [3, 3, 3, 3, 3, 1],
  '8.3': [3, 3, 3, 3, 3, 1],
  '8.4': [3, 3, 3, 1, 3, 1],
}

// the registry's own ch.8 record (the planned object's text, preserved by
// the assembler; pinned here as the registry match)
const REGISTRY_SLUG = 'deflection-of-beams'
const REGISTRY_TITLE = 'Deflection of Beams'
const REGISTRY_SUMMARY =
  'The elastic curve; deflection and slope by the double-integration method with boundary and continuity conditions; Macaulay\u2019s method for discontinuous loads; the moment-area theorems; statically indeterminate beams by superposition; and non-prismatic beams named honestly.'

// ---- 1. the pin engine re-run (subprocess, must exit 0)
let engineOk = true
try {
  execSync('python3 scripts/pin_check_sm8.py', { stdio: 'pipe' })
} catch {
  engineOk = false
}
ok('V1 pin_check_sm8 engine subprocess green (144 checks)', engineOk)

// ---- 2. per-seat censuses from the ASSEMBLED chapter
const wordCounts: [string, number][] = []
let totalWords = 0
let totalFigs = 0
for (const [num, lesson] of SEATS) {
  const w = countLessonWords(lesson)
  totalWords += w
  wordCounts.push([num, w])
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
  ok(`V6b ${num} no ghost option mentions (every 'Option N' cites a real index)`,
    quiz[0].items.every((it) =>
      ((it.explain ?? '').match(/[Oo]ption ([0-9])/g) ?? [])
        .every((m) => parseInt(m.slice(7)) < 5)),
    'Option 5 ghosts = ' + quiz[0].items.filter((it) => /[Oo]ption 5/.test(it.explain ?? '')).length)
  const ex = lesson.blocks.filter((b) => b.kind === 'exercises')
  ok(`V7 ${num} one exercises block`, ex.length === 1, String(ex.length))
  const census = ex[0].sets.map((s) => s.questions.length)
  ok(`V8 ${num} exercise census ${JSON.stringify(CENSUS[num])}`,
    JSON.stringify(census) === JSON.stringify(CENSUS[num]), JSON.stringify(census))
  const bodyFigs = lesson.blocks.filter((b) => b.kind === 'figure').length
  ok(`V9 ${num} body figures >= 6`, bodyFigs >= 6, String(bodyFigs))
  const solFigs = ex[0].sets.reduce((n, s) => n + s.questions.reduce((m, q) =>
    m + ((q as { figures?: unknown[] }).figures?.length ?? 0), 0), 0)
  ok(`V10 ${num} solution figures >= 2`, solFigs >= 2, String(solFigs))
  totalFigs += bodyFigs + solFigs
  const noAria = [...lesson.blocks.filter((b) => b.kind === 'figure').map((b) => (b as { svg: string }).svg),
    ...ex[0].sets.flatMap((s) => s.questions.flatMap((q) =>
      ((q as { figures?: { svg: string }[] }).figures ?? []).map((f) => f.svg)))]
    .filter((svg) => !svg.includes('role="img" aria-label=')).length
  ok(`V11 ${num} every figure carries role="img" aria-label`, noAria === 0, `${noAria} missing`)
  ok(`V12 ${num} sources carry the real books + register`,
    (lesson.sources ?? []).length >= 2 && (lesson.sources ?? []).includes('beer-mechanics-of-materials'),
    (lesson.sources ?? []).join(','))
  ok(`V13 ${num} number is ${num}`, lesson.number === num, lesson.number)
}
for (const [num, w] of wordCounts) console.log(`  words ${num}: ${w}`)
console.log(`  chapter word total: ${totalWords}`)
ok('V14 chapter figure total exactly 32 (6 body + 2 solution x 4 seats)', totalFigs === 32, String(totalFigs))

// ---- 3. ids + prereq resolution (against ALL live book ids)
ok('V15 8.1 id stable', lessonSom801.id === 'som-elastic-curve-double-integration', lessonSom801.id)
ok('V16 8.2 id stable', lessonSom802.id === 'som-macaulays-method', lessonSom802.id)
ok('V17 8.3 id stable', lessonSom803.id === 'som-moment-area-theorems', lessonSom803.id)
ok('V18 8.4 id stable', lessonSom804.id === 'som-indeterminate-superposition', lessonSom804.id)
const allLiveIds = new Set(allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id))))
const allPrereqs = SEATS.flatMap(([, l]) => l.prerequisites ?? [])
ok('V19 every new prereq resolves to a live lesson id (all-books set)',
  allPrereqs.every((p) => allLiveIds.has(p)), allPrereqs.filter((p) => !allLiveIds.has(p)).join(','))
ok('V20 8.1 prereq is ch.7\u2019s 7.4 (the in-book handoff)',
  JSON.stringify(lessonSom801.prerequisites ?? []) === JSON.stringify(['som-thin-cylinders-pressure']),
  (lessonSom801.prerequisites ?? []).join(','))
ok('V21 8.2 prereq is 8.1',
  JSON.stringify(lessonSom802.prerequisites ?? []) === JSON.stringify(['som-elastic-curve-double-integration']),
  (lessonSom802.prerequisites ?? []).join(','))
ok('V22 8.3 prereq is 8.2',
  JSON.stringify(lessonSom803.prerequisites ?? []) === JSON.stringify(['som-macaulays-method']),
  (lessonSom803.prerequisites ?? []).join(','))
ok('V23 8.4 prereq is 8.3',
  JSON.stringify(lessonSom804.prerequisites ?? []) === JSON.stringify(['som-moment-area-theorems']),
  (lessonSom804.prerequisites ?? []).join(','))
const idCounts = new Map<string, number>()
for (const id of allLiveIds) idCounts.set(id, (idCounts.get(id) ?? 0) + 1)
const dupIds = SEATS.map(([, l]) => l.id).filter((id) => (idCounts.get(id) ?? 0) > 1)
ok('V24 the four new ids globally unique', dupIds.length === 0, dupIds.join(','))

// ---- 4. book integration
ok('V25 book has 9 chapters', strengthOfMaterials.chapters.length === 9,
  String(strengthOfMaterials.chapters.length))
const ch8 = strengthOfMaterials.chapters[7]
ok('V26 chapter8 seated eighth with 4 lessons', ch8.number === 8 && ch8.lessons.length === 4,
  `no.${ch8.number} lessons=${ch8.lessons.length}`)
ok('V27 chapter8 status complete', ch8.status === 'complete', String(ch8.status))
ok('V28 plannedLessons folded out', Array.isArray(ch8.plannedLessons) && ch8.plannedLessons.length === 0,
  JSON.stringify(ch8.plannedLessons))
ok('V29 book status in-progress', strengthOfMaterials.status === 'in-progress',
  String(strengthOfMaterials.status))
ok('V30 chapter 9 stays planned',
  strengthOfMaterials.chapters.slice(8).every((c) => c.status === 'planned' && c.lessons.length === 0),
  strengthOfMaterials.chapters.slice(8).map((c) => `${c.number}:${c.status}`).join(','))
ok('V31 chapter8 lessons are the four seat ids',
  JSON.stringify(ch8.lessons.map((l) => l.id)) ===
  JSON.stringify(SEATS.map(([, l]) => l.id)), ch8.lessons.map((l) => l.id).join(','))
ok('V32 chapters 1-7 stay complete',
  strengthOfMaterials.chapters.slice(0, 7).every((c) => c.status === 'complete'),
  strengthOfMaterials.chapters.slice(0, 7).map((c) => `${c.number}:${c.status}:${c.lessons.length}`).join(','))
ok('V33 chapter8 registry match (slug/title/summary carried verbatim from the planned object)',
  ch8.slug === REGISTRY_SLUG && ch8.title === REGISTRY_TITLE && ch8.summary === REGISTRY_SUMMARY,
  `${ch8.slug} | ${ch8.title}`)

// ---- 5. banked-key disjointness vs the som book's own banked keys + spread
const spread = (k: number[], ks: number[][]) => Math.min(...ks.map((b) => k.reduce((n, v, i) => n + (v === b[i] ? 0 : 1), 0)))
const somKeys: number[][] = []
for (const c of strengthOfMaterials.chapters) for (const l of c.lessons)
  for (const blk of l.blocks) if (blk.kind === 'quiz') somKeys.push(blk.items.map((it) => it.answer))
ok('V34 29 live banked keys in the som book (25 from ch.1-7 + 4 new)', somKeys.length === 29, String(somKeys.length))
const newKeys: number[][] = Object.values(KEYS).map((k) => [...k])
ok('V35 the four new keys pairwise distinct',
  new Set(newKeys.map((k) => JSON.stringify(k))).size === 4)
const oldSomKeys = somKeys.filter((k) => !newKeys.some((n) => JSON.stringify(n) === JSON.stringify(k)))
ok('V36 the som bank carries 25 pre-ch.8 keys', oldSomKeys.length === 25, String(oldSomKeys.length))
for (const k of newKeys) {
  ok(`V37 key ${JSON.stringify(k)} min spread vs the 25 banked som keys >= 2 (the RUN 31 recorded achievable optimum)`,
    spread(k, oldSomKeys) >= 2, String(spread(k, oldSomKeys)))
}
const pairSpreads = newKeys.flatMap((a, i) => newKeys.slice(i + 1).map((b) => a.reduce((n, v, j) => n + (v === b[j] ? 0 : 1), 0)))
ok('V38 the four new keys pairwise spread >= 3 (the pin engine\u2019s seated law)', Math.min(...pairSpreads) >= 3,
  JSON.stringify(pairSpreads))
ok('V39 every key keeps >= 4 distinct digits',
  newKeys.every((k) => new Set(k).size >= 4), JSON.stringify(newKeys.map((k) => new Set(k).size)))

// ---- 6. the ALL-BOOKS key census (the run-23/25 key-census-trap law)
const others = new Map<string, string>()
for (const b of allBooks) {
  if (b.id === 'strength-of-materials') continue
  for (const c of b.chapters) for (const l of c.lessons)
    for (const blk of l.blocks) if (blk.kind === 'quiz')
      others.set(JSON.stringify(blk.items.map((it) => it.answer)), `${b.id}/${l.id}`)
}
const collisions = newKeys.filter((k) => others.has(JSON.stringify(k)))
ok('V40 zero key collisions across the whole library census',
  collisions.length === 0, collisions.map((k) => `${JSON.stringify(k)} @ ${others.get(JSON.stringify(k))}`).join(' | '))
console.log(`  (all-books census: ${others.size} distinct quiz keys outside strength-of-materials)`)

// ---- 7. the caret law (amendment 15) on the assembled file text
const ch08Text = readFileSync('src/data/library/books/engineering/strength-of-materials/ch-08.ts', 'utf8')
const latexCaretFree = ch08Text.replace(/(?:latex|formula): '(?:[^'\\]|\\.)*'/g, 'LATEXFIELD')
const strings = latexCaretFree.match(/'(?:[^'\\]|\\.|\\\n)*'/g) ?? []
let caretHits = 0
for (const s of strings) {
  const noMath = s.replace(/\$[^$]*\$/g, '')
  if (noMath.includes('^')) caretHits++
}
ok('V41 no visible carets in plain strings (latex/formula whitelisted)', caretHits === 0, `${caretHits} hits`)

// ---- 8. the palette census (DLD slate, zero strays) on the assembled file
const DLD = ['#ffffff', '#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0',
  '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626']
const hexes = [...new Set((ch08Text.match(/#[0-9a-fA-F]{6}/g) ?? []).map((h) => h.toLowerCase()))]
const strays = hexes.filter((h) => !DLD.includes(h))
ok('V42 palette census DLD-only, zero strays', strays.length === 0, strays.join(','))

// ---- 9. assembly integration census on the file texts
ok('V43 four lesson exports seated exactly once',
  ['lessonSom801', 'lessonSom802', 'lessonSom803', 'lessonSom804']
    .every((e) => ch08Text.split(`export const ${e}: Lesson = {`).length === 2))
ok('V44 chapter8 tail complete + plannedLessons []',
  ch08Text.includes("export const chapter8: Chapter = {") &&
  ch08Text.includes("lessons: [lessonSom801, lessonSom802, lessonSom803, lessonSom804]") &&
  ch08Text.includes('plannedLessons: [],'))
ok('V45 helper families disjoint (somZ/somA/somB/somC + c801..c804 + f801..f804)',
  ['somZSvg', 'somASvg', 'somBSvg', 'somCSvg',
    'c801', 'c802', 'c803', 'c804', 'f801', 'f802', 'f803', 'f804']
    .every((s) => ch08Text.includes(s)))
ok('V46 chapter word total over the 24,000 floor (the verifier log is the census record)', totalWords >= 24000, String(totalWords))
const bookText = readFileSync('src/data/library/books/engineering/strength-of-materials/book.ts', 'utf8')
ok('V47 book.ts chapter8 import + slot seated exactly once',
  bookText.includes("import { chapter8 } from './ch-08'") &&
  bookText.split('chapter8,').length === 2 &&
  !bookText.includes("number: 8,"))
ok('V48 book.ts STATUS census claim matches the honest count (the RUN 30 claim 39 - 4 newly seated = 35; ch.9 planned)',
  bookText.includes("COMPLETE (4 of 4, all gates green); ch.9 planned (35 lessons remaining).") &&
  !bookText.includes('(39 lessons remaining)') &&
  bookText.includes("ch.8 'Deflection of Beams'"),
  'claim 35 vs honest 39-4=35')

// ---- summary
const fails = results.filter((r) => !r.ok)
console.log(`\nverify-sm-ch08: ${results.length - fails.length}/${results.length} checks, ${fails.length} FAIL`)
if (fails.length) {
  for (const f of fails) console.log(`  FAIL ${f.name} :: ${f.detail}`)
  process.exit(1)
}
console.log('ALL GREEN')
