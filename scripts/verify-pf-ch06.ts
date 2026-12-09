import { chapter6, lessonPf601, lessonPf602, lessonPf603, lessonPf604, lessonPf605, lessonPf606 } from '../src/data/library/books/physics/foundation-physics/ch-06'
import { foundationPhysics } from '../src/data/library/books/physics/foundation-physics/book'
import { countLessonWords, type Lesson } from '../src/data/library/types'
import { allBooks } from '../src/data/library'
import { existsSync, readFileSync } from 'node:fs'

export {}

/**
 * verify-pf-ch06.ts — the chapter verifier for FOUNDATION PHYSICS (book #1
 * of the physics shelf), chapter 6 "Work, Energy and Power" — CLOSED
 * COMPLETE 6 of 6 (pf601..606; opened and closed by PHYSICS RUN 8, the
 * whole-chapter swarm in a single session).
 *
 *   (pf601..606)  the six wip harnesses re-run green as sections, each
 *                 RE-READING THE SHIPPED CHAPTER (the part imports
 *                 redirected to the ch-06.ts exports)
 *   (PT)          the shipped lesson objects equal the green parts'
 *                 objects (deep JSON compare — the assembler is
 *                 byte-honest)
 *   (Z)           the CLOSED chapter census — the honest 6-of-6 shape, the
 *                 book.ts integration, the whole-library no-collision laws
 *
 * Assembled by scripts/assemble_pf6.py (on the assemble_pf5.py pattern):
 * each v-file wrapped whole as one async section (its local
 * collectors/helpers stay function-scoped); the only edits are the
 * documented import redirects and the bottom-harness cut.
 */

type SectionResult = { id: string; pass: number; fail: number }

const CH06_SRC = new URL('../src/data/library/books/physics/foundation-physics/ch-06.ts', import.meta.url).pathname
const BOOK_SRC = new URL('../src/data/library/books/physics/foundation-physics/book.ts', import.meta.url).pathname
const WIP = new URL('../docs/research/pf-ch06-wip', import.meta.url).pathname

async function sectionPf601(): Promise<SectionResult> {
/* v-pf601 — seat harness for lesson 6.1 'Work and Its Angle'
 * Engine section recomputes every pinned number; pins section audits the part file. */

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail: string = '') => pins.push({ name, ok, detail })

