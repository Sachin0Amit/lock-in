import { countLessonWords } from '../src/data/library/types'
import { macroeconomics } from '../src/data/library/books/economics-commerce/macroeconomics/book'
import { chapter1 } from '../src/data/library/books/economics-commerce/macroeconomics/ch-01'

/* verify-macro-ch01.ts — the EXAM-GAP LANE RUN 5 chapter verifier.
 *
 * A. the four seat engines re-run as subprocesses (byte pass-through from the parts)
 * B. the Z census on the SHIPPED chapter: identities, word floors, quiz keys pinned
 *    + pairwise distinct across the whole book, 15-exercise census L1..L6 = 2/3/3/3/2/2
 *    with steps-array solutions, figures floors, prerequisites resolve, book integration,
 *    palette + KaTeX-escape hygiene, global id uniqueness
 */

type Chk = { name: string; ok: boolean; detail?: string }
const checks: Chk[] = []
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })

const WIP = new URL('../docs/research/macroeconomics-ch01-wip/', import.meta.url)

/* ---------- A. engines re-run ---------- */
const engines: Array<{ label: string; file: string; min: number }> = [
  { label: 'macro1A', file: 'v-macro1A.ts', min: 40 },
  { label: 'macro1B', file: 'v-macro1B.ts', min: 44 },
  { label: 'macro1C', file: 'v-macro1C.ts', min: 37 },
  { label: 'macro1D', file: 'v-macro1D.ts', min: 38 },
]
for (const e of engines) {
  const proc = Bun.spawnSync(['bun', new URL(e.file, WIP).pathname], { cwd: '/home/z/my-project' })
  const out = new TextDecoder().decode(proc.stdout)
  const tail = out.trim().split('\n').pop() ?? ''
  const m = /(\d+) pass, (\d+) fail/.exec(tail)
  const pass = m ? Number(m[1]) : -1
  const fail = m ? Number(m[2]) : 1
  pcheck(`A1 ${e.label} engine re-runs green (>= ${e.min})`, proc.exitCode === 0 && fail === 0 && pass >= e.min, tail)
}

/* ---------- B. the Z census on the shipped chapter ---------- */
pcheck('B01 chapter import: number 1, slug, title', chapter1.number === 1 && chapter1.slug === 'national-income-accounting' && chapter1.title === 'National Income Accounting')
pcheck('B02 chapter status complete, 4 lessons', chapter1.status === 'complete' && chapter1.lessons.length === 4)

const [l1, l2, l3, l4] = chapter1.lessons
pcheck('B03 ids', l1.id === 'macro-nia-three-lenses' && l2.id === 'macro-nia-deflator-arithmetic' && l3.id === 'macro-nia-gdp-honest-limits' && l4.id === 'macro-nia-indian-register')
pcheck('B04 numbers 1.1..1.4', [l1, l2, l3, l4].every((l, k) => l.number === `1.${k + 1}`))

/* word floors */
const words = chapter1.lessons.map((l) => countLessonWords(l))
pcheck('B05 word floors >= 6000 per lesson', words.every((w) => w >= 6000), `counts=${words.join('/')}`)
pcheck('B06 chapter total >= 24000', words.reduce((a, b) => a + b, 0) >= 24000, `total=${words.reduce((a, b) => a + b, 0)}`)

/* quiz keys: pinned + pairwise distinct across the WHOLE book */
const quizBlocks = chapter1.lessons.map((l) => l.blocks.find((b) => b.kind === 'quiz') as any)
pcheck('B06b every lesson ships the quiz as a kind-quiz BLOCK', quizBlocks.every((b) => !!b && Array.isArray(b.items) && b.items.length === 5))
const KEYS: Record<string, number[]> = {
  'macro-nia-three-lenses': [3, 0, 1, 4, 2],
  'macro-nia-deflator-arithmetic': [1, 2, 4, 0, 3],
  'macro-nia-gdp-honest-limits': [2, 1, 4, 3, 0],
  'macro-nia-indian-register': [0, 3, 1, 2, 4],
}
pcheck('B07 quiz 5 items x 5 options in every lesson (as blocks)', quizBlocks.every((b) => b.items.length === 5 && b.items.every((q: any) => q.options.length === 5)))
const keys = quizBlocks.map((b) => b.items.map((q: any) => q.answer))
for (const l of chapter1.lessons) {
  pcheck(`B08 key pinned for ${l.id}`, JSON.stringify((l.blocks.find((b) => b.kind === 'quiz') as any)?.items.map((q: any) => q.answer)) === JSON.stringify(KEYS[l.id]), JSON.stringify((l.blocks.find((b) => b.kind === 'quiz') as any)?.items.map((q: any) => q.answer)))
}
const keyTuples = keys.map((k) => JSON.stringify(k))
pcheck('B09 keys pairwise distinct across the chapter', new Set(keyTuples).size === 4)
pcheck('B10 quiz explains on every item', quizBlocks.every((b) => b.items.every((q: any) => typeof q.explain === 'string' && q.explain.length > 40)))

