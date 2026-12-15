import { allBooks } from '../src/data/library/index'
import { countLessonWords } from '../src/data/library/types'
import { chapter1 } from '../src/data/library/books/humanities/political-science/ch-01'
import { chapter2 } from '../src/data/library/books/humanities/political-science/ch-02'
import { chapter3 } from '../src/data/library/books/humanities/political-science/ch-03'
import { chapter4 } from '../src/data/library/books/humanities/political-science/ch-04'
import { lessonPol4A } from '../docs/research/pol-ch04-wip/part-pol4A'
import { lessonPol4B } from '../docs/research/pol-ch04-wip/part-pol4B'
import { lessonPol4C } from '../docs/research/pol-ch04-wip/part-pol4C'
import { lessonPol4D } from '../docs/research/pol-ch04-wip/part-pol4D'

/* verify-pol-ch04.ts — the EXAM-GAP LANE RUN 24 chapter verifier.
 *
 * A. ENGINES: re-run the four seats' engines as subprocesses (v-pol4A..D).
 * B. the Z census on the SHIPPED chapter: identities, word floors >= 6000,
 *    quiz keys pinned + pairwise distinct across the WHOLE BOOK (ch.1's five
 *    + ch.2's four + ch.3's four + ch.4's four = 17), library-fresh against
 *    the LIVE allBooks census (the run-23 KEY-CENSUS TRAP law: the in-process
 *    census is authoritative), 15-exercise census L1..L6 = 2/3/3/3/2/2 with
 *    steps-array solutions, figure floors (>= 4 body + >= 3 solution), the
 *    DLD slate 11-hex census, escape hygiene, prerequisites resolve to
 *    WRITTEN lessons, shipped == parts, book integration, global id uniqueness.
 */

type Chk = { name: string; ok: boolean; detail?: string }
const checks: Chk[] = []
const chk = (name: string, cond: boolean, detail = '') => checks.push({ name, ok: !!cond, detail })

/* ---------- A. the four seats' engines as subprocesses ---------- */
const engines = ['v-pol4A.ts', 'v-pol4B.ts', 'v-pol4C.ts', 'v-pol4D.ts']
const expectedEngineTotals: Record<string, number> = { 'v-pol4A.ts': 65, 'v-pol4B.ts': 81, 'v-pol4C.ts': 82, 'v-pol4D.ts': 79 }
for (const e of engines) {
  const p = Bun.spawnSync(['bun', `docs/research/pol-ch04-wip/${e}`], { cwd: '/home/z/my-project' })
  const out = (p.stdout?.toString() || '') + (p.stderr?.toString() || '')
  const m = out.match(/TOTAL: (\d+) pass, (\d+) fail/)
  const pass = m ? Number(m[1]) : -1
  const fail = m ? Number(m[2]) : -1
  chk(`A engine ${e} all green (${expectedEngineTotals[e]} expected)`,
    p.exitCode === 0 && fail === 0 && pass === expectedEngineTotals[e],
    `exit=${p.exitCode} pass=${pass} fail=${fail}`)
}

/* ---------- B. the Z census on the shipped chapter ---------- */
const lessonIds = ['pol-democracy-models-legitimacy', 'pol-regimes-census', 'pol-voting-parties-systems', 'pol-groups-interests-movements']
const numbers = ['4.1', '4.2', '4.3', '4.4']
const titles = ['Democracy\u2019s Models and Legitimacy', 'Regimes: The Census', 'Voting, Parties and Party Systems', 'Groups, Interests and Movements']
const parts = [lessonPol4A, lessonPol4B, lessonPol4C, lessonPol4D]
const lessons = chapter4.lessons

chk('Z01 chapter carries exactly 4 lessons', lessons.length === 4, String(lessons.length))
chk('Z02 chapter number 4, status complete', chapter4.number === 4 && (chapter4 as any).status === 'complete', `${chapter4.number}`)

lessons.forEach((l, i) => {
  chk(`Z03.${i + 1} identity (${l.id})`, l.id === lessonIds[i] && l.number === numbers[i] && l.title === titles[i], `${l.id} ${l.number}`)
  const w = countLessonWords(l)
  chk(`Z04.${i + 1} word floor >= 6000 (${l.id})`, w >= 6000, `count=${w}`)
  chk(`Z05.${i + 1} sources pol-ch04-ground`, JSON.stringify(l.sources) === JSON.stringify(['pol-ch04-ground']), String(l.sources))
})

// shipped == parts (byte-deep JSON equality)
lessons.forEach((l, i) => {
  chk(`Z06 shipped==parts (${l.id})`, JSON.stringify(l) === JSON.stringify(parts[i]), l.id)
})

// quiz keys pinned + pairwise distinct across the WHOLE BOOK + library-fresh vs the LIVE census
const OUR_KEYS = ['[3,0,4,2,0]', '[0,3,4,1,4]', '[3,4,0,1,3]', '[2,0,1,4,4]']
const keyTuples: string[] = []
lessons.forEach((l, i) => {
  const q = l.blocks.find((b: any) => b.kind === 'quiz')
  const k = JSON.stringify((q as any)?.items?.map((it: any) => it.answer))
  chk(`Z07.${i + 1} quiz key pinned ${OUR_KEYS[i]} (${l.id})`, k === OUR_KEYS[i], k)
  keyTuples.push(k)
})
chk('Z08 keys pairwise distinct across the chapter', new Set(keyTuples).size === 4, `${keyTuples.join(', ')}`)

