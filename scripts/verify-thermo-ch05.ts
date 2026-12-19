import { allBooks } from '../src/data/library/index'
import { countLessonWords } from '../src/data/library/types'
import { chapter5 } from '../src/data/library/books/engineering/thermodynamics/ch-05'
import { lessonTherm5A } from '../docs/research/thermodynamics-ch05-wip/part-therm5A'
import { lessonTherm5B } from '../docs/research/thermodynamics-ch05-wip/part-therm5B'
import { lessonTherm5C } from '../docs/research/thermodynamics-ch05-wip/part-therm5C'

/* verify-thermo-ch05.ts — the EXAM-GAP LANE RUN 37 chapter verifier.
 *
 * A. ENGINES: re-run the three seats' engines as subprocesses (v-therm5A..C).
 * B. the Z census on the SHIPPED chapter: identities, word floors >= 6000,
 *    quiz keys pinned + pairwise distinct across the WHOLE BOOK (ch.1's three
 *    + ch.2's two + ch.3's two + ch.4's four + ch.5's three = 14), library-
 *    fresh against the LIVE allBooks census (the in-process census is
 *    authoritative), 15-exercise census L1..L6 = 2/3/3/3/2/2 with steps-array
 *    solutions, figure floors (>= 4 body + >= 3 solution), the DLD slate
 *    11-hex census, escape hygiene, prerequisites resolve to WRITTEN lessons,
 *    shipped == parts, book integration, global id uniqueness, the pin
 *    register carried into the shipped bytes.
 */

type Chk = { name: string; ok: boolean; detail?: string }
const checks: Chk[] = []
const chk = (name: string, cond: boolean, detail = '') => checks.push({ name, ok: !!cond, detail })

/* ---------- A. the three seats' engines as subprocesses ---------- */
const engines = ['v-therm5A.ts', 'v-therm5B.ts', 'v-therm5C.ts']
const expectedEngineTotals: Record<string, number> = { 'v-therm5A.ts': 84, 'v-therm5B.ts': 70, 'v-therm5C.ts': 87 }
for (const e of engines) {
  const p = Bun.spawnSync(['bun', `docs/research/thermodynamics-ch05-wip/${e}`], { cwd: '/home/z/my-project' })
  const out = (p.stdout?.toString() || '') + (p.stderr?.toString() || '')
  const m = out.match(/TOTAL: (\d+) pass, (\d+) fail/)
  const pass = m ? Number(m[1]) : -1
  const fail = m ? Number(m[2]) : -1
  chk(`A engine ${e} all green (${expectedEngineTotals[e]} expected)`,
    p.exitCode === 0 && fail === 0 && pass === expectedEngineTotals[e],
    `exit=${p.exitCode} pass=${pass} fail=${fail}`)
}

/* ---------- B. the Z census on the shipped chapter ---------- */
const lessonIds = ['therm-kelvin-planck-clausius-equivalent', 'therm-reversibility-honest-census', 'therm-carnot-ceiling']
const numbers = ['5.1', '5.2', '5.3']
const titles = ['Kelvin-Planck and Clausius, Equivalent', 'Reversibility and Its Honest Census', 'The Carnot Ceiling']
const parts = [lessonTherm5A, lessonTherm5B, lessonTherm5C]
const lessons = chapter5.lessons

chk('Z01 chapter carries exactly 3 lessons', lessons.length === 3, String(lessons.length))
chk('Z02 chapter number 5, slug the-second-law, status complete',
  chapter5.number === 5 && (chapter5 as any).slug === 'the-second-law' && (chapter5 as any).status === 'complete',
  `${chapter5.number}`)

lessons.forEach((l, i) => {
  chk(`Z03.${i + 1} identity (${l.id})`, l.id === lessonIds[i] && l.number === numbers[i] && l.title === titles[i], `${l.id} ${l.number}`)
  const w = countLessonWords(l)
  chk(`Z04.${i + 1} word floor >= 6000 (${l.id})`, w >= 6000, `count=${w}`)
  chk(`Z05.${i + 1} sources thermo-ch05-ground`, JSON.stringify(l.sources) === JSON.stringify(['thermo-ch05-ground']), String(l.sources))
})

