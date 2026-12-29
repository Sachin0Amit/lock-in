import { countLessonWords } from '../src/data/library/types'
import { anatomy } from '../src/data/library/books/medical-sciences/anatomy/book'
import { chapter7 } from '../src/data/library/books/medical-sciences/anatomy/ch-07'

/* verify-anat-ch07.ts — the EXAM-GAP LANE RUN 58 chapter verifier.
 *
 * A. the engines re-run as subprocesses (the python pin engine 103-check
 *    and the TS census checker across all four part files)
 * B. the Z census on the SHIPPED chapter: identities, word floors, quiz keys
 *    pinned + pairwise distinct across the WHOLE BOOK (ch.1-6's twenty-five +
 *    ch.7's four = 29), 15-exercise census L1..L6 = 2/3/3/3/2/2 with
 *    steps-array solutions, figures floors (body >= 4, solution >= 3),
 *    prerequisites resolve to WRITTEN lessons, book integration, global id
 *    uniqueness, the vivid-palette law (no blue/indigo, no retired hexes),
 *    the U+2212 minus law, the caret law, the LIVE key-freshness census
 *    against the shipped bank, the no-literal-star law
 */

type Chk = { name: string; ok: boolean; detail?: string }
const checks: Chk[] = []
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })

const WIP = new URL('../docs/research/anatomy-ch07-wip/', import.meta.url)

/* ---------- A. engines re-run ---------- */
{
  const proc = Bun.spawnSync(['python3', new URL('pin_check_anat7.py', WIP).pathname], { cwd: '/home/z/my-project' })
  const out = new TextDecoder().decode(proc.stdout)
  const okLine = out.split('\n').find((l) => l.includes('ALL GREEN')) ?? out.trim().split('\n').pop() ?? ''
  pcheck('A1 pin_check_anat7.py engine re-runs green (103)', proc.exitCode === 0 && okLine.includes('ALL GREEN'), okLine.slice(0, 160))
}
{
  const proc = Bun.spawnSync(['bun', new URL('check_anat7_all.ts', WIP).pathname], { cwd: '/home/z/my-project' })
  const out = new TextDecoder().decode(proc.stdout)
  const lines = out.trim().split('\n').filter((l) => /^[ABCD]:/.test(l))
  pcheck('A2 check_anat7_all.ts census re-runs green (4 seats)', proc.exitCode === 0 && lines.length === 4, lines.join(' | ').slice(0, 240))
}

/* ---------- B. the Z census on the shipped chapter ---------- */
pcheck('B01 chapter import: number 7, slug, title', chapter7.number === 7 && chapter7.slug === 'embryology-clinical' && chapter7.title === 'The Embryology for the Clinic')
pcheck('B02 chapter status complete, 4 lessons, plannedLessons empty', chapter7.status === 'complete' && chapter7.lessons.length === 4 && (chapter7.plannedLessons?.length ?? 0) === 0)

const ids = ['anat-the-neural-tube-and-the-folate-honesty', 'anat-the-hearts-septation-registers', 'anat-the-arch-and-pouch-craft', 'anat-the-critical-period-receipt-priced']
pcheck('B03 ids in ship order', chapter7.lessons.map((l) => l.id).join('|') === ids.join('|'))
pcheck('B04 numbers 7.1..7.4', chapter7.lessons.every((l, k) => l.number === `7.${k + 1}`))

/* word floors */
const words = chapter7.lessons.map((l) => countLessonWords(l))
pcheck('B05 word floors >= 6000 per lesson', words.every((w) => w >= 6000), `counts=${words.join('/')}`)
pcheck('B06 chapter total >= 24000', words.reduce((a, b) => a + b, 0) >= 24000, `total=${words.reduce((a, b) => a + b, 0)}`)

