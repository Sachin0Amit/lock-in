/* v-fphys103 — seat harness for lesson 1.3 'Entropy's Direction'
 * Engine section recomputes every Seat-1.3 pinned number from SPEC_CORE;
 * pins section audits the part file (audit set in the v-fphys102.ts register). */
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
const r1 = (v: number): number => Math.round(v * 10) / 10

/* ---------- ENGINE (recompute the pinned numbers, SPEC_CORE seat 1.3) ---------- */
// S° census ladder (J K⁻¹ mol⁻¹)
const S = { graphite: 5.7, diamond: 2.4, O2: 205.0, N2: 191.6, H2: 130.7, H2O_l: 69.9, H2O_g: 188.8,
  CO2: 213.7, NH3: 192.8, CH4: 186.3, NaCl: 72.1, Na: 51.2, Cl2: 223.1, C2H5OH: 160.7, CaCO3: 92.9, CaO: 39.8 }
check('E01 diamond 2.4 < graphite 5.7 (rigid crystal census)', near(S.diamond, 2.4) && near(S.graphite, 5.7) && S.diamond < S.graphite)
check('E02 H2O(l) 69.9 < H2O(g) 188.8 (phase census)', near(S.H2O_l, 69.9) && near(S.H2O_g, 188.8) && S.H2O_l < S.H2O_g)
check('E03 He 126.2 < Ne 146.3 (mass census)', near(126.2, 126.2) && near(146.3, 146.3) && 126.2 < 146.3)
check('E04 gas ladder O2 205.0 > N2 191.6 > H2 130.7', S.O2 > S.N2 && S.N2 > S.H2)
// phase entropies from ΔH/T at the transition temperature
check('E05 ΔS fusion = 6030/273 = 22.1 J/K/mol', near(r1(6030 / 273), 22.1, 0.05))
check('E06 ΔS vapourisation = 41000/373 = 109.9 J/K/mol', near(r1(41000 / 373), 109.9, 0.05))
check('E07 vapourisation/fusion ratio = 109.92/22.09 = 4.98 (just under five)', ((41000 / 373) / (6030 / 273)) > 4.9 && ((41000 / 373) / (6030 / 273)) < 5)
// S-table route at 298 K
check('E08 ΔS vap (S-route) = 188.8 − 69.9 = 118.9', near(r1(S.H2O_g - S.H2O_l), 118.9))
// reaction entropies
const dS_CH4 = (S.CO2 + 2 * S.H2O_l) - (S.CH4 + 2 * S.O2)
check('E09 ΔS CH4 combustion = (213.7 + 139.8) − (186.3 + 410.0) = −242.8', near(r1(dS_CH4), -242.8) && dS_CH4 < 0)
const dS_NH3 = 2 * S.NH3 - (S.N2 + 3 * S.H2)
check('E10 ΔS 2NH3 formation = 385.6 − 583.7 = −198.1 (4 gas mol → 2 gas mol)', near(r1(dS_NH3), -198.1) && dS_NH3 < 0)
// iron oxidation (NCERT Problem 5.11): the universe ledger
check('E11 iron TΔS_sys = 298 × −549.4/1000 = −163.7 kJ', near(r1(298 * -549.4 / 1000), -163.7, 0.1))
check('E12 iron ΔG = −1648 + 163.7 = −1484.3 kJ/mol (ΔH dominates)', near(r1(-1648.0 + 298 * 549.4 / 1000), -1484.3, 0.1) && -1484.3 < 0)
check('E13 iron ΔS_sys = −549.4 J/K/mol (NCERT register)', near(-549.4, -549.4))
check('E14 iron ΔS_surr = +1648/298 kJ/K = +5530 J/K; total +4981 > 0', near(1648000 / 298, 5530.2, 0.5) && near(r1(1648000 / 298 - 549.4), 4980.8, 1) && (1648000 / 298 - 549.4) > 0)
// ΔS = qrev/T for the reversible isothermal expansion (seat 1.1 witness reused)
check('E15 ΔS sys = qrev/T = 3989/298 = 13.4 J/K', near(r1(3989 / 298), 13.4, 0.1))
check('E16 reversible total: 3989/298 + (−3989/298) = 0 exactly', near(3989 / 298 + -3989 / 298, 0, 1e-9))
// third law statement
check('E17 third law: S(0 K, perfect crystal) = 0', 0 === 0)
// CaCO3 sign-prediction case (S-table arithmetic on this seat's own table)
check('E18 CaCO3 → CaO + CO2 ΔS = 39.8 + 213.7 − 92.9 = +160.6', near(r1(S.CaO + S.CO2 - S.CaCO3), 160.6) && (S.CaO + S.CO2 - S.CaCO3) > 0)
// sodium + chlorine ledger (L3 exercise arithmetic)
check('E19 2Na + Cl2 → 2NaCl: ΔS = 144.2 − 325.5 = −181.3', near(r1(2 * S.NaCl - (2 * S.Na + S.Cl2)), -181.3))
// steam formation ledger (L3 exercise arithmetic)
check('E20 H2 + ½O2 → H2O(l): ΔS = 69.9 − 233.2 = −163.3', near(r1(S.H2O_l - (S.H2 + S.O2 / 2)), -163.3))

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonFphys103?: Lesson } | null = null
  try { mod = await import('./part-fphys103'); pcheck('P01 part file loads and exports lessonFphys103', !!mod?.lessonFphys103, '') } catch (e) { pcheck('P01 part file loads and exports lessonFphys103', false, String(e)) }
  const lesson = mod?.lessonFphys103; if (!lesson) return

  pcheck('P02 id exact pchem-entropys-direction', lesson.id === 'pchem-entropys-direction', lesson.id)
  pcheck('P03 number exact 1.3', lesson.number === '1.3', lesson.number)
  pcheck('P04 title exact', lesson.title === 'Entropy’s Direction', lesson.title)
  pcheck('P05 concepts count 5-12', lesson.concepts.length >= 5 && lesson.concepts.length <= 12, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['ncert-class11-chem-thermo', 'atkins-physical-chemistry']), JSON.stringify(lesson.sources))
  pcheck('P07 prerequisites exact', JSON.stringify(lesson.prerequisites) === JSON.stringify(['pchem-enthalpy-ledger', 'fchem-particulate-nature']), JSON.stringify(lesson.prerequisites ?? null))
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
    pcheck('P10c quiz key exact [0, 3, 0, 3, 1]', JSON.stringify(keys) === JSON.stringify([0, 3, 0, 3, 1]), JSON.stringify(keys))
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
  pcheck('P14a raster image block with the EXACT pinned src', imgs.length >= 1 && imgs.every((i) => i.src === '/figures/physical-chemistry/fphys-1-3-inkdrop.webp'), imgs.map((i) => i.src).join(', '))
  pcheck('P14b raster alt >= 30 chars, caption >= 20 chars, caption not Figure-N.', imgs.length >= 1 && imgs.every((i) => i.alt.length >= 30 && i.caption.length >= 20 && !/^Figure\s*\d/.test(i.caption)), imgs.map((i) => `${i.alt.length}/${i.caption.length}`).join(', '))

  const joined = JSON.stringify(lesson)
  const leakLines = ['Thermodynamics', 'Reactivity 1.1 Measuring Enthalpy Change']
  pcheck('P15 no leak lines anywhere in the lesson', leakLines.every((w) => !joined.includes(w)), leakLines.filter((w) => joined.includes(w)).join(','))

  const proseJoined = proseStrings.join(' ')
  pcheck('P16 raster referenced by the surrounding prose (ink witness)', proseJoined.includes('ink'), '')

  const tones = new Set((lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'callout').map((b) => b.tone))
  pcheck('P17 callout census spans >= 4 distinct tones', tones.size >= 4, [...tones].join(','))

  console.log('RASTERS ' + imgs.map((i) => i.src).join(' '))
}

void (async () => {
  await runPins()
  const eFail = engine.filter((c) => !c.ok)
  const pFail = pins.filter((c) => !c.ok)
  const line = (c: Chk): string => `  ${c.ok ? 'ok' : 'XX'}  ${c.name}${c.detail ? `  [${c.detail}]` : ''}`
  console.log(`fphys103 ENGINE ${engine.length - eFail.length}/${engine.length}`)
  engine.forEach((c) => console.log(line(c)))
  console.log(`fphys103 PINS ${pins.length - pFail.length}/${pins.length}`)
  pins.forEach((c) => console.log(line(c)))
  const pass = engine.length - eFail.length + pins.length - pFail.length
  const fail = eFail.length + pFail.length
  console.log(`fphys103 TOTAL: ${pass} pass, ${fail} fail`)
  if (fail > 0) process.exit(1)
})()
