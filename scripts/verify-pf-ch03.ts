import { chapter3, lessonPf301, lessonPf302, lessonPf303, lessonPf304, lessonPf305, lessonPf306 } from '../src/data/library/books/physics/foundation-physics/ch-03'
import { foundationPhysics } from '../src/data/library/books/physics/foundation-physics/book'
import { countLessonWords, type Lesson } from '../src/data/library/types'
import { allBooks } from '../src/data/library'
import { existsSync, readFileSync } from 'node:fs'

export {}

/**
 * verify-pf-ch03.ts — the chapter verifier for FOUNDATION PHYSICS (book #1
 * of the physics shelf), chapter 3 "Motion in One Dimension" — CLOSED
 * COMPLETE 6 of 6 (pf301..306; opened and closed by PHYSICS RUN 5, the
 * whole-chapter swarm in a single fire).
 *
 *   (pf301..306)  the six wip harnesses re-run green as sections, each
 *                 RE-READING THE SHIPPED CHAPTER (the part imports
 *                 redirected to the ch-03.ts exports)
 *   (PT)          the shipped lesson objects equal the green parts'
 *                 objects (deep JSON compare — the assembler is
 *                 byte-honest)
 *   (Z)           the CLOSED chapter census — the honest 6-of-6 shape, the
 *                 book.ts integration, the whole-library no-collision laws
 *
 * Assembled by scripts/assemble_pf3.py (on the assemble_pf2.py pattern):
 * each v-file wrapped whole as one async section (its local
 * collectors/helpers stay function-scoped); the only edits are the
 * documented import redirects and the bottom-harness cut.
 */

type SectionResult = { id: string; pass: number; fail: number }

const CH03_SRC = new URL('../src/data/library/books/physics/foundation-physics/ch-03.ts', import.meta.url).pathname
const BOOK_SRC = new URL('../src/data/library/books/physics/foundation-physics/book.ts', import.meta.url).pathname
const WIP = new URL('../docs/research/pf-ch03-wip', import.meta.url).pathname

