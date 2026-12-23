/* verify-sm-ch09.ts — ENG RUN 35 chapter verifier for strength-of-materials
 * ch.9 'Columns, Buckling and Energy Methods' (4 of 4 — THE BOOK-CLOSING
 * chapter: the som book flips 'complete' here). Runs the pin engine as a
 * subprocess, then checks the ASSEMBLED chapter (ch-09.ts imports) + the
 * book integration: censuses, key seating (the RUN 33 probed-FREE keys),
 * banked-key disjointness vs the live all-books census AND the banked som
 * keys (the run-23/25 key-census-trap law; the >= 2-vs-bank spread is the
 * recorded achievable optimum at 29 bank keys), figure floors 6 body +
 * 2/2/2/3 solution per seat with the chapter total exactly 33,
 * countLessonWords floors 6,000 x4, prereq chain
 * som-indeterminate-superposition -> som-euler-column-end-condition-census
 * -> som-slenderness-buckling-versus-crushing; som-castiglianos-theorem;
 * som-strain-energy-and-impact-loading resolved against ALL live book ids,
 * id uniqueness, the caret law, the palette census, the assembly
 * integration census (incl. the STATUS comment claim vs the honest count:
 * 33 lessons seated, 0 remaining, BOOK complete).
 * Run: bun scripts/verify-sm-ch09.ts */
import { readFileSync } from 'fs'
import { execSync } from 'child_process'
import { countLessonWords } from '../src/data/library/types'
import {
  lessonSom901,
  lessonSom902,
  lessonSom903,
  lessonSom904,
} from '../src/data/library/books/engineering/strength-of-materials/ch-09'
import { strengthOfMaterials } from '../src/data/library/books/engineering/strength-of-materials/book'
import { allBooks } from '../src/data/library/index'

const results: { ok: boolean; name: string; detail: string }[] = []
const ok = (name: string, cond: boolean, detail = '') => {
  results.push({ ok: !!cond, name, detail })
  console.log((cond ? 'PASS ' : 'FAIL ') + name + (detail ? ` :: ${detail}` : ''))
}

const KEYS = {
  '9.1': [1, 0, 4, 1, 3],
  '9.2': [3, 2, 0, 0, 1],
  '9.3': [3, 4, 1, 0, 0],
  '9.4': [0, 3, 1, 4, 4],
} as const
const SEATS = [
  ['9.1', lessonSom901],
  ['9.2', lessonSom902],
  ['9.3', lessonSom903],
  ['9.4', lessonSom904],
] as const
const CENSUS: Record<string, number[]> = {
  '9.1': [3, 3, 2, 2, 1, 1],
  '9.2': [3, 3, 2, 2, 1, 1],
  '9.3': [3, 3, 2, 2, 1, 1],
  '9.4': [3, 3, 2, 2, 1, 1],
}

// the registry's own ch.9 record (the planned object's text, preserved by
// the assembler; pinned here as the registry match)
const REGISTRY_SLUG = 'columns-and-energy-methods'
const REGISTRY_TITLE = 'Columns, Buckling and Energy Methods'
const REGISTRY_SUMMARY =
  'Euler\u2019s theory of columns for the pin-ended case and every end condition census; slenderness ratio and the design implications; eccentric loading and secant formula named; then the energy close \u2014 strain energy of members, Castigliano\u2019s theorem applied to deflections, and impact loading priced.'

// ---- 1. the pin engine re-run (subprocess, must exit 0)
let engineOk = true
try {
  execSync('python3 scripts/pin_check_sm9.py', { stdio: 'pipe' })
} catch {
  engineOk = false
}
ok('V1 pin_check_sm9 engine subprocess green (43 checks)', engineOk)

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
ok('V14 chapter figure total exactly 33 (6 body + 2/2/2/3 solution x 4 seats)', totalFigs === 33, String(totalFigs))

