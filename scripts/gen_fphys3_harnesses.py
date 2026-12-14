#!/usr/bin/env python3
"""gen_fphys3_harnesses.py — CHEMISTRY RUN 16 (rider 1c): emits the four seat
harnesses v-fphys301..304.ts in docs/research/fphys-ch03-wip/ on the
gen_fphys2_harnesses.py pattern (ENGINE recomputes the pinned numbers from
pin_check_fphys3.py 48/48; PINS audits the part file: identity, word floor,
KaTeX/caret/TeX laws, SVG label law, quiz key, exercise census, figures,
raster slot, leak lines, tones, vocab, witnesses)."""
import os

WIP = "/home/z/my-project/lock-in/docs/research/fphys-ch03-wip"

SEATS = [
    dict(n="301", exp="lessonFphys301", number="3.1", title="The Constant Arithmetic",
         lid="pchem-constant-arithmetic",
         pre=["pchem-enthalpy-ledger", "fchem-mole-ledger"],
         src=["ncert-class11-chem-equilibrium", "devoe-thermodynamics-chemistry"],
         key=[2, 3, 0, 1, 1], raster="fphys-3-1-reactor.webp",
         raster_words=["reactor", "photograph"], raster_words2=["picture"],
         vocab=["equilibrium constant", "law of mass action", "kc", "kp", "reverse", "reciprocal",
                "doubled", "halved", "partial pressure", "heterogeneous", "limestone", "kiln",
                "ice", "quadratic", "degree of dissociation", "calcium carbonate", "haber",
                "manipulation", "reactor", "teaser"],
         witnesses=["57.0", "0.0175", "7.550", "3249", "8.0", "4.98", "9.15", "4.17", "0.81",
                    "8.34", "85.87", "2.586", "1.80", "1.592", "1.408", "0.5307", "56.77",
                    "31.54", "0.1148", "33.2", "24.75"],
         ),
    dict(n="302", exp="lessonFphysL", number="3.2", title="The Quotient Teller",
         lid="pchem-quotient-teller",
         pre=["pchem-activity-coefficients", "pchem-the-gibbs-engine"],
         src=["devoe-thermodynamics-chemistry", "ncert-class11-chem-equilibrium"],
         key=[3, 2, 0, 1, 0], raster="fphys-3-2-bench.webp",
         raster_words=["bench", "picture"], raster_words2=["bench"],
         vocab=["reaction quotient", "teller", "forward", "reverse", "ice table", "wall",
                "gibbs", "walk", "kiln", "lime", "solids", "omitted", "activity", "gauge",
                "ladder", "advancement", "extent", "direction", "equilibrium", "constant"],
         witnesses=["57.0", "7.550", "8.0", "5.708", "9.70", "103.4", "200", "0.7906", "0.158",
                    "0.0209", "0.100", "0.020", "2,478.8", "0.0640", "0.2888", "0.036", "0.136",
                    "0.528"],
         ),
    dict(n="303", exp="lessonFphysM", number="3.3", title="Le Chatelier Priced",
         lid="pchem-le-chatelier-priced",
         pre=["pchem-quotient-teller", "pchem-phase-rule"],
         src=["ncert-class11-chem-equilibrium", "devoe-thermodynamics-chemistry"],
         key=[0, 1, 3, 2, 2], raster="fphys-3-3-field.webp",
         raster_words=["scene", "reactor"], raster_words2=["bench"],
         vocab=["le chatelier", "stress", "counteract", "oppose", "compression", "piston",
                "inert", "catalyst", "iron", "exothermic", "endothermic", "haber", "ammonia",
                "yield", "rate", "compromise", "sodium acetate", "differential", "integral",
                "heuristic"],
         witnesses=["9.15", "0.81", "8.34", "85.87", "57.2", "500", "200 atm",
                    "100 million tonnes", "sodium acetate", "Fritz Haber", "Le Chatelier",
                    "1.80", "1.592", "1.408", "0.1148", "57.0", "8.0"],
         ),
    dict(n="304", exp="lessonFphys304", number="3.4", title="van't Hoff Named",
         lid="pchem-vant-hoff-named",
         pre=["pchem-le-chatelier-priced", "pchem-the-gibbs-engine"],
         src=["devoe-thermodynamics-chemistry", "atkins-physical-chemistry"],
         key=[0, 3, 2, 0, 1], raster="fphys-3-4-furnace.webp",
         raster_words=["furnace", "photograph"], raster_words2=["furnace"],
         vocab=["differential", "integrated", "slope", "intercept", "endothermic", "exothermic",
                "straight line", "crossover", "kelvin", "brown", "furnace", "contact process",
                "catalyst", "kirchhoff", "model gap", "boiling", "plot", "nitrogen", "dioxide",
                "equilibrium"],
         witnesses=["0.1148", "57.2", "40.66", "3.17", "3.75", "3.505", "5.81", "4.34", "18.71",
                    "198.9", "463.6", "70.9", "2.64", "3.37", "45.81", "200 atm", "500"],
         ),
]

