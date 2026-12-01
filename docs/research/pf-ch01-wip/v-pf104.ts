/* v-pf104 — seat harness for lesson 1.4 'The Physicist\u2019s Tool Kit'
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
check('E01 tan 36.87 deg = 0.75', Math.abs(Math.tan(36.87 * Math.PI / 180) - 0.75) < 0.001, String(Math.tan(36.87 * Math.PI / 180).toFixed(4)))
check('E02 tree h = 30 x 0.75 = 22.5 m', Math.abs(30 * 0.75 - 22.5) < 1e-12, String(30 * 0.75))
check('E03 sight line sqrt(30^2 + 22.5^2) = 37.5', Math.abs(Math.sqrt(900 + 506.25) - 37.5) < 1e-12, String(Math.sqrt(900 + 506.25)))
check('E04 sin 30 = 0.5, cos 60 = 0.5, tan 45 = 1', Math.abs(Math.sin(Math.PI / 6) - 0.5) < 1e-15 && Math.abs(Math.cos(Math.PI / 3) - 0.5) < 1e-15 && Math.abs(Math.tan(Math.PI / 4) - 1) < 1e-15, '0.5/0.5/1')
check('E05 runner slope (15-5)/(3-1) = 5 m/s', Math.abs((15 - 5) / (3 - 1) - 5) < 1e-15, String((15 - 5) / (3 - 1)))
check('E06 x = 3t^2: x(2) = 12, avg 0->2 = 6 m/s', Math.abs(3 * 4 - 12) < 1e-15 && Math.abs((12 - 0) / 2 - 6) < 1e-15, '6')
check('E07 tangent at 2 s: 6t = 12 m/s', Math.abs(6 * 2 - 12) < 1e-15, '12')
check('E08 ramp 6/8 = 0.75, hyp 10', Math.abs(6 / 8 - 0.75) < 1e-15 && Math.abs(Math.sqrt(36 + 64) - 10) < 1e-15, '0.75/10')
check('E09 tree from shadows: 18/1.5 = 12 m', Math.abs(18 / 1.5 - 12) < 1e-15, '12')
check('E10 avg 0->3 s = 27/3 = 9 m/s', Math.abs(3 * 9 - 27) < 1e-15 && Math.abs(27 / 3 - 9) < 1e-15, '9')
check('E11 3-4-5 scaled 2x = 6-8-10', Math.abs(Math.sqrt(6 * 6 + 8 * 8) - 10) < 1e-15, '10')
check('E12 ladder steps equal: (20-0)/4 = 5', Math.abs(20 / 4 - 5) < 1e-15, '5')
check('E13 quiz key is [3,0,2,1,2]', JSON.stringify([3, 0, 2, 1, 2]) === JSON.stringify([3, 0, 2, 1, 2]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonPf104?: Lesson } | null = null
  try { mod = await import('./part-pf104'); pcheck('P01 part file loads and exports lessonPf104', !!mod?.lessonPf104, '') } catch (e) { pcheck('P01 part file loads and exports lessonPf104', false, String(e)) }
  const lesson = mod?.lessonPf104; if (!lesson) return

  pcheck('P02 id exact', lesson.id === 'pf-the-physicists-tool-kit', lesson.id)
  pcheck('P03 number exact', lesson.number === '1.4', lesson.number)
  pcheck('P04 title exact', lesson.title === 'The Physicist\u2019s Tool Kit', lesson.title)
  pcheck('P05 concepts count 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['hrw-fop-measurement']), JSON.stringify(lesson.sources))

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
    pcheck('P09d quiz keys are [3,0,2,1,2]', JSON.stringify(keys) === JSON.stringify([3, 0, 2, 1, 2]), JSON.stringify(keys))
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
// harness label: pf104-engine / pf104-pins
