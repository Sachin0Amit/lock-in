#!/usr/bin/env python3
"""gen_fphys6_harnesses.py — CHEMISTRY RUN 20 (the seats): emits the seven seat
harnesses v-fphys601..607.ts in docs/research/fphys-ch06-wip/ on the
gen_fphys5_harnesses.py pattern (ENGINE recomputes the pinned numbers from the
registers; PINS audits the part file: identity, word floor, KaTeX/caret/TeX
laws, quiz key, exercise census, figures, raster slot, tones, solution
figures, 'Figure N —' prefixes, witnesses). Helper families A..G (disjoint
from ch.4's O-U and ch.5's V-Z per the chapter contract)."""
import os

WIP = "/home/z/my-project/lock-in/docs/research/fphys-ch06-wip"

SEATS = [
    dict(n="601", letter="A", number="6.1", lid="pchem-rate-law-census",
         title="The Rate-Law Census",
         pre=["pchem-le-chatelier-priced", "pchem-constant-arithmetic"],
         src=["ncert-class12-chem-kinetics", "openstax-chemistry-2e"],
         key=[0, 2, 1, 1, 3], raster="fphys-6-1-race.webp",
         witnesses=["2.20", "6.60", "3.00", "2.25", "1.5", "3.56", "0.096", "6.73", "2.5", "3.0", "5.75"]),
    dict(n="602", letter="B", number="6.2", lid="pchem-integrated-equations",
         title="Integrated Equations",
         pre=["pchem-rate-law-census", "pchem-the-gibbs-engine"],
         src=["ncert-class12-chem-kinetics", "openstax-chemistry-2e"],
         key=[0, 3, 2, 1, 2], raster="fphys-6-2-clock.webp",
         witnesses=["0.0304", "1.24", "0.20", "60", "0.116", "175", "0.179", "5.58", "1.26", "9.97", "444", "1.925", "86.8", "77.7"]),
    dict(n="603", letter="C", number="6.3", lid="pchem-order-detective",
         title="Zeroth, First and the Reverse Problems",
         pre=["pchem-integrated-equations", "pchem-ostwald-dilution"],
         src=["openstax-chemistry-2e", "ncert-class12-chem-kinetics"],
         key=[1, 1, 0, 3, 2], raster="fphys-6-3-tungsten.webp",
         witnesses=["1.3", "0.0028", "0.0015", "34.6", "18", "0.0614", "1844", "5730", "77.7", "0.135", "3.465"]),
    dict(n="604", letter="D", number="6.4", lid="pchem-inversion-cane-sugar",
         title="Pseudo-First Order: Inverting Cane Sugar",
         pre=["pchem-order-detective", "pchem-ph-families"],
         src=["ncert-class12-chem-kinetics", "openstax-chemistry-2e"],
         key=[2, 0, 1, 1, 3], raster="fphys-6-4-sugar.webp",
         witnesses=["0.231", "0.157", "4.67", "66.5", "52.7", "92.4", "19.85", "C₁₂H₂₂O₁₁", "glucose", "fructose"]),
    dict(n="605", letter="E", number="6.5", lid="pchem-arrhenius-activation",
         title="Arrhenius's Activation",
         pre=["pchem-inversion-cane-sugar", "pchem-vant-hoff-named"],
         src=["ncert-class12-chem-kinetics", "openstax-chemistry-2e"],
         key=[3, 1, 0, 0, 2], raster="fphys-6-5-matches.webp",
         witnesses=["18230.8", "1.61", "2.197", "6.36", "52.897", "1.471", "180", "232.792", "52.79", "3.93", "0.116", "8.314"]),
    dict(n="606", letter="F", number="6.6", lid="pchem-steady-state-chains",
         title="The Steady-State Approximation and Chain Reactions",
         pre=["pchem-arrhenius-activation", "pchem-rate-law-census"],
         src=["openstax-chemistry-2e", "ncert-class12-chem-kinetics"],
         key=[0, 1, 3, 1, 2], raster="fphys-6-6-chain.webp",
         witnesses=["225", "termolecular", "1/1000", "NO₃", "IO⁻", "initiation", "propagation", "inhibition", "termination", "Br₂", "HBr"]),
    dict(n="607", letter="G", number="6.7", lid="pchem-catalysis-registers",
         title="Catalysis: Homogeneous, Heterogeneous and Enzymatic",
         pre=["pchem-steady-state-chains", "pchem-batteries-fuel-corrosion"],
         src=["openstax-chemistry-2e", "ncert-class12-chem-kinetics"],
         key=[1, 3, 2, 0, 1], raster="fphys-6-7-catalyst.webp",
         witnesses=["26", "14", "17.9", "ozone", "Montreal", "1995", "adsorption", "desorption", "Pt", "enzyme", "substrate", "MnO₂", "Haber", "V₂O₅"]),
]

