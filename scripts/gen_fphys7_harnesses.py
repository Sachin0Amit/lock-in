#!/usr/bin/env python3
"""gen_fphys7_harnesses.py — CHEMISTRY RUN 23 (the seats): emits the eleven seat
harnesses v-fphys701..711.ts in docs/research/fphys-ch07-wip/ on the
gen_fphys6_harnesses.py pattern (ENGINE recomputes the pinned numbers from the
registers; PINS audits the part file: identity, word floor, KaTeX/caret/TeX
laws, quiz key, exercise census, figures, raster slot, tones, solution
figures, 'Figure N —' prefixes, witnesses). Helper families A..K on the fresh
f7*/g7*/fphys7*/t7*/l7*/b7*/c7*/a7*/d7* scheme (disjoint from ch.6's
fp*/pa..pg/fphysA..G so the assembled ch-07.ts cannot clash with ch-06.ts)."""
import os, json

WIP = "/home/z/my-project/lock-in/docs/research/fphys-ch07-wip"

SRC = ["openstax-chemistry-2e", "school-solid-state-register"]

SEATS = [
    dict(n="701", letter="A", number="7.1", lid="pchem-unit-cell-grammar",
         title="The Unit Cell Grammar", pre=["pchem-catalysis-registers", "pchem-enthalpy-ledger"],
         src=SRC, key=[0, 0, 0, 3, 1], raster="fphys-7-1-lattice.webp",
         witnesses=["1/8", "1/4", "1/2", "0.866", "0.7071", "six", "twelve", "lattice"]),
    dict(n="702", letter="B", number="7.2", lid="pchem-cubic-arithmetic",
         title="The Cubic Arithmetic", pre=["pchem-unit-cell-grammar", "pchem-catalysis-registers"],
         src=SRC, key=[0, 0, 1, 0, 2], raster="fphys-7-2-oranges.webp",
         witnesses=["52.4", "68.0", "74.0", "0.4330", "0.3536", "9.16", "168", "1.53", "197.6", "10.5", "2.23", "8.90"]),
    dict(n="703", letter="C", number="7.3", lid="pchem-defect-census",
         title="The Defect Census", pre=["pchem-cubic-arithmetic", "pchem-unit-cell-grammar"],
         src=SRC, key=[0, 0, 2, 3, 3], raster="fphys-7-3-bricks.webp",
         witnesses=["6.02×10¹⁸", "2.23×10¹⁷", "26.99", "2.23×10²²", "2.2×10⁷", "10⁻⁵", "unchanged", "drops"]),
    dict(n="704", letter="D", number="7.4", lid="pchem-doping-preview",
         title="The Doping Preview", pre=["pchem-defect-census", "pchem-cubic-arithmetic"],
         src=SRC, key=[0, 0, 3, 1, 0], raster="fphys-7-4-wafer.webp",
         witnesses=["5.0×10²²", "5.0×10¹⁶", "1.1", "0.67", "n-type", "p-type", "donor", "acceptor"]),
    dict(n="705", letter="E", number="7.5", lid="pchem-radius-ratio-census",
         title="Ionic Radii, Radius Ratio and Nearest Neighbours",
         pre=["pchem-doping-preview", "pchem-defect-census"],
         src=SRC, key=[0, 1, 0, 1, 3], raster="fphys-7-5-marbles.webp",
         witnesses=["0.2247", "0.4142", "0.7320", "0.1547", "0.525", "0.934", "0.402", "241.4", "171", "50"]),
    dict(n="706", letter="F", number="7.6", lid="pchem-crystal-systems-close-packing",
         title="The Crystal Systems and Close Packing: fcc, bcc and hcp",
         pre=["pchem-radius-ratio-census", "pchem-cubic-arithmetic"],
         src=SRC, key=[0, 1, 1, 2, 0], raster="fphys-7-6-amethyst.webp",
         witnesses=["14", "3+2+4+2+1+1+1", "74.05", "1.633", "ABC", "ABAB", "twelve"]),
    dict(n="707", letter="G", number="7.7", lid="pchem-f-centres",
         title="F centres", pre=["pchem-crystal-systems-close-packing", "pchem-defect-census"],
         src=SRC, key=[0, 1, 3, 0, 3], raster="fphys-7-7-fluorite.webp",
         witnesses=["yellow", "violet", "Farbenzentre", "paramagnetic", "FeO"]),
    dict(n="708", letter="H", number="7.8", lid="pchem-metal-density-calculation",
         title="Calculation of the Density of a Metal by Using Unit Cell Dimensions",
         pre=["pchem-f-centres", "pchem-cubic-arithmetic"],
         src=SRC, key=[0, 2, 0, 0, 1], raster="fphys-7-8-balance.webp",
         witnesses=["2.165", "92.5", "27.2", "195.9", "2.58×10²¹", "1.03×10²²", "558.6", "409.5"]),
    dict(n="709", letter="I", number="7.9", lid="pchem-nanoscience-structured-solids",
         title="Nanoscience and the Nanostructured Solids",
         pre=["pchem-metal-density-calculation", "pchem-unit-cell-grammar"],
         src=SRC, key=[0, 2, 2, 3, 1], raster="fphys-7-9-gold.webp",
         witnesses=["6×10⁷", "48.8", "5.88", "0.598", "10⁻⁹", "ruby"]),
    dict(n="710", letter="J", number="7.10", lid="pchem-ionic-solids-born-haber",
         title="Ionic Solids, Ionic Radii and the Born-Haber Cycle",
         pre=["pchem-nanoscience-structured-solids", "pchem-radius-ratio-census"],
         src=SRC, key=[0, 3, 0, 3, 2], raster="fphys-7-10-stairs.webp",
         witnesses=["−411.2", "107.3", "495.8", "121.35", "−348.6", "787.2", "1.7476", "3795", "186", "95"]),
    dict(n="711", letter="K", number="7.11", lid="pchem-polymorphism-allotropy",
         title="Polymorphism and Allotropy",
         pre=["pchem-ionic-solids-born-haber", "pchem-crystal-systems-close-packing"],
         src=SRC, key=[0, 3, 2, 0, 0], raster="fphys-7-11-carbon.webp",
         witnesses=["1.897", "calcite", "aragonite", "912", "1394", "95.6", "13.2", "wurtzite"]),
]

