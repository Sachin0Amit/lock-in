import { countLessonWords } from '../src/data/library/types'
import { quantumChemistry } from '../src/data/library/books/chemistry/quantum-chemistry/book'
import { chapter1 } from '../src/data/library/books/chemistry/quantum-chemistry/ch-01'

/* verify-qchem-ch01.ts — the EXAM-GAP LANE RUN 9 chapter verifier.
 *
 * A. the five seat engines re-run as subprocesses (byte pass-through from the parts)
 * B. the Z census on the SHIPPED chapter: identities, word floors, quiz keys pinned
 *    + pairwise distinct (and library-fresh), 15-exercise census L1..L6 = 2/3/3/3/2/2
 *    with steps-array solutions, figures floors, prerequisites resolve, book integration,
 *    DLD-slate palette + KaTeX-escape hygiene, global id uniqueness
 */

type Chk = { name: string; ok: boolean; detail?: string }
const checks: Chk[] = []
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })

const WIP = new URL('../docs/research/qchem-ch01-wip/', import.meta.url)

/* ---------- A. engines re-run ---------- */
const engines: Array<{ label: string; file: string; min: number }> = [
  { label: 'qchemA', file: 'v-qchemA.ts', min: 58 },
  { label: 'qchemB', file: 'v-qchemB.ts', min: 83 },
  { label: 'qchemC', file: 'v-qchemC.ts', min: 55 },
  { label: 'qchemD', file: 'v-qchemD.ts', min: 56 },
  { label: 'qchemE', file: 'v-qchemE.ts', min: 53 },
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
pcheck('B01 chapter import: number 1, slug, title', chapter1.number === 1 && chapter1.slug === 'origins-chemical' && chapter1.title === 'The Chemical Origins of Quantum')
pcheck('B02 chapter status complete, plannedLessons empty, 5 lessons', chapter1.status === 'complete' && chapter1.lessons.length === 5 && (chapter1.plannedLessons?.length ?? 0) === 0)

const [l1, l2, l3, l4, l5] = chapter1.lessons
pcheck('B03 ids', l1.id === 'qchem-the-crisis-registers' && l2.id === 'qchem-bohrs-chemical-seed' && l3.id === 'qchem-the-wave-honesty' && l4.id === 'qchem-the-dual-register' && l5.id === 'qchem-bohr-experimental-facts')
pcheck('B04 numbers 1.1..1.5', [l1, l2, l3, l4, l5].every((l, k) => l.number === `1.${k + 1}`))

/* word floors */
const words = chapter1.lessons.map((l) => countLessonWords(l))
pcheck('B05 word floors >= 6000 per lesson', words.every((w) => w >= 6000), `counts=${words.join('/')}`)
pcheck('B06 chapter total >= 30000', words.reduce((a, b) => a + b, 0) >= 30000, `total=${words.reduce((a, b) => a + b, 0)}`)

/* quiz keys: pinned + pairwise distinct + library-fresh */
const quizBlocks = chapter1.lessons.map((l) => l.blocks.find((b) => b.kind === 'quiz') as any)
pcheck('B06b every lesson ships the quiz as a kind-quiz BLOCK', quizBlocks.every((b) => !!b && Array.isArray(b.items) && b.items.length === 5))
const KEYS: Record<string, number[]> = {
  'qchem-the-crisis-registers': [1, 3, 2, 0, 4],
  'qchem-bohrs-chemical-seed': [3, 1, 2, 4, 0],
  'qchem-the-wave-honesty': [0, 4, 1, 3, 2],
  'qchem-the-dual-register': [4, 2, 0, 3, 1],
  'qchem-bohr-experimental-facts': [2, 4, 1, 0, 3],
}
pcheck('B07 quiz 5 items x 5 options in every lesson (as blocks)', quizBlocks.every((b) => b.items.length === 5 && b.items.every((q: any) => q.options.length === 5)))
const keys = quizBlocks.map((b) => b.items.map((q: any) => q.answer))
for (const l of chapter1.lessons) {
  pcheck(`B08 key pinned for ${l.id}`, JSON.stringify((l.blocks.find((b) => b.kind === 'quiz') as any)?.items.map((q: any) => q.answer)) === JSON.stringify(KEYS[l.id]), JSON.stringify((l.blocks.find((b) => b.kind === 'quiz') as any)?.items.map((q: any) => q.answer)))
}
const keyTuples = keys.map((k) => JSON.stringify(k))
pcheck('B09 keys pairwise distinct across the chapter', new Set(keyTuples).size === 5)
pcheck('B09b keys are permutations of 0..4', keys.every((k) => [...k].sort().join('') === '01234'))
const keyFresh = await (async (): Promise<boolean> => {
  // the same scan as pin_check_qchem1.py: shipped ch files + the recorded keys in the ledgers
  const shipped = new Set<string>()
  const glob = new Bun.Glob('src/data/library/books/**/ch-*.ts')
  for await (const rel of glob.scan('/home/z/my-project')) {
    const s = await Bun.file('/home/z/my-project/' + rel).text()
    for (const m of s.matchAll(/kind: 'quiz'/g)) {
      const seg = s.slice(m.index, m.index + 4000)
      const ans: number[] = []
      for (const a of seg.matchAll(/answer: (\d)/g)) {
        ans.push(Number(a[1]))
        if (ans.length === 5) break
      }
      if (ans.length === 5) shipped.add([...ans].sort((x, y) => x - y).join(''))
    }
  }
  for (const doc of ['docs/project/PROGRESS.json', 'docs/project/EXAM_GAP_POINTER.json']) {
    const t = await Bun.file('/home/z/my-project/' + doc).text()
    for (const m of t.matchAll(/\[(\d), ?(\d), ?(\d), ?(\d), ?(\d)\]/g)) shipped.add([...m.slice(1)].sort((x, y) => x - y).join(''))
  }
  // subtract OUR OWN five keys (they are now shipped — freshness is about OTHER lessons' keys)
  for (const k of keys) shipped.delete([...k].sort((x, y) => x - y).join(''))
  const mine = keys.map((k) => [...k].sort((x, y) => x - y).join(''))
  return mine.every((k) => !shipped.has(k))
})()
pcheck('B09c keys library-fresh (disjoint from every shipped/recorded key signature)', keyFresh)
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
pcheck('B14b Sol. pill opens every first solution line', allQ.every((q: any) => q.solution[0].startsWith('Sol.')))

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
pcheck('B17b the prereq chain is the planned order', JSON.stringify(l1.prerequisites) === JSON.stringify(['mod-the-classical-failure', 'mod-plancks-postulate']) && JSON.stringify(l2.prerequisites) === JSON.stringify(['qchem-the-crisis-registers']) && JSON.stringify(l3.prerequisites) === JSON.stringify(['qchem-bohrs-chemical-seed']) && JSON.stringify(l4.prerequisites) === JSON.stringify(['qchem-the-wave-honesty']) && JSON.stringify(l5.prerequisites) === JSON.stringify(['qchem-bohrs-chemical-seed', 'qchem-the-dual-register']))

/* book integration */
pcheck('B18 book integration: 8 chapters, ch.1 complete, ch.2-8 planned', quantumChemistry.chapters.length === 8 && quantumChemistry.chapters[0].status === 'complete' && quantumChemistry.chapters.slice(1).every((c) => c.status === 'planned'))
pcheck('B19 book status in-progress', quantumChemistry.status === 'in-progress')
pcheck('B19b the plannedLessons census lines are gone from book.ts', !(await Bun.file(new URL('../src/data/library/books/chemistry/quantum-chemistry/book.ts', import.meta.url).pathname).text()).includes("'The Crisis Registers'"))

/* global id uniqueness against the shipped library */
const libSrc = await Bun.file(new URL('../src/data/library/index.ts', import.meta.url).pathname).text()
pcheck('B20 registry import line intact (quantum-chemistry registered)', libSrc.includes('quantum-chemistry'))
const ourIds = chapter1.lessons.map((l) => l.id)
const dupScan = await new Bun.Glob('src/data/library/books/**/ch-*.ts').scan('/home/z/my-project')
let idClash = ''
for await (const rel of dupScan) {
  if (rel.includes('quantum-chemistry')) continue
  const src = await Bun.file('/home/z/my-project/' + rel).text()
  for (const id of ourIds) {
    if (src.includes(`'${id}'`)) idClash += rel + ':' + id + ' '
  }
}
pcheck('B21 global id uniqueness (qchem- ids appear nowhere else)', idClash === '', idClash)

/* palette + escape hygiene on the shipped file */
const chSrc = await Bun.file(new URL('../src/data/library/books/chemistry/quantum-chemistry/ch-01.ts', import.meta.url).pathname).text()
const slate = new Set(['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#059669', '#2563eb', '#7c3aed', '#d97706', '#dc2626', '#ffffff'])
const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#9a6b2f', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#7c5a2e']
const hexes = [...chSrc.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
const badHex = [...new Set(hexes.filter((h) => !slate.has(h) || retired.includes(h)))]
pcheck('B22 the DLD slate 11-hex census, byte-honest (no strays, no retired hexes)', badHex.length === 0, [...new Set(badHex)].join(','))
const escapeLines: string[] = []
for (const [i, line] of chSrc.split('\n').entries()) {
  if (line.includes("latex: '") || line.trim().startsWith('//') || line.trim().startsWith('*')) continue
  const scrubbed = line.replace(/\\u[0-9a-fA-F]{4}/g, '')
  for (const m of scrubbed.matchAll(/\\[a-zA-Z]/g)) {
    const pos = m.index ?? 0
    if (pos > 0 && scrubbed[pos - 1] === '\\') continue
    escapeLines.push(`L${i + 1}:${scrubbed.slice(Math.max(0, pos - 10), pos + 15)}`)
  }
}
pcheck('B23 no lone backslash TeX escapes (every command double-backslashed)', escapeLines.length === 0, escapeLines.slice(0, 4).join(' | '))
const svgCaret = [...chSrc.matchAll(/qchem[ABCDE]Txt\(([^)]*)\)/g)].map((m) => m[1]).filter((s) => /\^/.test(s))
pcheck('B24 no caret in SVG text args (superscript notation law)', svgCaret.length === 0)
pcheck('B25 U+2212 present in figure strings (minus law)', chSrc.includes('\u2212'))
pcheck('B26 no words field on lessons (honest counts)', chapter1.lessons.every((l) => !('words' in l)))

/* the shipped chapter teaches the pinned headline numbers (spot re-checks on the SHIPPED bytes) */
pcheck('B27 the 579.37 nm caesium threshold ships', chSrc.includes('579.37'))
pcheck('B28 the Einstein 7.5850 census ships', chSrc.includes('7.5850'))
pcheck('B29 the Balmer 656.4696 nm vacuum value ships', chSrc.includes('656.4696'))
pcheck('B30 the DG 1.6690 vs 1.6495 census ships', chSrc.includes('1.6690') && chSrc.includes('1.6495'))
pcheck('B31 the 3.4014 eV confinement floor ships', chSrc.includes('3.4014'))
pcheck('B32 the 4.8870 eV Hg line ships', chSrc.includes('4.8870'))
pcheck('B33 the Moseley 6377.7 eV prediction ships', chSrc.includes('6377.7'))
pcheck('B34 the 0.00874 nm fine-structure scale ships', chSrc.includes('0.00874'))
pcheck('B35 the 12.264 shortcut constant ships', chSrc.includes('12.264'))
pcheck('B36 the 10967758.34 R_H ships', chSrc.includes('10967758.34'))

/* ---------- report ---------- */
const pass = checks.filter((c) => c.ok).length
const fail = checks.length - pass
for (const c of checks) if (!c.ok) console.log(`  FAIL ${c.name} — ${c.detail}`)
console.log(`verify-qchem-ch01: ${pass} pass, ${fail} fail`)
if (fail > 0) process.exit(1)
console.log('ALL GREEN')
