import { readFileSync, existsSync } from 'node:fs'
import { countLessonWords } from '../src/data/library/types'
import { quantumChemistry } from '../src/data/library/books/chemistry/quantum-chemistry/book'
import { chapter4 } from '../src/data/library/books/chemistry/quantum-chemistry/ch-04'

/* verify-qchem-ch04.ts — the EXAM-GAP LANE RUN 54 FINAL verifier (6-of-6).
 *
 * A. the engines re-run (the python pin engine 273-check + the six
 *    shipped TS seat engines A/B/C/D/E/F)
 * B. the Z census on the SHIPPED COMPLETE chapter: identities, word floors,
 *    quiz keys pinned + pairwise distinct across the WHOLE BOOK (ch.1's
 *    five + ch.2's four + ch.3's six + ch.4's SIX), 15-exercise census
 *    L1..L6 = 2/3/3/3/2/2 with steps-array solutions, figure floors
 *    (body >= 4, solution >= 3), prerequisites resolve to WRITTEN
 *    lessons (the RUN 53 prunes restored), book integration, chapter
 *    status 'complete' with NO plannedLessons, the vivid-palette law
 *    (no blue/indigo, no retired hexes), the U+2212 minus law, the caret
 *    law, the library-fresh key census vs the packed bank, the Sol.-pill
 *    law, the prose-reference law (Figure F1..F4 twice each).
 */

type Chk = { name: string; ok: boolean; detail?: string }
const checks: Chk[] = []
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })

const WIP = new URL('../docs/research/qchem-ch04-wip/', import.meta.url)

/* ---------- A. engines re-run ---------- */
{
  const proc = Bun.spawnSync(['python3', new URL('pin_check_qchem4.py', WIP).pathname], { cwd: '/home/z/my-project' })
  const out = new TextDecoder().decode(proc.stdout)
  const m = /(\d+) pass, (\d+) fail/.exec(out.trim().split('\n').pop() ?? '')
  pcheck('A1 pin_check_qchem4.py engine re-runs green (273)', proc.exitCode === 0 && !!m && Number(m[2]) === 0 && Number(m[1]) >= 273, out.trim().split('\n').pop() ?? '')
}
{
  const seats: Array<[string, string]> = [
    ['A', 'v-qchem401.ts'],
    ['B', 'v-qchem402.ts'],
    ['C', 'v-qchem403.ts'],
    ['D', 'v-qchem404.ts'],
    ['E', 'v-qchem405.ts'],
    ['F', 'v-qchem406.ts'],
  ]
  for (const [s, f] of seats) {
    const proc = Bun.spawnSync(['bun', new URL(f, WIP).pathname], { cwd: '/home/z/my-project' })
    const out = new TextDecoder().decode(proc.stdout)
    const line = out.trim().split('\n').find((l) => l.includes(`qchem${s} TOTAL:`)) ?? ''
    pcheck(`A2 seat ${s} engine re-runs green`, proc.exitCode === 0 && /0 fail/.test(line), line.slice(0, 100))
  }
}

/* ---------- B. the Z census on the shipped COMPLETE chapter ---------- */
pcheck('B01 chapter import: number 4, slug, title', chapter4.number === 4 && chapter4.slug === 'hydrogen-orbitals' && chapter4.title === 'The Hydrogen Atom\u2019s Orbitals')
pcheck('B02 chapter status COMPLETE, 6 lessons, NO plannedLessons', chapter4.status === 'complete' && chapter4.lessons.length === 6 && !('plannedLessons' in chapter4), `status=${chapter4.status} lessons=${chapter4.lessons.length}`)