// ---- 3. ids + prereq resolution (against ALL live book ids)
ok('V15 9.1 id stable', lessonSom901.id === 'som-euler-column-end-condition-census', lessonSom901.id)
ok('V16 9.2 id stable', lessonSom902.id === 'som-slenderness-buckling-versus-crushing', lessonSom902.id)
ok('V17 9.3 id stable', lessonSom903.id === 'som-castiglianos-theorem', lessonSom903.id)
ok('V18 9.4 id stable', lessonSom904.id === 'som-strain-energy-and-impact-loading', lessonSom904.id)
const allLiveIds = new Set(allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id))))
const allPrereqs = SEATS.flatMap(([, l]) => l.prerequisites ?? [])
ok('V19 every new prereq resolves to a live lesson id (all-books set)',
  allPrereqs.every((p) => allLiveIds.has(p)), allPrereqs.filter((p) => !allLiveIds.has(p)).join(','))
ok('V20 9.1 prereq is ch.8\u2019s 8.4 (the in-book handoff)',
  JSON.stringify(lessonSom901.prerequisites ?? []) === JSON.stringify(['som-indeterminate-superposition']),
  (lessonSom901.prerequisites ?? []).join(','))
ok('V21 9.2 prereq is 9.1',
  JSON.stringify(lessonSom902.prerequisites ?? []) === JSON.stringify(['som-euler-column-end-condition-census']),
  (lessonSom902.prerequisites ?? []).join(','))
ok('V22 9.3 prereq is ch.8\u2019s 8.4 (the energy road opens on the superposition seat)',
  JSON.stringify(lessonSom903.prerequisites ?? []) === JSON.stringify(['som-indeterminate-superposition']),
  (lessonSom903.prerequisites ?? []).join(','))
ok('V23 9.4 prereq is 9.3',
  JSON.stringify(lessonSom904.prerequisites ?? []) === JSON.stringify(['som-castiglianos-theorem']),
  (lessonSom904.prerequisites ?? []).join(','))
const idCounts = new Map<string, number>()
for (const id of allLiveIds) idCounts.set(id, (idCounts.get(id) ?? 0) + 1)
const dupIds = SEATS.map(([, l]) => l.id).filter((id) => (idCounts.get(id) ?? 0) > 1)
ok('V24 the four new ids globally unique', dupIds.length === 0, dupIds.join(','))

// ---- 4. book integration (THE BOOK-CLOSE audit)
ok('V25 book has 9 chapters', strengthOfMaterials.chapters.length === 9,
  String(strengthOfMaterials.chapters.length))
const ch9 = strengthOfMaterials.chapters[8]
ok('V26 chapter9 seated ninth with 4 lessons', ch9.number === 9 && ch9.lessons.length === 4,
  `no.${ch9.number} lessons=${ch9.lessons.length}`)
ok('V27 chapter9 status complete', ch9.status === 'complete', String(ch9.status))
ok('V28 plannedLessons folded out', Array.isArray(ch9.plannedLessons) && ch9.plannedLessons.length === 0,
  JSON.stringify(ch9.plannedLessons))
ok('V29 BOOK STATUS complete (the second engineering book closes)',
  strengthOfMaterials.status === 'complete', String(strengthOfMaterials.status))
ok('V30 every chapter of the book is complete (9/9)',
  strengthOfMaterials.chapters.every((c) => c.status === 'complete'),
  strengthOfMaterials.chapters.map((c) => `${c.number}:${c.status}:${c.lessons.length}`).join(','))
ok('V31 chapter9 lessons are the four seat ids',
  JSON.stringify(ch9.lessons.map((l) => l.id)) ===
  JSON.stringify(SEATS.map(([, l]) => l.id)), ch9.lessons.map((l) => l.id).join(','))
ok('V32 the book seats 33 lessons total',
  strengthOfMaterials.chapters.reduce((n, c) => n + c.lessons.length, 0) === 33,
  String(strengthOfMaterials.chapters.reduce((n, c) => n + c.lessons.length, 0)))
ok('V33 chapter9 registry match (slug/title/summary carried verbatim from the planned object)',
  ch9.slug === REGISTRY_SLUG && ch9.title === REGISTRY_TITLE && ch9.summary === REGISTRY_SUMMARY,
  `${ch9.slug} | ${ch9.title}`)

// ---- 5. banked-key disjointness vs the som book's own banked keys + spread
const spread = (k: number[], ks: number[][]) => Math.min(...ks.map((b) => k.reduce((n, v, i) => n + (v === b[i] ? 0 : 1), 0)))
const somKeys: number[][] = []
for (const c of strengthOfMaterials.chapters) for (const l of c.lessons)
  for (const blk of l.blocks) if (blk.kind === 'quiz') somKeys.push(blk.items.map((it) => it.answer))
