import { countLessonWords } from '../src/data/library/types'
import { politicalScience } from '../src/data/library/books/humanities/political-science/book'
import { chapter1 } from '../src/data/library/books/humanities/political-science/ch-01'
import { chapter2 } from '../src/data/library/books/humanities/political-science/ch-02'
import { chapter3 } from '../src/data/library/books/humanities/political-science/ch-03'

/* verify-pol-ch03.ts — the EXAM-GAP LANE RUN 20 chapter verifier.
 *
 * A. the four seat engines re-run as subprocesses (byte pass-through from the parts)
 * B. the Z census on the SHIPPED chapter: identities, word floors, quiz keys pinned
 *    + pairwise distinct across the WHOLE BOOK (ch.1's five + ch.2's four + ch.3's
 *    four = 13), 15-exercise census L1..L6 = 2/3/3/3/2/2 with steps-array solutions,
 *    figures floors (body >= 4, solution >= 3), prerequisites resolve to WRITTEN
 *    lessons, book integration, global id uniqueness, the DLD slate 11-hex census,
 *    KaTeX-escape hygiene, the U+2212 minus law, the caption law
 */

type Chk = { name: string; ok: boolean; detail?: string }
const checks: Chk[] = []
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })

const WIP = new URL('../docs/research/pol-ch03-wip/', import.meta.url)

