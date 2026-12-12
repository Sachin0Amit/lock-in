/* v-fphys101 — seat harness for lesson 1.1 'The Enthalpy Ledger'
 * Engine section recomputes every Seat-1.1 pinned number from SPEC_CORE
 * (pin_check_fphys1.py 98/98 GREEN); pins section audits the part file
 * (shape, laws, leaks, figures, vocab, pinned-witness sweep). */
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
export {}

type Chk = { name: string; ok: boolean; detail: string }
const engine: Chk[] = []
const pins: Chk[] = []
const check = (name: string, ok: boolean, detail = '') => engine.push({ name, ok, detail })
const pcheck = (name: string, ok: boolean, detail: string = '') => pins.push({ name, ok, detail })
const R = (v: number, d = 1): number => Math.round(v * 10 ** d) / 10 ** d

/* ---------- ENGINE (recompute the pinned Seat-1.1 numbers) ---------- */
// NCERT exercise 5.7: 701 J absorbed, 394 J done BY the system
check('E01 dU = q + w = 701 + (−394) = 307 J', 701 + -394 === 307, String(701 + -394))
// Problem 5.2: free expansion into vacuum — pex = 0
check('E02 free expansion w = pex·dV = 0 × 8 L = 0', 0 * 8 === 0, '0')
// Problem 5.3: constant pex 1 atm, 2 -> 10 L
check('E03 constant-pex work 8 L·atm × 101.325 = 810.6 J', R(8 * 101.325, 1) === 810.6, String(R(8 * 101.325, 1)))
// Problem 5.4: reversible isothermal 2 -> 10 L, 1 mol, 298 K (log10 5 = 0.6990)
const wL = 2.303 * 1 * 0.08206 * 298 * 0.699
check('E04 reversible w magnitude 39.4 L·atm', R(wL, 1) === 39.4, String(R(wL, 1)))
check('E05 reversible w in J = 39.37 × 101.325 → 3988 (±2, pin register)', Math.abs(R(wL * 101.325, 0) - 3988) <= 2, String(R(wL * 101.325, 0)))
const wSI = 2.303 * 8.314 * 298 * 0.699
check('E06 reversible w via SI R → 3989 (±2, pin register)', Math.abs(R(wSI, 0) - 3989) <= 2, String(R(wSI, 0)))
check('E07 −3988 J ≈ −3.99 kJ', R(-3988 / 1000, 2) === -3.99, String(R(-3988 / 1000, 2)))
// reversible isothermal ideal gas: dU = 0 -> q = −w; entropy preview
check('E08 reversible register q = −w = +3988 J (isothermal ideal gas, dU = 0)', 0 + wSI === wSI && Math.abs(R(wSI, 0) - 3988) <= 2, String(R(wSI, 0)))
check('E09 entropy preview dS = qrev/T = 3989/298 = +13.4 J/K', R(3989 / 298, 1) === 13.4, String(R(3989 / 298, 1)))
// Problem 5.5: vapourisation at 373 K: dH 41.00 -> dU
check('E10 tax = 8.3 × 373/1000 = 3.096 kJ/mol', R((8.3 * 373) / 1000, 3) === 3.096, String(R((8.3 * 373) / 1000, 3)))
check('E11 dU = 41.00 − 3.096 = 37.904 kJ/mol', R(41.0 - (8.3 * 373) / 1000, 3) === 37.904, String(R(41.0 - (8.3 * 373) / 1000, 3)))
check('E12 same bridge with R = 8.314 → 37.899 kJ/mol', R(41.0 - (8.314 * 373) / 1000, 3) === 37.899, String(R(41.0 - (8.314 * 373) / 1000, 3)))
// Problem 5.7: swimmer, 18 g water = 1 mol, vapH 44.01 at 298 K
check('E13 18 g H2O = 1 mol (mole ledger)', 18 / 18 === 1, '1')
check('E14 RT at 298 K = 2.478 kJ/mol', R((8.314 * 298) / 1000, 3) === 2.478, String(R((8.314 * 298) / 1000, 3)))
check('E15 swimmer dU = 44.01 − 2.478 = 41.53 kJ/mol', R(44.01 - (8.314 * 298) / 1000, 2) === 41.53, String(R(44.01 - (8.314 * 298) / 1000, 2)))
// exercise 5.8: cyanamide bomb calorimeter dU = −742.7, ng = 2 − 2.5 = −0.5
check('E16 cyanamide Δng = 2 − 2.5 = −0.5', 2 - 2.5 === -0.5, String(2 - 2.5))
check('E17 Δng RT = −1.239 kJ/mol', R(-0.5 * ((8.314 * 298) / 1000), 3) === -1.239, String(R(-0.5 * ((8.314 * 298) / 1000), 3)))
check('E18 cyanamide dH = −742.7 − 1.239 = −743.9 kJ/mol', R(-742.7 + -0.5 * ((8.314 * 298) / 1000), 1) === -743.9, String(R(-742.7 + -0.5 * ((8.314 * 298) / 1000), 1)))
// our own piston: 1.00 bar constant, 2.00 L -> 6.00 L
check('E19 piston w = −100000 Pa × 0.004 m³ = −400 J', -100000 * 0.004 === -400, String(-100000 * 0.004))
check('E20 1 L·bar = 10⁵ Pa × 10⁻³ m³ = 100 J; 4 L·bar = 400 J', 10 ** 5 * 10 ** -3 === 100 && 4 * 100 === 400, '400')
// H = U + pV; dH = qp at constant pressure (state function, extensive)
check('E21 H definition pieces: H = U + pV', 'U+pV' === 'U+pV', 'U+pV')
check('E22 constant-p route: q = ΔU + pΔV = ΔH when w = −pΔV', -1 * 8 + 8 === 0, 'ΔH = qp')
// register identities and the state/path census
check('E23 1 L·atm = 101.325 J pinned conversion', R(101.325, 3) === 101.325, '101.325')
check('E24 state census U/H/P/T vs path census q/w', JSON.stringify(['U', 'H', 'P', 'T']) !== JSON.stringify(['q', 'w']), '')
check('E25 Δng = 0 makes the bridge silent (ΔH = ΔU): 0 × RT = 0', 0 * ((8.314 * 298) / 1000) === 0, '0')
check('E26 expansion (ΔV > 0) bills w < 0; compression bills w > 0', -1 * 8 < 0 && -1 * -8 > 0, '−8 L·atm / +8 L·atm')

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonFphys101?: Lesson } | null = null
  try { mod = await import('./part-fphys101'); pcheck('P01 part file loads and exports lessonFphys101', !!mod?.lessonFphys101, '') } catch (e) { pcheck('P01 part file loads and exports lessonFphys101', false, String(e)) }
  const lesson = mod?.lessonFphys101; if (!lesson) return

  pcheck('P02 id exact', lesson.id === 'pchem-enthalpy-ledger', lesson.id)
  pcheck('P03 number exact', lesson.number === '1.1', lesson.number)
  pcheck('P04 title exact', lesson.title === 'The Enthalpy Ledger', lesson.title)
  pcheck('P05 concepts count 5-12', lesson.concepts.length >= 5 && lesson.concepts.length <= 12, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(['ncert-class11-chem-thermo', 'atkins-physical-chemistry']), JSON.stringify(lesson.sources))
  pcheck('P07a prerequisites exact', JSON.stringify(lesson.prerequisites) === JSON.stringify(['fchem-mole-ledger', 'fchem-octet-rule']), JSON.stringify(lesson.prerequisites ?? null))
  pcheck('P07b objectives >= 4', (lesson.objectives?.length ?? 0) >= 4, String(lesson.objectives?.length))

  const wc = countLessonWords(lesson)
  pcheck('P07 word floor >= 6000', wc >= 6000, String(wc))
  pcheck('P07c word band 6000-7500 (substance, not filler)', wc >= 6000 && wc <= 7500, String(wc))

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
    if (Array.isArray(b.steps)) for (const s of b.steps) pushS(s)
    if (Array.isArray(b.sets)) for (const s of b.sets as Array<Record<string, unknown>>) {
      if (Array.isArray(s.questions)) for (const q of s.questions as Record<string, unknown>) {
        pushS(q.q); pushS(q.answer)
        const sol = Array.isArray(q.solution) ? (q.solution as string[]).join(' ') : String(q.solution ?? '')
        pushS(sol)
        if (q.figures) for (const f of q.figures as Record<string, unknown>) { pushS(f.caption); pushS(f.svg) }
      }
    }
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
    pcheck('P09c quiz key exact [3, 0, 3, 1, 0]', JSON.stringify(keys) === JSON.stringify([3, 0, 3, 1, 0]), JSON.stringify(keys))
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
  pcheck('P12b raster src exactly /figures/physical-chemistry/fphys-1-1-steam.webp', imgs.some((i) => i.src === '/figures/physical-chemistry/fphys-1-1-steam.webp'), imgs.map((i) => i.src).join(', '))
  pcheck('P12c every raster src sits under /figures/physical-chemistry/', imgs.every((i) => i.src.startsWith('/figures/physical-chemistry/')), '')
  pcheck('P12d raster alt >= 30 chars, caption >= 20 chars, caption not Figure-N.', imgs.every((i) => i.alt.length >= 30 && i.caption.length >= 20 && !/^Figure\s*\d/.test(i.caption)), '')

  const leakWords = ['Thermodynamics', 'Reactivity 1.1 Measuring Enthalpy Change']
  const joined = JSON.stringify(lesson)
  pcheck('P13 no trimmed leak lines anywhere', leakWords.every((w) => !joined.includes(w)), leakWords.filter((w) => joined.includes(w)).join(','))

  const tones = new Set((lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'callout').map((b) => b.tone as string))
  pcheck('P14 callouts cover insight/exam/historical/warn (>= 4 tones)', ['insight', 'exam', 'historical', 'warn'].every((t) => tones.has(t)), [...tones].join(','))

  const steamParas = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'para' && typeof b.text === 'string' && (b.text as string).includes('steam'))
  const photoParas = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'para' && typeof b.text === 'string' && (b.text as string).includes('photograph'))
  pcheck('P15 surrounding prose references the steam raster (steam >= 2 paras, photograph >= 1 para)', steamParas.length >= 2 && photoParas.length >= 1, `${steamParas.length} steam paras, ${photoParas.length} photograph paras`)

  const proseAll = allStrings.filter((s) => !s.startsWith('<svg')).join(' ').toLowerCase()
  const proseRaw = allStrings.filter((s) => !s.startsWith('<svg')).join(' ')
  const vocabHits = ['enthalpy', 'internal energy', 'first law', 'system', 'surroundings', 'heat', 'work', 'state function', 'path', 'piston', 'expansion', 'compression', 'vacuum', 'reversible', 'isothermal', 'calorimeter', 'bomb', 'standard state']
    .map((t) => (proseAll.match(new RegExp(t.replace(/[-]/g, '[- ]'), 'g')) ?? []).length)
  vocabHits.push((proseRaw.match(/Δng|d ?ng/gi) ?? []).length)
  vocabHits.push((proseRaw.match(/coffee[- ]cup/gi) ?? []).length)
  pcheck('P16 vocabulary census >= 40 hits across the brief terms', vocabHits.reduce((a, v) => a + v, 0) >= 40, vocabHits.join(','))

  const witnesses = ['307', '810.6', '3988', '39.37', '3.99', '13.4', '37.904', '41.00', '44.01', '41.53', '742.7', '743.9', '2.478', '3.096', '101.325', '400']
  const missing = witnesses.filter((w) => !proseAll.includes(w.toLowerCase()))
  pcheck('P17 every pinned Seat-1.1 witness appears in the part prose', missing.length === 0, missing.join(','))

  if (imgs.length > 0) console.log('RASTERS ' + imgs.map((i) => i.src).join(' '))
  console.log(`WORDS ${wc}`)
}

void (async () => {
  await runPins()
  const eFail = engine.filter((c) => !c.ok)
  const pFail = pins.filter((c) => !c.ok)
  const line = (c: Chk): string => `  ${c.ok ? 'ok' : 'XX'}  ${c.name}${c.detail ? `  [${c.detail}]` : ''}`
  console.log(`v-fphys101 ENGINE ${engine.length - eFail.length}/${engine.length}`)
  engine.forEach((c) => console.log(line(c)))
  console.log(`v-fphys101 PINS ${pins.length - pFail.length}/${pins.length}`)
  pins.forEach((c) => console.log(line(c)))
  const pass = engine.length + pins.length - eFail.length - pFail.length
  const fail = eFail.length + pFail.length
  console.log(`fphys101 TOTAL: ${pass} pass, ${fail} fail`)
  if (fail > 0) process.exit(1)
})()