ok('V34 33 live banked keys in the som book (29 from ch.1-8 + 4 new)', somKeys.length === 33, String(somKeys.length))
const newKeys: number[][] = Object.values(KEYS).map((k) => [...k])
ok('V35 the four new keys pairwise distinct',
  new Set(newKeys.map((k) => JSON.stringify(k))).size === 4)
const oldSomKeys = somKeys.filter((k) => !newKeys.some((n) => JSON.stringify(n) === JSON.stringify(k)))
ok('V36 the som bank carries 29 pre-ch.9 keys', oldSomKeys.length === 29, String(oldSomKeys.length))
for (const k of newKeys) {
  ok(`V37 key ${JSON.stringify(k)} min spread vs the 29 banked som keys >= 2 (the RUN 33 recorded achievable optimum)`,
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
const ch09Text = readFileSync('src/data/library/books/engineering/strength-of-materials/ch-09.ts', 'utf8')
const latexCaretFree = ch09Text.replace(/(?:latex|formula): '(?:[^'\\]|\\.)*'/g, 'LATEXFIELD')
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
const hexes = [...new Set((ch09Text.match(/#[0-9a-fA-F]{6}/g) ?? []).map((h) => h.toLowerCase()))]
const strays = hexes.filter((h) => !DLD.includes(h))
ok('V42 palette census DLD-only, zero strays', strays.length === 0, strays.join(','))

// ---- 9. assembly integration census on the file texts
ok('V43 four lesson exports seated exactly once',
  ['lessonSom901', 'lessonSom902', 'lessonSom903', 'lessonSom904']
    .every((e) => ch09Text.split(`export const ${e}: Lesson = {`).length === 2))
ok('V44 chapter9 tail complete + plannedLessons []',
  ch09Text.includes("export const chapter9: Chapter = {") &&
  ch09Text.includes("lessons: [lessonSom901, lessonSom902, lessonSom903, lessonSom904]") &&
  ch09Text.includes('plannedLessons: [],'))
ok('V45 helper families disjoint (somP/somQ/somR/somS + c901..c904 + f901..f904)',
  ['somPSvg', 'somQSvg', 'somRSvg', 'somSSvg',
    'c901', 'c902', 'c903', 'c904', 'f901', 'f902', 'f903', 'f904']
    .every((s) => ch09Text.includes(s)))
ok('V45b no stray duplicate helper declarations (the somQF7 contamination class, assembly-breaking)',
  ch09Text.split('const somQF7 = (): string => {').length === 2 &&
  ['somPSvg', 'somQSvg', 'somRSvg', 'somSSvg']
    .every((s) => ch09Text.split(`const ${s} = (w: number`).length === 2))
ok('V46 chapter word total over the 24,000 floor (the verifier log is the census record)', totalWords >= 24000, String(totalWords))
const bookText = readFileSync('src/data/library/books/engineering/strength-of-materials/book.ts', 'utf8')
ok('V47 book.ts chapter9 import + slot seated exactly once',
  bookText.includes("import { chapter9 } from './ch-09'") &&
  bookText.split('chapter9,').length === 2 &&
  !bookText.includes("number: 9,"))
ok('V48 book.ts STATUS census claim matches the honest count (ALL NINE COMPLETE, 33 lessons, 0 remaining)',
  bookText.includes("ALL NINE chapters COMPLETE") &&
  bookText.includes("33 lessons, 0 remaining.") &&
  bookText.includes("ch.9 'Columns, Buckling and\n * Energy Methods' COMPLETE (4 of 4, all gates green)") &&
  !bookText.includes('(35 lessons remaining)') &&
  !bookText.includes("status: 'in-progress'"),
  'claim 0 vs honest 33 seated / 0 planned')

// ---- summary
const fails = results.filter((r) => !r.ok)
console.log(`\nverify-sm-ch09: ${results.length - fails.length}/${results.length} checks, ${fails.length} FAIL`)
if (fails.length) {
  for (const f of fails) console.log(`  FAIL ${f.name} :: ${f.detail}`)
  process.exit(1)
}
console.log('ALL GREEN')