/* ---------- A. engines re-run ---------- */
const engines: Array<{ label: string; file: string; min: number }> = [
  { label: 'pol3A', file: 'v-pol3A.ts', min: 68 },
  { label: 'pol3B', file: 'v-pol3B.ts', min: 131 },
  { label: 'pol3C', file: 'v-pol3C.ts', min: 77 },
  { label: 'pol3D', file: 'v-pol3D.ts', min: 103 },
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
pcheck('B01 chapter import: number 3, slug, title', chapter3.number === 3 && chapter3.slug === 'ideologies-and-the-economy' && chapter3.title === 'Ideologies and the Political Economy')
pcheck('B02 chapter status complete, 4 lessons', chapter3.status === 'complete' && chapter3.lessons.length === 4)

const [l1, l2, l3, l4] = chapter3.lessons
pcheck('B03 ids', l1.id === 'pol-liberalism-conservatism' && l2.id === 'pol-socialism-and-its-variants' && l3.id === 'pol-feminism-ecologism-newer-currents' && l4.id === 'pol-political-economy-globalisation')
pcheck('B04 numbers 3.1..3.4', [l1, l2, l3, l4].every((l, k) => l.number === `3.${k + 1}`))

/* word floors */
const words = chapter3.lessons.map((l) => countLessonWords(l))
pcheck('B05 word floors >= 6000 per lesson', words.every((w) => w >= 6000), `counts=${words.join('/')}`)
pcheck('B06 chapter total >= 25000', words.reduce((a, b) => a + b, 0) >= 25000, `total=${words.reduce((a, b) => a + b, 0)}`)

/* quiz keys: pinned + pairwise distinct across the WHOLE BOOK (13 lessons) */
const quizBlocks = chapter3.lessons.map((l) => l.blocks.find((b) => b.kind === 'quiz') as any)
pcheck('B06b every lesson ships the quiz as a kind-quiz BLOCK', quizBlocks.every((b) => !!b && Array.isArray(b.items) && b.items.length === 5))
const KEYS: Record<string, number[]> = {
  'pol-liberalism-conservatism': [3, 2, 4, 0, 2],
  'pol-socialism-and-its-variants': [4, 0, 2, 1, 4],
  'pol-feminism-ecologism-newer-currents': [2, 3, 4, 1, 2],
  'pol-political-economy-globalisation': [1, 4, 0, 2, 0],
}
pcheck('B07 quiz 5 items x 5 options in every lesson (as blocks)', quizBlocks.every((b) => b.items.length === 5 && b.items.every((q: any) => q.options.length === 5)))
const keys = quizBlocks.map((b) => b.items.map((q: any) => q.answer))
for (const l of chapter3.lessons) {
  pcheck(`B08 key pinned for ${l.id}`, JSON.stringify((l.blocks.find((b) => b.kind === 'quiz') as any)?.items.map((q: any) => q.answer)) === JSON.stringify(KEYS[l.id]), JSON.stringify((l.blocks.find((b) => b.kind === 'quiz') as any)?.items.map((q: any) => q.answer)))
}
const keyTuples = keys.map((k) => JSON.stringify(k))
pcheck('B09 keys pairwise distinct across the chapter', new Set(keyTuples).size === 4)
/* the WHOLE-BOOK distinctness: ch.1's five + ch.2's four + ch.3's four must all differ */
const ch1Quiz = chapter1.lessons.map((l) => l.blocks.find((b) => b.kind === 'quiz') as any)
const ch2Quiz = chapter2.lessons.map((l) => l.blocks.find((b) => b.kind === 'quiz') as any)
const allBookKeys = [
  ...ch1Quiz.map((b) => JSON.stringify(b.items.map((q: any) => q.answer))),
  ...ch2Quiz.map((b) => JSON.stringify(b.items.map((q: any) => q.answer))),
  ...keyTuples,
]
pcheck('B09b keys pairwise distinct across the WHOLE BOOK (13 lessons)', new Set(allBookKeys).size === 13, `distinct=${new Set(allBookKeys).size}`)
pcheck('B10 quiz explains on every item', quizBlocks.every((b) => b.items.every((q: any) => typeof q.explain === 'string' && q.explain.length > 40)))

/* exercises census */
const exBlocks = chapter3.lessons.map((l) => l.blocks.find((b) => b.kind === 'exercises') as any)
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
const bodyFigs = chapter3.lessons.map((l) => l.blocks.filter((b) => b.kind === 'figure').length)
pcheck('B15 body figures >= 4 per lesson', bodyFigs.every((n) => n >= 4), `body=${bodyFigs.join('/')}`)
const perLessonSolFigs = exBlocks.map((b) => b.sets.flatMap((s: any) => s.questions).filter((q: any) => Array.isArray(q.figures) && q.figures.length > 0).length)
pcheck('B16 solution figures >= 3 embedded per lesson', perLessonSolFigs.every((n) => n >= 3), `embedded=${perLessonSolFigs.join('/')}`)

/* the caption law: no 'Figure N —' prefixes (the reader auto-numbers) */
const capBad = chapter3.lessons.flatMap((l) => l.blocks.filter((b) => b.kind === 'figure').map((b: any) => b.caption)).filter((c: string) => /^Figure\s*\d/.test(c))
pcheck('B16b no figure caption begins with a Figure-N prefix (the caption law)', capBad.length === 0, capBad.slice(0, 3).join(' | '))

/* prerequisites resolve to WRITTEN lessons across the whole shipped library */
const written = new Set<string>()
const libScan = await new Bun.Glob('src/data/library/books/**/ch-*.ts').scan('/home/z/my-project')
for await (const rel of libScan) {
  const src = await Bun.file('/home/z/my-project/' + rel).text()
  for (const m of src.matchAll(/id: '([a-z0-9-]+)'/g)) written.add(m[1])
}
for (const l of chapter1.lessons) written.add(l.id)
for (const l of chapter2.lessons) written.add(l.id)
for (const l of chapter3.lessons) written.add(l.id)
pcheck('B17 prerequisites resolve to WRITTEN library lessons', chapter3.lessons.every((l) => (l.prerequisites ?? []).every((p) => written.has(p))), chapter3.lessons.flatMap((l) => (l.prerequisites ?? []).filter((p) => !written.has(p))).join(', '))

/* book integration */
pcheck('B18 book integration: 10 chapters, ch.1-3 complete, ch.4-10 planned', politicalScience.chapters.length === 10 && politicalScience.chapters[0].status === 'complete' && politicalScience.chapters[1].status === 'complete' && politicalScience.chapters[2].status === 'complete' && politicalScience.chapters.slice(3).every((c) => c.status === 'planned'))
pcheck('B19 book status in-progress', politicalScience.status === 'in-progress')
pcheck('B19b no plannedLessons left on the ch.3 slot + no registry-debris titles', !('plannedLessons' in politicalScience.chapters[2]) && !(JSON.stringify(politicalScience.chapters[2]).includes('Chapter XII') || JSON.stringify(politicalScience.chapters[2]).includes('Chapter XXVII')))

/* global id uniqueness against the shipped library */
const libSrc = await Bun.file(new URL('../src/data/library/index.ts', import.meta.url).pathname).text()
pcheck('B20 registry import line intact', libSrc.includes('politicalScience'))
const ourIds = chapter3.lessons.map((l) => l.id)
const dupScan = await new Bun.Glob('src/data/library/books/**/ch-*.ts').scan('/home/z/my-project')
let idClash = ''
for await (const rel of dupScan) {
  if (rel.includes('political-science')) continue
  const src = await Bun.file('/home/z/my-project/' + rel).text()
  for (const id of ourIds) {
    if (src.includes(`'${id}'`)) idClash += rel + ':' + id + ' '
  }
}
pcheck('B21 global id uniqueness (pol- ids appear nowhere else)', idClash === '', idClash)

/* palette + escape hygiene on the shipped file */
const chSrc = await Bun.file(new URL('../src/data/library/books/humanities/political-science/ch-03.ts', import.meta.url).pathname).text()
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
  for (const m of chSrc.matchAll(new RegExp(`pol3${seat}Txt\\(([^)]*)\\)`, 'g'))) {
    if (/\^/.test(m[1])) svgCaret.push(m[1])
  }
}
pcheck('B24 no caret in SVG text args (superscript notation law)', svgCaret.length === 0)
pcheck('B25 U+2212 present in figure strings (minus law)', chSrc.includes('\u2212') || /\\u2212/.test(chSrc))
pcheck('B26 no words field on lessons (honest counts)', chapter3.lessons.every((l) => !('words' in l)))
const rawDollar = [...chSrc.matchAll(/pol3[ABCD]Txt\(([^)]*)\)/g)].map((m) => m[1]).filter((s) => /\$/.test(s))
pcheck('B27 no raw $ LaTeX inside SVG text args', rawDollar.length === 0)

/* ---------- report ---------- */
const pass = checks.filter((c) => c.ok).length
const fail = checks.length - pass
for (const c of checks) if (!c.ok) console.log(`  FAIL ${c.name} — ${c.detail}`)
console.log(`verify-pol-ch03: ${pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
console.log('ALL GREEN')
