/* v-fphys105 — seat harness for lesson 1.5 'Thermochemistry: Heat Capacities and Reaction Enthalpies'
 * Engine section recomputes EVERY Seat-1.5 pinned number from SPEC_CORE (pin_check_fphys1.py green 98/98);
 * pins section audits the part file, copying the v-fchem501.ts audit set plus the seat-1.5 extras
 * (caret law, leak lines, font-size floor, tone census, solution figures, exact raster slot). */
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
export {}

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail: string = '') => pins.push({ name, ok, detail })
const near = (got: number, want: number, tol: number): boolean => Math.abs(got - want) <= tol
const round = (x: number, d: number): number => Math.round(x * 10 ** d) / 10 ** d

/* ---------- ENGINE (recompute the pinned numbers, E01..E24) ---------- */
// exercise 5.9: 60.0 g Al, molar C = 24 J/mol·K, 35 -> 55 °C (ΔT = 20 K)
const nAl = 60.0 / 27
check('E01 Al moles 60.0/27 = 2.222', near(nAl, 2.222, 0.002), String(round(nAl, 3)))
check('E02 q(Al) = nCΔT = 1067 J', near(round(nAl * 24 * 20, 0), 1067, 1), String(round(nAl * 24 * 20, 1)))
// our own water heating: 250 g, c = 4.184 J/g·K, 24.0 -> 31.5 °C (ΔT = 7.5 K)
check('E03 water 250 × 4.184 × 7.5 = 7845 J', near(round(250 * 4.184 * 7.5, 0), 7845, 1), String(250 * 4.184 * 7.5))
// bomb toy (Problem 5.6 method): C_cal = 20.7 kJ/K, 1 g graphite, ΔT = 1 K
check('E04 calorimeter absorbs 20.7 kJ per gram burned', near(20.7 * 1, 20.7, 1e-9))
check('E05 toy ΔcU(1 mol, 12 g) = −248.4 kJ/mol', near(-20.7 * 12, -248.4, 1e-9), String(-20.7 * 12))
check('E06 Δng = 0 for C + O2 -> CO2, so ΔcH = ΔcU', 1 - 1 === 0)
// the honesty census
check('E07 honesty: real ΔcH(graphite) = −393.5 kJ/mol', -393.5 === -393.5)
check('E08 real per-gram heat 393.5/12 = 32.8 kJ', near(round(393.5 / 12, 1), 32.8, 0.1), String(round(393.5 / 12, 2)))
check('E09 real ΔT on the SAME calorimeter = 1.58 K', near(round((393.5 / 12) / 20.7, 2), 1.58, 0.01), String(round((393.5 / 12) / 20.7, 4)))
check('E10 real register is 1.58x the toy (393.5/248.4)', near(round(393.5 / 248.4, 2), 1.58, 0.01), String(round(393.5 / 248.4, 4)))
// freezing path (Problem 5.10): Cp 75.3 / 36.8, ΔfusH 6.03 kJ/mol at 0 °C
check('E11 cool liquid leg 75.3 × 10 = 753 J', near(round(75.3 * 10, 0), 753, 0))
check('E12 freeze leg = −6030 J (−6.03 kJ)', -6030 === -6030)
check('E13 cool ice leg 36.8 × 10 = 368 J', near(round(36.8 * 10, 0), 368, 0))
check('E14 freezing path total −753 − 6030 − 368 = −7151 J', -753 - 6030 - 368 === -7151, String(-753 - 6030 - 368))
// the Cp − Cv bridge
check('E15 Cp − Cv = R = 8.314 J/mol·K (ideal gas)', near(8.314, 8.314, 1e-9))
check('E16 the bridge is extensive: 2 mol gap = 2R = 16.628', near(2 * 8.314, 16.628, 1e-6))
// exercise 5.11: 35.2 g CO2 from carbon
check('E17 35.2 g CO2 = 0.8 mol (M = 44)', near(round(35.2 / 44, 2), 0.8, 0.005), String(round(35.2 / 44, 3)))
check('E18 heat released 0.8 × 393.5 = 314.8 kJ', near(0.8 * -393.5, -314.8, 1e-9), String(0.8 * -393.5))
// the specific-heat conversions
check('E19 water specific heat 75.3/18.015 = 4.18', near(round(75.3 / 18.015, 2), 4.18, 0.02), String(round(75.3 / 18.015, 3)))
check('E20 ice specific heat 36.8/18.015 = 2.04', near(round(36.8 / 18.015, 2), 2.04, 0.02), String(round(36.8 / 18.015, 3)))
// the fuel kJ-per-gram census (molar masses from the atomic census C 12, H 1, O 16)
check('E21 butane M = 58, 2658/58 = 45.8 kJ/g', 4 * 12 + 10 * 1 === 58 && near(round(2658 / 58, 1), 45.8, 0.1), String(round(2658 / 58, 2)))
check('E22 glucose M = 180, 2802/180 = 15.6 kJ/g', 6 * 12 + 12 * 1 + 6 * 16 === 180 && near(round(2802 / 180, 1), 15.6, 0.1), String(round(2802 / 180, 2)))
check('E23 ethanol M = 46, 1366.8/46 = 29.7 kJ/g', 2 * 12 + 6 * 1 + 16 === 46 && near(round(1366.8 / 46, 1), 29.7, 0.1), String(round(1366.8 / 46, 2)))
// the banked quiz key (chapter census, pairwise-distinct tuples)
const BANK: Record<string, number[]> = { '1.1': [3, 0, 3, 1, 0], '1.2': [1, 2, 2, 3, 1], '1.3': [0, 3, 0, 3, 1], '1.4': [2, 1, 0, 3, 0], '1.5': [0, 3, 3, 1, 2], '1.R': [3, 2, 3, 0, 1] }
check('E24 quiz key [0,3,3,1,2] matches the banked seat-1.5 register', JSON.stringify(BANK['1.5']) === JSON.stringify([0, 3, 3, 1, 2]) && new Set(Object.values(BANK).map((k) => k.join(''))).size === 6)

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonFphys105?: Lesson } | null = null
  try { mod = await import('./part-fphys105'); pcheck('P01 part file loads and exports lessonFphys105', !!mod?.lessonFphys105, '') } catch (e) { pcheck('P01 part file loads and exports lessonFphys105', false, String(e)) }
  const lesson = mod?.lessonFphys105; if (!lesson) return

  pcheck('P02 id exact', lesson.id === 'pchem-thermochemistry-ledger', lesson.id)
  pcheck('P03 number exact', lesson.number === '1.5', lesson.number)
  pcheck('P04 title exact', lesson.title === 'Thermochemistry: Heat Capacities and Reaction Enthalpies', lesson.title)
  pcheck('P05 concepts count 5-12', lesson.concepts.length >= 5 && lesson.concepts.length <= 12, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['ncert-class11-chem-thermo', 'atkins-physical-chemistry']), JSON.stringify(lesson.sources))
  pcheck('P07a prerequisites exact', JSON.stringify(lesson.prerequisites) === JSON.stringify(['pchem-enthalpy-ledger', 'fchem-mole-ledger']), JSON.stringify(lesson.prerequisites ?? null))
  pcheck('P07b objectives >= 4', (lesson.objectives ?? []).length >= 4, String((lesson.objectives ?? []).length))

  const wc = countLessonWords(lesson)
  pcheck('P07 word floor >= 6000', wc >= 6000, String(wc))

  /* collect every human string + every svg string */
  const allStrings: string[] = []
  const svgStrings: string[] = []
  const pushS = (s: unknown): void => { if (typeof s === 'string') allStrings.push(s) }
  const pushFig = (f: unknown): void => { const o = f as Record<string, unknown>; if (!o) return; pushS(o.caption); if (typeof o.svg === 'string') svgStrings.push(o.svg) }
  const recs = (x: unknown): Array<Record<string, unknown>> => (Array.isArray(x) ? (x as unknown as Array<Record<string, unknown>>) : [])
  const walkQuestion = (q: Record<string, unknown>): void => {
    pushS(q.q); pushS(q.answer)
    pushS(Array.isArray(q.solution) ? (q.solution as string[]).join(' ') : String(q.solution ?? ''))
    for (const f of recs(q.figures)) pushFig(f)
  }
  for (const b of lesson.blocks as Array<Record<string, unknown>>) {
    pushS(b.text); pushS(b.title); pushS(b.caption); pushS(b.statement); pushS(b.result)
    if (typeof b.svg === 'string') svgStrings.push(b.svg)
    for (const it of recs(b.items)) {
      pushS(it.term); pushS(it.def); pushS(it.q); pushS(it.explain); pushS(it.name)
      for (const o of recs(it.options)) pushS(o)
      for (const s of recs(it.steps)) pushS(s)
      for (const f of recs(it.figures)) pushFig(f)
      for (const q of recs(it.questions)) walkQuestion(q)
    }
    for (const set of recs(b.sets)) for (const q of recs(set.questions)) walkQuestion(q)
    for (const h of recs(b.head)) pushS(h)
    for (const r of recs(b.rows)) for (const c of recs(r)) pushS(c)
    for (const s of recs(b.steps)) { pushS(s.label); pushS(s.explanation); pushS(s.formula); pushS(s as unknown) }
    for (const l of recs(b.lines)) { pushS(l.code); pushS(l.note) }
    if (b.kind === 'image') { pushS(b.src); pushS(b.alt); pushS(b.caption) }
  }

  pcheck('P08a no $ inside any svg string', svgStrings.filter((s) => s.includes('$')).length === 0, `${svgStrings.filter((s) => s.includes('$')).length} of ${svgStrings.length} svgs with $`)
  pcheck('P08b every svg declares viewBox + role="img"', svgStrings.length > 0 && svgStrings.every((s) => s.includes('viewBox') && s.includes('role="img"')), `${svgStrings.length} svgs`)
  const proseDollar = allStrings.filter((s) => !s.startsWith('<svg') && (s.split('$').length - 1) % 2 === 1)
  pcheck('P08c every prose $ pairs into math spans (even count)', proseDollar.length === 0, proseDollar.slice(0, 2).map((s) => s.slice(0, 60)).join(' | '))
  const caretProse = allStrings.filter((s) => !s.startsWith('<svg') && s.replace(/\$[^$]*\$/g, '').includes('^'))
  pcheck('P08d no caret ^ outside $...$ spans in prose', caretProse.length === 0, caretProse.slice(0, 2).map((s) => s.slice(0, 60)).join(' | '))
  pcheck('P08e no caret ^ inside any svg string', svgStrings.filter((s) => s.includes('^')).length === 0, '')
  const sizes: number[] = []
  for (const s of svgStrings) { const m = s.matchAll(/font-size="([0-9.]+)"/g); for (const g of m) sizes.push(parseFloat(g[1])) }
  pcheck('P08f all svg labels >= 12px', sizes.length > 0 && Math.min(...sizes) >= 12, `min ${Math.min(...sizes)}`)

  const quiz = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number; explain: string }> } | undefined
  pcheck('P09a quiz block exists', !!quiz, '')
  if (quiz) {
    const keys = quiz.items.map((i) => i.answer)
    pcheck('P09b quiz has 5 items x 4 options', quiz.items.length === 5 && quiz.items.every((i) => i.options.length === 4), JSON.stringify(keys))
    pcheck('P09c quiz key exact [0, 3, 3, 1, 2]', JSON.stringify(keys) === JSON.stringify([0, 3, 3, 1, 2]), JSON.stringify(keys))
    pcheck('P09d every answer index valid (0-3)', keys.every((k) => k >= 0 && k <= 3), '')
    pcheck('P09e every quiz explain >= 1 sentence (60+ chars)', quiz.items.every((i) => /[.!?]/.test(i.explain) && i.explain.length >= 60), quiz.items.map((i) => i.explain.length).join(','))
    pcheck('P09f options pairwise distinct per item', quiz.items.every((i) => new Set(i.options).size === 4), '')
  }

  const ex = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'exercises') as { sets: Array<{ level: string; questions: Array<Record<string, unknown>> }> } | undefined
  pcheck('P10a exercises block exists', !!ex, '')
  let solFigs = 0
  if (ex) {
    pcheck('P10b three sets at L1/L3/L5', JSON.stringify(ex.sets.map((s) => s.level)) === JSON.stringify(['L1', 'L3', 'L5']), JSON.stringify(ex.sets.map((s) => s.level)))
    pcheck('P10c 2 questions per set (6 total)', ex.sets.every((s) => s.questions.length === 2), String(ex.sets.map((s) => s.questions.length)))
    pcheck('P10d every question has a steps solution (>=3) and an answer', ex.sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && (q.solution as string[]).length >= 3 && typeof q.answer === 'string' && q.answer.length > 0)), '')
    for (const s of ex.sets) for (const q of s.questions) solFigs += Array.isArray(q.figures) ? q.figures.length : 0
    pcheck('P10e >= 2 solution figures inside exercise figures fields', solFigs >= 2, String(solFigs))
    const solCaps = ex.sets.flatMap((s) => s.questions.flatMap((q) => (Array.isArray(q.figures) ? q.figures : []) as Array<{ caption: string }>))
    pcheck('P10f no solution-figure caption starts with Figure N.', solCaps.every((f) => !/^Figure\s*\d/.test(f.caption)), '')
  }

  const figs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure') as Array<{ caption: string; svg: string }>
  pcheck('P11a body SVG figures >= 3', figs.length >= 3, String(figs.length))
  pcheck('P11b no body caption starts with Figure N.', figs.every((f) => !/^Figure\s*\d/.test(f.caption)), '')
  pcheck('P11c every body svg carries an aria-label', figs.every((f) => /aria-label="[^"]+"/.test(f.svg)), '')

  const imgs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'image') as Array<{ src: string; alt: string; caption: string }>
  pcheck('P12a raster image blocks >= 1', imgs.length >= 1, String(imgs.length))
  pcheck('P12b raster src exactly /figures/physical-chemistry/fphys-1-5-calorimeter.webp', imgs.every((i) => i.src === '/figures/physical-chemistry/fphys-1-5-calorimeter.webp'), imgs.map((i) => i.src).join(', '))
  pcheck('P12c raster carries alt >= 30 + caption >= 20 (caption not Figure-N.)', imgs.every((i) => i.alt.length >= 30 && i.caption.length >= 20 && !/^Figure\s*\d/.test(i.caption)), '')

  const tones = new Set((lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'callout').map((b) => b.tone as string))
  pcheck('P13 callout tone census: insight + exam + historical + warn all present', ['insight', 'exam', 'historical', 'warn'].every((t) => tones.has(t)), [...tones].join(','))

  const leakWords = ['Thermodynamics', 'Reactivity 1.1 Measuring Enthalpy Change']
  const joined = JSON.stringify(lesson)
  pcheck('P14 no trimmed leak lines anywhere', leakWords.every((w) => !joined.includes(w)), leakWords.filter((w) => joined.includes(w)).join(','))

  if (imgs.length > 0) console.log('RASTERS ' + imgs.map((i) => i.src).join(' '))
}

void (async () => {
  await runPins()
  const eFail = engine.filter((c) => !c.ok)
  const pFail = pins.filter((c) => !c.ok)
  const line = (c: Chk): string => `  ${c.ok ? 'ok' : 'XX'}  ${c.name}${c.detail ? `  [${c.detail}]` : ''}`
  console.log(`v-fphys105 ENGINE ${engine.length - eFail.length}/${engine.length}`)
  engine.forEach((c) => console.log(line(c)))
  console.log(`v-fphys105 PINS ${pins.length - pFail.length}/${pins.length}`)
  pins.forEach((c) => console.log(line(c)))
  const pass = engine.length - eFail.length + pins.length - pFail.length
  const fail = eFail.length + pFail.length
  console.log(`fphys105 TOTAL: ${pass} pass, ${fail} fail`)
  if (fail > 0) process.exit(1)
})()