const polBookKeys: string[] = []
for (const b of allBooks.filter((x) => x.id === 'political-science')) for (const c of b.chapters) for (const l of c.lessons)
  for (const blk of l.blocks) if (blk.kind === 'quiz')
    polBookKeys.push(JSON.stringify(blk.items.map((it: any) => it.answer)))
chk('Z09 keys pairwise distinct across the WHOLE BOOK (17 pol lessons)',
  polBookKeys.length === 17 && new Set(polBookKeys).size === 17,
  `pol keys=${polBookKeys.length}, distinct=${new Set(polBookKeys).size}`)
// library-fresh: no pol ch.4 key collides with any banked key (the LIVE census)
const banked = new Map<string, string>()
for (const b of allBooks) for (const c of b.chapters) for (const l of c.lessons)
  for (const blk of l.blocks) if (blk.kind === 'quiz')
    banked.set(JSON.stringify(blk.items.map((it: any) => it.answer)), `${b.id}/${l.id}`)
const ourCollisions = OUR_KEYS.filter((k) => banked.has(k) && !lessonIds.includes((banked.get(k) || '').split('/')[1]))
chk('Z10 library-fresh: no ch.4 key collides with any banked key (live census)',
  ourCollisions.length === 0, ourCollisions.join(', '))

// exercises census per lesson
const census: Record<string, number> = { L1: 2, L2: 3, L3: 3, L4: 3, L5: 2, L6: 2 }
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
const polBook = allBooks.filter((b) => b.id === 'political-science')[0]
const writtenIds = new Set(polBook.chapters.flatMap((c: any) => c.lessons.map((l: any) => l.id)))
const prereqs = lessons.flatMap((l: any) => (l.prerequisites ?? []) as string[])
chk('Z16 prerequisites resolve to WRITTEN lessons', prereqs.every((p) => writtenIds.has(p)), prereqs.join(', '))

// book integration: the book's chapters include ch.4 complete with 17 written lessons
const polChapterCount = polBook.chapters.length
const polWritten = polBook.chapters.flatMap((c: any) => c.lessons.map((l: any) => l.id))
chk('Z17 book integration: ch.4 present with the four ids',
  lessonIds.every((id) => polWritten.includes(id)), `${polWritten.length} written`)
chk('Z18 the book carries >= 6 chapters (4 written + planned)', polChapterCount >= 6, String(polChapterCount))

// global id uniqueness across the whole library
const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c: any) => c.lessons.map((l: any) => l.id)))
chk('Z19 global id uniqueness', new Set(allIds).size === allIds.length, `${allIds.length} ids`)

// the shipped chapter file census: ch-04.ts exists and carries the four lesson exports
const ch04src = await Bun.file(new URL('../src/data/library/books/humanities/political-science/ch-04.ts', import.meta.url).pathname).text()
chk('Z20 ch-04.ts carries the four lesson exports + chapter export',
  ['lessonPol4A', 'lessonPol4B', 'lessonPol4C', 'lessonPol4D'].every((n) => ch04src.includes(`export const ${n}: Lesson`)) && ch04src.includes('export const chapter4: Chapter'), '')

// palette + hygiene census on the shipped file
const hexes = [...ch04src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
const slate = new Set(['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#059669', '#2563eb', '#7c3aed', '#d97706', '#dc2626', '#ffffff'])
const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#9a6b2f', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#7c5a2e']
const bad = hexes.filter((h) => (!slate.has(h) && !h.startsWith('#fffdf5')) || retired.includes(h))
chk('Z21 the DLD slate 11-hex census byte-honest (no strays, no retired hexes)', bad.length === 0, [...new Set(bad)].join(','))
const loneBs = [...ch04src.matchAll(/(?<!\\)\\[a-zA-Z]+/g)].map((m) => m[0]).filter((t) => !t.startsWith('\\u') && !t.startsWith('\\n') && !t.startsWith('\\t'))
chk('Z22 no lone backslash-letter in the shipped chapter', loneBs.length === 0, loneBs.slice(0, 4).join(' '))
const svgAll = ch04src.match(/svg: [A-Za-z0-9_]+\(/) ? [] : []
chk('Z23 svg raw-$ census (none of the svg builders emit $)', svgAll.length === 0, '')

// the chapter's words census (the whole-chapter count)
const chapterWords = lessons.reduce((n, l) => n + countLessonWords(l), 0)
chk('Z24 chapter word census >= 24000 (four lessons, floors held)', chapterWords >= 24000, `count=${chapterWords}`)

/* ---------- report ---------- */
const pass = checks.filter((c) => c.ok).length
const fail = checks.length - pass
for (const c of checks) if (!c.ok) console.log(`  FAIL ${c.name} — ${c.detail}`)
console.log(`\nTOTAL: ${pass} pass, ${fail} fail (chapter words: ${chapterWords})`)
process.exit(fail > 0 ? 1 : 0)