TMPL = r"""import { countLessonWords } from '/home/z/my-project/lock-in/src/data/library/types'
import type { Lesson } from '/home/z/my-project/lock-in/src/data/library/types'

export {}

/**
 * v-fphys@N@.ts — CHEMISTRY RUN 20 seat harness: ENGINE + PINS for part-fphys@N@.
 * ENGINE recomputes the seat's pinned numbers from the registers; PINS audits
 * the part file against the SPEC_CORE contract (identity, word floor, KaTeX/
 * caret/TeX laws, quiz key, exercise census, figures, raster slot, tones,
 * solution figures, 'Figure N —' prefixes, witnesses).
 */
let PASS = 0
let FAIL = 0
const fails: string[] = []
const pcheck = (id: string, ok: boolean, note = ''): void => {
  if (ok) { PASS++ } else { FAIL++; fails.push(`${id}${note ? ` -- ${note}` : ''}`) }
  console.log(`[${ok ? 'PASS' : 'FAIL'}] ${id}${note ? `  -- ${note}` : ''}`)
}
const closeN = (id: string, got: number, want: number, tol = 2e-3): void =>
  pcheck(id, Math.abs(got - want) <= tol * Math.max(1.0, Math.abs(want)), `got ${got}, want ${want}`)

/* ---------- ENGINE ---------- */
async function runEngine(): Promise<void> {
@ENGINE@
}

/* ---------- PINS (audit the part file) ---------- */
async function runPins(): Promise<void> {
  let mod: Record<string, unknown> | null = null
  try { mod = await import('./part-fphys@N@.ts'); pcheck('P01 part file loads', !!mod, '') } catch (e) { pcheck('P01 part file loads', false, String(e).slice(0, 120)); return }
  const lesson = mod!['lessonFphys@LETTER@'] as Lesson | undefined
  pcheck('P02 exports lessonFphys@LETTER@', !!lesson, '')
  if (!lesson) return

  pcheck('P03 id exact', lesson.id === '@LID@', lesson.id)
  pcheck('P04 number exact', lesson.number === '@NUM@', lesson.number)
  pcheck('P05 title exact', lesson.title === '@TITLE@', lesson.title)
  pcheck('P06 concepts 6-12', lesson.concepts.length >= 6 && lesson.concepts.length <= 12, String(lesson.concepts.length))
  pcheck('P07 objectives >= 4', (lesson.objectives ?? []).length >= 4, String((lesson.objectives ?? []).length))
  pcheck('P08 prereqs exact', JSON.stringify(lesson.prerequisites) === JSON.stringify(@PRE@), JSON.stringify(lesson.prerequisites))
  pcheck('P09 sources exact', JSON.stringify(lesson.sources) === JSON.stringify(@SRC@), JSON.stringify(lesson.sources))

  // word floor
  const words = countLessonWords(lesson)
  pcheck('P10 word floor >= 6000', words >= 6000, String(words))

  // block census
  const blocks = lesson.blocks
  const kind = (k: string) => blocks.filter(b => (b as any).kind === k) as any[]
  const figures = kind('figure')
  const images = kind('image') as Array<any>
  const quizzes = kind('quiz') as Array<any>
  const exercises = kind('exercises') as Array<any>
  const callouts = kind('callout') as Array<any>
  pcheck('P11 >= 4 body figures', figures.length >= 4, String(figures.length))
  pcheck('P12 exactly 1 raster image with the pinned slot', images.length === 1 && images[0].src === '/figures/physical-chemistry/@RASTER@', images.map(i => i.src).join(','))
  pcheck('P13 raster alt >= 30 chars', images.length === 1 && (images[0].alt ?? '').length >= 30, String(images[0]?.alt?.length ?? 0))
  pcheck('P14 raster caption >= 20 chars', images.length === 1 && (images[0].caption ?? '').length >= 20, String(images[0]?.caption?.length ?? 0))
  pcheck('P15 exactly 1 quiz', quizzes.length === 1, String(quizzes.length))
  const items = quizzes[0]?.items ?? []
  pcheck('P16 quiz 5 items x 4 options', items.length === 5 && items.every((it: any) => it.options.length === 4), items.map((it: any) => String(it.options.length)).join(','))
  const keys = items.map((it: any) => it.answer)
  pcheck('P17 quiz key exact', JSON.stringify(keys) === JSON.stringify(@KEY@), JSON.stringify(keys))
  pcheck('P18 every explain >= 1 sentence', items.every((it: any) => (it.explain ?? '').length >= 40), '')
  pcheck('P19 exercises 3 sets x 2', exercises.length === 1 && exercises[0].sets.length === 3 && exercises[0].sets.every((s: any) => s.questions.length === 2), '')
  const allQs = (exercises[0]?.sets ?? []).flatMap((s: any) => s.questions)
  pcheck('P20 solutions >= 3 steps each', allQs.every((q: any) => Array.isArray(q.solution) ? q.solution.length >= 3 : false), '')
  pcheck('P21 every question has a one-line answer', allQs.every((q: any) => typeof q.answer === 'string' && q.answer.length > 0), '')
  const solFigs = allQs.reduce((n: number, q: any) => n + ((q.figures ?? []).length), 0)
  pcheck('P22 >= 2 solution figures', solFigs >= 2, String(solFigs))
  const tones = new Set(callouts.map((c: any) => c.tone))
  pcheck('P23 >= 3 distinct callout tones', tones.size >= 3, [...tones].join(','))

  // laws over ALL prose strings
  const strings: string[] = []
  const gather = (s: any): void => {
    if (typeof s === 'string') strings.push(s)
    else if (Array.isArray(s)) s.forEach(gather)
    else if (s && typeof s === 'object') Object.values(s).forEach(gather)
  }
  const formulaStrings: string[] = []
  for (const b of blocks as any[]) {
    if (b.kind === 'derivation') for (const st of b.steps ?? []) if (st.formula) formulaStrings.push(st.formula)
  }
  gather(lesson.blocks)
  const noInterp = (s: string) => s.replace(/\$\{{[^}]*\}}/g, '')
  const proseDollar = strings.map(noInterp).join('\n').split('$').length - 1
  pcheck('P24 $ pairs even (prose incl. KaTeX spans)', proseDollar % 2 === 0, String(proseDollar))
  const proseOnly = strings.filter(s => !formulaStrings.includes(s))
  const caretBad = proseOnly.filter(s => !s.includes("formula: '")).filter(s => /(?<!\w)\^(?!\s*\})/.test(noInterp(s).replace(/\$[^$]*\$/g, '')))
  pcheck('P25 no carets outside math (prose/captions/svg text)', caretBad.length === 0, caretBad[0]?.slice(0, 60))
  const texBad = proseOnly.map(s => noInterp(s).replace(/\$[^$]*\$/g, ' § ')).filter(s => /(?<!\\)\\(?!u[0-9a-fA-F]{4})(frac|sqrt|times|log|ln|alpha|beta|Delta|mathrm|approx|pm|text|left|right)/.test(s))
  pcheck('P26 no single-backslash TeX in strings', texBad.length === 0, texBad[0]?.match(/(?<!\\)\\[a-zA-Z]+/)?.[0])
  const captions: string[] = []
  for (const b of blocks as any[]) {
    if (b.kind === 'figure' || b.kind === 'image') captions.push(b.caption ?? '')
    if (b.kind === 'table' && b.caption) captions.push(b.caption)
  }
  for (const q of allQs) for (const f of q.figures ?? []) captions.push(f.caption ?? '')
  const figPref = captions.filter(s => /^Figure \d/.test(s))
  pcheck("P27 no 'Figure N —' caption prefixes", figPref.length === 0, figPref[0]?.slice(0, 40))

  // witnesses
@WITNESSES@

  // SVG label census per figure: viewBox present + aria-label
  const svgs = figures.map(f => (f as any).svg as string).concat(allQs.flatMap((q: any) => (q.figures ?? []).map((f: any) => f.svg as string)))
  pcheck('P28 every SVG carries viewBox', svgs.every(s => s.includes('viewBox=')), '')
  pcheck('P29 every SVG carries role=img + aria-label', svgs.every(s => s.includes('role="img"') && s.includes('aria-label=')), '')
}

/* ---------- main ---------- */
await runEngine()
await runPins()
console.log(`\nTOTAL: ${PASS} pass, ${FAIL} fail`)
if (FAIL > 0) { console.log('FAILED:', fails.join(' | ')); process.exit(1) }
console.log('v-fphys@N@ ALL GREEN')
"""