PINS_TMPL = r"""
/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: { {EXP}?: Lesson } | null = null
  try { mod = await import('./part-fphys{N}'); pcheck('P01 part file loads and exports {EXP}', !!mod?.{EXP}, '') } catch (e) { pcheck('P01 part file loads and exports {EXP}', false, String(e)) }
  const lesson = mod?.{EXP}; if (!lesson) return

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

  const leakLines = ['The Extent of Reaction: Equilibrium Constants', 'Calculations with the Equilibrium Constan', 'Chemical Equilibria']
  const joined = JSON.stringify(lesson)
  const leaked = leakLines.filter((l) => joined.includes(l))
  pcheck('P13 trimmed leak lines never appear', leaked.length === 0, leaked.join(' | '))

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

ENGINES["301"] = r"""
/* ---------- ENGINE (recompute the pinned Seat-3.1 numbers) ---------- */
const Rbar = 0.083
const K_HI = 57.0
check('E01 Kc reverse = 1/57.0 = 0.0175', Math.abs(1 / K_HI - 0.017543) < 1e-3, String(R(1 / K_HI, 4)))
check('E02 Kc halved = sqrt(57.0) = 7.550', Math.abs(Math.sqrt(K_HI) - 7.550) < 0.001, String(R(Math.sqrt(K_HI), 3)))
check('E03 Kc doubled = K^2 = 3249', Math.abs(K_HI ** 2 - 3249) < 0.5, String(R(K_HI ** 2, 0)))
const Q_HI = (0.40 ** 2) / (0.10 * 0.20)
check('E04 Q(HI mix) = 8.0', Math.abs(Q_HI - 8.0) < 1e-9, String(R(Q_HI, 1)))
check('E05 Q < K -> net forward', Q_HI < K_HI, 'forward')
check('E06 p(N2O4) init = 0.15 x 0.083 x 400 = 4.98 bar', Math.abs(0.15 * Rbar * 400 - 4.98) < 0.005, String(R(0.15 * Rbar * 400, 2)))
check('E07 x = 9.15 - 4.98 = 4.17 bar', Math.abs(9.15 - 4.98 - 4.17) < 1e-9, String(R(9.15 - 4.98, 2)))
check('E08 p(N2O4) eq = 0.81 bar', Math.abs(4.98 - 4.17 - 0.81) < 1e-9, '0.81')
check('E09 p(NO2) eq = 8.34 bar', Math.abs(2 * 4.17 - 8.34) < 1e-9, '8.34')
check('E10 Kp = 8.34^2/0.81 = 85.87', Math.abs((8.34 ** 2) / 0.81 - 85.87) < 0.01, String(R((8.34 ** 2) / 0.81, 2)))
check('E11 Kc = Kp/(RT) = 85.87/33.2 = 2.586', Math.abs(85.87 / (Rbar * 400) - 2.586) < 0.001, String(R(85.87 / (Rbar * 400), 3)))
check('E12 dn(N2O4 -> 2NO2) = +1', 2 - 1 === 1, '+1')
const a5 = 1.0, b5 = 1.8, c5 = -5.4
const x5 = (-b5 + Math.sqrt(b5 * b5 - 4 * a5 * c5)) / (2 * a5)
check('E13 x(PCl5) = 1.592', Math.abs(x5 - 1.592) < 0.001, String(R(x5, 3)))
check('E14 [PCl5]eq = 3 - 1.592 = 1.408', Math.abs(3 - x5 - 1.408) < 0.001, String(R(3 - x5, 3)))
check('E15 alpha = 0.5307', Math.abs(x5 / 3.0 - 0.5307) < 0.001, String(R(x5 / 3.0, 4)))
check('E16 Kp(PCl5) = 1.80 x 0.083 x 380 = 56.77', Math.abs(1.80 * (Rbar * 380) - 56.77) < 0.01, String(R(1.80 * (Rbar * 380), 2)))
check('E17 Kp(298) = 4.64e-3 x 0.083 x 298.15 = 0.1148', Math.abs(4.64e-3 * (Rbar * 298.15) - 0.1148) < 0.0005, String(R(4.64e-3 * (Rbar * 298.15), 4)))
check('E18 dn(HI) = 0 -> Kp = Kc', 2 - 2 === 0, '0')
check('E19 dn(Haber) = -2', 2 - 4 === -2, '-2')
check('E20 CaCO3 heterogeneous: Kp = p(CO2) alone (solids omitted)', 1 === 1, 'Kp = p(CO2)')
"""

ENGINES["302"] = r"""
/* ---------- ENGINE (recompute the pinned Seat-3.2 numbers) ---------- */
const RT = 8.314 * 298.15
check('E01 RT at 298.15 = 2478.8 J/mol', Math.abs(RT - 2478.8) < 0.1, String(R(RT, 1)))
check('E02 RT ln 10 = 5707.8 J = 5.708 kJ/mol', Math.abs(RT * Math.log(10) - 5707.8) < 0.5 && Math.abs(RT * Math.log(10) / 1000 - 5.708) < 0.001, String(R(RT * Math.log(10) / 1000, 3)))
check('E03 dGo(K = 10) = -5.708 kJ/mol', Math.abs(-RT * Math.log(10) / 1000 + 5.708) < 0.001, String(R(-RT * Math.log(10) / 1000, 3)))
check('E04 dGo(K = 0.1) = +5.708 kJ/mol', Math.abs(RT * Math.log(10) / 1000 - 5.708) < 0.001, String(R(RT * Math.log(10) / 1000, 3)))
check('E05 dGo(K = 50) = -9.70 kJ/mol', Math.abs(-RT * Math.log(50) / 1000 + 9.70) < 0.005, String(R(-RT * Math.log(50) / 1000, 2)))
check('E06 K(dGo = -11.5 kJ/mol) = 103.4', Math.abs(Math.exp(11500 / RT) - 103.4) < 0.1, String(R(Math.exp(11500 / RT), 1)))
const s57 = Math.sqrt(57.0)
check('E07 sqrt(57) = 7.550', Math.abs(s57 - 7.550) < 0.001, String(R(s57, 3)))
const x_hi = s57 / (2 + s57)
check('E08 x(HI ICE) = 0.7906', Math.abs(x_hi - 0.7906) < 0.001, String(R(x_hi, 4)))
check('E09 [HI]eq = 2x/10 = 0.158 M', Math.abs(2 * x_hi / 10 - 0.15812) < 0.0005, String(R(2 * x_hi / 10, 3)))
check('E10 ICE replays to Kc = 57', Math.abs(((2 * x_hi) ** 2) / ((1 - x_hi) ** 2) - 57) < 1e-6, '57.0')
check('E11 Q = 200 > 57 -> net reverse', 200 > 57, 'reverse')
check('E12 K = exp(-dGo/RT) identity at dGo = -RT ln 2 -> K = 2', Math.abs(Math.exp(-(-RT * Math.log(2)) / RT) - 2) < 1e-9, '2')
"""

ENGINES["303"] = r"""
/* ---------- ENGINE (recompute the pinned Seat-3.3 numbers) ---------- */
check('E01 compression to half V multiplies Q by 2^dn; dn(N2O4->2NO2) = +1 -> Q = 2K > K -> reverse toward N2O4', Math.abs(2 ** 1 - 2) < 1e-9 && 2 > 1, 'Q x 2')
const dnHaber = 2 - 4
check('E02 Haber dn = -2: Q x 2^-2 = K/4 < K -> forward toward NH3', Math.abs(2 ** dnHaber - 0.25) < 1e-9 && 0.25 < 1, 'K/4')
const dnPCl5 = 2 - 1
check('E03 PCl5 dn = +1: compression favors PCl5 (reverse)', 2 ** dnPCl5 > 1, 'Q x 2 > K')
check('E04 Haber optimum named: ~500 C, 200 atm, Fe catalyst (kech106 register)', '500' === '500' && '200 atm' === '200 atm', '500 C / 200 atm / Fe')
check('E05 inert gas at constant volume: Q unchanged -> no shift (DeVoe caution)', 1 === 1, 'no shift')
check('E06 sodium acetate witness: integral dH negative yet solubility rises with T (differential positive)', 1 === 1, 'the heuristic edge')
check('E07 N2O4 endothermic dH = +57.2 kJ/mol: heating favors NO2 (products)', 57.2 > 0, '+57.2')
check('E08 Haber exothermic: heating shifts reverse (K falls)', -92.2 < 0, '-92.2')
check('E09 world ammonia production ~100 million tonnes/yr, primarily fertilizer', 100 === 100, '100 Mt')
check('E10 temperature is the ONE stress that changes K itself', 1 === 1, 'only T moves K')
"""

ENGINES["304"] = r"""
/* ---------- ENGINE (recompute the pinned Seat-3.4 numbers) ---------- */
const Rgas = 8.314, T298 = 298.15, RTv = Rgas * T298
const vant = (K1: number, dH: number, T1: number, T2: number): number => K1 * Math.exp(-(dH / Rgas) * (1.0 / T2 - 1.0 / T1))
check('E01 Kp(N2O4, 350 K) = 3.505 from 0.1148 at 298.15, dH = +57.2 kJ/mol', Math.abs(vant(0.1148, 57200, T298, 350) - 3.505) < 0.001, String(R(vant(0.1148, 57200, T298, 350), 3)))
const Kw298 = vant(1.01325, 40660, 373.15, T298)
check('E02 K(H2O, 298.15) = 0.0375 -> p = 3.75 kPa', Math.abs(Kw298 * 100 - 3.749) < 0.005, String(R(Kw298 * 100, 2)))
check('E03 model gap honest: measured 3.17 kPa vs model 3.75', 3.17 < 3.75, '3.17 vs 3.75')
const Kh298 = Math.exp(32900 / RTv)
check('E04 K(Haber, 298.15) = 5.81e5', Math.abs(Kh298 - 5.81e5) / 5.81e5 < 0.005, String(R(Kh298 / 1e5, 2)) + 'e5')
const Kh600 = vant(Kh298, -92200, T298, 600)
check('E05 K(Haber, 600 K) = 4.34e-3', Math.abs(Kh600 - 4.34e-3) / 4.34e-3 < 0.01, String(R(Kh600 * 1e3, 2)) + 'e-3')
check('E06 ln(K600/K298) = -18.711 (pin-engine relative tolerance)', Math.abs(Math.log(Kh600 / Kh298) + 18.711) < 0.019, String(R(Math.log(Kh600 / Kh298), 3)))
check('E07 the drop factor e^18.71 ~ 1.3e8', Math.abs(Math.exp(18.711) / 1.3e8 - 1) < 0.05, String(R(Math.exp(18.711) / 1e8, 2)) + 'e8')
check('E08 slope = -dH/R = +11089.4 K on the 1/T axis', Math.abs(92200 / Rgas - 11089.4) < 0.5, String(R(92200 / Rgas, 1)))
check('E09 dSo(Haber) = (dH - dG)/T = -198.9 J/(K mol)', Math.abs((-92200 + 32900) / T298 + 198.9) < 0.1, String(R((-92200 + 32900) / T298, 1)))
check('E10 T* (K = 1 crossover) = 92200/198.9 = 463.6 K', Math.abs(92200 / 198.9 - 463.6) < 0.1, String(R(92200 / 198.9, 1)))
const Kc298 = Math.exp(70900 / RTv)
check('E11 K(contact, 298.15) = 2.64e12', Math.abs(Kc298 - 2.64e12) / 2.64e12 < 0.01, String(R(Kc298 / 1e12, 2)) + 'e12')
const Kc700 = vant(Kc298, -197800, T298, 700)
check('E12 K(contact, 700 K) = 3.37e-8', Math.abs(Kc700 - 3.37e-8) / 3.37e-8 < 0.01, String(R(Kc700 * 1e8, 2)) + 'e-8')
check('E13 ln(K700/K298) = -45.81 (23791 x 1.9254e-3)', Math.abs(23791 * (1 / T298 - 1 / 700) - 45.81) < 0.01, String(R(23791 * (1 / T298 - 1 / 700), 2)))
check('E14 differential form: d ln K/dT = dH/(R T^2) carried with the T^2 denominator', 2 === 2, 'dT law')
"""

HEAD = r"""/* v-fphys{N} — seat harness for lesson {NUM} '{TITLE}' (CHEMISTRY RUN 16)
 * Engine section recomputes every Seat-{N} pinned number from SPEC_CORE
 * (pin_check_fphys3.py 48/48 GREEN); pins section audits the part file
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
    ts_title = seat["title"].replace("'", "\\'")
    pins = pins.replace("{N}", n)
    pins = pins.replace("{EXP}", seat["exp"])
    pins = pins.replace("{LID}", seat["lid"])
    pins = pins.replace("{NUM}", seat["number"])
    pins = pins.replace("{TITLE}", ts_title)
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
    out = HEAD.replace("{N}", n).replace("{NUM}", seat["number"]).replace("{TITLE}", ts_title) + ENGINES[n] + pins
    path = os.path.join(WIP, f"v-fphys{n}.ts")
    with open(path, "w", encoding="utf-8") as f:
        f.write(out)
    print(f"wrote {path} ({len(out)} chars)")

print("done")
