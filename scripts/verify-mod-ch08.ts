import { countLessonWords } from '../src/data/library/types'
import { modernPhysics } from '../src/data/library/books/physics/modern-physics/book'
import { chapter8 } from '../src/data/library/books/physics/modern-physics/ch-08'

/* verify-mod-ch08.ts — the EXAM-GAP LANE RUN 68 chapter verifier (THE BOOK CLOSE).
 *
 * A. the engines re-run as subprocesses (the python pin engine 152-check
 *    and the four TS seat engines across the wip parts)
 * B. the Z census on the SHIPPED chapter: identities, word floors >= 6300,
 *    quiz keys pinned + pairwise distinct across the WHOLE BOOK (38 keys),
 *    15-exercise census L1..L6 = 2/3/3/3/2/2 with steps-array solutions,
 *    figures floors (body >= 4, solution exactly 3), prerequisites resolve
 *    to WRITTEN lessons, book integration incl. THE BOOK CLOSE (8 of 8),
 *    global id uniqueness, the vivid-palette law (no blue/indigo, no
 *    retired hexes), the U+2212 minus law, the caret law, the LIVE
 *    key-freshness census against the shipped library
 */

type Chk = { name: string; ok: boolean; detail?: string }
const checks: Chk[] = []
const pcheck = (name: string, ok: boolean, detail = '') => checks.push({ name, ok, detail })

const WIP = new URL('../docs/research/mod-ch08-wip/', import.meta.url)

/* ---------- A. engines re-run ---------- */
{
  const proc = Bun.spawnSync(['python3', new URL('pin_check_mod8.py', WIP).pathname], { cwd: '/home/z/my-project' })
  const out = new TextDecoder().decode(proc.stdout)
  const m = /(\d+) pass, (\d+) fail/.exec(out.trim().split('\n').pop() ?? '')
  pcheck('A1 pin_check_mod8.py engine re-runs green (152)', proc.exitCode === 0 && !!m && Number(m[2]) === 0 && Number(m[1]) >= 152, out.trim().split('\n').pop() ?? '')
}
{
  const engines = ['v-mod8A.ts', 'v-mod8B.ts', 'v-mod8C.ts', 'v-mod8D.ts']
  const outs: string[] = []
  for (const h of engines) {
    const proc = Bun.spawnSync(['bun', new URL(h, WIP).pathname], { cwd: '/home/z/my-project' })
    const out = new TextDecoder().decode(proc.stdout)
    outs.push(`${h}: ${proc.exitCode === 0 ? 'OK' : 'FAIL'} | ${out.trim().split('\n').pop() ?? ''}`)
  }
  pcheck('A2 the four seat engines re-run green', outs.every((o) => o.includes(': OK')), outs.join(' | ').slice(0, 240))
}

/* ---------- B. the Z census on the shipped chapter ---------- */
pcheck('B01 chapter import: number 8, slug, title', chapter8.number === 8 && chapter8.slug === 'the-modern-synthesis' && chapter8.title === 'The Modern Synthesis')
pcheck('B02 chapter status complete, 4 lessons, plannedLessons empty', chapter8.status === 'complete' && chapter8.lessons.length === 4 && (chapter8.plannedLessons?.length ?? 0) === 0)

const ids = ['mod-the-duality-ledger', 'mod-complementarity-read', 'mod-the-deep-map', 'mod-the-doors-named']
pcheck('B03 ids in ship order', chapter8.lessons.map((l) => l.id).join('|') === ids.join('|'))
pcheck('B04 numbers 8.1..8.4', chapter8.lessons.every((l, k) => l.number === `8.${k + 1}`))

/* word floors */
const words = chapter8.lessons.map((l) => countLessonWords(l))
pcheck('B05 word floors >= 6300 per lesson', words.every((w) => w >= 6300), `counts=${words.join('/')}`)
pcheck('B06 chapter total >= 29000', words.reduce((a, b) => a + b, 0) >= 29000, `total=${words.reduce((a, b) => a + b, 0)}`)

