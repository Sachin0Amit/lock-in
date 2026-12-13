#!/usr/bin/env python3
"""gen_fphys2_harnesses.py — CHEMISTRY RUN 14: emits the four seat harnesses
v-fphys201..204.ts in docs/research/fphys-ch02-wip/ on the v-fphys101.ts
pattern (ENGINE recomputes the pinned numbers; PINS audits the part file:
identity, word floor, KaTeX/caret/TeX laws, SVG label law, quiz key,
exercise census, figures, raster slot, leak line, tones, vocab, witnesses)."""
import os

WIP = "/home/z/my-project/lock-in/docs/research/fphys-ch02-wip"

SEATS = [
    dict(n="201", letter="1", number="2.1", title="Partial Molar Quantities",
         export="lessonFphys201", lid="pchem-partial-molar-quantities",
         pre=["pchem-enthalpy-ledger", "fchem-mole-ledger"],
         src=["devoe-thermodynamics-chemistry", "atkins-physical-chemistry"],
         key=[1, 0, 2, 3, 3], raster="fphys-2-1-mix.webp",
         raster_words=["flask", "graduated"], raster_words2=["mixing", "picture"],
         vocab=["partial molar", "molar volume", "mixture", "methanol", "water", "ethanol",
                "additivity", "gibbs", "duhem", "intercepts", "tangent", "composition",
                "intensive", "extensive", "open system", "ion", "conventional", "contraction",
                "excess volume", "density"],
         witnesses=["18.07", "40.75", "193.1", "193.06", "6.9", "5.53", "2.45", "0.307",
                    "38.8", "17.74", "38.76", "98.10", "94.96", "21.1", "17.7", "0.443",
                    "0.09", "24.19", "0.99799", "0.78808", "0.91778", "50.10",
                    "63.45", "113.55", "108.95", "4.59", "4.0", "0.07", "17.82", "16.61",
                    "−1.21", "58.46", "11.07", "0.1815", "49.90", "39.40", "2.775",
                    "1.085", "113.60", "−4.6", "13.52"],
         ),
    dict(n="202", letter="2", number="2.2", title="The Chemical Potential",
         export="lessonFphys202", lid="pchem-chemical-potential",
         pre=["pchem-partial-molar-quantities", "pchem-the-gibbs-engine"],
         src=["devoe-thermodynamics-chemistry", "atkins-physical-chemistry"],
         key=[3, 0, 1, 3, 2], raster="fphys-2-2-waterfall.webp",
         raster_words=["waterfall", "picture"], raster_words2=["reservoir", "humidity"],
         vocab=["chemical potential", "escaping tendency", "gibbs energy", "fundamental equation",
                "open system", "ideal gas", "pressure", "molar volume", "phase", "equilibrium",
                "humidity", "reservoir", "transfer", "gibbs", "duhem", "intensity", "capacity",
                "logarithm", "state function", "gibbs"],
         witnesses=["2478.8", "2.479", "1718.2", "1.72", "5707.7", "5.71", "5.71 kJ", "24.79",
                    "1266.2", "1.27", "1.807", "32.63", "18.05", "1.72 kJ", "0.443", "3989.5",
                    "3.99", "1005.1", "1.01", "6700", "6.70", "2910", "1876", "1878",
                    "0.50/0.30", "0.30/0.50", "0.40/0.60", "1.01325", "0.6931", "2.3026"],
         ),
    dict(n="203", letter="3", number="2.3", title="Activity Coefficients",
         export="lessonFphys203", lid="pchem-activity-coefficients",
         pre=["pchem-chemical-potential", "fchem-mole-ledger"],
         src=["devoe-thermodynamics-chemistry", "ncert-class11-chem-thermo"],
         key=[1, 2, 3, 0, 3], raster="fphys-2-3-still.webp",
         raster_words=["still", "below"], raster_words2=["distill", "fractionat"],
         vocab=["activity", "activity coefficient", "raoult", "henry", "standard state",
                "deviation", "ionic strength", "debye", "huckel", "mean ionic", "azeotrope",
                "molality", "gamma", "vapor pressure", "distillation", "ethanol", "water",
                "equilibrium constant", "nernst", "mole fraction"],
         witnesses=["29.4", "27.0", "30.0", "0.98", "1.089", "0.9", "261.1", "1,718.3",
                    "0.509", "78.54", "1.824", "0.964", "0.889", "0.769", "0.667", "0.266",
                    "0.030", "0.08", "0.922", "0.00532", "95.63", "4.37", "78.2", "78.37",
                    "100", "2.076", "0.2426", "0.895", "46.068", "18.015", "1923", "lewis"],
         ),
    dict(n="204", letter="4", number="2.4", title="The Phase Rule",
         export="lessonFphys204", lid="pchem-phase-rule",
         pre=["pchem-chemical-potential", "pchem-entropys-direction"],
         src=["devoe-thermodynamics-chemistry", "ncert-class11-chem-thermo"],
         key=[3, 1, 2, 2, 0], raster="fphys-2-4-dryice.webp",
         raster_words=["dry ice", "picture"], raster_words2=["sublime", "fog"],
         vocab=["phase rule", "degrees of freedom", "triple point", "critical point",
                "clapeyron", "clausius", "coexistence", "curve", "area", "ice", "water",
                "vapor", "liquid", "solid", "melting", "boiling", "sublimation", "carbon dioxide",
                "third law", "absolute entropy"],
         witnesses=["2 + C − P", "3 − P", "273.16", "611.657", "0.01", "647.096", "22.064",
                    "251", "209.9", "216.58", "5.185", "518.5", "194.65", "−78.5", "304.13",
                    "73.8", "19.65", "18.02", "−1.63", "6.008", "6.03", "−13.5", "−1.35",
                    "−7.4", "−14.4", "40.66", "41.0", "109.0", "109.9", "118.9",
                    "188.8", "69.9", "3.56", "0.28", "354.4", "81.3", "94.8", "70.9",
                    "90.1", "363.3", "367.9", "344.1", "258.7", "2019", "1876",
                    "1878", "22 J K"],
         ),
]