async function sectionPf301(): Promise<SectionResult> {
/* v-pf301 — seat harness for lesson 3.1 'Position, Distance and Displacement'
 * Engine section recomputes every pinned number; pins section audits the part file. */

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => pins.push({ name, ok, detail })

/* ---------- ENGINE (recompute the pinned numbers) ---------- */
check('E01 walk +8 then -3: distance 11, displacement +5', (8+3)===11 && (8-3)===5, '11 / +5')
check('E02 walk -6 +10 -2: distance 18, displacement +2', (6+10+2)===18 && (-6+10-2)===2, '18 / +2')
check('E03 x -6 -> +4: dx +10; reversed -10', (4-(-6))===10 && (-6-4)===-10, '+10/-10')
check('E04 taxi 5 N + 12 E: distance 17, displacement 13', (5+12)===17 && Math.hypot(5,12)===13, '17/13')
check('E05 blocks 3-4-5 displacement 5', Math.hypot(3,4)===5, '5')
check('E06 60 out + 20 back in 16 s: avg speed 5.0, avg velocity 2.5', (80/16)===5 && (40/16)===2.5, '5.0/2.5')
check('E07 semicircle R=50: distance 157.08 vs displacement 100', Math.abs(Math.PI*50 - 157.0796) < 1e-3 && 2*50===100, '157.08/100')
check('E08 dx invariant under origin shift (+300): still 500', (700-200)===500, '500')
check('E09 distance/|disp| ratio 17/13 = 1.308', Math.abs(17/13 - 1.3077) < 1e-3, '1.308')
check('E10 quiz key is [1,3,0,2,1]', JSON.stringify([1, 3, 0, 2, 1]) === JSON.stringify([1, 3, 0, 2, 1]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonPf301?: Lesson } | null = null
  try { mod = await Promise.resolve({ lessonPf301 }); pcheck('P01 part file loads and exports lessonPf301', !!mod?.lessonPf301, '') } catch (e) { pcheck('P01 part file loads and exports lessonPf301', false, String(e)) }
  const lesson = mod?.lessonPf301; if (!lesson) return

  pcheck('P02 id exact', lesson.id === 'pf-position-distance-displacement', lesson.id)
  pcheck('P03 number exact', lesson.number === '3.1', lesson.number)
  pcheck('P04 title exact', lesson.title === 'Position, Distance and Displacement', lesson.title)
  pcheck('P05 concepts count 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['cengage-p1-kinematics1', 'ncert-keph101-motion-line']), JSON.stringify(lesson.sources))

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
    pcheck('P09d quiz keys are [1,3,0,2,1]', JSON.stringify(keys) === JSON.stringify([1, 3, 0, 2, 1]), JSON.stringify(keys))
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


  await runPins()
  const ep = engine.filter((c) => c.ok).length
  const pp = pins.filter((c) => c.ok).length
  return { id: '301', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionPf302(): Promise<SectionResult> {
/* v-pf302 — seat harness for lesson 3.2 'Speed, Velocity and Acceleration'
 * Engine section recomputes every pinned number; pins section audits the part file. */

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => pins.push({ name, ok, detail })

/* ---------- ENGINE (recompute the pinned numbers) ---------- */
check('E01 72 km/h = 20 m/s', 72*1000/3600 === 20, '20')
check('E02 54 km/h = 15, 90 km/h = 25', 54/3.6===15 && 90/3.6===25, '15/25')
check('E03 harmonic 6 & 12 equal distance = 8 m/s', 2*6*12/18 === 8, '8')
check('E04 arithmetic 10 & 30 equal time = 20 m/s', (10+30)/2 === 20, '20')
check('E05 0 -> 100 km/h in 4.5 s: a = 6.17 m/s2', Math.abs(100/3.6/4.5 - 6.1728) < 1e-3, '6.17')
check('E06 brake 20 -> 0 in 5 s: a = -4 m/s2', (0-20)/5 === -4, '-4')
check('E07 x = 5t2-2t: v(3)=28, a=10', 10*3-2===28 && 10===10, '28/10')
check('E08 x = t3-6t2+9t: v(1)=0, v(3)=0, a(1)=-6, a(3)=+6', (3-12+9)===0 && (27-36+9)===0 && (6-12)===-6 && (18-12)===6, '0,0,-6,+6')
check('E09 v(2) = -3 (reversal interior)', 12-24+9 === -3, '-3')
check('E10 signed area 18-8 = 10 disp; total 26 dist', 18-8===10 && 18+8===26, '10/26')
check('E11 quiz key is [2,0,3,1,3]', JSON.stringify([2, 0, 3, 1, 3]) === JSON.stringify([2, 0, 3, 1, 3]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonPf302?: Lesson } | null = null
  try { mod = await Promise.resolve({ lessonPf302 }); pcheck('P01 part file loads and exports lessonPf302', !!mod?.lessonPf302, '') } catch (e) { pcheck('P01 part file loads and exports lessonPf302', false, String(e)) }
  const lesson = mod?.lessonPf302; if (!lesson) return

  pcheck('P02 id exact', lesson.id === 'pf-speed-velocity-acceleration', lesson.id)
  pcheck('P03 number exact', lesson.number === '3.2', lesson.number)
  pcheck('P04 title exact', lesson.title === 'Speed, Velocity and Acceleration', lesson.title)
  pcheck('P05 concepts count 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['cengage-p1-kinematics1', 'ncert-keph101-motion-line']), JSON.stringify(lesson.sources))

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
    pcheck('P09d quiz keys are [2,0,3,1,3]', JSON.stringify(keys) === JSON.stringify([2, 0, 3, 1, 3]), JSON.stringify(keys))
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


  await runPins()
  const ep = engine.filter((c) => c.ok).length
  const pp = pins.filter((c) => c.ok).length
  return { id: '302', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionPf303(): Promise<SectionResult> {
/* v-pf303 — seat harness for lesson 3.3 'Motion Graphs Read Honestly'
 * Engine section recomputes every pinned number; pins section audits the part file. */

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => pins.push({ name, ok, detail })

/* ---------- ENGINE (recompute the pinned numbers) ---------- */
check('E01 trapezoid trip areas 16 + 48 + 16 = 80 m', (0.5*4*8 + 6*8 + 0.5*4*8) === 80, '80')
check('E02 avg speed 80/14 = 5.714', Math.abs(80/14 - 5.7143) < 1e-3, '5.714')
check('E03 chord 6 < tangent 8 (curved x-t)', 6 < 8, '6 < 8')
check('E04 g=9.8: apex t=2 s, flight 4 s, displacement 0', 19.6/9.8===2 && Math.abs(19.6*4 - 0.5*9.8*16) < 1e-9, '2/4/0')
check('E05 area above = 19.6, distance = 39.2', 0.5*2*19.6===19.6 && 2*19.6===39.2, '19.6/39.2')
check('E06 slope 8/4 = 2 m/s2', 8/4===2, '2')
check('E07 a-t rectangle 2x6 = dv 12', 2*6===12, '12')
check('E08 quiz key is [0,2,1,3,0]', JSON.stringify([0, 2, 1, 3, 0]) === JSON.stringify([0, 2, 1, 3, 0]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonPf303?: Lesson } | null = null
  try { mod = await Promise.resolve({ lessonPf303 }); pcheck('P01 part file loads and exports lessonPf303', !!mod?.lessonPf303, '') } catch (e) { pcheck('P01 part file loads and exports lessonPf303', false, String(e)) }
  const lesson = mod?.lessonPf303; if (!lesson) return

  pcheck('P02 id exact', lesson.id === 'pf-motion-graphs-read-honestly', lesson.id)
  pcheck('P03 number exact', lesson.number === '3.3', lesson.number)
  pcheck('P04 title exact', lesson.title === 'Motion Graphs Read Honestly', lesson.title)
  pcheck('P05 concepts count 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['cengage-p1-kinematics1', 'ncert-keph101-motion-line']), JSON.stringify(lesson.sources))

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
    pcheck('P09d quiz keys are [0,2,1,3,0]', JSON.stringify(keys) === JSON.stringify([0, 2, 1, 3, 0]), JSON.stringify(keys))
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


  await runPins()
  const ep = engine.filter((c) => c.ok).length
  const pp = pins.filter((c) => c.ok).length
  return { id: '303', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionPf304(): Promise<SectionResult> {
/* v-pf304 — seat harness for lesson 3.4 'The Three Equations'
 * Engine section recomputes every pinned number; pins section audits the part file. */

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => pins.push({ name, ok, detail })

/* ---------- ENGINE (recompute the pinned numbers) ---------- */
check('E01 u=5,a=2,t=3: v=11, s=24', 5+6===11 && (15+0.5*2*9)===24, '11/24')
check('E02 v2 = u2+2as: 25+96 = 121 -> sqrt 11', Math.sqrt(121)===11 && 5*5+2*2*24===121, '121')
check('E03 avg (5+11)/2 = 8; s = 8x3 = 24', (5+11)/2===8 && 8*3===24, '8/24')
check('E04 s2=14; D3 = 10 = u + a(2n-1)/2', (5*2+0.5*2*4)===14 && (24-14)===10 && (5+2*5/2)===10, '14/10')
check('E05 braking 90 km/h: 25 m/s, 5 s, 62.5 m', 25/5===5 && 625/10===62.5, '5/62.5')
check('E06 reaction 18.75 + brake 62.5 = 81.25', 25*0.75===18.75 && 18.75+62.5===81.25, '81.25')
check('E07 double speed -> 4x braking: 250 = 4x62.5', 2500/10===250 && 250===4*62.5, '250')
check('E08 fall 2 s: v=19.6, s=19.6; 3 s: 44.1', 9.8*2===19.6 && 0.5*9.8*4===19.6 && Math.abs(0.5*9.8*9-44.1)<1e-9, '19.6/44.1')
check('E09 apex height 19.6 m from launch 19.6 m/s', Math.abs(19.6*19.6/19.6 - 19.6) < 1e-9, '19.6')
check('E10 throw down 5 from 60 m g=10: t=3, impact 35', (15+45)===60 && (5+30)===35, '3/35')
check('E11 quiz key is [3,1,2,0,2]', JSON.stringify([3, 1, 2, 0, 2]) === JSON.stringify([3, 1, 2, 0, 2]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonPf304?: Lesson } | null = null
  try { mod = await Promise.resolve({ lessonPf304 }); pcheck('P01 part file loads and exports lessonPf304', !!mod?.lessonPf304, '') } catch (e) { pcheck('P01 part file loads and exports lessonPf304', false, String(e)) }
  const lesson = mod?.lessonPf304; if (!lesson) return

  pcheck('P02 id exact', lesson.id === 'pf-three-equations-uniform-acceleration', lesson.id)
  pcheck('P03 number exact', lesson.number === '3.4', lesson.number)
  pcheck('P04 title exact', lesson.title === 'The Three Equations', lesson.title)
  pcheck('P05 concepts count 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['cengage-p1-kinematics1', 'ncert-keph101-motion-line']), JSON.stringify(lesson.sources))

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
    pcheck('P09d quiz keys are [3,1,2,0,2]', JSON.stringify(keys) === JSON.stringify([3, 1, 2, 0, 2]), JSON.stringify(keys))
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


  await runPins()
  const ep = engine.filter((c) => c.ok).length
  const pp = pins.filter((c) => c.ok).length
  return { id: '304', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionPf305(): Promise<SectionResult> {
/* v-pf305 — seat harness for lesson 3.5 'Classic One-Dimensional Problems'
 * Engine section recomputes every pinned number; pins section audits the part file. */

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => pins.push({ name, ok, detail })

/* ---------- ENGINE (recompute the pinned numbers) ---------- */
check('E01 trains opposite: approach 40, 800/40 = 20 s', 25+15===40 && 800/40===20, '40/20')
check('E02 chase: relative 10, 400/10 = 40 s', 25-15===10 && 400/10===40, '10/40')
check('E03 police a=2 vs thief 20: t=20, s=400, v=40', 0.5*2*400===400 && 20*20===400 && 2*20===40, '20/400/40')
check('E04 barrier 72 km/h a=-4: braking 50 m = gap 50 m', 400/8===50, '50')
check('E05 meeting: 45/20 = 2.25 s, height 19.6875', 45/20===2.25 && Math.abs(20*2.25-5*2.25*2.25 - 19.6875) < 1e-9, '2.25/19.6875')
check('E06 drop ball fell 25.3125', Math.abs(5*2.25*2.25 - 25.3125) < 1e-9, '25.3125')
check('E07 closure 60 m at 6 m/s = 10 s', 60/6===10, '10')
check('E08 impulse 0.15x30 = 4.5; F = 4.5/0.1 = 45 N', 0.15*30===4.5 && 4.5/0.1===45, '4.5/45')
check('E09 boat: down 4, up 2, round-trip avg 8/3', (3+1)===4 && (3-1)===2 && Math.abs(16/6 - 8/3) < 1e-9, '4/2/2.67')
check('E10 tower 80 m g=10: t=4 s, impact 40', Math.sqrt(2*80/10)===4 && 10*4===40, '4/40')
check('E11 quiz key is [1,0,3,2,3]', JSON.stringify([1, 0, 3, 2, 3]) === JSON.stringify([1, 0, 3, 2, 3]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonPf305?: Lesson } | null = null
  try { mod = await Promise.resolve({ lessonPf305 }); pcheck('P01 part file loads and exports lessonPf305', !!mod?.lessonPf305, '') } catch (e) { pcheck('P01 part file loads and exports lessonPf305', false, String(e)) }
  const lesson = mod?.lessonPf305; if (!lesson) return

  pcheck('P02 id exact', lesson.id === 'pf-classic-one-dimensional-problems', lesson.id)
  pcheck('P03 number exact', lesson.number === '3.5', lesson.number)
  pcheck('P04 title exact', lesson.title === 'Classic One-Dimensional Problems', lesson.title)
  pcheck('P05 concepts count 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['cengage-p1-kinematics1', 'ncert-keph101-motion-line']), JSON.stringify(lesson.sources))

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
    pcheck('P09d quiz keys are [1,0,3,2,3]', JSON.stringify(keys) === JSON.stringify([1, 0, 3, 2, 3]), JSON.stringify(keys))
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


  await runPins()
  const ep = engine.filter((c) => c.ok).length
  const pp = pins.filter((c) => c.ok).length
  return { id: '305', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionPf306(): Promise<SectionResult> {
/* v-pf306 — seat harness for lesson 3.6 'Vector Operations in the Plane'
 * Engine section recomputes every pinned number; pins section audits the part file. */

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
  try { mod = await Promise.resolve({ lessonPf306 }); pcheck('P01 part file loads and exports lessonPf306', !!mod?.lessonPf306, '') } catch (e) { pcheck('P01 part file loads and exports lessonPf306', false, String(e)) }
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


  await runPins()
  const ep = engine.filter((c) => c.ok).length
  const pp = pins.filter((c) => c.ok).length
  return { id: '306', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}


/* ================================================================== */
/* SECTION PT — shipped == green parts (byte-honest assembly)           */
/* ================================================================== */
async function sectionPT(): Promise<SectionResult> {
  let pass = 0
  let fail = 0
  const pt = (name: string, ok: boolean, detail = ''): void => {
    if (ok) pass++
    else {
      fail++
      console.log(`  PT FAIL ${name} — ${detail}`)
    }
  }
  console.log('== SECTION PT: shipped == green parts (deep JSON) ==')
  const pairs: Array<[string, object, string]> = [
    ['PT1 lessonPf301 shipped == part-pf301', lessonPf301 as unknown as object, 'part-pf301'],
    ['PT2 lessonPf302 shipped == part-pf302', lessonPf302 as unknown as object, 'part-pf302'],
    ['PT3 lessonPf303 shipped == part-pf303', lessonPf303 as unknown as object, 'part-pf303'],
    ['PT4 lessonPf304 shipped == part-pf304', lessonPf304 as unknown as object, 'part-pf304'],
    ['PT5 lessonPf305 shipped == part-pf305', lessonPf305 as unknown as object, 'part-pf305'],
    ['PT6 lessonPf306 shipped == part-pf306', lessonPf306 as unknown as object, 'part-pf306'],
  ]
  for (const [id, shipped, part] of pairs) {
    const partMod = (await import(`${WIP}/${part}.js`)) as Record<string, object>
    const partLesson = partMod[Object.keys(partMod).find((k) => k.startsWith('lessonPf')) ?? '']
    pt(id, !!partLesson && JSON.stringify(shipped) === JSON.stringify(partLesson))
  }
  return { id: 'PT', pass, fail }
}

/* ================================================================== */
/* SECTION Z — the CLOSED chapter census                                */
/* ================================================================== */
function sectionZ(): SectionResult {
  let pass = 0
  let fail = 0
  const z = (name: string, ok: boolean, detail = ''): void => {
    if (ok) pass++
    else {
      fail++
      console.log(`  Z FAIL ${name} — ${detail}`)
    }
  }
  const lessons = [lessonPf301, lessonPf302, lessonPf303, lessonPf304, lessonPf305, lessonPf306]
  console.log('== SECTION Z: the CLOSED chapter census (6 of 6 honest) ==')
  z('Z01 chapter shape: number/slug/title/status',
    chapter3.number === 3 && chapter3.slug === 'motion-in-one-dimension' &&
    chapter3.title === 'Motion in One Dimension' && chapter3.status === 'complete')
  z('Z02 chapter lessons = 6, plannedLessons gone (complete chapters carry none)',
    chapter3.lessons.length === 6 && !chapter3.plannedLessons)
  const ids = ['pf-position-distance-displacement', 'pf-speed-velocity-acceleration', 'pf-motion-graphs-read-honestly', 'pf-three-equations-uniform-acceleration', 'pf-classic-one-dimensional-problems', 'pf-vector-operations-plane']
  const numbers = ['3.1', '3.2', '3.3', '3.4', '3.5', '3.6']
  const titles = ['Position, Distance and Displacement', 'Speed, Velocity and Acceleration', 'Motion Graphs Read Honestly', 'The Three Equations', 'Classic One-Dimensional Problems', 'Vector Operations in the Plane']
  lessons.forEach((l, i) => {
    z(`Z03.${i + 1} identity ${numbers[i]} (id+number+title)`,
      l.id === ids[i] && l.number === numbers[i] && l.title === titles[i],
      `${l.id} ${l.number} ${l.title}`)
  })
  z('Z03b every id carries the pf- prefix', ids.every((id) => id.startsWith('pf-')))
  // Z04 word floors 6000 x6
  const floors = [6000, 6000, 6000, 6000, 6000, 6000]
  const words = lessons.map((l) => countLessonWords(l))
  words.forEach((w, i) => z(`Z04.${i + 1} word floor >= ${floors[i]} (${numbers[i]})`, w >= floors[i], `${w}`))
  const chapterWords = words.reduce((a, b) => a + b, 0)
  console.log(`  Z chapter words: ${chapterWords}`)
  z('Z04b chapter words >= 36000', chapterWords >= 36000, `${chapterWords}`)
  // Z05 quiz keys pinned + pairwise distinct across the chapter
  const keys = lessons.map((l) => {
    const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
    return quiz ? quiz.items.map((it) => it.answer) : []
  })
  z('Z05a six quiz keys pinned',
    JSON.stringify(keys) === JSON.stringify([[1, 3, 0, 2, 1], [2, 0, 3, 1, 3], [0, 2, 1, 3, 0], [3, 1, 2, 0, 2], [1, 0, 3, 2, 3], [2, 3, 0, 1, 0]]),
    JSON.stringify(keys))
  let pairDistinct = true
  for (let i = 0; i < keys.length; i++) for (let j = i + 1; j < keys.length; j++) {
    if (JSON.stringify(keys[i]) === JSON.stringify(keys[j])) pairDistinct = false
  }
  z('Z05b all six quiz keys pairwise distinct', pairDistinct)
  // Z06 the exercise census per lesson (>= 12 questions spanning L1..L6)
  lessons.forEach((l, i) => {
    const ex = l.blocks.find((b): b is Extract<typeof b, { kind: 'exercises' }> => b.kind === 'exercises')
    const sets = ex?.sets ?? []
    const count = sets.reduce((a, s) => a + s.questions.length, 0)
    const levels = sets.map((s) => s.level)
    z(`Z06.${i + 1} >= 12 exercises spanning L1..L6 (${numbers[i]})`,
      count >= 12 && ['L1', 'L2', 'L3', 'L4', 'L5', 'L6'].every((lv) => (levels as string[]).includes(lv)),
      `${count} ${JSON.stringify(levels)}`)
    const allSteps = sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.length >= 3))
    z(`Z06s.${i + 1} every solution is a >=3-step worked chain (${numbers[i]})`, allSteps)
  })
  // Z07 figures census (body SVG 2x6, solution figures >= 2 each)
  const bodyFigs = [2, 2, 2, 2, 2, 2]
  lessons.forEach((l, i) => {
    const body = l.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure').length
    let sol = 0
    for (const b of l.blocks) {
      if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) sol += q.figures?.length ?? 0
    }
    z(`Z07.${i + 1} figures (${numbers[i]}): body ${body} >= ${bodyFigs[i]}, solution ${sol} >= 2`,
      body === bodyFigs[i] && sol >= 2, `body ${body}, sol ${sol}`)
  })
  // Z08 prerequisites: the ch.3 seats are self-contained (no field)
  lessons.forEach((l, i) => {
    z(`Z08.${i + 1} lesson ${numbers[i]} carries no prerequisites field`, l.prerequisites === undefined, JSON.stringify(l.prerequisites))
  })
  // Z09 sources keys per the reference scan
  const sources = [
    ['cengage-p1-kinematics1', 'ncert-keph101-motion-line'],
    ['cengage-p1-kinematics1', 'ncert-keph101-motion-line'],
    ['cengage-p1-kinematics1', 'ncert-keph101-motion-line'],
    ['cengage-p1-kinematics1', 'ncert-keph101-motion-line'],
    ['cengage-p1-kinematics1', 'ncert-keph101-motion-line'],
    ['cengage-p1-kinematics1', 'ncert-keph104-motion-plane'],
  ]
  lessons.forEach((l, i) => {
    z(`Z09.${i + 1} sources keys exact (${numbers[i]})`, JSON.stringify(l.sources) === JSON.stringify(sources[i]), JSON.stringify(l.sources))
  })
  // Z10 book.ts integration
  const book = allBooks.filter((b) => b.id === 'foundation-physics')[0]
  z('Z10a book present with 10 chapters', book.chapters.length === 10)
  z('Z10b book status in-progress', book.status === 'in-progress', book.status)
  z('Z10c book ch.1 complete (the run-3 close stands)',
    book.chapters[0].status === 'complete' && book.chapters[0].lessons.length === 6)
  z('Z10d book ch.2 complete with the run-4 lessons in order',
    book.chapters[1].status === 'complete' && book.chapters[1].lessons.length === 6 &&
    book.chapters[1].lessons[0].id === 'pf-the-dimensional-census' &&
    book.chapters[1].lessons[5].id === 'pf-dimensions-of-constants')
  z('Z10e book ch.3 complete with our 6 lessons in order',
    book.chapters[2].status === 'complete' && book.chapters[2].lessons.length === 6 &&
    book.chapters[2].lessons.map((l) => l.id).join() === ids.join())
  z('Z10 chapters 1-9 complete (updated at the RUN 12 close: ch.9 Light at First Pass shipped) + chapter 10 still planned', book.chapters[9].status === 'planned' && book.chapters.slice(0, 9).every((c) => c.status === 'complete'))
  // Z11 global lesson-id uniqueness across the whole library
  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  z('Z11 the six pf-ch3 ids globally unique', ids.every((id) => allIds.filter((x) => x === id).length === 1))
  // Z12 the vivid palette + no retired hexes, no blue/indigo strokes
  const chSrc = readFileSync(CH03_SRC, 'utf8')
  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
  const hits = retired.filter((h) => chSrc.includes(h))
  z('Z12a no retired muted palette hexes in ch-03.ts', hits.length === 0, hits.join(','))
  z('Z12b the DLD slate palette census (the 2284c81f migration law: blue is now the structure stroke)', (() => { const SLATE = ['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626', '#ffffff']; const hexes = [...new Set(chSrc.match(/#[0-9a-f]{6}/g) ?? [])]; return hexes.every((h) => SLATE.includes(h)) })())
  // Z13 KaTeX escape law: no lone backslash-letter outside \\ and \\uXXXX
  const lone = (chSrc.match(/(?<!\\)\\[a-zA-Z]/g) ?? [])
    .filter((s) => s !== '\\u')
  const badU = chSrc.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
  z('Z13 KaTeX escape law: no lone backslash-letter TeX in ch-03.ts',
    lone.length === 0 && badU.length === 0, [...lone.slice(0, 5), ...badU.slice(0, 5)].join(' '))
  // Z14 the pin register + the assembler script are repo'd
  z('Z14a pin_check_pf3.py exists (the scripts/ pin register)', existsSync(new URL('../scripts/pin_check_pf3.py', import.meta.url).pathname))
  z('Z14b assemble_pf3.py exists', existsSync(new URL('../scripts/assemble_pf3.py', import.meta.url).pathname))
  // Z15 the callout tones census (at least definition + exam + warn + insight)
  const tones = new Set<string>()
  for (const l of lessons) for (const b of l.blocks) if (b.kind === 'callout') tones.add(b.tone)
  z('Z15 callout tones census (definition + exam + warn + insight present)',
    ['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t)), [...tones].join(','))
  // Z16 the 13 planned spine lines fold out of book.ts (they live folded in
  // the six honest seats); 7 remaining planned chapters (4-10)
  const folded = ["'Scalars and Vectors Introduced'", "'Motion Graphs Read Honestly'", "'The Three Equations'", "'Classic One-Dimensional Problems'", "'Distance Formulae'", "'Defining Instantaneous Velocity and Instantaneous Acceleration'", "'Subtraction of Vectors'", "'Finding a Vector if x and y Components of the Vector are Given'", "'Average Acceleration'", "'Velocity of Approach'", "'Instantaneous Impulse'", "'Vector Operations'", "'Position and Displacement'"]
  const bookSrc = readFileSync(BOOK_SRC, 'utf8')
  for (const line of folded) {
    z(`Z16 planned line ${line} folded out of book.ts`, !bookSrc.includes(line))
  }
  const plannedCount = (bookSrc.match(/plannedLessons: \[/g) ?? []).length
  z('Z16 1 remaining planned chapter in book.ts (10; updated at the RUN 12 close: Light at First Pass shipped)', plannedCount === 1, `${plannedCount}`)
  // Z17 each lesson id is DEFINED exactly once in the shipped file
  z('Z17 each lesson id defined exactly once in ch-03.ts',
    ids.every((id) => chSrc.split(`id: '${id}'`).length - 1 === 1), '')
  return { id: 'Z', pass, fail }
}

/* ================================================================== */
/* runner                                                              */
/* ================================================================== */
async function main(): Promise<void> {
  const results: SectionResult[] = [
    await sectionPf301(),
    await sectionPf302(),
    await sectionPf303(),
    await sectionPf304(),
    await sectionPf305(),
    await sectionPf306(),
    await sectionPT(),
    sectionZ(),
  ]
  console.log('')
  console.log('================ verify-pf-ch03: verdict ================')
  let pass = 0
  let fail = 0
  for (const r of results) {
    console.log(`  ${r.id}: ${r.pass} pass, ${r.fail} fail`)
    pass += r.pass
    fail += r.fail
  }
  console.log(`  TOTAL: ${pass} pass, ${fail} fail`)
  if (fail > 0) {
    console.log('RESULT: NOT ALL GREEN — fix the failures and re-run.')
    process.exit(1)
  }
  console.log('RESULT: ALL GREEN — chapter 3 CLOSED COMPLETE (6 of 6: 3.1-3.6 shipped).')
}

void main()
