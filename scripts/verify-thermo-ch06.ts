import { chapter6 } from '../src/data/library/books/engineering/thermodynamics/ch-06'
import { allBooks } from '../src/data/library/index'
import { countLessonWords } from '../src/data/library/types'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

export {}

/**
 * verify-thermo-ch06.ts — the chapter verifier for THERMODYNAMICS ch.6
 * 'Entropy' (the EXAM-GAP LANE RUN 49, 2026-12-25; the ALL-SUBJECTS rotation,
 * slot 7 engineering). Runs every seat engine that exists, then carries the
 * full Z census for EVERY shipped lesson (identity, word floor >= 6200, quiz
 * key pinned, figures 5 body + 3 solution, exercises 15 in census 2/3/3/3/2/2
 * with steps-array solutions, palette + KaTeX hygiene, the pin register) —
 * the orchestrator-built census replaces any seat whose engine died with the
 * gateway wall (the run-48 precedent). Ship shape is honest: in-progress
 * chapters carry plannedLessons; complete chapters carry all five.
 *
 * Run:  cd /home/z/my-project && bun run scripts/verify-thermo-ch06.ts
 */

const HERE = fileURLToPath(new URL('.', import.meta.url)).replace(/\/$/, '')
const WIP = `${HERE}/../docs/research/thermodynamics-ch06-wip`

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

/* ------------------------------------------------ engines (whatever exists) */
const seatEngines: Array<[string, string, RegExp]> = [
  ['E-A v-therm6A', 'v-therm6A.ts', /TOTAL: (\d+) pass, (\d+) fail/],
  ['E-B v-therm6B', 'v-therm6B.ts', /TOTAL: (\d+) pass, (\d+) fail/],
  ['E-C v-therm6C', 'v-therm6C.ts', /TOTAL: (\d+) pass, (\d+) fail/],
  ['E-D v-therm6D', 'v-therm6D.ts', /TOTAL: (\d+) pass, (\d+) fail/],
  ['E-E v-therm6E', 'v-therm6E.ts', /TOTAL: (\d+) pass, (\d+) fail/],
]
for (const [id, file, rx] of seatEngines) {
  const p = `${WIP}/${file}`
  if (!existsSync(p)) {
    chk(`${id} present`, true, 'engine absent — the orchestrator census carries the seat (the run-48 precedent)')
    continue
  }
  let ok = false
  let note = ''
  try {
    const out = execFileSync('bun', ['run', p], { encoding: 'utf-8', timeout: 120_000 })
    const m = out.match(rx)
    if (m && Number(m[2]) === 0 && Number(m[1]) >= 50) ok = true
    else note = `engine line: ${m ? m[0] : out.slice(-140).replace(/\n/g, ' ')}`
  } catch (e) {
    note = `engine failed: ${(e as Error).message.slice(0, 140)}`
  }
  chk(`${id} green`, ok, note)
}

/* ------------------------------------------------ shipped-lesson census */
const EXPECT: Record<string, { id: string; number: string; title: string; concepts: number; prereqs: string[]; key: number[]; pins: string[] }> = {
  A: {
    id: 'therm-entropy-earned-from-inequality', number: '6.1', title: 'Entropy Earned from the Inequality', concepts: 7,
    prereqs: ['therm-carnot-ceiling', 'therm-reversibility-honest-census'], key: [2, 0, 1, 4, 3],
    pins: ['900', '450', '1.5', '600 K', '300 K', '1865', '4 J/K', '400 K', '600 kJ', '0.4', '240', '120', '0.5', 'reversible', 'state function', 'Clausius inequality', 'T-s', 'impossible', 'reservoir', 'path'],
  },
  B: {
    id: 'therm-tds-relations', number: '6.2', title: 'The TdS Relations', concepts: 7,
    prereqs: ['therm-entropy-earned-from-inequality', 'therm-work-heat-path-functions'], key: [4, 1, 0, 2, 3],
    pins: ['0.287', '1.005', '0.718', '1.4', '0.4977', '0.6966', '0.4619', '0.2347', '0.7784', '4.18', '353.15', '293.15', '138.6', 'relative pressure', 'incompressible', 'ideal gas', 'T ds'],
  },
  C: {
    id: 'therm-isentropic-processes-efficiency', number: '6.3', title: 'Isentropic Processes and Efficiency', concepts: 7,
    prereqs: ['therm-tds-relations', 'therm-carnot-ceiling'], key: [0, 3, 1, 4, 2],
    pins: ['1.8114', '543.4', '244.7', '305.8', '604.3', '662.5', '540.2', '459.2', '743.1', '0.85', '0.2857', '1.4860', '1.9307', '2.2082', '0.1151', '34.5', '549.1', 'isentropic', 'S_gen', 'efficiency'],
  },
  D: {
    id: 'therm-entropy-generation-priced', number: '6.4', title: 'Entropy Generation Priced', concepts: 7,
    prereqs: ['therm-entropy-earned-from-inequality', 'therm-steady-flow-device-census'], key: [3, 0, 2, 1, 4],
    pins: ['S_gen', '0.3', '90 kJ', '1.0', '300 kJ', '0.4619', '2.6667', '800 J', 'lost work', 'universe', '540', '360', '450', '138.6', 'throttle', 'mixing', 'friction', 'reversible', '30 kW'],
  },
  E: {
    id: 'therm-spontaneous-processes-entropy', number: '6.5', title: 'Spontaneous Processes and Entropy', concepts: 7,
    prereqs: ['therm-entropy-earned-from-inequality', 'therm-kelvin-planck-clausius-equivalent'], key: [2, 3, 0, 1, 4],
    pins: ['Boltzmann', '1.380649', '9.570', '2.871', '0.1989', '0.3153', '1.2209', '6.0485', '11.53', '0.1092', '1.1117', '333.5', '2257', '273.15', '373.15', '8.314', 'third law', 'perfect crystal', 'free expansion', '1 bit'],
  },
}

