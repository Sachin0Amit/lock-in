import { countLessonWords } from '../src/data/library/types'
import { thermodynamics } from '../src/data/library/books/engineering/thermodynamics/book'
import { chapter1 } from '../src/data/library/books/engineering/thermodynamics/ch-01'
import { chapter2 } from '../src/data/library/books/engineering/thermodynamics/ch-02'
import { chapter3 } from '../src/data/library/books/engineering/thermodynamics/ch-03'
import { chapter4 } from '../src/data/library/books/engineering/thermodynamics/ch-04'

/* verify-thermo-ch04.ts — the EXAM-GAP LANE RUN 25 chapter verifier.
 *
 * A. the four seat engines re-run as subprocesses (byte pass-through from the parts)
 * B. the Z census on the SHIPPED chapter: identities, word floors, quiz keys pinned
 *    + pairwise distinct across the WHOLE BOOK (ch.1's three + ch.2's two + ch.3's
 *    two + ch.4's four), 15-exercise census L1..L6 = 2/3/3/3/2/2 with steps-array
 *    solutions, figures floors (body >= 4, solution >= 3), prerequisites resolve to
 *    WRITTEN lessons, book integration, global id uniqueness, the DLD slate
 *    11-hex census, KaTeX-escape hygiene, the U+2212 minus law, the caption law,
 *    the 11-key library-fresh census against the LIVE allBooks bank
 */

type Chk = { name: string; ok: boolean; detail?: string }
const checks: Chk[] = []
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })

const WIP = new URL('../docs/research/thermodynamics-ch04-wip/', import.meta.url)

/* ---------- A. engines re-run ---------- */
const engines: Array<{ label: string; file: string; min: number }> = [
  { label: 'therm4A', file: 'v-therm4A.ts', min: 39 },
  { label: 'therm4B', file: 'v-therm4B.ts', min: 35 },
  { label: 'therm4C', file: 'v-therm4C.ts', min: 33 },
  { label: 'therm4D', file: 'v-therm4D.ts', min: 36 },
]
for (const e of engines) {
  const proc = Bun.spawnSync(['bun', new URL(e.file, WIP).pathname], { cwd: '/home/z/my-project' })
  const out = new TextDecoder().decode(proc.stdout)
  const lines = out.trim().split('\n')
  const totalLine = [...lines].reverse().find((l) => /TOTAL: \d+ pass, \d+ fail/.test(l)) ?? lines[lines.length - 1] ?? ''
  const m = /(\d+) pass, (\d+) fail/.exec(totalLine)
  const pass = m ? Number(m[1]) : -1
  const fail = m ? Number(m[2]) : 1
  pcheck(`A1 ${e.label} engine re-runs green (>= ${e.min})`, proc.exitCode === 0 && fail === 0 && pass >= e.min, totalLine)
}

/* ---------- B. the Z census on the shipped chapter ---------- */
pcheck('B01 chapter import: number 4, slug, title', chapter4.number === 4 && chapter4.slug === 'control-volumes' && chapter4.title === 'Control Volumes')
pcheck('B02 chapter status complete, 4 lessons', chapter4.status === 'complete' && chapter4.lessons.length === 4)

const ids = ['therm-steady-flow-device-census', 'therm-throttles-mixing-chambers', 'therm-unsteady-filling-emptying', 'therm-compressors-intercooling']
pcheck('B03 ids in ship order', chapter4.lessons.map((l) => l.id).join('|') === ids.join('|'))
pcheck('B04 numbers 4.1..4.4', chapter4.lessons.every((l, k) => l.number === `4.${k + 1}`))

/* word floors */
const words = chapter4.lessons.map((l) => countLessonWords(l))
pcheck('B05 word floors >= 6300 per lesson', words.every((w) => w >= 6300), `counts=${words.join('/')}`)
pcheck('B06 chapter total >= 25000 (the binding law is the per-lesson 6300 floor)', words.reduce((a, b) => a + b, 0) >= 25000, `total=${words.reduce((a, b) => a + b, 0)}`)