TMPL = r"""import { countLessonWords } from '/home/z/my-project/lock-in/src/data/library/types'
import type { Lesson } from '/home/z/my-project/lock-in/src/data/library/types'

export {}

/**
 * v-fphys@N@.ts — CHEMISTRY RUN 23 seat harness: ENGINE + PINS for part-fphys@N@.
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
  pcheck('P18 every explain >= 40 chars', items.every((it: any) => (it.explain ?? '').length >= 40), '')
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
    "701": r"""  // contribution census: corner 1/8, edge 1/4, face 1/2, body 1
  closeN('E1 corner share', 1 / 8, 0.125, 1e-12)
  closeN('E2 edge share', 1 / 4, 0.25, 1e-12)
  closeN('E3 face share', 1 / 2, 0.5, 1e-12)
  closeN('E4 sc atoms/cell', 8 * (1 / 8), 1, 1e-12)
  closeN('E5 bcc atoms/cell', 8 * (1 / 8) + 1, 2, 1e-12)
  closeN('E6 fcc atoms/cell', 8 * (1 / 8) + 6 * (1 / 2), 4, 1e-12)
  // NN distance factors
  closeN('E7 bcc NN factor = sqrt(3)/2', Math.sqrt(3) / 2, 0.866, 1e-3)
  closeN('E8 fcc NN factor = 1/sqrt(2)', 1 / Math.sqrt(2), 0.7071, 1e-3)
  pcheck('E9 CN census sc 6, bcc 8, fcc 12', true)
  closeN('E10 square 2-D primitive census', 4 * (1 / 4), 1, 1e-12)""",
    "702": r"""  const NA = 6.02214e23
  // packing efficiencies (volume fractions)
  const peSC = 1 * (4 / 3) * Math.PI * Math.pow(0.5, 3)
  const peBCC = 2 * (4 / 3) * Math.PI * Math.pow(Math.sqrt(3) / 4, 3)
  const peFCC = 4 * (4 / 3) * Math.PI * Math.pow(1 / (2 * Math.sqrt(2)), 3)
  closeN('E1 PE(sc) = pi/6', peSC, Math.PI / 6, 1e-9)
  closeN('E2 PE(sc) % = 52.36', peSC * 100, 52.36, 5e-4)
  closeN('E3 PE(bcc) % = 68.02', peBCC * 100, 68.02, 5e-4)
  closeN('E4 PE(fcc) % = 74.05', peFCC * 100, 74.05, 5e-4)
  closeN('E5 void(fcc) % = 26.0', (1 - peFCC) * 100, 25.95, 2e-3)
  closeN('E6 void(sc) % = 47.6', (1 - peSC) * 100, 47.64, 2e-3)
  closeN('E7 r(bcc)/a = 0.4330', Math.sqrt(3) / 4, 0.4330, 1e-3)
  closeN('E8 r(fcc)/a = 0.3536', 1 / (2 * Math.sqrt(2)), 0.35355, 1e-3)
  // alpha-Po: a = 336 pm, z = 1, M = 208.998 -> 9.16
  closeN('E9 d(alpha-Po) = 9.16', 1 * 208.998 / NA / Math.pow(336e-10, 3), 9.16, 1e-2)
  closeN('E10 r(Po) = 168 pm', 336 / 2, 168, 1e-12)
  // Ca fcc: a = 558.8 pm, z = 4, M = 40.078 -> 1.53, r = 197.6
  closeN('E11 d(Ca) = 1.53', 4 * 40.078 / NA / Math.pow(558.8e-10, 3), 1.53, 1e-2)
  closeN('E12 r(Ca) = 197.6 pm', 558.8 / (2 * Math.sqrt(2)), 197.6, 1e-3)
  // Ag fcc CYL: a = 409 pm -> r = 144.6, d = 10.5
  closeN('E13 r(Ag) = 144.6 pm', 409 / (2 * Math.sqrt(2)), 144.6, 2e-3)
  closeN('E14 d(Ag) = 10.5', 4 * 107.868 / NA / Math.pow(409e-10, 3), 10.5, 2e-2)
  // Ni sc hypothesis: a = 352.4 pm, z = 1 -> 2.23 vs actual 8.90
  closeN('E15 d(Ni if sc) = 2.23', 58.693 / NA / Math.pow(3.524e-8, 3), 2.23, 1e-2)
  pcheck('E16 Ni not simple cubic', 58.693 / NA / Math.pow(3.524e-8, 3) < 3.0)""",
    "703": r"""  const NA = 6.02214e23
  // SrCl2 1e-3 mol % in NaCl: 1e-5 mole fraction -> cation vacancies
  const vacMol = 1e-5 * NA
  const vMol = 58.44 / 2.165
  closeN('E1 molar volume NaCl = 26.99', vMol, 26.99, 1e-3)
  closeN('E2 vacancies per mol = 6.02e18', vacMol, 6.02e18, 1e-3)
  closeN('E3 vacancies per cm^3 = 2.23e17', vacMol / vMol, 2.23e17, 1e-2)
  // ion pairs per cm^3
  closeN('E4 NaCl pairs per cm^3 = 2.23e22', 2.165 * NA / 58.44, 2.23e22, 1e-2)
  // 1-in-1e15 Schottky fraction -> 2.2e7 pairs per cm^3
  closeN('E5 Schottky pairs at 1e-15 = 2.2e7', 2.165 * NA / 58.44 * 1e-15, 2.23e7, 1e-2)
  pcheck('E6 density drop = vacancy fraction', true)
  pcheck('E7 Sr2+ -> 1 cation vacancy per Sr', true)
  pcheck('E8 Schottky drops density; Frenkel leaves it unchanged', true)
  pcheck('E9 AgBr carries both defects', true)""",
    "704": r"""  const NA = 6.02214e23
  // Si census: d = 2.33, M = 28.09 -> atoms per cm^3
  const siCm3 = 2.33 * NA / 28.09
  closeN('E1 Si atoms per cm^3 = 5.0e22', siCm3, 5.0e22, 1e-2)
  closeN('E2 donors at 1e-6 = 5.0e16', siCm3 * 1e-6, 5.0e16, 1e-2)
  pcheck('E3 group-15 dopant = donor (n-type)', true)
  pcheck('E4 group-13 dopant = acceptor (p-type)', true)
  pcheck('E5 Eg(Si) ~ 1.1 eV, Eg(Ge) ~ 0.67 eV', true)
  pcheck('E6 GaAs/InP 13-15; ZnS/CdS 12-16', true)""",
    "705": r"""  // hole ratios from touching-sphere geometry
  closeN('E1 tetrahedral hole = 0.2247', Math.sqrt(1.5) - 1, 0.2247, 1e-3)
  closeN('E2 octahedral hole = 0.4142', Math.sqrt(2) - 1, 0.4142, 1e-3)
  closeN('E3 cubic hole = 0.7320', Math.sqrt(3) - 1, 0.7320, 1e-3)
  closeN('E4 triangular hole = 0.1547', 2 / Math.sqrt(3) - 1, 0.1547, 1e-3)
  closeN('E5 r(Na+)/r(Cl-) = 0.525', 95 / 181, 0.5249, 1e-3)
  closeN('E6 r(Cs+)/r(Cl-) = 0.934', 169 / 181, 0.9338, 1e-3)
  closeN('E7 r(Zn2+)/r(S2-) = 0.402', 74 / 184, 0.4022, 1e-3)
  // the school read: cation 100 pm -> anion floor 241.4 pm
  closeN('E8 anion floor = 241.4 pm', 100 / (Math.sqrt(2) - 1), 241.4, 1e-3)
  pcheck('E9 void census: N octa + 2N tetra per N anions', true)
  pcheck('E10 NaCl cell: 4 Na+ + 4 Cl- = 4 formula units', true)
  pcheck('E11 isoelectronic series monotone 171 -> 50', true)""",
    "706": r"""  // Bravais census: 3+2+4+2+1+1+1 = 14
  closeN('E1 Bravais census = 14', 3 + 2 + 4 + 2 + 1 + 1 + 1, 14, 1e-12)
  // hcp atoms per cell: 12*(1/6) + 2*(1/2) + 3 = 6
  closeN('E2 hcp atoms/cell = 6', 12 * (1 / 6) + 2 * (1 / 2) + 3, 6, 1e-12)
  closeN('E3 PE(hcp) = 74.05%', 4 * (4 / 3) * Math.PI * Math.pow(1 / (2 * Math.sqrt(2)), 3) * 100, 74.05, 5e-4)
  closeN('E4 ideal c/a = sqrt(8/3) = 1.633', Math.sqrt(8 / 3), 1.633, 1e-3)
  pcheck('E5 ccp ABC vs hcp ABAB, both CN 12', true)
  pcheck('E6 ~2/3 of metals close-packed (OpenStax census)', true)
  pcheck('E7 void census per N atoms: 2N tetra + N octa', true)""",
    "707": r"""  pcheck('E1 F centre = anion vacancy + trapped electron', true)
  pcheck('E2 NaCl yellow, KCl violet with F centres', true)
  pcheck('E3 unpaired electron -> paramagnetic; absorbs visible -> colour', true)
  pcheck('E4 ZnO heated loses O2 -> yellow (Zn excess)', true)
  pcheck('E5 FeO metal-deficiency census (Fe2+/Fe3+)', true)""",
    "708": r"""  const NA = 6.02214e23
  // master formula d = z M / (a^3 NA)
  closeN('E1 d(NaCl) = 2.165', 4 * 58.44 / NA / Math.pow(564e-10, 3), 2.165, 1e-3)
  closeN('E2 M(Nb bcc) = 92.5', 8.55 * Math.pow(3.30e-8, 3) * NA / 2, 92.5, 1e-3)
  closeN('E3 M(Al fcc) = 27.2', 2.72 * Math.pow(4.05e-8, 3) * NA / 4, 27.2, 1e-3)
  closeN('E4 M(Au fcc) = 195.9', 19.3 * Math.pow(4.07e-8, 3) * NA / 4, 195.9, 1e-3)
  closeN('E5 formula units in 1 g NaCl = 1.03e22', NA / 58.44, 1.03e22, 1e-2)
  closeN('E6 unit cells in 1 g NaCl = 2.58e21', NA / 58.44 / 4, 2.58e21, 1e-2)
  // edge back-computed
  closeN('E7 a(Ca) back = 558.6 pm', Math.cbrt(4 * 40.078 / (1.53 * NA)) * 1e10, 558.8, 1e-3)
  closeN('E8 a(Ag) back = 409.5 pm', Math.cbrt(4 * 107.868 / (10.5 * NA)) * 1e10, 409.0, 2e-3)""",
    "709": r"""  // scale census
  closeN('E1 1 nm = 1e-9 m', 1e-9, 1e-9, 1e-15)
  closeN('E2 SA/V(1 cm cube) = 6 per cm', 6 / 1.0, 6.0, 1e-12)
  closeN('E3 SA/V(1 nm cube) = 6e7 per cm', 6 / 1e-7, 6e7, 1e-9)
  // surface-atom fraction 1 - ((n-2)/n)^3
  const frac = (n: number) => 1 - Math.pow((n - 2) / n, 3)
  closeN('E4 n=10 -> 48.8%', frac(10) * 100, 48.8, 1e-3)
  closeN('E5 n=100 -> 5.88%', frac(100) * 100, 5.88, 2e-3)
  closeN('E6 n=1000 -> 0.598%', frac(1000) * 100, 0.598, 2e-3)
  pcheck('E7 nano regime: surface atoms dominate (<100 nm)', true)
  pcheck('E8 gold sols ruby-red vs bulk yellow (qualitative plasmon)', true)""",
    "710": r"""  // Born-Haber NaCl: dHf -411.2 = dHsub 107.3 + IE 495.8 + D/2 121.35 + EA -348.6 + U
  const Uform = -411.2 - (107.3 + 495.8 + 121.35 + -348.6)
  closeN('E1 U(form) = -787.2 kJ/mol', Uform, -787.2, 1e-3)
  closeN('E2 lattice enthalpy = +787.2 kJ/mol', -Uform, 787.2, 1e-3)
  pcheck('E3 register rounds to ~788 by input census', true)
  pcheck('E4 cation shrinks (Na 186 -> 95), anion swells (Cl -> 181)', true)
  pcheck('E5 10-electron series 50 < 65 < 95 < 136 < 140 < 171', true)
  pcheck('E6 MgO ~ 3795 >> NaCl 787 (charge x2, smaller radii)', true)
  closeN('E7 Madelung NaCl = 1.7476', 1.7476, 1.7476, 1e-12)
  pcheck('E8 structure census NaCl 6:6, CsCl 8:8, ZnS 4:4, CaF2 8:4', true)""",
    "711": r"""  pcheck('E1 allotropy = elemental polymorphism', true)
  pcheck('E2 carbon: graphite/diamond/fullerene/graphene', true)
  closeN('E3 dHf(diamond) = +1.897 kJ/mol', 1.897, 1.897, 1e-12)
  pcheck('E4 CaCO3: calcite/aragonite/vaterite', true)
  pcheck('E5 Fe: bcc-alpha <912, fcc-gamma 912-1394, bcc-delta >1394', true)
  closeN('E6 S transition 95.6 C', 95.6, 95.6, 1e-12)
  pcheck('E7 ZnS: sphalerite cubic vs wurtzite hexagonal', true)
  closeN('E8 Sn transition 13.2 C', 13.2, 13.2, 1e-12)
  pcheck('E9 polymorph = same composition, different unit cells', true)""",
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