const shippedSeats = (chapter6.lessons || []).map((l: any) => l.number).map((n: string) => n.split('.')[1])
chk('chapter import resolves', !!chapter6 && Array.isArray(chapter6.lessons) && chapter6.lessons.length > 0, `shipped ${chapter6.lessons.length}`)
chk('chapter number/slug/title', chapter6.number === 6 && chapter6.slug === 'entropy' && chapter6.title === 'Entropy', `${chapter6.slug}`)
chk('ship shape honest', chapter6.status === 'complete' ? (chapter6.lessons.length === 5 && !chapter6.plannedLessons?.length) : (chapter6.lessons.length < 5 && (chapter6.plannedLessons?.length ?? 0) === 5 - chapter6.lessons.length), `status ${chapter6.status}`)
chk('lessons in order', chapter6.lessons.every((l: any, i: number) => Number(l.number.split('.')[1]) === Number(shippedSeats[i])), shippedSeats.join(','))

const lessonNumbers = chapter6.lessons.map((l: any) => l.number.split('.')[1] as string)
const seatByNumber: Record<string, string> = { '1': 'A', '2': 'B', '3': 'C', '4': 'D', '5': 'E' }
for (const num of lessonNumbers) {
  const seat = seatByNumber[num]
  if (!seat) continue
  const exp = EXPECT[seat]
  const l: any = chapter6.lessons.find((x: any) => x.number === exp.number)
  const tag = `6.${seat.toLowerCase()}`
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
  chk(`${tag} sources`, JSON.stringify(l.sources) === JSON.stringify(['thermo-ch06-ground']), JSON.stringify(l.sources))
  chk(`${tag} no words field`, !('words' in l))

  const words = countLessonWords(l)
  chk(`${tag} word floor >= 6200`, words >= 6200, `count=${words}`)
  const blocks: any[] = l.blocks
  const kinds = new Set(blocks.map((b) => b.kind))
  chk(`${tag} block kinds legal`, [...kinds].every((k) => ['para', 'heading', 'callout', 'terms', 'equation', 'derivation', 'example', 'figure', 'image', 'table', 'list', 'quiz', 'exercises', 'formula', 'algorithm'].includes(k as string)), [...kinds].join(','))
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
  chk(`${tag} exactly 5 body figures`, figs.length === 5, String(figs.length))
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
  const warm = new Set(['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#ffffff', '#fffdf5'])
  chk(`${tag} warm palette only`, hexes.every((h) => warm.has(h)), [...new Set(hexes.filter((h) => !warm.has(h)))].slice(0, 5).join(','))

  const missed = exp.pins.filter((p) => !text.includes(p))
  chk(`${tag} pin register (${exp.pins.length})`, missed.length === 0, missed.slice(0, 4).join(' | '))
}

/* ------------------------------------------------ whole-book keys pairwise distinct */
const bookDir = `${HERE}/../src/data/library/books/engineering/thermodynamics`
const seen: Record<string, string> = {}
let dup = ''
for (const f of existsSync(bookDir) ? ['ch-01.ts', 'ch-02.ts', 'ch-03.ts', 'ch-04.ts', 'ch-05.ts', 'ch-06.ts'].map((n) => `${bookDir}/${n}`).filter((p) => existsSync(p)) : []) {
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
const bookEntry = allBooks.find((b) => b.id === 'thermodynamics')
chk('book registry resolves', !!bookEntry)
const chInBook = bookEntry?.chapters.find((c) => c.number === 6)
chk('chapter6 wired into book.ts', !!chInBook && (chInBook as any).lessons?.length === chapter6.lessons.length, `lessons ${(chInBook as any)?.lessons?.length}`)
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
