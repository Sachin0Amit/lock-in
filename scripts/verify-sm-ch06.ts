/* verify-sm-ch06.ts — ENG RUN 28 CONTINUATION chapter verifier for
 * strength-of-materials ch.6 'Bending Stresses in Beams' (4 of 4 — the
 * shelf's SECOND book, SIXTH chapter). Runs the pin engine as a subprocess,
 * then checks the ASSEMBLED chapter (ch-06.ts imports) + the book
 * integration: censuses, key seating (the RUN 28 probed-FREE keys),
 * banked-key disjointness vs the live all-books census AND the banked som
 * keys (the run-23/25 key-census-trap law; the >= 3-vs-bank spread is the
 * recorded achievable optimum at 17 bank keys), figure floors 6+2 per seat
 * with the chapter total exactly 32, countLessonWords floors 6,000 x4,
 * prereq chain som503 -> som601 -> som602 -> som603 -> som604 resolved
 * against ALL live book ids, id uniqueness, the caret law, the palette
 * census, the assembly integration census (incl. the STATUS comment claim
 * vs the honest count: 47 - 4 = 43 remaining, chs 7-9 planned).
 * Run: bun scripts/verify-sm-ch06.ts */
import { readFileSync } from 'fs'
import { execSync } from 'child_process'
import { countLessonWords } from '../src/data/library/types'
import {
  lessonSom601,
  lessonSom602,
  lessonSom603,
  lessonSom604,
} from '../src/data/library/books/engineering/strength-of-materials/ch-06'
import { strengthOfMaterials } from '../src/data/library/books/engineering/strength-of-materials/book'
import { allBooks } from '../src/data/library/index'

const results: { ok: boolean; name: string; detail: string }[] = []
const ok = (name: string, cond: boolean, detail = '') => {
  results.push({ ok: !!cond, name, detail })
  console.log((cond ? 'PASS ' : 'FAIL ') + name + (detail ? ` :: ${detail}` : ''))
}

const KEYS = {
  '6.1': [2, 4, 3, 1, 3],
  '6.2': [2, 0, 4, 3, 4],
  '6.3': [4, 4, 1, 2, 3],
  '6.4': [4, 2, 3, 3, 0],
} as const
const SEATS = [
  ['6.1', lessonSom601],
  ['6.2', lessonSom602],
  ['6.3', lessonSom603],
  ['6.4', lessonSom604],
] as const

// the registry's own ch.6 record (the planned object's text, preserved by
// the assembler; pinned here as the registry match)
const REGISTRY_SLUG = 'bending-stresses'
const REGISTRY_TITLE = 'Bending Stresses in Beams'
const REGISTRY_SUMMARY =
  'Pure bending of a symmetric member; the flexure formula derived from the strain geometry; section modulus and design; bending of members of several materials; eccentric axial loading and unsymmetric bending; and the flexural-shear formula with shear flow, shear in common cross-sections and the shear centre concept priced.'

// ---- 1. the pin engine re-run (subprocess, must exit 0)
let engineOk = true
try {
  execSync('python3 scripts/pin_check_sm6.py', { stdio: 'pipe' })
} catch {
  engineOk = false
}
ok('V1 pin_check_sm6 engine subprocess green (141 checks)', engineOk)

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
  totalFigs += bodyFigs + solFigs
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
for (const [num, w] of wordCounts) console.log(`  words ${num}: ${w}`)
console.log(`  chapter word total: ${totalWords}`)
ok('V14 chapter figure total exactly 32 (6 body + 2 solution x 4 seats)', totalFigs === 32, String(totalFigs))

// ---- 3. ids + prereq resolution (against ALL live book ids)
ok('V15 6.1 id stable', lessonSom601.id === 'som-flexure-formula-earned', lessonSom601.id)
ok('V16 6.2 id stable', lessonSom602.id === 'som-section-modulus-beam-design', lessonSom602.id)
ok('V17 6.3 id stable', lessonSom603.id === 'som-shearing-stresses-shear-flow', lessonSom603.id)
ok('V18 6.4 id stable', lessonSom604.id === 'som-shear-centre', lessonSom604.id)
const allLiveIds = new Set(allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id))))
const allPrereqs = SEATS.flatMap(([, l]) => l.prerequisites ?? [])
ok('V19 every new prereq resolves to a live lesson id (all-books set)',
  allPrereqs.every((p) => allLiveIds.has(p)), allPrereqs.filter((p) => !allLiveIds.has(p)).join(','))