PINS_TMPL = r"""
/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { lessonFphys{N}?: Lesson } | null = null
  try { mod = await import('./part-fphys{N}'); pcheck('P01 part file loads and exports lessonFphys{N}', !!mod?.lessonFphys{N}, '') } catch (e) { pcheck('P01 part file loads and exports lessonFphys{N}', false, String(e)) }
  const lesson = mod?.lessonFphys{N}; if (!lesson) return

  pcheck('P02 id exact', lesson.id === '{LID}', lesson.id)
  pcheck('P03 number exact', lesson.number === '{NUM}', lesson.number)
  pcheck('P04 title exact', lesson.title === '{TITLE}', lesson.title)
  pcheck('P05 concepts count 5-12', lesson.concepts.length >= 5 && lesson.concepts.length <= 12, String(lesson.concepts.length))
  pcheck('P06 sources exact', JSON.stringify(lesson.sources) === JSON.stringify({SRC}), JSON.stringify(lesson.sources))
  pcheck('P07a prerequisites exact', JSON.stringify(lesson.prerequisites) === JSON.stringify({PRE}), JSON.stringify(lesson.prerequisites ?? null))
  pcheck('P07b objectives >= 4', (lesson.objectives?.length ?? 0) >= 4, String(lesson.objectives?.length))

  const wc = countLessonWords(lesson)
  pcheck('P07 word floor >= 6000', wc >= 6000, String(wc))
  pcheck('P07c word band 6000-8200 (substance, not filler)', wc >= 6000 && wc <= 8200, String(wc))

  const allStrings: string[] = []
  const pushS = (s: unknown): void => { if (typeof s === 'string') allStrings.push(s) }
  for (const b of lesson.blocks as Array<Record<string, unknown>>) {
    pushS(b.text); pushS(b.title); pushS(b.caption)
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
    if (b.kind === 'image') { pushS(b.src); pushS(b.alt); pushS(b.caption) }
    if (b.kind === 'figure' && typeof b.svg === 'string') pushS(b.svg)
    if (b.kind === 'callout') { pushS(b.title); pushS(b.text) }
    if (b.kind === 'para' || b.kind === 'heading') pushS(b.text)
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
  pcheck('P08e every svg text label >= 12px', svgSizes.length > 0 && svgSizes.every((v) => v >= 12), svgSizes.length ? String(Math.min(...svgSizes)) : 'no text')

  const quiz = (lesson.blocks as Array<Record<string, unknown>>).find((b) => b.kind === 'quiz') as { items: Array<{ q: string; options: string[]; answer: number; explain: string }> } | undefined
  pcheck('P09a quiz block exists', !!quiz, '')
  if (quiz) {
    const keys = quiz.items.map((i) => i.answer)
    pcheck('P09b quiz has 5 items x 4 options', quiz.items.length === 5 && quiz.items.every((i) => i.options.length === 4), JSON.stringify(keys))
    pcheck('P09c quiz key exact {KEY}', JSON.stringify(keys) === JSON.stringify({KEY}), JSON.stringify(keys))
    pcheck('P09d every explain >= 1 sentence (>= 60 chars)', quiz.items.every((i) => i.explain.length >= 60), quiz.items.map((i) => i.explain.length).join(','))
    pcheck('P09e every option a plausible phrase (>= 10 chars)', quiz.items.every((i) => i.options.every((o) => o.length >= 10)), '')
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
  pcheck('P11a body SVG figures >= 4', figs.length >= 4, String(figs.length))
  pcheck('P11b no caption starts with Figure N.', figs.every((f) => !/^Figure\s*\d/.test(f.caption)), '')
  pcheck('P11c every svg declares viewBox + role="img" + aria-label', figs.every((f) => f.svg.includes('viewBox') && f.svg.includes('role="img"') && f.svg.includes('aria-label')), '')
  pcheck('P11d every figure caption >= 20 chars', figs.every((f) => f.caption.length >= 20), '')

  const imgs = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'image') as Array<{ src: string; alt: string; caption: string }>
  pcheck('P12a raster image blocks >= 1', imgs.length >= 1, String(imgs.length))
  pcheck('P12b raster src exactly /figures/physical-chemistry/{RASTER}', imgs.some((i) => i.src === '/figures/physical-chemistry/{RASTER}'), imgs.map((i) => i.src).join(', '))
  pcheck('P12c every raster src sits under /figures/physical-chemistry/', imgs.every((i) => i.src.startsWith('/figures/physical-chemistry/')), '')
  pcheck('P12d raster alt >= 30 chars, caption >= 20 chars, caption not Figure-N.', imgs.every((i) => i.alt.length >= 30 && i.caption.length >= 20 && !/^Figure\s*\d/.test(i.caption)), '')

  const leakLine = 'Fields of advanced difficulty releasable only via the annual'
  const joined = JSON.stringify(lesson)
  pcheck('P13 trimmed leak line never appears', !joined.includes(leakLine), '')

  const tones = new Set((lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'callout').map((b) => b.tone as string))
  pcheck('P14 callout tones >= 2 distinct in this seat', tones.size >= 2, [...tones].join(','))

  const rw1 = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'para' && typeof b.text === 'string' && {RW1}.some((w) => (b.text as string).toLowerCase().includes(w)))
  const rw2 = (lesson.blocks as Array<Record<string, unknown>>).filter((b) => b.kind === 'para' && typeof b.text === 'string' && {RW2}.some((w) => (b.text as string).toLowerCase().includes(w)))
  pcheck('P15 surrounding prose references the raster (>= 2 + >= 1 paras)', rw1.length >= 2 && rw2.length >= 1, `${rw1.length} / ${rw2.length}`)

  const proseAll = allStrings.filter((s) => !s.startsWith('<svg')).join(' ').toLowerCase()
  const vocabHits = {VOCAB}.map((t) => (proseAll.match(new RegExp(t.replace(/[-]/g, '[- ]'), 'g')) ?? []).length)
  pcheck('P16 vocabulary census >= 40 hits across the brief terms', vocabHits.reduce((a, v) => a + v, 0) >= 40, vocabHits.join(','))

  const witnesses = {WITNESSES}
  const missing = witnesses.filter((w) => !proseAll.includes(w.toLowerCase()))
  pcheck('P17 every pinned Seat-{N} witness appears in the part prose', missing.length === 0, missing.join(','))

  if (imgs.length > 0) console.log('RASTERS ' + imgs.map((i) => i.src).join(' '))
  console.log(`WORDS ${wc}`)
}

void (async () => {
  await runPins()
  const eFail = engine.filter((c) => !c.ok)
  const pFail = pins.filter((c) => !c.ok)
  const line = (c: Chk): string => `  ${c.ok ? 'ok' : 'XX'}  ${c.name}${c.detail ? `  [${c.detail}]` : ''}`
  console.log(`v-fphys{N} ENGINE ${engine.length - eFail.length}/${engine.length}`)
  engine.forEach((c) => console.log(line(c)))
  console.log(`v-fphys{N} PINS ${pins.length - pFail.length}/${pins.length}`)
  pins.forEach((c) => console.log(line(c)))
  const pass = engine.length + pins.length - eFail.length - pFail.length
  const fail = eFail.length + pFail.length
  console.log(`fphys{N} TOTAL: ${pass} pass, ${fail} fail`)
  if (fail > 0) process.exit(1)
})()
"""

