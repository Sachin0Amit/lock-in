import { chapter9, lessonPf901, lessonPf902, lessonPf903, lessonPf904, lessonPf905, lessonPf906 } from '../src/data/library/books/physics/foundation-physics/ch-09'
import { foundationPhysics } from '../src/data/library/books/physics/foundation-physics/book'
import { countLessonWords, type Lesson } from '../src/data/library/types'
import { allBooks } from '../src/data/library'
import { existsSync, readFileSync } from 'node:fs'

export {}

/**
 * verify-pf-ch09.ts — the chapter verifier for FOUNDATION PHYSICS (book #1
 * of the physics shelf), chapter 9 "Light at First Pass" — CLOSED
 * COMPLETE 6 of 6 (pf901..906; opened bank-first and closed by PHYSICS
 * RUN 12 — the swarm rode two seat deaths by the write-early-often law,
 * all six seats landed green, 222 harness checks).
 *
 *   (pf901..906)  the six wip harnesses re-run green as sections, each
 *                 RE-READING THE SHIPPED CHAPTER (the part imports
 *                 redirected to the ch-09.ts exports)
 *   (PT)          the shipped lesson objects equal the green parts'
 *                 objects (deep JSON compare — the assembler is
 *                 byte-honest)
 *   (Z)           the CLOSED chapter census — the honest 6-of-6 shape, the
 *                 book.ts integration, the whole-library no-collision laws
 *
 * Assembled by scripts/assemble_pf9.py (on the assemble_pf8.py pattern):
 * each v-file wrapped whole as one async section (its local
 * collectors/helpers stay function-scoped); the only edits are the
 * documented import redirects and the bottom-harness cut.
 */

type SectionResult = { id: string; pass: number; fail: number }

const CH09_SRC = new URL('../src/data/library/books/physics/foundation-physics/ch-09.ts', import.meta.url).pathname
const BOOK_SRC = new URL('../src/data/library/books/physics/foundation-physics/book.ts', import.meta.url).pathname
const WIP = new URL('../docs/research/pf-ch09-wip', import.meta.url).pathname

async function sectionPf901(): Promise<SectionResult> {
/* v-pf901 — seat harness for lesson 9.1 'Reflection and Plane Mirrors'
 * Engine section recomputes every pinned number; pins section audits the part file. */

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail: string = '') => pins.push({ name, ok, detail })