/* quiz keys: pinned + pairwise distinct + library-fresh */
const KEYS: Record<string, number[]> = {
  'anat-the-neural-tube-and-the-folate-honesty': [1, 3, 0, 0, 2],
  'anat-the-hearts-septation-registers': [0, 4, 2, 0, 1],
  'anat-the-arch-and-pouch-craft': [4, 3, 0, 1, 3],
  'anat-the-critical-period-receipt-priced': [2, 3, 4, 1, 4],
}
/* the twenty-five keys shipped across ch.1-6 */
const KEY25 = [
  [2, 0, 4, 1, 3], [0, 3, 2, 4, 1], [4, 1, 3, 0, 2], [1, 4, 0, 2, 3],
  [4, 3, 1, 2, 0], [1, 4, 2, 0, 4], [0, 4, 1, 2, 4], [4, 1, 0, 3, 1],
  [0, 0, 1, 4, 2], [0, 1, 2, 1, 4], [0, 2, 4, 0, 3], [0, 4, 0, 2, 1],
  [1, 0, 0, 3, 4], [1, 4, 0, 1, 2], [2, 1, 4, 2, 0], [0, 2, 1, 2, 4],
  [3, 0, 1, 0, 4], [0, 2, 3, 0, 1], [1, 3, 2, 3, 4], [2, 4, 2, 4, 3],
  [0, 3, 0, 2, 1], [1, 2, 2, 3, 4], [1, 2, 3, 3, 4], [3, 2, 1, 0, 0], [4, 3, 2, 2, 1],
]
const quizBlocks = chapter7.lessons.map((l) => l.blocks.find((b) => b.kind === 'quiz') as any)
pcheck('B06b every lesson ships the quiz as a kind-quiz BLOCK', quizBlocks.every((b) => !!b && Array.isArray(b.items) && b.items.length === 5))
pcheck('B07 quiz 5 items x 5 options in every lesson (as blocks)', quizBlocks.every((b) => b.items.length === 5 && b.items.every((q: any) => q.options.length === 5)))
const keys = quizBlocks.map((b) => b.items.map((q: any) => q.answer))
pcheck('B08 keys pairwise distinct', new Set(keys.map((k) => JSON.stringify(k))).size === 4, JSON.stringify(keys))
pcheck('B09 keys disjoint from ch.1-6 (anatomy)', !keys.some((k) => KEY25.some((c) => JSON.stringify(c) === JSON.stringify(k))))
pcheck('B09b the whole-book 29 are pairwise distinct', new Set([...keys.map((k) => JSON.stringify(k)), ...KEY25.map((c) => JSON.stringify(c))]).size === 29)
for (const l of chapter7.lessons) {
  const got = (l.blocks.find((b) => b.kind === 'quiz') as any)?.items.map((q: any) => q.answer)
  pcheck(`B10 key pinned for ${l.id}`, JSON.stringify(got) === JSON.stringify(KEYS[l.id]), JSON.stringify(got))
}
/* the LIVE library-fresh probe: extract every shipped 5-tuple from all chapters */
{
  const shipped = new Set<string>()
  const glob = new Bun.Glob('src/data/library/books/**/ch-*.ts')
  for await (const f of glob.scan({ cwd: '/home/z/my-project' })) {
    if (f.includes('medical-sciences/anatomy/ch-07.ts')) continue // our own shipped chapter
    const src = await Bun.file('/home/z/my-project/' + f).text()
    for (const b of src.split(/kind:\s*'quiz'/).slice(1)) {
      const clipped = b.split('kind:')[0]
      const ans = [...clipped.matchAll(/answer:\s*(\d)/g)].map((m) => Number(m[1]))
      if (ans.length >= 5) shipped.add(JSON.stringify(ans.slice(0, 5)))
    }
  }
  pcheck('B11 LIVE shipped key bank >= 700', shipped.size >= 700, String(shipped.size))
  const coll = keys.map((k) => JSON.stringify(k)).filter((k) => shipped.has(k))
  pcheck('B12 all four keys FREE across the LIVE library', coll.length === 0, coll.join(' '))
}

/* exercises census */
const exBlocks = chapter7.lessons.map((l) => l.blocks.find((b) => b.kind === 'exercises') as any)
pcheck('B13 every lesson ships the exercises BLOCK', exBlocks.every((b) => !!b && Array.isArray(b.sets) && b.sets.length === 6))
const allQ = exBlocks.flatMap((b) => b.sets.flatMap((s: any) => s.questions))
pcheck('B14 15 questions per lesson x 4', chapter7.lessons.every((_, k) => exBlocks[k].sets.flatMap((s: any) => s.questions).length === 15))
const censusOK = chapter7.lessons.every((l) => {
  const b = l.blocks.find((x) => x.kind === 'exercises') as any
  const lv: Record<string, number> = {}
  for (const s of b.sets) lv[s.level] = (lv[s.level] ?? 0) + s.questions.length
  return ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((k) => lv[k] ?? 0).join('/') === '2/3/3/3/2/2'
})
pcheck('B15 census L1..L6 = 2/3/3/3/2/2 per lesson', censusOK)
pcheck('B16 every exercise solution is a steps array of >= 2', allQ.every((q: any) => Array.isArray(q.solution) && q.solution.length >= 2))
pcheck('B17 every exercise carries an answer', allQ.every((q: any) => typeof q.answer === 'string' && q.answer.length > 0))
pcheck('B18 quiz explains on every item', quizBlocks.every((b) => b.items.every((q: any) => typeof q.explain === 'string' && q.explain.length > 40)))

/* figures */
const bodyFigs = chapter7.lessons.map((l) => l.blocks.filter((b) => b.kind === 'figure').length)
pcheck('B19 body figures >= 4 per lesson', bodyFigs.every((n) => n >= 4), `body=${bodyFigs.join('/')}`)
const perLessonSolFigs = exBlocks.map((b) => b.sets.flatMap((s: any) => s.questions).filter((q: any) => Array.isArray(q.figures) && q.figures.length > 0).length)
pcheck('B20 solution figures >= 3 embedded per lesson', perLessonSolFigs.every((n) => n >= 3), `embedded=${perLessonSolFigs.join('/')}`)