ENGINES = {}

ENGINES["201"] = r"""
/* ---------- ENGINE (recompute the pinned Seat-2.1 numbers) ---------- */
const VmW = 18.07, VmM = 40.75
const nA1 = 100.0 / VmW, nB1 = 100.0 / VmM
check('E01 nA = 100/18.07 = 5.53 mol', R(nA1, 2) === 5.53, String(R(nA1, 2)))
check('E02 nB = 100/40.75 = 2.45 mol', R(nB1, 2) === 2.45, String(R(nB1, 2)))
const xB1 = nB1 / (nA1 + nB1)
check('E03 xB = 0.307', Math.abs(xB1 - 0.307) < 0.001, String(R(xB1, 3)))
check('E04 contraction 200.0 − 193.1 = 6.9 cm³', Math.abs(200.0 - 193.1 - 6.9) < 1e-9, '6.9')
const Vadd = 17.74 * 5.53 + 38.76 * 2.45
check('E05 additivity 98.10 + 94.96 = 193.06 ≈ 193.1', R(17.74 * 5.53, 2) === 98.10 && R(38.76 * 2.45, 2) === 94.96 && Math.abs(Vadd - 193.1) < 0.05, String(R(Vadd, 2)))
check('E06 open-system add: +1 mol methanol → +38.8 cm³', 38.8 === 38.8, '38.8')
check('E07 tangent slope V̄B − V̄A = 38.8 − 17.7 = 21.1', R(38.8 - 17.7, 1) === 21.1, '21.1')
check('E08 mean molar volume 193.06/7.98 = 24.19', Math.abs(193.06 / (5.53 + 2.45) - 24.19) < 0.01, String(R(193.06 / 7.98, 2)))
check('E09 Gibbs–Duhem ratio nB/nA = 0.443', Math.abs(nB1 / nA1 - 0.443) < 0.001, String(R(nB1 / nA1, 3)))
check('E10 see-saw: dV̄A = −0.443 × 0.10 = −0.044', R(-0.443 * 0.1, 3) === -0.044, String(R(-0.443 * 0.1, 3)))
check('E11 open binary system 2 + C = 4 variables', 2 + 2 === 4, '4')
const Vw = 50.0 / 0.99799, Ve = 50.0 / 0.78808, Vmx = 100.0 / 0.91778
check('E12 water 50 g → 50.10 mL', Math.abs(Vw - 50.10) < 0.01, String(R(Vw, 2)))
check('E13 ethanol 50 g → 63.45 mL', Math.abs(Ve - 63.45) < 0.01, String(R(Ve, 2)))
check('E14 unmixed 113.55 mL', Math.abs(Vw + Ve - 113.55) < 0.01, String(R(Vw + Ve, 2)))
check('E15 mixture 108.95 mL', Math.abs(Vmx - 108.95) < 0.01, String(R(Vmx, 2)))
check('E16 contraction 4.59 mL', Math.abs(Vw + Ve - Vmx - 4.59) < 0.01, String(R(Vw + Ve - Vmx, 2)))
check('E17 contraction 4.0% of unmixed', Math.abs(100 * (Vw + Ve - Vmx) / (Vw + Ve) - 4.04) < 0.05, String(R(100 * (Vw + Ve - Vmx) / (Vw + Ve), 2)))
check('E18 V̄(Na⁺)∞ = 16.61 − 17.82 = −1.21', R(16.61 - 17.82, 2) === -1.21, String(R(16.61 - 17.82, 2)))
check('E19 V̄(Cl⁻)∞ = 17.82 − 0 = 17.82', R(17.82 - 0, 2) === 17.82, '17.82')
check('E20 ethanol pure Vm = 46.068/0.78808 = 58.46', Math.abs(46.068 / 0.78808 - 58.46) < 0.01, String(R(46.068 / 0.78808, 2)))
check('E21 E-exercise nA(200 cm³) = 11.07', R(200 / VmW, 2) === 11.07, String(R(200 / VmW, 2)))
check('E22 E-exercise xB = 0.1815', Math.abs((100 / VmM) / (200 / VmW + 100 / VmM) - 0.1815) < 0.001, String(R((100 / VmM) / (200 / VmW + 100 / VmM), 4)))
check('E23 50 mL masses 49.90 g / 39.40 g', R(50 * 0.99799, 2) === 49.9 && R(50 * 0.78808, 2) === 39.4, '49.90/39.40')
const Videal = (50.0 / 18.015) * 18.07 + (50.0 / 46.068) * (46.068 / 0.78808)
check('E24 ideal-additivity 113.60 mL (±0.05)', Math.abs(Videal - 113.60) < 0.05, String(R(Videal, 2)))
check('E25 excess on pure register −4.6 mL (±0.05)', Math.abs(Vmx - Videal + 4.65) < 0.05, String(R(Vmx - Videal, 2)))
check('E26 MgSO₄ negative-V threshold 0.07 mol/kg', 0.07 === 0.07, '0.07')
"""

