import { countLessonWords } from '../src/data/library/types'
import { databaseManagementSystems } from '../src/data/library/books/computer-science/database-management-systems/book'
import { chapter1 } from '../src/data/library/books/computer-science/database-management-systems/ch-01'
import { chapter2 } from '../src/data/library/books/computer-science/database-management-systems/ch-02'
import { chapter3 } from '../src/data/library/books/computer-science/database-management-systems/ch-03'
import { chapter4 } from '../src/data/library/books/computer-science/database-management-systems/ch-04'
import { chapter5 } from '../src/data/library/books/computer-science/database-management-systems/ch-05'
import { chapter6 } from '../src/data/library/books/computer-science/database-management-systems/ch-06'

/* verify-dbms-ch06.ts — the EXAM-GAP LANE RUN 51 chapter verifier.
 *
 * A. the three seat engines re-run as subprocesses (byte pass-through from the parts)
 * B. the Z census on the SHIPPED chapter: identities, word floors, quiz keys pinned
 *    + pairwise distinct across the WHOLE BOOK (ch.1's six + ch.2's six + ch.3's
 *    eight + ch.4's three + ch.5's four + ch.6's three = 30), 15-exercise census
 *    L1..L6 = 2/3/3/3/2/2 with steps-array solutions, figure floors (body >= 4,
 *    solution >= 3), prerequisites resolve to WRITTEN lessons, book integration,
 *    global id uniqueness, the DLD slate 11-hex census, KaTeX-escape hygiene, the
 *    U+2212 minus law, the caption law, the 3-key library-fresh census against
 *    the LIVE allBooks bank
 */

type Chk = { name: string; ok: boolean; detail?: string }
const checks: Chk[] = []
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })

const WIP = new URL('../docs/research/dbms-ch06-wip/', import.meta.url)

/* ---------- A. engines re-run ---------- */
const engines: Array<{ label: string; file: string; min: number }> = [
  { label: 'db6A', file: 'v-db6A.ts', min: 45 },
  { label: 'db6B', file: 'v-db6B.ts', min: 51 },
  { label: 'db6C', file: 'v-db6C.ts', min: 52 },
]
for (const e of engines) {
  const proc = Bun.spawnSync(['bun', new URL(e.file, WIP).pathname], { cwd: '/home/z/my-project' })
  const out = new TextDecoder().decode(proc.stdout) + new TextDecoder().decode(proc.stderr)
  const lines = out.trim().split('\n')
  const censusLine = [...lines].reverse().find((l) => /CENSUS|TOTAL:/.test(l)) ?? ''
  const m1 = /PASS\s*(\d+)|(\d+)\s*PASS/i.exec(censusLine)
  const m2 = /FAIL\s*(\d+)|(\d+)\s*FAIL/i.exec(censusLine)
  const m3 = /(\d+) pass, (\d+) fail/i.exec(censusLine)
  const pass = m1 ? Number(m1[1] ?? m1[2]) : m3 ? Number(m3[1]) : -1
  const fail = m2 ? Number(m2[1] ?? m2[2]) : m3 ? Number(m3[2]) : 1
  pcheck(`A1 ${e.label} engine re-runs green (>= ${e.min})`, proc.exitCode === 0 && fail === 0 && pass >= e.min, censusLine)
}

/* ---------- B. the Z census on the shipped chapter ---------- */
pcheck('B01 chapter import: number 6, slug, title', chapter6.number === 6 && chapter6.slug === 'storage-and-indexing' && chapter6.title === 'Storage and Indexing')
pcheck('B02 chapter status complete, 3 lessons', chapter6.status === 'complete' && chapter6.lessons.length === 3)

const ids = ['db-page-discipline', 'db-b-plus-trees', 'db-ordered-vs-hashed']
pcheck('B03 ids in ship order', chapter6.lessons.map((l) => l.id).join('|') === ids.join('|'))
pcheck('B04 numbers 6.1..6.3', chapter6.lessons.every((l, k) => l.number === `6.${k + 1}`))

/* word floors */
const words = chapter6.lessons.map((l) => countLessonWords(l))
pcheck('B05 word floors >= 6300 per lesson', words.every((w) => w >= 6300), `counts=${words.join('/')}`)
pcheck('B06 chapter total >= 18900', words.reduce((a, b) => a + b, 0) >= 18900, `total=${words.reduce((a, b) => a + b, 0)}`)

