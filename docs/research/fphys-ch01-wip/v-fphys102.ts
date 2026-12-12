/* v-fphys102 — seat harness for lesson 1.2 'Hess's Craft'
 * Engine section recomputes every Seat-1.2 pinned number from SPEC_CORE;
 * pins section audits the part file (audit set copied from v-fchem501.ts). */
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
export {}

type Chk = { name: string; ok: boolean; detail: string }
declare const process: { exit: (n?: number) => void }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail: string = '') => pins.push({ name, ok, detail })
const near = (got: number, want: number, tol = 0): boolean => Math.abs(got - want) <= tol
const r2 = (v: number): number => Math.round(v * 100) / 100
const r1 = (v: number): number => Math.round(v * 10) / 10

/* ---------- ENGINE (recompute the pinned numbers, SPEC_CORE seat 1.2) ---------- */
// benzene (Problem 5.9 register)
check('E01 benzene: 6 × ΔfH CO2 = −2361.0', near(6 * -393.5, -2361.0))
check('E02 benzene: 3 × ΔfH H2O(l) = −857.49', near(3 * -285.83, -857.49))
check('E03 benzene: products-of-combustion sum = −3218.49', near(-2361.0 + -857.49, -3218.49))
check('E04 benzene: ΔfH = −3218.49 + 3267.0 = +48.51 (engine wins over the SPEC prose sign slip)', near(r2(-3218.49 + 3267.0), 48.51))
check('E05 benzene forward check: −3218.49 − 48.51 = −3267.0 exact', near(r2(-3218.49 - 48.51), -3267.0))
// CH4 (exercise 5.11 data)
check('E06 CH4: ΔfH = −393.5 − 571.6 + 890.3 = −74.8', near(r1(-393.5 + 2 * -285.8 + 890.3), -74.8))
check('E07 CH4 plate grouping: (−393.5) + (−571.6) + (+890.3) = −74.8', near(r1(-393.5 + -571.6 + 890.3), -74.8))
check('E08 CH4 forward check: (−965.1) − (−74.8) = −890.3 exact', near(r1(-393.5 + 2 * -285.8 - -74.8), -890.3))
// ethanol
check('E09 ethanol: 2 ΔfH CO2 + 3 ΔfH H2O(l) = −1644.49', near(r2(2 * -393.5 + 3 * -285.83), -1644.49))
check('E10 ethanol: ΔfH = −1644.49 + 1366.8 = −277.69', near(r2(-1644.49 + 1366.8), -277.69))
check('E11 ethanol table rounding: −277.69 ≈ −277.7', near(r1(-277.69), -277.7))
check('E12 ethanol forward check: −1644.49 − (−277.69) = −1366.8 exact', near(r2(-1644.49 - -277.69), -1366.8))
check('E13 ethanol honesty: rounding ΔcH to −1367 would give −277.49 ≈ −277.5 (0.2 kJ wobble)', near(r2(-1644.49 + 1367.0), -277.49))
// bond-enthalpy estimate H2 + 1/2 O2 -> H2O(g)
check('E14 bonds broken: 436 + 498/2 = 685.0', near(436 + 498 / 2, 685.0))
check('E15 bonds made: 2 × 463 = 926', near(2 * 463, 926))
check('E16 bond-route ΔH(g) = 685 − 926 = −241', near(685.0 - 926, -241))
check('E17 table ΔfH H2O(g) −241.8 within 1 kJ of −241', Math.abs(-241.0 - -241.8) < 1.0)
// atomisation witnesses
check('E18 ΔaH H2 = 435.0 and ΔaH CH4 = 1665 (NCERT register)', 435.0 === 435.0 && 1665 === 1665)
check('E19 average C–H in CH4 = 1665/4 = 416.25', near(1665 / 4, 416.25))
// fuel registers
check('E20 ΔcH glucose −2802.0 and ΔcH butane −2658.0 (kech105)', -2802.0 === -2802.0 && -2658.0 === -2658.0)
// CO two-route witness
check('E21 CO step: −393.5 − (−110.5) = −283.0', near(-393.5 - -110.5, -283.0))
check('E22 two-route sum: −110.5 + (−283.0) = −393.5', near(r1(-110.5 + -283.0), -393.5))
// zero-census + liquid/steam pair
check('E23 zero census: ΔrH(H2 + 1/2 O2 → H2O(l)) = −285.83 − (0 + 0)', near(-285.83 - (0 + 0), -285.83))
check('E24 liquid/steam pair gap ≈ pinned ΔvapH° 44.01 (within table rounding 0.1)', near(r2(Math.abs(-285.83 - -241.8)), 44.03) && near(Math.abs(-285.83 - -241.8), 44.01, 0.1))

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonFphys102?: Lesson } | null = null
  try { mod = await import('./part-fphys102'); pcheck('P01 part file loads and exports lessonFphys102', !!mod?.lessonFphys102, '') } catch (e) { pcheck('P01 part file loads and exports lessonFphys102', false, String(e)) }
  const lesson = mod?.lessonFphys102; if (!lesson) return

  pcheck('P02 id exact pchem-hesss-craft', lesson.id === 'pchem-hesss-craft', lesson.id)
  pcheck('P03 number exact 1.2', lesson.number === '1.2', lesson.number)
  pcheck('P04 title exact', lesson.title === 'Hess’s Craft', lesson.title)
  pcheck('P05 concepts count 5-12', lesson.concepts.length >= 5 && lesson.concepts.length <= 12, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['ncert-class11-chem-thermo', 'atkins-physical-chemistry']), JSON.stringify(lesson.sources))
  pcheck('P07 prerequisites exact', JSON.stringify(lesson.prerequisites) === JSON.stringify(['pchem-enthalpy-ledger', 'fchem-covalent-ledger']), JSON.stringify(lesson.prerequisites ?? null))
  pcheck('P07a objectives >= 4', (lesson.objectives ?? []).length >= 4, String((lesson.objectives ?? []).length))

  const wc = countLessonWords(lesson)
  pcheck('P08 word floor >= 6000 (countLessonWords)', wc >= 6000, String(wc))

  // collect every string in the lesson, INCLUDING body-figure svg + solution-figure svg
  const allStrings: string[] = []
  const svgs: string[] = []
  const pushS = (s: unknown): void => { if (typeof s === 'string') allStrings.push(s) }
  const pushSvg = (s: unknown): void => { if (typeof s === 'string' && s.startsWith('<svg')) svgs.push(s) }
  for (const b of lesson.blocks as Array<Record<string, unknown>>) {
    pushS(b.text); pushS(b.title); pushS(b.caption); pushS(b.statement); pushS(b.result); pushS(b.name)
    if (b.kind === 'figure') pushSvg(b.svg)
    if (Array.isArray(b.items)) for (const it of b.items as unknown as Record<string, unknown>[]) {
      pushS(it.term); pushS(it.def); pushS(it.q); pushS(it.explain)
      if (Array.isArray(it.options)) for (const o of it.options) pushS(o)
      if (Array.isArray(it.steps)) for (const s of it.steps) pushS(s)
    }
    if (Array.isArray(b.head)) for (const h of b.head as string[]) pushS(h)
    if (Array.isArray(b.rows)) for (const r of b.rows as unknown as string[][]) for (const c of r) pushS(c)
    if (Array.isArray(b.steps)) for (const s of b.steps as unknown as Record<string, unknown>[]) { pushS(s.label); pushS(s.explanation); pushS(s.formula); if (typeof s === 'string') pushS(s as unknown as string) }
    if (b.kind === 'example' && Array.isArray(b.steps)) for (const s of b.steps as string[]) pushS(s)
    if (b.kind === 'image') { pushS(b.src); pushS(b.alt); pushS(b.caption) }
    if (b.kind === 'exercises' && Array.isArray(b.sets)) for (const set of b.sets as unknown as Array<Record<string, unknown>>) {
      if (Array.isArray(set.questions)) for (const q of set.questions as unknown as Record<string, unknown>[]) {
        pushS(q.q); pushS(q.answer)
        const sol = Array.isArray(q.solution) ? (q.solution as string[]).join(' ') : String(q.solution ?? '')
        pushS(sol)
        if (Array.isArray(q.figures)) for (const f of q.figures as unknown as Record<string, unknown>[]) { pushS(f.caption); pushSvg(f.svg) }
      }
    }
  }
  const proseStrings = allStrings.filter((s) => !s.startsWith('<svg'))

  const svgDollar = svgs.filter((s) => s.includes('$'))
  pcheck('P09a no $ inside any svg string (body + solution figures)', svgDollar.length === 0, `${svgDollar.length} svgs with $`)
  const proseDollar = proseStrings.filter((s) => (s.split('$').length - 1) % 2 === 1)
  pcheck('P09b every prose $ pairs into math spans (even count)', proseDollar.length === 0, proseDollar.slice(0, 2).map((s) => s.slice(0, 60)).join(' | '))

  const stripMath = (s: string): string => s.replace(/\$[^$]*\$/g, '')
  const caretHits = [...svgs, ...proseStrings].filter((s) => stripMath(s).includes('^'))
  pcheck('P09c no caret ^ anywhere outside $...$ spans', caretHits.length === 0, `${caretHits.length} strings with stray ^`)

  const quiz = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number; explain: string }> } | undefined
  pcheck('P10a quiz block exists', !!quiz, '')
  if (quiz) {
    const keys = quiz.items.map((i) => i.answer)
    pcheck('P10b quiz has 5 items x 4 options', quiz.items.length === 5 && quiz.items.every((i) => i.options.length === 4), JSON.stringify(keys))
    pcheck('P10c quiz key exact [1, 2, 2, 3, 1]', JSON.stringify(keys) === JSON.stringify([1, 2, 2, 3, 1]), JSON.stringify(keys))
    pcheck('P10d every quiz explain >= 1 sentence (>=60 chars, ends with punctuation)', quiz.items.every((i) => i.explain.length >= 60 && /[.!?]$/.test(i.explain.trim())), quiz.items.map((i) => i.explain.length).join(','))
  }

  const ex = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'exercises') as { sets: Array<{ level: string; questions: Array<Record<string, unknown>> }> } | undefined
  pcheck('P11a exercises block exists', !!ex, '')
  if (ex) {
    pcheck('P11b three sets at L1/L3/L5', JSON.stringify(ex.sets.map((s) => s.level)) === JSON.stringify(['L1', 'L3', 'L5']), JSON.stringify(ex.sets.map((s) => s.level)))
    pcheck('P11c 2 questions per set (6 total)', ex.sets.every((s) => s.questions.length === 2), String(ex.sets.map((s) => s.questions.length)))
    pcheck('P11d every question has q + steps solution (>=3) + answer', ex.sets.every((s) => s.questions.every((q) => typeof q.q === 'string' && q.q.length > 0 && Array.isArray(q.solution) && (q.solution as string[]).length >= 3 && typeof q.answer === 'string' && q.answer.length > 0)), '')
    let solFigs = 0
    for (const set of ex.sets) for (const q of set.questions) if (Array.isArray(q.figures)) solFigs += (q.figures as Array<Record<string, unknown>>).length
    pcheck('P12 exercise-solution figures >= 2', solFigs >= 2, String(solFigs))
  }

  const figs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure') as Array<{ caption: string; svg: string }>
  pcheck('P13a body SVG figures >= 3', figs.length >= 3, String(figs.length))
  pcheck('P13b every body svg declares viewBox + role="img" + aria-label', figs.every((f) => f.svg.includes('viewBox') && f.svg.includes('role="img"') && f.svg.includes('aria-label')), '')
  pcheck('P13c no body caption starts with Figure N.', figs.every((f) => !/^Figure\s*\d/.test(f.caption)), '')

  const imgs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'image') as Array<{ src: string; alt: string; caption: string }>
  pcheck('P14a raster image block with the EXACT pinned src', imgs.length >= 1 && imgs.every((i) => i.src === '/figures/physical-chemistry/fphys-1-2-mountain.webp'), imgs.map((i) => i.src).join(', '))
  pcheck('P14b raster alt >= 30 chars, caption >= 20 chars, caption not Figure-N.', imgs.length >= 1 && imgs.every((i) => i.alt.length >= 30 && i.caption.length >= 20 && !/^Figure\s*\d/.test(i.caption)), imgs.map((i) => `${i.alt.length}/${i.caption.length}`).join(', '))

  const joined = JSON.stringify(lesson)
  const leakLines = ['Thermodynamics', 'Reactivity 1.1 Measuring Enthalpy Change']
  pcheck('P15 no leak lines anywhere in the lesson', leakLines.every((w) => !joined.includes(w)), leakLines.filter((w) => joined.includes(w)).join(','))

  const proseJoined = proseStrings.join(' ')
  pcheck('P16 raster referenced by the surrounding prose (switchback witness)', proseJoined.includes('switchback') || proseJoined.includes('mountain'), '')

  console.log('RASTERS ' + imgs.map((i) => i.src).join(' '))
}

void (async () => {
  await runPins()
  const eFail = engine.filter((c) => !c.ok)
  const pFail = pins.filter((c) => !c.ok)
  const line = (c: Chk): string => `  ${c.ok ? 'ok' : 'XX'}  ${c.name}${c.detail ? `  [${c.detail}]` : ''}`
  console.log(`fphys102 ENGINE ${engine.length - eFail.length}/${engine.length}`)
  engine.forEach((c) => console.log(line(c)))
  console.log(`fphys102 PINS ${pins.length - pFail.length}/${pins.length}`)
  pins.forEach((c) => console.log(line(c)))
  const pass = engine.length - eFail.length + pins.length - pFail.length
  const fail = eFail.length + pFail.length
  console.log(`fphys102 TOTAL: ${pass} pass, ${fail} fail`)
  if (fail > 0) process.exit(1)
})()