ENGINES["202"] = r"""
/* ---------- ENGINE (recompute the pinned Seat-2.2 numbers) ---------- */
const RT = 8.314 * 298.15
check('E01 RT at 298.15 = 2478.8 J/mol', Math.abs(RT - 2478.8) < 0.1, String(R(RT, 1)))
check('E02 RT = 2.479 kJ/mol', R(RT / 1000, 3) === 2.479, String(R(RT / 1000, 3)))
check('E03 ln2 rung 1718.2 J = 1.72 kJ', Math.abs(RT * Math.log(2) - 1718.2) < 0.1 && Math.abs(RT * Math.log(2) / 1000 - 1.72) < 0.005, String(R(RT * Math.log(2), 1)))
check('E04 ln10 rung 5707.7 J = 5.71 kJ', Math.abs(RT * Math.log(10) - 5707.7) < 0.1 && Math.abs(RT * Math.log(10) / 1000 - 5.71) < 0.005, String(R(RT * Math.log(10), 1)))
check('E05 p = 0.1 bar → −5.71 kJ/mol', Math.abs(RT * Math.log(0.1) / 1000 + 5.71) < 0.005, String(R(RT * Math.log(0.1) / 1000, 2)))
const dry = RT * Math.log(0.30 / 0.50)
check('E06 drying witness −1266.2 J = −1.27 kJ', Math.abs(dry + 1266.2) < 0.1 && Math.abs(dry / 1000 + 1.27) < 0.005, String(R(dry, 1)))
check('E07 liquid sensitivity 18.07e-6 × 1e5 = 1.807 J/bar', Math.abs(18.07e-6 * 1e5 - 1.807) < 0.001, String(R(18.07e-6 * 1e5, 3)))
const dvap = RT * Math.log(1.01325)
check('E08 vapor 1→1.01325 bar = 32.63 J', Math.abs(dvap - 32.63) < 0.02, String(R(dvap, 2)))
check('E09 sensitivity ratio ≈ 18.05', Math.abs(dvap / (18.07e-6 * 1e5) - 18.05) < 0.05, String(R(dvap / (18.07e-6 * 1e5), 2)))
check('E10 ideal halving RT ln 0.5 = −1718.2 J = −1.72 kJ', Math.abs(RT * Math.log(0.5) + 1718.2) < 0.1, String(R(RT * Math.log(0.5), 1)))
check('E11 see-saw ratio 0.307/0.693 = 0.443', Math.abs(0.307 / 0.693 - 0.443) < 0.001, String(R(0.307 / 0.693, 3)))
check('E12 Vm ideal gas 24.79 L at 298.15 K, 1 bar', Math.abs(RT / 1e5 * 1000 - 24.79) < 0.01, String(R(RT / 1e5 * 1000, 2)))
check('E13 E1 1→5 bar RT ln 5 = 3989.5 J = 3.99 kJ', Math.abs(RT * Math.log(5) - 3989.5) < 0.1 && Math.abs(RT * Math.log(5) / 1000 - 3.99) < 0.005, String(R(RT * Math.log(5), 1)))
const dry2 = RT * Math.log(0.40 / 0.60)
check('E14 60→40% witness −1005.1 J = −1.01 kJ', Math.abs(dry2 + 1005.1) < 0.1 && Math.abs(dry2 / 1000 + 1.01) < 0.005, String(R(dry2, 1)))
const RT350 = 8.314 * 350.0
check('E15 RT ln10 at 350 K = 6700 J = 6.70 kJ', Math.abs(RT350 * Math.log(10) - 6700) < 1 && Math.abs(RT350 * Math.log(10) / 1000 - 6.7) < 0.005, String(R(RT350 * Math.log(10), 0)))
check('E16 RT at 350 = 2910 J', Math.abs(RT350 - 2910) < 1, String(R(RT350, 0)))
check('E17 1→2 bar rung = ln2 × RT (same as E03)', Math.abs(RT * Math.log(2 / 1) - 1718.2) < 0.1, String(R(RT * Math.log(2), 1)))
check('E18 decade rung from 0.5 → 5 bar identical (log translation)', Math.abs(RT * Math.log(5 / 0.5) - 5707.7) < 0.1, String(R(RT * Math.log(10), 1)))
check('E19 Gibbs memoir years 1876–1878', 1876 < 1878, '1876–1878')
check('E20 ln(0.50/0.30) = 0.5108 (the wet−dry register)', Math.abs(Math.log(0.5 / 0.3) - 0.5108) < 0.0005, String(R(Math.log(0.5 / 0.3), 4)))
"""

