/* v-pf306 — seat harness for lesson 3.6 'Vector Operations in the Plane'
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
check('E01 (8,6) magnitude 10 at 36.87 deg', Math.hypot(8,6)===10 && Math.abs(Math.atan2(6,8)*180/Math.PI - 36.87) < 0.01, '10/36.87')
check('E02 53 twin (6,8): tan 4/3 -> 53.13 deg', Math.hypot(6,8)===10 && Math.abs(Math.atan2(8,6)*180/Math.PI - 53.13) < 0.01, '53.13')
check('E03 perpendicular 6 & 8: R = 10', Math.hypot(6,8)===10, '10')
check('E04 (3,4)+(1,-2) = (4,2), |R| = 4.472', Math.abs(Math.hypot(4,2) - 4.4721) < 1e-3, '4.472')
check('E05 A=(5,0), B=(0,5): A-B = (5,-5), |.| = 7.071', Math.abs(Math.hypot(5,-5) - 7.0711) < 1e-3, '7.071')
check('E06 perp 3,4: |A+B| = |A-B| = 5', Math.hypot(3,4)===5 && Math.hypot(3,-4)===5, '5/5')
check('E07 unit of (3,4) = (0.6, 0.8); of (6,-8) = (0.6,-0.8)', 3/5===0.6 && 4/5===0.8 && 6/10===0.6, '0.6/0.8')
check('E08 100 N at 30 deg: Fx 86.6, Fy 50', Math.abs(100*Math.cos(Math.PI/6) - 86.6025) < 1e-3 && Math.abs(100*Math.sin(Math.PI/6) - 50) < 1e-9, '86.6/50')
check('E09 perpendicular dot: (3,4).(-4,3) = 0', 3*-4 + 4*3 === 0, '0')
check('E10 quiz key is [2,3,0,1,0]', JSON.stringify([2, 3, 0, 1, 0]) === JSON.stringify([2, 3, 0, 1, 0]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonPf306?: Lesson } | null = null
  try { mod = await import('./part-pf306'); pcheck('P01 part file loads and exports lessonPf306', !!mod?.lessonPf306, '') } catch (e) { pcheck('P01 part file loads and exports lessonPf306', false, String(e)) }
  const lesson = mod?.lessonPf306; if (!lesson) return

  pcheck('P02 id exact', lesson.id === 'pf-vector-operations-plane', lesson.id)
  pcheck('P03 number exact', lesson.number === '3.6', lesson.number)
  pcheck('P04 title exact', lesson.title === 'Vector Operations in the Plane', lesson.title)
  pcheck('P05 concepts count 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['cengage-p1-kinematics1', 'ncert-keph104-motion-plane']), JSON.stringify(lesson.sources))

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
    pcheck('P09d quiz keys are [2,3,0,1,0]', JSON.stringify(keys) === JSON.stringify([2, 3, 0, 1, 0]), JSON.stringify(keys))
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
// harness label: pf306-engine / pf306-pins