// shipped == parts (byte-deep JSON equality)
lessons.forEach((l, i) => {
  chk(`Z06 shipped==parts (${l.id})`, JSON.stringify(l) === JSON.stringify(parts[i]), l.id)
})

// quiz keys pinned + pairwise distinct across the WHOLE BOOK + library-fresh vs the LIVE census
const OUR_KEYS = ['[1,3,4,3,0]', '[1,0,2,4,2]', '[1,4,3,0,4]']
const keyTuples: string[] = []
lessons.forEach((l, i) => {
  const q = l.blocks.find((b: any) => b.kind === 'quiz')
  const k = JSON.stringify((q as any)?.items?.map((it: any) => it.answer))
  chk(`Z07.${i + 1} quiz key pinned ${OUR_KEYS[i]} (${l.id})`, k === OUR_KEYS[i], k)
  keyTuples.push(k)
})
chk('Z08 keys pairwise distinct across the chapter', new Set(keyTuples).size === 3, `${keyTuples.join(', ')}`)

const thermBookKeys: string[] = []
for (const b of allBooks.filter((x) => x.id === 'thermodynamics')) for (const c of b.chapters) for (const l of c.lessons)
  for (const blk of l.blocks) if (blk.kind === 'quiz')
    thermBookKeys.push(JSON.stringify(blk.items.map((it: any) => it.answer)))
chk('Z09 keys pairwise distinct across the WHOLE BOOK (14 therm lessons)',
  thermBookKeys.length === 14 && new Set(thermBookKeys).size === 14,
  `therm keys=${thermBookKeys.length}, distinct=${new Set(thermBookKeys).size}`)
// library-fresh: no ch.5 key collides with any banked key (the LIVE census)
const banked = new Map<string, string>()
for (const b of allBooks) for (const c of b.chapters) for (const l of c.lessons)
  for (const blk of l.blocks) if (blk.kind === 'quiz')
    banked.set(JSON.stringify(blk.items.map((it: any) => it.answer)), `${b.id}/${l.id}`)
const ourCollisions = OUR_KEYS.filter((k) => banked.has(k) && !lessonIds.includes((banked.get(k) || '').split('/')[1]))
chk('Z10 library-fresh: no ch.5 key collides with any banked key (live census)',
  ourCollisions.length === 0, ourCollisions.join(', '))

// exercises census per lesson
lessons.forEach((l, i) => {
  const ex = l.blocks.find((b: any) => b.kind === 'exercises') as any
  const levels = ex?.sets?.map((s: any) => `${s.level}:${s.questions.length}`).join(',')
  const total = ex?.sets?.reduce((n: number, s: any) => n + s.questions.length, 0) ?? 0
  const map: Record<string, number> = {}
  for (const s of ex?.sets ?? []) map[s.level] = (map[s.level] ?? 0) + s.questions.length
  chk(`Z11.${i + 1} 15 exercises, census 2/3/3/3/2/2 (${l.id})`,
    total === 15 && JSON.stringify(['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((k) => map[k] ?? 0)) === JSON.stringify([2, 3, 3, 3, 2, 2]),
    `${total} ${levels}`)
  const allQ = ex?.sets?.flatMap((s: any) => s.questions) ?? []
  chk(`Z12.${i + 1} solutions arrays >= 2 with answers (${l.id})`,
    allQ.every((q: any) => Array.isArray(q.solution) && q.solution.length >= 2 && typeof q.answer === 'string' && q.answer.length > 3), '')
  const withFigs = allQ.filter((q: any) => Array.isArray(q.figures) && q.figures.length > 0)
  chk(`Z13.${i + 1} >= 3 exercises embed solution figures (${l.id})`, withFigs.length >= 3, String(withFigs.length))
})

// figures census per lesson
lessons.forEach((l, i) => {
  const figs = l.blocks.filter((b: any) => b.kind === 'figure')
  chk(`Z14.${i + 1} body figures >= 4 (${l.id})`, figs.length >= 4, String(figs.length))
  chk(`Z15.${i + 1} svg aria+role on every figure (${l.id})`,
    figs.every((b: any) => b.svg.includes('aria-label="') && b.svg.includes('role="img"')), '')
})

// prerequisites resolve to WRITTEN lessons (in-book)
const thermBook = allBooks.filter((b) => b.id === 'thermodynamics')[0]
const writtenIds = new Set(thermBook.chapters.flatMap((c: any) => c.lessons.map((l: any) => l.id)))
const prereqs = lessons.flatMap((l: any) => (l.prerequisites ?? []) as string[])
chk('Z16 prerequisites resolve to WRITTEN lessons', prereqs.every((p) => writtenIds.has(p)), prereqs.join(', '))

// book integration: the book's chapters include ch.5 complete with 14 written lessons
const thermWritten = thermBook.chapters.flatMap((c: any) => c.lessons.map((l: any) => l.id))
chk('Z17 book integration: ch.5 present with the three ids',
  lessonIds.every((id) => thermWritten.includes(id)), `${thermWritten.length} written`)
chk('Z18 the book carries 11 chapters (5 written + 6 planned)', thermBook.chapters.length === 11, String(thermBook.chapters.length))
chk('Z19 no plannedLessons left on the shipped ch.5', ((thermBook.chapters.find((c: any) => c.number === 5) as any)?.plannedLessons ?? []).length === 0, '')

// global id uniqueness across the whole library
const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c: any) => c.lessons.map((l: any) => l.id)))
chk('Z20 global id uniqueness', new Set(allIds).size === allIds.length, `${allIds.length} ids`)