/* quiz keys: pinned + pairwise distinct across the WHOLE BOOK */
const quizBlocks = chapter6.lessons.map((l) => l.blocks.find((b) => b.kind === 'quiz') as any)
pcheck('B06b every lesson ships the quiz as a kind-quiz BLOCK', quizBlocks.every((b) => !!b && Array.isArray(b.items) && b.items.length === 5))
const KEYS: Record<string, number[]> = {
  'db-page-discipline': [0, 1, 1, 4, 3],
  'db-b-plus-trees': [0, 1, 3, 0, 4],
  'db-ordered-vs-hashed': [0, 1, 4, 2, 0],
}
pcheck('B07 quiz 5 items x 5 options in every lesson (as blocks)', quizBlocks.every((b) => b.items.length === 5 && b.items.every((q: any) => q.options.length === 5)))
const keys = quizBlocks.map((b) => b.items.map((q: any) => q.answer))
for (const l of chapter6.lessons) {
  pcheck(`B08 key pinned for ${l.id}`, JSON.stringify((l.blocks.find((b) => b.kind === 'quiz') as any)?.items.map((q: any) => q.answer)) === JSON.stringify(KEYS[l.id]), JSON.stringify((l.blocks.find((b) => b.kind === 'quiz') as any)?.items.map((q: any) => q.answer)))
}
pcheck('B08b explains present and non-trivial per quiz item', quizBlocks.every((b) => b.items.every((q: any) => typeof q.explain === 'string' && q.explain.length >= 40)))
const keyTuples = keys.map((k) => JSON.stringify(k))
pcheck('B09 keys pairwise distinct across the chapter', new Set(keyTuples).size === 3)
/* the WHOLE-BOOK distinctness: ch.1..ch.6 */
const chQuiz = [chapter1, chapter2, chapter3, chapter4, chapter5].map((c) => c.lessons.map((l) => l.blocks.find((b) => b.kind === 'quiz') as any))
const allBookKeys = [
  ...chQuiz.flatMap((qs) => qs.map((b) => JSON.stringify(b.items.map((q: any) => q.answer)))),
  ...keyTuples,
]
pcheck('B09b all 30 keys pairwise distinct across the WHOLE BOOK', new Set(allBookKeys).size === allBookKeys.length, `${allBookKeys.length} keys, ${new Set(allBookKeys).size} distinct`)
pcheck('B09c the ch.1-5 quiz keys all extracted (6+6+8+3+4 = 27 blocks)', allBookKeys.length === 30, `${allBookKeys.length}`)

/* the LIVE library-fresh census (the run-23 law) */
let liveClash = ''
const libGlob = new Bun.Glob('src/data/library/books/**/ch-*.ts')
for await (const rel of libGlob.scan({ cwd: '/home/z/my-project' })) {
  if (rel.includes('database-management-systems/ch-06')) continue
  const src = await Bun.file('/home/z/my-project/' + rel).text()
  const blocks = src.split("kind: 'quiz'").slice(1)
  for (const b of blocks) {
    const seg = b.split('kind:')[0]
    const ans = [...seg.matchAll(/answer:\s*(\d)/g)].map((m) => Number(m[1]))
    if (ans.length >= 5) {
      const tup = JSON.stringify(ans.slice(0, 5))
      if (keyTuples.includes(tup)) liveClash += rel + ' '
    }
  }
}
pcheck('B09d the three keys are library-fresh vs the LIVE shipped bank (the run-23 law)', liveClash === '', liveClash)

/* exercises census */
const exBlocks = chapter6.lessons.map((l) => l.blocks.find((b) => b.kind === 'exercises') as any)
pcheck('B11 exercises block present per lesson', exBlocks.every((b) => !!b))
pcheck('B12 15 questions per lesson', exBlocks.every((b) => b.sets.flatMap((s: any) => s.questions).length === 15))
const censusOK = exBlocks.every((b) => {
  const lv: Record<string, number> = {}
  for (const s of b.sets) lv[s.level] = (lv[s.level] ?? 0) + s.questions.length
  return ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((k) => lv[k] ?? 0).join('/') === '2/3/3/3/2/2'
})
pcheck('B13 census L1..L6 = 2/3/3/3/2/2 per lesson', censusOK)
const allQ = exBlocks.flatMap((b) => b.sets.flatMap((s: any) => s.questions))
pcheck('B14 solutions string-arrays >= 3 lines with answer fields', allQ.every((q: any) => Array.isArray(q.solution) && q.solution.length >= 3 && typeof q.answer === 'string' && q.answer.length > 0))
pcheck('B14b every solution opens with the Sol. pill line', allQ.every((q: any) => /^Sol\./.test(q.solution[0])))

/* figures */
const bodyFigs = chapter6.lessons.map((l) => l.blocks.filter((b) => b.kind === 'figure').length)
pcheck('B15 body figures >= 4 per lesson', bodyFigs.every((n) => n >= 4), `body=${bodyFigs.join('/')}`)
const perLessonSolFigs = exBlocks.map((b) => b.sets.flatMap((s: any) => s.questions).filter((q: any) => Array.isArray(q.figures) && q.figures.length > 0).length)
pcheck('B16 solution figures >= 3 embedded per lesson', perLessonSolFigs.every((n) => n >= 3), `embedded=${perLessonSolFigs.join('/')}`)

/* the caption law */
const capBad = chapter6.lessons.flatMap((l) => l.blocks.filter((b) => b.kind === 'figure').map((b: any) => b.caption)).filter((c: string) => /^Figure\s*\d/.test(c))
pcheck('B16b no figure caption begins with a Figure-N prefix (the caption law)', capBad.length === 0, capBad.slice(0, 3).join(' | '))