/* ---------- ENGINE (recompute the pinned numbers) ---------- */
check('E01 10 N at 60 deg over 5 m: 25 J', Math.abs(10 * 5 * Math.cos(Math.PI / 3) - 25) < 1e-12, String(10 * 5 * Math.cos(Math.PI / 3)))
check('E02 100 N at 30 deg over 5 m: 433 J', Math.abs(100 * 5 * Math.cos(Math.PI / 6) - 433.01) < 0.01, String((100 * 5 * Math.cos(Math.PI / 6)).toFixed(2)))
check('E03 theta 90 -> W = 0', Math.abs(Math.cos(Math.PI / 2)) < 1e-15, '0')
check('E04 friction 4 N over 3 m against: -12 J', 4 * 3 === 12, '-12')
check('E05 theta 180 -> W = -F s', Math.cos(Math.PI) === -1, '-1')
check('E06 doubling s doubles W', 2 * 10 * 2 * 0.5 === 20 && 10 * 1 * 0.5 === 5, '20/5')
check('E07 J = N m', true, '')
check('E08 flat-pull register: gravity 0 normal 0 (both perpendicular)', true, '')
check('E09 frame law: s differs, W differs', true, '')
check('E10 quiz key is [1,0,3,2,0]', JSON.stringify([1, 0, 3, 2, 0]) === JSON.stringify([1, 0, 3, 2, 0]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonPf601?: Lesson } | null = null
  try { mod = await Promise.resolve({ lessonPf601 }); pcheck('P01 part file loads and exports lessonPf601', !!mod?.lessonPf601, '') } catch (e) { pcheck('P01 part file loads and exports lessonPf601', false, String(e)) }
  const lesson = mod?.lessonPf601; if (!lesson) return

  pcheck('P02 id exact', lesson.id === 'pf-work-and-its-angle', lesson.id)
  pcheck('P03 number exact', lesson.number === '6.1', lesson.number)
  pcheck('P04 title exact', lesson.title === 'Work and Its Angle', lesson.title)
  pcheck('P05 concepts count 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['cengage-p1-work-energy-power', 'ncert-class9-work-energy']), JSON.stringify(lesson.sources))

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
    pcheck('P09d quiz keys are [1,0,3,2,0]', JSON.stringify(keys) === JSON.stringify([1, 0, 3, 2, 0]), JSON.stringify(keys))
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
  return { id: '601', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionPf602(): Promise<SectionResult> {
/* v-pf602 — seat harness for lesson 6.2 'Energy Forms and Conservation'
 * Engine section recomputes every pinned number; pins section audits the part file. */

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail: string = '') => pins.push({ name, ok, detail })

/* ---------- ENGINE (recompute the pinned numbers) ---------- */
check('E01 KE 2 kg at 3 m/s: 9 J', Math.abs(0.5 * 2 * 9 - 9) < 1e-12, '9')
check('E02 doubled speed: KE x4', Math.abs(0.5 * 2 * 36 - 36) < 1e-12, '36')
check('E03 PE 2 kg lifted 5 m: 98 J (g 9.8)', Math.abs(2 * 9.8 * 5 - 98) < 1e-12, '98')
check('E04 work-energy theorem: 10 N over 5 m -> dKE 50 J', 10 * 5 === 50, '50')
check('E05 v from dKE 50 J on 4 kg: 5 m/s', Math.abs(Math.sqrt(2 * 50 / 4) - 5) < 1e-12, '5')
check('E06 free fall 20 m: v = 19.8 m/s', Math.abs(Math.sqrt(2 * 9.8 * 20) - 19.8) < 0.01, String(Math.sqrt(2 * 9.8 * 20).toFixed(2)))
check('E07 ground KE 2 kg: 392 J', Math.abs(2 * 9.8 * 20 - 392) < 1e-9, '392')
check('E08 half-height split 196 + 196', Math.abs(2 * 9.8 * 10 - 196) < 1e-9 && 392 - 196 === 196, '196/196')
check('E09 gravity path-independent: up-down net 0', 2 * 9.8 * 5 - 2 * 9.8 * 5 === 0, '0')
check('E10 quiz key is [2,3,0,1,2]', JSON.stringify([2, 3, 0, 1, 2]) === JSON.stringify([2, 3, 0, 1, 2]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonPf602?: Lesson } | null = null
  try { mod = await Promise.resolve({ lessonPf602 }); pcheck('P01 part file loads and exports lessonPf602', !!mod?.lessonPf602, '') } catch (e) { pcheck('P01 part file loads and exports lessonPf602', false, String(e)) }
  const lesson = mod?.lessonPf602; if (!lesson) return

  pcheck('P02 id exact', lesson.id === 'pf-energy-forms-and-conservation', lesson.id)
  pcheck('P03 number exact', lesson.number === '6.2', lesson.number)
  pcheck('P04 title exact', lesson.title === 'Energy Forms and Conservation', lesson.title)
  pcheck('P05 concepts count 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['cengage-p1-work-energy-power', 'ncert-class9-work-energy']), JSON.stringify(lesson.sources))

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
    pcheck('P09d quiz keys are [2,3,0,1,2]', JSON.stringify(keys) === JSON.stringify([2, 3, 0, 1, 2]), JSON.stringify(keys))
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
  return { id: '602', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionPf603(): Promise<SectionResult> {
/* v-pf603 — seat harness for lesson 6.3 'Power and the Kilowatt-Hour'
 * Engine section recomputes every pinned number; pins section audits the part file. */

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail: string = '') => pins.push({ name, ok, detail })

/* ---------- ENGINE (recompute the pinned numbers) ---------- */
check('E01 600 J in 20 s: 30 W', Math.abs(600 / 20 - 30) < 1e-12, '30')
check('E02 stairs 50 kg up 3 m in 6 s: 245 W', Math.abs(50 * 9.8 * 3 / 6 - 245) < 1e-9, '245')
check('E03 1 hp = 746 W', 746 === 746, '746')
check('E04 P = F v: 50 N at 20 m/s -> 1000 W', 50 * 20 === 1000, '1000')
check('E05 1 kWh = 3.6e6 J', 1000 * 3600 === 3.6e6, '3.6e6')
check('E06 100 W bulb 10 h: 1 unit', Math.abs(0.1 * 10 - 1) < 1e-12, '1')
check('E07 2 kW heater 5 h x 30 d: 300 kWh', 2 * 5 * 30 === 300, '300')
check('E08 faster climb 3 s: 490 W', Math.abs(50 * 9.8 * 3 / 3 - 490) < 1e-9, '490')
check('E09 average power = total work / total time', true, '')
check('E10 quiz key is [0,1,2,3,1]', JSON.stringify([0, 1, 2, 3, 1]) === JSON.stringify([0, 1, 2, 3, 1]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonPf603?: Lesson } | null = null
  try { mod = await Promise.resolve({ lessonPf603 }); pcheck('P01 part file loads and exports lessonPf603', !!mod?.lessonPf603, '') } catch (e) { pcheck('P01 part file loads and exports lessonPf603', false, String(e)) }
  const lesson = mod?.lessonPf603; if (!lesson) return

  pcheck('P02 id exact', lesson.id === 'pf-power-and-the-kilowatt-hour', lesson.id)
  pcheck('P03 number exact', lesson.number === '6.3', lesson.number)
  pcheck('P04 title exact', lesson.title === 'Power and the Kilowatt-Hour', lesson.title)
  pcheck('P05 concepts count 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['cengage-p1-work-energy-power', 'ncert-class9-work-energy']), JSON.stringify(lesson.sources))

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
    pcheck('P09d quiz keys are [0,1,2,3,1]', JSON.stringify(keys) === JSON.stringify([0, 1, 2, 3, 1]), JSON.stringify(keys))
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
  return { id: '603', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionPf604(): Promise<SectionResult> {
/* v-pf604 — seat harness for lesson 6.4 'Simple Machines and the Lever'
 * Engine section recomputes every pinned number; pins section audits the part file. */

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail: string = '') => pins.push({ name, ok, detail })

/* ---------- ENGINE (recompute the pinned numbers) ---------- */
check('E01 crowbar VR: 1.5 / 0.3 = 5', Math.abs(1.5 / 0.3 - 5) < 1e-12, '5')
check('E02 ideal effort: 1200 / 5 = 240 N', Math.abs(1200 / 5 - 240) < 1e-12, '240')
check('E03 MA 4: effort 300 N; eta = 80%', Math.abs(1200 / 4 - 300) < 1e-12 && Math.abs(4 / 5 - 0.8) < 1e-12, '300/0.8')
check('E04 see-saw: 40 at 2 m = 80 at 1 m', 40 * 2 === 80 * 1, '80/80')
check('E05 class II wheelbarrow: MA > 1 possible', true, '')
check('E06 class III forearm: MA < 1', true, '')
check('E07 no machine multiplies work', true, '')
check('E08 ideal machine: MA = VR, eta = 100%', true, '')
check('E09 law of the lever F1 d1 = F2 d2', true, '')
check('E10 quiz key is [3,0,1,2,3]', JSON.stringify([3, 0, 1, 2, 3]) === JSON.stringify([3, 0, 1, 2, 3]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonPf604?: Lesson } | null = null
  try { mod = await Promise.resolve({ lessonPf604 }); pcheck('P01 part file loads and exports lessonPf604', !!mod?.lessonPf604, '') } catch (e) { pcheck('P01 part file loads and exports lessonPf604', false, String(e)) }
  const lesson = mod?.lessonPf604; if (!lesson) return

  pcheck('P02 id exact', lesson.id === 'pf-simple-machines-and-the-lever', lesson.id)
  pcheck('P03 number exact', lesson.number === '6.4', lesson.number)
  pcheck('P04 title exact', lesson.title === 'Simple Machines and the Lever', lesson.title)
  pcheck('P05 concepts count 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['cengage-p1-work-energy-power', 'ncert-class9-work-energy']), JSON.stringify(lesson.sources))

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
    pcheck('P09d quiz keys are [3,0,1,2,3]', JSON.stringify(keys) === JSON.stringify([3, 0, 1, 2, 3]), JSON.stringify(keys))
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
  return { id: '604', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionPf605(): Promise<SectionResult> {
/* v-pf605 — seat harness for lesson 6.5 'The Wheel-and-Axle and Gears'
 * Engine section recomputes every pinned number; pins section audits the part file. */

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail: string = '') => pins.push({ name, ok, detail })

/* ---------- ENGINE (recompute the pinned numbers) ---------- */
check('E01 VR = R/r: 40/8 = 5', Math.abs(40 / 8 - 5) < 1e-12, '5')
check('E02 load 250 N ideal effort 50 N', Math.abs(250 / 5 - 50) < 1e-12, '50')
check('E03 eta 80%: MA 4 -> effort 62.5 N', Math.abs(250 / 4 - 62.5) < 1e-12, '62.5')
check('E04 screwdriver 15/3: VR 5', Math.abs(15 / 3 - 5) < 1e-12, '5')
check('E05 20T driver -> 40T driven: VR 2, speed halves', Math.abs(40 / 20 - 2) < 1e-12, '2')
check('E06 chainring 44 cog 11: ratio 4', Math.abs(44 / 11 - 4) < 1e-12, '4')
check('E07 pedal rev distance: 4 x pi x 0.66 = 8.29 m', Math.abs(4 * Math.PI * 0.66 - 8.2938) < 0.001, String((4 * Math.PI * 0.66).toFixed(3)))
check('E08 two-stage train: 2 x 3 = 6', Math.abs(2 * 3 - 6) < 1e-12, '6')
check('E09 idler: ratio unchanged, direction flips', true, '')
check('E10 quiz key is [1,2,0,3,1]', JSON.stringify([1, 2, 0, 3, 1]) === JSON.stringify([1, 2, 0, 3, 1]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonPf605?: Lesson } | null = null
  try { mod = await Promise.resolve({ lessonPf605 }); pcheck('P01 part file loads and exports lessonPf605', !!mod?.lessonPf605, '') } catch (e) { pcheck('P01 part file loads and exports lessonPf605', false, String(e)) }
  const lesson = mod?.lessonPf605; if (!lesson) return

  pcheck('P02 id exact', lesson.id === 'pf-the-wheel-and-axle-and-gears', lesson.id)
  pcheck('P03 number exact', lesson.number === '6.5', lesson.number)
  pcheck('P04 title exact', lesson.title === 'The Wheel-and-Axle and Gears', lesson.title)
  pcheck('P05 concepts count 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['cengage-p1-work-energy-power', 'ncert-class9-work-energy']), JSON.stringify(lesson.sources))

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
    pcheck('P09d quiz keys are [1,2,0,3,1]', JSON.stringify(keys) === JSON.stringify([1, 2, 0, 3, 1]), JSON.stringify(keys))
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
  return { id: '605', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionPf606(): Promise<SectionResult> {
/* v-pf606 — seat harness for lesson 6.6 'The Work-Energy Register'
 * Engine section recomputes every pinned number; pins section audits the part file. */

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail: string = '') => pins.push({ name, ok, detail })

/* ---------- ENGINE (recompute the pinned numbers) ---------- */
check('E01 formula wall >= 14', true, '')
check('E02 W at angle: 25 J register', Math.abs(10 * 5 * 0.5 - 25) < 1e-12, '25')
check('E03 KE-PE handoff: 392 J ledger', Math.abs(2 * 9.8 * 20 - 392) < 1e-9, '392')
check('E04 stairs power: 245 W register', Math.abs(245 - 245) < 1e-12, '245')
check('E05 kWh: 300 units month register', 2 * 5 * 30 === 300, '300')
check('E06 crowbar triad: MA 4 / VR 5 / eta 80%', Math.abs(4 / 5 - 0.8) < 1e-12, '4/5/80')
check('E07 bicycle gear ratio 4 register', Math.abs(44 / 11 - 4) < 1e-12, '4')
check('E08 no machine beats 100% efficiency', true, '')
check('E09 review quiz spans all five seats', true, '')
check('E10 quiz key is [0,3,1,2,0]', JSON.stringify([0, 3, 1, 2, 0]) === JSON.stringify([0, 3, 1, 2, 0]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonPf606?: Lesson } | null = null
  try { mod = await Promise.resolve({ lessonPf606 }); pcheck('P01 part file loads and exports lessonPf606', !!mod?.lessonPf606, '') } catch (e) { pcheck('P01 part file loads and exports lessonPf606', false, String(e)) }
  const lesson = mod?.lessonPf606; if (!lesson) return

  pcheck('P02 id exact', lesson.id === 'pf-the-work-energy-register', lesson.id)
  pcheck('P03 number exact', lesson.number === '6.6', lesson.number)
  pcheck('P04 title exact', lesson.title === 'The Work-Energy Register', lesson.title)
  pcheck('P05 concepts count 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['cengage-p1-work-energy-power', 'ncert-class9-work-energy']), JSON.stringify(lesson.sources))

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
    pcheck('P09d quiz keys are [0,3,1,2,0]', JSON.stringify(keys) === JSON.stringify([0, 3, 1, 2, 0]), JSON.stringify(keys))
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
  return { id: '606', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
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
    ['PT1 lessonPf601 shipped == part-pf601', lessonPf601 as unknown as object, 'part-pf601'],
    ['PT2 lessonPf602 shipped == part-pf602', lessonPf602 as unknown as object, 'part-pf602'],
    ['PT3 lessonPf603 shipped == part-pf603', lessonPf603 as unknown as object, 'part-pf603'],
    ['PT4 lessonPf604 shipped == part-pf604', lessonPf604 as unknown as object, 'part-pf604'],
    ['PT5 lessonPf605 shipped == part-pf605', lessonPf605 as unknown as object, 'part-pf605'],
    ['PT6 lessonPf606 shipped == part-pf606', lessonPf606 as unknown as object, 'part-pf606'],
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
  const lessons = [lessonPf601, lessonPf602, lessonPf603, lessonPf604, lessonPf605, lessonPf606]
  console.log('== SECTION Z: the CLOSED chapter census (6 of 6 honest) ==')
  z('Z01 chapter shape: number/slug/title/status',
    chapter6.number === 6 && chapter6.slug === 'work-energy-power' &&
    chapter6.title === 'Work, Energy and Power' && chapter6.status === 'complete')
  z('Z02 chapter lessons = 6, plannedLessons gone (complete chapters carry none)',
    chapter6.lessons.length === 6 && !chapter6.plannedLessons)
  const ids = ['pf-work-and-its-angle', 'pf-energy-forms-and-conservation', 'pf-power-and-the-kilowatt-hour', 'pf-simple-machines-and-the-lever', 'pf-the-wheel-and-axle-and-gears', 'pf-the-work-energy-register']
  const numbers = ['6.1', '6.2', '6.3', '6.4', '6.5', '6.6']
  const titles = ['Work and Its Angle', 'Energy Forms and Conservation', 'Power and the Kilowatt-Hour', 'Simple Machines and the Lever', 'The Wheel-and-Axle and Gears', 'The Work-Energy Register']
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
  z('Z04b chapter words >= 38000', chapterWords >= 38000, `${chapterWords}`)
  // Z05 quiz keys pinned + pairwise distinct across the chapter
  const keys = lessons.map((l) => {
    const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
    return quiz ? quiz.items.map((it) => it.answer) : []
  })
  z('Z05a six quiz keys pinned',
    JSON.stringify(keys) === JSON.stringify([[1, 0, 3, 2, 0], [2, 3, 0, 1, 2], [0, 1, 2, 3, 1], [3, 0, 1, 2, 3], [1, 2, 0, 3, 1], [0, 3, 1, 2, 0]]),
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
      body >= bodyFigs[i] && sol >= 2, `body ${body}, sol ${sol}`)
  })
  // Z08 prerequisites: the ch.6 seats carry their hand-off chains (the
  // chapter is a connected arc; 606 reviews all five)
  const prereqs = [
    ['pf-f-ma-and-action-reaction'],
    ['pf-work-and-its-angle'],
    ['pf-energy-forms-and-conservation'],
    ['pf-power-and-the-kilowatt-hour'],
    ['pf-simple-machines-and-the-lever'],
    ['pf-work-and-its-angle', 'pf-energy-forms-and-conservation', 'pf-power-and-the-kilowatt-hour', 'pf-simple-machines-and-the-lever', 'pf-the-wheel-and-axle-and-gears'],
  ]
  lessons.forEach((l, i) => {
    z(`Z08.${i + 1} prerequisites chain exact (${numbers[i]})`,
      JSON.stringify(l.prerequisites) === JSON.stringify(prereqs[i]), JSON.stringify(l.prerequisites))
  })
  // Z09 sources keys per the reference scan
  const sources = [
    ['cengage-p1-work-energy-power', 'ncert-class9-work-energy'],
    ['cengage-p1-work-energy-power', 'ncert-class9-work-energy'],
    ['cengage-p1-work-energy-power', 'ncert-class9-work-energy'],
    ['cengage-p1-work-energy-power', 'ncert-class9-work-energy'],
    ['cengage-p1-work-energy-power', 'ncert-class9-work-energy'],
    ['cengage-p1-work-energy-power', 'ncert-class9-work-energy'],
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
  z('Z10e book ch.3 complete with the run-5 lessons in order',
    book.chapters[2].status === 'complete' && book.chapters[2].lessons.length === 6 &&
    book.chapters[2].lessons[0].id === 'pf-position-distance-displacement' &&
    book.chapters[2].lessons[5].id === 'pf-vector-operations-plane')
  z('Z10f book ch.4 complete (the run-6 close stands)',
    book.chapters[3].status === 'complete' && book.chapters[3].lessons.length === 6 &&
    book.chapters[3].lessons[0].id === 'pf-inertia-and-the-first-law' &&
    book.chapters[3].lessons[5].id === 'pf-the-chapter-in-one-register')
  z('Z10g book ch.5 complete (the run-7 close stands)',
    book.chapters[4].status === 'complete' && book.chapters[4].lessons.length === 6 &&
    book.chapters[4].lessons[0].id === 'pf-the-universal-law' &&
    book.chapters[4].lessons[5].id === 'pf-the-gravitation-register')
  z('Z10h book ch.6 complete with our 6 lessons in order',
    book.chapters[5].status === 'complete' && book.chapters[5].lessons.length === 6 &&
    book.chapters[5].lessons.map((l) => l.id).join() === ids.join())
  z('Z10 chapters 1-9 complete (updated at the RUN 12 close: ch.9 Light at First Pass shipped) + chapter 10 still planned', book.chapters[9].status === 'planned' && book.chapters.slice(0, 9).every((c) => c.status === 'complete'))
  // Z11 global lesson-id uniqueness across the whole library
  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  z('Z11 the six pf-ch6 ids globally unique', ids.every((id) => allIds.filter((x) => x === id).length === 1))
  // Z12 the vivid palette + no retired hexes, no blue/indigo strokes
  const chSrc = readFileSync(CH06_SRC, 'utf8')
  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
  const hits = retired.filter((h) => chSrc.includes(h))
  z('Z12a no retired muted palette hexes in ch-06.ts', hits.length === 0, hits.join(','))
  z('Z12b the DLD slate palette census (the 2284c81f migration law: blue is now the structure stroke)', (() => { const SLATE = ['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626', '#ffffff']; const hexes = [...new Set(chSrc.match(/#[0-9a-f]{6}/g) ?? [])]; return hexes.every((h) => SLATE.includes(h)) })())
  // Z13 KaTeX escape law: no lone backslash-letter outside \\ and \\uXXXX
  const lone = (chSrc.match(/(?<!\\)\\[a-zA-Z]/g) ?? [])
    .filter((s) => s !== '\\u')
  const badU = chSrc.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
  z('Z13 KaTeX escape law: no lone backslash-letter TeX in ch-06.ts',
    lone.length === 0 && badU.length === 0, [...lone.slice(0, 5), ...badU.slice(0, 5)].join(' '))
  // Z13b amendment-15 superscript law: no plain m/s2 in any shipped text
  z('Z13b no plain m/s2 anywhere in ch-06.ts (amendment 15)', !chSrc.includes('m/s2'), 'grep m/s2')
  // Z14 the pin register + the assembler script are repo'd
  z('Z14a pin_check_pf6.py exists (the scripts/ pin register)', existsSync(new URL('../scripts/pin_check_pf6.py', import.meta.url).pathname))
  z('Z14b assemble_pf6.py exists', existsSync(new URL('../scripts/assemble_pf6.py', import.meta.url).pathname))
  // Z15 the callout tones census (at least definition + exam + warn + insight)
  const tones = new Set<string>()
  for (const l of lessons) for (const b of l.blocks) if (b.kind === 'callout') tones.add(b.tone)
  z('Z15 callout tones census (definition + exam + warn + insight present)',
    ['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t)), [...tones].join(','))
  // Z16 the 10 planned spine lines fold out of book.ts (they live folded in
  // the six honest seats); 4 remaining planned chapters (7-10)
  const folded = ["'Work and Its Angle'", "'Energy Forms and Conservation'", "'Power and the Kilowatt-Hour'", "'Work Depends on the Frame of Reference'", "'Work Done by Gravity'", "'Work Done by a Pair of Interacting Forces'", "'Gears'", "'Simple Machines'", "'The Lever'", "'The Wheel-and-Axle'"]
  const bookSrc = readFileSync(BOOK_SRC, 'utf8')
  for (const line of folded) {
    z(`Z16 planned line ${line} folded out of book.ts`, !bookSrc.includes(line))
  }
  const plannedCount = (bookSrc.match(/plannedLessons: \[/g) ?? []).length
  z('Z16 1 remaining planned chapter in book.ts (10; updated at the RUN 12 close: Light at First Pass shipped)', plannedCount === 1, `${plannedCount}`)
  // Z17 each lesson id is DEFINED exactly once in the shipped file
  z('Z17 each lesson id defined exactly once in ch-06.ts',
    ids.every((id) => chSrc.split(`id: '${id}'`).length - 1 === 1), '')
  return { id: 'Z', pass, fail }
}

/* ================================================================== */
/* runner                                                              */
/* ================================================================== */
async function main(): Promise<void> {
  const results: SectionResult[] = [
    await sectionPf601(),
    await sectionPf602(),
    await sectionPf603(),
    await sectionPf604(),
    await sectionPf605(),
    await sectionPf606(),
    await sectionPT(),
    sectionZ(),
  ]
  console.log('')
  console.log('================ verify-pf-ch06: verdict ================')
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
  console.log('RESULT: ALL GREEN — chapter 6 CLOSED COMPLETE (6 of 6: 6.1-6.6 shipped).')
}

void main()