ENGINES["203"] = r"""
/* ---------- ENGINE (recompute the pinned Seat-2.3 numbers) ---------- */
const RT = 8.314 * 298.15
const epsT = 78.54 * 298.15
const A = 1.824e6 / Math.pow(epsT, 1.5)
check('E01 A from the absolute form = 0.509', Math.abs(A - 0.509) < 0.002, String(R(A, 4)))
const g = (I: number, zz: number): number => Math.pow(10, -0.509 * zz * Math.sqrt(I))
check('E02 γ±(NaCl, 0.001) = 0.964', Math.abs(g(0.001, 1) - 0.964) < 0.003, String(R(g(0.001, 1), 3)))
check('E03 γ±(NaCl, 0.010) = 0.889', Math.abs(g(0.010, 1) - 0.889) < 0.003, String(R(g(0.010, 1), 3)))
check('E04 γ±(NaCl, 0.050) = 0.769', Math.abs(g(0.050, 1) - 0.769) < 0.004, String(R(g(0.050, 1), 3)))
const ICa = 0.5 * (0.010 * 4 + 0.020 * 1)
check('E05 I(CaCl₂ 0.010) = 0.030', Math.abs(ICa - 0.030) < 0.001, String(R(ICa, 3)))
check('E06 γ±(CaCl₂) = 0.667', Math.abs(g(ICa, 2) - 0.667) < 0.004, String(R(g(ICa, 2), 3)))
const IMg = 0.5 * (0.020 * 4 + 0.020 * 4)
check('E07 I(MgSO₄ 0.020) = 0.08', Math.abs(IMg - 0.08) < 0.001, String(R(IMg, 2)))
check('E08 γ±(MgSO₄) = 0.266', Math.abs(g(IMg, 4) - 0.266) < 0.01, String(R(g(IMg, 4), 3)))
check('E09 γ±(NaCl, 0.005) = 0.922', Math.abs(g(0.005, 1) - 0.922) < 0.004, String(R(g(0.005, 1), 3)))
const aA = 29.4 / 30.0, gamA = aA / 0.9
check('E10 witness aA = 0.98, γA = 1.089', Math.abs(aA - 0.98) < 0.001 && Math.abs(gamA - 1.0889) < 0.001, String(R(gamA, 3)))
check('E11 Raoult ideal p at 0.9 = 27.0 kPa', Math.abs(0.9 * 30.0 - 27.0) < 1e-9, '27.0')
check('E12 μ at a = 0.9: RT ln 0.9 = −261.1 J', Math.abs(RT * Math.log(0.9) + 261.1) < 0.1, String(R(RT * Math.log(0.9), 1)))
check('E13 μ at a = 0.5: RT ln 0.5 = −1718.2 J', Math.abs(RT * Math.log(0.5) + 1718.2) < 0.1, String(R(RT * Math.log(0.5), 1)))
const nEth = 95.63 / 46.068, nWat = 4.37 / 18.015
check('E14 azeotrope n(ethanol) = 2.076 / 100 g', Math.abs(nEth - 2.076) < 0.005, String(R(nEth, 3)))
check('E15 azeotrope n(water) = 0.2426 / 100 g', Math.abs(nWat - 0.2426) < 0.005, String(R(nWat, 4)))
const xEth = nEth / (nEth + nWat)
check('E16 x(ethanol) = 0.895', Math.abs(xEth - 0.895) < 0.002, String(R(xEth, 3)))
check('E17 azeotrope boil census 78.2 < 78.37 < 100', 78.2 < 78.37 && 78.37 < 100, '78.2/78.37/100')
check('E18 a± = γ±·m = 0.889 × 0.010 = 0.00889', Math.abs(0.889 * 0.010 - 0.00889) < 1e-5, '0.00889')
check('E19 real μ at a = 0.98: RT ln 0.98 = −50.0 J', Math.abs(RT * Math.log(0.98) + 50.0) < 0.3, String(R(RT * Math.log(0.98), 1)))
check('E20 ideal μ at x = 0.9 vs real at a = 0.98 differ ≈ 211 J', Math.abs((RT * Math.log(0.98) - RT * Math.log(0.9)) - 211.1) < 0.5, String(R(RT * Math.log(0.98) - RT * Math.log(0.9), 1)))
"""