// the shipped chapter file census: ch-05.ts exists and carries the three lesson exports
const ch05src = await Bun.file(new URL('../src/data/library/books/engineering/thermodynamics/ch-05.ts', import.meta.url).pathname).text()
chk('Z21 ch-05.ts carries the three lesson exports + chapter export',
  ['lessonTherm5A', 'lessonTherm5B', 'lessonTherm5C'].every((n) => ch05src.includes(`export const ${n}: Lesson`)) && ch05src.includes('export const chapter5: Chapter'), '')

// palette + hygiene census on the shipped file
const hexes = [...ch05src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
const slate = new Set(['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#059669', '#2563eb', '#7c3aed', '#d97706', '#dc2626', '#ffffff'])
const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#9a6b2f', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#7c5a2e']
const bad = hexes.filter((h) => (!slate.has(h) && !h.startsWith('#fffdf5')) || retired.includes(h))
chk('Z22 the DLD slate 11-hex census byte-honest (no strays, no retired hexes)', bad.length === 0, [...new Set(bad)].join(','))
const loneBs = [...ch05src.matchAll(/(?<!\\)\\[a-zA-Z]+/g)].map((m) => m[0]).filter((t) => !t.startsWith('\\u') && !t.startsWith('\\n') && !t.startsWith('\\t'))
chk('Z23 no lone backslash-letter in the shipped chapter', loneBs.length === 0, loneBs.slice(0, 4).join(' '))

// the pin register carried into the shipped bytes (a sample of the 134)
const chapterText = JSON.stringify(lessons)
const pins = ['500', '250', '0.5', '600', '1000', '2/3', '0.6667', '2.5', '3.5', '4.0', '3.0',
  '20.9', '320.9', '0.98', '0.718', '6.25', '2.5', '17.5', '62.5', '350',
  '119.36', '59.68', '5.6569', '2.8284', '344.4', '172.2', '15.22', '30.44', '215.25', '0.7175',
  '546.32', '273.16', '1.380649', '6.4', '5.4', '7.0', '8.0', '85.7%', '1824', '1848', '1850',
  'Kelvin', 'Clausius', 'Carnot', 'PMM2', 'isentropic', 'unrestrained']
for (const p of pins) chk(`Z24 pin "${p}" present`, chapterText.includes(p))

// the chapter's words census (the whole-chapter count)
const chapterWords = lessons.reduce((n, l) => n + countLessonWords(l), 0)
chk('Z25 chapter word census >= 18000 (three lessons, floors held)', chapterWords >= 18000, `count=${chapterWords}`)

/* ---------- report ---------- */
const pass = checks.filter((c) => c.ok).length
const fail = checks.length - pass
for (const c of checks) if (!c.ok) console.log(`  FAIL ${c.name} — ${c.detail}`)
console.log(`\nTOTAL: ${pass} pass, ${fail} fail (chapter words: ${chapterWords})`)
process.exit(fail > 0 ? 1 : 0)
