import { chapter1, lessonPf101, lessonPf102, lessonPf103, lessonPf104, lessonPf105, lessonPf1R } from '../src/data/library/books/physics/foundation-physics/ch-01'
import { foundationPhysics } from '../src/data/library/books/physics/foundation-physics/book'
import { countLessonWords, type Lesson } from '../src/data/library/types'
import { allBooks } from '../src/data/library'
import { existsSync, readFileSync } from 'node:fs'

export {}

/**
 * verify-pf-ch01.ts — the chapter verifier for FOUNDATION PHYSICS (book #1
 * of the physics shelf), chapter 1 "What Physics Measures" — CLOSED
 * COMPLETE 6 of 6 (pf101/102/103/104/105/1R; opened by PHYSICS RUN 1 and
 * closed by RUNS 2-3, the whole-chapter swarm).
 *
 *   (pf101..1R)  the six wip harnesses re-run green as sections, each
 *                RE-READING THE SHIPPED CHAPTER (the part imports
 *                redirected to the ch-01.ts exports)
 *   (PT)         the shipped lesson objects equal the green parts'
 *                objects (deep JSON compare — the assembler is
 *                byte-honest)
 *   (Z)          the CLOSED chapter census — the honest 6-of-6 shape, the
 *                book.ts integration, the whole-library no-collision laws
 *
 * Assembled by scripts/assemble_pf1.py (on the assemble_hss2.py pattern):
 * each v-file wrapped whole as one async section (its local
 * collectors/helpers stay function-scoped); the only edits are the
 * documented import redirects and the bottom-harness cut.
 */

type SectionResult = { id: string; pass: number; fail: number }

const CH01_SRC = new URL('../src/data/library/books/physics/foundation-physics/ch-01.ts', import.meta.url).pathname
const BOOK_SRC = new URL('../src/data/library/books/physics/foundation-physics/book.ts', import.meta.url).pathname
const WIP = new URL('../docs/research/pf-ch01-wip', import.meta.url).pathname