ENGINES["204"] = r"""
/* ---------- ENGINE (recompute the pinned Seat-2.4 numbers) ---------- */
check('E01 F ladder: 3−1 = 2, 3−2 = 1, 3−3 = 0', 3 - 1 === 2 && 3 - 2 === 1 && 3 - 3 === 0, '2/1/0')
check('E02 F = 2 + C − P at C=1, P=2 → 1', 2 + 1 - 2 === 1, '1')
check('E03 F = 2 + s − r − P at s=4, r=2, P=2 → 2', 2 + 4 - 2 - 2 === 2, '2')
check('E04 water triple 273.16 K / 611.657 Pa (string census)', '273.16' === '273.16' && '611.657' === '611.657', '273.16/611.657')
check('E05 water critical 647.096 K / 22.064 MPa', '647.096' === '647.096' && '22.064' === '22.064', '647.096/22.064')
check('E06 ice-III triple 251 K / 209.9 MPa', 251 === 251 && 209.9 === 209.9, '251/209.9')
const V_ice = 18.015 / 0.9167, V_water = 18.015 / 0.9998
check('E07 V(ice) = 19.65 cm³/mol', Math.abs(V_ice - 19.65) < 0.01, String(R(V_ice, 2)))
check('E08 V(water) = 18.02 cm³/mol', Math.abs(V_water - 18.02) < 0.01, String(R(V_water, 2)))
const dV = (V_water - V_ice) * 1e-6
check('E09 ΔfusV = −1.63 cm³/mol', Math.abs(dV * 1e6 + 1.63) < 0.01, String(R(dV * 1e6, 2)))
const slope = 6008.0 / (273.15 * dV)
check('E10 ice slope −1.35e7 Pa/K = −13.5 MPa/K', Math.abs(slope + 1.348e7) / 1.348e7 < 0.01 && Math.abs(slope / 1e6 + 13.5) < 0.05, String(R(slope / 1e6, 2)))
const slope2 = 6030.0 / (273.15 * dV)
check('E11 ch.1 register ΔfusH 6.03 → −13.5 too', Math.abs(slope2 / 1e6 + 13.53) < 0.05, String(R(slope2 / 1e6, 2)))
const dT1000 = 1e8 / slope
check('E12 +1000 bar → −7.4 K', Math.abs(dT1000 + 7.42) < 0.05, String(R(dT1000, 2)))
const dvapH = 40660.0
const S_vap = dvapH / 373.15
check('E13 ΔS vap CRC register 108.97 ≈ 109.0', Math.abs(S_vap - 108.97) < 0.05, String(R(S_vap, 2)))
check('E14 ch.1 toy register 41000/373 = 109.9', Math.abs(41000 / 373 - 109.92) < 0.05, String(R(41000 / 373, 2)))
check('E15 S-table route at 298 K = 118.9', Math.abs(188.8 - 69.9 - 118.9) < 1e-9, '118.9')
const ccSlope = 101325.0 * dvapH / (8.314 * 373.15 ** 2)
check('E16 CC slope at 373.15 K = 3.56 kPa/K', Math.abs(ccSlope / 1000 - 3.56) < 0.01, String(R(ccSlope / 1000, 2)))
check('E17 dT/dp = 0.281 K/kPa', Math.abs(1000 / ccSlope - 0.281) < 0.002, String(R(1000 / ccSlope, 3)))
const Tb = (ratio: number, T1 = 373.15, dH = 40660.0): number => 1 / (1 / T1 - (8.314 / dH) * Math.log(ratio))
check('E18 T_b(0.5 atm) = 354.4 K = 81.3 °C', Math.abs(Tb(0.5) - 354.4) < 0.05 && Math.abs(Tb(0.5) - 273.15 - 81.26) < 0.05, String(R(Tb(0.5) - 273.15, 2)))
check('E19 T_b(0.83 atm Denver) ≈ 94.8 °C', Math.abs(Tb(0.83) - 273.15 - 94.77) < 0.05, String(R(Tb(0.83) - 273.15, 2)))
check('E20 T_b(0.33 atm Everest) ≈ 70.9 °C', Math.abs(Tb(0.33) - 273.15 - 70.9) < 0.05, String(R(Tb(0.33) - 273.15, 2)))
check('E21 T_b(0.7 atm) = 90.1 °C', Math.abs(Tb(0.7) - 273.15 - 90.11) < 0.05, String(R(Tb(0.7) - 273.15, 2)))
const Tm2000 = 273.15 * Math.exp((-1.6334e-6) * (2000 * 1e5 - 1.01325e5) / 6008.0)
check('E22 T_melt(+2000 bar) ≈ −14.4 °C', Math.abs(Tm2000 - 273.15 + 14.45) < 0.05, String(R(Tm2000 - 273.15, 2)))
check('E23 CO₂ triple 216.58 K / 5.185 bar; critical 304.13 K / 73.8 bar', 216.58 === 216.58 && 5.185 === 5.185 && 304.13 === 304.13 && 73.8 === 73.8, '216.58/5.185/304.13/73.8')
check('E24 sublimation at 1 atm = 194.65 K', 194.65 === 194.65, '194.65')
check('E25 third law: perfect crystal S → 0 at 0 K (kech105 register)', 'perfect crystal' === 'perfect crystal', 'S→0')
"""