/* quiz keys: pinned + pairwise distinct across the WHOLE BOOK (38 keys) */
const KEYS: Record<string, number[]> = {
  'mod-the-duality-ledger': [2, 1, 3, 3, 4],
  'mod-complementarity-read': [3, 1, 0, 4, 3],
  'mod-the-deep-map': [3, 0, 2, 0, 1],
  'mod-the-doors-named': [0, 4, 1, 2, 1],
}
const quizBlocks = chapter8.lessons.map((l) => l.blocks.find((b) => b.kind === 'quiz') as any)
pcheck('B06b every lesson ships the quiz as a kind-quiz BLOCK', quizBlocks.every((b) => !!b && Array.isArray(b.items) && b.items.length === 5))
pcheck('B07 quiz 5 items x 5 options in every lesson (as blocks)', quizBlocks.every((b) => b.items.length === 5 && b.items.every((q: any) => q.options.length === 5)))
pcheck('B07b quiz explains >= 80 chars', quizBlocks.every((b) => b.items.every((q: any) => (q.explain ?? '').length >= 80)))
const keys = quizBlocks.map((b) => b.items.map((q: any) => q.answer))
const BOOK_KEYS = [
  [0, 1, 4, 2, 3], [1, 2, 0, 3, 4], [2, 3, 1, 0, 4], [1, 4, 3, 0, 2],      // ch.1
  [0, 4, 2, 3, 0], [1, 2, 4, 0, 4], [2, 3, 4, 2, 1], [3, 4, 2, 2, 0],      // ch.2
  [4, 1, 2, 0, 4], [2, 0, 4, 3, 0], [4, 3, 1, 3, 2], [4, 0, 2, 4, 3],      // ch.3
  [0, 4, 4, 1, 2], [4, 0, 3, 2, 0], [3, 0, 3, 1, 4], [4, 3, 0, 1, 4],      // ch.4
  [0, 3, 0, 4, 2], [1, 0, 2, 2, 4],                                        // ch.5
  [2, 4, 1, 3, 3], [2, 1, 2, 4, 0], [4, 4, 0, 2, 3], [1, 3, 2, 0, 0],
  [3, 4, 0, 3, 1], [4, 2, 3, 1, 3], [3, 0, 4, 4, 2], [3, 2, 1, 4, 1], [2, 1, 4, 0, 2],  // ch.6
  [2, 4, 0, 1, 0], [4, 2, 0, 0, 1], [2, 0, 0, 4, 1], [3, 1, 1, 2, 4], [0, 2, 3, 4, 0],
  [0, 3, 2, 1, 1], [4, 1, 3, 4, 2],                                        // ch.7
]
pcheck('B08 keys pairwise distinct', new Set(keys.map((k) => JSON.stringify(k))).size === 4, JSON.stringify(keys))
pcheck('B09 keys disjoint from ch.1-7 (the 38-key whole-book census)',
  !keys.some((k) => BOOK_KEYS.some((c) => JSON.stringify(c) === JSON.stringify(k))))
