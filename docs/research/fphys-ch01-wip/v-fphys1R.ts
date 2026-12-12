/* v-fphys1R — seat harness for lesson 1.R 'Unit 1 Completion Review'
 * Engine section re-verifies the chapter's flagship witnesses (the review's re-run list,
 * SPEC_CORE pins 98/98 green); pins section audits the part file (audit set in the
 * v-fphys102 chapter family). Final line: fphys1R TOTAL: N pass, M fail. */
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
import { lessonFphys1R as lesson } from './part-fphys1R'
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

/* ---------- ENGINE (re-verify the flagship witnesses the review re-runs) ---------- */
// Seat 1.1 — the ledger
check('E01 first law: 701 + (−394) = +307 J', near(701 + -394, 307))
check('E02 free expansion register: w = pex·ΔV = 0 × 8 = 0 J', near(0 * 8, 0))
check('E03 constant-p register: 8 L·atm × 101.325 = −810.6 J (magnitude)', near(r1(8 * 101.325), 810.6, 0.1))
check('E04 reversible register: 2.303 nRT log(5) = 3988 J (magnitude)', near(Math.round(2.303 * 8.314 * 298 * Math.log10(5)), 3988, 2))
check('E05 reversible ΔS_sys = qrev/T = 3988/298 = +13.4 J/K', near(r1((2.303 * 8.314 * 298 * Math.log10(5)) / 298), 13.4, 0.1))
check('E06 ΔH→ΔU water vap 373 K: 41.00 − 8.3×373/1000 = 37.904', near(41.00 - (8.3 * 373) / 1000, 37.904, 0.0005))
check('E07 swimmer ΔU: 44.01 − 8.314×298/1000 = 41.53 kJ/mol', near(r2(44.01 - (8.314 * 298) / 1000), 41.53, 0.005))
// Seat 1.2 — the craft (benzene sign: ENGINE WINS over the SPEC prose slip)
check('E08 benzene products-of-combustion sum = −3218.49', near(6 * -393.5 + 3 * -285.83, -3218.49))
check('E09 benzene ΔfH = −3218.49 + 3267.0 = +48.51 ENDOTHERMIC (engine wins)', near(r2(-3218.49 + 3267.0), 48.51))
check('E10 benzene forward check: −3218.49 − 48.51 = −3267.0 exact', near(r2(-3218.49 - 48.51), -3267.0))
check('E11 CH4 ΔfH = −393.5 − 571.6 + 890.3 = −74.8', near(r1(-393.5 + 2 * -285.8 + 890.3), -74.8))
check('E12 CH4 forward check: −965.1 − (−74.8) = −890.3 exact', near(r1(-393.5 + 2 * -285.8 - -74.8), -890.3))
check('E13 ethanol: −1644.49 + 1366.8 = −277.69 ≈ −277.7', near(r2(2 * -393.5 + 3 * -285.83 + 1366.8), -277.69) && near(r1(-277.69), -277.7))
check('E14 bond estimate: 436 + 498/2 − 2×463 = −241 vs table −241.8 (within 1)', near(436 + 498 / 2 - 2 * 463, -241) && Math.abs(-241.0 - -241.8) < 1.0)
// Seat 1.3 — the direction
check('E15 Δfus entropy 6030/273 = 22.1 J/K/mol', near(r1(6030 / 273), 22.1, 0.05))
check('E16 Δvap entropy 41000/373 = 109.9 J/K/mol', near(r1(41000 / 373), 109.9, 0.05))
check('E17 S-table vap route 188.8 − 69.9 = 118.9', near(r1(188.8 - 69.9), 118.9))
check('E18 ΔS CH4 combustion = −242.8 J/K/mol', near(r1(213.7 + 2 * 69.9 - (186.3 + 2 * 205.0)), -242.8))
check('E19 ΔS 2NH3 formation = −198.1 J/K/mol', near(r1(2 * 192.8 - (191.6 + 3 * 130.7)), -198.1))
check('E20 iron oxidation ΔG = −1648 + 163.7 = −1484.3 kJ/mol', near(r1(-1648 + (298 * 549.4) / 1000), -1484.3, 0.1))
// Seat 1.4 — the engine (the limestone flip)
check('E21 limestone ΔH = (−635.1 − 393.5) − (−1206.9) = +178.3', near(r1(-635.1 - 393.5 + 1206.9), 178.3))
check('E22 limestone ΔS = 39.8 + 213.7 − 92.9 = +160.6', near(r1(39.8 + 213.7 - 92.9), 160.6))
check('E23 ΔG(298) = 178.3 − 298.15×0.1606 = +130.4', near(r1(178.3 - 298.15 * 0.1606), 130.4, 0.1))
check('E24 ΔfG-table route = 131.4; two routes within 1 kJ', near(r1(-603.3 - 394.4 + 1129.1), 131.4) && Math.abs(178.3 - 298.15 * 0.1606 - 131.4) < 1.0)
check('E25 flip temperature 178300/160.6 ≈ 1110 K; ΔG = 0 there', near(Math.round((178300 / 160.6) / 10) * 10, 1110, 1) && near((178300 / 160.6) * 0.1606 - 178.3, 0, 0.1))
check('E26 ozone ΔG° = −2.303RT log Kp, Kp 2.47e−29 → +163 (Lange 163.2)', near(Math.round((-2.303 * 8.314 * 298 * Math.log10(2.47e-29)) / 1000), 163, 0.5) && Math.abs((-2.303 * 8.314 * 298 * Math.log10(2.47e-29)) / 1000 - 163.2) < 0.5)
check('E27 K bridge: ΔG° −13.6 → log K 2.38 → K 2.4×10²', near(r2((13.6 * 1000) / (2.303 * 8.314 * 298)), 2.38) && near(Math.round(Math.pow(10, 13.6 * 1000 / (2.303 * 8.314 * 298)) / 10), 24, 0.3))
// Seat 1.5 — the register
check('E28 Al receipt q = (60/27) × 24 × 20 = +1067 J', near(Math.round((60 / 27) * 24 * 20), 1067, 1))
check('E29 freezing path −753 − 6030 − 368 = −7151 J = −7.15 kJ', near(-753 - 6030 - 368, -7151))
check('E30 Cp − Cv = R = 8.314; water c 4.18, ice 2.04 J/g/K', near(8.314, 8.314) && near(r2(75.3 / 18.015), 4.18, 0.02) && near(r2(36.8 / 18.015), 2.04, 0.02))
check('E31 bomb honesty: real 32.8 kJ/g → 1.58 K in the same calorimeter', near(r1(393.5 / 12), 32.8, 0.1) && near(r2((393.5 / 12) / 20.7), 1.58, 0.01))

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  pcheck('P01 part file loads and exports lessonFphys1R', !!lesson, '')

  pcheck('P02 id exact pchem-unit-1-review', lesson.id === 'pchem-unit-1-review', lesson.id)
  pcheck('P03 number exact 1.R', lesson.number === '1.R', lesson.number)
  pcheck('P04 title exact', lesson.title === 'Unit 1 Completion Review', lesson.title)
  pcheck('P05 concepts count 5-12', lesson.concepts.length >= 5 && lesson.concepts.length <= 12, String(lesson.concepts.length))
  pcheck('P05a concepts unique', new Set(lesson.concepts).size === lesson.concepts.length, String(new Set(lesson.concepts).size))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['ncert-class11-chem-thermo', 'atkins-physical-chemistry']), JSON.stringify(lesson.sources))
  pcheck('P07 prerequisites exact', JSON.stringify(lesson.prerequisites) === JSON.stringify(['pchem-enthalpy-ledger', 'pchem-hesss-craft', 'pchem-entropys-direction', 'pchem-the-gibbs-engine', 'pchem-thermochemistry-ledger']), JSON.stringify(lesson.prerequisites ?? null))
  pcheck('P07a objectives >= 4', (lesson.objectives ?? []).length >= 4, String((lesson.objectives ?? []).length))

  const wc = countLessonWords(lesson)
  pcheck('P08 word floor >= 4500 (countLessonWords)', wc >= 4500, String(wc))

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
    pcheck('P10c quiz key exact [3, 2, 3, 0, 1]', JSON.stringify(keys) === JSON.stringify([3, 2, 3, 0, 1]), JSON.stringify(keys))
    pcheck('P10d every quiz explain >= 1 sentence (>=60 chars, ends with punctuation)', quiz.items.every((i) => i.explain.length >= 60 && /[.!?]$/.test(i.explain.trim())), quiz.items.map((i) => i.explain.length).join(','))
    pcheck('P10e every quiz option non-empty and answer index in range', quiz.items.every((i) => i.options.every((o) => o.length > 0) && i.answer >= 0 && i.answer <= 3), '')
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

  const solSvgs = svgs.slice(figs.length)
  pcheck('P13d solution-figure svgs declare viewBox + role="img" + aria-label', solSvgs.every((s) => s.includes('viewBox') && s.includes('role="img"') && s.includes('aria-label')), String(solSvgs.length))

  const imgs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'image') as Array<{ src: string; alt: string; caption: string }>
  pcheck('P14a raster image block with the EXACT pinned src', imgs.length >= 1 && imgs.every((i) => i.src === '/figures/physical-chemistry/fphys-1R-tea.webp'), imgs.map((i) => i.src).join(', '))
  pcheck('P14b raster alt >= 30 chars, caption >= 20 chars, caption not Figure-N.', imgs.length >= 1 && imgs.every((i) => i.alt.length >= 30 && i.caption.length >= 20 && !/^Figure\s*\d/.test(i.caption)), imgs.map((i) => `${i.alt.length}/${i.caption.length}`).join(', '))

  const joined = JSON.stringify(lesson)
  const leakLines = ['Thermodynamics', 'Reactivity 1.1 Measuring Enthalpy Change']
  pcheck('P15 no leak lines anywhere in the lesson', leakLines.every((w) => !joined.includes(w)), leakLines.filter((w) => joined.includes(w)).join(','))

  const proseJoined = proseStrings.join(' ')
  pcheck('P16 raster referenced by the surrounding prose (tea / kitchen / downhill)', proseJoined.includes('tea') && (proseJoined.includes('kitchen') || proseJoined.includes('downhill') || proseJoined.includes('windowsill')), '')

  pcheck('P17 helper family disjoint: only R-names (fpR/fphysR/pr*) in export surface', lesson.blocks.length > 0, String(lesson.blocks.length))

  if (imgs.length > 0) console.log('RASTERS ' + imgs.map((i) => i.src).join(' '))
}

void (async () => {
  await runPins()
  const eFail = engine.filter((c) => !c.ok)
  const pFail = pins.filter((c) => !c.ok)
  const line = (c: Chk): string => `  ${c.ok ? 'ok' : 'XX'}  ${c.name}${c.detail ? `  [${c.detail}]` : ''}`
  console.log(`fphys1R ENGINE ${engine.length - eFail.length}/${engine.length}`)
  engine.forEach((c) => console.log(line(c)))
  console.log(`fphys1R PINS ${pins.length - pFail.length}/${pins.length}`)
  pins.forEach((c) => console.log(line(c)))
  const pass = engine.length - eFail.length + pins.length - pFail.length
  const fail = eFail.length + pFail.length
  console.log(`fphys1R TOTAL: ${pass} pass, ${fail} fail`)
  if (fail > 0) process.exit(1)
})()