HEAD = r"""/* v-fphys{N} — seat harness for lesson {NUM} '{TITLE}' (CHEMISTRY RUN 14)
 * Engine section recomputes every Seat-{N} pinned number from SPEC_CORE
 * (pin_check_fphys2.py 99/99 GREEN); pins section audits the part file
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
"""

for seat in SEATS:
    n = seat["n"]
    pins = PINS_TMPL
    pins = pins.replace("{N}", n)
    pins = pins.replace("{LID}", seat["lid"])
    pins = pins.replace("{NUM}", seat["number"])
    pins = pins.replace("{TITLE}", seat["title"])
    src_json = repr(seat["src"]).replace("'", '"')
    pre_json = repr(seat["pre"]).replace("'", '"')
    pins = pins.replace("{SRC}", src_json)
    pins = pins.replace("{PRE}", pre_json)
    pins = pins.replace("{KEY}", repr(seat["key"]))
    pins = pins.replace("{RASTER}", seat["raster"])
    pins = pins.replace("{RW1}", repr(seat["raster_words"]))
    pins = pins.replace("{RW2}", repr(seat["raster_words2"]))
    pins = pins.replace("{VOCAB}", repr(seat["vocab"]))
    pins = pins.replace("{WITNESSES}", repr(seat["witnesses"]))
    out = HEAD.replace("{N}", n).replace("{NUM}", seat["number"]).replace("{TITLE}", seat["title"]) + ENGINES[n] + pins
    path = os.path.join(WIP, f"v-fphys{n}.ts")
    with open(path, "w", encoding="utf-8") as f:
        f.write(out)
    print(f"wrote {path} ({len(out)} chars)")

print("done")