pcheck('B09b the 38 whole-book keys pairwise distinct', (() => {
  const all = [...BOOK_KEYS, ...keys]
  return new Set(all.map((k) => JSON.stringify(k))).size === 38
})(), '')
for (const l of chapter8.lessons) {
  const got = (l.blocks.find((b) => b.kind === 'quiz') as any)?.items.map((q: any) => q.answer)
  pcheck(`B10 key pinned for ${l.id}`, JSON.stringify(got) === JSON.stringify(KEYS[l.id]), JSON.stringify(got))
}
/* the LIVE library-fresh probe */
{
  const shipped = new Set<string>()
  const glob = new Bun.Glob('src/data/library/books/**/ch-*.ts')
  for await (const f of glob.scan({ cwd: '/home/z/my-project' })) {
    if (f.includes('physics/modern-physics/ch-08.ts')) continue // our own shipped chapter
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
const exBlocks = chapter8.lessons.map((l) => l.blocks.find((b) => b.kind === 'exercises') as any)
pcheck('B13 every lesson ships the exercises BLOCK', exBlocks.every((b) => !!b && Array.isArray(b.sets) && b.sets.length === 6))
const allQ = exBlocks.flatMap((b) => b.sets.flatMap((s: any) => s.questions))
pcheck('B14 15 questions per lesson x 4', chapter8.lessons.every((_, k) => exBlocks[k].sets.flatMap((s: any) => s.questions).length === 15))
const censusOK = chapter8.lessons.every((l) => {
  const b = l.blocks.find((x) => x.kind === 'exercises') as any
  const lv: Record<string, number> = {}
  for (const s of b.sets) lv[s.level] = (lv[s.level] ?? 0) + s.questions.length
  return ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((k) => lv[k] ?? 0).join('/') === '2/3/3/3/2/2'
})
pcheck('B15 census L1..L6 = 2/3/3/3/2/2 per lesson', censusOK)
pcheck('B16 every exercise solution is a steps array of >= 3 with a Sol. lead', allQ.every((q: any) => Array.isArray(q.solution) && q.solution.length >= 3 && q.solution[0].startsWith('Sol.')))
pcheck('B17 every exercise carries an answer', allQ.every((q: any) => typeof q.answer === 'string' && q.answer.length > 0))
pcheck('B17b >= 4 exam-style questions per lesson', exBlocks.every((b) => b.sets.flatMap((s: any) => s.questions).filter((q: any) => /exam-style/i.test(q.q)).length >= 4))
pcheck('B18 quiz explains on every item', quizBlocks.every((b) => b.items.every((q: any) => typeof q.explain === 'string' && q.explain.length > 40)))

/* figures */
const bodyFigs = chapter8.lessons.map((l) => l.blocks.filter((b) => b.kind === 'figure').length)
pcheck('B19 body figures >= 4 per lesson', bodyFigs.every((n) => n >= 4), `body=${bodyFigs.join('/')}`)
const perLessonSolFigs = exBlocks.map((b) => b.sets.flatMap((s: any) => s.questions).filter((q: any) => Array.isArray(q.figures) && q.figures.length > 0).length)
pcheck('B20 solution figures on exactly 3 questions per lesson', perLessonSolFigs.every((n) => n === 3), `embedded=${perLessonSolFigs.join('/')}`)
const perLessonSolFigCount = exBlocks.map((b) => b.sets.flatMap((s: any) => s.questions).reduce((n: number, q: any) => n + (Array.isArray(q.figures) ? q.figures.length : 0), 0))
pcheck('B20b exactly 3 solution figures per lesson', perLessonSolFigCount.every((n) => n === 3), `count=${perLessonSolFigCount.join('/')}`)

/* prerequisites resolve to WRITTEN lessons (library-wide) */
{
  const known = new Set<string>()
  const glob = new Bun.Glob('src/data/library/books/**/ch-*.ts')
  for await (const f of glob.scan({ cwd: '/home/z/my-project' })) {
    const src = await Bun.file('/home/z/my-project/' + f).text()
    for (const m of src.matchAll(/id:\s*'([a-z0-9-]+)'/g)) known.add(m[1])
  }
  const prereqs = chapter8.lessons.flatMap((l) => l.prerequisites ?? [])
  const bad = prereqs.filter((p) => !known.has(p))
  pcheck('B21 prerequisites resolve to WRITTEN lessons', bad.length === 0, bad.join(','))
  pcheck('B22 all four ids unique across the LIVE library', ids.every((i) => known.has(i)) && new Set(ids).size === 4)
}

/* the palette law: no blue/indigo, no retired hexes, palette-only hexes */
{
  const chSrc = await Bun.file('/home/z/my-project/src/data/library/books/physics/modern-physics/ch-08.ts').text()
  const hexes = [...chSrc.matchAll(/#[0-9a-fA-F]{6}\b/g)].map((m) => m[0].toLowerCase())
  const allowed = new Set(['#1c1917', '#65a30d', '#16a34a', '#166534', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff', '#fffdf5'])
  const off = hexes.filter((hx) => !allowed.has(hx))
  pcheck('B23 palette-only hexes (15 allowed, no blue/indigo, no retired)', off.length === 0, off.join(','))
  pcheck('B25 U+2212 present in figure strings (minus law)', chSrc.includes('\u2212'))
  const svgTexts = [...chSrc.matchAll(/<text[^>]*>([^<]*)</g)].map((m) => m[1])
  const caretHit = svgTexts.find((t) => t.includes('^'))
  pcheck('B26 no carets in SVG text', !caretHit, caretHit ?? '')
  const hyphen = svgTexts.find((t) => /\d\s?-\s?\d/.test(t))
  pcheck('B26b no hyphen-minus between digits in SVG text', !hyphen, hyphen ?? '')
  /* B27: walk the EVALUATED strings — no lone backslash-letter anywhere a
     reader reads, outside $...$ math spans */
  const strings: string[] = []
  const push = (s: unknown): void => { if (typeof s === 'string') strings.push(s) }
  for (const l of chapter8.lessons) {
    push(l.title)
    for (const c of l.concepts) push(c)
    for (const o of l.objectives ?? []) push(o)
    for (const b of l.blocks as any[]) {
      push(b.text); push(b.title); push(b.statement); push(b.result); push(b.caption); push(b.q)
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
  const curly = strings.find((s) => /[\u2018\u2019]/.test(s))
  pcheck('B27a no curly apostrophes in any evaluated string', !curly, String(curly?.slice(0, 120)))
  const loneHit = strings.map((s) => s.replace(/\$[^$]*\$/g, '')).find((s) => /\\[a-zA-Z]/.test(s))
  pcheck('B27 no lone backslash-letters in any evaluated string (outside math)', !loneHit, String(loneHit?.slice(0, 120)))
}

/* book integration + THE BOOK CLOSE */
{
  const ch8Entry = modernPhysics.chapters.find((c) => c.number === 8) as any
  pcheck('B28 book carries ch.8 complete with 4 lessons', !!ch8Entry && ch8Entry.status === 'complete' && Array.isArray(ch8Entry.lessons) && ch8Entry.lessons.length === 4)
  pcheck('B29 book ch.8 lessons are the shipped lesson objects', !!ch8Entry && ch8Entry.lessons?.[0]?.id === 'mod-the-duality-ledger' && ch8Entry.lessons?.[3]?.id === 'mod-the-doors-named')
  pcheck('B30 book ch.8 plannedLessons emptied', (ch8Entry.plannedLessons?.length ?? 0) === 0)
  pcheck('B31 THE BOOK CLOSE: all 8 chapters complete', modernPhysics.chapters.length === 8 && modernPhysics.chapters.every((c) => c.status === 'complete'), `n=${modernPhysics.chapters.length}`)
  pcheck('B32 THE BOOK CLOSE: book status complete', modernPhysics.status === 'complete')
  const bookLessons = modernPhysics.chapters.flatMap((c) => c.lessons ?? [])
  pcheck('B33 THE BOOK CLOSE: 38 lessons in the book', bookLessons.length === 38, String(bookLessons.length))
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