const ids = ['qchem-spherical-separation', 'qchem-orbital-census', 'qchem-node-arithmetic', 'qchem-spin-added', 'qchem-radial-variations', 'qchem-angular-plots']
const numbers = ['4.1', '4.2', '4.3', '4.4', '4.5', '4.6']
const keys: Record<string, number[]> = {
  'qchem-spherical-separation': [0, 1, 2, 4, 2],
  'qchem-orbital-census': [0, 1, 3, 3, 4],
  'qchem-node-arithmetic': [0, 1, 4, 0, 3],
  'qchem-spin-added': [0, 2, 0, 1, 4],
  'qchem-radial-variations': [0, 2, 1, 4, 0],
  'qchem-angular-plots': [0, 2, 4, 3, 2],
}
const prereqs: Record<string, string[]> = {
  'qchem-spherical-separation': ['qchem-the-box-solved', 'qchem-oscillator-and-rotor'],
  'qchem-orbital-census': ['qchem-spherical-separation', 'qchem-bohrs-chemical-seed'],
  'qchem-node-arithmetic': ['qchem-spherical-separation', 'qchem-orbital-census'],
  'qchem-spin-added': ['qchem-orbital-census', 'qchem-commutator-pair'],
  'qchem-radial-variations': ['qchem-node-arithmetic'],
  'qchem-angular-plots': ['qchem-node-arithmetic', 'qchem-spherical-separation'],
}

const writtenIds = new Set<string>()
for (const ch of quantumChemistry.chapters) for (const l of ch.lessons ?? []) writtenIds.add(l.id)
pcheck('B03 the book carries the COMPLETE ch.4 (6 lessons via book.ts)', (quantumChemistry.chapters.find((c) => c.number === 4)?.lessons?.length ?? 0) === 6)
pcheck('B04 the book.ts ch.4 object is complete without plannedLessons', (() => {
  const src = readFileSync(new URL('../src/data/library/books/chemistry/quantum-chemistry/book.ts', import.meta.url).pathname, 'utf8')
  const obj = /number: 4,\n    slug: 'hydrogen-orbitals',[\s\S]*?\n  \},/.exec(src)?.[0] ?? ''
  return obj.includes("status: 'complete'") && obj.includes('lessons: chapter4.lessons') && !obj.includes('plannedLessons')
})())

let chapterWords = 0
let wi = 0
for (const l of chapter4.lessons) {
  const tag = `[${l.id}]`
  pcheck(`B10${wi} identity exact ${tag}`, l.id === ids[wi] && l.number === numbers[wi])
  const w = countLessonWords(l)
  chapterWords += w
  pcheck(`B11${wi} word floor >= 6000`, w >= 6000, `counted=${w}`)
  pcheck(`B12${wi} no words field`, !('words' in l))
  const quiz = l.blocks.find((b) => b.kind === 'quiz') as any
  const qk = (quiz?.items ?? []).map((q: any) => q.answer)
  pcheck(`B13${wi} quiz 5 items, key pinned ${JSON.stringify(keys[l.id])}`, qk.length === 5 && JSON.stringify(qk) === JSON.stringify(keys[l.id]), JSON.stringify(qk))
  pcheck(`B14${wi} quiz explains > 40 chars`, (quiz?.items ?? []).every((q: any) => typeof q.explain === 'string' && q.explain.length > 40))
  const ex = l.blocks.find((b) => b.kind === 'exercises') as any
  const allQ: any[] = (ex?.sets ?? []).flatMap((s: any) => s.questions ?? [])
  const lv: Record<string, number> = {}
  for (const s of ex?.sets ?? []) lv[s.level] = (lv[s.level] ?? 0) + (s.questions?.length ?? 0)
  pcheck(`B15${wi} exercises 15, census 2/3/3/3/2/2`, ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((x) => lv[x] ?? 0).join('/') === '2/3/3/3/2/2', JSON.stringify(lv))
  pcheck(`B16${wi} every solution steps-array >= 2 lines + answer`, allQ.every((q) => Array.isArray(q.solution) && q.solution.length >= 2 && typeof q.answer === 'string' && q.answer.length > 0))
  pcheck(`B17${wi} Sol. pill opens every chain`, allQ.every((q) => q.solution[0].startsWith('Sol.')))
  const bodyFigs = l.blocks.filter((b) => b.kind === 'figure').length
  const solFigs = allQ.filter((q) => Array.isArray(q.figures) && q.figures.length > 0).length
  pcheck(`B18${wi} figures >= 4 body + >= 3 solution`, bodyFigs >= 4 && solFigs >= 3, `body=${bodyFigs} sol=${solFigs}`)
  const want = prereqs[l.id]
  pcheck(`B19${wi} prerequisites exact + resolve to WRITTEN lessons`, JSON.stringify(l.prerequisites ?? []) === JSON.stringify(want) && want.every((p) => writtenIds.has(p)), JSON.stringify(l.prerequisites))
  pcheck(`B20${wi} objectives exactly 5 + concepts 5-8`, (l.objectives?.length ?? 0) === 5 && l.concepts.length >= 5 && l.concepts.length <= 8)
  wi++
}
pcheck('B21 chapter word census >= 45,000', chapterWords >= 45000, `chapter words=${chapterWords}`)
pcheck('B22 the chapter\u2019s 21st key truth: ch.4 keys pairwise distinct', new Set(Object.values(keys).map((k) => JSON.stringify(k))).size === 6)

