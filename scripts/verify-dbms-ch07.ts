import { chapter7 } from '../src/data/library/books/computer-science/database-management-systems/ch-07'
import { allBooks } from '../src/data/library/index'
import { countLessonWords } from '../src/data/library/types'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export {}

/**
 * verify-dbms-ch07.ts — the chapter verifier for DBMS ch.7
 * 'Query Processing and Optimization' (EXAM-GAP LANE RUN 64, 2027-01-01;
 * the ALL-SUBJECTS rotation slot 8 computer-science). Re-runs every seat
 * engine, then carries the full Z census for the three shipped lessons.
 *
 * Run:  cd /home/z/my-project && bun run scripts/verify-dbms-ch07.ts
 */

const HERE = fileURLToPath(new URL('.', import.meta.url)).replace(/\/$/, '')
const WIP = `${HERE}/../docs/research/dbms-ch07-wip`

let PASS = 0
let FAIL = 0
const fails: string[] = []
const chk = (id: string, ok: boolean, note = ''): void => {
  if (ok) PASS++
  else {
    FAIL++
    fails.push(`${id}${note ? ` — ${note}` : ''}`)
  }
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${id}${note ? `  -- ${note}` : ''}`)
}

/* ------------------------------------------------ engines */
const seatEngines: Array<[string, string, RegExp]> = [
  ['E-A v-db7A', 'v-db7A.ts', /TOTAL: (\d+) pass, (\d+) fail/],
  ['E-B v-db7B', 'v-db7B.ts', /TOTAL: (\d+) pass, (\d+) fail/],
  ['E-C v-db7C', 'v-db7C.ts', /TOTAL: (\d+) pass, (\d+) fail/],
]
for (const [id, file, rx] of seatEngines) {
  const p = `${WIP}/${file}`
  if (!existsSync(p)) {
    chk(`${id} present`, false, 'engine missing')
    continue
  }
  let ok = false
  let note = ''
  try {
    const out = execFileSync('bun', ['run', p], { encoding: 'utf-8', timeout: 120_000 })
    const m = out.match(rx)
    if (m && Number(m[2]) === 0 && Number(m[1]) >= 40) ok = true
    else note = `engine line: ${m ? m[0] : out.slice(-140).replace(/\n/g, ' ')}`
  } catch (e) {
    note = `engine failed: ${(e as Error).message.slice(0, 140)}`
  }
  chk(`${id} green`, ok, note)
}

/* ------------------------------------------------ shipped-lesson census */
const EXPECT: Record<string, { id: string; number: string; title: string; concepts: number; prereqs: string[]; key: number[]; pins: string[] }> = {
  A: {
    id: 'db-operator-cost-census', number: '7.1', title: 'The Operator Cost Census', concepts: 7,
    prereqs: ['db-ordered-vs-hashed', 'db-relations-tuples-keys'], key: [2, 4, 0, 2, 3],
    pins: ['79 pages', '11.24', '127', '4072', '7 reads', '2 reads', '16 ms', '25 slips', '26 reads', '208', '2,220', '0.222', '7 leaf', '9 index', '2,229', '17,832', '1,586', '316', '12.96', '2 runs', '6,300', '25 runs', '4,032', '237', '4.8 KB', '79 reads', '158', '120', '169', '60 pages', '245', '87', 'materialization', 'pipelining', 'external merge sort', 'GATE'],
  },
  B: {
    id: 'db-join-algorithms-compared', number: '7.2', title: 'Join Algorithms Compared', concepts: 6,
    prereqs: ['db-operator-cost-census', 'db-page-discipline'], key: [1, 0, 1, 4, 2],
    pins: ['10,000 rows', '40,079', '31,604', '395', '320', '62', '87', '83', 'b_outer', '20,079', '203', '316', '399', '249', '63 buckets', '4,938', '3,221', '3,421', '1,646', '8,230', 'smaller relation leads', 'recursive partitioning', 'sort-merge', 'hash join', 'block nested loop', 'M − 2'],
  },
  C: {
    id: 'db-optimizer-transform-rules', number: '7.3', title: 'The Optimizer\u2019s Transformation Rules', concepts: 6,
    prereqs: ['db-join-algorithms-compared', 'db-operator-cost-census'], key: [0, 3, 2, 4, 0],
    pins: ['6 left-deep', '12 join trees', '245', '158', '87', '8,959', '4.47', '2,229', '207', '120', '0.222', '10,000 × 400 / 400', '123', '0.3', '4-page scan', 'Selinger', '1979', 'System R', 'Pune', 'histogram', 'selectivity', 'pushdown', 'projection', 'equivalence', 'cost-based'],
  },
}

const shippedSeats = (chapter7.lessons || []).map((l: any) => l.number).map((n: string) => n.split('.')[1])
chk('chapter import resolves', !!chapter7 && Array.isArray(chapter7.lessons) && chapter7.lessons.length > 0, `shipped ${chapter7.lessons.length}`)
chk('chapter number/slug/title', chapter7.number === 7 && chapter7.slug === 'query-processing-and-optimization' && chapter7.title === 'Query Processing and Optimization', `${chapter7?.slug}`)
chk('ship shape complete', chapter7.status === 'complete' && chapter7.lessons.length === 3 && !(chapter7.plannedLessons?.length), `status ${chapter7.status}`)
chk('lessons in order', chapter7.lessons.every((l: any, i: number) => Number(l.number.split('.')[1]) === Number(shippedSeats[i])), shippedSeats.join(','))

const lessonNumbers = chapter7.lessons.map((l: any) => l.number.split('.')[1] as string)
const seatByNumber: Record<string, string> = { '1': 'A', '2': 'B', '3': 'C' }
for (const num of lessonNumbers) {
  const seat = seatByNumber[num]
  if (!seat) continue
  const exp = EXPECT[seat]
  const l: any = chapter7.lessons.find((x: any) => x.number === exp.number)
  const tag = `7.${seat.toLowerCase()}`
  if (!l) {
    chk(`${tag} present`, false, 'expected shipped lesson missing')
    continue
  }
  const text = JSON.stringify(l)
  chk(`${tag} id`, l.id === exp.id, l.id)
  chk(`${tag} number`, l.number === exp.number, l.number)
  chk(`${tag} title`, l.title === exp.title, l.title)
  chk(`${tag} concepts ${exp.concepts}`, Array.isArray(l.concepts) && l.concepts.length === exp.concepts, String(l.concepts?.length))
  chk(`${tag} objectives >= 4`, (l.objectives ?? []).length >= 4, String((l.objectives ?? []).length))
  chk(`${tag} prerequisites exact`, JSON.stringify(l.prerequisites) === JSON.stringify(exp.prereqs), JSON.stringify(l.prerequisites))
  chk(`${tag} sources`, JSON.stringify(l.sources) === JSON.stringify(['cs-db-sks7e-ch9-10', 'cs-db-gate-s9', 'cs-db-ch07-ground']), JSON.stringify(l.sources))
  chk(`${tag} no words field`, !('words' in l))

  const words = countLessonWords(l)
  chk(`${tag} word floor >= 6300`, words >= 6300, `count=${words}`)
  const blocks: any[] = l.blocks
  const kinds = new Set(blocks.map((b) => b.kind))
  chk(`${tag} block kinds legal`, [...kinds].every((k) => ['para', 'heading', 'callout', 'terms', 'equation', 'derivation', 'example', 'figure', 'table', 'list', 'quiz', 'exercises', 'formula', 'algorithm'].includes(k as string)), [...kinds].join(','))
  const paras = blocks.filter((b) => b.kind === 'para')
  chk(`${tag} >= 18 paras`, paras.length >= 18, String(paras.length))
  const heads = blocks.filter((b) => b.kind === 'heading')
  chk(`${tag} >= 6 headings`, heads.length >= 6, String(heads.length))
  let segFail = ''
  let i = -1
  for (const b of blocks) {
    if (b.kind === 'heading') {
      if (i >= 0 && i < 2) segFail += 'short segment; '
      i = 0
    } else if (b.kind === 'para' && i >= 0) i++
  }
  if (i >= 0 && i < 2) segFail += 'short final segment'
  chk(`${tag} every heading followed by >= 2 paras`, segFail === '', segFail)
  const calls = blocks.filter((b) => b.kind === 'callout')
  chk(`${tag} >= 4 callouts legal`, calls.length >= 4 && calls.every((b) => ['insight', 'warn', 'definition', 'theorem', 'historical', 'exam'].includes(b.tone) && typeof b.title === 'string' && typeof b.text === 'string'), calls.map((b) => b.tone).join(','))
  chk(`${tag} born-ELI5 gloss present`, calls.some((b) => /In five-year-old words:/.test(b.text)))
  const terms = blocks.filter((b) => b.kind === 'terms')
  chk(`${tag} terms blocks 5-8 pairs`, terms.length >= 1 && terms.every((b) => b.items.length >= 5 && b.items.length <= 8), `blocks=${terms.length}`)
  chk(`${tag} derivation >= 3 steps`, blocks.some((b) => b.kind === 'derivation' && b.steps.length >= 3 && b.steps.every((s: any) => s.label && s.explanation)))
  chk(`${tag} >= 2 examples steps >= 3`, blocks.filter((b) => b.kind === 'example' && Array.isArray(b.steps) && b.steps.length >= 3).length >= 2)
  chk(`${tag} table aligned`, blocks.some((b) => b.kind === 'table' && Array.isArray(b.rows) && b.rows.every((r: any) => r.length === b.head.length)))
  chk(`${tag} roman list`, blocks.some((b) => b.kind === 'list' && b.marker === 'roman'))
  const formulas = blocks.filter((b) => b.kind === 'formula')
  chk(`${tag} >= 3 formula cards`, formulas.length >= 3 && formulas.every((b) => typeof b.name === 'string' && typeof b.latex === 'string'), String(formulas.length))
  chk(`${tag} equation with latex`, blocks.some((b) => b.kind === 'equation' && typeof b.latex === 'string'))

  const figs = blocks.filter((b) => b.kind === 'figure')
  chk(`${tag} exactly 4 body figures`, figs.length === 4, String(figs.length))
  chk(`${tag} body figures svg+caption`, figs.every((b) => typeof b.svg === 'string' && b.svg.startsWith('<svg') && b.svg.endsWith('</svg>') && b.caption.length > 20 && !/^figure \d/i.test(b.caption)))
  chk(`${tag} body figures role+aria`, figs.every((b) => b.svg.includes('role="img"') && b.svg.includes('aria-label="')))

  const exBlock = blocks.find((b) => b.kind === 'exercises') as any
  const allQ: any[] = exBlock?.sets ? exBlock.sets.flatMap((s: any) => s.questions) : []
  const withFigs = allQ.filter((q) => Array.isArray(q.figures) && q.figures.length > 0)
  chk(`${tag} exercises block`, !!exBlock)
  chk(`${tag} 15 questions`, allQ.length === 15, String(allQ.length))
  const lv: Record<string, number> = {}
  for (const s of exBlock?.sets ?? []) lv[s.level] = (lv[s.level] ?? 0) + s.questions.length
  chk(`${tag} census 2/3/3/3/2/2`, ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].map((k) => lv[k] ?? 0).join('/') === '2/3/3/3/2/2', JSON.stringify(lv))
  chk(`${tag} solutions steps >= 3 + answers`, allQ.every((q) => Array.isArray(q.solution) && q.solution.length >= 3 && typeof q.answer === 'string' && q.answer.length > 3))
  chk(`${tag} >= 4 exam-style`, allQ.filter((q) => /exam-style/i.test(q.q)).length >= 4, String(allQ.filter((q) => /exam-style/i.test(q.q)).length))
  chk(`${tag} exactly 3 solution figures`, withFigs.reduce((n, q) => n + q.figures.length, 0) === 3, String(withFigs.reduce((n, q) => n + q.figures.length, 0)))
  chk(`${tag} >= 3 questions embed figures`, withFigs.length >= 3, String(withFigs.length))

  const quiz = blocks.find((b) => b.kind === 'quiz') as any
  chk(`${tag} quiz 5 items x 5 options`, !!quiz && quiz.items.length === 5 && quiz.items.every((q: any) => q.options.length === 5))
  chk(`${tag} quiz key pinned`, quiz ? JSON.stringify(quiz.items.map((q: any) => q.answer)) === JSON.stringify(exp.key) : false, quiz ? JSON.stringify(quiz.items.map((q: any) => q.answer)) : '')
  chk(`${tag} explains > 80`, !!quiz && quiz.items.every((q: any) => q.explain.length > 80))
  chk(`${tag} no answer in q`, !!quiz && quiz.items.every((q: any) => !/answer/i.test(q.q)))

  const svgAll: string[] = [...figs.map((b) => b.svg), ...withFigs.flatMap((q) => q.figures.map((f: any) => f.svg))]
  chk(`${tag} halo law`, svgAll.every((s) => [...s.matchAll(/<text[^>]*>/g)].every((m) => (m[0].includes('paint-order="stroke"') && m[0].includes('stroke-width="3"')) || (m[0].includes('fill="#ffffff"') && !m[0].includes('paint-order')))))
  chk(`${tag} strokes >= 1.2`, svgAll.every((s) => [...s.matchAll(/stroke-width="([\d.]+)"/g)].every((m) => parseFloat(m[1]) >= 1.2)))
  chk(`${tag} svg text plain`, svgAll.every((s) => !s.includes('$') && !/\^/.test(s) && !s.includes('##') && !s.includes('->') && !/\d\s?-\s?\d/.test(s)))
  chk(`${tag} svg ampersands`, svgAll.every((s) => !/&(?!(amp|lt|gt|quot);)/.test(s)))
  const hexes = svgAll.join(' ').match(/#[0-9a-fA-F]{6}/g)?.map((h) => h.toLowerCase()) ?? []
  const slate = new Set(['#1e293b', '#64748b', '#334155', '#94a3b8', '#e2e8f0', '#059669', '#2563eb', '#7c3aed', '#d97706', '#dc2626', '#ffffff'])
  chk(`${tag} slate palette only`, hexes.every((h) => slate.has(h)), [...new Set(hexes.filter((h) => !slate.has(h)))].slice(0, 5).join(','))

  const missed = exp.pins.filter((p) => !text.includes(p))
  chk(`${tag} pin register (${exp.pins.length})`, missed.length === 0, missed.slice(0, 4).join(' | '))
}

/* ------------------------------------------------ whole-book keys pairwise distinct */
const bookDir = `${HERE}/../src/data/library/books/computer-science/database-management-systems`
const seen: Record<string, string> = {}
let dup = ''
for (const f of ['ch-01.ts', 'ch-02.ts', 'ch-03.ts', 'ch-04.ts', 'ch-05.ts', 'ch-06.ts', 'ch-07.ts'].map((n) => `${bookDir}/${n}`).filter((p) => existsSync(p))) {
  const src = readFileSync(f, 'utf-8')
  for (const m of src.matchAll(/kind: 'quiz'[\s\S]{0,300}?items: \[/g)) {
    const seg = src.slice(m.index, m.index + 9000)
    const ans = [...seg.matchAll(/answer:\s*(\d)/g)].map((x) => x[1]).slice(0, 5).join('')
    if (ans.length === 5) {
      if (seen[ans]) dup += `${seen[ans]}<->${f.split('/').pop()} [${ans}] `
      else seen[ans] = String(f.split('/').pop())
    }
  }
}
chk('quiz keys pairwise distinct across the whole book', dup === '', dup || `${Object.keys(seen).length} keys`)

/* ------------------------------------------------ book integration */
const bookEntry = allBooks.find((b) => b.id === 'database-management-systems')
chk('book registry resolves', !!bookEntry)
const chInBook = bookEntry?.chapters.find((c) => c.number === 7)
chk('chapter7 wired into book.ts', !!chInBook && (chInBook as any).lessons?.length === chapter7.lessons.length, `lessons ${(chInBook as any)?.lessons?.length}`)
const ids = new Set<string>()
let idDup = ''
for (const b of allBooks) for (const c of b.chapters) for (const l of c.lessons) {
  if (ids.has(l.id)) idDup += `${l.id} `
  ids.add(l.id)
}
chk('global lesson id uniqueness', idDup === '', idDup || `${ids.size} ids`)

/* ------------------------------------------------ report */
console.log(`\nTOTAL: ${PASS} pass, ${FAIL} fail`)
if (FAIL > 0) for (const f of fails) console.log(`  FAIL ${f}`)
process.exit(FAIL > 0 ? 1 : 0)