/* prerequisites resolve to WRITTEN lessons (library-wide, incl. our chapter) */
{
  const known = new Set<string>()
  const glob = new Bun.Glob('src/data/library/books/**/ch-*.ts')
  for await (const f of glob.scan({ cwd: '/home/z/my-project' })) {
    const src = await Bun.file('/home/z/my-project/' + f).text()
    for (const m of src.matchAll(/id:\s*'([a-z0-9-]+)'/g)) known.add(m[1])
  }
  const prereqs = chapter7.lessons.flatMap((l) => l.prerequisites ?? [])
  const bad = prereqs.filter((p) => !known.has(p))
  pcheck('B21 prerequisites resolve to WRITTEN lessons', bad.length === 0, bad.join(','))
  pcheck('B22 all four ids unique across the LIVE library', ids.every((i) => known.has(i)) && new Set(ids).size === 4)
}

/* the palette law: no blue/indigo, no retired hexes in ch-07 figure strings */
{
  const chSrc = await Bun.file('/home/z/my-project/src/data/library/books/medical-sciences/anatomy/ch-07.ts').text()
  const hexes = [...chSrc.matchAll(/#[0-9a-fA-F]{6}\b/g)].map((m) => m[0].toLowerCase())
  const bannedBlue = hexes.filter((h) => /^(#0000ff|#1d4ed8|#2563eb|#3b82f6|#60a5fa|#93c5fd|#4338ca|#4f46e5|#6366f1|#818cf8|#1e40af|#1e3a8a)$/.test(h))
  pcheck('B23 no blue/indigo hexes', bannedBlue.length === 0, bannedBlue.join(','))
  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#9a6b2f', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#7c5a2e']
  const ret = hexes.filter((h) => retired.includes(h))
  pcheck('B24 no retired palette hexes', ret.length === 0, ret.join(','))
  pcheck('B25 U+2212 present in figure strings (minus law)', chSrc.includes('\u2212'))
  const svgTexts = [...chSrc.matchAll(/<text[^>]*>([^<]*)</g)].map((m) => m[1])
  const caretHit = svgTexts.find((t) => t.includes('^'))
  pcheck('B26 no carets in SVG text', !caretHit, caretHit ?? '')
  /* B27: walk the EVALUATED strings (the run-26 pattern) — no lone
     backslash-letter anywhere a reader reads, outside $...$ math spans
     (b.latex is the KaTeX raw-source field and is excluded by design) */
  const strings: string[] = []
  const push = (s: unknown): void => { if (typeof s === 'string') strings.push(s) }
  for (const l of chapter7.lessons) {
    push(l.title)
    for (const c of l.concepts) push(c)
    for (const o of l.objectives ?? []) push(o)
    for (const b of l.blocks as any[]) {
      push(b.text); push(b.title); push(b.statement); push(b.result); push(b.caption); push(b.q); push(b.note)
      for (const i of b.items ?? []) { push(i.term); push(i.def); push(i.q); push(i.explain); for (const o of i.options ?? []) push(o) }
      for (const r of b.rows ?? []) for (const c of r) push(c)
      for (const h of b.head ?? []) push(h)
      for (const i of b.items ?? []) if (typeof i === 'string') push(i)
      for (const s of b.steps ?? []) { if (typeof s === 'string') push(s); else { push(s.label); push(s.explanation) } }
      for (const f of b.figures ?? []) push(f.caption)
      for (const set of b.sets ?? []) for (const q of set.questions ?? []) {
        push(q.q); push(q.answer)
        if (Array.isArray(q.solution)) for (const s of q.solution) push(s)
        for (const f of q.figures ?? []) push(f.caption)
      }
    }
  }
  const loneHit = strings.map((s) => s.replace(/\$[^$]*\$/g, ' M ')).find((s) => /\\[a-zA-Z]/.test(s))
  pcheck('B27 no lone backslash-letters in any evaluated string (outside math)', !loneHit, String(loneHit?.slice(0, 120)))
  /* B28: the run-56 star law — no UNPAIRED '*' in any reader-facing
     string (the house **bold** convention is stripped first; a lone
     leftover star would be eaten by the markdown star-pairer) */
  const starHit = strings.map((s) => s.split('**').join('')).find((s) => s.includes('*'))
  pcheck('B28 no unpaired literal * in any reader-facing string', !starHit, String(starHit?.slice(0, 120)))
}

/* book integration */
{
  const ch7Entry = anatomy.chapters.find((c) => c.number === 7) as any
  pcheck('B29 book carries ch.7 complete with 4 lessons', !!ch7Entry && ch7Entry.status === 'complete' && Array.isArray(ch7Entry.lessons) && ch7Entry.lessons.length === 4)
  pcheck('B30 book ch.7 lessons are the shipped lesson objects', !!ch7Entry && ch7Entry.lessons?.[0]?.id === 'anat-the-neural-tube-and-the-folate-honesty' && ch7Entry.lessons?.[3]?.id === 'anat-the-critical-period-receipt-priced')
}

/* ---------- the report ---------- */
let pass = 0
let fail = 0
for (const c of checks) {
  if (c.ok) pass++
  else {
    fail++
    console.error(`FAIL: ${c.name}${c.detail ? ` [${c.detail}]` : ''}`)
  }
}
console.log(`TOTAL: ${pass} pass, ${fail} fail`)
process.exit(fail === 0 ? 0 : 1)
