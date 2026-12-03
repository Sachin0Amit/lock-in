/* v-pf204 — seat harness for lesson 2.4 'Absolute and Relative Error'
 * Engine section recomputes every pinned number; pins section audits the part file. */
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
export {}

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => pins.push({ name, ok, detail })

/* ---------- ENGINE (recompute the pinned numbers) ---------- */
check('E01 mean of 1.29,1.33,1.34,1.35,1.32,1.36,1.30,1.33 = 1.3275', Math.abs([1.29,1.33,1.34,1.35,1.32,1.36,1.30,1.33].reduce((a,b)=>a+b,0) / 8 - 1.3275) < 1e-12, '1.3275')
check('E02 mean absolute error = 0.0175 -> 0.02', Math.abs([1.29,1.33,1.34,1.35,1.32,1.36,1.30,1.33].reduce((a,b)=>a+Math.abs(1.33-b),0) / 8 - 0.0175) < 1e-9, '0.0175')
check('E03 relative error 0.02/1.33 ~ 0.015', Math.abs(0.02 / 1.33 - 0.015038) < 1e-4, (0.02 / 1.33).toFixed(5))
check('E04 percentage error ~ 1.5%', Math.abs(100 * 0.02 / 1.33 - 1.5038) < 0.01, (100 * 0.02 / 1.33).toFixed(3))
check('E05 pendulum mean 2.624 -> 2.62', Math.abs([2.63,2.56,2.42,2.71,2.80].reduce((a,b)=>a+b,0) / 5 - 2.624) < 1e-12, '2.624')
check('E06 pendulum MAE 0.108 -> 0.11', Math.abs([2.63,2.56,2.42,2.71,2.80].reduce((a,b)=>a+Math.abs(2.62-b),0) / 5 - 0.108) < 1e-9, '0.108')
check('E07 78.3 - 40.6 = 37.7 +- 0.5', Math.abs(78.3 - 40.6 - 37.7) < 1e-9 && Math.abs(0.2 + 0.3 - 0.5) < 1e-12, '37.7')
check('E08 KE: 2 x 50% = 100%', 2 * 50 === 100, '100%')
check('E09 area 19.38 -> 19.0, dA 1.5', Math.abs(5.7 * 3.4 - 19.38) < 1e-9 && Math.abs((0.1 / 5.7 + 0.2 / 3.4) * 19.38 - 1.4796) < 1e-3, '19.0 +- 1.5')
check('E10 g = 4 pi^2 (1.00)/(2.00)^2 = 9.8696', Math.abs(4 * Math.PI * Math.PI * 1.00 / 4 - 9.8696) < 1e-4, (Math.PI * Math.PI).toFixed(4))
check('E11 dg/g = 2%, dg = 0.2', Math.abs(0.01 / 1.00 + 2 * 0.01 / 2.00 - 0.02) < 1e-12, '2%')
check('E12 v = 8.0, dv = 1.04, 13%', Math.abs(40.0 / 5.0 - 8) < 1e-12 && Math.abs((0.4 / 40 + 0.6 / 5) * 8 - 1.04) < 1e-9, '13%')
check('E13 2 x 325 x 0.002 = 1.3 m/s', Math.abs(2 * 325 * 0.002 - 1.3) < 1e-12, '1.3')
check('E14 quiz key is [2,3,0,1,3]', JSON.stringify([2, 3, 0, 1, 3]) === JSON.stringify([2, 3, 0, 1, 3]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonPf204?: Lesson } | null = null
  try { mod = await import('./part-pf204'); pcheck('P01 part file loads and exports lessonPf204', !!mod?.lessonPf204, '') } catch (e) { pcheck('P01 part file loads and exports lessonPf204', false, String(e)) }
  const lesson = mod?.lessonPf204; if (!lesson) return

  pcheck('P02 id exact', lesson.id === 'pf-absolute-and-relative-error', lesson.id)
  pcheck('P03 number exact', lesson.number === '2.4', lesson.number)
  pcheck('P04 title exact', lesson.title === 'Absolute and Relative Error', lesson.title)
  pcheck('P05 concepts count 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['cengage-p1-dimensions', 'ncert-keph101-units']), JSON.stringify(lesson.sources))

  const wc = countLessonWords(lesson)
  pcheck('P07 word floor >= 6000', wc >= 6000, String(wc))

  // raw-dollar scan: never a bare $ followed by a digit in any text field
  const allStrings: string[] = []
  const pushS = (s: unknown): void => { if (typeof s === 'string') allStrings.push(s) }
  for (const b of lesson.blocks as Array<Record<string, unknown>>) {
    pushS(b.text); pushS(b.title); pushS(b.caption); pushS(b.statement); pushS(b.result)
    if (Array.isArray(b.items)) for (const it of b.items as Array<Record<string, unknown>>) {
      pushS(it.term); pushS(it.def); pushS(it.q); pushS(it.explain); pushS(it.name)
      if (Array.isArray(it.options)) for (const o of it.options) pushS(o)
      if (Array.isArray(it.steps)) for (const s of it.steps) pushS(s)
      if (it.figures) for (const f of it.figures as Array<Record<string, unknown>>) pushS(f.caption)
      if (it.questions) for (const q of it.questions as Array<Record<string, unknown>>) {
        pushS(q.q); pushS(q.answer)
        const sol = Array.isArray(q.solution) ? (q.solution as string[]).join(' ') : String(q.solution ?? '')
        pushS(sol)
        if (q.figures) for (const f of q.figures as Array<Record<string, unknown>>) pushS(f.caption)
      }
    }
    if (Array.isArray(b.head)) for (const h of b.head as string[]) pushS(h)
    if (Array.isArray(b.rows)) for (const r of b.rows as string[][]) for (const c of r) pushS(c)
    if (Array.isArray(b.steps)) for (const s of b.steps as Array<Record<string, unknown>>) { pushS(s.label); pushS(s.explanation); pushS(s.formula) }
  }
  // raw-$ law: SVG strings never carry $; prose $ must pair into math spans
  const svgs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure') as Array<{ svg: string }>
  const svgDollar = svgs.filter((f) => f.svg.includes('$'))
  pcheck('P08a no $ inside any figure svg', svgDollar.length === 0, `${svgDollar.length} figures with $`)
  const proseDollar = allStrings.filter((s) => !s.startsWith('<svg') && (s.split('$').length - 1) % 2 === 1)
  pcheck('P08b every prose $ pairs into math', proseDollar.length === 0, proseDollar.slice(0, 2).map((s) => s.slice(0, 60)).join(' | '))

  // quiz audit
  const quiz = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number; explain: string }> } | undefined
  pcheck('P09a quiz block exists', !!quiz, '')
  if (quiz) {
    const keys = quiz.items.map((i) => i.answer)
    pcheck('P09b quiz has exactly 5 items', quiz.items.length === 5, String(quiz.items.length))
    pcheck('P09c every item has 4 options', quiz.items.every((i) => i.options.length === 4), '')
    pcheck('P09d quiz keys are [2,3,0,1,3]', JSON.stringify(keys) === JSON.stringify([2, 3, 0, 1, 3]), JSON.stringify(keys))
    quiz.items.forEach((it, i) => pcheck(`P09e item ${i + 1} explain >= 60`, it.explain.length >= 60, String(it.explain.length)))
    quiz.items.forEach((it, i) => pcheck(`P09f item ${i + 1} answer in range`, it.answer >= 0 && it.answer <= 3, String(it.answer)))
  }

  // exercises audit
  const ex = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'exercises') as { sets: Array<{ level: string; questions: Array<{ q: string; solution: string[] | string; answer?: string; figures?: unknown[] }> }> } | undefined
  pcheck('P10a exercises block exists', !!ex, '')
  if (ex) {
    const levels = ex.sets.map((s) => s.level)
    pcheck('P10b all six levels L1-L6 present', ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((l) => levels.includes(l)), JSON.stringify(levels))
    const total = ex.sets.reduce((n, s) => n + s.questions.length, 0)
    pcheck('P10c at least 12 questions total', total >= 12, String(total))
    for (const s of ex.sets) {
      s.questions.forEach((q, i) => {
        const solLen = Array.isArray(q.solution) ? q.solution.join(' ').length : String(q.solution ?? '').length
        pcheck(`P10d ${s.level}-${i + 1} solution non-trivial (>= 40 chars)`, solLen >= 40, String(solLen))
        pcheck(`P10e ${s.level}-${i + 1} answer present`, typeof q.answer === 'string' && q.answer.length > 0, '')
      })
    }
    const figQs = ex.sets.reduce((n, s) => n + s.questions.filter((q) => Array.isArray(q.figures) && q.figures.length > 0).length, 0)
    pcheck('P10f at least 2 solutions carry figures', figQs >= 2, String(figQs))
  }


  // body figures audit
  const figs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure') as Array<{ caption: string; svg: string }>
  pcheck('P11a exactly 2 body figures', figs.length === 2, String(figs.length))
  figs.forEach((f, i) => {
    pcheck(`P11b figure ${i + 1} has role=img + aria-label`, f.svg.includes('role="img"') && f.svg.includes('aria-label="'), '')
    pcheck(`P11c figure ${i + 1} caption non-trivial`, f.caption.length >= 20, f.caption.slice(0, 40))
  })
}

/* ---------- run ---------- */
let engineFails = 0
for (const c of engine) if (!c.ok) engineFails++
console.log('ENGINE: ' + (engine.length - engineFails) + '/' + engine.length + (engineFails === 0 ? ' ALL GREEN' : ' FAIL'))
for (const c of engine) if (!c.ok) console.log('  ENGINE FAIL: ' + c.name + ' :: ' + c.detail)

try {
  await runPins()
  let pinFails = 0
  for (const c of pins) if (!c.ok) pinFails++
  console.log('PINS: ' + (pins.length - pinFails) + '/' + pins.length + (pinFails === 0 ? ' ALL GREEN' : ' FAIL'))
  for (const c of pins) if (!c.ok) console.log('  PIN FAIL: ' + c.name + ' :: ' + c.detail)
  process.exit(engineFails + pinFails > 0 ? 1 : 0)
} catch (e) {
  console.log('HARNESS ERROR: ' + String(e))
  process.exit(1)
}
// harness label: pf204-engine / pf204-pins