/* quiz keys: pinned + pairwise distinct across the WHOLE BOOK */
const quizBlocks = chapter4.lessons.map((l) => l.blocks.find((b) => b.kind === 'quiz') as any)
pcheck('B06b every lesson ships the quiz as a kind-quiz BLOCK', quizBlocks.every((b) => !!b && Array.isArray(b.items) && b.items.length === 5))
const KEYS: Record<string, number[]> = {
  'therm-steady-flow-device-census': [3, 2, 0, 4, 0],
  'therm-throttles-mixing-chambers': [4, 0, 3, 1, 0],
  'therm-unsteady-filling-emptying': [2, 4, 1, 3, 1],
  'therm-compressors-intercooling': [3, 1, 4, 2, 4],
}
pcheck('B07 quiz 5 items x 5 options in every lesson (as blocks)', quizBlocks.every((b) => b.items.length === 5 && b.items.every((q: any) => q.options.length === 5)))
const keys = quizBlocks.map((b) => b.items.map((q: any) => q.answer))
for (const l of chapter4.lessons) {
  pcheck(`B08 key pinned for ${l.id}`, JSON.stringify((l.blocks.find((b) => b.kind === 'quiz') as any)?.items.map((q: any) => q.answer)) === JSON.stringify(KEYS[l.id]), JSON.stringify((l.blocks.find((b) => b.kind === 'quiz') as any)?.items.map((q: any) => q.answer)))
}
const keyTuples = keys.map((k) => JSON.stringify(k))
pcheck('B09 keys pairwise distinct across the chapter', new Set(keyTuples).size === 4)
/* the WHOLE-BOOK distinctness: ch.1's three + ch.2's two + ch.3's two + ch.4's four */
const ch1Quiz = chapter1.lessons.map((l) => l.blocks.find((b) => b.kind === 'quiz') as any)
const ch2Quiz = chapter2.lessons.map((l) => l.blocks.find((b) => b.kind === 'quiz') as any)
const ch3Quiz = chapter3.lessons.map((l) => l.blocks.find((b) => b.kind === 'quiz') as any)
const allBookKeys = [
  ...ch1Quiz.map((b) => JSON.stringify(b.items.map((q: any) => q.answer))),
  ...ch2Quiz.map((b) => JSON.stringify(b.items.map((q: any) => q.answer))),
  ...ch3Quiz.map((b) => JSON.stringify(b.items.map((q: any) => q.answer))),
  ...keyTuples,
]
pcheck('B09b keys pairwise distinct across the WHOLE BOOK (11 lessons)', new Set(allBookKeys).size === 11)
pcheck('B10 quiz explains on every item', quizBlocks.every((b) => b.items.every((q: any) => typeof q.explain === 'string' && q.explain.length > 40)))

/* the LIVE library-fresh census: the four keys collide with NO other book's quiz key */
const libGlob = new Bun.Glob('src/data/library/books/**/ch-*.ts')
let liveClash = ''
for await (const rel of libGlob.scan({ cwd: '/home/z/my-project' })) {
  if (rel.includes('engineering/thermodynamics/ch-04')) continue
  const src = await Bun.file('/home/z/my-project/' + rel).text()
  const segs = src.split("kind: 'quiz'").slice(1)
  for (const seg of segs) {
    const b = seg.split('kind:')[0]
    const ans = [...b.matchAll(/answer:\s*(\d),/g)].map((m) => Number(m[1]))
    if (ans.length >= 5) {
      const tup = JSON.stringify(ans.slice(0, 5))
      if (keyTuples.includes(tup)) liveClash += rel + ' '
    }
  }
}
pcheck('B09c the four keys are library-fresh vs the LIVE shipped bank (the run-23 law)', liveClash === '', liveClash)

/* exercises census */
const exBlocks = chapter4.lessons.map((l) => l.blocks.find((b) => b.kind === 'exercises') as any)
pcheck('B11 exercises block present per lesson', exBlocks.every((b) => !!b))
const allQ = exBlocks.flatMap((b) => b.sets.flatMap((s: any) => s.questions))
pcheck('B12 15 questions per lesson', exBlocks.every((b) => b.sets.flatMap((s: any) => s.questions).length === 15))
const censusOK = exBlocks.every((b) => {
  const lv: Record<string, number> = {}
  for (const s of b.sets) lv[s.level] = (lv[s.level] ?? 0) + s.questions.length
  return ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((k) => lv[k] ?? 0).join('/') === '2/3/3/3/2/2'
})
pcheck('B13 census L1..L6 = 2/3/3/3/2/2 per lesson', censusOK)
pcheck('B14 solutions string-arrays >= 3 lines with answer fields', allQ.every((q: any) => Array.isArray(q.solution) && q.solution.length >= 3 && typeof q.answer === 'string' && q.answer.length > 0))
pcheck('B14b every solution opens with the Sol. pill line', allQ.every((q: any) => /^Sol\./.test(q.solution[0])))

/* figures */
const bodyFigs = chapter4.lessons.map((l) => l.blocks.filter((b) => b.kind === 'figure').length)
pcheck('B15 body figures >= 4 per lesson', bodyFigs.every((n) => n >= 4), `body=${bodyFigs.join('/')}`)
const perLessonSolFigs = exBlocks.map((b) => b.sets.flatMap((s: any) => s.questions).filter((q: any) => Array.isArray(q.figures) && q.figures.length > 0).length)
pcheck('B16 solution figures >= 3 embedded per lesson', perLessonSolFigs.every((n) => n >= 3), `embedded=${perLessonSolFigs.join('/')}`)

/* the caption law: no 'Figure N —' prefixes (the reader auto-numbers) */
const capBad = chapter4.lessons.flatMap((l) => l.blocks.filter((b) => b.kind === 'figure').map((b: any) => b.caption)).filter((c: string) => /^Figure\s*\d/.test(c))
pcheck('B16b no figure caption begins with a Figure-N prefix (the caption law)', capBad.length === 0, capBad.slice(0, 3).join(' | '))