/* exercises census */
const exBlocks = chapter1.lessons.map((l) => l.blocks.find((b) => b.kind === 'exercises') as any)
pcheck('B11 exercises block present per lesson', exBlocks.every((b) => !!b))
const allQ = exBlocks.flatMap((b) => b.sets.flatMap((s: any) => s.questions))
pcheck('B12 15 questions per lesson', exBlocks.every((b) => b.sets.flatMap((s: any) => s.questions).length === 15))
const censusOK = exBlocks.every((b) => {
  const lv: Record<string, number> = {}
  for (const s of b.sets) lv[s.level] = (lv[s.level] ?? 0) + s.questions.length
  return ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((k) => lv[k] ?? 0).join('/') === '2/3/3/3/2/2'
})
pcheck('B13 census L1..L6 = 2/3/3/3/2/2 per lesson', censusOK)
pcheck('B14 solutions string-arrays >= 2 lines with answer fields', allQ.every((q: any) => Array.isArray(q.solution) && q.solution.length >= 2 && typeof q.answer === 'string' && q.answer.length > 0))

/* figures */
const bodyFigs = chapter1.lessons.map((l) => l.blocks.filter((b) => b.kind === 'figure').length)
pcheck('B15 body figures >= 4 per lesson', bodyFigs.every((n) => n >= 4), `body=${bodyFigs.join('/')}`)
const perLessonSolFigs = exBlocks.map((b) => b.sets.flatMap((s: any) => s.questions).filter((q: any) => Array.isArray(q.figures) && q.figures.length > 0).length)
pcheck('B16 solution figures >= 3 embedded per lesson', perLessonSolFigs.every((n) => n >= 3), `embedded=${perLessonSolFigs.join('/')}`)

/* prerequisites resolve to WRITTEN lessons across the whole shipped library */
const written = new Set<string>()
const libScan = await new Bun.Glob('src/data/library/books/**/ch-*.ts').scan('/home/z/my-project')
for await (const rel of libScan) {
  const src = await Bun.file('/home/z/my-project/' + rel).text()
  for (const m of src.matchAll(/id: '([a-z0-9-]+)'/g)) written.add(m[1])
}
for (const l of chapter1.lessons) written.add(l.id)
pcheck('B17 prerequisites resolve to WRITTEN library lessons', chapter1.lessons.every((l) => (l.prerequisites ?? []).every((p) => written.has(p))), chapter1.lessons.flatMap((l) => (l.prerequisites ?? []).filter((p) => !written.has(p))).join(', '))

/* book integration */
pcheck('B18 book integration: 10 chapters, ch.1 complete, ch.2-10 planned', macroeconomics.chapters.length === 10 && macroeconomics.chapters[0].status === 'complete' && macroeconomics.chapters.slice(1).every((c) => c.status === 'planned'))
pcheck('B19 book status in-progress', macroeconomics.status === 'in-progress')

/* global id uniqueness against the shipped library */
const libSrc = await Bun.file(new URL('../src/data/library/index.ts', import.meta.url).pathname).text()
pcheck('B20 registry import line intact', libSrc.includes('macroeconomics'))
const ourIds = chapter1.lessons.map((l) => l.id)
const dupScan = await new Bun.Glob('src/data/library/books/**/ch-*.ts').scan('/home/z/my-project')
let idClash = ''
for await (const rel of dupScan) {
  if (rel.includes('macroeconomics')) continue
  const src = await Bun.file('/home/z/my-project/' + rel).text()
  for (const id of ourIds) {
    if (src.includes(`'${id}'`)) idClash += rel + ':' + id + ' '
  }
}
pcheck('B21 global id uniqueness (macro- ids appear nowhere else)', idClash === '', idClash)

/* palette + escape hygiene on the shipped file */
const chSrc = await Bun.file(new URL('../src/data/library/books/economics-commerce/macroeconomics/ch-01.ts', import.meta.url).pathname).text()
const retired = ['#3f6212', '#365314', '#6b7a52', '#b45309', '#9a6b2f', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#7c5a2e']
const hexes = [...chSrc.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
const badHex = hexes.filter((h) => retired.includes(h) || /^(#0000ff|#1e40af|#3b82f6|#6366f1|#2563eb|#4f46e5|#1d4ed8|#4338ca)/.test(h))
pcheck('B22 no retired hexes, no blue/indigo in the shipped chapter', badHex.length === 0, [...new Set(badHex)].join(','))
const loneBackslash = [...chSrc.matchAll(/(?<!\\)\\u[0-9a-fA-F]{4}|(?<!\\)\\[a-zA-Z]+/g)]
  .map((m) => m[0])
  .filter((tok) => !/^\\u[0-9a-fA-F]{4}$/.test(tok))
pcheck('B23 no lone backslash-letter TeX escapes (every command double-backslashed)', loneBackslash.length === 0, loneBackslash.slice(0, 6).join(' '))
const svgCaret = [...chSrc.matchAll(/macro1[ABCD]Txt\(([^)]*)\)/g)].map((m) => m[1]).filter((s) => /\^/.test(s))
pcheck('B24 no caret in SVG text args (superscript notation law)', svgCaret.length === 0)
pcheck('B25 U+2212 present in figure strings (minus law)', chSrc.includes('\u2212'))
pcheck('B26 no words field on lessons (honest counts)', chapter1.lessons.every((l) => !('words' in l)))

/* ---------- report ---------- */
const pass = checks.filter((c) => c.ok).length
const fail = checks.length - pass
for (const c of checks) if (!c.ok) console.log(`  FAIL ${c.name} — ${c.detail}`)
console.log(`verify-macro-ch01: ${pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
console.log('ALL GREEN')