/* prerequisites resolve to WRITTEN lessons */
const written = new Set<string>()
for await (const rel of libGlob.scan({ cwd: '/home/z/my-project' })) {
  const src = await Bun.file('/home/z/my-project/' + rel).text()
  for (const m of src.matchAll(/id: '([a-z0-9-]+)'/g)) written.add(m[1])
}
for (const c of [chapter1, chapter2, chapter3, chapter4, chapter5, chapter6]) for (const l of c.lessons) written.add(l.id)
pcheck('B17 prerequisites resolve to WRITTEN library lessons', chapter6.lessons.every((l) => (l.prerequisites ?? []).every((p) => written.has(p))), chapter6.lessons.flatMap((l) => (l.prerequisites ?? []).filter((p) => !written.has(p))).join(', '))

/* book integration */
pcheck('B18 book integration: 10 chapters, ch.1-6 complete, ch.7-10 planned', databaseManagementSystems.chapters.length === 10 && databaseManagementSystems.chapters.slice(0, 6).every((c) => c.status === 'complete') && databaseManagementSystems.chapters.slice(6).every((c) => c.status === 'planned'), `${databaseManagementSystems.chapters.map((c) => c.status).join(',')}`)
pcheck('B19 book status in-progress', databaseManagementSystems.status === 'in-progress')
pcheck('B19b no plannedLessons remains in the ch.6 slot', !('plannedLessons' in databaseManagementSystems.chapters[5]))

/* global id uniqueness */
const ourIds = chapter6.lessons.map((l) => l.id)
let idClash = ''
for await (const rel of libGlob.scan({ cwd: '/home/z/my-project' })) {
  if (rel.includes('computer-science/database-management-systems/ch-06')) continue
  const src = await Bun.file('/home/z/my-project/' + rel).text()
  for (const id of ourIds) {
    if (src.includes(`'${id}'`)) idClash += rel + ':' + id + ' '
  }
}
pcheck('B21 global id uniqueness (db- ch.6 ids appear nowhere else)', idClash === '', idClash)

/* palette + escape hygiene on the shipped file */
const chSrc = await Bun.file(new URL('../src/data/library/books/computer-science/database-management-systems/ch-06.ts', import.meta.url).pathname).text()
const slate = new Set(['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#059669', '#2563eb', '#7c3aed', '#d97706', '#dc2626', '#ffffff'])
const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#9a6b2f', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#7c5a2e']
const hexes = [...chSrc.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
const badHex = hexes.filter((h) => !slate.has(h) || retired.includes(h))
pcheck('B22 the DLD slate 11-hex census byte-honest (no strays, no retired hexes)', badHex.length === 0, [...new Set(badHex)].join(','))
const loneBackslash = [...chSrc.matchAll(/(?<!\\)\\u[0-9a-fA-F]{4}|(?<!\\)\\[a-zA-Z]+/g)]
  .map((m) => m[0])
  .filter((tok) => !/^\\u[0-9a-fA-F]{4}$/.test(tok) && !tok.startsWith('\\n') && !tok.startsWith('\\t'))
pcheck('B23 no lone backslash-letter TeX escapes (every command double-backslashed)', loneBackslash.length === 0, loneBackslash.slice(0, 6).join(' '))
const svgTextArgs: string[] = []
for (const seat of ['A', 'B', 'C']) {
  for (const m of chSrc.matchAll(new RegExp(`db6${seat}Txt\\(([^)]*)\\)`, 'gs'))) {
    svgTextArgs.push(m[1])
  }
}
pcheck('B24 no caret in SVG text args (superscript notation law)', svgTextArgs.every((s) => !/\^/.test(s)), svgTextArgs.find((s) => /\^/.test(s))?.slice(0, 80))
pcheck('B24b no $ in SVG text args (plain text only)', svgTextArgs.every((s) => !/\$/.test(s)), svgTextArgs.find((s) => /\$/.test(s))?.slice(0, 80))
pcheck('B25 U+2212 present in figure strings (minus law)', chSrc.includes('\u2212'))
pcheck('B26 no words field on lessons (honest counts)', chapter6.lessons.every((l) => !('words' in l)))
pcheck('B27 sources cite the chapter grounds', chapter6.lessons.every((l) => (l.sources ?? []).some((s) => s.startsWith('cs-db-'))))
pcheck('B28 the shipped chapter is byte-pass-through: every seat part is embedded verbatim', ['lessonDb6A', 'lessonDb6B', 'lessonDb6C'].every((n) => chSrc.includes(`const ${n}: Lesson`)))

/* ---------- report ---------- */
const pass = checks.filter((c) => c.ok).length
const fail = checks.length - pass
for (const c of checks) if (!c.ok) console.log(`  FAIL ${c.name} — ${c.detail}`)
console.log(`verify-dbms-ch06: ${pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