ok('V20 6.1 prereq is ch.5\u2019s 5.3 (the in-book handoff)',
  JSON.stringify(lessonSom601.prerequisites ?? []) === JSON.stringify(['som-singularity-functions-beam-bookkeeping']),
  (lessonSom601.prerequisites ?? []).join(','))
ok('V21 6.2 prereq is 6.1',
  JSON.stringify(lessonSom602.prerequisites ?? []) === JSON.stringify(['som-flexure-formula-earned']),
  (lessonSom602.prerequisites ?? []).join(','))
ok('V22 6.3 prereq is 6.2',
  JSON.stringify(lessonSom603.prerequisites ?? []) === JSON.stringify(['som-section-modulus-beam-design']),
  (lessonSom603.prerequisites ?? []).join(','))
ok('V23 6.4 prereq is 6.3',
  JSON.stringify(lessonSom604.prerequisites ?? []) === JSON.stringify(['som-shearing-stresses-shear-flow']),
  (lessonSom604.prerequisites ?? []).join(','))
const idCounts = new Map<string, number>()
for (const id of allLiveIds) idCounts.set(id, (idCounts.get(id) ?? 0) + 1)
const dupIds = SEATS.map(([, l]) => l.id).filter((id) => (idCounts.get(id) ?? 0) > 1)
ok('V24 the four new ids globally unique', dupIds.length === 0, dupIds.join(','))

// ---- 4. book integration
ok('V25 book has 9 chapters', strengthOfMaterials.chapters.length === 9,
  String(strengthOfMaterials.chapters.length))
const ch6 = strengthOfMaterials.chapters[5]
ok('V26 chapter6 seated sixth with 4 lessons', ch6.number === 6 && ch6.lessons.length === 4,
  `no.${ch6.number} lessons=${ch6.lessons.length}`)
ok('V27 chapter6 status complete', ch6.status === 'complete', String(ch6.status))
ok('V28 plannedLessons folded out', Array.isArray(ch6.plannedLessons) && ch6.plannedLessons.length === 0,
  JSON.stringify(ch6.plannedLessons))
ok('V29 book status in-progress', strengthOfMaterials.status === 'in-progress',
  String(strengthOfMaterials.status))
ok('V30 chapters 7-9 stay planned',
  strengthOfMaterials.chapters.slice(6).every((c) => c.status === 'planned' && c.lessons.length === 0),
  strengthOfMaterials.chapters.slice(6).map((c) => `${c.number}:${c.status}`).join(','))
ok('V31 chapter6 lessons are the four seat ids',
  JSON.stringify(ch6.lessons.map((l) => l.id)) ===
  JSON.stringify(SEATS.map(([, l]) => l.id)), ch6.lessons.map((l) => l.id).join(','))
ok('V32 chapters 1-5 stay complete',
  strengthOfMaterials.chapters.slice(0, 5).every((c) => c.status === 'complete'),
  strengthOfMaterials.chapters.slice(0, 5).map((c) => `${c.number}:${c.status}:${c.lessons.length}`).join(','))
ok('V33 chapter6 registry match (slug/title/summary carried verbatim from the planned object)',
  ch6.slug === REGISTRY_SLUG && ch6.title === REGISTRY_TITLE && ch6.summary === REGISTRY_SUMMARY,
  `${ch6.slug} | ${ch6.title}`)

// ---- 5. banked-key disjointness vs the som book's own banked keys + spread
const spread = (k: number[], ks: number[][]) => Math.min(...ks.map((b) => k.reduce((n, v, i) => n + (v === b[i] ? 0 : 1), 0)))
const somKeys: number[][] = []
for (const c of strengthOfMaterials.chapters) for (const l of c.lessons)
  for (const blk of l.blocks) if (blk.kind === 'quiz') somKeys.push(blk.items.map((it) => it.answer))