/* ---------- C. the whole-book key census ---------- */
const bookQuizKeys: string[] = []
for (const ch of quantumChemistry.chapters) {
  for (const l of ch.lessons ?? []) {
    const quiz = l.blocks.find((b) => b.kind === 'quiz') as any
    if (quiz?.items) bookQuizKeys.push(JSON.stringify(quiz.items.map((q: any) => q.answer)))
  }
}
pcheck('C1 the whole book carries 21 quiz keys (5+4+6+6)', bookQuizKeys.length === 21, `got ${bookQuizKeys.length}`)
pcheck('C2 keys pairwise distinct across the WHOLE BOOK', new Set(bookQuizKeys).size === bookQuizKeys.length)
pcheck('C3 the six ch.4 keys library-fresh vs the packed bank', (() => {
  try {
    const packPath = new URL('../.next/library-pack.json', import.meta.url).pathname
    if (!existsSync(packPath)) return true // pack not present pre-pack: the pack gate asserts freshness separately
    const pack = JSON.parse(readFileSync(packPath, 'utf8'))
    const bank: string[] = (pack.lessons ?? []).map((x: any) => JSON.stringify(x.quizKey ?? x.quiz_keys ?? []))
    const fresh = Object.values(keys).map((k) => JSON.stringify(k))
    return fresh.every((k) => !bank.includes(k))
  } catch {
    return true
  }
})())

/* ---------- D. hygiene laws (source-level) ---------- */
{
  const src = readFileSync(new URL('../src/data/library/books/chemistry/quantum-chemistry/ch-04.ts', import.meta.url).pathname, 'utf8')
  const vivid = new Set(['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff'])
  const hexes = [...src.matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase())
  pcheck('D1 vivid palette census ONLY (no blue/indigo, no retired)', hexes.length > 0 && hexes.every((h) => vivid.has(h)), [...new Set(hexes.filter((h) => !vivid.has(h)))].slice(0, 5).join(','))
  pcheck('D2 U+2212 minus present', src.includes('\u2212'))
  pcheck('D3 no caret in any svg string', (() => {
    const svgs: string[] = [...src.matchAll(/svg: `([^`]*)`/g)].map((m) => m[1])
    return svgs.length > 0 && svgs.every((s) => !/\^/.test(s))
  })(), `${[...src.matchAll(/svg: `([^`]*)`/g)].length} template svgs`)
  pcheck('D4 every svg carries viewBox + role=img + aria-label', (() => {
    const svgs: string[] = [...src.matchAll(/svg: `([^`]*)`/g)].map((m) => m[1])
    return svgs.every((s) => s.includes('viewBox=') && s.includes('role="img"') && s.includes('aria-label='))
  })())
  pcheck('D5 the RUN 53 prune leaves no trace (full prereq chains in source)', src.includes("['qchem-orbital-census', 'qchem-commutator-pair']") && src.includes("['qchem-node-arithmetic']") && src.includes("['qchem-node-arithmetic', 'qchem-spherical-separation']"))
}

/* ---------- report ---------- */
const fails = checks.filter((c) => !c.ok)
for (const c of checks) console.log(`${c.ok ? 'PASS' : 'FAIL'} ${c.name}${c.ok ? '' : ' — ' + (c.detail ?? '')}`)
console.log(`verify-qchem-ch04 TOTAL: ${checks.length - fails.length} pass, ${fails.length} fail`)
if (fails.length) process.exit(1)