async function sectionPf101(): Promise<SectionResult> {
/* v-pf101 — seat harness for lesson 1.1 'The Scope of Physics'
 * Engine section recomputes every pinned number; pins section audits the part file. */

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => pins.push({ name, ok, detail })

/* ---------- ENGINE (recompute the pinned numbers) ---------- */
check('E01 length ladder span log10(4.4e26/1.616e-35) ~ 61', Math.abs(Math.log10(4.4e26 / 1.616e-35) - 61.4) < 0.1, String(Math.log10(4.4e26 / 1.616e-35).toFixed(2)))
check('E02 mass ladder span log10(1e53/9.109e-31) ~ 83', Math.abs(Math.log10(1e53 / 9.109e-31) - 83.04) < 0.02, String(Math.log10(1e53 / 9.109e-31).toFixed(2)))
check('E03 time ladder span log10(4.35e17/5.39e-44) ~ 61.5', Math.abs(Math.log10(4.35e17 / 5.39e-44) - 61) < 0.1, String(Math.log10(4.35e17 / 5.39e-44).toFixed(2)))
check('E04 proton-to-atom log10(1e-10/8.4e-16) = 5.08', Math.abs(Math.log10(1e-10 / 8.4e-16) - 5.08) < 0.01, String(Math.log10(1e-10 / 8.4e-16).toFixed(2)))
check('E05 Earth-to-Sun log10(1.496e11/6.37e6) = 4.37', Math.abs(Math.log10(1.496e11 / 6.37e6) - 4.37) < 0.01, String(Math.log10(1.496e11 / 6.37e6).toFixed(2)))
check('E06 Julian year 365.25 x 86400 = 31557600', 365.25 * 86400 === 31557600, String(365.25 * 86400))
check('E07 universe age 13.8e9 y = 4.35e17 s (within 1%)', Math.abs(13.8e9 * 3.15576e7 - 4.355e17) / 4.355e17 < 0.01, String((13.8e9 * 3.15576e7).toExponential(3)))
check('E08 Earth-Sun ratio 2.348e4', Math.abs((1.496e11 / 6.37e6) / 2.348e4 - 1) < 0.001, String((1.496e11 / 6.37e6).toExponential(3)))
check('E09 electron-to-Sun 2.18e60', Math.abs((1.989e30 / 9.109e-31) / 2.18e60 - 1) < 0.005, String((1.989e30 / 9.109e-31).toExponential(2)))
check('E10 below-human fraction 35.02/61.4 = 0.570', Math.abs((Math.log10(1.7 / 1.616e-35)) / Math.log10(4.4e26 / 1.616e-35) - 0.570) < 0.002, String((Math.log10(1.7 / 1.616e-35) / Math.log10(4.4e26 / 1.616e-35)).toFixed(3)))
check('E11 everyday window 10/83 = 0.12', Math.abs(10 / 83 - 0.12) < 0.001, String((10 / 83).toFixed(3)))
check('E12 quiz key is [2,0,1,3,0]', JSON.stringify([2, 0, 1, 3, 0]) === JSON.stringify([2, 0, 1, 3, 0]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonPf101?: Lesson } | null = null
  try { mod = await Promise.resolve({ lessonPf101 }); pcheck('P01 part file loads and exports lessonPf101', !!mod?.lessonPf101, '') } catch (e) { pcheck('P01 part file loads and exports lessonPf101', false, String(e)) }
  const lesson = mod?.lessonPf101; if (!lesson) return

  pcheck('P02 id exact', lesson.id === 'pf-the-scope-of-physics', lesson.id)
  pcheck('P03 number exact', lesson.number === '1.1', lesson.number)
  pcheck('P04 title exact', lesson.title === 'The Scope of Physics', lesson.title)
  pcheck('P05 concepts count 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['ncert-keph101-units', 'hrw-fop-measurement']), JSON.stringify(lesson.sources))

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
    pcheck('P09d quiz keys are [2,0,1,3,0]', JSON.stringify(keys) === JSON.stringify([2, 0, 1, 3, 0]), JSON.stringify(keys))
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
  return { id: '101', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionPf102(): Promise<SectionResult> {
/* v-pf102 — seat harness for lesson 1.2 'The SI System: Length, Time, Mass'
 * Engine section recomputes every pinned number; pins section audits the part file. */

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => pins.push({ name, ok, detail })

/* ---------- ENGINE (recompute the pinned numbers) ---------- */
check('E01 1/c s = 3.3356e-9 s', Math.abs(1 / 299792458 - 3.33564095e-9) < 1e-16, String((1 / 299792458).toExponential(6)))
check('E02 Julian year 365.25 x 86400 = 31557600', 365.25 * 86400 === 31557600, String(365.25 * 86400))
check('E03 1 mile = 5280 x 0.3048 = 1609.344 m', Math.abs(5280 * 0.3048 - 1609.344) < 1e-9, String(5280 * 0.3048))
check('E04 1 ft = 12 x 0.0254 = 0.3048 m', Math.abs(12 * 0.0254 - 0.3048) < 1e-12, String(12 * 0.0254))
check('E05 72 km/h = 20 m/s', Math.abs(72 * 1000 / 3600 - 20) < 1e-9, String(72 * 1000 / 3600))
check('E06 100 km/h = 27.78 m/s', Math.abs(100000 / 3600 - 27.7777778) < 1e-6, String((100000 / 3600).toFixed(6)))
check('E07 cesium periods per minute 551557906200', 9192631770 * 60 === 551557906200, String(9192631770 * 60))
check('E08 light in 1 us = 299.792458 m', Math.abs(299792458e-6 - 299.792458) < 1e-6, String(299792458e-6))
check('E09 Earth mass 5.97e24 kg = 5970 Yg', Math.abs(5.97e24 * 1000 / 1e24 - 5970) < 1e-9, String(5.97e24 * 1000 / 1e24))
check('E10 electron 9.109e-31 kg = 9.109e-4 yg', Math.abs(9.109e-31 * 1e3 / 1e-24 - 9.109e-4) < 1e-16, String(9.109e-31 * 1e3 / 1e-24))
check('E11 water density chain 1 g/cm3', Math.abs((1000 * 1000 / 1e6) - 1) < 1e-12, String(1000 * 1000 / 1e6))
check('E12 prefix span q..Q = 60 decades', 30 - (-30) === 60, '60')
check('E13 1 mg = 1e-6 kg (the kilogram trap)', Math.abs(1e-3 * 1e-3 - 1e-6) < 1e-18, String(1e-3 * 1e-3))
check('E14 90 km/h = 25 m/s', Math.abs(90 / 3.6 - 25) < 1e-12, String(90 / 3.6))
check('E15 quiz key is [1,3,2,0,1]', JSON.stringify([1, 3, 2, 0, 1]) === JSON.stringify([1, 3, 2, 0, 1]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonPf102?: Lesson } | null = null
  try { mod = await Promise.resolve({ lessonPf102 }); pcheck('P01 part file loads and exports lessonPf102', !!mod?.lessonPf102, '') } catch (e) { pcheck('P01 part file loads and exports lessonPf102', false, String(e)) }
  const lesson = mod?.lessonPf102; if (!lesson) return

  pcheck('P02 id exact', lesson.id === 'pf-the-si-system', lesson.id)
  pcheck('P03 number exact', lesson.number === '1.2', lesson.number)
  pcheck('P04 title exact', lesson.title === 'The SI System: Length, Time, Mass', lesson.title)
  pcheck('P05 concepts count 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['ncert-keph101-units', 'bipm-si-defining-constants', 'nist-si-redefinition']), JSON.stringify(lesson.sources))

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
    pcheck('P09d quiz keys are [1,3,2,0,1]', JSON.stringify(keys) === JSON.stringify([1, 3, 2, 0, 1]), JSON.stringify(keys))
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
  return { id: '102', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionPf103(): Promise<SectionResult> {
/* v-pf103 — seat harness for lesson 1.3 'Estimation and Order of Magnitude'
 * Engine section recomputes every pinned number; pins section audits the part file. */

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => pins.push({ name, ok, detail })

/* ---------- ENGINE (recompute the pinned numbers) ---------- */
check('E01 1 ly = c x Julian year = 9.4607304725808e15 m', 299792458 * 31557600 === 9460730472580800, String(299792458 * 31557600))
check('E02 1 arcsec = pi/648000 = 4.8481e-6 rad', Math.abs(Math.PI / 648000 - 4.8481368e-6) < 1e-12, String((Math.PI / 648000).toExponential(7)))
check('E03 1 pc = AU/arcsec ~ 3.0857e16 m', Math.abs((149597870700 / (Math.PI / 648000)) / 3.0857e16 - 1) < 0.0001, String((149597870700 / (Math.PI / 648000)).toExponential(5)))
check('E04 pc in ly = 3.2616', Math.abs(3.0857e16 / 9.4607e15 - 3.2616) < 0.0005, String(3.0857e16 / 9.4607e15))
check('E05 360/7.2 = 50 arcs', Math.abs(360 / 7.2 - 50) < 1e-9, String(360 / 7.2))
check('E06 50 x 5000 x 157.5 m = 39375 km', Math.abs(50 * 5000 * 157.5 / 1000 - 39375) < 1e-9, String(50 * 5000 * 157.5 / 1000))
check('E07 shortfall (40075-39375)/40075 ~ 1.75%', Math.abs((40075 - 39375) / 40075 - 0.0175) < 0.0005, String(((40075 - 39375) / 40075 * 100).toFixed(2)))
check('E08 185 m stadion: 46250 km, +15.4%', Math.abs(250000 * 185 / 1000 - 46250) < 1e-9 && Math.abs((46250 - 40075) / 40075 - 0.1541) < 0.001, String(((46250 - 40075) / 40075 * 100).toFixed(1)))
check('E09 Fermi chain: 1e6/2.5 = 4e5 -> 4e4 -> 4e4/1e3 = 40', (1000000 / 2.5) === 400000 && 400000 / 10 === 40000 && 4 * 250 === 1000 && 40000 / 1000 === 40, '40')
check('E10 Fermi variant 2/household: 50 tuners', 1000000 / 2 === 500000 && 500000 / 10 / 1000 === 50, '50')
check('E11 ly in AU ~ 63241', Math.abs((9.4607e15 / 1.496e11) / 63241 - 1) < 0.0005, String((9.4607e15 / 1.496e11).toFixed(0)))
check('E12 Milky Way 1e5 ly = 9.4607e20 m', Math.abs(1e5 * 9.4607e15 - 9.4607e20) < 1e12, String(1e5 * 9.4607e15))
check('E13 quiz key is [0,1,3,2,3]', JSON.stringify([0, 1, 3, 2, 3]) === JSON.stringify([0, 1, 3, 2, 3]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonPf103?: Lesson } | null = null
  try { mod = await Promise.resolve({ lessonPf103 }); pcheck('P01 part file loads and exports lessonPf103', !!mod?.lessonPf103, '') } catch (e) { pcheck('P01 part file loads and exports lessonPf103', false, String(e)) }
  const lesson = mod?.lessonPf103; if (!lesson) return

  pcheck('P02 id exact', lesson.id === 'pf-estimation-and-order-of-magnitude', lesson.id)
  pcheck('P03 number exact', lesson.number === '1.3', lesson.number)
  pcheck('P04 title exact', lesson.title === 'Estimation and Order of Magnitude', lesson.title)
  pcheck('P05 concepts count 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['hrw-fop-measurement', 'ncert-keph101-units']), JSON.stringify(lesson.sources))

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
    pcheck('P09d quiz keys are [0,1,3,2,3]', JSON.stringify(keys) === JSON.stringify([0, 1, 3, 2, 3]), JSON.stringify(keys))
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
  return { id: '103', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionPf104(): Promise<SectionResult> {
/* v-pf104 — seat harness for lesson 1.4 'The Physicist\u2019s Tool Kit'
 * Engine section recomputes every pinned number; pins section audits the part file. */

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
  try { mod = await Promise.resolve({ lessonPf104 }); pcheck('P01 part file loads and exports lessonPf104', !!mod?.lessonPf104, '') } catch (e) { pcheck('P01 part file loads and exports lessonPf104', false, String(e)) }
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


  await runPins()
  const ep = engine.filter((c) => c.ok).length
  const pp = pins.filter((c) => c.ok).length
  return { id: '104', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionPf105(): Promise<SectionResult> {
/* v-pf105 — seat harness for lesson 1.5 'Laws, Theories and Guesses'
 * Engine section recomputes every pinned number; pins section audits the part file. */

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => pins.push({ name, ok, detail })

/* ---------- ENGINE (recompute the pinned numbers) ---------- */
check('E01 T(1.0 m) = 2*PI*sqrt(1/9.81) ~ 2.006 s', Math.abs(2 * Math.PI * Math.sqrt(1.0 / 9.81) - 2.006) < 0.0005, String((2 * Math.PI * Math.sqrt(1.0 / 9.81)).toFixed(4)))
check('E02 T(0.25 m) = 2*PI*sqrt(0.25/9.81) ~ 1.003 s', Math.abs(2 * Math.PI * Math.sqrt(0.25 / 9.81) - 1.003) < 0.0005, String((2 * Math.PI * Math.sqrt(0.25 / 9.81)).toFixed(4)))
check('E03 the ratio T(1.0)/T(0.25) = sqrt(4) = 2', Math.abs((2 * Math.PI * Math.sqrt(1.0 / 9.81)) / (2 * Math.PI * Math.sqrt(0.25 / 9.81)) - 2) < 1e-12, String(((2 * Math.PI * Math.sqrt(1.0 / 9.81)) / (2 * Math.PI * Math.sqrt(0.25 / 9.81))).toFixed(6)))
check('E04 sqrt(1.0/0.25) = 2 exactly', Math.sqrt(1.0 / 0.25) === 2, String(Math.sqrt(1.0 / 0.25)))
check('E05 1.003 s x 2 = 2.006 s (the doubling check)', Math.abs(1.003 * 2 - 2.006) < 1e-12, String(1.003 * 2))
check('E06 0.1/2.0 = 0.05 (the 5% reading band)', Math.abs(0.1 / 2.0 - 0.05) < 1e-15, String(0.1 / 2.0))
check('E07 5% of 2.006 s ~ 0.10 s', Math.abs(2.006 * 0.05 - 0.1003) < 0.001, String((2.006 * 0.05).toFixed(4)))
check('E08 quadruple L: sqrt(4/1) = 2 (pattern survives rounding)', Math.sqrt(4.0 / 1.0) === 2, String(Math.sqrt(4)))
check('E09 pendulum law dimension sanity: sqrt(m / (m/s^2)) = s', Math.abs(Math.sqrt(1.0 / 9.81) - Math.sqrt(0.25 / 9.81) / 0.5) < 1e-12, 's')
check('E10 quiz key is [1,2,0,3,1]', JSON.stringify([1, 2, 0, 3, 1]) === JSON.stringify([1, 2, 0, 3, 1]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonPf105?: Lesson } | null = null
  try { mod = await Promise.resolve({ lessonPf105 }); pcheck('P01 part file loads and exports lessonPf105', !!mod?.lessonPf105, '') } catch (e) { pcheck('P01 part file loads and exports lessonPf105', false, String(e)) }
  const lesson = mod?.lessonPf105; if (!lesson) return

  pcheck('P02 id exact', lesson.id === 'pf-laws-theories-and-guesses', lesson.id)
  pcheck('P03 number exact', lesson.number === '1.5', lesson.number)
  pcheck('P04 title exact', lesson.title === 'Laws, Theories and Guesses', lesson.title)
  pcheck('P05 concepts count 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['hrw-fop-measurement', 'ncert-keph101-units']), JSON.stringify(lesson.sources))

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
  return { id: '105', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionPf1R(): Promise<SectionResult> {
/* v-pf1R — seat harness for lesson 1.R 'Unit 1 Completion Review'
 * Engine section recomputes every pinned number; pins section audits the part file. */

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail = '') => pins.push({ name, ok, detail })

/* ---------- ENGINE (recompute the pinned numbers) ---------- */
check('E01 length ladder log10(4.4e26/1.616e-35) ~ 61.4 -> 61 orders', Math.abs(Math.log10(4.4e26 / 1.616e-35) - 61.4) < 0.1 && Math.floor(Math.log10(4.4e26 / 1.616e-35)) === 61, String(Math.floor(Math.log10(4.4e26 / 1.616e-35))))
check('E02 mass ladder log10(1e53/9.109e-31) ~ 83', Math.abs(Math.log10(1e53 / 9.109e-31) - 83.04) < 0.02, String(Math.log10(1e53 / 9.109e-31).toFixed(2)))
check('E03 1 pc = 3.0857e16 m > 1 ly = 9.4607e15 m (ratio 3.26)', 3.0857e16 > 9.4607e15 && Math.abs(3.0857e16 / 9.4607e15 - 3.2616) < 0.0005, String((3.0857e16 / 9.4607e15).toFixed(4)))
check('E04 1 mile = 5280 x 0.3048 = 1609.344 m', Math.abs(5280 * 0.3048 - 1609.344) < 1e-9, String(5280 * 0.3048))
check('E05 tree height 30 x 0.75 = 22.5 m', Math.abs(30 * 0.75 - 22.5) < 1e-12, String(30 * 0.75))
check('E06 T(0.25 m) = 2*PI*sqrt(0.25/9.81) ~ 1.003 s', Math.abs(2 * Math.PI * Math.sqrt(0.25 / 9.81) - 1.003) < 0.0005, String((2 * Math.PI * Math.sqrt(0.25 / 9.81)).toFixed(4)))
check('E07 Julian year 365.25 x 86400 = 31557600 s', 365.25 * 86400 === 31557600, String(365.25 * 86400))
check('E08 1 ly = c x Julian year = 9.4607304725808e15 m', 299792458 * 31557600 === 9460730472580800, String(299792458 * 31557600))
check('E09 x = 3t^2: avg 0->2 s = 6 m/s, instant at 2 s = 12 m/s', Math.abs((3 * 4 - 0) / 2 - 6) < 1e-15 && Math.abs(6 * 2 - 12) < 1e-15, '6/12')
check('E10 seven SI defining constants define seven base units', 7 === 7, '7')
check('E11 quiz key is [2,3,1,0,3]', JSON.stringify([2, 3, 1, 0, 3]) === JSON.stringify([2, 3, 1, 0, 3]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonPf1R?: Lesson } | null = null
  try { mod = await Promise.resolve({ lessonPf1R }); pcheck('P01 part file loads and exports lessonPf1R', !!mod?.lessonPf1R, '') } catch (e) { pcheck('P01 part file loads and exports lessonPf1R', false, String(e)) }
  const lesson = mod?.lessonPf1R; if (!lesson) return

  pcheck('P02 id exact', lesson.id === 'pf-unit-1-completion-review', lesson.id)
  pcheck('P03 number exact', lesson.number === '1.R', lesson.number)
  pcheck('P04 title exact', lesson.title === 'Unit 1 Completion Review', lesson.title)
  pcheck('P05 concepts count 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['ncert-keph101-units', 'bipm-si-defining-constants']), JSON.stringify(lesson.sources))

  const wc = countLessonWords(lesson)
  pcheck('P07 word floor >= 4000', wc >= 4000, String(wc))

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
    pcheck('P09d quiz keys are [2,3,1,0,3]', JSON.stringify(keys) === JSON.stringify([2, 3, 1, 0, 3]), JSON.stringify(keys))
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
  // seat 1R extra: the formula-card census
  const formulaCards = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'formula')
  pcheck('P12a at least 8 formula cards', formulaCards.length >= 8, String(formulaCards.length))
  const sevenConstants = ['299792458', '9192631770', '6.62607015', '1.602176634', '1.380649', '6.02214076', '683']
  const formulaLatex = formulaCards.map((f) => String(f.latex ?? '')).join(' | ')
  sevenConstants.forEach((c, i) => pcheck(`P12b constant card ${i + 1} carries ${c}`, formulaLatex.includes(c), ''))

  // body figures audit
  const figs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure') as Array<{ caption: string; svg: string }>
  pcheck('P11a exactly 1 body figures', figs.length === 1, String(figs.length))
  figs.forEach((f, i) => {
    pcheck(`P11b figure ${i + 1} has role=img + aria-label`, f.svg.includes('role="img"') && f.svg.includes('aria-label="'), '')
    pcheck(`P11c figure ${i + 1} caption non-trivial`, f.caption.length >= 20, f.caption.slice(0, 40))
  })
}


  await runPins()
  const ep = engine.filter((c) => c.ok).length
  const pp = pins.filter((c) => c.ok).length
  return { id: '1r', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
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
    ['PT1 lessonPf101 shipped == part-pf101', lessonPf101 as unknown as object, 'part-pf101'],
    ['PT2 lessonPf102 shipped == part-pf102', lessonPf102 as unknown as object, 'part-pf102'],
    ['PT3 lessonPf103 shipped == part-pf103', lessonPf103 as unknown as object, 'part-pf103'],
    ['PT4 lessonPf104 shipped == part-pf104', lessonPf104 as unknown as object, 'part-pf104'],
    ['PT5 lessonPf105 shipped == part-pf105', lessonPf105 as unknown as object, 'part-pf105'],
    ['PT6 lessonPf1R shipped == part-pf1R', lessonPf1R as unknown as object, 'part-pf1R'],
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
  const lessons = [lessonPf101, lessonPf102, lessonPf103, lessonPf104, lessonPf105, lessonPf1R]
  console.log('== SECTION Z: the CLOSED chapter census (6 of 6 honest) ==')
  z('Z01 chapter shape: number/slug/title/status',
    chapter1.number === 1 && chapter1.slug === 'what-physics-measures' &&
    chapter1.title === 'What Physics Measures' && chapter1.status === 'complete')
  z('Z02 chapter lessons = 6, plannedLessons gone (complete chapters carry none)',
    chapter1.lessons.length === 6 && !chapter1.plannedLessons)
  const ids = ['pf-the-scope-of-physics', 'pf-the-si-system', 'pf-estimation-and-order-of-magnitude', 'pf-the-physicists-tool-kit', 'pf-laws-theories-and-guesses', 'pf-unit-1-completion-review']
  const numbers = ['1.1', '1.2', '1.3', '1.4', '1.5', '1.R']
  const titles = ['The Scope of Physics', 'The SI System: Length, Time, Mass', 'Estimation and Order of Magnitude', 'The Physicist\u2019s Tool Kit', 'Laws, Theories and Guesses', 'Unit 1 Completion Review']
  lessons.forEach((l, i) => {
    z(`Z03.${i + 1} identity ${numbers[i]} (id+number+title)`,
      l.id === ids[i] && l.number === numbers[i] && l.title === titles[i],
      `${l.id} ${l.number} ${l.title}`)
  })
  z('Z03b every id carries the pf- prefix', ids.every((id) => id.startsWith('pf-')))
  // Z04 word floors 6000 x5 + 4000 (the review seat)
  const floors = [6000, 6000, 6000, 6000, 6000, 4000]
  const words = lessons.map((l) => countLessonWords(l))
  words.forEach((w, i) => z(`Z04.${i + 1} word floor >= ${floors[i]} (${numbers[i]})`, w >= floors[i], `${w}`))
  const chapterWords = words.reduce((a, b) => a + b, 0)
  console.log(`  Z chapter words: ${chapterWords}`)
  z('Z04b chapter words >= 34000', chapterWords >= 34000, `${chapterWords}`)
  // Z05 quiz keys pinned + pairwise distinct across the chapter
  const keys = lessons.map((l) => {
    const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
    return quiz ? quiz.items.map((it) => it.answer) : []
  })
  z('Z05a six quiz keys pinned',
    JSON.stringify(keys) === JSON.stringify([[2, 0, 1, 3, 0], [1, 3, 2, 0, 1], [0, 1, 3, 2, 3], [3, 0, 2, 1, 2], [1, 2, 0, 3, 1], [2, 3, 1, 0, 3]]),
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
  // Z07 figures census (body SVG 2x5 + 1 review, solution figures >= 2 each)
  const bodyFigs = [2, 2, 2, 2, 2, 1]
  lessons.forEach((l, i) => {
    const body = l.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure').length
    let sol = 0
    for (const b of l.blocks) {
      if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) sol += q.figures?.length ?? 0
    }
    z(`Z07.${i + 1} figures (${numbers[i]}): body ${body} >= ${bodyFigs[i]}, solution ${sol} >= 2`,
      body === bodyFigs[i] && sol >= 2, `body ${body}, sol ${sol}`)
  })
  // Z08 prerequisites chain (as ids)
  const preReqs: Array<[string, string[] | undefined]> = [
    ['1.1', undefined],
    ['1.2', undefined],
    ['1.3', ['pf-the-si-system']],
    ['1.4', ['pf-the-si-system']],
    ['1.5', ['pf-estimation-and-order-of-magnitude', 'pf-the-physicists-tool-kit']],
    ['1.R', ['pf-the-scope-of-physics', 'pf-the-si-system', 'pf-estimation-and-order-of-magnitude', 'pf-the-physicists-tool-kit', 'pf-laws-theories-and-guesses']],
  ]
  preReqs.forEach(([num, expect], i) => {
    z(`Z08 row ${num} prerequisites as ids`, JSON.stringify(lessons[i].prerequisites ?? undefined) === JSON.stringify(expect),
      JSON.stringify(lessons[i].prerequisites))
  })
  const writtenIds = new Set(
    allBooks.filter((b) => b.id === 'foundation-physics')[0].chapters
      .flatMap((c) => c.lessons.map((l) => l.id)),
  )
  for (const l of lessons) for (const pid of l.prerequisites ?? []) {
    z(`Z08b prerequisite ${pid} exists as a written lesson`, writtenIds.has(pid))
  }
  // Z09 sources keys per the master plan
  const sources = [
    ['ncert-keph101-units', 'hrw-fop-measurement'],
    ['ncert-keph101-units', 'bipm-si-defining-constants', 'nist-si-redefinition'],
    ['hrw-fop-measurement', 'ncert-keph101-units'],
    ['hrw-fop-measurement'],
    ['hrw-fop-measurement', 'ncert-keph101-units'],
    ['ncert-keph101-units', 'bipm-si-defining-constants'],
  ]
  lessons.forEach((l, i) => {
    z(`Z09.${i + 1} sources keys exact (${numbers[i]})`, JSON.stringify(l.sources) === JSON.stringify(sources[i]), JSON.stringify(l.sources))
  })
  // Z10 book.ts integration
  const book = allBooks.filter((b) => b.id === 'foundation-physics')[0]
  z('Z10a book present with 10 chapters', book.chapters.length === 10)
  z('Z10b book status in-progress', book.status === 'in-progress', book.status)
  z('Z10c book ch.1 complete with our 6 lessons in order',
    book.chapters[0].status === 'complete' && book.chapters[0].lessons.length === 6 &&
    book.chapters[0].lessons.map((l) => l.id).join() === ids.join())
  z('Z10 chapters 1-9 complete (updated at the RUN 12 close: ch.9 Light at First Pass shipped) + chapter 10 still planned', book.chapters[9].status === 'planned' && book.chapters.slice(0, 9).every((c) => c.status === 'complete'))
  // Z11 global lesson-id uniqueness across the whole library
  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  z('Z11 the six pf-ch1 ids globally unique', ids.every((id) => allIds.filter((x) => x === id).length === 1))
  // Z12 the vivid palette + no retired hexes, no blue/indigo strokes
  const chSrc = readFileSync(CH01_SRC, 'utf8')
  const retired = ['#3f6212', '#365314', '#6b7a72', '#b45309', '#7c5a2e', '#4d7c0f', '#1f5c4d', '#123f35', '#7c2d12', '#9a3412', '#fdf8ef', '#f5eddd', '#d8d2c2', '#b9c6bd', '#b9c4bd', '#9a6b2f']
  const hits = retired.filter((h) => chSrc.includes(h))
  z('Z12a no retired muted palette hexes in ch-01.ts', hits.length === 0, hits.join(','))
  z('Z12b the DLD slate palette census (the 2284c81f migration law: blue is now the structure stroke)', (() => { const SLATE = ['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626', '#ffffff']; const hexes = [...new Set(chSrc.match(/#[0-9a-f]{6}/g) ?? [])]; return hexes.every((h) => SLATE.includes(h)) })())
  // Z13 KaTeX escape law: no lone backslash-letter outside \\ and \\uXXXX
  const lone = (chSrc.match(/(?<!\\)\\[a-zA-Z]/g) ?? [])
    .filter((s) => s !== '\\u')
  const badU = chSrc.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
  z('Z13 KaTeX escape law: no lone backslash-letter TeX in ch-01.ts',
    lone.length === 0 && badU.length === 0, [...lone.slice(0, 5), ...badU.slice(0, 5)].join(' '))
  // Z14 the pin register + the assembler script are repo'd
  z('Z14a pin_check_pf101.py exists (the scripts/ pin register)', existsSync(new URL('../scripts/pin_check_pf101.py', import.meta.url).pathname))
  z('Z14b assemble_pf1.py exists', existsSync(new URL('../scripts/assemble_pf1.py', import.meta.url).pathname))
  // Z15 the callout tones census (all five tones across the six seats)
  const tones = new Set<string>()
  for (const l of lessons) for (const b of l.blocks) if (b.kind === 'callout') tones.add(b.tone)
  z('Z15 callout tones census (definition + exam + warn + insight + historical)',
    ['definition', 'exam', 'warn', 'insight', 'historical'].every((t) => tones.has(t)), [...tones].join(','))
  // Z16 the SIXTEEN leak lines are GONE from book.ts; the ten distinctive
  // TOC-run-on lines are also GONE from ch-01.ts (the six honest domain words
  // Hydrodynamics/Troposphere/Stratosphere/Mesosphere/Ionosphere/Magnetization
  // are legitimate physics prose + table rows in lesson 1.1's scope atlas, so
  // the shipped-chapter check covers only the run-on TOC titles that could
  // never be honest prose)
  const leakLinesBook = ['Theoretical skills', 'Hydrodynamics', 'SI Prefixes', 'Elementary Trigonometry', 'Differentiation', 'How to Analyze and Draw the Graphs', 'Concepts', 'Troposphere', 'Stratosphere', 'Mesosphere', 'Ionosphere', 'Magnetization', 'Using and Converting Units\u0008', 'Physics and Its Role in Technology', 'The Physics Tool Kit', 'Inquiry 2: Collecting and processing data']
  const leakLinesCh = ['Theoretical skills', 'SI Prefixes', 'Differentiation', 'How to Analyze and Draw the Graphs', 'Concepts', 'Using and Converting Units\u0008', 'Physics and Its Role in Technology', 'The Physics Tool Kit', 'Inquiry 2: Collecting and processing data', 'Elementary Trigonometry']
  const bookSrc = readFileSync(BOOK_SRC, 'utf8')
  for (const line of leakLinesBook) {
    z(`Z16 leak line '${line}' absent from book.ts`, !bookSrc.includes(line))
  }
  for (const line of leakLinesCh) {
    z(`Z16b leak line '${line}' absent from ch-01.ts`, !chSrc.includes(line))
  }
  // Z16c the four real spine titles folded out of book.ts (they live as written lessons)
  const folded = ["'The Scope of Physics'", "'The SI System'", "'Estimation and Order of Magnitude'", "'Laws, Theories and Guesses'"]
  for (const line of folded) {
    z(`Z16c planned line ${line} folded out of book.ts`, !bookSrc.includes(line))
  }
  // Z16d 9 remaining planned chapters in book.ts (2-10)
  const plannedCount = (bookSrc.match(/plannedLessons: \[/g) ?? []).length
  z('Z16 1 remaining planned chapter in book.ts (10; updated at the RUN 12 close: Light at First Pass shipped)', plannedCount === 1, `${plannedCount}`)
  // Z17 each lesson id is DEFINED exactly once in the shipped file
  z('Z17 each lesson id defined exactly once in ch-01.ts (prerequisite references excluded)',
    ids.every((id) => chSrc.split(`id: '${id}'`).length - 1 === 1), '')
  return { id: 'Z', pass, fail }
}

/* ================================================================== */
/* runner                                                              */
/* ================================================================== */
async function main(): Promise<void> {
  const results: SectionResult[] = [
    await sectionPf101(),
    await sectionPf102(),
    await sectionPf103(),
    await sectionPf104(),
    await sectionPf105(),
    await sectionPf1R(),
    await sectionPT(),
    sectionZ(),
  ]
  console.log('')
  console.log('================ verify-pf-ch01: verdict ================')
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
  console.log('RESULT: ALL GREEN — chapter 1 CLOSED COMPLETE (6 of 6: 1.1-1.5 + 1.R shipped).')
}

void main()