ok('V34 21 live banked keys in the som book (17 from ch.1-5 + 4 new)', somKeys.length === 21, String(somKeys.length))
const newKeys: number[][] = Object.values(KEYS).map((k) => [...k])
ok('V35 the four new keys pairwise distinct',
  new Set(newKeys.map((k) => JSON.stringify(k))).size === 4)
const oldSomKeys = somKeys.filter((k) => !newKeys.some((n) => JSON.stringify(n) === JSON.stringify(k)))
ok('V36 the som bank carries 17 pre-ch.6 keys', oldSomKeys.length === 17, String(oldSomKeys.length))
for (const k of newKeys) {
  ok(`V37 key ${JSON.stringify(k)} min spread vs the 17 banked som keys >= 3 (the RUN 28 recorded achievable optimum)`,
    spread(k, oldSomKeys) >= 3, String(spread(k, oldSomKeys)))
}
const pairSpreads = newKeys.flatMap((a, i) => newKeys.slice(i + 1).map((b) => a.reduce((n, v, j) => n + (v === b[j] ? 0 : 1), 0)))
ok('V38 the four new keys pairwise spread >= 3', Math.min(...pairSpreads) >= 3,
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
const ch06Text = readFileSync('src/data/library/books/engineering/strength-of-materials/ch-06.ts', 'utf8')
const latexCaretFree = ch06Text.replace(/(?:latex|formula): '(?:[^'\\]|\\.)*'/g, 'LATEXFIELD')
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
const hexes = [...new Set((ch06Text.match(/#[0-9a-fA-F]{6}/g) ?? []).map((h) => h.toLowerCase()))]
const strays = hexes.filter((h) => !DLD.includes(h))
ok('V42 palette census DLD-only, zero strays', strays.length === 0, strays.join(','))

// ---- 9. assembly integration census on the file texts
ok('V43 four lesson exports seated exactly once',
  ['lessonSom601', 'lessonSom602', 'lessonSom603', 'lessonSom604']
    .every((e) => ch06Text.split(`export const ${e}: Lesson = {`).length === 2))
ok('V44 chapter6 tail complete + plannedLessons []',
  ch06Text.includes("export const chapter6: Chapter = {") &&
  ch06Text.includes("lessons: [lessonSom601, lessonSom602, lessonSom603, lessonSom604]") &&
  ch06Text.includes('plannedLessons: [],'))
ok('V45 helper families disjoint (somR/somS/somT/somU + c601..c604 + f601..f604)',
  ['somRSvg', 'somSSvg', 'somTSvg', 'somUSvg',
    'c601', 'c602', 'c603', 'c604', 'f601', 'f602', 'f603', 'f604']
    .every((s) => ch06Text.includes(s)))
ok('V46 chapter word total over the 24,000 floor (the verifier log is the census record)', totalWords >= 24000, String(totalWords))
const bookText = readFileSync('src/data/library/books/engineering/strength-of-materials/book.ts', 'utf8')
ok('V47 book.ts chapter6 import + slot seated exactly once',
  bookText.includes("import { chapter6 } from './ch-06'") &&
  bookText.split('chapter6,').length === 2 &&
  !bookText.includes("number: 6,"))
ok('V48 book.ts STATUS census claim matches the honest count (the RUN 27 claim 47 - 4 newly seated = 43; chs 7-9 planned)',
  bookText.includes('COMPLETE (4 of 4, all gates green); chs 7-9 planned (43 lessons remaining).') &&
  !bookText.includes('(47 lessons remaining)') &&
  bookText.includes("ch.6 'Bending Stresses in Beams'"),
  'claim 43 vs honest 47-4=43')

// ---- summary
const fails = results.filter((r) => !r.ok)
console.log(`\nverify-sm-ch06: ${results.length - fails.length}/${results.length} checks, ${fails.length} FAIL`)
if (fails.length) {
  for (const f of fails) console.log(`  FAIL ${f.name} :: ${f.detail}`)
  process.exit(1)
}