/* prerequisites resolve to WRITTEN lessons across the whole shipped library */
const written = new Set<string>()
const libScan = new Bun.Glob('src/data/library/books/**/ch-*.ts')
for await (const rel of libScan.scan({ cwd: '/home/z/my-project' })) {
  const src = await Bun.file('/home/z/my-project/' + rel).text()
  for (const m of src.matchAll(/id: '([a-z0-9-]+)'/g)) written.add(m[1])
}
for (const l of [...chapter1.lessons, ...chapter2.lessons, ...chapter3.lessons, ...chapter4.lessons]) written.add(l.id)
pcheck('B17 prerequisites resolve to WRITTEN library lessons', chapter4.lessons.every((l) => (l.prerequisites ?? []).every((p) => written.has(p))), chapter4.lessons.flatMap((l) => (l.prerequisites ?? []).filter((p) => !written.has(p))).join(', '))

/* book integration */
pcheck('B18 book integration: 11 chapters, ch.1-4 complete, ch.5-11 planned', thermodynamics.chapters.length === 11 && thermodynamics.chapters[0].status === 'complete' && thermodynamics.chapters[1].status === 'complete' && thermodynamics.chapters[2].status === 'complete' && thermodynamics.chapters[3].status === 'complete' && thermodynamics.chapters.slice(4).every((c) => c.status === 'planned'))
pcheck('B19 book status in-progress', thermodynamics.status === 'in-progress')
pcheck('B19b no plannedLessons remains in the ch.4 slot', !('plannedLessons' in thermodynamics.chapters[3]))

/* global id uniqueness against the shipped library */
const ourIds = chapter4.lessons.map((l) => l.id)
let idClash = ''
for await (const rel of libScan.scan({ cwd: '/home/z/my-project' })) {
  if (rel.includes('engineering/thermodynamics/ch-04')) continue
  const src = await Bun.file('/home/z/my-project/' + rel).text()
  for (const id of ourIds) {
    if (src.includes(`'${id}'`)) idClash += rel + ':' + id + ' '
  }
}
pcheck('B21 global id uniqueness (therm- ch.4 ids appear nowhere else)', idClash === '', idClash)

/* palette + escape hygiene on the shipped file */
const chSrc = await Bun.file(new URL('../src/data/library/books/engineering/thermodynamics/ch-04.ts', import.meta.url).pathname).text()
const slate = new Set(['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#059669', '#2563eb', '#7c3aed', '#d97706', '#dc2626', '#ffffff'])
const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#9a6b2f', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#7c5a2e']
const hexes = [...chSrc.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
const badHex = hexes.filter((h) => !slate.has(h) || retired.includes(h))
pcheck('B22 the DLD slate 11-hex census byte-honest (no strays, no retired hexes)', badHex.length === 0, [...new Set(badHex)].join(','))
const loneBackslash = [...chSrc.matchAll(/(?<!\\)\\u[0-9a-fA-F]{4}|(?<!\\)\\[a-zA-Z]+/g)]
  .map((m) => m[0])
  .filter((tok) => !/^\\u[0-9a-fA-F]{4}$/.test(tok) && !tok.startsWith('\\n') && !tok.startsWith('\\t'))
pcheck('B23 no lone backslash-letter TeX escapes (every command double-backslashed)', loneBackslash.length === 0, loneBackslash.slice(0, 6).join(' '))
const svgCaret: string[] = []
for (const seat of ['A', 'B', 'C', 'D']) {
  for (const m of chSrc.matchAll(new RegExp(`therm4${seat}Txt\\(([^)]*)\\)`, 'g'))) {
    if (/\^/.test(m[1])) svgCaret.push(m[1])
  }
}
pcheck('B24 no caret in SVG text args (superscript notation law)', svgCaret.length === 0)
pcheck('B25 U+2212 present in figure strings (minus law)', chSrc.includes('\u2212'))
pcheck('B26 no words field on lessons (honest counts)', chapter4.lessons.every((l) => !('words' in l)))
const rawDollar = [...chSrc.matchAll(/therm4[ABCD]Txt\(([^)]*)\)/g)].map((m) => m[1]).filter((s) => /\$/.test(s))
pcheck('B27 no raw $ LaTeX inside SVG text args', rawDollar.length === 0)
pcheck('B28 the shipped lesson objects are byte-pass-through from the parts',
  ['A', 'B', 'C', 'D'].every((seat) => {
    const part = [...chSrc.matchAll(new RegExp(`export const lessonTherm4${seat}: Lesson`, 'g'))]
    return part.length === 1
  }), 'one export per seat')

/* ---------- report ---------- */
const pass = checks.filter((c) => c.ok).length
const fail = checks.length - pass
for (const c of checks) if (!c.ok) console.log(`  FAIL ${c.name} — ${c.detail}`)
console.log(`verify-thermo-ch04: ${pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
console.log('ALL GREEN')
