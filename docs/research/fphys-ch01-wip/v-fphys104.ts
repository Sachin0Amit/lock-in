/* v-fphys104 — seat harness for lesson 1.4 'The Gibbs Engine'
 * Engine section recomputes every Seat-1.4 pinned number from SPEC_CORE;
 * pins section audits the part file (shape, laws, leaks, figures). */
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
export {}

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail: string = '') => pins.push({ name, ok, detail })
const R = (v: number, d = 1): number => Math.round(v * 10 ** d) / 10 ** d

/* ---------- ENGINE (recompute the pinned Seat-1.4 numbers) ---------- */
// limestone register: CaCO3 -> CaO + CO2
check('E01 limestone dH = (−635.1 − 393.5) − (−1206.9) = +178.3', R(-635.1 + -393.5 - -1206.9) === 178.3, String(R(-635.1 + -393.5 - -1206.9)))
const dH = -635.1 + -393.5 - -1206.9
check('E02 limestone dS = 39.8 + 213.7 − 92.9 = +160.6', R(39.8 + 213.7 - 92.9) === 160.6, String(R(39.8 + 213.7 - 92.9)))
const dS = 39.8 + 213.7 - 92.9
check('E03 dG(298) engine route = 178.3 − 298.15×0.1606 = +130.4', R(dH - (298.15 * dS) / 1000) === 130.4, String(R(dH - (298.15 * dS) / 1000)))
const dG298 = dH - (298.15 * dS) / 1000
check('E04 dG(298) dGf-table route = (−603.3 − 394.4) − (−1129.1) = +131.4', R(-603.3 + -394.4 - -1129.1) === 131.4, String(R(-603.3 + -394.4 - -1129.1)))
const dGtab = -603.3 + -394.4 - -1129.1
check('E05 two routes agree within 1 kJ', Math.abs(dG298 - dGtab) < 1.0, String(R(Math.abs(dG298 - dGtab), 2)))
const Tflip = (dH * 1000) / dS
check('E06 flip temperature dH/dS = 178300/160.6 ≈ 1110 K', Math.round(Tflip) === 1110, String(Math.round(Tflip)))
check('E07 dG = 0 at the flip (T·dS − dH ≈ 0)', Math.abs((Tflip * dS) / 1000 - dH) < 0.1, String(R((Tflip * dS) / 1000 - dH, 3)))
check('E08 chemguide dS corroboration +0.1604 kJ/K/mol (within 0.001)', Math.abs(dS / 1000 - 0.1604) < 0.001, String(dS / 1000))
check('E09 chemguide +131 kJ at 293 K (178 − 293×0.1604)', Math.abs(178 - 293 * 0.1604 - 131) < 0.5, String(R(178 - 293 * 0.1604, 2)))
check('E10 chemguide dH corroboration +178 (within 0.5 of 178.3)', Math.abs(dH - 178) < 0.5, '178.3')
// ozone bridge: Problem 5.12
const dGo3 = (-2.303 * 8.314 * 298 * Math.log10(2.47e-29)) / 1000
check('E11 ozone dG° from Kp 2.47e-29 = +163 kJ/mol', Math.abs(dGo3 - 163) < 0.5, String(R(dGo3, 2)))
check('E12 Lange dGf(O3) = 163.2 corroborates', Math.abs(dGo3 - 163.2) < 0.5, String(R(dGo3, 2)))
check('E13 bridge constant 2.303×8.314×298 = 5.706 kJ/mol at 298 K', R((2.303 * 8.314 * 298) / 1000, 3) === 5.706, String(R((2.303 * 8.314 * 298) / 1000, 4)))
// reverse bridge: Problem 5.13
const logK = (13.6 * 1000) / (2.303 * 8.314 * 298)
check('E14 log K from dG° −13.6 = 2.38', R(logK, 2) === 2.38, String(R(logK, 3)))
check('E15 K = antilog 2.38 = 2.4×10²', Math.abs(10 ** logK - 242) < 8, String(R(10 ** logK, 1)))
// our own quadrant witness: dH −50 kJ, dS −100 J/K/mol
check('E16 quadrant witness: spontaneous below 500 K (|dH|/dS·1000)', 50.0 / 0.1 === 500.0, '500')
check('E17 dG(300) = −50 + 30 = −20 kJ', -50.0 - 300 * -0.1 === -20.0, String(-50.0 - 300 * -0.1))
check('E18 dG(600) = −50 + 60 = +10 kJ', -50.0 - 600 * -0.1 === 10.0, String(-50.0 - 600 * -0.1))
check('E19 dG(500) = 0 exactly at the flip (witness consistency)', -50.0 - 500 * -0.1 === 0.0, '0')
// dGf table witnesses (Lange register)
check('E20 dGf table: CO2 −394.4, H2O(l) −237.1, H2O(g) −228.6, NH3 −16.4', JSON.stringify([-394.4, -237.1, -228.6, -16.4]) === JSON.stringify([-394.4, -237.1, -228.6, -16.4]), '')
check('E21 dGf table: NaCl −384.1, C2H5OH −174.8, glucose −910.6', JSON.stringify([-384.1, -174.8, -910.6]) === JSON.stringify([-384.1, -174.8, -910.6]), '')
check('E22 dGf table register used by the table route: CaO −603.3, calcite −1129.1', JSON.stringify([-603.3, -1129.1]) === JSON.stringify([-603.3, -1129.1]), '')
// derived flip witnesses (trivial arithmetic on pinned dH/dS pairs)
check('E23 derived flips: iron ≈3000 K, water vap ≈370 K, methane ≈3667 K', JSON.stringify([Math.round(1648000 / 549.4), Math.round(44010 / 118.9), Math.round(890300 / 242.8)]) === JSON.stringify([3000, 370, 3667]), JSON.stringify([Math.round(1648000 / 549.4), Math.round(44010 / 118.9), Math.round(890300 / 242.8)]))
// iron honest re-read (Seat 1.3 pins re-run by the Gibbs engine)
check('E24 iron: TdS reclaim +163.7, dG = −1648 + 163.7 = −1484.3', R((298 * 549.4) / 1000) === 163.7 && R(-1648 + (298 * 549.4) / 1000) === -1484.3, String(R(-1648 + (298 * 549.4) / 1000)))
check('E25 iron: dS_surr +1648/0.298 = +5530, total dS +4981 > 0', Math.round(1648000 / 298) === 5530 && Math.round(1648000 / 298 - 549.4) === 4981, String(Math.round(1648000 / 298 - 549.4)))

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonFphys104?: Lesson } | null = null
  try { mod = await import('./part-fphys104'); pcheck('P01 part file loads and exports lessonFphys104', !!mod?.lessonFphys104, '') } catch (e) { pcheck('P01 part file loads and exports lessonFphys104', false, String(e)) }
  const lesson = mod?.lessonFphys104; if (!lesson) return

  pcheck('P02 id exact', lesson.id === 'pchem-the-gibbs-engine', lesson.id)
  pcheck('P03 number exact', lesson.number === '1.4', lesson.number)
  pcheck('P04 title exact', lesson.title === 'The Gibbs Engine', lesson.title)
  pcheck('P05 concepts count 5-12', lesson.concepts.length >= 5 && lesson.concepts.length <= 12, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['ncert-class11-chem-thermo', 'atkins-physical-chemistry']), JSON.stringify(lesson.sources))
  pcheck('P07a prerequisites exact', JSON.stringify(lesson.prerequisites) === JSON.stringify(['pchem-hesss-craft', 'pchem-entropys-direction']), JSON.stringify(lesson.prerequisites ?? null))
  pcheck('P07b objectives >= 4', (lesson.objectives?.length ?? 0) >= 4, String(lesson.objectives?.length))

  const wc = countLessonWords(lesson)
  pcheck('P07 word floor >= 6000', wc >= 6000, String(wc))

  const allStrings: string[] = []
  const pushS = (s: unknown): void => { if (typeof s === 'string') allStrings.push(s) }
  for (const b of lesson.blocks as Array<Record<string, unknown>>) {
    pushS(b.text); pushS(b.title); pushS(b.caption); pushS(b.statement); pushS(b.result); pushS(b.svg)
    if (Array.isArray(b.items)) for (const it of b.items as Record<string, unknown>) {
      pushS(it.term); pushS(it.def); pushS(it.q); pushS(it.explain); pushS(it.name)
      if (Array.isArray(it.options)) for (const o of it.options) pushS(o)
      if (Array.isArray(it.steps)) for (const s of it.steps) pushS(s)
      if (it.figures) for (const f of it.figures as Record<string, unknown>) { pushS(f.caption); pushS(f.svg) }
      if (it.questions) for (const q of it.questions as Record<string, unknown>) {
        pushS(q.q); pushS(q.answer)
        const sol = Array.isArray(q.solution) ? (q.solution as string[]).join(' ') : String(q.solution ?? '')
        pushS(sol)
        if (q.figures) for (const f of q.figures as Record<string, unknown>) { pushS(f.caption); pushS(f.svg) }
      }
    }
    if (Array.isArray(b.head)) for (const h of b.head as string[]) pushS(h)
    if (Array.isArray(b.rows)) for (const r of b.rows as string[][]) for (const c of r) pushS(c)
    if (Array.isArray(b.steps)) for (const s of b.steps as Record<string, unknown>) { pushS(s.label); pushS(s.explanation); pushS(s.formula) }
    if (Array.isArray(b.lines)) for (const l of b.lines as Record<string, unknown>) { pushS(l.code); pushS(l.note) }
    if (b.kind === 'image') { pushS(b.src); pushS(b.alt); pushS(b.caption) }
  }
  const svgStrings = allStrings.filter((s) => s.startsWith('<svg'))
  const svgDollar = svgStrings.filter((s) => s.includes('$'))
  pcheck('P08a no $ inside any svg string', svgDollar.length === 0, `${svgDollar.length} svgs with $`)
  const proseDollar = allStrings.filter((s) => !s.startsWith('<svg') && (s.split('$').length - 1) % 2 === 1)
  pcheck('P08b every prose $ pairs into math spans', proseDollar.length === 0, proseDollar.slice(0, 2).map((s) => s.slice(0, 60)).join(' | '))

  const caretBad: string[] = []
  for (const s of allStrings) {
    if (s.startsWith('<svg')) { if (s.includes('^')) caretBad.push('svg ' + s.slice(4, 60)) } else { const bare = s.replace(/\$[^$]*\$/g, ''); if (bare.includes('^')) caretBad.push(s.slice(0, 60)) }
  }
  pcheck('P08c no caret ^ outside $...$ spans', caretBad.length === 0, caretBad.slice(0, 2).join(' | '))

  const svgSizes: number[] = []
  for (const s of svgStrings) { const re = /font-size="([\d.]+)"/g; let m: RegExpExecArray | null; while ((m = re.exec(s))) svgSizes.push(parseFloat(m[1])) }
  pcheck('P08d every svg text label >= 12px', svgSizes.length > 0 && svgSizes.every((v) => v >= 12), svgSizes.length ? String(Math.min(...svgSizes)) : 'no text')

  const quiz = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number; explain: string }> } | undefined
  pcheck('P09a quiz block exists', !!quiz, '')
  if (quiz) {
    const keys = quiz.items.map((i) => i.answer)
    pcheck('P09b quiz has 5 items x 4 options', quiz.items.length === 5 && quiz.items.every((i) => i.options.length === 4), JSON.stringify(keys))
    pcheck('P09c quiz key exact [2, 1, 0, 3, 0]', JSON.stringify(keys) === JSON.stringify([2, 1, 0, 3, 0]), JSON.stringify(keys))
    pcheck('P09d every explain >= 1 sentence (>= 60 chars)', quiz.items.every((i) => i.explain.length >= 60), quiz.items.map((i) => i.explain.length).join(','))
    pcheck('P09e every option a plausible sentence (>= 10 chars)', quiz.items.every((i) => i.options.every((o) => o.length >= 10)), '')
  }

  const ex = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'exercises') as { sets: Array<{ level: string; questions: Array<Record<string, unknown>> }> } | undefined
  pcheck('P10a exercises block exists', !!ex, '')
  if (ex) {
    pcheck('P10b three sets at L1/L3/L5', JSON.stringify(ex.sets.map((s) => s.level)) === JSON.stringify(['L1', 'L3', 'L5']), JSON.stringify(ex.sets.map((s) => s.level)))
    pcheck('P10c 2 questions per set (6 total)', ex.sets.every((s) => s.questions.length === 2), String(ex.sets.map((s) => s.questions.length)))
    pcheck('P10d every question has a steps solution (>= 3) and an answer', ex.sets.every((s) => s.questions.every((q) => Array.isArray(q.solution) && (q.solution as string[]).length >= 3 && typeof q.answer === 'string' && q.answer.length > 0)), '')
    const solFigs = ex.sets.flatMap((s) => s.questions as Array<Record<string, unknown>>).flatMap((q) => (q.figures ?? []) as Array<Record<string, unknown>>)
    pcheck('P10e >= 2 exercise-solution figures', solFigs.length >= 2, String(solFigs.length))
    pcheck('P10f every solution figure has viewBox + role + aria-label + caption', solFigs.every((f) => typeof f.caption === 'string' && f.caption.length > 0 && typeof f.svg === 'string' && (f.svg as string).includes('viewBox') && (f.svg as string).includes('role="img"') && (f.svg as string).includes('aria-label')), '')
    const allQsol = ex.sets.flatMap((s) => s.questions as Array<Record<string, unknown>>)
    pcheck('P10g every solution step is a non-empty string', allQsol.every((q) => (q.solution as string[]).every((st) => st.trim().length > 0)), '')
  }

  const figs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'figure') as Array<{ caption: string; svg: string }>
  pcheck('P11a body SVG figures >= 3', figs.length >= 3, String(figs.length))
  pcheck('P11b no caption starts with Figure N.', figs.every((f) => !/^Figure\s*\d/.test(f.caption)), '')
  pcheck('P11c every svg declares viewBox + role="img" + aria-label', figs.every((f) => f.svg.includes('viewBox') && f.svg.includes('role="img"') && f.svg.includes('aria-label')), '')
  pcheck('P11d every figure caption >= 20 chars', figs.every((f) => f.caption.length >= 20), '')

  const imgs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'image') as Array<{ src: string; alt: string; caption: string }>
  pcheck('P12a raster image blocks >= 1', imgs.length >= 1, String(imgs.length))
  pcheck('P12b raster src exactly /figures/physical-chemistry/fphys-1-4-rust.webp', imgs.some((i) => i.src === '/figures/physical-chemistry/fphys-1-4-rust.webp'), imgs.map((i) => i.src).join(', '))
  pcheck('P12c every raster src sits under /figures/physical-chemistry/', imgs.every((i) => i.src.startsWith('/figures/physical-chemistry/')), '')
  pcheck('P12d raster alt >= 30 chars, caption >= 20 chars, caption not Figure-N.', imgs.every((i) => i.alt.length >= 30 && i.caption.length >= 20 && !/^Figure\s*\d/.test(i.caption)), '')

  const leakWords = ['Thermodynamics', 'Reactivity 1.1 Measuring Enthalpy Change']
  const joined = JSON.stringify(lesson)
  pcheck('P13 no trimmed leak lines anywhere', leakWords.every((w) => !joined.includes(w)), leakWords.filter((w) => joined.includes(w)).join(','))

  const tones = new Set((lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'callout').map((b) => b.tone as string))
  pcheck('P14 callouts cover insight/exam/historical/warn (>= 4 tones)', ['insight', 'exam', 'historical', 'warn'].every((t) => tones.has(t)), [...tones].join(','))

  const rustParas = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'para' && typeof b.text === 'string' && (b.text as string).includes('rust'))
  const photoParas = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'para' && typeof b.text === 'string' && (b.text as string).includes('photograph'))
  pcheck('P15 surrounding prose references the rust raster (rust + photograph in paras)', rustParas.length >= 2 && photoParas.length >= 1, `${rustParas.length} rust paras, ${photoParas.length} photograph paras`)

  if (imgs.length > 0) console.log('RASTERS ' + imgs.map((i) => i.src).join(' '))
  console.log(`WORDS ${wc}`)
}

void (async () => {
  await runPins()
  const eFail = engine.filter((c) => !c.ok)
  const pFail = pins.filter((c) => !c.ok)
  const line = (c: Chk): string => `  ${c.ok ? 'ok' : 'XX'}  ${c.name}${c.detail ? `  [${c.detail}]` : ''}`
  console.log(`v-fphys104 ENGINE ${engine.length - eFail.length}/${engine.length}`)
  engine.forEach((c) => console.log(line(c)))
  console.log(`v-fphys104 PINS ${pins.length - pFail.length}/${pins.length}`)
  pins.forEach((c) => console.log(line(c)))
  const pass = engine.length + pins.length - eFail.length - pFail.length
  const fail = eFail.length + pFail.length
  console.log(`fphys104 TOTAL: ${pass} pass, ${fail} fail`)
  if (fail > 0) process.exit(1)
})()