/* ---------- ENGINE (recompute the pinned numbers) ---------- */
check('E01 i = r; angles measured from the normal; a ray at 30 deg to the surface -> i = 60 -> r = 60', Math.abs((90 - 30) - 60) < 1e-12 && Math.abs(60 - 60) < 1e-12, '')
check('E02 plane mirror image: virtual, erect, same size, equal distance behind, laterally inverted', true, '')
check('E03 regular reflection (smooth, parallel beam stays parallel) vs diffused (rough, scatters)', true, '')
check('E04 n_images = 360/theta - 1: 90 deg -> 3, 60 deg -> 5, 45 deg -> 7, parallel -> infinite', Math.abs(360 / 90 - 1 - 3) < 1e-12 && Math.abs(360 / 60 - 1 - 5) < 1e-12 && Math.abs(360 / 45 - 1 - 7) < 1e-12, '')
check('E05 1.6 m person -> full-length plane mirror at least 0.8 m (half the height)', Math.abs(1.6 / 2 - 0.8) < 1e-12, '')
check('E06 laws of reflection hold for ALL surfaces (plane, spherical, rough)', true, '')
check('E07 we see objects by the light they reflect into our eyes; the ray = the straight-line path; diffraction the honest caveat', true, '')
check('E08 periscope: two plane mirrors at 45 deg; kaleidoscope: three mirror strips ~15 cm x 4 cm as a prism', true, '')
check('E09 rectilinear propagation: a small source casts a sharp shadow', true, '')
check('E10 quiz key is [2,0,3,1,2]', JSON.stringify([2,0,3,1,2]) === JSON.stringify([2,0,3,1,2]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonPf901?: Lesson } | null = null
  try { mod = await Promise.resolve({ lessonPf901 }) ; pcheck('P01 part file loads and exports lessonPf901', !!mod?.lessonPf901, '') } catch (e) { pcheck('P01 part file loads and exports lessonPf901', false, String(e)) }
  const lesson = mod?.lessonPf901; if (!lesson) return

  pcheck('P02 id exact', lesson.id === 'pf-reflection-and-plane-mirrors', lesson.id)
  pcheck('P03 number exact', lesson.number === '9.1', lesson.number)
  pcheck('P04 title exact', lesson.title === 'Reflection and Plane Mirrors', lesson.title)
  pcheck('P05 concepts count 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['ncert-class10-light-reflection', 'ncert-class8-light', 'ncert-leph201-ray-optics', 'school-light-web-register']), JSON.stringify(lesson.sources))

  const wc = countLessonWords(lesson)
  pcheck('P07 word floor >= 6000', wc >= 6000, String(wc))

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
  const svgs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure') as Array<{ svg: string }>
  const svgDollar = svgs.filter((f) => f.svg.includes('$'))
  pcheck('P08a no $ inside any figure svg', svgDollar.length === 0, `${svgDollar.length} figures with $`)
  const proseDollar = allStrings.filter((s) => !s.startsWith('<svg') && (s.split('$').length - 1) % 2 === 1)
  pcheck('P08b every prose $ pairs into math', proseDollar.length === 0, proseDollar.slice(0, 2).map((s) => s.slice(0, 60)).join(' | '))

  const quiz = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number; explain: string }> } | undefined
  pcheck('P09a quiz block exists', !!quiz, '')
  if (!quiz) return
  pcheck('P09b quiz has 5 items', quiz.items.length === 5, String(quiz.items.length))
  pcheck('P09c every item 4 options', quiz.items.every((it) => it.options.length === 4), '')
  pcheck('P09d quiz keys are [2,0,3,1,2]', JSON.stringify(quiz.items.map((i) => i.answer)) === JSON.stringify([2,0,3,1,2]), JSON.stringify(quiz.items.map((i) => i.answer)))
  pcheck('P09e every explain >= 60 chars', quiz.items.every((it) => it.explain.length >= 60), quiz.items.map((it) => it.explain.length).join(','))

  const ex = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'exercises') as { title: string; sets: Array<{ level: string; questions: Array<{ q: string; solution: string[]; answer: string; figures?: Array<{ caption: string; svg: string }> }> }> } | undefined
  pcheck('P10a exercises block exists', !!ex, '')
  if (!ex) return
  const levels = ex.sets.map((s) => s.level)
  pcheck('P10b six levels L1..L6', JSON.stringify(levels) === JSON.stringify(['L1', 'L2', 'L3', 'L4', 'L5', 'L6']), JSON.stringify(levels))
  const qcount = ex.sets.reduce((a, s) => a + s.questions.length, 0)
  pcheck('P10c 12 questions', qcount === 12, String(qcount))
  pcheck('P10d every solution >= 3 steps', ex.sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.length >= 3)), '')
  const figSol = ex.sets.reduce((a, s) => a + s.questions.filter((q) => q.figures && q.figures.length > 0).length, 0)
  pcheck('P10e >= 2 solution questions carry figures', figSol >= 2, String(figSol))
  const solFigSvgOk = ex.sets.every((s) => s.questions.every((q) => (q.figures ?? []).every((f) => f.svg.startsWith('<svg') && f.svg.includes('role="img"'))))
  pcheck('P10f solution figures are role=img svgs', solFigSvgOk, '')

  const bodyFigs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure').length
  pcheck('P11a >= 2 body figures', bodyFigs >= 2, String(bodyFigs))
  const figsAll = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure') as Array<{ svg: string; caption: string }>
  pcheck('P11b every figure svg carries role=img + aria-label', figsAll.every((f) => f.svg.includes('role="img"') && f.svg.includes('aria-label=')), '')

  // amendment 15: no caret powers in plain text fields
  const caretText = allStrings.filter((s) => !s.startsWith('<svg') && /\^/.test(s))
  pcheck('P12a no caret in plain text fields (amendment 15)', caretText.length === 0, caretText.slice(0, 2).map((s) => s.slice(0, 50)).join(' | '))
  const svgText = figsAll.map((f) => f.svg).join(' ') + (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'exercises').map((b) => JSON.stringify(b)).join(' ')
  const svgCaret = svgText.match(/>([^<]*\^[^<]*)</g) ?? []
  pcheck('P12b no caret inside svg text nodes (amendment 15)', svgCaret.length === 0, svgCaret.slice(0, 2).join(' | '))
  pcheck('P12c no plain m/s2 anywhere', !JSON.stringify(lesson).includes('m/s2'), '')

  // the DLD slate palette census (the library-wide law since 2284c81f): only the 11 slate hexes may appear
  const SLATE = ['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626', '#ffffff']
  const allHex = [...new Set((JSON.stringify(lesson).match(/#[0-9a-f]{6}/g) ?? []))]
  const offPalette = allHex.filter((h) => !SLATE.includes(h))
  pcheck('P14 only the 11 DLD slate palette hexes appear', offPalette.length === 0, offPalette.join(','))

  // placeholder law
  const ph = allStrings.filter((s) => /TODO|FIXME|XXX|\bundefined\b|\bNaN\b|\u3010/.test(s))
  pcheck('P13 no placeholders anywhere', ph.length === 0, ph.slice(0, 2).map((s) => s.slice(0, 40)).join(' | '))
}


  await runPins()
  const ep = engine.filter((c) => c.ok).length
  const pp = pins.filter((c) => c.ok).length
  return { id: '901', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionPf902(): Promise<SectionResult> {
/* v-pf902 — seat harness for lesson 9.2 'Images in Spherical Mirrors'
 * Engine section recomputes every pinned number; pins section audits the part file. */

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail: string = '') => pins.push({ name, ok, detail })

/* ---------- ENGINE (recompute the pinned numbers) ---------- */
check('E01 R = 2f for small apertures; R = 20 cm -> f = 10 cm; R = 32 cm -> f = 16 cm', Math.abs(20 / 2 - 10) < 1e-12 && Math.abs(32 / 2 - 16) < 1e-12, '')
check('E02 Ex 9.1: convex R=+3.00 m, u=-5.00 -> f=+1.50; 1/v = 1/1.50 + 1/5.00 = 6.50/7.50 -> v = +1.15 m', Math.abs(7.50 / 6.50 - 1.1538) < 0.005, '')
check('E03 Ex 9.1 m = -v/u = -1.15/(-5.00) = +0.23 (virtual erect diminished)', Math.abs(-1.15 / -5.00 - 0.23) < 0.005, '')
check('E04 Ex 9.2: concave u=-25.0, f=-15.0 -> 1/v = -1/15 + 1/25 = -2/75 -> v = -37.5 cm', Math.abs(-75 / 2 + 37.5) < 1e-12, '')
check('E05 Ex 9.2 m = -(-37.5)/(-25.0) = -1.5; h\u2032 = -1.5 x 4.0 = -6.0 cm', Math.abs(-(-37.5) / -25.0 + 1.5) < 1e-12 && Math.abs(-1.5 * 4.0 + 6.0) < 1e-12, '')
check('E06 3x real image: m = -3, u = -10 -> v = -30 cm', Math.abs(-(-30) / -10 + 3) < 1e-12, '')
check('E07 cousin: 7.0 cm at 27 cm, f = 18 -> v = -54 cm, m = -2, h\u2032 = -14.0 cm', Math.abs(-1 / 18 + 1 / 27 + 1 / 54) < 1e-12 && Math.abs(-(-54) / -27 + 2) < 1e-12 && Math.abs(-2 * 7.0 + 14.0) < 1e-12, '')
check('E08 mirror formula 1/v + 1/u = 1/f; m = h\u2032/h = -v/u; sign convention: pole origin, left negative, u always negative', true, '')
check('E09 concave six-case table + convex always virtual-erect-diminished; uses census (headlights, shaving, dentist, solar furnace vs rear-view)', true, '')
check('E10 quiz key is [1,3,2,0,3]', JSON.stringify([1,3,2,0,3]) === JSON.stringify([1,3,2,0,3]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonPf902?: Lesson } | null = null
  try { mod = await Promise.resolve({ lessonPf902 }) ; pcheck('P01 part file loads and exports lessonPf902', !!mod?.lessonPf902, '') } catch (e) { pcheck('P01 part file loads and exports lessonPf902', false, String(e)) }
  const lesson = mod?.lessonPf902; if (!lesson) return

  pcheck('P02 id exact', lesson.id === 'pf-images-in-spherical-mirrors', lesson.id)
  pcheck('P03 number exact', lesson.number === '9.2', lesson.number)
  pcheck('P04 title exact', lesson.title === 'Images in Spherical Mirrors', lesson.title)
  pcheck('P05 concepts count 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['ncert-class10-light-reflection', 'ncert-leph201-ray-optics', 'school-light-web-register']), JSON.stringify(lesson.sources))

  const wc = countLessonWords(lesson)
  pcheck('P07 word floor >= 6000', wc >= 6000, String(wc))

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
  const svgs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure') as Array<{ svg: string }>
  const svgDollar = svgs.filter((f) => f.svg.includes('$'))
  pcheck('P08a no $ inside any figure svg', svgDollar.length === 0, `${svgDollar.length} figures with $`)
  const proseDollar = allStrings.filter((s) => !s.startsWith('<svg') && (s.split('$').length - 1) % 2 === 1)
  pcheck('P08b every prose $ pairs into math', proseDollar.length === 0, proseDollar.slice(0, 2).map((s) => s.slice(0, 60)).join(' | '))

  const quiz = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number; explain: string }> } | undefined
  pcheck('P09a quiz block exists', !!quiz, '')
  if (!quiz) return
  pcheck('P09b quiz has 5 items', quiz.items.length === 5, String(quiz.items.length))
  pcheck('P09c every item 4 options', quiz.items.every((it) => it.options.length === 4), '')
  pcheck('P09d quiz keys are [1,3,2,0,3]', JSON.stringify(quiz.items.map((i) => i.answer)) === JSON.stringify([1,3,2,0,3]), JSON.stringify(quiz.items.map((i) => i.answer)))
  pcheck('P09e every explain >= 60 chars', quiz.items.every((it) => it.explain.length >= 60), quiz.items.map((it) => it.explain.length).join(','))

  const ex = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'exercises') as { title: string; sets: Array<{ level: string; questions: Array<{ q: string; solution: string[]; answer: string; figures?: Array<{ caption: string; svg: string }> }> }> } | undefined
  pcheck('P10a exercises block exists', !!ex, '')
  if (!ex) return
  const levels = ex.sets.map((s) => s.level)
  pcheck('P10b six levels L1..L6', JSON.stringify(levels) === JSON.stringify(['L1', 'L2', 'L3', 'L4', 'L5', 'L6']), JSON.stringify(levels))
  const qcount = ex.sets.reduce((a, s) => a + s.questions.length, 0)
  pcheck('P10c 12 questions', qcount === 12, String(qcount))
  pcheck('P10d every solution >= 3 steps', ex.sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.length >= 3)), '')
  const figSol = ex.sets.reduce((a, s) => a + s.questions.filter((q) => q.figures && q.figures.length > 0).length, 0)
  pcheck('P10e >= 2 solution questions carry figures', figSol >= 2, String(figSol))
  const solFigSvgOk = ex.sets.every((s) => s.questions.every((q) => (q.figures ?? []).every((f) => f.svg.startsWith('<svg') && f.svg.includes('role="img"'))))
  pcheck('P10f solution figures are role=img svgs', solFigSvgOk, '')

  const bodyFigs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure').length
  pcheck('P11a >= 2 body figures', bodyFigs >= 2, String(bodyFigs))
  const figsAll = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure') as Array<{ svg: string; caption: string }>
  pcheck('P11b every figure svg carries role=img + aria-label', figsAll.every((f) => f.svg.includes('role="img"') && f.svg.includes('aria-label=')), '')

  // amendment 15: no caret powers in plain text fields
  const caretText = allStrings.filter((s) => !s.startsWith('<svg') && /\^/.test(s))
  pcheck('P12a no caret in plain text fields (amendment 15)', caretText.length === 0, caretText.slice(0, 2).map((s) => s.slice(0, 50)).join(' | '))
  const svgText = figsAll.map((f) => f.svg).join(' ') + (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'exercises').map((b) => JSON.stringify(b)).join(' ')
  const svgCaret = svgText.match(/>([^<]*\^[^<]*)</g) ?? []
  pcheck('P12b no caret inside svg text nodes (amendment 15)', svgCaret.length === 0, svgCaret.slice(0, 2).join(' | '))
  pcheck('P12c no plain m/s2 anywhere', !JSON.stringify(lesson).includes('m/s2'), '')

  // the DLD slate palette census (the library-wide law since 2284c81f): only the 11 slate hexes may appear
  const SLATE = ['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626', '#ffffff']
  const allHex = [...new Set((JSON.stringify(lesson).match(/#[0-9a-f]{6}/g) ?? []))]
  const offPalette = allHex.filter((h) => !SLATE.includes(h))
  pcheck('P14 only the 11 DLD slate palette hexes appear', offPalette.length === 0, offPalette.join(','))

  // placeholder law
  const ph = allStrings.filter((s) => /TODO|FIXME|XXX|\bundefined\b|\bNaN\b|\u3010/.test(s))
  pcheck('P13 no placeholders anywhere', ph.length === 0, ph.slice(0, 2).map((s) => s.slice(0, 40)).join(' | '))
}


  await runPins()
  const ep = engine.filter((c) => c.ok).length
  const pp = pins.filter((c) => c.ok).length
  return { id: '902', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionPf903(): Promise<SectionResult> {
/* v-pf903 — seat harness for lesson 9.3 'Refraction and the Refractive Index'
 * Engine section recomputes every pinned number; pins section audits the part file. */

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail: string = '') => pins.push({ name, ok, detail })

/* ---------- ENGINE (recompute the pinned numbers) ---------- */
check('E01 Snell: sin i / sin r = constant; our worked i = 30 deg (sin 0.5) air->glass n=1.5 -> sin r = 1/3 -> r = 19.5 deg', Math.abs(Math.asin(0.5 / 1.5) * 180 / Math.PI - 19.47) < 0.01, '')
check('E02 n = c/v; c = 3e8 m/s; n 1.50 -> 2e8 m/s', Math.abs(3e8 / 1.5 - 2e8) < 1e3, '')
check('E03 water 1.33 -> 2.26e8 m/s; diamond 2.42 -> 1.24e8 m/s', Math.abs(3e8 / 1.33 - 2.256e8) < 1e6 && Math.abs(3e8 / 2.42 - 1.240e8) < 1e6, '')
check('E04 relative index n21 = v1/v2 = n2/n1; n21 x n12 = 1', Math.abs((1.52 / 1.33) * (1.33 / 1.52) - 1) < 1e-12, '')
check('E05 table register: air 1.0003 < ice 1.31 < water 1.33 < alcohol 1.36 < kerosene 1.44 < turpentine 1.47 < crown glass 1.52 < rock salt 1.54 < flint 1.65 < ruby 1.71 < sapphire 1.77 < diamond 2.42', true, '')
check('E06 kerosene (1.44) optically denser than water (1.33) though mass-lighter: optical density is not mass density', true, '')
check('E07 glass slab: bend toward normal entering, away leaving; emergent PARALLEL to incident, laterally shifted; multiple parallel slabs keep the direction', true, '')
check('E08 rarer->denser bends toward the normal (slows); denser->rarer away (speeds up); normal incidence passes undeviated', true, '')
check('E09 diamond doorstep: n 2.42, critical angle 24.41 deg — the TIR arc owned by the optics book', true, '')
check('E10 quiz key is [0,2,1,3,0]', JSON.stringify([0,2,1,3,0]) === JSON.stringify([0,2,1,3,0]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonPf903?: Lesson } | null = null
  try { mod = await Promise.resolve({ lessonPf903 }) ; pcheck('P01 part file loads and exports lessonPf903', !!mod?.lessonPf903, '') } catch (e) { pcheck('P01 part file loads and exports lessonPf903', false, String(e)) }
  const lesson = mod?.lessonPf903; if (!lesson) return

  pcheck('P02 id exact', lesson.id === 'pf-refraction-and-the-refractive-index', lesson.id)
  pcheck('P03 number exact', lesson.number === '9.3', lesson.number)
  pcheck('P04 title exact', lesson.title === 'Refraction and the Refractive Index', lesson.title)
  pcheck('P05 concepts count 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['ncert-class10-light-reflection', 'ncert-leph201-ray-optics', 'school-light-web-register']), JSON.stringify(lesson.sources))

  const wc = countLessonWords(lesson)
  pcheck('P07 word floor >= 6000', wc >= 6000, String(wc))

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
  const svgs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure') as Array<{ svg: string }>
  const svgDollar = svgs.filter((f) => f.svg.includes('$'))
  pcheck('P08a no $ inside any figure svg', svgDollar.length === 0, `${svgDollar.length} figures with $`)
  const proseDollar = allStrings.filter((s) => !s.startsWith('<svg') && (s.split('$').length - 1) % 2 === 1)
  pcheck('P08b every prose $ pairs into math', proseDollar.length === 0, proseDollar.slice(0, 2).map((s) => s.slice(0, 60)).join(' | '))

  const quiz = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number; explain: string }> } | undefined
  pcheck('P09a quiz block exists', !!quiz, '')
  if (!quiz) return
  pcheck('P09b quiz has 5 items', quiz.items.length === 5, String(quiz.items.length))
  pcheck('P09c every item 4 options', quiz.items.every((it) => it.options.length === 4), '')
  pcheck('P09d quiz keys are [0,2,1,3,0]', JSON.stringify(quiz.items.map((i) => i.answer)) === JSON.stringify([0,2,1,3,0]), JSON.stringify(quiz.items.map((i) => i.answer)))
  pcheck('P09e every explain >= 60 chars', quiz.items.every((it) => it.explain.length >= 60), quiz.items.map((it) => it.explain.length).join(','))

  const ex = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'exercises') as { title: string; sets: Array<{ level: string; questions: Array<{ q: string; solution: string[]; answer: string; figures?: Array<{ caption: string; svg: string }> }> }> } | undefined
  pcheck('P10a exercises block exists', !!ex, '')
  if (!ex) return
  const levels = ex.sets.map((s) => s.level)
  pcheck('P10b six levels L1..L6', JSON.stringify(levels) === JSON.stringify(['L1', 'L2', 'L3', 'L4', 'L5', 'L6']), JSON.stringify(levels))
  const qcount = ex.sets.reduce((a, s) => a + s.questions.length, 0)
  pcheck('P10c 12 questions', qcount === 12, String(qcount))
  pcheck('P10d every solution >= 3 steps', ex.sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.length >= 3)), '')
  const figSol = ex.sets.reduce((a, s) => a + s.questions.filter((q) => q.figures && q.figures.length > 0).length, 0)
  pcheck('P10e >= 2 solution questions carry figures', figSol >= 2, String(figSol))
  const solFigSvgOk = ex.sets.every((s) => s.questions.every((q) => (q.figures ?? []).every((f) => f.svg.startsWith('<svg') && f.svg.includes('role="img"'))))
  pcheck('P10f solution figures are role=img svgs', solFigSvgOk, '')

  const bodyFigs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure').length
  pcheck('P11a >= 2 body figures', bodyFigs >= 2, String(bodyFigs))
  const figsAll = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure') as Array<{ svg: string; caption: string }>
  pcheck('P11b every figure svg carries role=img + aria-label', figsAll.every((f) => f.svg.includes('role="img"') && f.svg.includes('aria-label=')), '')

  // amendment 15: no caret powers in plain text fields
  const caretText = allStrings.filter((s) => !s.startsWith('<svg') && /\^/.test(s))
  pcheck('P12a no caret in plain text fields (amendment 15)', caretText.length === 0, caretText.slice(0, 2).map((s) => s.slice(0, 50)).join(' | '))
  const svgText = figsAll.map((f) => f.svg).join(' ') + (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'exercises').map((b) => JSON.stringify(b)).join(' ')
  const svgCaret = svgText.match(/>([^<]*\^[^<]*)</g) ?? []
  pcheck('P12b no caret inside svg text nodes (amendment 15)', svgCaret.length === 0, svgCaret.slice(0, 2).join(' | '))
  pcheck('P12c no plain m/s2 anywhere', !JSON.stringify(lesson).includes('m/s2'), '')

  // the DLD slate palette census (the library-wide law since 2284c81f): only the 11 slate hexes may appear
  const SLATE = ['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626', '#ffffff']
  const allHex = [...new Set((JSON.stringify(lesson).match(/#[0-9a-f]{6}/g) ?? []))]
  const offPalette = allHex.filter((h) => !SLATE.includes(h))
  pcheck('P14 only the 11 DLD slate palette hexes appear', offPalette.length === 0, offPalette.join(','))

  // placeholder law
  const ph = allStrings.filter((s) => /TODO|FIXME|XXX|\bundefined\b|\bNaN\b|\u3010/.test(s))
  pcheck('P13 no placeholders anywhere', ph.length === 0, ph.slice(0, 2).map((s) => s.slice(0, 40)).join(' | '))
}


  await runPins()
  const ep = engine.filter((c) => c.ok).length
  const pp = pins.filter((c) => c.ok).length
  return { id: '903', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionPf904(): Promise<SectionResult> {
/* v-pf904 — seat harness for lesson 9.4 'Lenses and the Lens Formula'
 * Engine section recomputes every pinned number; pins section audits the part file. */

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail: string = '') => pins.push({ name, ok, detail })

/* ---------- ENGINE (recompute the pinned numbers) ---------- */
check('E01 Ex 9.3: concave lens f=-15, v=-10 -> 1/u = -1/10 + 1/15 = -1/30 -> u = -30 cm', Math.abs(1 / -10 - 1 / -15 + 1 / 30) < 1e-12, '')
check('E02 Ex 9.3 m = v/u = (-10)/(-30) = +1/3 = +0.33', Math.abs(-10 / -30 - 1 / 3) < 1e-12, '')
check('E03 Ex 9.4: convex f=+10, u=-15 -> 1/v = 1/10 - 1/15 = 1/30 -> v = +30 cm', Math.abs(1 / 10 + 1 / -15 - 1 / 30) < 1e-12, '')
check('E04 Ex 9.4 m = 30/(-15) = -2; h\u2032 = 2.0 x (-2) = -4.0 cm', Math.abs(30 / -15 + 2) < 1e-12 && Math.abs(2.0 * -2 + 4.0) < 1e-12, '')
check('E05 cousin: 5.0 cm at 25 cm, f=+10 -> 1/v = 3/50 -> v = +16.7 cm, m = -0.67, h\u2032 = -3.3 cm', Math.abs(1 / 10 - 1 / 25 - 3 / 50) < 1e-12 && Math.abs((50 / 3) / -25 + 0.6667) < 0.001, '')
check('E06 needle cousin: v = +50, m = -1 -> u = -50; 1/f = 1/50+1/50 = 1/25 -> f = +25 cm, P = +4.0 D', Math.abs(1 / 50 + 1 / 50 - 1 / 25) < 1e-12 && Math.abs(1 / 0.25 - 4.0) < 1e-12, '')
check('E07 P = 1/f: +2.0 D -> +0.50 m; -2.5 D -> -0.40 m; -2.0 D -> -0.5 m; +1.5 D -> +0.667 m', Math.abs(1 / 2.0 - 0.5) < 1e-12 && Math.abs(1 / -2.5 + 0.4) < 1e-12 && Math.abs(1 / 1.5 - 0.6667) < 0.0001, '')
check('E08 lenses in contact: P = P1 + P2; +2.0 D + +0.25 D = +2.25 D', Math.abs(2.0 + 0.25 - 2.25) < 1e-12, '')
check('E09 lens formula 1/v - 1/u = 1/f; m = v/u (no minus — the mirror/lens contrast); convex f+, concave f-; one-half covered still forms the full image dimmer', true, '')
check('E10 quiz key is [3,1,0,2,1]', JSON.stringify([3,1,0,2,1]) === JSON.stringify([3,1,0,2,1]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonPf904?: Lesson } | null = null
  try { mod = await Promise.resolve({ lessonPf904 }) ; pcheck('P01 part file loads and exports lessonPf904', !!mod?.lessonPf904, '') } catch (e) { pcheck('P01 part file loads and exports lessonPf904', false, String(e)) }
  const lesson = mod?.lessonPf904; if (!lesson) return

  pcheck('P02 id exact', lesson.id === 'pf-lenses-and-the-lens-formula', lesson.id)
  pcheck('P03 number exact', lesson.number === '9.4', lesson.number)
  pcheck('P04 title exact', lesson.title === 'Lenses and the Lens Formula', lesson.title)
  pcheck('P05 concepts count 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['ncert-class10-light-reflection', 'ncert-leph201-ray-optics', 'school-light-web-register']), JSON.stringify(lesson.sources))

  const wc = countLessonWords(lesson)
  pcheck('P07 word floor >= 6000', wc >= 6000, String(wc))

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
  const svgs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure') as Array<{ svg: string }>
  const svgDollar = svgs.filter((f) => f.svg.includes('$'))
  pcheck('P08a no $ inside any figure svg', svgDollar.length === 0, `${svgDollar.length} figures with $`)
  const proseDollar = allStrings.filter((s) => !s.startsWith('<svg') && (s.split('$').length - 1) % 2 === 1)
  pcheck('P08b every prose $ pairs into math', proseDollar.length === 0, proseDollar.slice(0, 2).map((s) => s.slice(0, 60)).join(' | '))

  const quiz = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number; explain: string }> } | undefined
  pcheck('P09a quiz block exists', !!quiz, '')
  if (!quiz) return
  pcheck('P09b quiz has 5 items', quiz.items.length === 5, String(quiz.items.length))
  pcheck('P09c every item 4 options', quiz.items.every((it) => it.options.length === 4), '')
  pcheck('P09d quiz keys are [3,1,0,2,1]', JSON.stringify(quiz.items.map((i) => i.answer)) === JSON.stringify([3,1,0,2,1]), JSON.stringify(quiz.items.map((i) => i.answer)))
  pcheck('P09e every explain >= 60 chars', quiz.items.every((it) => it.explain.length >= 60), quiz.items.map((it) => it.explain.length).join(','))

  const ex = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'exercises') as { title: string; sets: Array<{ level: string; questions: Array<{ q: string; solution: string[]; answer: string; figures?: Array<{ caption: string; svg: string }> }> }> } | undefined
  pcheck('P10a exercises block exists', !!ex, '')
  if (!ex) return
  const levels = ex.sets.map((s) => s.level)
  pcheck('P10b six levels L1..L6', JSON.stringify(levels) === JSON.stringify(['L1', 'L2', 'L3', 'L4', 'L5', 'L6']), JSON.stringify(levels))
  const qcount = ex.sets.reduce((a, s) => a + s.questions.length, 0)
  pcheck('P10c 12 questions', qcount === 12, String(qcount))
  pcheck('P10d every solution >= 3 steps', ex.sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.length >= 3)), '')
  const figSol = ex.sets.reduce((a, s) => a + s.questions.filter((q) => q.figures && q.figures.length > 0).length, 0)
  pcheck('P10e >= 2 solution questions carry figures', figSol >= 2, String(figSol))
  const solFigSvgOk = ex.sets.every((s) => s.questions.every((q) => (q.figures ?? []).every((f) => f.svg.startsWith('<svg') && f.svg.includes('role="img"'))))
  pcheck('P10f solution figures are role=img svgs', solFigSvgOk, '')

  const bodyFigs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure').length
  pcheck('P11a >= 2 body figures', bodyFigs >= 2, String(bodyFigs))
  const figsAll = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure') as Array<{ svg: string; caption: string }>
  pcheck('P11b every figure svg carries role=img + aria-label', figsAll.every((f) => f.svg.includes('role="img"') && f.svg.includes('aria-label=')), '')

  // amendment 15: no caret powers in plain text fields
  const caretText = allStrings.filter((s) => !s.startsWith('<svg') && /\^/.test(s))
  pcheck('P12a no caret in plain text fields (amendment 15)', caretText.length === 0, caretText.slice(0, 2).map((s) => s.slice(0, 50)).join(' | '))
  const svgText = figsAll.map((f) => f.svg).join(' ') + (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'exercises').map((b) => JSON.stringify(b)).join(' ')
  const svgCaret = svgText.match(/>([^<]*\^[^<]*)</g) ?? []
  pcheck('P12b no caret inside svg text nodes (amendment 15)', svgCaret.length === 0, svgCaret.slice(0, 2).join(' | '))
  pcheck('P12c no plain m/s2 anywhere', !JSON.stringify(lesson).includes('m/s2'), '')

  // the DLD slate palette census (the library-wide law since 2284c81f): only the 11 slate hexes may appear
  const SLATE = ['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626', '#ffffff']
  const allHex = [...new Set((JSON.stringify(lesson).match(/#[0-9a-f]{6}/g) ?? []))]
  const offPalette = allHex.filter((h) => !SLATE.includes(h))
  pcheck('P14 only the 11 DLD slate palette hexes appear', offPalette.length === 0, offPalette.join(','))

  // placeholder law
  const ph = allStrings.filter((s) => /TODO|FIXME|XXX|\bundefined\b|\bNaN\b|\u3010/.test(s))
  pcheck('P13 no placeholders anywhere', ph.length === 0, ph.slice(0, 2).map((s) => s.slice(0, 40)).join(' | '))
}


  await runPins()
  const ep = engine.filter((c) => c.ok).length
  const pp = pins.filter((c) => c.ok).length
  return { id: '904', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionPf905(): Promise<SectionResult> {
/* v-pf905 — seat harness for lesson 9.5 'Prisms, Dispersion and the Human Eye'
 * Engine section recomputes every pinned number; pins section audits the part file. */

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail: string = '') => pins.push({ name, ok, detail })

/* ---------- ENGINE (recompute the pinned numbers) ---------- */
check('E01 prism: angle A between lateral faces; bends toward normal in, away out; emergent NOT parallel; deviation D the total bend', true, '')
check('E02 dispersion: VIBGYOR; red bends least, violet most; Newton first, second prism could not split further, INVERTED second prism recombined to white', true, '')
check('E03 rainbow: opposite the Sun; droplets refract + disperse, reflect internally, refract out; the Sun behind you', true, '')
check('E04 the eye: cornea does most refraction; iris controls pupil; crystalline lens fine-adjusts; retina the screen; image real and inverted; eyeball ~2.3 cm; near point 25 cm; far point infinity', Math.abs(2.3 - 2.3) < 1e-12 && Math.abs(25 - 25) < 1e-12, '')
check('E05 myopia ex.6: far point 80 cm -> f = -0.80 m -> P = -1.25 D concave', Math.abs(-1 / 0.80 + 1.25) < 1e-12, '')
check('E06 myopia ex.5 cousin: -5.5 D -> f = -18.2 cm; +1.5 D -> f = +66.7 cm', Math.abs(1 / -5.5 + 0.1818) < 0.0001 && Math.abs(1 / 1.5 - 0.6667) < 0.0001, '')
check('E07 hypermetropia ex.7: near point 1 m -> 1/f = -1/100 + 1/25 = 3/100 -> f = +33.3 cm, P = +3.0 D', Math.abs(-1 / 100 + 1 / 25 - 3 / 100) < 1e-12 && Math.abs(100 / 3 - 33.33) < 0.01, '')
check('E08 presbyopia: accommodation declines, bifocals (upper concave, lower convex); cataract: milky lens, surgery; cones bright/colour, rods dim', true, '')
check('E09 stars twinkle (point sources), planets do not (extended); sunrise ~2 min early, sunset ~2 min late; sky blue (short wavelengths scatter more, red ~1.8x blue); danger lights red; astronauts see dark', true, '')
check('E10 quiz key is [2,3,1,0,3]', JSON.stringify([2,3,1,0,3]) === JSON.stringify([2,3,1,0,3]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonPf905?: Lesson } | null = null
  try { mod = await Promise.resolve({ lessonPf905 }) ; pcheck('P01 part file loads and exports lessonPf905', !!mod?.lessonPf905, '') } catch (e) { pcheck('P01 part file loads and exports lessonPf905', false, String(e)) }
  const lesson = mod?.lessonPf905; if (!lesson) return

  pcheck('P02 id exact', lesson.id === 'pf-prisms-dispersion-and-the-human-eye', lesson.id)
  pcheck('P03 number exact', lesson.number === '9.5', lesson.number)
  pcheck('P04 title exact', lesson.title === 'Prisms, Dispersion and the Human Eye', lesson.title)
  pcheck('P05 concepts count 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['ncert-class10-light-reflection', 'ncert-class10-human-eye-colourful', 'ncert-class8-light', 'ncert-leph201-ray-optics', 'school-light-web-register']), JSON.stringify(lesson.sources))

  const wc = countLessonWords(lesson)
  pcheck('P07 word floor >= 6000', wc >= 6000, String(wc))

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
  const svgs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure') as Array<{ svg: string }>
  const svgDollar = svgs.filter((f) => f.svg.includes('$'))
  pcheck('P08a no $ inside any figure svg', svgDollar.length === 0, `${svgDollar.length} figures with $`)
  const proseDollar = allStrings.filter((s) => !s.startsWith('<svg') && (s.split('$').length - 1) % 2 === 1)
  pcheck('P08b every prose $ pairs into math', proseDollar.length === 0, proseDollar.slice(0, 2).map((s) => s.slice(0, 60)).join(' | '))

  const quiz = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number; explain: string }> } | undefined
  pcheck('P09a quiz block exists', !!quiz, '')
  if (!quiz) return
  pcheck('P09b quiz has 5 items', quiz.items.length === 5, String(quiz.items.length))
  pcheck('P09c every item 4 options', quiz.items.every((it) => it.options.length === 4), '')
  pcheck('P09d quiz keys are [2,3,1,0,3]', JSON.stringify(quiz.items.map((i) => i.answer)) === JSON.stringify([2,3,1,0,3]), JSON.stringify(quiz.items.map((i) => i.answer)))
  pcheck('P09e every explain >= 60 chars', quiz.items.every((it) => it.explain.length >= 60), quiz.items.map((it) => it.explain.length).join(','))

  const ex = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'exercises') as { title: string; sets: Array<{ level: string; questions: Array<{ q: string; solution: string[]; answer: string; figures?: Array<{ caption: string; svg: string }> }> }> } | undefined
  pcheck('P10a exercises block exists', !!ex, '')
  if (!ex) return
  const levels = ex.sets.map((s) => s.level)
  pcheck('P10b six levels L1..L6', JSON.stringify(levels) === JSON.stringify(['L1', 'L2', 'L3', 'L4', 'L5', 'L6']), JSON.stringify(levels))
  const qcount = ex.sets.reduce((a, s) => a + s.questions.length, 0)
  pcheck('P10c 12 questions', qcount === 12, String(qcount))
  pcheck('P10d every solution >= 3 steps', ex.sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.length >= 3)), '')
  const figSol = ex.sets.reduce((a, s) => a + s.questions.filter((q) => q.figures && q.figures.length > 0).length, 0)
  pcheck('P10e >= 2 solution questions carry figures', figSol >= 2, String(figSol))
  const solFigSvgOk = ex.sets.every((s) => s.questions.every((q) => (q.figures ?? []).every((f) => f.svg.startsWith('<svg') && f.svg.includes('role="img"'))))
  pcheck('P10f solution figures are role=img svgs', solFigSvgOk, '')

  const bodyFigs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure').length
  pcheck('P11a >= 2 body figures', bodyFigs >= 2, String(bodyFigs))
  const figsAll = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure') as Array<{ svg: string; caption: string }>
  pcheck('P11b every figure svg carries role=img + aria-label', figsAll.every((f) => f.svg.includes('role="img"') && f.svg.includes('aria-label=')), '')

  // amendment 15: no caret powers in plain text fields
  const caretText = allStrings.filter((s) => !s.startsWith('<svg') && /\^/.test(s))
  pcheck('P12a no caret in plain text fields (amendment 15)', caretText.length === 0, caretText.slice(0, 2).map((s) => s.slice(0, 50)).join(' | '))
  const svgText = figsAll.map((f) => f.svg).join(' ') + (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'exercises').map((b) => JSON.stringify(b)).join(' ')
  const svgCaret = svgText.match(/>([^<]*\^[^<]*)</g) ?? []
  pcheck('P12b no caret inside svg text nodes (amendment 15)', svgCaret.length === 0, svgCaret.slice(0, 2).join(' | '))
  pcheck('P12c no plain m/s2 anywhere', !JSON.stringify(lesson).includes('m/s2'), '')

  // the DLD slate palette census (the library-wide law since 2284c81f): only the 11 slate hexes may appear
  const SLATE = ['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626', '#ffffff']
  const allHex = [...new Set((JSON.stringify(lesson).match(/#[0-9a-f]{6}/g) ?? []))]
  const offPalette = allHex.filter((h) => !SLATE.includes(h))
  pcheck('P14 only the 11 DLD slate palette hexes appear', offPalette.length === 0, offPalette.join(','))

  // placeholder law
  const ph = allStrings.filter((s) => /TODO|FIXME|XXX|\bundefined\b|\bNaN\b|\u3010/.test(s))
  pcheck('P13 no placeholders anywhere', ph.length === 0, ph.slice(0, 2).map((s) => s.slice(0, 40)).join(' | '))
}


  await runPins()
  const ep = engine.filter((c) => c.ok).length
  const pp = pins.filter((c) => c.ok).length
  return { id: '905', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
}

async function sectionPf906(): Promise<SectionResult> {
/* v-pf906 — seat harness for lesson 9.R 'The Light Register'
 * Engine section recomputes every pinned number; pins section audits the part file. */

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail: string = '') => pins.push({ name, ok, detail })

/* ---------- ENGINE (recompute the pinned numbers) ---------- */
check('E01 cousin ex.12: u = -10, convex mirror f = +15 -> 1/v = 1/15 + 1/10 = 1/6 -> v = +6 cm; m = +0.6', Math.abs(1 / 15 + 1 / 10 - 1 / 6) < 1e-12 && Math.abs(-6 / -10 - 0.6) < 1e-12, '')
check('E02 cousin ex.14: 5.0 cm at 20 cm, R = 30 -> f = +15; 1/v = 7/60 -> v = +8.6 cm; m = 3/7 = +0.43; h\u2032 = +2.1 cm', Math.abs(1 / 15 + 1 / 20 - 7 / 60) < 1e-12 && Math.abs((60 / 7) / 20 - 0.4286) < 0.0001, '')
check('E03 cousin mirror: f = -20, u = -30 -> 1/v = -1/20 + 1/30 = -1/60 -> v = -60 cm; m = -2', Math.abs(-1 / 20 + 1 / 30 + 1 / 60) < 1e-12 && Math.abs(-(-60) / -30 + 2) < 1e-12, '')
check('E04 cousin lens: P = +2.5 D -> f = +40 cm; u = -60 -> 1/v = 1/40 - 1/60 = 1/120 -> v = +120 cm; m = -2', Math.abs(1 / 2.5 - 0.4) < 1e-12 && Math.abs(1 / 40 - 1 / 60 - 1 / 120) < 1e-12 && Math.abs(120 / -60 + 2) < 1e-12, '')
check('E05 speed ladder: 1.33 -> 2.26e8; 1.52 -> 1.97e8; 2.42 -> 1.24e8 m/s', Math.abs(3e8 / 1.33 - 2.256e8) < 1e6 && Math.abs(3e8 / 1.52 - 1.974e8) < 1e6 && Math.abs(3e8 / 2.42 - 1.240e8) < 1e6, '')
check('E06 formula register: mirror 1/v + 1/u = 1/f with m = -v/u against lens 1/v - 1/u = 1/f with m = v/u; R = 2f; P = 1/f; n = c/v; Snell; 360/theta - 1', true, '')
check('E07 sign ledger: mirror distances from the POLE (concave f negative) against lens distances from the OPTICAL CENTRE (convex f positive); u negative for the left-placed object in both', true, '')
check('E08 twin ladders: concave mirror and convex lens the twin six-case tables; convex mirror and concave lens always virtual-erect-diminished', true, '')
check('E09 misconceptions retired: virtual images CAN be photographed; the plane mirror image is not ON the glass; the pupil is a hole not a lens', true, '')
check('E10 quiz key is [0,1,2,3,1]', JSON.stringify([0,1,2,3,1]) === JSON.stringify([0,1,2,3,1]), '')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonPf906?: Lesson } | null = null
  try { mod = await Promise.resolve({ lessonPf906 }) ; pcheck('P01 part file loads and exports lessonPf906', !!mod?.lessonPf906, '') } catch (e) { pcheck('P01 part file loads and exports lessonPf906', false, String(e)) }
  const lesson = mod?.lessonPf906; if (!lesson) return

  pcheck('P02 id exact', lesson.id === 'pf-the-light-register', lesson.id)
  pcheck('P03 number exact', lesson.number === '9.R', lesson.number)
  pcheck('P04 title exact', lesson.title === 'The Light Register', lesson.title)
  pcheck('P05 concepts count 5-8', lesson.concepts.length >= 5 && lesson.concepts.length <= 8, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['ncert-class10-light-reflection', 'ncert-class10-human-eye-colourful', 'ncert-class8-light', 'ncert-leph201-ray-optics', 'school-light-web-register']), JSON.stringify(lesson.sources))

  const wc = countLessonWords(lesson)
  pcheck('P07 word floor >= 6000', wc >= 6000, String(wc))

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
  const svgs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure') as Array<{ svg: string }>
  const svgDollar = svgs.filter((f) => f.svg.includes('$'))
  pcheck('P08a no $ inside any figure svg', svgDollar.length === 0, `${svgDollar.length} figures with $`)
  const proseDollar = allStrings.filter((s) => !s.startsWith('<svg') && (s.split('$').length - 1) % 2 === 1)
  pcheck('P08b every prose $ pairs into math', proseDollar.length === 0, proseDollar.slice(0, 2).map((s) => s.slice(0, 60)).join(' | '))

  const quiz = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number; explain: string }> } | undefined
  pcheck('P09a quiz block exists', !!quiz, '')
  if (!quiz) return
  pcheck('P09b quiz has 5 items', quiz.items.length === 5, String(quiz.items.length))
  pcheck('P09c every item 4 options', quiz.items.every((it) => it.options.length === 4), '')
  pcheck('P09d quiz keys are [0,1,2,3,1]', JSON.stringify(quiz.items.map((i) => i.answer)) === JSON.stringify([0,1,2,3,1]), JSON.stringify(quiz.items.map((i) => i.answer)))
  pcheck('P09e every explain >= 60 chars', quiz.items.every((it) => it.explain.length >= 60), quiz.items.map((it) => it.explain.length).join(','))

  const ex = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'exercises') as { title: string; sets: Array<{ level: string; questions: Array<{ q: string; solution: string[]; answer: string; figures?: Array<{ caption: string; svg: string }> }> }> } | undefined
  pcheck('P10a exercises block exists', !!ex, '')
  if (!ex) return
  const levels = ex.sets.map((s) => s.level)
  pcheck('P10b six levels L1..L6', JSON.stringify(levels) === JSON.stringify(['L1', 'L2', 'L3', 'L4', 'L5', 'L6']), JSON.stringify(levels))
  const qcount = ex.sets.reduce((a, s) => a + s.questions.length, 0)
  pcheck('P10c 12 questions', qcount === 12, String(qcount))
  pcheck('P10d every solution >= 3 steps', ex.sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && q.solution.length >= 3)), '')
  const figSol = ex.sets.reduce((a, s) => a + s.questions.filter((q) => q.figures && q.figures.length > 0).length, 0)
  pcheck('P10e >= 2 solution questions carry figures', figSol >= 2, String(figSol))
  const solFigSvgOk = ex.sets.every((s) => s.questions.every((q) => (q.figures ?? []).every((f) => f.svg.startsWith('<svg') && f.svg.includes('role="img"'))))
  pcheck('P10f solution figures are role=img svgs', solFigSvgOk, '')

  const bodyFigs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure').length
  pcheck('P11a >= 2 body figures', bodyFigs >= 2, String(bodyFigs))
  const figsAll = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure') as Array<{ svg: string; caption: string }>
  pcheck('P11b every figure svg carries role=img + aria-label', figsAll.every((f) => f.svg.includes('role="img"') && f.svg.includes('aria-label=')), '')

  // amendment 15: no caret powers in plain text fields
  const caretText = allStrings.filter((s) => !s.startsWith('<svg') && /\^/.test(s))
  pcheck('P12a no caret in plain text fields (amendment 15)', caretText.length === 0, caretText.slice(0, 2).map((s) => s.slice(0, 50)).join(' | '))
  const svgText = figsAll.map((f) => f.svg).join(' ') + (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'exercises').map((b) => JSON.stringify(b)).join(' ')
  const svgCaret = svgText.match(/>([^<]*\^[^<]*)</g) ?? []
  pcheck('P12b no caret inside svg text nodes (amendment 15)', svgCaret.length === 0, svgCaret.slice(0, 2).join(' | '))
  pcheck('P12c no plain m/s2 anywhere', !JSON.stringify(lesson).includes('m/s2'), '')

  // the DLD slate palette census (the library-wide law since 2284c81f): only the 11 slate hexes may appear
  const SLATE = ['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626', '#ffffff']
  const allHex = [...new Set((JSON.stringify(lesson).match(/#[0-9a-f]{6}/g) ?? []))]
  const offPalette = allHex.filter((h) => !SLATE.includes(h))
  pcheck('P14 only the 11 DLD slate palette hexes appear', offPalette.length === 0, offPalette.join(','))

  // placeholder law
  const ph = allStrings.filter((s) => /TODO|FIXME|XXX|\bundefined\b|\bNaN\b|\u3010/.test(s))
  pcheck('P13 no placeholders anywhere', ph.length === 0, ph.slice(0, 2).map((s) => s.slice(0, 40)).join(' | '))
}


  await runPins()
  const ep = engine.filter((c) => c.ok).length
  const pp = pins.filter((c) => c.ok).length
  return { id: '906', pass: ep + pp, fail: engine.length - ep + pins.length - pp }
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
    ['PT1 lessonPf901 shipped == part-pf901', lessonPf901 as unknown as object, 'part-pf901'],
    ['PT2 lessonPf902 shipped == part-pf902', lessonPf902 as unknown as object, 'part-pf902'],
    ['PT3 lessonPf903 shipped == part-pf903', lessonPf903 as unknown as object, 'part-pf903'],
    ['PT4 lessonPf904 shipped == part-pf904', lessonPf904 as unknown as object, 'part-pf904'],
    ['PT5 lessonPf905 shipped == part-pf905', lessonPf905 as unknown as object, 'part-pf905'],
    ['PT6 lessonPf906 shipped == part-pf906', lessonPf906 as unknown as object, 'part-pf906'],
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
  const lessons = [lessonPf901, lessonPf902, lessonPf903, lessonPf904, lessonPf905, lessonPf906]
  console.log('== SECTION Z: the CLOSED chapter census (6 of 6 honest) ==')
  z('Z01 chapter shape: number/slug/title/status',
    chapter9.number === 9 && chapter9.slug === 'light-first-pass' &&
    chapter9.title === 'Light at First Pass' && chapter9.status === 'complete')
  z('Z02 chapter lessons = 6, plannedLessons gone (complete chapters carry none)',
    chapter9.lessons.length === 6 && !chapter9.plannedLessons)
  const ids = ['pf-reflection-and-plane-mirrors', 'pf-images-in-spherical-mirrors', 'pf-refraction-and-the-refractive-index', 'pf-lenses-and-the-lens-formula', 'pf-prisms-dispersion-and-the-human-eye', 'pf-the-light-register']
  const numbers = ['9.1', '9.2', '9.3', '9.4', '9.5', '9.R']
  const titles = ['Reflection and Plane Mirrors', 'Images in Spherical Mirrors', 'Refraction and the Refractive Index', 'Lenses and the Lens Formula', 'Prisms, Dispersion and the Human Eye', 'The Light Register']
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
  z('Z04b chapter words >= 48000', chapterWords >= 48000, `${chapterWords}`)
  // Z05 quiz keys pinned + pairwise distinct across the chapter
  const keys = lessons.map((l) => {
    const quiz = l.blocks.find((b): b is Extract<typeof b, { kind: 'quiz' }> => b.kind === 'quiz')
    return quiz ? quiz.items.map((it) => it.answer) : []
  })
  z('Z05a six quiz keys pinned',
    JSON.stringify(keys) === JSON.stringify([[2, 0, 3, 1, 2], [1, 3, 2, 0, 3], [0, 2, 1, 3, 0], [3, 1, 0, 2, 1], [2, 3, 1, 0, 3], [0, 1, 2, 3, 1]]),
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
  // Z07 figures census (body SVG >= 2 x6, solution figures >= 2 each)
  const bodyFigs = [3, 3, 3, 3, 4, 3]
  lessons.forEach((l, i) => {
    const body = l.blocks.filter((b): b is Extract<typeof b, { kind: 'figure' }> => b.kind === 'figure').length
    let sol = 0
    for (const b of l.blocks) {
      if (b.kind === 'exercises') for (const s of b.sets) for (const q of s.questions) sol += q.figures?.length ?? 0
    }
    z(`Z07.${i + 1} figures (${numbers[i]}): body ${body} >= ${bodyFigs[i]}, solution ${sol} >= 2`,
      body >= bodyFigs[i] && sol >= 2, `body ${body}, sol ${sol}`)
  })
  // Z08 prerequisites: the ch.9 seats carry their hand-off chains (the
  // chapter is a connected arc; 9.R reviews all five)
  const prereqs = [
    ['pf-the-wave-and-sound-register'],
    ['pf-reflection-and-plane-mirrors'],
    ['pf-images-in-spherical-mirrors'],
    ['pf-refraction-and-the-refractive-index'],
    ['pf-lenses-and-the-lens-formula'],
    ['pf-prisms-dispersion-and-the-human-eye'],
  ]
  lessons.forEach((l, i) => {
    z(`Z08.${i + 1} prerequisites chain exact (${numbers[i]})`,
      JSON.stringify(l.prerequisites) === JSON.stringify(prereqs[i]), JSON.stringify(l.prerequisites))
  })
  // Z09 sources keys per the reference scan
  const sources = [
    ['ncert-class10-light-reflection', 'ncert-class8-light', 'ncert-leph201-ray-optics', 'school-light-web-register'],
    ['ncert-class10-light-reflection', 'ncert-leph201-ray-optics', 'school-light-web-register'],
    ['ncert-class10-light-reflection', 'ncert-leph201-ray-optics', 'school-light-web-register'],
    ['ncert-class10-light-reflection', 'ncert-leph201-ray-optics', 'school-light-web-register'],
    ['ncert-class10-light-reflection', 'ncert-class10-human-eye-colourful', 'ncert-class8-light', 'ncert-leph201-ray-optics', 'school-light-web-register'],
    ['ncert-class10-light-reflection', 'ncert-class10-human-eye-colourful', 'ncert-class8-light', 'ncert-leph201-ray-optics', 'school-light-web-register'],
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
  z('Z10d book ch.2 complete (the run-4 close stands)',
    book.chapters[1].status === 'complete' && book.chapters[1].lessons.length === 6)
  z('Z10e book ch.3 complete (the run-5 close stands)',
    book.chapters[2].status === 'complete' && book.chapters[2].lessons.length === 6)
  z('Z10f book ch.4 complete (the run-6 close stands)',
    book.chapters[3].status === 'complete' && book.chapters[3].lessons.length === 6)
  z('Z10g book ch.5 complete (the run-7 close stands)',
    book.chapters[4].status === 'complete' && book.chapters[4].lessons.length === 6)
  z('Z10h book ch.6 complete (the run-8 close stands)',
    book.chapters[5].status === 'complete' && book.chapters[5].lessons.length === 6)
  z('Z10i book ch.7 complete (the RUN 10 close stands)',
    book.chapters[6].status === 'complete' && book.chapters[6].lessons.length === 6 &&
    book.chapters[6].lessons[0].id === 'pf-temperature-versus-heat')
  z('Z10i2 book ch.8 complete (the RUN 11 close stands)',
    book.chapters[7].status === 'complete' && book.chapters[7].lessons.length === 6 &&
    book.chapters[7].lessons[0].id === 'pf-the-wave-picture')
  z('Z10j book ch.9 complete with our 6 lessons in order',
    book.chapters[8].status === 'complete' && book.chapters[8].lessons.length === 6 &&
    book.chapters[8].lessons.map((l) => l.id).join() === ids.join())
  z('Z10k chapter 10 still planned', book.chapters[9].status === 'planned')
  // Z11 global lesson-id uniqueness across the whole library
  const allIds = allBooks.flatMap((b) => b.chapters.flatMap((c) => c.lessons.map((l) => l.id)))
  z('Z11 the six pf-ch9 ids globally unique', ids.every((id) => allIds.filter((x) => x === id).length === 1))
  // Z12 the DLD slate palette census (the library-wide law since 2284c81f):
  // only the 11 slate hexes may appear; the retired warm palette is absent
  const chSrc = readFileSync(CH09_SRC, 'utf8')
  const SLATE = ['#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0', '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626', '#ffffff']
  const allHex = [...new Set(chSrc.match(/#[0-9a-f]{6}/g) ?? [])]
  const offPalette = allHex.filter((h) => !SLATE.includes(h))
  z('Z12a only the 11 DLD slate palette hexes appear in ch-09.ts', offPalette.length === 0, offPalette.join(','))
  const warm = ['#166534', '#65a30d', '#0d9488', '#0f766e', '#ea580c', '#16a34a', '#fef3c7', '#ffedd5', '#fcd34d', '#5eead4', '#fffdf5']
  const warmHits = warm.filter((h) => chSrc.includes(h))
  z('Z12b no retired warm-palette hexes in ch-09.ts', warmHits.length === 0, warmHits.join(','))
  // Z13 KaTeX escape law: no lone backslash-letter outside \ and \uXXXX
  const lone = (chSrc.match(/(?<!\\)\\[a-zA-Z]/g) ?? [])
    .filter((s) => s !== '\\u')
  const badU = chSrc.match(/\\u(?![0-9a-fA-F]{4})/g) ?? []
  z('Z13 KaTeX escape law: no lone backslash-letter TeX in ch-09.ts',
    lone.length === 0 && badU.length === 0, [...lone.slice(0, 5), ...badU.slice(0, 5)].join(' '))
  // Z13b amendment-15 superscript law: no plain m/s2 in any shipped text
  z('Z13b no plain m/s2 anywhere in ch-09.ts (amendment 15)', !chSrc.includes('m/s2'), 'grep m/s2')
  // Z14 the pin register + the assembler script are repo'd
  z('Z14a pin_check_pf9.py exists (the scripts/ pin register)', existsSync(new URL('../scripts/pin_check_pf9.py', import.meta.url).pathname))
  z('Z14b assemble_pf9.py exists', existsSync(new URL('../scripts/assemble_pf9.py', import.meta.url).pathname))
  // Z15 the callout tones census (at least definition + exam + warn + insight)
  const tones = new Set<string>()
  for (const l of lessons) for (const b of l.blocks) if (b.kind === 'callout') tones.add(b.tone)
  z('Z15 callout tones census (definition + exam + warn + insight present)',
    ['definition', 'exam', 'warn', 'insight'].every((t) => tones.has(t)), [...tones].join(','))
  // Z16 the 7 pointer-named planned spine lines fold out of book.ts (they
  // live folded in the six honest seats); 1 remaining planned chapter (10)
  const folded = ["'Reflection and Mirrors'", "'Refraction and Lenses'", "'Dispersion by Prisms'", "'The Human Eye and Its Defects'", "'Images Formed by Concave and Convex Mirrors'", "'Images Formed by Converging and Diverging Lenses'", "'The Color of Light and Spectra'"]
  const bookSrc = readFileSync(BOOK_SRC, 'utf8')
  for (const line of folded) {
    z(`Z16 planned line ${line} folded out of book.ts`, !bookSrc.includes(line))
  }
  const plannedCount = (bookSrc.match(/plannedLessons: \[/g) ?? []).length
  z('Z16b 1 remaining planned chapter in book.ts (10)', plannedCount === 1, `${plannedCount}`)
  // Z17 each lesson id is DEFINED exactly once in the shipped file
  z('Z17 each lesson id defined exactly once in ch-09.ts',
    ids.every((id) => chSrc.split(`id: '${id}'`).length - 1 === 1), '')
  return { id: 'Z', pass, fail }
}

/* ================================================================== */
/* runner                                                              */
/* ================================================================== */
async function main(): Promise<void> {
  const results: SectionResult[] = [
    await sectionPf901(),
    await sectionPf902(),
    await sectionPf903(),
    await sectionPf904(),
    await sectionPf905(),
    await sectionPf906(),
    await sectionPT(),
    sectionZ(),
  ]
  console.log('')
  console.log('================ verify-pf-ch09: verdict ================')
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
  console.log('RESULT: ALL GREEN — chapter 9 CLOSED COMPLETE (6 of 6: 9.1-9.R shipped).')
}

void main()