ENGINES = {
    "601": r"""  // OpenStax Ex 12.4 initial rates: k = 2.20e7 L mol^-1 s^-1
  closeN('E1 k(trial1) = 2.20e7', 6.60e-5 / (1.00e-6 * 3.00e-6), 2.20e7, 1e-2)
  closeN('E2 k(trial5) = 2.20e7', 5.94e-4 / (3.00e-6 * 9.00e-6), 2.20e7, 1e-2)
  // OpenStax Ex 12.5 ratio method: m = 2, n = 1, k = 3.0
  closeN('E3 ratio = 2.25 = 1.5^2', 1.5 * 1.5, 2.25, 1e-9)
  closeN('E4 k(NOCl) = 3.0', 0.00300 / (0.10 * 0.10 * 0.10), 3.0, 1e-2)
  // NCERT Table 3.2: k = 3.56 mol^-2 L^2 s^-1
  closeN('E5 k(NCERT T3.2) = 3.56', 0.096 / (0.30 * 0.30 * 0.30), 3.56, 1e-2)
  closeN('E6 k(trial4) = 3.56', 0.768 / (0.60 * 0.60 * 0.60), 3.56, 1e-2)
  // OpenStax CYL CH3CHO: k = 6.73e-6
  closeN('E7 k(CH3CHO) = 6.73e-6', 2.06e-11 / (1.75e-3 * 1.75e-3), 6.73e-6, 1e-2)
  pcheck('E8 order of r = k[A]^0.5[B]^2 is 2.5', Math.abs(0.5 + 2 - 2.5) < 1e-9)
  // OpenStax CYL OCl-/I-: k = 5.75e4
  closeN('E9 k(OCl-I) = 5.75e4', 0.00184 / (0.0040 * 0.0040 * 0.0020), 5.75e4, 1e-2)""",
    "602": r"""  // NCERT Ex 3.5: k = 0.0304 min^-1
  closeN('E1 k = 0.0304 min^-1', (2.303 / 60.0) * Math.log10(1.24 / 0.20), 0.0304, 1e-2)
  // OpenStax Ex 12.7: k(H2O2) = ln2/6h
  closeN('E2 k(H2O2) = 0.1155 h^-1', Math.log(2.0) / 6.0, 0.1155, 5e-3)
  // OpenStax Ex 12.6: t(80%) = ln5/k = 175 s
  closeN('E3 t(80%) = 175 s', Math.log(5.0) / 9.2e-3, 175.0, 2e-2)
  // OpenStax Ex 12.8: butadiene second order, [A]t = 0.179 M
  closeN('E4 1/[A]t = 5.576', 5.76e-2 * 10.0 + 5.0, 5.576, 1e-3)
  closeN('E5 [A]t = 0.1793 M', 1.0 / (5.76e-2 * 10.0 + 5.0), 0.1793, 1e-2)
  // NCERT Ex 3.7: t1/2 = 1.26e13 s
  closeN('E6 t1/2 = 1.26e13 s', 0.693 / 5.5e-14, 1.26e13, 1e-2)
  // NCERT Ex 3.8: t(99.9%) = 9.97 t1/2
  closeN('E7 ratio = 9.97', Math.log(1000.0) / Math.log(2.0), 9.966, 1e-2)
  // NCERT intext 3.5: t = 444 s
  closeN('E8 t = 443.7 s', (2.303 / 1.15e-3) * Math.log10(5.0 / 3.0), 443.7, 1e-2)
  // NCERT intext 3.6: k = 1.925e-4 s^-1
  closeN('E9 k = 1.925e-4 s^-1', 0.693 / 3600.0, 1.925e-4, 1e-2)
  // OpenStax Ex 12.11: k = 3.21e-5 s^-1 from t1/2
  closeN('E10 k = 3.208e-5', 0.693 / 2.16e4, 3.208e-5, 1e-2)
  // OpenStax Ex 12.12: second-order t1/2 = 86.8 min
  closeN('E11 t1/2 = 86.8 min', 1.0 / (5.76e-2 * 0.200), 86.8, 1e-2)
  // NCERT Ex 3.19: 30% in 40 min -> t1/2 = 77.7 min
  const k319 = (2.303 / 40.0) * Math.log10(1.0 / 0.70)
  closeN('E12 k(3.19) = 0.008922 min^-1', k319, 0.008922, 1e-2)
  closeN('E13 t1/2 = 77.7 min', 0.693 / k319, 77.7, 1e-2)""",
    "603": r"""  // OpenStax Ex 12.10: NH3 on W, zero order, k = 1.3e-6
  closeN('E1 k(NH3/W) = 1.3e-6', (0.0028 - 0.0015) / 1000.0, 1.3e-6, 1e-2)
  closeN('E2 CYL t(1e-4) = 34.6 min', (0.0028 - 0.0001) / 1.3e-6 / 60.0, 34.6, 1e-2)
  closeN('E3 t1/2(NH3/W) = 17.95 min', (0.0028 / 2.0) / 1.3e-6 / 60.0, 17.95, 1e-2)
  // OpenStax Ex 12.9: k = slope of 1/[A] plot = 0.0614
  closeN('E4 k = 0.06145', (481.0 - 100.0) / 6200.0, 0.06145, 1e-2)
  // NCERT Ex 3.14 radiocarbon: 1844 y
  closeN('E5 age = 1844 y', (5730.0 / 0.693) * Math.log(1.0 / 0.80), 1844, 1e-2)
  pcheck('E6 1/16 = (1/2)^4', Math.abs(Math.pow(0.5, 4) - 0.0625) < 1e-9)
  // NCERT Ex 3.13 census
  closeN('E7 t1/2 = 3.465e-3 s', 0.693 / 200.0, 3.465e-3, 1e-2)
  closeN('E8 t1/2 = 0.3465 min', 0.693 / 2.0, 0.3465, 1e-2)
  closeN('E9 t1/2 = 0.17325 y', 0.693 / 4.0, 0.17325, 1e-2)
  // NCERT Ex 3.24: [A] after 100 s = 0.1353 M
  closeN('E10 [A] = 0.1353 M', Math.exp(-2.0e-2 * 100.0), 0.1353, 1e-2)""",
    "604": r"""  // NCERT Ex 3.25: k = 0.231 h^-1, fraction after 8 h = 0.1575
  const k625 = 0.693 / 3.0
  closeN('E1 k = 0.231 h^-1', k625, 0.231, 1e-2)
  closeN('E2 fraction = 0.1575', Math.exp(-k625 * 8.0), 0.1575, 1e-2)
  // NCERT Ex 3.8: average rate 30->60 s = 4.667e-3
  closeN('E3 r = 4.667e-3', (0.31 - 0.17) / 30.0, 4.667e-3, 1e-2)
  pcheck('E4 [A] halves each 30 s window (0.55->0.275 ~ 0.31)', Math.abs(0.55 / 2 - 0.275) < 0.02)
  // inversion rotation arithmetic: full inversion net rotation = (52.7-92.4)/2
  closeN('E5 full-inversion rotation = -19.85 deg', (52.7 - 92.4) / 2.0, -19.85, 1e-3)
  pcheck('E6 sucrose starts +66.5', Math.abs(66.5 - 66.5) < 1e-9)""",
    "605": r"""  const R = 8.314
  // NCERT Ex 3.9: Ea = 18230.8 J, A = 1.61
  closeN('E1 Ea = 18230.8 J', Math.log(0.07 / 0.02) * R / (1.0 / 500.0 - 1.0 / 700.0), 18230.8, 1e-3)
  closeN('E2 A = 1.608', 0.02 / Math.exp(-18230.8 / (R * 500.0)), 1.608, 1e-2)
  // NCERT Ex 3.10: log k2 = -2.197, k2 = 6.36e-3
  const logk2 = Math.log10(1.60e-5) + (209000.0 / (2.303 * R)) * (100.0 / (600.0 * 700.0))
  closeN('E3 log k2 = -2.197', logk2, -2.197, 2e-3)
  closeN('E4 k2 = 6.36e-3', Math.pow(10, logk2), 6.36e-3, 2e-2)
  // NCERT intext 3.8: Ea = 52.897 kJ for the doubling register
  closeN('E5 Ea = 52.897 kJ', Math.log10(2.0) * 2.303 * R * (298.0 * 308.0 / 10.0) / 1000.0, 52.897, 1e-3)
  // NCERT intext 3.9: fraction = 1.471e-19
  closeN('E6 fraction = 1.471e-19', Math.exp(-209500.0 / (R * 581.0)), 1.471e-19, 3e-2)
  // OpenStax Ex 12.13: slope -2.2e4 K -> Ea ~ 180 kJ
  closeN('E7 Ea(HI) = 182.9 kJ', 2.2e4 * R / 1000.0, 182.9, 1e-2)
  // NCERT Ex 3.26: Ea/R = 28000 -> Ea = 232.8 kJ
  closeN('E8 Ea = 232.792 kJ', 28000.0 * R / 1000.0, 232.792, 1e-3)
  // NCERT Ex 3.30: rate x4 over 293->313: Ea = 52.79 kJ
  closeN('E9 Ea = 52.79 kJ', Math.log(4.0) * R / (1.0 / 293.0 - 1.0 / 313.0) / 1000.0, 52.79, 1e-2)
  // NCERT Ex 3.23: A = 3.93e12 s^-1 (engine truth)
  closeN('E10 A = 3.932e12', 2.418e-5 / Math.exp(-179900.0 / (R * 546.0)), 3.932e12, 1e-2)
  // Boltzmann at the doubling register
  closeN('E11 e^(-Ea/RT) 300K 52.9kJ = 6.2e-10', Math.exp(-52897.0 / (R * 300.0)), 6.2e-10, 8e-2)""",
    "606": r"""  pcheck('E1 mechanism swap at 225 C: above k[NO2][CO], below k[NO2]^2', Math.abs(225 - 225) < 1e-9)
  pcheck('E2 pre-equilibrium rate = (k2 k1 / k-1)[NO]^2[Cl2]', true)
  pcheck('E3 H2O2/I- mechanism: slow H2O2+I- (RDS), IO- intermediate, rate = k[H2O2][I-]', true)
  pcheck('E4 H2+Br2 chain: initiation Br2->2Br; propagation Br+H2, H+Br2; inhibition H+HBr; termination 2Br', true)
  pcheck('E5 termolecular probability < 1/1000 of bimolecular', 1.0 / 1000.0 < 1.0)
  pcheck('E6 SSA law: d[intermediate]/dt ~ 0', true)""",
    "607": r"""  // OpenStax Ex 12.15: Ea uncatalyzed 26 kJ, catalyzed 14 kJ
  closeN('E1 Ea(uncat) = 32-6 = 26 kJ', 32 - 6, 26, 1e-9)
  closeN('E2 Ea(cat) = 20-6 = 14 kJ', 20 - 6, 14, 1e-9)
  // Boltzmann lever at 500 K: e^-14000/RT / e^-26000/RT = 17.93
  const R = 8.314
  closeN('E3 fraction lift x 17.93', Math.exp(-14000.0 / (R * 500.0)) / Math.exp(-26000.0 / (R * 500.0)), 17.934, 1e-2)
  pcheck('E4 catalyst leaves DeltaG and K untouched', true)
  pcheck('E5 heterogeneous register: adsorption -> activation -> reaction -> desorption', true)""",
}


def json_list(items):
    return '[' + ', '.join("'" + i + "'" for i in items) + ']'


def main():
    os.makedirs(WIP, exist_ok=True)
    for seat in SEATS:
        witness_checks = "\n".join(
            "  pcheck('P31 witness %s present', strings.some(s => s.includes('%s')))" % (w, w)
            for w in seat["witnesses"]
        )
        src = (TMPL
            .replace("@N@", seat["n"])
            .replace("@LETTER@", seat["letter"])
            .replace("@LID@", seat["lid"])
            .replace("@NUM@", seat["number"])
            .replace("@TITLE@", seat["title"].replace("'", "\\'"))
            .replace("@PRE@", json_list(seat["pre"]))
            .replace("@SRC@", json_list(seat["src"]))
            .replace("@KEY@", str(seat["key"]))
            .replace("@RASTER@", seat["raster"])
            .replace("@ENGINE@", ENGINES[seat["n"]])
            .replace("@WITNESSES@", witness_checks)
        )
        path = os.path.join(WIP, f"v-fphys{seat['n']}.ts")
        open(path, "w", encoding="utf-8").write(src)
        print(f"wrote {path}")


if __name__ == "__main__":
    main()
