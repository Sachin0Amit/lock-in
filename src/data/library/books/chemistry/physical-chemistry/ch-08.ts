import type { Chapter, Lesson } from '../../../types'

/**
 * Physical Chemistry — chapter 8 "Solutions and Colligative Properties"
 * (CLOSED COMPLETE by the CHEMISTRY LANE RUN 25, 2026-12-20 — the 05:35 IST
 * fire, job 557871; the four seats banked harness-green by the same run's
 * open bank (commit 48c6d5f6), assembled byte-pass-through this run, every
 * helper family disjoint per the chapter contract; pin_check_fphys8.py
 * 78/78 green BEFORE any prose existed).
 *
 * The four seats: 8.1 'Raoult's Ledger' (7,081 words; the concentration
 * census 0.556 m and the M->m density bridge to 0.59 m, the Henry walks
 * x(N2) 1.29e-5 -> 0.716 mmol per litre and the soda CO2 1.85 g register,
 * the OUR volatile-pair census pP 168 + pQ 208 = 376 mm Hg with the vapour
 * enriched y(Q) 0.5532 > x(Q) 0.40, the glycerin-in-ethanol 0.142 atm read,
 * the RLVP urea walk x2 0.01 -> 7.4 -> 732.6 mm Hg, the deviation and
 * azeotrope registers); 8.2 'Elevation and Depression' (7,654 words; the
 * glucose DTb 0.052 K -> 373.202 K walk, the thermodynamic derivations
 * Kb 0.513 / Kf 1.859 vs the printed 0.52/1.86, the benzene molar-mass 57.5
 * -> register 58 rounding honesty, OUR solvent-X world 213.3, the antifreeze
 * 1.21 m -> 2.25 K -> 270.90 K walk, the 256 g/mol register, Kf/Kb = 3.577);
 * 8.3 'Osmotic Pressure' (7,834 words; the protein 61,039 g/mol walk, OUR
 * polymer world 10,000, the 0.154 M / 0.308 osmol/L normal-saline register,
 * sucrose 2.49 vs NaCl 4.98 bar at the same molarity, the isotonic census
 * and the reverse-osmosis law); 8.4 'The Abnormal Register' (7,500 words;
 * the benzoic dimer 241.98 -> i 0.504 -> 99.2% associated, the acetic-acid
 * i 1.041 -> alpha 4.1% -> Ka 1.86e-5 walk, OUR 3-ion world i = 3.00 and MX
 * world i = 1.927 -> 92.7% dissociated, the Table 1.4 dilution register, the
 * three definitions of i and the modified equations).
 *
 * Rasters: 4 AI-generated scenes (instrument (b) of the three-instrument
 * law) under /figures/physical-chemistry/, all through the NO-WATERMARK
 * GATE (z-ai vision strict pass at native resolution — clean on every
 * check; no text or math inside any raster, labels live in the SVG/HTML/
 * KaTeX beside each image).
 *
 * Laws carried: KaTeX dollar law (all math in $...$, SVG text carries none),
 * the caret law (carets only inside KaTeX spans, Unicode superscripts
 * elsewhere), the TeX-escape law (doubled backslashes), amendment-16
 * numbering legibility (labels >= 9.5 units, badges >= 10.5
 * dark-ink-on-light-disc), no-leak law (the folded pool lines never named),
 * the honesty law (every number pinned or trivially derivable —
 * pin_check_fphys8.py 78/78; quiz keys probed free against the LIVE
 * 1025-key bank before seating).
 */

// Seat 8.1 · 'Raoult’s Ledger' · helper family 8A (f8A / g8A / fphys8A / *8a)
// — names disjoint from every sibling seat's helpers (8.2 owns *8b, 8.3 *8c,
//   8.4 *8d; ch.7 used *7a…*7i; ch.6 used fpA–fpG / pa–pg / fphysA–G), per the
//   chapter contract.

const f8A = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g8A = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphys8A = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
const t8a = (x: number, y: number, s: string, size = 13, color = f8A.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g8A}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const l8a = (x1: number, y1: number, x2: number, y2: number, color = f8A.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const b8a = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const c8a = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const a8a = (x1: number, y1: number, x2: number, y2: number, color = f8A.ink, w = 1.8, dash = ''): string =>
  l8a(x1, y1, x2, y2, color, w, dash) + c8a(x2, y2, 3.5, color)
const d8a = (cx: number, cy: number, fill = f8A.orange, r = 4.5): string => c8a(cx, cy, r, fill)

/* Figure 1 geometry — the concentration census map: six chip boxes in two rows
 * (mass percent · ppm · mole fraction / molarity · molality · the temperature
 * test), each with a numbered badge disc, a definition couplet and a register
 * line; the teal verdict box splits the colligative work to molality. */

/* Figure 2 geometry — the Henry read: p–x axes with the solubility line through
 * the origin (slope 1/KH), the dashed N2 read lines at p = 0.987 bar pricing
 * x = 1.29e-5, and the two read-out boxes (N2 at 293 K, soda CO2 at 298 K);
 * the verdict box carries the warm-the-bottle rule. */

/* Figure 3 geometry — the volatile pair on one ledger: liquid strip (Q 0.40 of
 * the height) and vapour strip (Q 0.5532) with the enrichment arrow between,
 * then three pressure bars to one scale — 168, 208 and the stacked 376 total —
 * with value pills and the verdict box reading y(Q) = p(Q)/p total. */

/* Figure 4 geometry — the deviation mirror: p–x axes, dashed Raoult straight
 * line from p°(A) to p°(B), the positive curve above (ethanol + acetone) and
 * the negative curve below (chloroform + acetone); three register chips at the
 * right (ideal · positive · negative with their pairs) and the azeotrope box. */

/* Solution figure S1 geometry — the M-to-m walk: given register · weigh the
 * litre 1040 g · lift the solute 100.2 g / leave the solvent 939.8 g · the
 * division printing 0.59 m, with the bridge formula as footer. */

/* Solution figure S2 geometry — the RLVP walk: given register · moles 0.100 +
 * 9.90 · x2 = 0.010 · delta-p 7.4 mm Hg · the verdict 732.6 mm Hg, footer on
 * the colligative gate. */


// Seat 8.2 · 'Elevation and Depression' · helper family 8B (f8B / g8B / fphys8B / *8b)
// — names disjoint from every sibling seat's helpers (8.1 owns *8a, 8.3 owns *8c, 8.4 owns *8d;
//   ch.7 used f7A–f7K / g7A–g7K / fphys7A–K / t7a–t7k, ch.6 used fpA–fpG / pa–pg / fphysA–G),
//   per the chapter contract.

const f8B = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g8B = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphys8B = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
const t8b = (x: number, y: number, s: string, size = 13, color = f8B.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g8B}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const l8b = (x1: number, y1: number, x2: number, y2: number, color = f8B.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const b8b = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const c8b = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const a8b = (x1: number, y1: number, x2: number, y2: number, color = f8B.ink, w = 1.8, dash = ''): string =>
  l8b(x1, y1, x2, y2, color, w, dash) + c8b(x2, y2, 3.5, color)
const d8b = (cx: number, cy: number, fill = f8B.orange, r = 4.5): string => c8b(cx, cy, r, fill)

/* Figure 1 geometry — the two-graph vapour-pressure map: left panel the boiling side
 * (pure and solution VP curves rising, 1-atm line dashed, two crossings dropped to the
 * temperature axis with the ΔTb gap arrowed below it), right panel the freezing side
 * (steep solid-solvent line crossed by two gentle liquid curves, the solution meeting
 * it earlier, ΔTf gap arrowed); a teal verdict box banks the one-cause reading. */

/* Figure 2 geometry — the ΔTb walk ladder: four full-width boxes (grams→moles, moles→
 * molality, molality→elevation, the 373.202 K verdict in a teal panel) joined by amber
 * arrows, one footer line on linearity. */

/* Figure 3 geometry — the constants bar map: six solvent rows, each an amber Kb bar and
 * a teal Kf bar on one linear scale (29.8 K kg per mol⁻¹ span), value labels beside every
 * bar, camphor's Kf ≈ 39.7 dwarfing the field; legend chips top-right, teal verdict box
 * with the ratio law. */

/* Figure 4 geometry — the antifreeze walk: four full-width boxes (45 g ÷ 62 → 0.726 mol,
 * ÷ 0.600 kg → 1.21 m, × 1.86 → 2.25 K, the 270.90 K verdict) plus a small amber note
 * box carrying the register-rounding honesty (2.2 K, 270.95 K). */

/* Solution figure S1 geometry — the benzene molar-mass walk: ΔTb read (354.11 − 353.23),
 * the inverted law, the 4554/79.2 division, verdict 57.5 with the print-rounds-58 flag. */

/* Solution figure S2 geometry — the 213.3 walk: ΔTb read (360.45 − 360.15), the inverted
 * law with Kb 3.20, the 7680/36 division, verdict 213.3 g/mol. */


// Seat 8.3 · 'Osmotic Pressure' · helper family 8C (f8C / g8C / fphys8C / *8c)
// — names disjoint from every sibling seat's helpers (8.1 owns *8a, 8.2 *8b,
//   8.4 *8d; ch.7 used *7a…*7i; ch.6 used fpA–fpG / pa–pg / fphysA–G), per the
//   chapter contract.

const f8C = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g8C = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphys8C = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
const t8c = (x: number, y: number, s: string, size = 13, color = f8C.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g8C}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const l8c = (x1: number, y1: number, x2: number, y2: number, color = f8C.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const b8c = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const c8c = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const a8c = (x1: number, y1: number, x2: number, y2: number, color = f8C.ink, w = 1.8, dash = ''): string =>
  l8c(x1, y1, x2, y2, color, w, dash) + c8c(x2, y2, 3.5, color)
const d8c = (cx: number, cy: number, fill = f8C.orange, r = 4.5): string => c8c(cx, cy, r, fill)

/* Figure 1 geometry — the osmometer anatomy: a beaker of pure solvent (teal wash,
 * small mid dots) holds a thistle funnel of sugar solution (amber wash, orange
 * solute dots) tied over at the bulb mouth with a red membrane line; the column
 * in the stem stands above the bath level (dashed h marker), the amber arrow at
 * the stem prices π, and the right column carries the rise, flow and reading
 * notes; legend rows and the teal verdict box close the frame. */

/* Figure 2 geometry — the protein molar-mass ladder: four stacked boxes (given
 * register · RT divisor 24.9 · the moles 2.064e-5 · the convert 61,039) linked
 * by teal arrows, an amber honesty chip naming the printed 61,022 as intermediate
 * rounding, and a footer line carrying the atm cousin 0.0821 via ratio 1.01325. */

/* Figure 3 geometry — the isotonic ladder: three bath panels (hypotonic, isotonic,
 * hypertonic) each with a cell circle sized to its fate (swollen r 52, held r 38,
 * shrunken r 26), flow arrows into / balanced / out of the cells, amber sap dots,
 * fate lines and osmolarity pills (π < 0.308 · π = 0.308 · π > 0.308) under each
 * bath; a teal verdict box and the brine-versus-fresh-water footer close it. */

/* Figure 4 geometry — the reverse-osmosis mirror: left panel, natural osmosis
 * with the solution level standing higher and a teal arrow crossing the membrane;
 * right panel, a piston pressing the solution side with applied p > π and an
 * orange arrow running the flow back; membrane labels, the cellulose acetate
 * chip and the desalination verdict box. */

/* Solution figure S1 geometry — the polymer walk: given register · divisor 24.9 ·
 * moles 5.00e-5 · verdict M2 = 10,000, teal arrows between, footer on the
 * freezing-point contrast. */

/* Solution figure S2 geometry — the sucrose-versus-NaCl bar walk: two bars to one
 * scale (2.49 bar faint/teal, 4.98 bar panel2/orange), badge pills on light discs
 * above each bar, i = 1 / i = 2 sub-labels, footer stating the doubling rule. */


// Seat 8.4 · 'The Abnormal Register' · helper family 8D (f8D / g8D / fphys8D / *8d)
// — names disjoint from every sibling seat's helpers (8.1 owns *8a … 8.3 owns *8c;
//   ch.6 used fpA–fpG / pa–pg / fphysA–G, ch.7 used f7A–f7K / g7A–g7K / fphys7A–K),
//   per the chapter contract.

const f8D = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g8D = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphys8D = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
const t8d = (x: number, y: number, s: string, size = 13, color = f8D.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g8D}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const l8d = (x1: number, y1: number, x2: number, y2: number, color = f8D.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const b8d = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const c8d = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const a8d = (x1: number, y1: number, x2: number, y2: number, color = f8D.ink, w = 1.8, dash = ''): string =>
  l8d(x1, y1, x2, y2, color, w, dash) + c8d(x2, y2, 3.5, color)
const d8d = (cx: number, cy: number, fill = f8D.orange, r = 4.5): string => c8d(cx, cy, r, fill)

/* Figure 1 geometry — the particle-count mirror: two equal panels (272 wide) with a
 * middle 'i = 1' ideal chip between them. Left panel: one formula unit MX (two joined
 * discs) splitting along two teal arrows into free ions M⁺ and X⁻, an amber 'i > 1'
 * badge disc and an upward arrow; right panel: two HA molecules converging along two
 * teal arrows into one hydrogen-bonded dimer (two touching discs), a teal 'i < 1'
 * badge disc and a downward arrow. Each panel carries three verdict lines; a teal
 * box banks the census law across the full width. */

/* Figure 2 geometry — the benzoic dimer walk: four stacked ledger boxes (data,
 * abnormal molar mass 241.98, inversion law i = 0.504, dimer census x = 0.992)
 * connected by amber arrows, closed by a teal verdict box reciting the ladder
 * 122 → 241.98 → 0.504 → 99.2%. */

/* Figure 3 geometry — the dilution register: a 540 × 300 plot frame with axes (y = i,
 * ticks at 1/2/3 on the scale y = 340 − 80i; x = molality ticks 0.1/0.01/0.001 m),
 * dashed ideal lines at 2.00 and 3.00, four series (NaCl amber, KCl teal, MgSO4 red,
 * K2SO4 green) drawn from the Table 1.4 points with endpoint labels 1.21 and 2.84,
 * a paper legend box bottom-left, and a teal verdict box underneath. */

/* Figure 4 geometry — the modified-equations card: four full-width rows (elevation,
 * depression, osmotic, relative lowering) each carrying the equation in teal ink at
 * left and its consequence at right, closed by a teal verdict box — one factor, four
 * equations. */

/* Solution figure S1 geometry — the 3-ion world walk: two ledger boxes (data with
 * molality, ideal depression 0.248 K) joined by arrows into a teal verdict box
 * (i = 3.00, complete dissociation, the n = 3 ceiling). */

/* Solution figure S2 geometry — the MX walk: three ledger boxes (data + molality,
 * ideal depression 0.1593 K, register i = 1.927) joined by arrows into a teal verdict
 * box (alpha = 0.927, 92.7% dissociated) with a closing census note. */

export const lessonFphys801: Lesson = {
  id: 'pchem-raoult-ledger',
  number: '8.1',
  title: 'Raoult’s Ledger',
  concepts: ['the concentration census: mass percent, ppm, mole fraction, molarity, molality', 'the M-to-m conversion craft through the density bridge', 'Henry’s law p = KH x and the solubility register', 'Raoult’s law, volatile-liquid form: partial pressure = x × p°', 'the non-volatile-solute form and relative lowering of vapour pressure', 'ideal solutions: A-A ~ B-B ~ A-B', 'positive and negative deviation with their registers', 'azeotropes: minimum-boiling and maximum-boiling'],
  objectives: [
    'Run the concentration census — mass percent, ppm, mole fraction, molarity, molality — and translate between the registers on sight, including the density bridge that converts 0.556 M glucose at d 1.04 into 0.59 m.',
    'State Henry’s law p = KH x in read-out form, price gas solubilities from it (0.716 mmol of N2 per litre; 1.85 g of CO2 in a 500 mL soda), and track KH upward with temperature to the scuba register.',
    'Run Raoult’s ledger in volatile-liquid form — partial pressures, the total, and the vapour census y(Q) = 0.5532 against x(Q) = 0.40 — and explain why distillation chases the enriched, more volatile component.',
    'Handle the non-volatile form p1 = x1 p1° and its relative lowering = x2, walking the urea register (0.100 + 9.90 mol → 0.010 → 7.4 mm Hg → 732.6 mm Hg) and the glycerin-in-ethanol read (0.142 atm).',
    'Classify solutions as ideal, positive-deviating or negative-deviating from the A–B interaction, quote the register pairs, and explain both azeotrope directions (95.4% ethanol at 351.5 K; 68% nitric acid at 393.7 K).',
  ],
  prerequisites: ['pchem-polymorphism-allotropy', 'pchem-acid-strength'],
  sources: ['ncert-class-12-solutions', 'openstax-chemistry-2e'],
  blocks: [
    { kind: 'heading', text: 'The Concentration Census' },
    { kind: 'para', text: 'Every solution calculation in this chapter begins with the same bookkeeping question: how much solute per how much everything else? Chemistry answers it in five dialects, and this lesson opens by making you fluent in all of them, because Raoult’s ledger — the law the chapter is named for — speaks one dialect while the bench speaks another, and the walk from measurement to law is always a translation. The five registers are MASS PERCENT, PARTS PER MILLION, MOLE FRACTION, MOLARITY and MOLALITY. Each is a fraction with a chosen numerator and a chosen denominator: mass against mass for the first two, particles against particles for the third, particles against solution volume for the fourth, particles against solvent mass for the fifth. None is more correct than another; each earns its keep where its denominator is easiest to hold honest. A pharmacist weighing powders reaches for mass percent; a water board chasing a trace pollutant reaches for ppm; a theorist pricing vapour pressures reaches for mole fraction, because pressures are particle censuses; a bench chemist titrating reaches for molarity, because volumetric flasks are fast; and every colligative calculation in the lessons ahead reaches for molality, for a reason the temperature test will make unforgettable. The figure below lays the five out as a census map — definitions, personalities and the registers where each shines — and adds the one test that sorts them: warm the solution and watch which numbers move. Keep the map in view throughout the chapter; every later register is one of these five wearing a formula.' },
    { kind: 'para', text: 'The two mass-based dialects come first because they are the oldest and the most forgiving. MASS PERCENT declares the mass of solute in every hundred grams of solution — dissolve 10 g of sugar in 90 g of water and the register reads 10% (w/w), the pharmacist’s and the alloy-maker’s language, since both weigh rather than measure. Its virtue is temperature-proofing: masses do not expand when the solution warms, so a mass percent recorded in summer reads identically in winter. PARTS PER MILLION pushes the same idea into the trace regime: for very dilute solutions the percentage grows awkwardly small, so the census quotes parts of solute per million parts of solution — milligrams per kilogram for aqueous solutions, where a litre weighs nearly a kilogram. The ppm register owns the environmental ledger: drinking-water ceilings, dissolved-oxygen counts and heavy-metal traces are all quoted in it, because a pollutant worth regulating lives three or four orders of magnitude below the percent scale. Both dialects share one deep honesty: their denominators are masses, which the balance delivers to four figures without any volume measurement, and volumes are the dishonest quantity in the census — they swell with heat. When an examiner asks why trace work prefers ppm over molarity, the answer is exactly this: the ppm denominator never drifts, so a summer standard remains a winter standard. Hold that principle; the census will price it again in molality, where it becomes the colligative rule of the whole chapter.' },
    { kind: 'para', text: 'The particle dialects come next, and the first of them is the law’s own mother tongue. MOLE FRACTION prices one component’s share of all the particles present: moles of that component divided by the total moles of everything in the mixture — solute and solvent counted alike, which is why it is the natural language for liquid–liquid pairs where neither component deserves the word solute. Every mole fraction lies between 0 and 1, the set of them sums to exactly 1, and the census is symmetric: swap the labels A and B and the ledger reads the same. This is the dialect the two great pressure laws speak. Henry’s law prices the mole fraction of a gas dissolved under its partial pressure, and Raoult’s law prices the mole fraction of a liquid contributing to a vapour — both because escaping tendency is carried by particles, not by grams. The census map in the figure below gives each dialect its chip: definition couplet, personality, and the register where it earns its keep. Notice the family resemblance in the bottom row: molarity counts particles per litre of solution while molality counts particles per kilogram of solvent, and the temperature test box between them asks the sorting question — warm the solution and M moves while m stands still. The next section works that test into the conversion craft that turns one dialect into the other through the density of the solution.' },
    { kind: 'figure', caption: 'the concentration census as a map: mass percent, ppm and mole fraction in the top row, molarity, molality and the temperature test below — each chip with its definition couplet and register; the verdict splits the colligative work to the mass-based unit.', svg: fphys8A(720, 430, 'The concentration census map: five concentration units as chips with definitions, plus the temperature test that separates molarity from molality', [
      t8a(360, 24, 'the concentration census — five languages for one idea', 15, f8A.ink, 'middle', '700'),
      b8a(28, 60, 216, 124, f8A.white, f8A.sep, 6),
      c8a(50, 86, 13, f8A.panel, f8A.sep),
      t8a(50, 91, '1', 11, f8A.ink, 'middle', '700'),
      t8a(72, 91, 'mass percent (w/w)', 12, f8A.ink, 'start', '700'),
      t8a(44, 118, 'solute mass ÷ solution mass', 10.5, f8A.ink, 'start'),
      t8a(44, 136, '× 100 — grams per hundred grams', 10.5, f8A.ink, 'start'),
      t8a(44, 154, 'temperature-proof (masses)', 10.5, f8A.ink, 'start'),
      t8a(44, 172, 'the recipe and alloy register', 10.5, f8A.tealInk, 'start'),
      b8a(252, 60, 216, 124, f8A.white, f8A.sep, 6),
      c8a(274, 86, 13, f8A.panel, f8A.sep),
      t8a(274, 91, '2', 11, f8A.ink, 'middle', '700'),
      t8a(296, 91, 'parts per million (ppm)', 12, f8A.ink, 'start', '700'),
      t8a(268, 118, 'one part in a million parts', 10.5, f8A.ink, 'start'),
      t8a(268, 136, 'mg per kg for dilute traces', 10.5, f8A.ink, 'start'),
      t8a(268, 154, 'tiny numbers, huge stakes', 10.5, f8A.ink, 'start'),
      t8a(268, 172, 'the pollutant and water register', 10.5, f8A.tealInk, 'start'),
      b8a(476, 60, 216, 124, f8A.white, f8A.sep, 6),
      c8a(498, 86, 13, f8A.panel, f8A.sep),
      t8a(498, 91, '3', 11, f8A.ink, 'middle', '700'),
      t8a(520, 91, 'mole fraction (x)', 12, f8A.ink, 'start', '700'),
      t8a(492, 118, 'moles of one ÷ total moles', 10.5, f8A.ink, 'start'),
      t8a(492, 136, 'all x values sum to exactly 1', 10.5, f8A.ink, 'start'),
      t8a(492, 154, 'particle census, not mass', 10.5, f8A.ink, 'start'),
      t8a(492, 172, 'Raoult and Henry speak it', 10.5, f8A.tealInk, 'start'),
      b8a(28, 204, 216, 124, f8A.panel2, f8A.orange, 6),
      c8a(50, 230, 13, f8A.panel, f8A.orange),
      t8a(50, 235, '4', 11, f8A.ink, 'middle', '700'),
      t8a(72, 235, 'molarity (M)', 12, f8A.ink, 'start', '700'),
      t8a(44, 262, 'moles per litre of SOLUTION', 10.5, f8A.ink, 'start'),
      t8a(44, 280, 'volumetric-flask language', 10.5, f8A.ink, 'start'),
      t8a(44, 298, 'depends on volume', 10.5, f8A.ink, 'start'),
      t8a(44, 316, 'drifts as temperature moves', 10.5, f8A.orange, 'start'),
      b8a(252, 204, 216, 124, f8A.panel, f8A.teal, 6),
      c8a(274, 230, 13, f8A.panel, f8A.sep),
      t8a(274, 235, '5', 11, f8A.ink, 'middle', '700'),
      t8a(296, 235, 'molality (m)', 12, f8A.ink, 'start', '700'),
      t8a(268, 262, 'moles per kilogram of SOLVENT', 10.5, f8A.ink, 'start'),
      t8a(268, 280, 'no volume enters anywhere', 10.5, f8A.ink, 'start'),
      t8a(268, 298, 'mass-based and still', 10.5, f8A.ink, 'start'),
      t8a(268, 316, 'the colligative register', 10.5, f8A.tealInk, 'start'),
      b8a(476, 204, 216, 124, f8A.white, f8A.sep, 6),
      c8a(498, 230, 13, f8A.panel, f8A.sep),
      t8a(498, 235, '6', 11, f8A.ink, 'middle', '700'),
      t8a(520, 235, 'the temperature test', 12, f8A.ink, 'start', '700'),
      t8a(492, 262, 'warm the same solution:', 10.5, f8A.ink, 'start'),
      t8a(492, 280, 'm stands still, M moves', 10.5, f8A.ink, 'start'),
      t8a(492, 298, 'heat expands the solvent,', 10.5, f8A.ink, 'start'),
      t8a(492, 316, 'so M falls while m holds', 10.5, f8A.tealInk, 'start'),
      b8a(28, 344, 664, 62, f8A.panel, f8A.teal, 6),
      t8a(360, 366, 'the colligative split: molarity leans on volume and drifts with temperature,', 12.5, f8A.ink, 'middle', '700'),
      t8a(360, 386, 'molality leans on mass and stands still — the colligative chapters quote molality', 12, f8A.tealInk, 'middle'),
    ]) },
    { kind: 'callout', tone: 'insight', title: 'Five languages, one census', text: 'Mass percent, ppm, mole fraction, molarity, molality — five languages for the single idea of how much solute per how much everything else. The ledger pays no favourites: Raoult and Henry speak mole fraction, because pressures are particle censuses; the colligative chapters speak molality, because mass stands still when temperature moves; the bench speaks molarity, because volumetric flasks are fast. Learn to translate on sight — the exercises of this lesson walk exactly those crossings — and every later register in the chapter opens without new notation. The census is the chapter’s passport control: whatever unit a problem hands you, stamp it into the dialect the law needs before you compute.' },
    { kind: 'heading', text: 'Molarity, Molality and the Density Bridge' },
    { kind: 'para', text: 'Put the two particle dialects side by side and the difference is one word: solution versus solvent. MOLARITY, M, counts moles of solute dissolved per litre of solution — the whole mixture, solute included, fills the volumetric flask’s mark. It is the fastest concentration to make in practice: weigh the solute, dissolve, fill to the line, done. Its weakness is written in its denominator. Liquids expand when warmed — water itself climbs nearly half a percent between room temperature and body temperature — so the volume of a solution is a moving floor, and every molarity written on a bottle carries an unspoken temperature beside it. Molality, m, counts moles of solute per kilogram of SOLVENT — the dissolving medium alone, weighed on the balance before anything is made up. Its denominator is a mass, and masses are sealed against temperature: heat the solution and the kilograms of solvent do not budge. That is the entire reason the colligative chapters of this book — the elevation and depression lessons that price boiling and freezing shifts — quote molality and not molarity: a colligative property is being compared against a temperature change, and the concentration unit must not itself be a function of temperature. The census map’s bottom row prices this as a design choice, not a convention: molarity for speed at the bench, molality for stability under heat, mole fraction for the pressure laws — each dialect guarding its own honesty.' },
    { kind: 'para', text: 'The molality walk itself is one division once the grams are converted, and the register’s own example prices it in three moves. Dissolve 2.5 g of acetic acid, molar mass 60 g/mol, in 75 g of benzene. Convert the solute: 2.5/60 = 0.04167 mol. Convert the solvent: 75 g of benzene is 0.075 kg. Divide: 0.04167/0.075 = 0.556 mol per kilogram — the register quotes 0.556 m. Three moves, one division — and the benzene stayed in kilograms, where the heat of the day cannot touch it. Notice what never appeared: the volume of the solution. No flask was filled, no density consulted, no temperature noted; the balance did all the work, and the answer is as valid at 350 K as at 298 K. That silence about volume is molality’s signature and the reason the colligative walks ahead never ask for one. Keep the number 0.556 in view, because the register reuses it in the very next move: the same figure returns as a MOLARITY of glucose, so the two dialects can be watched trading places through the density bridge. When a problem hands you a molality and asks for a molarity — or the reverse — the only honest road runs through the solution’s density, which converts volumes to masses; that bridge, formula and all, is the derivation this section carries, and the exercises will walk it end to end with the register’s own numbers.' },
    { kind: 'para', text: 'Now watch the dialects trade through a real doorway. The register poses: a glucose solution is 0.556 M and its density is 1.04 g/mL — what is its molality? Take one litre of the solution and weigh it: 1000 × 1.04 = 1040 g. Lift the solute back out: a 0.556 M solution carries 0.556 mol of glucose per litre, and glucose’s molar mass is 180.16 g/mol, so the solute in the litre weighs 0.556 × 180.16 = 100.2 g. What remains of the 1040 g must be solvent: 1040 − 100.2 = 939.8 g of water = 0.9398 kg. Divide moles by solvent kilograms: 0.556/0.9398 = 0.59 mol per kilogram — the register quotes 0.59 m. Read the numbers as a story: molarity knew the particles per litre; density knew what the litre weighed; the subtraction knew what the solvent weighed; molality fell out of the division. The derivation below folds the story into one formula — m = 1000M/(1000d − M·W₂) — worth committing, because examiners set the bridge in both directions and the formula never cares which way the traffic runs. One caution keeps the walk honest: the density must be the solution’s density, not the solvent’s, and the molar mass must be the solute’s — swap either and the bridge dumps you in the river. The exercises run the bridge both ways, so learn the one formula rather than two.' },
    { kind: 'derivation', title: 'From molarity to molality through the density bridge', statement: 'The bench quotes molarity; the colligative chapters quote molality; the density of the solution bridges the two. Derive the conversion once, and every M-to-m exercise becomes three weighings and a division — the formula works in both directions, so the bridge carries traffic either way.', steps: [
      { label: 'Take one litre of solution', explanation: 'Molarity is defined per litre of solution, so the natural sample is exactly one litre — and the density prices what that litre weighs.', formula: 'w_{\\text{solution}} = 1000\\,d' },
      { label: 'Weigh the solute dissolved in it', explanation: 'The litre carries M moles of solute by definition of molarity; the solute’s molar mass W₂ converts those moles into grams.', formula: 'w_2 = M \\times W_2' },
      { label: 'Weigh the solvent by difference', explanation: 'Everything in the litre that is not solute is solvent — subtract the solute’s mass from the solution’s mass, then divide by 1000 to reach kilograms.', formula: 'w_1 = 1000\\,d - M \\times W_2' },
      { label: 'Divide moles by solvent kilograms', explanation: 'Molality is moles of solute per kilogram of solvent — the definition, applied to the single litre already on the bench; the 1000 folds the kilogram conversion into the formula.', formula: 'm = \\frac{M}{(1000\\,d - M\\,W_2)/1000} = \\frac{1000\\,M}{1000\\,d - M\\,W_2}' },
      { label: 'Run the glucose register', explanation: '1040 g of solution carries 100.2 g of glucose and 939.8 g of water; the division prints 0.59 m — the same answer the four-move walk gave, from one line.', formula: 'm = \\frac{1000 \\times 0.556}{1000 \\times 1.04 - 0.556 \\times 180.16} = \\frac{556}{939.8} = 0.59\\ \\text{mol kg}^{-1}' },
    ], result: 'm = 1000M/(1000d − M·W₂) — density pays the bridge toll; the colligative chapters quote molality for exactly the temperature-proof reason the census gave, and this one line ferries every problem between the dialects.' },
    { kind: 'heading', text: 'Henry’s Law: the Solubility Register' },
    { kind: 'para', text: 'Gases dissolve reluctantly, and the register of their reluctance is Henry’s law. Take a gas pressing on a solvent surface at fixed temperature, and let the gas’s PARTIAL PRESSURE be p; measure the mole fraction x of it dissolved in the liquid, and the two fall on a straight line through the origin: p = KH·x, with KH the Henry’s-law constant, carried in pressure units. Read in the useful direction — x = p/KH — the law is a solubility instrument: divide the pressure above by the constant, and the mole fraction dissolved falls out. KH is large for gases that barely dissolve and small for willing ones, so the constant is a stubbornness price: the bigger KH, the more pressure you must pay per particle dissolved. The figure below draws the read: solubility as a line through the origin with slope 1/KH, the N2 read dashed onto it, and the soda register boxed at the right. Two warnings keep the instrument honest. First, the line is only straight for dilute solutions and gases that do not react with the solvent — oxygen and nitrogen qualify; ammonia, which reacts, walks off the line. Second, tables disagree about direction: some books tabulate KH exactly as here, others a reciprocal solubility constant that grows with solubility — check which way your table leans before you read it, because dividing when you should multiply is the classic Henry slip.' },
    { kind: 'figure', caption: 'the Henry read: solubility as a line through the origin, x = p/KH, drawn to schematic scale — the dashed N2 read prices x = 1.29 × 10⁻⁵ at p = 0.987 bar, and the boxes bank the N2 and soda registers in full.', svg: fphys8A(720, 430, 'Henry law read: solubility line through the origin with slope one over KH, the N2 point dashed in at 0.987 bar, and boxes banking the N2 and soda registers', [
      t8a(360, 24, 'Henry’s law — the solubility line through the origin', 15, f8A.ink, 'middle', '700'),
      a8a(100, 320, 438, 320, f8A.ink, 2),
      a8a(100, 320, 100, 92, f8A.ink, 2),
      t8a(265, 344, 'partial pressure p of the gas above the liquid →', 11, f8A.ink, 'middle'),
      t8a(104, 78, 'x — mole fraction of the gas dissolved ↑', 11, f8A.ink, 'start'),
      a8a(100, 320, 420, 120, f8A.teal, 2.5),
      t8a(330, 170, 'x = p / KH', 13, f8A.tealInk, 'start', '700'),
      t8a(330, 190, 'slope = 1/KH', 11, f8A.tealInk, 'start'),
      l8a(230, 320, 230, 267, f8A.amber, 1.2, '4 4'),
      l8a(100, 267, 230, 267, f8A.amber, 1.2, '4 4'),
      d8a(230, 267, f8A.orange, 5),
      t8a(244, 262, 'N2: p = 0.987 bar', 10.5, f8A.amber, 'start', '700'),
      t8a(265, 368, 'schematic scale — the true slope for N2 is 1/76480 ≈ 1.3 × 10⁻⁵ per bar', 11, f8A.tealInk, 'middle'),
      b8a(460, 90, 232, 108, f8A.white, f8A.sep, 6),
      t8a(576, 112, 'the N2 read — 293 K', 12, f8A.ink, 'middle', '700'),
      t8a(476, 134, 'p = 0.987 bar · KH = 76480 bar', 10.5, f8A.ink, 'start'),
      t8a(476, 152, 'x = 0.987/76480 = 1.29 × 10⁻⁵', 10.5, f8A.ink, 'start'),
      t8a(476, 170, '× 55.5 mol water → 7.16 × 10⁻⁴ mol', 10.5, f8A.ink, 'start'),
      t8a(476, 188, '0.716 mmol of N2 per litre', 10.5, f8A.tealInk, 'start', '700'),
      b8a(460, 214, 232, 120, f8A.panel2, f8A.amber, 6),
      t8a(576, 236, 'the soda read — 298 K', 12, f8A.ink, 'middle', '700'),
      t8a(476, 258, 'p = 2.533 × 10⁵ Pa of CO2', 10.5, f8A.ink, 'start'),
      t8a(476, 276, 'KH = 1.67 × 10⁸ Pa', 10.5, f8A.ink, 'start'),
      t8a(476, 294, 'x = 1.5168 × 10⁻³', 10.5, f8A.ink, 'start'),
      t8a(476, 312, 'water in 500 mL = 27.78 mol', 10.5, f8A.ink, 'start'),
      t8a(476, 330, 'n = 0.0421 mol = 1.85 g', 10.5, f8A.ink, 'start', '700'),
      b8a(28, 384, 664, 40, f8A.panel, f8A.teal, 6),
      t8a(360, 408, 'dissolve more: raise p · dissolve less: warm the bottle — KH rises with T, so solubility falls', 12, f8A.ink, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'Price the register’s two exhibits. Nitrogen over water at 293 K: the partial pressure is 0.987 bar and KH = 76480 bar. Divide: x = 0.987/76480 = 1.29 × 10⁻⁵ — nitrogen barely dissolves, as the huge constant confesses. Convert to an amount: one litre of water carries 55.5 mol of water, and since the dissolved N2 is a whisper, x ≈ n(N2)/n(water), so n(N2) = 1.29 × 10⁻⁵ × 55.5 = 7.16 × 10⁻⁴ mol — the register quotes 0.716 mmol of nitrogen per litre. Watch the units travel in pairs through both walks — bars with bars, pascals with pascals — for KH carries the pressure dialect of its table, and the division only closes when the two pressures speak the same language. Now the soda bottle: carbon dioxide pressed in at 2.5 atm = 2.533 × 10⁵ Pa, with KH = 1.67 × 10⁸ Pa at 298 K. Divide: x = 1.5168 × 10⁻³. Half a litre of water carries 500/18 = 27.78 mol, so n(CO2) = 1.5168 × 10⁻³ × 27.78 = 0.0421 mol, and at 44 g/mol the bottle holds 1.85 g of dissolved gas — the fizz you hear is that register escaping. The two reads bracket the law’s range: a stubborn gas at a whisper’s concentration, a willing gas at a beverage’s worth, both priced by one division. Same law, two constants, and the difference between the constants is the whole story of gas solubility.' },
    { kind: 'para', text: 'The law’s temperature clause explains a thousand everyday verdicts: KH RISES with temperature, so every gas dissolves less as the water warms. Heat a glass of cola and it goes flat; warm a pot of cold water and the dissolved-air bubbles bead on the walls before boiling; warm a river past a factory’s outfall and the fish gasp — dissolved oxygen falls exactly as the clause predicts, which is why thermal pollution is a suffocation problem before it is a temperature problem. Cold water, by the same clause, is gas-hungry: the polar seas hold far more dissolved gas than the tropics, and deep lakes charge fully at winter turn-over. The clause also runs the diver’s register: scuba tanks charged for deep work carry 11.7% He, 56.2% N2 and 32.1% O2 — helium dilutes the nitrogen, because under pressure every gas dissolves more (Henry’s law multiplies solubility by depth), and nitrogen loading in blood and nerve is the diver’s enemy. Ascend too fast and the pressure that held the gas dissolved vanishes faster than the blood can breathe it out — the dissolved register comes out of solution as bubbles in the joints, the bends. One law, three costumes: the flat cola, the gasping river, the careful ascent — all of them x = p/KH read at different pressures and temperatures.' },
    { kind: 'callout', tone: 'theorem', title: 'Henry’s law', text: 'At fixed temperature, the partial pressure of a gas above a liquid is proportional to the mole fraction of it dissolved: p = KH·x, with KH in pressure units and the read-out form x = p/KH pricing solubility directly. KH is large for reluctant gases (nitrogen in water: 76480 bar) and small for willing ones (CO2 in soda water: 1.67 × 10⁸ Pa under 2.533 × 10⁵ Pa), and KH RISES with temperature, so gas solubility falls as water warms. The law is exact for dilute, non-reacting systems — the regime where the colligative chapters live — and it is the register behind the flat cola, the gasping warm river and the diver’s helium-diluted tank.' },
    { kind: 'heading', text: 'Raoult’s Ledger: the Volatile Pair' },
    { kind: 'para', text: 'Now the law the lesson is named for, in its full liquid–liquid dress. Pour two volatile liquids together — call them P and Q — and each evaporates into the shared headspace. Raoult’s ledger prices the traffic: the PARTIAL PRESSURE of component i above the solution equals its mole fraction in the liquid times the vapour pressure the pure liquid would exert at that temperature — p_i = x_i × p_i°. The ledger is a fairness rule: each molecule’s escape contribution is scaled by how many of its kind are present. Sum the lines and the total pressure above the solution follows, p_total = p(P) + p(Q), with each line priced component-wise. The law’s precondition is the ideal solution, examined properly in the closing section — components whose molecules mix without old attractions breaking or new ones straining. Under that premise the ledger closes exactly, and it closes in the mole-fraction dialect for a deep reason: vapour pressure is an escaping-tendency census, and escaping tendency is carried by particles, not grams. The figure below runs the register’s own volatile pair through the machine, and the numbers repay memorising, because they return as an exercise: the liquid, the pressures, the total, and then — the payoff — the vapour’s own composition, which turns out not to match the liquid’s at all.' },
    { kind: 'para', text: 'Run the walk. The register’s pair: liquid mole fractions x(P) = 0.60 and x(Q) = 0.40, with pure vapour pressures at the run temperature of p°(P) = 280 mm Hg and p°(Q) = 520 mm Hg. Line one: p(P) = 0.60 × 280 = 168 mm Hg. Line two: p(Q) = 0.40 × 520 = 208 mm Hg. Total: p = 168 + 208 = 376 mm Hg — the ledger sums to one number, and every term in it is a multiplication the bench can check. Note the subtlety the sum hides: Q is the MINORITY of the liquid (0.40 against 0.60) yet the MAJORITY of the pressure (208 against 168), because its pure vapour pressure is nearly twice P’s — volatility, not amount, sets the escape rate. That asymmetry is the whole commerce of distillation, and the next paragraph banks it as a vapour census. Keep the three numbers — 168, 208, 376 — and the two inputs that made them: one multiplication per component, one addition to close. The ledger never opens a new kind of arithmetic; it only runs the census in the particle dialect, which is why the concentration census opened this lesson: without fluency in x, the law is a formula to memorise; with it, the law is obvious. Sanity-check the scale as you go: both partial pressures sit below their pure values, because each liquid’s escape is diluted by the other’s particles — an ideal pair never pays above p°.' },
    { kind: 'para', text: 'The vapour above the solution has its own composition, and Raoult’s ledger prices it for free: the mole fraction of Q in the VAPOUR is the fraction of the total pressure that Q supplies — y(Q) = p(Q)/p_total = 208/376 = 0.5532, with y(P) = 0.4468. Compare the two censuses: the liquid runs 0.60/0.40, the vapour runs 0.4468/0.5532. The vapour is ENRICHED in the more volatile component — Q holds 55.3% of the vapour particles while holding only 40% of the liquid particles, because its higher p° lets its minority shout over P’s majority. This single step is the engine of every distillation column ever built: condense that enriched vapour and you hold a liquid richer in Q than the one you started with; re-evaporate it and the next vapour is richer still; repeat up the fractionating column and the components walk apart, one plate at a time. The enrichment direction never flips in an ideal pair — the vapour always chases the more volatile component — which is why volatility, not amount, decides what lands in the receiver flask. The figure’s vapour strip mirrors its pressure bars exactly, because y_i is nothing but p_i divided by the sum: one ledger, two costumes, and the whole separation industry downstream. Mark the direction rule too: enrichment follows volatility, never amount — had Q been the minority with the smaller p°, the vapour would have starved it further, and the column would have chased P instead.' },
    { kind: 'figure', caption: 'the volatile pair on one ledger: liquid strip at x(Q) = 0.40, vapour strip at y(Q) = 0.5532 with the enrichment arrow, and the partial-pressure bars 168 + 208 stacking to the 376 total — one scale throughout, the census read in both dialects.', svg: fphys8A(720, 430, 'The volatile pair ledger: liquid strip with Q at 0.40, vapour strip with Q at 0.5532, enrichment arrow between, and partial pressure bars of 168 plus 208 totalling 376 millimetres of mercury', [
      t8a(360, 24, 'Raoult’s ledger, volatile pair — 168 + 208 = 376 mm Hg', 15, f8A.ink, 'middle', '700'),
      t8a(360, 46, 'run temperature fixed · p°(P) = 280 mm Hg · p°(Q) = 520 mm Hg · bars to one scale', 11, f8A.ink, 'middle'),
      b8a(70, 110, 36, 72, f8A.panel2, f8A.orange, 3),
      b8a(70, 182, 36, 108, f8A.faint, f8A.teal, 3),
      t8a(88, 100, 'liquid', 11, f8A.ink, 'middle', '700'),
      t8a(88, 306, 'x(Q) = 0.40', 10.5, f8A.ink, 'middle'),
      b8a(140, 110, 36, 100, f8A.panel2, f8A.orange, 3),
      b8a(140, 210, 36, 80, f8A.faint, f8A.teal, 3),
      t8a(158, 100, 'vapour', 11, f8A.ink, 'middle', '700'),
      t8a(158, 306, 'y(Q) = 0.5532', 10.5, f8A.orange, 'middle', '700'),
      a8a(112, 146, 134, 146, f8A.orange, 2.5),
      t8a(200, 150, 'vapour enriched in the volatile Q:', 11.5, f8A.orange, 'start', '700'),
      t8a(200, 170, 'y(Q) = 0.5532 against x(Q) = 0.40', 11.5, f8A.ink, 'start'),
      l8a(280, 290, 620, 290, f8A.ink, 2),
      b8a(300, 210, 70, 80, f8A.faint, f8A.teal, 3),
      b8a(295, 180, 80, 24, f8A.panel, f8A.teal, 12),
      t8a(335, 196, '168', 11.5, f8A.ink, 'middle', '700'),
      b8a(410, 190, 70, 100, f8A.panel2, f8A.orange, 3),
      b8a(405, 160, 80, 24, f8A.panel, f8A.orange, 12),
      t8a(445, 176, '208', 11.5, f8A.ink, 'middle', '700'),
      b8a(520, 210, 70, 80, f8A.faint, f8A.teal, 3),
      b8a(520, 110, 70, 100, f8A.panel2, f8A.orange, 3),
      b8a(515, 80, 80, 24, f8A.panel, f8A.sep, 12),
      t8a(555, 96, '376', 11.5, f8A.ink, 'middle', '700'),
      t8a(335, 312, 'x(P) = 0.60', 10.5, f8A.ink, 'middle'),
      t8a(445, 312, 'x(Q) = 0.40', 10.5, f8A.ink, 'middle'),
      t8a(555, 312, 'p total = the sum', 10.5, f8A.ink, 'middle', '700'),
      t8a(450, 334, 'all pressures in mm Hg · p(P) = 0.60 × 280 · p(Q) = 0.40 × 520', 10.5, f8A.tealInk, 'middle'),
      b8a(28, 356, 664, 56, f8A.panel, f8A.teal, 6),
      t8a(360, 378, 'the ledger: p = x × p° summed component-wise — and the vapour strip mirrors the pressure bars', 12, f8A.ink, 'middle', '700'),
      t8a(360, 398, 'y(Q) = p(Q) / p total = 208/376 = 0.5532 — distillation chases the enriched component', 11.5, f8A.tealInk, 'middle'),
    ]) },
    { kind: 'heading', text: 'The Non-Volatile Form and the Lowering' },
    { kind: 'para', text: 'Dissolve something that cannot evaporate at all — sugar, urea, glycerin — into a volatile solvent, and the ledger simplifies beautifully: only the solvent lines the vapour, so the solution’s entire vapour pressure is p1 = x1 × p1°, the solvent’s mole fraction times its pure value. The solute’s particles never appear in the vapour, but they still appear in the denominator of x1 — every dissolved particle dilutes the solvent’s share of the surface census, and the vapour pressure falls accordingly. The FALL is the number the colligative chapters chase. Define the RELATIVE LOWERING of vapour pressure as the fall from pure divided by the pure value: (p1° − p1)/p1°. Run the algebra once — p1° − x1·p1° over p1° is 1 − x1, and 1 − x1 is exactly x2, the solute’s mole fraction — and the gate opens: the relative lowering equals the solute’s particle fraction, full stop. Nothing about the solute’s identity survives into the equation; only its particle count does, which is what makes this the first colligative property and the register lesson 8.2 will price in kelvin. The photograph below stages the physics at bench scale: two beakers side by side on the same bench, and the vapour over the pure water visibly denser than the vapour over the salt water — the dissolved salt has diluted the water’s surface census, and the ledger has docked its pressure.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-8-1-still.webp', alt: 'two identical glass beakers on a wooden laboratory bench, pure water left and salt water right, a denser soft vapour mist rising above the pure-water beaker', caption: 'the vapour over pure water is denser than the vapour over salt water — Raoult’s lowering of vapour pressure made visible at the bench scale.' },
    { kind: 'para', text: 'Walk the gate on the register’s own numbers. Six grams of urea, molar mass 60 g/mol, dissolve in 178.2 g of water, molar mass 18 g/mol. Count the particles: urea contributes 6/60 = 0.100 mol; water contributes 178.2/18 = 9.90 mol. The solute’s mole fraction is x2 = 0.100/(0.100 + 9.90) = 0.010 — one particle of urea against ninety-nine of water. The gate converts it at once: relative lowering = x2 = 0.010, so the solution’s vapour pressure sits one percent below pure water’s. Given the pure value at the run temperature, p1° = 740 mm Hg, the absolute fall is Δp = x2 × p1° = 0.01 × 740 = 7.4 mm Hg, and the solution presses at 740 − 7.4 = 732.6 mm Hg. Every number in that chain is a bench quantity — two masses, two molar masses, one pure vapour pressure — and the chain closes with no measurement of the solution’s own vapour pressure needed: the ledger predicts it. Notice also the direction of the information: chemists have used precisely this subtraction to weigh unknown solutes, reading M2 backwards from a measured lowering. The lowering is small at ordinary dilutions, but it is exact, particle-counted, and — the theme of the whole chapter — ready to be counted again in kelvin by the elevation and depression lessons that follow.' },
    { kind: 'para', text: 'The non-volatile form earns its keep on heavier clients too, and the register’s ethanol walk shows the ledger absorbing a bulky solute without ceremony. Glycerin — the syrupy, three-hydroxyl backbone of fats — cannot evaporate at a solution’s working temperature, so it plays the non-volatile role perfectly; ethanol is the volatile carrier, pressing at p° = 0.178 atm at 293 K. Charge the ledger with 92.1 g of glycerin, molar mass 92.09 g/mol, and 184.4 g of ethanol, molar mass 46.07 g/mol. The census: glycerin 92.1/92.09 = 1.000 mol; ethanol 184.4/46.07 = 4.003 mol. The solvent fraction: x(ethanol) = 4.003/(1.000 + 4.003) = 0.800. The read: p(solution) = 0.800 × 0.178 = 0.142 atm. Sense the check: the non-volatile glycerin owns one particle in five, so the solution presses at exactly four-fifths of pure ethanol — the ledger keeps its books balanced even when the solute outweighs intuition. The example below works the same walk in the house format; notice how little changes between water-and-urea and ethanol-and-glycerin: two masses, two molar masses, one multiplication. Notice how the masses were chosen so the census lands on clean fractions — 1.000 against 4.003, the setter’s kindness — and how the walk barely pauses at glycerin being twice ethanol’s molar mass: the ledger prices particles, and a heavy particle still counts as one. The law does not know which solvent it serves — only the census it is handed.' },
    { kind: 'callout', tone: 'definition', title: 'Relative lowering of vapour pressure', text: 'For a solution of a non-volatile solute, Raoult’s ledger reads p1 = x1·p1°. The fall from the pure solvent, divided by the pure value, is (p1° − p1)/p1° = 1 − x1 = x2 — the solute’s mole fraction exactly. This relative lowering is the colligative gate: it counts solute particles and nothing else, it needs no knowledge of the solute’s identity, and it is the register lesson 8.2 leans on when temperature, not pressure, does the counting. A measured lowering run backwards prices an unknown molar mass — the oldest molar-mass instrument in the book.' },
    { kind: 'example', title: 'The glycerin-in-ethanol read: non-volatile solute, volatile solvent', steps: [
      'Set the register: 92.1 g of glycerin (M = 92.09 g/mol), a non-volatile syrup, dissolved in 184.4 g of ethanol (M = 46.07 g/mol); at 293 K pure ethanol presses with p° = 0.178 atm.',
      'Count the moles: glycerin 92.1/92.09 = 1.000 mol; ethanol 184.4/46.07 = 4.003 mol.',
      'Price the solvent fraction: x(ethanol) = 4.003/(1.000 + 4.003) = 0.800.',
      'Read the ledger: p(solution) = x(ethanol) × p°(ethanol) = 0.800 × 0.178 = 0.142 atm.',
      'Check the sense: the non-volatile glycerin owns one particle in five, so the solution presses at exactly four-fifths of pure ethanol — the ledger closes balanced, and the relative lowering (1 − 0.800 = 0.200) prices the solute’s census on the spot.',
    ], answer: 'x(ethanol) = 0.800; p(solution) = 0.800 × 0.178 = 0.142 atm (relative lowering = 0.200 = the glycerin fraction)' },
    { kind: 'heading', text: 'Ideal Solutions, Deviations and Azeotropes' },
    { kind: 'para', text: 'Everything so far assumed the ledger’s ideal client, and the assumption deserves its definition. An IDEAL solution is one whose molecules play fair across the mixing line: the attraction of A for B, A–B, is comparable to the attractions each liquid enjoys at home, A–A and B–B. No favours, no grudges — so when A and B mix, no energy is spent or freed beyond ordinary bookkeeping and no volume is gained or lost: ΔH of mixing = 0 and ΔV of mixing = 0, the two zero-signatures the derivation-minded books list beside Raoult’s law. Under that fairness the ledger closes exactly, component by component, across the whole composition range. Nature supplies honest pairs to calibrate against: benzene and toluene — neighbouring aromatics, near-identical forces; n-hexane and n-heptane — sibling chains differing by one link; bromoethane and chloroethane — twins wearing different halogens. In each pair the molecules are so alike that A–B is a fair copy of A–A and B–B, and the ledger runs true. Ideal behaviour is the limiting case, not the everyday case — but it is the case the laws were written in, and every real solution is quoted as a deviation FROM it, which is the mirror the next paragraph turns. The two zero-signatures also give the ideal pair its laboratory fingerprint: mix benzene with toluene and the thermometer barely moves, the graduated cylinder barely drifts — fairness you can watch.' },
    { kind: 'para', text: 'Real pairs break the fairness rule in exactly two directions, and the sign of the break is the sign of the A–B interaction. POSITIVE DEVIATION: A–B is WEAKER than A–A and B–B — mixing actually helps molecules escape, because each liquid’s home attractions are partly broken and only feeble cross-attractions replace them — so both components press harder than Raoult’s line predicts and ΔH of mixing is positive (heat absorbed, volume expanded). The register’s quoted pairs: ethanol + acetone, where acetone’s molecules slide between ethanol’s hydrogen-bond chains and loosen them, and CS2 + acetone, where carbon disulfide offers acetone almost nothing to hold. NEGATIVE DEVIATION: A–B is STRONGER than either home bond — mixing locks the pair together, escape gets harder, both pressures sag below the line, and ΔH of mixing is negative (heat released, volume contracted). The quoted pairs: phenol + aniline, whose hydrogen bond across the mixture neither liquid enjoys alone, and chloroform + acetone, where chloroform’s activated hydrogen bonds to acetone’s oxygen into a complex stronger than either liquid’s own handshake. The figure below draws the mirror: the dashed Raoult straight line with the positive curve bowing above and the negative curve sagging below, the register chips naming every pair. The table banks the census; learn to read the curve’s bow as the interaction’s signature and the classification questions answer themselves.' },
    { kind: 'figure', caption: 'the deviation mirror: the dashed Raoult straight line with the positive curve bowing above it (ethanol + acetone) and the negative curve sagging below (chloroform + acetone); the register chips name the pairs and the box pins both azeotropes.', svg: fphys8A(720, 430, 'The deviation mirror: ideal Raoult straight line dashed, positive deviation curve above labelled ethanol plus acetone, negative deviation curve below labelled chloroform plus acetone, with register chips and azeotrope box', [
      t8a(360, 24, 'the deviation mirror — ideal line and the two curves', 15, f8A.ink, 'middle', '700'),
      a8a(90, 340, 438, 340, f8A.ink, 2),
      a8a(90, 340, 90, 96, f8A.ink, 2),
      t8a(260, 364, 'mole fraction of B, x(B) →', 11, f8A.ink, 'middle'),
      t8a(90, 86, 'vapour pressure p ↑', 11, f8A.ink, 'middle'),
      t8a(74, 154, 'p°(A)', 10.5, f8A.ink, 'end'),
      t8a(444, 94, 'p°(B)', 10.5, f8A.ink, 'start'),
      l8a(90, 150, 430, 90, f8A.ink, 1.8, '6 5'),
      t8a(260, 104, 'ideal — the Raoult straight line', 11, f8A.tealInk, 'middle', '700'),
      l8a(90, 150, 170, 88, f8A.orange, 2.5),
      l8a(170, 88, 260, 58, f8A.orange, 2.5),
      l8a(260, 58, 350, 72, f8A.orange, 2.5),
      l8a(350, 72, 430, 90, f8A.orange, 2.5),
      t8a(330, 40, 'positive deviation — ethanol + acetone', 11.5, f8A.orange, 'middle', '700'),
      l8a(90, 150, 170, 205, f8A.teal, 2.5),
      l8a(170, 205, 260, 225, f8A.teal, 2.5),
      l8a(260, 225, 350, 190, f8A.teal, 2.5),
      l8a(350, 190, 430, 90, f8A.teal, 2.5),
      t8a(300, 258, 'negative deviation — chloroform + acetone', 11.5, f8A.teal, 'middle', '700'),
      b8a(470, 110, 222, 74, f8A.white, f8A.sep, 6),
      t8a(581, 130, 'ideal register', 11.5, f8A.ink, 'middle', '700'),
      t8a(486, 148, 'benzene / toluene', 10.5, f8A.ink, 'start'),
      t8a(486, 164, 'n-hexane / n-heptane', 10.5, f8A.ink, 'start'),
      t8a(486, 180, 'bromoethane / chloroethane', 10.5, f8A.ink, 'start'),
      b8a(470, 198, 222, 74, f8A.panel2, f8A.orange, 6),
      t8a(581, 218, 'positive register', 11.5, f8A.orange, 'middle', '700'),
      t8a(486, 236, 'ethanol + acetone', 10.5, f8A.ink, 'start'),
      t8a(486, 252, 'CS2 + acetone', 10.5, f8A.ink, 'start'),
      t8a(486, 268, 'A–B weaker · ΔH mix positive', 10.5, f8A.ink, 'start'),
      b8a(470, 286, 222, 74, f8A.panel, f8A.teal, 6),
      t8a(581, 306, 'negative register', 11.5, f8A.teal, 'middle', '700'),
      t8a(486, 324, 'phenol + aniline', 10.5, f8A.ink, 'start'),
      t8a(486, 340, 'chloroform + acetone', 10.5, f8A.ink, 'start'),
      t8a(486, 356, 'A–B stronger · ΔH mix negative', 10.5, f8A.ink, 'start'),
      b8a(28, 372, 664, 50, f8A.panel, f8A.sep, 6),
      t8a(360, 390, 'at the extremes liquid and vapour share one composition — the azeotropes:', 11, f8A.ink, 'middle', '700'),
      t8a(360, 408, 'ethanol/water min-boiling 95.4% mass at 351.5 K · HNO3/water max-boiling 68% mass at 393.7 K', 11, f8A.tealInk, 'middle'),
    ]) },
    { kind: 'table', caption: 'the deviation registers banked: the sign of the A–B interaction writes the curve, and the curve’s extremes write the azeotropes — the classification table the quiz and exercises price', head: ['register', 'A–B versus A–A, B–B', 'ΔH of mixing', 'ΔV of mixing', 'curve on the p–x map', 'quoted pairs'], rows: [
      ['ideal', 'comparable — A–A ~ B–B ~ A–B', 'zero', 'zero', 'the Raoult straight line', 'benzene/toluene · n-hexane/n-heptane · bromoethane/chloroethane'],
      ['positive deviation', 'weaker than A–A and B–B', 'positive', 'positive', 'above the line', 'ethanol + acetone · CS2 + acetone'],
      ['negative deviation', 'stronger than A–A and B–B', 'negative', 'negative', 'below the line', 'phenol + aniline · chloroform + acetone'],
    ] },
    { kind: 'para', text: 'Push either deviation hard enough and the mirror grows a point where the ledger closes on itself: an AZEOTROPE, a mixture whose liquid and vapour share the same composition, so that distillation changes nothing — the vapour enriches nothing, the column climbs no further, and the pot distils like a pure liquid at its own fixed boiling point. Composition fixed, temperature fixed — a one-sample identity card. The two directions have their quoted registers. Ethanol and water, deviating strongly positive, form a MINIMUM-BOILING azeotrope at 95.4% ethanol by mass: its boiling point, 351.5 K, sits below the boiling points of both pure parents, so the still yields the azeotrope itself and stops: 95.4% is the ceiling of ordinary distillation, and the last 4.6% of water demands a drying agent or a membrane, which is why absolute alcohol is a reagent-grade privilege and not a distillation product. Nitric acid and water, deviating strongly negative, form a MAXIMUM-BOILING azeotrope at 68% acid by mass, boiling at 393.7 K — above both parents — so dilute acid distils pure water off toward the 68% ceiling, and the residue concentrates TO the azeotrope rather than past it. One sentence seals the lesson and hands it forward: distillation chases the vapour’s enrichment, the azeotrope is where the chase ends, and lesson 8.2 counts what remains when the solute cannot vaporise at all.' },
    { kind: 'callout', tone: 'exam', title: 'How examiners ask the ledger', text: 'Costume one: the census — convert between the five units, almost always through the density bridge (0.556 M glucose at d 1.04 prints 0.59 m). Costume two: the Henry read — x = p/KH with a gases-in-water register (0.716 mmol of N2 per litre; 1.85 g of CO2 in a 500 mL soda). Costume three: the volatile pair — partial pressures, the total, and the y-versus-x enrichment (168 + 208 = 376, y(Q) = 0.5532). Costume four: the non-volatile form — relative lowering equals x2, run forwards to a vapour pressure or backwards to a molar mass. Costume five: the classification one-liners — ideal, positive or negative by pair, and the two azeotrope directions with their numbers (95.4% at 351.5 K; 68% at 393.7 K). Every costume is rehearsed below with the register’s own numbers.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'Which concentration unit does NOT depend on the volume of the solution, and why is that precious for colligative work?',
        options: ['molality — moles per kilogram of SOLVENT, mass-based, so it never drifts when temperature moves', 'molarity — moles per litre of solution, sealed against temperature by the flask’s mark', 'mass percent — it drifts, because masses expand on heating', 'ppm — it is a volume-based unit for dilute gases'],
        answer: 0,
        explain: 'Molality divides by the solvent’s mass, and masses are immune to thermal expansion — so molality stands still while molarity drifts (option A). Option B is backwards: the flask’s mark is a volume, and volumes swell with heat. Option C misprices mass percent, whose grams never expand. Option D misreads ppm, which for aqueous solutions is milligrams per kilogram — mass-based too, but molality is the colligative workhorse because it counts moles.' },
      { q: 'A soda bottle packs CO2 under 2.5 atm (2.533 × 10⁵ Pa) with KH = 1.67 × 10⁸ Pa at 298 K. The mole fraction of CO2 dissolved is…',
        options: ['0.025 — the packing pressure itself, taken as the fraction', '0.1517 — KH divided by the pressure, the read-out inverted', '1.5168 — the division without the power of ten', '1.5168 × 10⁻³ — x = p/KH, pricing 1.85 g of CO2 per 500 mL of water'],
        answer: 3,
        explain: 'Henry’s read-out divides: x = p/KH = 2.533 × 10⁵ / 1.67 × 10⁸ = 1.5168 × 10⁻³ (option D), and with 27.78 mol of water in 500 mL that prices 0.0421 mol = 1.85 g of dissolved gas. Option A confuses the gas-phase pressure with the dissolved fraction; option B inverts the division; option C drops the × 10⁻³ scale that the ratio of the two powers of ten demands.' },
      { q: 'For the volatile pair with x(P) = 0.60, x(Q) = 0.40, p°(P) = 280 and p°(Q) = 520 mm Hg, the vapour above the solution is…',
        options: ['equal in both components — vapour always mirrors the liquid census', 'richer in P — its liquid mole fraction is the larger', 'richer in Q — y(Q) = 208/376 = 0.5532 against x(Q) = 0.40, enriched in the more volatile', 'pure Q — only the volatile component can evaporate'],
        answer: 2,
        explain: 'The ledger prices p(P) = 0.60 × 280 = 168 and p(Q) = 0.40 × 520 = 208 mm Hg, total 376; the vapour census is y(Q) = 208/376 = 0.5532 — richer in Q than the liquid’s 0.40, because Q’s higher p° lets its minority shout (option C). Option A ignores the enrichment that distillation lives on; option B mistakes amount for volatility; option C’s arithmetic is the whole point; option D forgets that both liquids contribute, P still holding 44.7% of the vapour.' },
      { q: '6 g of urea (M = 60) in 178.2 g of water lowers the vapour pressure of water (p1° = 740 mm Hg) by…',
        options: ['0.1 mm Hg — the moles of urea themselves', '7.4 mm Hg — relative lowering = x2 = 0.010, so Δp = 0.01 × 740', '74 mm Hg — the lowering fraction is 0.1', '732.6 mm Hg — the lowering and the final pressure are the same number'],
        answer: 1,
        explain: 'The census gives n(urea) = 0.100 and n(water) = 178.2/18 = 9.90 mol, so x2 = 0.100/10.00 = 0.010; the relative lowering equals x2, hence Δp = 0.01 × 740 = 7.4 mm Hg (option B), and the solution presses at 732.6 mm Hg. Option A confuses moles with pressure; option C slips a factor of ten in the fraction; option D quotes the REMAINING pressure as the lowering — the classic subtraction slip.' },
      { q: 'The ethanol/water minimum-boiling azeotrope boils at 351.5 K with 95.4% ethanol by mass. This means…',
        options: ['ordinary distillation can easily strip off the remaining 4.6% of water', 'the mixture breaks the laws of chemistry — azeotropes cannot exist', 'the azeotrope separates into pure ethanol and water on standing', 'liquid and vapour share one composition there, so distillation cannot pass 95.4%'],
        answer: 3,
        explain: 'At an azeotrope the vapour has the same composition as the liquid, so re-evaporation enriches nothing and the mixture distils like a pure liquid at its own fixed 351.5 K (option D) — 95.4% ethanol is the ceiling of ordinary distillation, reached from either side. Option A is the exact mistake the ceiling forbids; option B is false, for the azeotrope is Raoult-deviation made visible, not a broken law; option C invents a separation that standing cannot deliver.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Define molality and compute it for 2.5 g of acetic acid (M = 60 g/mol) dissolved in 75 g of benzene. State why molality, not molarity, heads the colligative chapters.',
          solution: ['Define the unit: molality m = moles of solute per kilogram of SOLVENT — a mass census with no solution volume anywhere in it.', 'Convert the solute: n = 2.5/60 = 0.04167 mol of acetic acid.', 'Convert the solvent: 75 g of benzene = 0.075 kg.', 'Divide: m = 0.04167/0.075 = 0.556 mol per kilogram — quote 0.556 m.', 'Hence the why: masses never expand with heat, so molality stands still while molarity drifts — and a colligative property must be compared against temperature through a concentration that temperature cannot move.'],
          answer: 'm = (2.5/60)/0.075 = 0.556 m — mass-based, so it never drifts with temperature' },
        { q: 'Nitrogen sits over water at 293 K with partial pressure 0.987 bar and KH = 76480 bar. Compute the mole fraction dissolved and the moles of N2 in one litre of water (55.5 mol of water per litre).',
          solution: ['Write the law in read-out form: x = p/KH.', 'Divide: x = 0.987/76480 = 1.29 × 10⁻⁵ — nitrogen barely dissolves, as the huge constant confesses.', 'Price the water: one litre holds 55.5 mol of water, and since n(N2) is a whisper, x ≈ n(N2)/n(water).', 'Multiply: n(N2) = 1.29 × 10⁻⁵ × 55.5 = 7.16 × 10⁻⁴ mol per litre.', 'Convert for the register: × 1000 = 0.716 mmol of N2 per litre — the solubility whisper quoted in the text.'],
          answer: 'x = 1.29 × 10⁻⁵; n(N2) = 7.16 × 10⁻⁴ mol = 0.716 mmol per litre' },
      ] },
      { level: 'L3', questions: [
        { q: 'A glucose solution is 0.556 M with density 1.04 g/mL (M(glucose) = 180.16 g/mol). Convert it to molality through the density bridge, weighing solute and solvent per litre of solution.',
          solution: ['Weigh one litre of solution: 1000 × 1.04 = 1040 g — density pays the bridge toll.', 'Weigh the solute: 0.556 × 180.16 = 100.2 g of glucose in the litre.', 'Weigh the solvent by difference: 1040 − 100.2 = 939.8 g of water = 0.9398 kg.', 'Divide: m = 0.556/0.9398 = 0.59 mol per kilogram — quote 0.59 m.', 'Check by the bridge formula: m = 1000M/(1000d − M·W₂) = 556/(1040 − 100.2) = 0.59 — the same answer from one line, and the formula runs the other direction just as happily.'],
          answer: 'solute 100.2 g, solvent 939.8 g; m = 0.556/0.9398 = 0.59 m',
          figures: [{ caption: 'the M-to-m walk banked: 1040 g per litre weighed, 100.2 g of glucose lifted out, 939.8 g of solvent left, and the division printing 0.59 m — the density bridge in four moves.', svg: fphys8A(640, 330, 'The M to molality walk: given register, weigh the litre 1040 grams, solute 100.2 grams, solvent 939.8 grams, molality 0.59', [
            t8a(320, 24, 'the M-to-m walk — the density bridge, four moves', 15, f8A.ink, 'middle', '700'),
            b8a(40, 44, 560, 50, f8A.white, f8A.sep),
            t8a(320, 64, 'given: 0.556 M glucose · density d = 1.04 g/mL · M = 180.16 g/mol', 12, f8A.ink, 'middle', '700'),
            a8a(320, 96, 320, 106, f8A.teal, 2),
            b8a(40, 108, 560, 48, f8A.white, f8A.sep),
            t8a(320, 128, 'weigh one litre: 1000 × 1.04 = 1040 g of solution', 12, f8A.ink, 'middle', '700'),
            a8a(320, 158, 320, 168, f8A.teal, 2),
            b8a(40, 170, 560, 56, f8A.white, f8A.sep),
            t8a(320, 192, 'solute: 0.556 × 180.16 = 100.2 g — solvent: 1040 − 100.2 = 939.8 g', 12, f8A.ink, 'middle', '700'),
            t8a(320, 212, 'that is 0.9398 kg of solvent per litre of solution', 12, f8A.tealInk, 'middle'),
            a8a(320, 228, 320, 238, f8A.teal, 2),
            b8a(40, 240, 560, 52, f8A.panel, f8A.teal, 6),
            t8a(320, 262, 'm = 0.556 mol ÷ 0.9398 kg = 0.59 m', 13, f8A.ink, 'middle', '700'),
            t8a(320, 280, 'the temperature-proof number the colligative chapters quote', 11.5, f8A.tealInk, 'middle'),
            t8a(320, 310, 'bridge formula: m = 1000M / (1000d − M × W₂) — density pays the toll', 11.5, f8A.ink, 'middle'),
          ]) }] },
        { q: '6 g of urea (M = 60 g/mol) dissolves in 178.2 g of water (M = 18 g/mol). Compute the relative lowering of vapour pressure and the solution’s vapour pressure at p1° = 740 mm Hg.',
          solution: ['Count the moles: urea 6/60 = 0.100 mol; water 178.2/18 = 9.90 mol.', 'Price the solute fraction: x2 = 0.100/(0.100 + 9.90) = 0.010.', 'Invoke the gate: relative lowering of vapour pressure = x2 — the non-volatile form of Raoult’s law.', 'Convert to millimetres: Δp = x2 × p1° = 0.01 × 740 = 7.4 mm Hg.', 'Close the ledger: p(solution) = 740 − 7.4 = 732.6 mm Hg — predicted without ever measuring the solution.'],
          answer: 'RLVP = x2 = 0.010; Δp = 7.4 mm Hg; p(solution) = 732.6 mm Hg',
          figures: [{ caption: 'the RLVP walk banked: 0.100 + 9.90 mol → x2 = 0.010 → Δp = 7.4 mm Hg → 732.6 mm Hg — the colligative gate that hands the ledger to lesson 8.2.', svg: fphys8A(640, 368, 'The relative lowering walk: six grams urea in 178.2 grams water, moles 0.100 and 9.90, x2 = 0.010, delta p 7.4, final pressure 732.6 millimetres of mercury', [
            t8a(320, 24, 'the RLVP walk — 0.100 + 9.90 → 0.010 → 7.4 → 732.6', 15, f8A.ink, 'middle', '700'),
            b8a(40, 44, 560, 50, f8A.white, f8A.sep),
            t8a(320, 64, 'given: 6 g urea (M = 60) in 178.2 g water (M = 18) · p°(water) = 740 mm Hg', 12, f8A.ink, 'middle', '700'),
            a8a(320, 96, 320, 106, f8A.teal, 2),
            b8a(40, 108, 560, 48, f8A.white, f8A.sep),
            t8a(320, 128, 'moles: urea 6/60 = 0.100 · water 178.2/18 = 9.90', 12, f8A.ink, 'middle', '700'),
            a8a(320, 158, 320, 168, f8A.teal, 2),
            b8a(40, 170, 560, 48, f8A.white, f8A.sep),
            t8a(320, 190, 'solute fraction: x2 = 0.100/(0.100 + 9.90) = 0.010', 12, f8A.ink, 'middle', '700'),
            a8a(320, 220, 320, 230, f8A.teal, 2),
            b8a(40, 232, 560, 48, f8A.white, f8A.sep),
            t8a(320, 252, 'Δp = x2 × p1° = 0.01 × 740 = 7.4 mm Hg', 12, f8A.ink, 'middle', '700'),
            a8a(320, 282, 320, 292, f8A.teal, 2),
            b8a(40, 294, 560, 44, f8A.panel, f8A.teal, 6),
            t8a(320, 316, 'p(solution) = 740 − 7.4 = 732.6 mm Hg', 13, f8A.ink, 'middle', '700'),
            t8a(320, 352, 'the gate: relative lowering = x2 — the particle census 8.2 prices in kelvin', 11.5, f8A.tealInk, 'middle'),
          ]) }] },
      ] },
      { level: 'L5', questions: [
        { q: 'The volatile pair: x(P) = 0.60 and x(Q) = 0.40, with p°(P) = 280 and p°(Q) = 520 mm Hg at the run temperature. Compute each partial pressure, the total, and the vapour composition y(Q); then state which component the vapour enriches and why distillation exploits it.',
          solution: ['Run the ledger component-wise: p(P) = x(P) × p°(P) = 0.60 × 280 = 168 mm Hg.', 'Second line: p(Q) = x(Q) × p°(Q) = 0.40 × 520 = 208 mm Hg.', 'Total: p = 168 + 208 = 376 mm Hg — the ledger sums to one number.', 'Vapour census: y(Q) = p(Q)/p total = 208/376 = 0.5532, and y(P) = 0.4468.', 'Read the enrichment: y(Q) = 0.5532 against x(Q) = 0.40 — the vapour is richer in the more volatile Q, exactly the grab a fractionating column repeats plate by plate until the pair walks apart.'],
          answer: 'p(P) = 168, p(Q) = 208, p total = 376 mm Hg; y(Q) = 0.5532 — vapour enriched in the more volatile Q' },
        { q: 'Name the register: classify each pair as ideal, positive-deviating or negative-deviating, with the interaction reason — benzene/toluene; ethanol + acetone; phenol + aniline; chloroform + acetone; n-hexane/n-heptane.',
          solution: ['Ideal pairs first: benzene/toluene and n-hexane/n-heptane are near-cousin liquids — A–A, B–B and A–B forces comparable, ΔH of mixing ≈ 0, and the ledger runs the Raoult straight line.', 'Ethanol + acetone: acetone slides between ethanol’s hydrogen-bond chains and loosens them, so A–B is weaker than A–A — positive deviation, ΔH of mixing positive.', 'Phenol + aniline: the pair forms an A–B hydrogen bond neither liquid enjoys at home — negative deviation, ΔH of mixing negative.', 'Chloroform + acetone: chloroform’s activated hydrogen bonds to acetone’s oxygen into a complex stronger than either handshake — negative deviation again.', 'Hence the census: cousin pairs run ideal, weakened A–B runs positive, strengthened A–B runs negative — and at the extremes of both curves the azeotropes wait.'],
          answer: 'benzene/toluene and n-hexane/n-heptane ideal; ethanol + acetone positive (A–B weaker); phenol + aniline and chloroform + acetone negative (A–B stronger)' },
      ] },
    ] },
  ],
}

export const lessonFphys802: Lesson = {
  id: 'pchem-elevation-depression',
  number: '8.2',
  title: 'Elevation and Depression',
  concepts: [
    'the colligative idea: particle counts, not chemical identities',
    'vapour-pressure lowering as the single cause of both shifts',
    'boiling-point elevation: ΔTb = Kb·m with molality as the dial',
    'Kb and Kf from thermodynamics — water registers 0.52 and 1.86',
    'the constants register: water, benzene, acetic acid, chloroform, CCl4, camphor',
    'molar mass from the shift: M2 = Kb·w2·1000/(ΔTb·w1) and the Kf twin',
    'freezing-point depression: ΔTf = Kf·m — antifreeze and road salt at street scale',
    'the electrolyte preview: why CaCl2 out-depresses a non-electrolyte, three ions to one',
  ],
  objectives: [
    'Read the two-graph vapour-pressure map: locate the solution curve inside the pure curve and extract the boiling-point elevation and the freezing-point depression as the two gaps at the crossings.',
    'Run the ΔTb = Kb·m walk to reflex — grams to moles, moles to molality, molality to kelvin — quoting the glucose register (0.1 m, 0.052 K, 373.202 K) at every stage.',
    'Derive Kb and Kf for water from R Tb² M/(1000 ΔHvap) and R Tf² M/(1000 ΔHfus) — 0.513 and 1.859 computed, 0.52 and 1.86 registered — and read the six-solvent constants table through the ratio law Kf/Kb = 1.86/0.52 = 3.577.',
    'Rearrange both shift laws into molar-mass engines and run them honestly: 57.5 computed where the NCERT print says 58, 213.3 in our own elevation world, 256 for the NCERT benzene depression, and 57.5 again in our solvent-Y world.',
    'Stage the street-scale register — 45 g of ethylene glycol in 600 g of water pulling the freezing point to 270.90 K — and preview the electrolyte correction (CaCl2, three ions) that the abnormal-register lesson will formalise.',
  ],
  prerequisites: ['pchem-raoult-ledger', 'pchem-acid-strength'],
  sources: ['ncert-class-12-solutions', 'openstax-chemistry-2e'],
  blocks: [
    { kind: 'heading', text: 'Why the Road Gets Salted' },
    { kind: 'para', text: 'Some chemistry announces itself from a passing truck. On a winter morning before dawn, a municipal spreader throws a fan of white rock salt across icy asphalt, and by eight o\u2019clock the road is wet while the fields beside it are still frozen. Nothing was heated; the morning did not warm above zero. The salt simply moved a number — the temperature at which that water freezes — and the road stayed liquid because the morning\u2019s temperature now sits above the new, lower freezing point. This lesson is about that moved number and its mirror image, because the same manipulation that lowers a freezing point also raises a boiling point: dissolve almost anything in water and the water boils slightly hotter and freezes slightly colder. The pair of effects — boiling point ELEVATION and freezing point DEPRESSION — are the subject of this seat, and the photograph below is their street-scale register: salt spread on ice, melting the passage by pulling the freezing point below the dawn\u2019s temperature. Both effects belong to the colligative family, the branch of solution chemistry where the identity of the dissolved particle barely matters and its COUNT matters almost entirely. Sugar, urea, glucose or ethylene glycol — one mole of any of them shifts water\u2019s two phase temperatures by nearly the same amounts. That indifference to identity is not a slogan but a working tool: it lets us turn a thermometer reading into a mole count, and a mole count into a molar mass, with nothing but two solvent constants and careful bookkeeping.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-8-2-pond.webp', alt: 'a municipal truck spreading white road salt over an icy asphalt road at dawn, frost sparkling at the roadside', caption: 'the winter register of freezing point depression: salt spread on ice melts the passage by pulling the freezing point below the morning\u2019s temperature.' },
    { kind: 'para', text: 'Both shifts descend from one cause already banked in the previous lesson. Raoult\u2019s ledger established that a non-volatile solute lowers a solvent\u2019s vapour pressure in proportion to the solute\u2019s mole fraction: the dissolved particles occupy surface sites and dilute the escaping population, so the solution evaporates less eagerly than the pure liquid at every temperature. Now follow the consequence along the thermometer. A liquid boils when its vapour pressure climbs to meet the external pressure; if the solution\u2019s vapour pressure runs lower everywhere, it needs MORE heating — a higher temperature — before its curve reaches the boiling line. That overshoot is the elevation. The freezing end inverts the logic: a liquid freezes when its vapour pressure equals the solid\u2019s, and the depressed solution curve meets the solid curve EARLIER on the temperature axis, before the pure liquid does. That early arrival is the depression. One lowered curve, two crossings, two shifted temperatures — elevation above, depression below, both measured outward from the pure solvent\u2019s marks. Nothing in the argument required knowing WHAT the dissolved particles were, only that they stay put while solvent molecules cross to the vapour or lock into the solid. That is the qualification that defines this lesson\u2019s whole register: the solute must be non-volatile, and for the arithmetic that follows it must be a non-electrolyte — no splitting into ions mid-derivation. Both conditions are gifts in disguise: they confine the law to the one regime where it is exactly linear, and they tell you precisely when to stop trusting it — concentrated charges and electrolytes belong to later registers.' },
    { kind: 'para', text: 'The quantitative frame stands on one dial and two constants. The dial is MOLALITY — moles of solute per kilogram of SOLVENT — and the constants, Kb and Kf, are properties of the solvent alone, one for each phase change. The laws read ΔTb = Kb·m and ΔTf = Kf·m: multiply the dial by the solvent\u2019s gain and out comes the shift in kelvin, added at the boiling end, subtracted at the freezing end. Why molality rather than the more familiar molarity? Because molarity hides a moving target: a solution expands slightly as it warms, so moles per litre drift with temperature, while kilograms of solvent are fixed by the balance and never move. The shift laws must survive heating and cooling by construction — that is their entire business — so the concentration unit they are built on must be temperature-proof too. The dial and the gain also live on opposite sides of the law: molality is read off the solution in front of you, while Kb and Kf belong to the solvent alone — swap the solvent and the sensitivity swaps, but the particle census does not. This choice, made once here, runs through every worked number in the seat. What follows walks the map first, then the boiling law with its glucose register, then the thermodynamic ancestry of the two constants, then the rearranged laws as molar-mass engines, and finally the freezing side at street scale — the antifreeze jug and the salt truck, where the depression earns its keep in the morning commute.' },
    { kind: 'callout', tone: 'insight', title: 'One cause, two symptoms', text: 'Boiling point elevation and freezing point depression are not two phenomena but one phenomenon seen at two ends of the thermometer: the solution\u2019s vapour-pressure curve sits inside the pure solvent\u2019s curve at every temperature, and the two crossings — with the boiling line above, with the solid curve below — simply report that lowering twice. This is why the effects travel together, scale together, and fail together: a volatile solute breaks the vapour-pressure premise, an electrolyte breaks the particle count, and both shifts go wrong in the same proportion. When a problem hands you one shift, you own the other: the cause is singular, so the signs flip but the arithmetic rhymes. Keep the map in your head — solution curve inside, gaps at the crossings — and the two laws become one law read in two directions.' },
    { kind: 'heading', text: 'The Vapour-Pressure Map' },
    { kind: 'para', text: 'The figure below sets the whole lesson on one canvas: two small maps, one for each phase change. On the boiling side, temperature runs along the horizontal and vapour pressure up the vertical; the pure solvent\u2019s curve climbs steeply and crosses the dashed 1-atmosphere line at its boiling point, while the solution\u2019s curve — riding below the pure curve everywhere — meets the same line only after more territory has been crossed. The horizontal gap between the two crossings, exaggerated for the eye and arrowed below the axis, IS the elevation ΔTb: a distance along the temperature axis, not a pressure difference. On the freezing side the geometry is a three-line story. The solid solvent\u2019s vapour-pressure line climbs steeply; both liquid curves climb gently; the pure liquid meets the solid line at the normal freezing point, and the solution — lower again — meets it earlier, at a colder temperature. That earlier meeting, arrowed as ΔTf, is the depression. Read the two panels as one statement: the solution curve is INSIDE the pure curve at every temperature, and everything colligative is bookkeeping about how far inside. Two depths are drawn on purpose: the orange curve sits well inside the ink one so the eye can find both crossings without a magnifier, but the honest scale of the shifts belongs to the next section — real dilute solutions hug the pure curve far more closely than any teachable drawing can show.' },
    { kind: 'figure', caption: 'the two-graph vapour-pressure map: on the boiling side the solution curve reaches 1 atm only at a higher temperature (gap ΔTb), and on the freezing side the depressed liquid curve meets the solid solvent line earlier (gap ΔTf) — one lowered curve, two shifted crossings.', svg: fphys8B(680, 400, 'Two vapour pressure maps: on the boiling side the solution curve reaches one atmosphere at a higher temperature, and on the freezing side it meets the solid curve at a lower temperature', [
      t8b(340, 24, 'the vapour-pressure map — one cause, two shifted crossings', 15, f8B.ink, 'middle', '700'),
      b8b(28, 44, 312, 270, f8B.white, f8B.sep, 6),
      t8b(184, 68, 'boiling side — the elevation', 13, f8B.amber, 'middle', '700'),
      t8b(150, 100, 'the solution curve rides below', 10.5, f8B.tealInk, 'middle'),
      t8b(150, 112, 'the pure curve everywhere', 10.5, f8B.tealInk, 'middle'),
      l8b(60, 96, 60, 268, f8B.ink, 1.6), l8b(60, 268, 310, 268, f8B.ink, 1.6),
      t8b(52, 92, 'P', 11.5, f8B.ink, 'end'), t8b(316, 296, 'T', 11.5, f8B.ink, 'start'),
      l8b(60, 120, 310, 120, f8B.tealInk, 1.3, '5 4'), t8b(306, 112, '1 atm', 10.5, f8B.tealInk, 'end'),
      l8b(80, 256, 150, 232, f8B.ink, 2.2), l8b(150, 232, 200, 205, f8B.ink, 2.2), l8b(200, 205, 240, 172, f8B.ink, 2.2), l8b(240, 172, 270, 132, f8B.ink, 2.2), l8b(270, 132, 295, 80, f8B.ink, 2.2), l8b(295, 80, 310, 52, f8B.ink, 2.2),
      l8b(95, 260, 165, 238, f8B.orange, 2.2), l8b(165, 238, 220, 214, f8B.orange, 2.2), l8b(220, 214, 262, 182, f8B.orange, 2.2), l8b(262, 182, 294, 145, f8B.orange, 2.2), l8b(294, 145, 318, 96, f8B.orange, 2.2), l8b(318, 96, 330, 62, f8B.orange, 2.2),
      t8b(120, 150, 'pure solvent', 11.5, f8B.ink, 'middle', '700'),
      t8b(130, 238, 'solution', 11.5, f8B.orange, 'middle', '700'),
      l8b(276, 120, 276, 268, f8B.teal, 1.2, '3 3'), l8b(306, 120, 306, 268, f8B.teal, 1.2, '3 3'),
      a8b(278, 282, 304, 282, f8B.amber, 2.4),
      t8b(291, 298, 'ΔTb', 12.5, f8B.amber, 'middle', '700'),
      b8b(340, 44, 312, 270, f8B.white, f8B.sep, 6),
      t8b(496, 68, 'freezing side — the depression', 13, f8B.orange, 'middle', '700'),
      t8b(496, 86, 'the solution freezes earlier — lower T', 10.5, f8B.tealInk, 'middle'),
      l8b(372, 96, 372, 268, f8B.ink, 1.6), l8b(372, 268, 622, 268, f8B.ink, 1.6),
      t8b(364, 92, 'P', 11.5, f8B.ink, 'end'), t8b(616, 284, 'T', 11.5, f8B.ink, 'start'),
      l8b(408, 252, 540, 105, f8B.ink, 2.2),
      l8b(392, 225, 625, 118, f8B.mid, 2.2),
      l8b(392, 250, 625, 145, f8B.orange, 2.2),
      t8b(545, 112, 'solid solvent', 11.5, f8B.ink, 'middle', '700'),
      t8b(585, 148, 'liquid — pure', 11.5, f8B.mid, 'middle', '700'),
      t8b(560, 200, 'liquid — solution', 11.5, f8B.orange, 'middle', '700'),
      c8b(460, 194, 3.5, f8B.mid), c8b(422, 237, 3.5, f8B.orange),
      l8b(460, 194, 460, 268, f8B.mid, 1.2, '3 3'), l8b(422, 237, 422, 268, f8B.orange, 1.2, '3 3'),
      a8b(424, 282, 458, 282, f8B.amber, 2.4),
      t8b(441, 298, 'ΔTf', 12.5, f8B.amber, 'middle', '700'),
      b8b(40, 322, 600, 48, f8B.panel, f8B.teal, 6),
      t8b(340, 342, 'one cause — the solution\u2019s vapour pressure sits below the pure curve at every temperature', 12.5, f8B.ink, 'middle', '700'),
      t8b(340, 360, 'the boil is delayed by ΔTb, the freeze arrives early by ΔTf — both gaps read off this one map', 12, f8B.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Why does the solution\u2019s curve ride inside the pure one? The honest answer is entropy, stated in the previous lesson\u2019s vocabulary. Vapour pressure measures the escaping tendency of solvent molecules, and dissolving something lowers that tendency for two stacking reasons: solute particles physically occupy part of the surface from which escape happens, and — deeper — every solvent molecule in the solution is already partially stabilized by mixing, so less free energy is gained by escaping. Neither reason mentions the solute\u2019s name. A urea molecule and a glucose molecule depress the escaping tendency identically if present in identical numbers, which is precisely what the two panels of the figure encode: relabel the orange curve\u2019s solute and the drawing does not change. The gaps at the crossings, however, are not fixed constants of nature — they widen as the solution concentrates, because a larger mole fraction of solute pushes the curve further down. Dilute it and the curve lifts toward the pure one, the crossings slide back toward the pure marks, and the shifts shrink toward zero. The lesson\u2019s laws quantify exactly that slide: at the limit of infinite dilution both gaps become strictly proportional to the concentration dial, with the proportionality constants owned by the solvent. That ownership is the colligative stamp: the curve\u2019s depth encodes a particle census, and the solvent\u2019s identity re-enters only when a depth is converted into kelvin.' },
    { kind: 'para', text: 'One further reading of the map explains a bookkeeping choice the rest of the seat depends on. The crossings convert a pressure geometry into thermometer readings, and those readings are what a laboratory actually measures: dip a thermometer in the boiling liquid or the freezing slush and note the number. The map shows the measurement is a TEMPERATURE, so the law connecting it to composition must deliver kelvin, and the dial it multiplies must not itself change while the thermometer is being read. Molarity fails that test — a warmed solution expands, its volume grows, its molarity silently falls, and the predicted shift drifts from the measured one. Molality survives: the kilogram of solvent weighed out on the balance is the same kilogram at every temperature on the map. There is a second, quieter advantage. Freezing-point work is done in slushy, shrinking systems where solution volume is poorly defined anyway — ice grids the mixture and volume bookkeeping dissolves into chaos — but the MASS of solvent frozen into the lattice stays known. Grams are the honest currency at both ends of this map, and molality is grams made formal: the dial the two shift laws were built to take. Keep both map panels in mind through the next section: every number the boiling law produces is one of the gaps you can trace with a fingertip, from the crossing on the pressure axis down to the thermometer mark beneath it.' },
    { kind: 'heading', text: 'Boiling Point Elevation: the Kb Ledger' },
    { kind: 'para', text: 'The boiling law is one line: ΔTb = Kb·m, the elevation equals the solvent\u2019s ebullioscopic constant times the molality. Read it as a currency exchange. The dial m carries the amount-of-substance side — moles of dissolved particles per kilogram of solvent — and the constant Kb carries the solvent\u2019s side, quoted in kelvin per molality unit (K kg mol⁻¹), converting that count into a temperature shift. For water the register prints Kb = 0.52 K kg mol⁻¹: one mole of any non-electrolyte spread across one kilogram of water lifts the boiling point by half a kelvin. Dissolve two moles and the lift doubles; dissolve the same mole in half the water and it doubles again — the dial multiplies, the gain converts, and the law never looks at anything else. Two conditions attach to the exchange rate and they matter for honesty. First, the law is a dilute-solution law: at higher concentrations the proportionality bends, because particle pairs begin to see each other and the entropy argument loses its clean linear form. Second, the particles counted must stay whole: a solute that dissociates doubles or triples the count and the law under-predicts — a caveat parked for the seat on the abnormal register, and the reason every number in THIS lesson dissolves as intact molecules. Within those conditions the law is exact enough to run a molar-mass laboratory on, which is precisely where it is headed.' },
    { kind: 'para', text: 'Walk the canonical register once, slowly, because every later walk is this one with different numbers. The charge: 18 g of glucose (molar mass 180 g/mol) dissolved in 1 kg of water. Step one, grams to moles: 18 ÷ 180 = 0.10 mol. Step two, moles to molality: 0.10 mol in 1 kg of water gives m = 0.1 — the cleanest dial in the chapter. Step three, dial to kelvin: ΔTb = Kb·m = 0.52 × 0.1 = 0.052 K. Step four, bank the thermometer reading: the solution boils at 373.15 + 0.052 = 373.202 K. The figure below walks these four moves as a ladder, and the ladder\u2019s shape is the lesson\u2019s shape: grams on the top rung, kelvin on the bottom, moles and molality as the two landings between. Notice what the walk did NOT need — the identity of the solute beyond its molar mass, the boiling apparatus, the day\u2019s pressure beyond the assumed 1 atm. The register is arithmetic all the way down, which is why examiners love it and why the exercises drill it: 18 g, 0.1 m, 0.052 K, 373.202 K — four numbers, one ladder, no improvisation. Practise the walk aloud once: grams, moles, molality, kelvin — four rungs spoken in four seconds, each rung carrying one division or one multiplication, none of them requiring the solute\u2019s chemistry.' },
    { kind: 'figure', caption: 'the ΔTb walk ladder for the glucose register: 18 g ÷ 180 g/mol = 0.10 mol, in 1 kg of water m = 0.1, ΔTb = 0.52 × 0.1 = 0.052 K, and the solution boils at 373.15 + 0.052 = 373.202 K — four rungs, grams to kelvin.', svg: fphys8B(640, 340, 'The boiling point elevation walk for 18 grams of glucose in one kilogram of water: 0.10 mol, molality 0.1, elevation 0.052 kelvin, new boiling point 373.202 kelvin', [
      t8b(320, 24, 'the ΔTb walk — glucose in one kilogram of water', 15, f8B.ink, 'middle', '700'),
      b8b(40, 48, 560, 60, f8B.white, f8B.sep),
      t8b(320, 72, 'step 1 — grams to moles: 18 g glucose ÷ 180 g/mol = 0.10 mol', 13, f8B.ink, 'middle', '700'),
      t8b(320, 92, 'the weighed mass divided by the molar mass — glucose counts as 180 in this register', 11.5, f8B.tealInk, 'middle'),
      a8b(320, 108, 320, 120, f8B.amber, 2.2),
      b8b(40, 120, 560, 60, f8B.white, f8B.sep),
      t8b(320, 144, 'step 2 — moles to molality: 0.10 mol dissolved in 1 kg of water → m = 0.1', 13, f8B.ink, 'middle', '700'),
      t8b(320, 164, 'molality counts moles per KILOGRAM OF SOLVENT — water only, not the whole solution', 11.5, f8B.tealInk, 'middle'),
      a8b(320, 180, 320, 192, f8B.amber, 2.2),
      b8b(40, 192, 560, 60, f8B.white, f8B.sep),
      t8b(320, 216, 'step 3 — molality to elevation: ΔTb = Kb × m = 0.52 × 0.1 = 0.052 K', 13, f8B.ink, 'middle', '700'),
      t8b(320, 236, 'the ebullioscopic constant of water converts the dial into kelvin — units K kg mol⁻¹', 11.5, f8B.tealInk, 'middle'),
      a8b(320, 252, 320, 264, f8B.amber, 2.2),
      b8b(40, 264, 560, 56, f8B.panel, f8B.teal, 6),
      t8b(320, 288, 'new boiling point = 373.15 + 0.052 = 373.202 K', 14, f8B.ink, 'middle', '700'),
      t8b(320, 308, 'the solution boils 0.052 K above pure water — tiny, but real and reproducible', 12, f8B.tealInk, 'middle'),
      t8b(320, 334, 'double the solute, double the shift: molality is the dial, Kb is the gain', 12, f8B.ink, 'middle'),
    ]) },
    { kind: 'para', text: 'Read the ladder\u2019s bottom rung with the honesty it deserves: 0.052 K is a small number, and small numbers demand respect in two directions. In the direction of humility — a fifth of a degree sits at the edge of what a campus thermometer resolves, which is why careful elevation measurements use solvents with fatter constants or more concentrated charges; the register survives on reproducibility, not on drama. In the direction of confidence — the smallness is not an artefact but a feature of water, whose tame Kb = 0.52 makes boiling shifts gentle and therefore safe to model as linear. The linearity is the ladder\u2019s quiet claim: dissolve 36 g of glucose in the same kilogram and the dial reads 0.2, the elevation doubles to 0.104 K, and the boil lands on 373.254 K — no recalculation of Kb, no new derivation, just the same gain applied to a doubled dial. That proportionality, rung by rung, is what the figure\u2019s arrows encode. And the ladder is reusable in REVERSE: measure the boil, subtract 373.15, divide by 0.52, and the molality of an unknown solution falls out — the first step toward the molar-mass engines of the middle sections, where this seat stops predicting shifts and starts counting molecules. The forward rung and the reverse rung are two readings of one instrument: the seat\u2019s first half walks grams into kelvin, its second half walks kelvin back out into grams per mole — and both readings live on the same four-rung ladder drawn above.' },
    { kind: 'heading', text: 'Where the Constants Come From' },
    { kind: 'para', text: 'The two constants look like free gifts from a data table, and trusting them as free gifts is the fastest way to lose respect for the method. They are not free: each one folds three properties of the SOLVENT — its phase-change temperature, its molar mass, and one latent heat — into a single kelvin-per-molality number, and the folding can be written in one line and checked with one division. The ebullioscopic constant carries R (the gas constant, 8.314 J K⁻¹ mol⁻¹), the square of the boiling temperature, the molar mass of the solvent in grams, and the enthalpy of vaporisation; the cryoscopic twin repeats the architecture with the melting temperature and the enthalpy of fusion in place of the vaporisation pair. Everything on the right-hand side is solvent bookkeeping — nothing mentions the solute, which is exactly what colligative means. The derivation below assembles both expressions and runs the water numbers end to end, and the run is worth watching even if you never re-derive it under examination pressure: it shows WHY water\u2019s two constants differ (different squares, wildly different latent heats), why they have their strange-looking units, and why the table values are rounded versions of computable quantities rather than independent measurements to be memorised. One consequence deserves flagging before the algebra: because the constants are solvent-owned, swapping solvents swaps the thermometer\u2019s sensitivity while leaving the particle census untouched — the idea the constants table and its bar map will develop.' },
    { kind: 'derivation', title: 'From thermodynamics to the register: water\u2019s Kb and Kf', statement: 'Each constant folds the solvent\u2019s phase-change temperature squared, its molar mass and one latent heat into a kelvin-per-molality conversion. Divide out the water registers and the printed table values 0.52 and 1.86 appear as honest roundings of computable quantities.', steps: [
      { label: 'Assemble the ebullioscopic expression', explanation: 'For a dilute, non-volatile, non-electrolyte solute, the vapour-pressure lowering turns into an elevation proportional to molality; the proportionality constant carries the gas constant, the boiling temperature squared, the solvent\u2019s molar mass and its enthalpy of vaporisation.', formula: 'K_b = \\frac{R\\,T_b^{2}\\,M}{1000\\,\\Delta H_{\\text{vap}}}' },
      { label: 'Run the water numbers', explanation: 'R = 8.314 J K⁻¹ mol⁻¹, Tb = 373.15 K, M = 18.015 g/mol and ΔHvap = 40656 J/mol — four solvent registers, one division.', formula: 'K_b = \\frac{8.314 \\times 373.15^{2} \\times 18.015}{1000 \\times 40656} = 0.513\\ \\text{K kg mol}^{-1}' },
      { label: 'Register the printed constant', explanation: 'Tables quote 0.52 — a two-decimal rounding of 0.513. The gap is under one percent and never bites at the precision the method itself supports.', formula: 'K_b(\\text{water}) = 0.52\\ \\text{K kg mol}^{-1}' },
      { label: 'Assemble the cryoscopic twin', explanation: 'The freezing argument repeats with the enthalpy of fusion and the melting temperature in the saddle — same architecture, colder square, a much smaller latent heat because melting breaks only part of the solvent\u2019s order.', formula: 'K_f = \\frac{R\\,T_f^{2}\\,M}{1000\\,\\Delta H_{\\text{fus}}}' },
      { label: 'Run and register the twin', explanation: 'R = 8.314, Tf = 273.15 K, M = 18.015 and ΔHfus = 6010 J/mol give 1.859; the table rounds to 1.86. Dividing the pair delivers the ratio law: Kf/Kb = 1.86/0.52 = 3.577 — the freezing probe reads shifts three and a half times more finely than the boiling probe.', formula: 'K_f = \\frac{8.314 \\times 273.15^{2} \\times 18.015}{1000 \\times 6010} = 1.859 \\approx 1.86\\ \\text{K kg mol}^{-1}' },
    ], result: 'Kb(water) = 0.513 → registered 0.52 · Kf(water) = 1.859 → registered 1.86 · Kf/Kb = 1.86/0.52 = 3.577 — one architecture, two latent heats, and the freeze is the finer instrument.' },
    { kind: 'para', text: 'Read the two computed values side by side and the table\u2019s shape explains itself. The boiling square is bigger — 373.15² against 273.15² — which alone would make Kb larger; but the latent heats run the other way by a factor of nearly seven (40656 against 6010 J/mol), because vaporisation must tear a molecule completely free of its neighbours while fusion only loosens the lattice enough to let it slide. The latent-heat dominance wins, so Kb lands smaller: 0.513 against 1.859 before rounding. The register then quotes two decimals — 0.52 and 1.86 — and the rounding is worth a moment of honesty, because this lesson will meet the print\u2019s roundings again and teach you to flag them rather than worship them: computed 0.513, printed 0.52; computed 1.859, printed 1.86. Carry both numbers in your head — the walk\u2019s value and the table\u2019s value — and quote the walk when a problem demands the derivation\u2019s precision, the register when it simply says \u201ctake Kb = 0.52\u201d. The ratio of the rounded pair, 1.86/0.52 = 3.577, becomes the seat\u2019s favourite cross-check: any molar-mass result found by the freezing route should, on the same data, be reachable through the boiling route only by paying 3.577 times more concentration for the same thermometer movement. Keep the unrounded pair in reserve for the derivation\u2019s own audit: a result that contradicts 0.513 or 1.859 indicts the arithmetic, not the table.' },
    { kind: 'table', caption: 'the constants register: ebullioscopic and cryoscopic constants for six solvents — water the tame benchmark, camphor the sensitivity register; quote them in K kg mol⁻¹', head: ['solvent', 'Kb (K kg mol⁻¹)', 'Kf (K kg mol⁻¹)', 'the read'], rows: [
      ['water', '0.52', '1.86', 'the benchmark pair — ratio Kf/Kb = 1.86/0.52 = 3.577'],
      ['benzene', '2.53', '5.12', 'freezes at 5.5 °C — mild winter days stop it; both constants five times water\u2019s'],
      ['acetic acid', '3.07', '3.9', 'glacial acetic: a rare solvent whose two constants sit close together'],
      ['chloroform', '3.63', '4.68', 'a modest Kf edge — both shifts easy to resolve on a campus thermometer'],
      ['carbon tetrachloride', '5.03', '29.8', 'Kf outruns Kb nearly sixfold — a depression-first solvent'],
      ['camphor', '—', '≈ 39.7', 'the sensitivity register: a 0.1 m dial moves the melt by nearly 4 K'],
    ] },
    { kind: 'para', text: 'The figure below draws the register as bars, and the drawing does what tables cannot: it shows the hierarchy at a glance. Water\u2019s pair sits tiny at the top — the tame benchmark that makes kitchen chemistry forgiving. Benzene\u2019s pair is five times taller, which is one reason benzene became the classic solvent for molar-mass work in the era before its vapours were understood to be a hazard: the same molality that moves water by half a kelvin moves benzene by two and a half at the boil, and by five at the freeze. Acetic acid is the curiosity — its two constants nearly equal, 3.07 and 3.9 — while chloroform and carbon tetrachloride show a growing Kf edge, CCl4\u2019s freezing gain of 29.8 towering over its own boiling gain. And then camphor: Kf ≈ 39.7, a bar that breaks the drawing\u2019s scale and the reason Rast\u2019s old camphor method could time a molar mass by watching a melt with the naked eye. The bottom rail of the figure banks the ratio law for water — 3.577 — which the next sections use as a referee: when the same solute is priced by both routes, the freezing route should return the molar mass with three and a half times less concentration paid per kelvin of evidence. The bars also explain the seat\u2019s solvent choices in advance: benzene for the boiling register ahead, benzene\u2019s Kf for the depression register, and water wherever the teaching needs numbers small enough to follow.' },
    { kind: 'figure', caption: 'the constants bar map: amber Kb and teal Kf bars for water, benzene, acetic acid, chloroform, carbon tetrachloride and camphor on one scale — camphor\u2019s Kf ≈ 39.7 breaks the frame, and water\u2019s tame pair anchors the ratio law 1.86/0.52 = 3.577.', svg: fphys8B(680, 400, 'Bar map of ebullioscopic and cryoscopic constants for six solvents: water 0.52 and 1.86, benzene 2.53 and 5.12, acetic acid 3.07 and 3.9, chloroform 3.63 and 4.68, carbon tetrachloride 5.03 and 29.8, camphor about 39.7', [
      t8b(340, 24, 'the constants register — Kb and Kf across six solvents', 15, f8B.ink, 'middle', '700'),
      b8b(24, 40, 632, 300, f8B.white, f8B.sep, 6),
      b8b(452, 54, 12, 12, f8B.amber, 'none', 2), t8b(470, 64, 'Kb — boils', 11.5, f8B.ink, 'start'),
      b8b(560, 54, 12, 12, f8B.teal, 'none', 2), t8b(578, 64, 'Kf — freezes', 11.5, f8B.ink, 'start'),
      t8b(46, 98, 'water', 12.5, f8B.ink, 'start', '700'),
      b8b(190, 84, 6, 13, f8B.amber, 'none', 2), t8b(202, 95, '0.52', 11.5, f8B.ink, 'start', '700'),
      b8b(190, 101, 19, 13, f8B.teal, 'none', 2), t8b(215, 112, '1.86', 11.5, f8B.ink, 'start', '700'),
      t8b(46, 142, 'benzene', 12.5, f8B.ink, 'start', '700'),
      b8b(190, 128, 26, 13, f8B.amber, 'none', 2), t8b(222, 139, '2.53', 11.5, f8B.ink, 'start', '700'),
      b8b(190, 145, 52, 13, f8B.teal, 'none', 2), t8b(248, 156, '5.12', 11.5, f8B.ink, 'start', '700'),
      t8b(46, 186, 'acetic acid', 12.5, f8B.ink, 'start', '700'),
      b8b(190, 172, 31, 13, f8B.amber, 'none', 2), t8b(227, 183, '3.07', 11.5, f8B.ink, 'start', '700'),
      b8b(190, 189, 39, 13, f8B.teal, 'none', 2), t8b(235, 200, '3.9', 11.5, f8B.ink, 'start', '700'),
      t8b(46, 230, 'chloroform', 12.5, f8B.ink, 'start', '700'),
      b8b(190, 216, 37, 13, f8B.amber, 'none', 2), t8b(233, 227, '3.63', 11.5, f8B.ink, 'start', '700'),
      b8b(190, 233, 47, 13, f8B.teal, 'none', 2), t8b(243, 244, '4.68', 11.5, f8B.ink, 'start', '700'),
      t8b(46, 274, 'carbon tetrachloride', 12.5, f8B.ink, 'start', '700'),
      b8b(190, 260, 51, 13, f8B.amber, 'none', 2), t8b(247, 271, '5.03', 11.5, f8B.ink, 'start', '700'),
      b8b(190, 277, 300, 13, f8B.teal, 'none', 2), t8b(496, 288, '29.8', 11.5, f8B.ink, 'start', '700'),
      t8b(46, 318, 'camphor', 12.5, f8B.ink, 'start', '700'),
      t8b(196, 315, '—', 11.5, f8B.ink, 'start'),
      b8b(190, 321, 400, 13, f8B.teal, 'none', 2), t8b(596, 332, '≈ 39.7', 11.5, f8B.ink, 'start', '700'),
      b8b(40, 344, 600, 40, f8B.panel, f8B.teal, 6),
      t8b(340, 360, 'water: Kf/Kb = 1.86/0.52 = 3.577 — the freeze reads shifts 3.577 times finer than the boil', 12, f8B.ink, 'middle', '700'),
      t8b(340, 377, 'camphor\u2019s Kf ≈ 39.7 is the sensitivity register — molar-mass work loves a big Kf', 11.5, f8B.tealInk, 'middle'),
    ]) },
    { kind: 'callout', tone: 'historical', title: 'From Blagden\u2019s census to Raoult\u2019s law', text: 'The depression register is older than its theory. In 1788 Charles Blagden published the observation that freezing-point depressions grow in simple proportion to the amount of dissolved salt — the first hint that the shift could be a counting device rather than a chemical peculiarity. The proportionality sat unexplained for nearly a century until François-Marie Raoult, in the 1880s, measured the freezing and boiling behaviour of dozens of organic solutes across many solvents and announced the laws this lesson runs: the shift is proportional to molality, with a constant that belongs to the solvent alone. It was Jacobus van\u2019t Hoff\u2019s osmotic work of 1887 that explained WHY the constants cluster — tying the shifts to the same gas-constant bookkeeping the derivation above uses — and the word \u201ccolligative\u201d (from the Latin for \u201ctied together\u201d) was coined to name the family. The salt truck in this lesson\u2019s photograph is running Blagden\u2019s proportionality with municipal budgets: the counting device, scaled to a road grid.' },
    { kind: 'heading', text: 'Molar Masses from the Shift' },
    { kind: 'para', text: 'Invert the elevation law and it becomes a counting engine. ΔTb = Kb·w2·1000/(M2·w1) — with w2 the solute\u2019s grams, w1 the solvent\u2019s grams and M2 the molar mass sought — rearranges to M2 = Kb·w2·1000/(ΔTb·w1): dissolve a WEIGHED mass of unknown in a WEIGHED mass of solvent, read the boil, subtract the pure boiling point, and the unknown\u2019s molar mass falls out of one division. The classic run is the benzene register. Pure benzene boils at 353.23 K; a solution of 1.80 g of a non-electrolyte in 90 g of benzene boils at 354.11 K, so the shift is ΔTb = 354.11 − 353.23 = 0.88 K. Benzene\u2019s ebullioscopic constant stands at 2.53 — five times water\u2019s gain, which is why the same charge shouts five times louder in benzene. Feed the machine: M2 = 2.53 × 1.80 × 1000/(0.88 × 90) = 4554/79.2 = 57.5 g/mol. And now the honesty lesson: the NCERT print records this result as 58. Both numbers describe the same walk — 57.5 is what the division delivers, 58 is the print\u2019s two-significant-figure rounding. The worked example below runs the walk step by step; the skill being drilled is not the division but the discipline of saying \u201c57.5 computed, quoted as 58\u201d — rounding honesty as a graded habit. Note what the engine did not need: the solute\u2019s name, its structure, or any chemical property beyond the mass weighed out — the shift alone carried the whole identity question.' },
    { kind: 'example', title: 'The benzene register — a molar mass from a 0.88 K shift', steps: [
      'Set the scene: pure benzene boils at 353.23 K, and a solution of 1.80 g of a non-electrolyte in 90 g of benzene boils at 354.11 K. Split the reading from the shift first — ΔTb = 354.11 − 353.23 = 0.88 K — because the law consumes the SHIFT, never the boiling point itself.',
      'Quote the solvent constant from the register: Kb(benzene) = 2.53 K kg mol⁻¹ — nearly five times water\u2019s 0.52, which is why benzene makes a sensitive ebullioscopic solvent for the same molality.',
      'Rearrange the elevation law around the unknown: ΔTb = Kb·w2·1000/(M2·w1) inverts to M2 = Kb·w2·1000/(ΔTb·w1), with w2 = 1.80 g, w1 = 90 g and ΔTb = 0.88 K.',
      'Substitute and divide in two moves: numerator 2.53 × 1.80 × 1000 = 4554; denominator 0.88 × 90 = 79.2; M2 = 4554/79.2 = 57.5 g/mol.',
      'Face the print honestly: the NCERT text rounds 57.5 to 58. Quote 57.5 as the computed value and flag 58 as the rounded register — both describe the same walk, and quoting one while citing the other without comment is the rounding dishonesty this seat exists to prevent.',
    ], answer: 'M2 = 2.53 × 1.80 × 1000/(0.88 × 90) = 4554/79.2 = 57.5 g/mol — printed as 58 in the register after rounding' },
    { kind: 'para', text: 'Why benzene, and what does the walk\u2019s sensitivity actually buy? The constants table answers directly: with Kb = 2.53 and Kf = 5.12, every 0.1 m of dial moves benzene\u2019s thermometers by 0.25 and 0.51 K — readable shifts where water\u2019s 0.052 K elevation would drown in thermometer noise. Sensitivity, though, has a price tag the classical method\u2019s users understood: benzene freezes at 5.5 °C, so a slight draught ends the freezing experiment before it starts, and its vapour pressure at room temperature makes boiling work a fumehood affair. The walk also exposes the method\u2019s uncertainty budget. The measured inputs — 1.80 g, 90 g, and above all ΔTb = 0.88 K — each carry a reading error, and ΔTb is the fragile one: a 0.02 K slip in the boil splits into a 2.3% swing in M2. That is why careful workers ran the measurement at several molalities and extrapolated to zero — the dilute law is exact only at the limit, and the extrapolation both honest and elegant. None of this rescinds the engine; it prices it. The engine\u2019s promise stands: one thermometer, two balances, and the molar mass of an unknown molecule without knowing anything else about it. That is the engine\u2019s whole dignity: it converts a thermometer reading and two balance readings into the mass of one mole of an unknown — the same promise the depression route will redeem with finer constants in the final section.' },
    { kind: 'callout', tone: 'warn', title: 'Four slips in the shift arithmetic', text: 'Slip one: consuming the boiling point instead of the shift — the law takes ΔTb = 354.11 − 353.23 = 0.88 K, never the raw 354.11; feeding the reading in whole returns a molar mass wrong by orders of magnitude. Slip two: grams versus kilograms — molality\u2019s denominator is the solvent mass in KILOGRAMS, so 90 g enters as 0.090 kg if you write the law in molality-first form, and forgetting the 1000 in the inverted engine is the same slip wearing a hat. Slip three: dividing by the SOLUTION — the dial counts solvent only; the 90 g is benzene alone, and adding the solute\u2019s 1.80 g into the denominator quietly shrinks every answer. Slip four: trusting the print without the walk — 58 is the rounding of 57.5, 270.95 the register\u2019s reading of a 2.2 K rounding (see the antifreeze walk ahead); quote the computed value, flag the rounded one, and never let the print\u2019s two figures masquerade as the arithmetic\u2019s output. Each slip survives a tidy-looking solution sheet, which is why the audit — shift first, kilograms second, solvent only, walk over print — is drilled in the exercises.' },
    { kind: 'para', text: 'Run the same engine once on our own numbers, in a world invented for this seat so the registers of the textbook cannot be recited from memory. Our solvent X boils at 360.15 K. Dissolve 2.40 g of a non-electrolyte in 120 g of X and the solution boils at 360.45 K — so the shift is ΔTb = 360.45 − 360.15 = 0.30 K, a comfortable, readable gap precisely because we gave X a generous constant: Kb(X) = 3.20 K kg mol⁻¹, between benzene\u2019s 2.53 and CCl4\u2019s 5.03 on the bar map. Now the engine, pinned in three moves: numerator 3.20 × 2.40 × 1000 = 7680; denominator 0.30 × 120 = 36; M2 = 7680/36 = 213.3 g/mol. The three-pin audit asks three questions and accepts three yeses: was the SHIFT (0.30, not 360.45) consumed — yes; did the solvent mass enter in the same units the 1000 assumes — yes, grams against the 1000; did the constant belong to the SOLVENT — yes, 3.20 is X\u2019s, not water\u2019s. The answer 213.3 g/mol is our world\u2019s register, and the exercises rebuild it with a solution figure so the ladder is drawn, not just described. The invented world earns its keep by making every pin auditable: the shift 0.30 K, the constant 3.20, the charge 2.40 in 120 — none of them arrives from memory, all of them must come from the problem sheet, which is exactly the discipline an examination rehearses.' },
    { kind: 'heading', text: 'The Depression Register: Antifreeze and Salt' },
    { kind: 'para', text: 'Now mirror everything. The freezing law reads ΔTf = Kf·m, subtracted this time: the depression equals the cryoscopic constant times the molality, pulled DOWN from the pure freezing point. Water\u2019s Kf = 1.86 is 3.577 times its Kb, so the same dial that lifted the boil by 0.052 K drops the freeze by three and a half times as much — the freeze is simply the more articulate end of the thermometer. The street-scale walk is the antifreeze jug: 45 g of ethylene glycol (M = 62) in 600 g of water. Step one, grams to moles: 45 ÷ 62 = 0.726 mol. Step two, moles to molality: 0.726 ÷ 0.600 kg = 1.21 m. Step three, dial to kelvin: ΔTf = 1.86 × 1.21 = 2.25 K. Step four, bank the reading: the freezing point is 273.15 − 2.25 = 270.90 K. The figure below walks the ladder and pins the honesty in an amber note: the register rounds ΔTf to 2.2 K and prints 270.95 K — a clean two-figure rounding of the same walk, and a live rehearsal of the quote-the-walk-flag-the-print habit this seat keeps demanding. Three kelvin and a half of depression is not dramatic; stacked through a radiator block on a −10 °C morning, it is the difference between liquid and a cracked engine block.' },
    { kind: 'figure', caption: 'the antifreeze walk: 45 g ÷ 62 g/mol = 0.726 mol, ÷ 0.600 kg = 1.21 m, ΔTf = 1.86 × 1.21 = 2.25 K, freezing point 273.15 − 2.25 = 270.90 K — with the register-rounding note (2.2 K → 270.95 K) carried in amber.', svg: fphys8B(640, 360, 'The freezing point depression walk for 45 grams of ethylene glycol in 600 grams of water: 0.726 mol, molality 1.21, depression 2.25 kelvin, freezing point 270.90 kelvin, with a register rounding note', [
      t8b(320, 24, 'the antifreeze walk — 45 g of ethylene glycol in 600 g of water', 14.5, f8B.ink, 'middle', '700'),
      b8b(40, 44, 560, 58, f8B.white, f8B.sep),
      t8b(320, 68, 'step 1 — grams to moles: 45 g ÷ 62 g/mol = 0.726 mol', 13, f8B.ink, 'middle', '700'),
      t8b(320, 88, 'ethylene glycol, M = 62 — the radiator\u2019s standard solute', 11.5, f8B.tealInk, 'middle'),
      a8b(320, 102, 320, 114, f8B.amber, 2.2),
      b8b(40, 114, 560, 58, f8B.white, f8B.sep),
      t8b(320, 138, 'step 2 — moles to molality: 0.726 mol ÷ 0.600 kg = 1.21 m', 13, f8B.ink, 'middle', '700'),
      t8b(320, 158, 'divide by the WATER mass in kilograms — 600 g becomes 0.600 kg', 11.5, f8B.tealInk, 'middle'),
      a8b(320, 172, 320, 184, f8B.amber, 2.2),
      b8b(40, 184, 560, 58, f8B.white, f8B.sep),
      t8b(320, 208, 'step 3 — molality to depression: ΔTf = 1.86 × 1.21 = 2.25 K', 13, f8B.ink, 'middle', '700'),
      t8b(320, 228, 'the cryoscopic constant of water — 3.577 times the ebullioscopic gain', 11.5, f8B.tealInk, 'middle'),
      a8b(320, 242, 320, 254, f8B.amber, 2.2),
      b8b(40, 254, 560, 56, f8B.panel, f8B.teal, 6),
      t8b(320, 278, 'freezing point = 273.15 − 2.25 = 270.90 K', 14, f8B.ink, 'middle', '700'),
      t8b(320, 298, 'the engine stays liquid through mornings that would freeze pure water solid', 12, f8B.tealInk, 'middle'),
      b8b(40, 320, 560, 32, f8B.panel2, f8B.amber, 6),
      t8b(320, 340, 'register honesty: the print rounds ΔTf to 2.2 → 270.95 K; the walk says 2.25 → 270.90 K', 11.5, f8B.ink, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'Two more runs price the depression engine, one from the canon and one from our world. The canon: NCERT\u2019s worked depression — 1.00 g of a non-electrolyte in 50 g of benzene depresses the freeze by 0.40 K, and with Kf(benzene) = 5.12 the engine returns M2 = 5.12 × 1.00 × 1000/(0.40 × 50) = 5120/20 = 256 g/mol — a walk the exercises rebuild step by step. Our world: 0.480 g of an unknown dissolved in 64.0 g of solvent Y drops the freeze by 0.600 K; Y\u2019s register constant is Kf = 4.60, and the engine gives M2 = 4.60 × 0.480 × 1000/(0.600 × 64.0) = 2208/38.4 = 57.5 g/mol. Pause on the coincidence: our solvent-Y walk returns the SAME 57.5 g/mol as the benzene boiling walk earlier in the seat. Different solvent, different end of the thermometer, different constants — same molar mass. That is not a trick of authorship but the colligative promise working: any solvent\u2019s counting device, run honestly on the same solute, counts the same particles. The ratio law sits behind the coincidence as referee: Y\u2019s 4.60 is not water\u2019s 1.86, so the 0.600 K evidence was purchased with less concentration than water would have demanded — the bar map, read as a shopping guide. Carry the pairing as a habit: whenever two routes return one number, the result is twice-confirmed; whenever they disagree, the arithmetic — not the chemistry — is the first suspect.' },
    { kind: 'callout', tone: 'exam', title: 'How examiners ask the shifts', text: 'Three costumes dominate. Costume one: the straight walk — given grams, solvent mass and a constant, predict the new boiling or freezing point; the marks live in the molality line (grams ÷ kilograms of SOLVENT) and in ADDING at the boil but SUBTRACTING at the freeze, where sign slips cost the answer. Costume two: the inversion — given the shift, find the molar mass; the marks live in consuming ΔT (0.88, 0.30, 0.40, 0.600) rather than the raw thermometer reading, and in the 1000 that converts the solvent\u2019s grams; quote the computed value (57.5, 213.3, 256) and flag the print\u2019s rounding (58) where the question sources from the register. Costume three: the ratio law — which end is finer and why; the expected answer names Kf/Kb = 1.86/0.52 = 3.577 and reaches for the derivation\u2019s architecture (T squared over latent heat), not for memory of the decimal alone. Whatever the costume, draw the walk as a ladder — grams, moles, molality, kelvin — and the marks follow the rungs.' },
    { kind: 'para', text: 'Return, finally, to the truck on the frozen road, and let the photograph close the loop it opened. The spreader\u2019s salt dissolves into the ice\u2019s wet film and counts itself into a brine whose freezing point sits below the dawn\u2019s temperature; the passage melts and stays melted — depression, deployed by the tonne. The same register explains why the jug in a petrol station says COOLANT rather than SALT: glycol\u2019s 62 g/mol lets 1.21 m of dial carry a 2.25 K depression in a clean, non-corrosive, non-volatile solution, while road salt brings its own complications — and a preview. Sodium chloride splits into two ions and calcium chloride into THREE per formula unit, so a given molality of CaCl2 counts nearly triple the particles and depresses nearly triple — particle COUNTING, the colligative promise, pushed past the limit where molecules stay whole. That breach is exactly where the next lesson (the abnormal register) begins, building the van\u2019t Hoff correction that repairs the arithmetic; and the seat after it turns the same counting logic into osmotic pressure, the fourth and most sensitive colligative instrument. And if the dawn truck passes again tomorrow, you now own its ledger: the salt counts itself into the melt water, the melt water\u2019s freezing point drops below the morning\u2019s temperature, and the passage stays open — a counted mole, a moved kelvin, a road kept liquid by the arithmetic of this seat. Freeze, boil, count: this seat\u2019s two thermometers were always one idea — weigh, divide, multiply — repeated at both ends of the phase map.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: '18 g of glucose (M = 180) is dissolved in 1 kg of water (Kb = 0.52). What molality and elevation result, and where does the solution boil?',
        options: ['m = 1.0 and ΔTb = 0.52 K — the solution boils at 373.67 K', 'm = 0.1 and ΔTb = 0.052 K — the solution boils at 373.202 K', 'm = 0.1 and ΔTb = 0.52 K — the dial and the constant swapped roles', 'm = 0.18 and ΔTb = 0.094 K — the molar mass was misquoted as 100'],
        answer: 1,
        explain: '18 ÷ 180 = 0.10 mol in 1 kg of water gives m = 0.1, and ΔTb = 0.52 × 0.1 = 0.052 K, so the boil is 373.15 + 0.052 = 373.202 K (option B). Option A misread the molality as 1.0, option C multiplied the dial by the wrong factor (0.52 K would need a 1 m dial), and option D divided the grams by a molar mass of 100 that belongs to no register here.' },
      { q: 'Which expression assembles water\u2019s ebullioscopic constant, and what does the division deliver?',
        options: ['Kb = R·Tb·M/ΔHvap — one power of temperature suffices, giving 0.0014', 'Kb = ΔHvap/(R·Tb²) — the latent heat on top, giving 1960', 'Kb = R·Tb²·M/(1000·ΔHvap) — 8.314 × 373.15² × 18.015/(1000 × 40656) = 0.513, registered 0.52', 'Kb = R·Tf²·M/(1000·ΔHfus) — the cryoscopic architecture, giving 1.859'],
        answer: 2,
        explain: 'The ebullioscopic constant carries the boiling temperature squared and the enthalpy of vaporisation: Kb = R Tb² M/(1000 ΔHvap) = 8.314 × 373.15² × 18.015/(1000 × 40656) = 0.513, which the table registers as 0.52 (option C). Option D is the Kf architecture with the fusion pair — it computes 1.859, water\u2019s cryoscopic constant — while options A and B lose the square or invert the fraction outright.' },
      { q: '1.80 g of a non-electrolyte in 90 g of benzene raises the boil from 353.23 K to 354.11 K (Kb = 2.53). What molar mass does the walk return, and what does the print say?',
        options: ['58 g/mol exactly — the print\u2019s figure is what the division delivers', '2.88 g/mol — the solvent\u2019s grams were dropped from the denominator', '129 g/mol — the solvent mass entered in kilograms against the 1000', '57.5 g/mol — quoted by the print as 58 after rounding'],
        answer: 3,
        explain: 'ΔTb = 354.11 − 353.23 = 0.88 K and M2 = 2.53 × 1.80 × 1000/(0.88 × 90) = 4554/79.2 = 57.5 g/mol; the NCERT print\u2019s 58 is a two-figure rounding of the same walk (option D). Option A mistakes the rounding for the computation, option B loses the 90 g of solvent, and option C double-converts the solvent mass against the 1000.' },
      { q: '45 g of ethylene glycol (M = 62) in 600 g of water — what freezing point does the walk predict?',
        options: ['273.15 K — glycol is non-volatile, so the freezing point cannot move', '266.85 K — the dial was doubled by counting the whole solution\u2019s mass', '270.90 K — n 0.726, m 1.21, ΔTf = 1.86 × 1.21 = 2.25 K, and 273.15 − 2.25', '270.95 K — the register\u2019s print, which is the arithmetic\u2019s own output'],
        answer: 2,
        explain: '45 ÷ 62 = 0.726 mol; 0.726 ÷ 0.600 kg = 1.21 m; ΔTf = 1.86 × 1.21 = 2.25 K; the freezing point is 273.15 − 2.25 = 270.90 K (option C). Option D quotes the register\u2019s 270.95 — the PRINT obtained by rounding ΔTf to 2.2 K — so the honest answer names the walk\u2019s 270.90 and flags the rounding; option A forgets the solute entirely and option B inflates the dial with the solute\u2019s own mass.' },
      { q: 'The ratio law for water — Kf/Kb — evaluates to what, and what does it certify?',
        options: ['1.86/0.52 = 3.577 — the freezing probe reads shifts three and a half times more finely', '0.52/1.86 ≈ 0.28 — boiling is the finer instrument', '1.0 — both constants carry the same R, so they must cancel', '39.7 — camphor\u2019s register transfers to every solvent\u2019s ratio'],
        answer: 0,
        explain: 'Kf/Kb = 1.86/0.52 = 3.577: for the same molality the freeze moves 3.577 times further than the boil, which is why molar-mass work prefers the cryoscopic route (option A). Option B inverts the ratio, option C forgets that the two latent heats and temperature squares differ — 6010 against 40656 J/mol dominates — and option D quotes camphor\u2019s absolute Kf ≈ 39.7, a single register value, not a ratio.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Dissolve 18 g of glucose (M = 180) in 1 kg of water (Kb = 0.52). Compute the molality, the boiling-point elevation and the solution\u2019s new boiling point.',
          solution: ['Split the charge: 18 g of glucose ÷ 180 g/mol = 0.10 mol — the molar mass converts the weighed grams into moles.', 'Form the dial: 0.10 mol dissolved in 1 kg of water gives m = 0.1 — moles per kilogram of SOLVENT, and the kilogram here is exactly one.', 'Convert the dial into kelvin: ΔTb = Kb × m = 0.52 × 0.1 = 0.052 K — water\u2019s ebullioscopic gain applied to a 0.1 m dial.', 'Bank the thermometer: the solution boils at 373.15 + 0.052 = 373.202 K — elevation ADDS at the boiling end.', 'Check the register: 18 g, 0.1 m, 0.052 K, 373.202 K — the canonical ladder, reproduced rung for rung.'],
          answer: 'm = 0.1 · ΔTb = 0.052 K · new boiling point = 373.202 K' },
        { q: 'An antifreeze charge dissolves 45 g of ethylene glycol (M = 62) in 600 g of water (Kf = 1.86). Compute the molality, the freezing-point depression and the resulting freezing point, and flag the register\u2019s rounding.',
          solution: ['Split the charge: 45 g ÷ 62 g/mol = 0.726 mol of ethylene glycol.', 'Form the dial: 0.726 mol ÷ 0.600 kg of water = 1.21 m — the water mass enters in KILOGRAMS.', 'Convert the dial into kelvin: ΔTf = Kf × m = 1.86 × 1.21 = 2.25 K.', 'Bank the thermometer: the freezing point is 273.15 − 2.25 = 270.90 K — depression SUBTRACTS at the freeze.', 'Flag the print: the register rounds ΔTf to 2.2 K and reads 270.95 K; quote 2.25 K and 270.90 K from the walk and cite the rounding as the print\u2019s own choice.'],
          answer: 'm = 1.21 · ΔTf = 2.25 K · freezing point = 270.90 K (the register prints 270.95 after rounding ΔTf to 2.2)' },
      ] },
      { level: 'L3', questions: [
        { q: '1.80 g of a non-electrolyte dissolved in 90 g of benzene raises the boiling point from 353.23 K to 354.11 K. Take Kb(benzene) = 2.53 and compute the solute\u2019s molar mass; reconcile your value with the register\u2019s printed 58.',
          solution: ['Split reading from shift: ΔTb = 354.11 − 353.23 = 0.88 K — the law consumes the SHIFT, never the boiling point itself.', 'Quote the solvent\u2019s gain: Kb(benzene) = 2.53 K kg mol⁻¹ — five times water\u2019s 0.52, per the constants register.', 'Invert the engine: M2 = Kb·w2·1000/(ΔTb·w1) = 2.53 × 1.80 × 1000/(0.88 × 90).', 'Divide in two moves: numerator 2.53 × 1.80 × 1000 = 4554; denominator 0.88 × 90 = 79.2; M2 = 4554/79.2 = 57.5 g/mol.', 'Reconcile with the print: the NCERT register rounds 57.5 to 58 — quote 57.5 as computed and flag 58 as the rounded register; same walk, two costumes.'],
          answer: 'M2 = 2.53 × 1.80 × 1000/(0.88 × 90) = 4554/79.2 = 57.5 g/mol — the print\u2019s 58 is the rounded register of the same walk',
          figures: [{ caption: 'the benzene molar-mass walk: shift read first (0.88 K), the inverted elevation law with Kb 2.53, the 4554/79.2 division, verdict 57.5 g/mol with the print-rounds-58 flag.', svg: fphys8B(640, 330, 'The benzene molar mass walk: shift 0.88 kelvin, inverted elevation law with Kb 2.53, division 4554 by 79.2, result 57.5 grams per mol rounded by the print to 58', [
            t8b(320, 24, 'the benzene molar-mass walk — ΔTb route', 15, f8B.ink, 'middle', '700'),
            b8b(40, 48, 560, 56, f8B.white, f8B.sep),
            t8b(320, 70, 'shift first: ΔTb = 354.11 − 353.23 = 0.88 K', 13, f8B.ink, 'middle', '700'),
            t8b(320, 90, 'the reading 354.11 is split from the elevation before any law sees it', 11.5, f8B.tealInk, 'middle'),
            a8b(320, 104, 320, 116, f8B.amber, 2.2),
            b8b(40, 116, 560, 56, f8B.white, f8B.sep),
            t8b(320, 138, 'inverted law: M2 = Kb·w2·1000/(ΔTb·w1) = 2.53 × 1.80 × 1000/(0.88 × 90)', 13, f8B.ink, 'middle', '700'),
            t8b(320, 158, 'the 1000 pairs with the solvent\u2019s grams — 90 g enters as written', 11.5, f8B.tealInk, 'middle'),
            a8b(320, 172, 320, 184, f8B.amber, 2.2),
            b8b(40, 184, 560, 56, f8B.white, f8B.sep),
            t8b(320, 206, 'numerator 4554 · denominator 79.2 — M2 = 4554 ÷ 79.2', 13, f8B.ink, 'middle', '700'),
            t8b(320, 226, 'two moves: multiply the top, multiply the bottom, then one division', 11.5, f8B.tealInk, 'middle'),
            b8b(40, 240, 560, 56, f8B.panel, f8B.teal, 6),
            t8b(320, 262, 'M2 = 57.5 g/mol — the print rounds to 58', 14, f8B.ink, 'middle', '700'),
            t8b(320, 282, 'quote 57.5 from the walk; accept 58 only with the rounding flag', 12, f8B.tealInk, 'middle'),
            t8b(320, 316, 'ΔTb 0.88 · Kb 2.53 · 1.80 g in 90 g — three pins, one molar mass', 12, f8B.ink, 'middle'),
          ]) }] },
        { q: 'The NCERT depression register: 1.00 g of a non-electrolyte in 50 g of benzene depresses the freezing point by 0.40 K. With Kf(benzene) = 5.12, compute the molar mass.',
          solution: ['Quote the shift: ΔTf = 0.40 K — given directly by the cryoscope, and consumed directly; no pure freezing point to subtract here.', 'Quote the solvent\u2019s freezing gain: Kf(benzene) = 5.12 K kg mol⁻¹ — the depression-first side of the register, 3.577 times finer than the boiling route in water\u2019s world and still double benzene\u2019s own Kb.', 'Invert the cryoscopic engine: M2 = Kf·w2·1000/(ΔTf·w1) = 5.12 × 1.00 × 1000/(0.40 × 50).', 'Divide in two moves: numerator 5.12 × 1.00 × 1000 = 5120; denominator 0.40 × 50 = 20; M2 = 5120/20 = 256 g/mol.', 'Cross-read the routes: the freeze returned a readable 0.40 K on a 1.00 g charge — the sensitivity the ratio law promised, spent to earn a clean molar mass.'],
          answer: 'M2 = 5.12 × 1.00 × 1000/(0.40 × 50) = 5120/20 = 256 g/mol' },
      ] },
      { level: 'L5', questions: [
        { q: 'Our elevation world: solvent X boils at 360.15 K, and 2.40 g of a non-electrolyte in 120 g of X raises the boil to 360.45 K. With Kb(X) = 3.20, compute the molar mass and audit the walk against its three pins.',
          solution: ['Split reading from shift: ΔTb = 360.45 − 360.15 = 0.30 K — pin one, the elevation itself.', 'Quote the solvent constant: Kb(X) = 3.20 K kg mol⁻¹ — pin two, and it belongs to X, not to water\u2019s 0.52.', 'Invert the engine: M2 = Kb·w2·1000/(ΔTb·w1) = 3.20 × 2.40 × 1000/(0.30 × 120) — pin three is the charge, 2.40 g in 120 g of X.', 'Divide in two moves: numerator 3.20 × 2.40 × 1000 = 7680; denominator 0.30 × 120 = 36; M2 = 7680/36 = 213.3 g/mol.', 'Audit the three pins together: shift 0.30 consumed (not 360.45), grams against the 1000 (not kilograms), the solvent\u2019s own constant — three yeses, and the register 213.3 g/mol stands.'],
          answer: 'M2 = 3.20 × 2.40 × 1000/(0.30 × 120) = 7680/36 = 213.3 g/mol',
          figures: [{ caption: 'the 213.3 walk: shift 0.30 K read first, the inverted law with Kb(X) 3.20, the 7680/36 division, verdict 213.3 g/mol — three pins audited at every rung.', svg: fphys8B(640, 330, 'The 213.3 walk: shift 0.30 kelvin, inverted elevation law with Kb 3.20, division 7680 by 36, result 213.3 grams per mol', [
            t8b(320, 24, 'our elevation world — the 213.3 walk', 15, f8B.ink, 'middle', '700'),
            b8b(40, 48, 560, 56, f8B.white, f8B.sep),
            t8b(320, 70, 'shift first: ΔTb = 360.45 − 360.15 = 0.30 K', 13, f8B.ink, 'middle', '700'),
            t8b(320, 90, 'pin one — the elevation, never the raw boiling point', 11.5, f8B.tealInk, 'middle'),
            a8b(320, 104, 320, 116, f8B.amber, 2.2),
            b8b(40, 116, 560, 56, f8B.white, f8B.sep),
            t8b(320, 138, 'inverted law: M2 = Kb·w2·1000/(ΔTb·w1) = 3.20 × 2.40 × 1000/(0.30 × 120)', 13, f8B.ink, 'middle', '700'),
            t8b(320, 158, 'pin two — Kb 3.20 belongs to solvent X, not to water', 11.5, f8B.tealInk, 'middle'),
            a8b(320, 172, 320, 184, f8B.amber, 2.2),
            b8b(40, 184, 560, 56, f8B.white, f8B.sep),
            t8b(320, 206, 'numerator 7680 · denominator 36 — M2 = 7680 ÷ 36', 13, f8B.ink, 'middle', '700'),
            t8b(320, 226, 'pin three — the charge 2.40 g in 120 g of X', 11.5, f8B.tealInk, 'middle'),
            b8b(40, 240, 560, 56, f8B.panel, f8B.teal, 6),
            t8b(320, 262, 'M2 = 213.3 g/mol — our world\u2019s register', 14, f8B.ink, 'middle', '700'),
            t8b(320, 282, 'three pins audited, three yeses, one molar mass', 12, f8B.tealInk, 'middle'),
            t8b(320, 316, 'same engine as the benzene walk — only the solvent\u2019s constants changed', 12, f8B.ink, 'middle'),
          ]) }] },
        { q: 'Our depression world: 0.480 g of an unknown non-electrolyte in 64.0 g of solvent Y depresses the freeze by 0.600 K, and Kf(Y) = 4.60. Compute the molar mass, and explain why the result matches the benzene boiling walk\u2019s 57.5 g/mol from earlier in this seat.',
          solution: ['Quote the shift: ΔTf = 0.600 K — pin one, read from the cryoscope and consumed as a shift.', 'Quote the solvent\u2019s gain: Kf(Y) = 4.60 K kg mol⁻¹ — pin two, Y\u2019s own register value, well up the bar map.', 'Invert the cryoscopic engine: M2 = Kf·w2·1000/(ΔTf·w1) = 4.60 × 0.480 × 1000/(0.600 × 64.0) — pin three, the charge 0.480 g in 64.0 g of Y.', 'Divide in two moves: numerator 4.60 × 0.480 × 1000 = 2208; denominator 0.600 × 64.0 = 38.4; M2 = 2208/38.4 = 57.5 g/mol.', 'Explain the coincidence: the counting device counts PARTICLES, so any solvent run honestly on the same solute returns the same molar mass — benzene\u2019s boiling route and Y\u2019s freezing route agree at 57.5 g/mol, with the ratio law explaining why the freeze bought the same evidence with less concentration paid.'],
          answer: 'M2 = 4.60 × 0.480 × 1000/(0.600 × 64.0) = 2208/38.4 = 57.5 g/mol — the same molar mass the benzene boiling walk returned, because both devices count the same particles' },
      ] },
    ] },
  ],
}

export const lessonFphys803: Lesson = {
  id: 'pchem-osmotic-pressure',
  number: '8.3',
  title: 'Osmotic Pressure',
  concepts: ['osmosis and the semipermeable membrane', 'osmotic pressure pi = nRT/V', 'why osmometry owns the macromolecule register', 'the isotonic census: hypotonic, isotonic, hypertonic', 'the 0.9 percent normal-saline register', 'reverse osmosis and desalination', 'molar mass from osmometry', 'the molarity-not-molality advantage at room temperature'],
  objectives: [
    'Define osmosis and the semipermeable membrane, state the direction rule — solvent net-flows toward the higher osmotic pressure — and read the osmometer experiment from membrane to equilibrium column.',
    'State and use the van’t Hoff law πV = nRT and its concentration form π = cRT, fix the R register (0.083 L bar mol⁻¹ K⁻¹ = 0.0821 L atm mol⁻¹ K⁻¹, ratio 1.01325), and convert volumes and temperatures without slipping units.',
    'Derive and run the molar-mass walk M₂ = w₂RT/(πV) on the protein register (n = 2.064 × 10⁻⁵ mol, M₂ = 61,039 g/mol) and the polymer register (M₂ = 10,000 g/mol), and reconcile the printed 61,022 with the unrounded walk honestly.',
    'Run the isotonic census — hypotonic, isotonic, hypertonic — compute the 0.9% normal-saline register (9/58.44 = 0.154 M; osmolarity 0.308 osmol/L at i = 2), and predict a cell’s fate from π outside versus π inside.',
    'State the reverse-osmosis condition (applied pressure greater than π on the solution side, cellulose acetate membranes) and defend the three osmometry advantages — large even when dilute, room temperature, molarity suffices — that hand it the macromolecule register.',
  ],
  prerequisites: ['pchem-elevation-depression', 'pchem-raoult-ledger'],
  sources: ['ncert-class-12-solutions', 'openstax-chemistry-2e'],
  blocks: [
    { kind: 'heading', text: 'Osmosis and the Semipermeable Membrane' },
    { kind: 'para', text: 'Stand a wilted lettuce upright in a glass of fresh water and watch time run backwards: within the hour the slack leaves stand away from the stalk, firm and crisp, exactly the revival photographed below. Cut a raw mango into slices and bury them in strong brine and the opposite happens — the slices shrivel, wrinkle and weep, giving up their water to the salt bath. Wilted flowers revive in fresh water; raw mangoes shrivel in brine. Two everyday miracles, one cause: in both cases water moves across a boundary that water can cross but the dissolved substances cannot. That selective boundary is called a SEMIPERMEABLE MEMBRANE, and the flow it hosts is called OSMOSIS — the net passage of solvent molecules, water in every case this chapter will meet, through a semipermeable membrane, from the side where the solvent is in higher concentration toward the side where it is lower. Read that direction rule slowly, because the whole lesson hangs on it: water does not flow toward the purer water; it flows toward the solution that holds it more hostage, the more concentrated solution. The lettuce stands crisp because its sap — sugars, salts and amino acids dissolved in cell water — is more concentrated than the bath, so water crosses the cell membranes inward. The mango weeps because the brine is more concentrated than its juice, so water crosses outward. Same law, opposite verdicts, decided entirely by which side holds the higher concentration. Osmosis is a colligative property like the elevation and depression of the previous lessons: it counts dissolved particles, never their identity. But it is colligative with a difference — its magnitude is enormous even in dilute solutions, and that magnitude, as this lesson will show, hands osmometry the entire macromolecule register.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-8-3-crisps.webp', alt: 'Wilted soft lettuce leaves standing upright and crisp in a tall glass of clear fresh water on a bright kitchen counter, refreshed as osmosis feeds water back into their cells', caption: 'the hypotonic revival: water flows into the leaf cells because their sap is the more concentrated solution — osmosis at the salad-crisper scale.' },
    { kind: 'para', text: 'What makes a membrane semipermeable, and what makes the flow one-directional in effect? The membrane is not a valve with moving parts; it is a passive sieve of molecular dimensions. A film of cellophane, a parchment wall, the lipid bilayer wrapped around every living cell, the cellulose acetate sheet of a desalination plant — all are pierced by passages far too small for bulky solute particles yet perfectly negotiable by small solvent molecules. Water molecules slip through in both directions continuously, and at equal rates whenever the two sides match; what creates a NET flow is the difference in escaping tendency that the dissolved particles impose. Dissolved particles lower the chemical potential of the water on their own side — the same vapour-pressure lowering that lesson 8.1 priced with Raoult — so on the concentrated side every water molecule is, in effect, slightly more held, slightly less restless. Water therefore arrives on the concentrated side faster than it leaves, and the solution gains solvent. The solute, meanwhile, cannot take the reverse road: its particles are too large, too charged or too heavily solvated to fit the passages, so it stays behind and watches its own solution dilute. That asymmetry — solvent free to roam, solute locked in place — is the entire mechanism, and it is why osmosis cannot be reversed by wishing: only a pressure difference can reverse it, a fact the reverse-osmosis section will bank. Note what the membrane does NOT do: it does not pull water, it does not choose by chemistry, and it does not distinguish sugar from salt. It offers one narrow road to one small traveller, and physics decides which way the traffic runs.' },
    { kind: 'para', text: 'The classic instrument for making osmosis visible is the osmometer, and its anatomy — drawn in the figure below — is humble: a thistle funnel carrying a sugar solution, its wide mouth tied over with a semipermeable membrane, dipped into a beaker of pure solvent. At once the solvent begins to cross inward, and the solution column in the funnel stem rises above the level of the bath. The rise is osmosis made visible — but it does not continue forever. As the column climbs, its own weight presses down harder on the membrane; the hydrostatic pressure of the growing column opposes the osmotic inflow, and at some height the two exactly balance. The column stops climbing. That stopping height is the experiment’s entire yield: the pressure the column exerts at equilibrium is the numerical measure of the solution’s OSMOTIC PRESSURE, written π. Define it precisely, because examinations always do: the osmotic pressure of a solution is the minimum excess pressure that must be applied to the solution, across a semipermeable membrane, to just stop the net inflow of solvent — no flow either way, a perfect standoff. Equivalently, it is the pressure the solution would develop on its own if confined against the membrane, which is exactly what the climbing column delivers for free. In the figure the teal arrows mark the solvent traffic through the membrane and the amber arrow marks the equilibrium pressure π that the standing column represents. The taller the column at equilibrium, the larger the π — and, as the next section shows, π reads out concentration and temperature through a law as clean as any in physical chemistry.' },
    { kind: 'figure', caption: 'the osmometer anatomy: a thistle funnel of sugar solution dips on a semipermeable membrane into pure solvent — solvent crosses in (teal arrows), the solute stays put (orange dots), and the column climbs until its own hydrostatic push, labelled π, stops the flow.', svg: fphys8C(720, 430, 'The osmometer anatomy: a thistle funnel of solution on a semipermeable membrane dips into pure solvent; solvent flows in, the column rises, and the equilibrium pressure pi stops the flow', [
      t8c(360, 26, 'the osmometer — anatomy of the osmotic experiment', 15, f8C.ink, 'middle', '700'),
      b8c(28, 44, 664, 270, f8C.white, f8C.sep, 6),
      t8c(360, 66, 'thistle funnel in a bath of pure solvent', 13, f8C.tealInk, 'middle', '700'),
      b8c(72, 190, 186, 108, f8C.faint, f8C.faint, 0),
      l8c(70, 110, 70, 300, f8C.ink, 2),
      l8c(70, 300, 260, 300, f8C.ink, 2),
      l8c(260, 300, 260, 110, f8C.ink, 2),
      l8c(72, 190, 258, 190, f8C.teal, 1.5),
      t8c(118, 210, 'pure solvent', 11.5, f8C.tealInk),
      b8c(195, 84, 10, 118, f8C.panel2, f8C.panel2, 0),
      l8c(193, 76, 193, 205, f8C.ink, 1.8),
      l8c(207, 76, 207, 205, f8C.ink, 1.8),
      l8c(193, 84, 207, 84, f8C.amber, 1.5),
      t8c(186, 80, 'solution', 10.5, f8C.amber, 'end', '700'),
      c8c(200, 234, 38, f8C.panel2, f8C.ink, 2),
      l8c(162, 268, 238, 268, f8C.red, 3.5),
      t8c(196, 288, 'semipermeable membrane', 10.5, f8C.red, 'middle', '700'),
      d8c(186, 226, f8C.orange, 5),
      d8c(212, 240, f8C.orange, 5),
      d8c(196, 248, f8C.orange, 5),
      d8c(220, 222, f8C.orange, 5),
      d8c(180, 244, f8C.orange, 5),
      d8c(95, 222, f8C.mid, 3.5),
      d8c(115, 246, f8C.mid, 3.5),
      d8c(135, 224, f8C.mid, 3.5),
      d8c(96, 272, f8C.mid, 3.5),
      d8c(140, 262, f8C.mid, 3.5),
      d8c(244, 224, f8C.mid, 3.5),
      d8c(236, 258, f8C.mid, 3.5),
      d8c(108, 290, f8C.mid, 3.5),
      a8c(115, 245, 156, 238, f8C.teal, 2.2),
      a8c(120, 215, 158, 222, f8C.teal, 2.2),
      l8c(222, 84, 222, 190, f8C.teal, 1.2, '4 4'),
      t8c(228, 140, 'h', 11, f8C.teal, 'start', '700'),
      a8c(250, 92, 250, 128, f8C.amber, 3),
      t8c(258, 108, 'π — the pressure that', 10.5, f8C.amber, 'start', '700'),
      t8c(258, 122, 'stops the flow', 10.5, f8C.amber, 'start', '700'),
      t8c(400, 108, 'the column climbs until its own', 12, f8C.ink, 'start', '700'),
      t8c(400, 122, 'hydrostatic push equals π', 12, f8C.ink, 'start', '700'),
      t8c(340, 160, 'net flow: solvent passes in,', 11.5, f8C.tealInk, 'start', '700'),
      t8c(340, 176, 'solute cannot leave', 11.5, f8C.tealInk, 'start', '700'),
      b8c(320, 200, 300, 56, f8C.panel, f8C.sep, 6),
      t8c(470, 222, 'the reading: the column stops', 12, f8C.ink, 'middle', '700'),
      t8c(470, 240, 'climbing when its push equals π', 11.5, f8C.tealInk, 'middle'),
      d8c(60, 338, f8C.mid, 4),
      t8c(72, 342, 'small teal dots — solvent molecules: they cross the membrane freely', 12, f8C.ink, 'start'),
      d8c(60, 364, f8C.orange, 5),
      t8c(72, 368, 'larger orange dots — solute molecules: the membrane holds them back', 12, f8C.ink, 'start'),
      b8c(28, 382, 664, 44, f8C.panel, f8C.teal, 6),
      t8c(360, 400, 'osmosis: solvent net-flows through the membrane toward the more concentrated solution', 12.5, f8C.ink, 'middle', '700'),
      t8c(360, 418, 'the flow builds the very pressure — π — that stops it: equilibrium is a balance, not a halt', 12, f8C.tealInk, 'middle'),
    ]) },
    { kind: 'callout', tone: 'insight', title: 'One law, three registers', text: 'The lesson’s law will be stated once — πV = nRT — and then worn by three different registers: the salad crisper, where a hypotonic bath stands a lettuce up; the hospital, where 0.9% saline parks a transfusion on the isotonic line; and the desalination plant, where pressure greater than π turns seawater into fresh water. Resist the temptation to learn three stories: there is one story — solvent net-flows toward higher osmotic pressure unless outvoted by an applied push — and three costumes. Every figure in this lesson stages the same cast: a membrane, solvent free to cross, solute held back, and a pressure ledger that decides the traffic. When the exercises swap protein data for polymer data, or saline for brine, only the costume changes; the census question — where is π higher? — answers them all.' },
    { kind: 'heading', text: 'Osmotic Pressure and the van’t Hoff Law' },
    { kind: 'para', text: 'The law came from the Dutch chemist Jacobus Henricus van ’t Hoff, and its shape startled his contemporaries by its familiarity. Measuring π across concentrations and temperatures, van ’t Hoff found that dilute solutions obey an equation that looks copied from the ideal-gas register: πV = nRT, where n is the moles of solute dissolved in solution volume V, T the absolute temperature, and R the very same gas constant that drives PV = nRT. The solute particles, dispersed through the solution, press against a semipermeable membrane exactly as gas molecules press against the walls of their container — and with a pressure that, for dilute solutions, depends only on how many particles are present, not on what they are. The analogy has honest limits — solute particles jostle solvent, not vacuum, and concentrated solutions stray from the law — but for the dilute regime where osmometry lives, it is superb. Rewritten in concentration form the law becomes π = (n/V)RT = cRT, with c the MOLAR concentration of the solute: pressure equals molarity times temperature times the gas constant. Notice the unit pairing at once: R = 0.083 L bar mol⁻¹ K⁻¹ pairs litres with bars, so c must be quoted in mol per litre and π emerges in bar. If the same walk is run in atmospheres, the cousin constant 0.0821 L atm mol⁻¹ K⁻¹ takes over — the two constants are the same number dressed in two units, related through the bar-to-atmosphere ratio 1.01325. One more guest waits in the wings: for electrolytes that dissociate, a factor i multiplies the particle count. This lesson keeps i = 1 on stage and introduces the split only where the saline register demands it.' },
    { kind: 'para', text: 'Of the four colligative properties, osmotic pressure is the only one measured directly as a pressure — and that decides its arithmetic style. The working equation πV = nRT carries the solution’s VOLUME, not the solvent’s mass; the concentration it wants is molarity, moles per litre of solution, not the molality that the elevation and depression walks demanded. The practical consequence is liberating: no evaporating, no weighing of solvent, no density corrections — measure out the solution volume, weigh the solute, read the temperature, and the law closes, because every factor on the right of the molar-mass walk is a bench quantity. This is also why the osmotic section of the chapter quotes molarity where the boiling-point section quoted molality: the instruments decide the concentration language, not fashion. Temperature enters exactly as in the gas law — kelvin, always kelvin — and at 300 K, the bench temperature this lesson works at, the product RT prices to a convenient 24.9 L bar mol⁻¹ (0.083 × 300), a divisor the protein and polymer walks below will reuse. And because π is measured in bar, magnitudes read at gauge scale: a tenth-molar sugar solution at 300 K carries π = 0.1 × 0.083 × 300 = 2.49 bar — a pressure comparable to a firm bicycle pump, not to the thousandth-of-a-kelvin whisper of its own boiling-point elevation. That gap in sensation is the subject of the next section: it is why the macromolecule register, invisible to the thermometers of lesson 8.2, shouts in the manometers of this one. Keep πV = nRT and its concentration form π = cRT in view; every later walk in this lesson is one of these two lines dressed in bench data.' },
    { kind: 'derivation', title: 'From πV = nRT to the molar-mass walk', statement: 'Osmotic pressure obeys a gas-like law. For n moles of solute dispersed through solution volume V at temperature T, the van’t Hoff equation reads πV = nRT; expressing the hidden n through the mass actually dissolved turns the law from a curiosity into a molar-mass instrument — the derivation is four short moves and the whole of osmometry rides on the result.', steps: [
      { label: 'Start from the van’t Hoff law', explanation: 'For dilute solutions the osmotic pressure times the solution volume equals the moles of solute times the gas constant times the absolute temperature — the empirical finding this lesson builds on.', formula: '\\pi V = nRT' },
      { label: 'Express the moles through the mass dissolved', explanation: 'A molar-mass walk never measures moles directly; it weighs w₂ grams of solute and asks how many moles the unknown molar mass M₂ hides inside them.', formula: 'n = \\frac{w_2}{M_2}' },
      { label: 'Substitute and isolate the molar mass', explanation: 'One rearrangement turns the law around: the unknown molar mass moves to the left, and every quantity on the right is directly measurable on the bench.', formula: '\\pi V = \\frac{w_2}{M_2}\\,RT \\;\\Longrightarrow\\; M_2 = \\frac{w_2\\,R\\,T}{\\pi V}' },
      { label: 'Read the instrument', explanation: 'Weigh the solute, read the thermometer, measure the solution volume in a volumetric flask, record the equilibrium pressure — four bench quantities, no molality and no solvent weighing anywhere in the walk.', formula: 'M_2 = \\frac{w_2\\,R\\,T}{\\pi V}' },
      { label: 'Fix the unit register', explanation: 'Bars pair with litres through the bar-register constant; atmospheres pair with the same litres through the cousin constant, the two differing only by the ratio 1.01325. Keep π in bar and V in litres and the arithmetic closes cleanly.', formula: 'R = 0.083\\ \\text{L bar mol}^{-1}\\text{K}^{-1} = 0.0821\\ \\text{L atm mol}^{-1}\\text{K}^{-1}' },
    ], result: 'M₂ = w₂RT/(πV) — moles bought from one pressure reading and one weighing; the whole of osmometric molar-mass arithmetic is this single line, run at room temperature in the molarity language.' },
    { kind: 'callout', tone: 'theorem', title: 'The van’t Hoff law of osmotic pressure', text: 'For a dilute solution, πV = nRT with n the moles of solute in solution volume V at temperature T; equivalently π = cRT with c the molar concentration. The register: R = 0.083 L bar mol⁻¹ K⁻¹ (bar with litres) or 0.0821 L atm mol⁻¹ K⁻¹ (atm with the same litres), the two differing by the ratio 1.01325. The law is gas-like, not gas-exact — it holds best in the dilute regime where osmometry lives — and it is the engine of the molar-mass walk M₂ = w₂RT/(πV). For electrolytes a particle factor i seats itself between c and RT; this lesson raises it only for the saline census.' },
    { kind: 'para', text: 'Now run the law on the register’s most examined exhibit: a protein. Dissolve 1.26 g of an unknown protein in water and make the solution up to 200 cm³; at 300 K the osmometer shows π = 2.57 × 10⁻³ bar — barely a thousandth of a bar, yet far too large to miss. Convert the volume first: 200 cm³ is 0.200 L, because R carries litres. Price the thermal divisor once: RT = 0.083 × 300 = 24.9 L bar mol⁻¹. The moles follow from the law rearranged: n = πV/(RT) = (2.57 × 10⁻³ × 0.200)/24.9 = 5.14 × 10⁻⁴/24.9 = 2.064 × 10⁻⁵ mol. One convert turns moles into molar mass: M₂ = w₂RT/(πV) = (1.26 × 24.9)/(2.57 × 10⁻³ × 0.200) = 31.374/(5.14 × 10⁻⁴) = 61,039 g/mol. The ladder in the figure below walks these four moves in full. Now the honesty the register demands: the printed answer for this data is 61,022. Nothing disagrees — the printed walk rounded an intermediate (the moles, or the numerator) before the final divide, and at six-figure molar masses a mid-walk rounding shifts the tail by dozens of units. The chemistry is identical; the bookkeeping is not. The teachable rule is worth its own sentence: carry every digit your arithmetic gives you to the very end, quote the end-of-chain value — 61,039 here — and when a register disagrees in its last three figures, name intermediate rounding as the cause rather than hunting for a new formula. Examiners reward the walk that shows its digits; registers respect the walk that respects them.' },
    { kind: 'figure', caption: 'the molar-mass ladder for the protein register: RT prices to 24.9, the moles walk to 2.064 × 10⁻⁵, and the unrounded convert prints M₂ = 61,039 g/mol — with the printed 61,022 named as intermediate rounding, not new chemistry; the footer carries the atm cousin 0.0821.', svg: fphys8C(700, 400, 'The molar mass ladder: given data, RT equals 24.9, moles 2.064 times ten to the minus five, molar mass 61,039 grams per mole, with the printed 61,022 explained as intermediate rounding', [
      t8c(350, 24, 'the molar-mass ladder — πV = nRT at work on the protein', 15, f8C.ink, 'middle', '700'),
      b8c(40, 42, 620, 52, f8C.white, f8C.sep),
      t8c(350, 62, 'given: π = 2.57 × 10⁻³ bar · V = 200 cm³ = 0.200 L · T = 300 K · w₂ = 1.26 g', 12.5, f8C.ink, 'middle', '700'),
      a8c(350, 96, 350, 106, f8C.teal, 2),
      b8c(40, 108, 620, 52, f8C.white, f8C.sep),
      t8c(350, 128, 'price the divisor: RT = 0.083 × 300 = 24.9 L bar mol⁻¹', 12.5, f8C.ink, 'middle', '700'),
      a8c(350, 162, 350, 172, f8C.teal, 2),
      b8c(40, 174, 620, 56, f8C.white, f8C.sep),
      t8c(350, 196, 'take the moles: n = πV/(RT) = (2.57 × 10⁻³ × 0.200) / 24.9', 12.5, f8C.ink, 'middle', '700'),
      t8c(350, 216, 'n = 2.064 × 10⁻⁵ mol', 12.5, f8C.tealInk, 'middle', '700'),
      a8c(350, 232, 350, 242, f8C.teal, 2),
      b8c(40, 244, 620, 56, f8C.panel, f8C.teal, 6),
      t8c(350, 266, 'convert: M₂ = w₂RT/(πV) = (1.26 × 24.9) / (2.57 × 10⁻³ × 0.200)', 12.5, f8C.ink, 'middle', '700'),
      t8c(350, 286, 'M₂ = 61,039 g/mol', 13.5, f8C.ink, 'middle', '700'),
      b8c(40, 316, 620, 46, f8C.panel2, f8C.amber, 6),
      t8c(350, 334, 'the register prints 61,022 — intermediate rounding, same chemistry:', 12, f8C.ink, 'middle'),
      t8c(350, 352, 'quote your unrounded walk (61,039) and name the rounding', 12, f8C.ink, 'middle'),
      t8c(350, 384, 'unit cousin: 0.083 L bar = 0.0821 L atm mol⁻¹ K⁻¹ — divide by 1.01325 to cross over', 11.5, f8C.tealInk, 'middle'),
    ]) },
    { kind: 'example', title: 'The protein walk, worked in full — from a 2.57 × 10⁻³ bar reading to 61,039', steps: [
      'Set the register: π = 2.57 × 10⁻³ bar, V = 200 cm³ = 0.200 L, T = 300 K, w₂ = 1.26 g, R = 0.083 L bar mol⁻¹ K⁻¹. Convert the volume to litres first — centimetres cubed to litres — because R carries litres, not cubic centimetres.',
      'Price the thermal divisor: RT = 0.083 × 300 = 24.9 L bar mol⁻¹ — one number to divide by, and the same 24.9 the polymer walk of this lesson will reuse at the same bench temperature.',
      'Take the moles: n = πV/(RT) = (2.57 × 10⁻³ × 0.200)/24.9 = 5.14 × 10⁻⁴/24.9 = 2.064 × 10⁻⁵ mol. The numerator is small because the molarity is small — one gram-class of protein spread through a fifth of a litre.',
      'Convert at full precision: M₂ = w₂RT/(πV) = (1.26 × 24.9)/(2.57 × 10⁻³ × 0.200) = 31.374/(5.14 × 10⁻⁴) = 61,039 g/mol — the one-line route of the derivation, run unrounded to the end.',
      'Reconcile the register: the printed answer 61,022 is the same walk stopped early — intermediate rounding shifts the last three digits at this precision. Both numbers name the same protein; quote your own end-of-chain value and name the rounding.',
    ], answer: 'n = 2.064 × 10⁻⁵ mol; M₂ = 1.26/n = 61,039 g/mol (the register prints 61,022 by intermediate rounding — same chemistry)' },
    { kind: 'heading', text: 'Why Osmometry Owns the Macromolecule Register' },
    { kind: 'para', text: 'Why does osmometry own the macromolecule register? Follow the sensation gap. Put 0.1 mole of sucrose into a litre of water and the boiling point moves by 0.052 K — five-hundredths of a degree, at the edge of what a good thermometer resolves. The same solution presses its membrane with π = 0.1 × 0.083 × 300 = 2.49 bar — two and a half bars, a pressure a cheap gauge reads to three figures. The colligative information is identical in both; the colligative SENSATION differs by three orders of magnitude, because a manometer measures pressure far more sensitively than a thermometer measures temperature. Now shrink the concentration, as macromolecule work always does. The protein of the last section delivered only 2.064 × 10⁻⁵ mol from a 1.26 g sample — a 0.000103 M solution — and its boiling-point signal would vanish entirely, while its osmotic signal still printed a readable π. The smaller the molarity, the louder the argument for osmometry: it is the one colligative property whose magnitude stays practical even for dilute solutions of monsters. This is the first of osmometry’s three advertised advantages, and the register states it verbatim: the magnitude is large even for dilute solutions. The other two follow in the next paragraph, and together they hand osmometry the biomolecules and polymers that the heat-based methods turn away. When the protein walk needed nothing but a thistle funnel, a membrane and a manometer, it was not nostalgia — it was the only instrument at the bench with the dynamic range to read a monster politely.' },
    { kind: 'para', text: 'The second and third advantages close the case. Osmometry runs at room temperature — or at any temperature the chemist chooses — because nothing in the experiment needs boiling or freezing. The boiling-point method must heat the solution to its elevated boiling point; the freezing-point method must chill it past its depressed freezing point; both are assaults on the sample. Proteins are exactly the molecules that resent assault: many denature — unfold, losing the shape that defines their function — well below the temperatures a boiling-point bath demands, and a denatured protein no longer has the molar mass you were trying to measure. Polymers bring the opposite difficulty: poor solubility, often dissolving sluggishly and incompletely even at gentle warmth, so the chemist may have solution volume to spare but never the leisure to boil. Osmometry asks neither sacrifice: the thistle funnel sits on the bench at 300 K and answers politely. And the concentration language is molarity, not molality — the walk needs the solution’s volume, which a volumetric flask delivers to three figures, and never the solvent’s mass, which would demand evaporating a known mass of solvent and weighing what remains, a slow and lossy detour. The register states both advantages verbatim: measured at room temperature; molarity (not molality) suffices. Together with the magnitude advantage they explain why the register reaches for osmometry precisely when the solute is a biomolecule unstable at heat or a polymer of poor solubility — the two client classes this lesson’s walks serve. No other colligative method offers the combination; the macromolecule register is not a preference but a verdict.' },
    { kind: 'para', text: 'The second walk wears the same four moves on smaller numbers. A chemist dissolves 0.500 g of an unknown polymer and makes the solution up to 250 mL; at 300 K the osmometer reads π = 4.98 × 10⁻³ bar. Convert the volume: 250 mL = 0.250 L. Price the divisor: RT = 0.083 × 300 = 24.9 L bar mol⁻¹ — the same 24.9 the protein walk used, because the temperature is the same. Take the moles: n = πV/(RT) = (4.98 × 10⁻³ × 0.250)/24.9 = 1.245 × 10⁻³/24.9 = 5.00 × 10⁻⁵ mol. Convert: M₂ = w₂RT/(πV) = (0.500 × 24.9)/(4.98 × 10⁻³ × 0.250) = 12.45/(1.245 × 10⁻³) = 10,000 g/mol. Clean, round, bankable — ten thousand grams per mole, polymer territory. Pause on what the alternative methods would have printed. A freezing-point walk on this solution would seek a depression of a few ten-thousandths of a kelvin — beyond any thermometer’s honesty — and a boiling-point walk would demand heating a solution whose polymer may not tolerate the bath. Osmometry read the monster at bench temperature from a pressure under a hundredth of a bar. Notice too the symmetry with the protein walk: identical divisor, identical law, only the numbers change — which is why examiners love to swap the data between the two and expect the same ladder. The solution figures at the end of this lesson rehearse exactly that swap, and the polymer walk returns there as a full exercise. One walk learned, every macromolecule question owned.' },
    { kind: 'heading', text: 'The Isotonic Census and the Normal-Saline Register' },
    { kind: 'para', text: 'Turn from the instrument to the living census it decides. Bathing fluid confronts every cell, and the cell’s sap — its internal solution — carries its own osmotic pressure. Compare the two and every possible situation sorts into three registers. HYPOTONIC: the bath is more dilute than the sap, π(bath) < π(cell); water net-flows into the cell, which swells — and, pushed far enough, bursts. HYPERTONIC: the bath is more concentrated than the sap, π(bath) > π(cell); water net-flows out of the cell, which shrinks, wrinkles and — in the red-cell register — crenates. ISOTONIC: the two pressures match, π(bath) = π(cell); water crosses in both directions at equal rates, no net flow, and the cell keeps its shape. The census is symmetric and merciless: it reads only the two osmotic pressures and always delivers the water to the higher one. Plants lean on the hypotonic register daily: soil water is usually hypotonic to root-cell sap, so water flows inward and builds the turgor pressure that stiffens stems and leaves — the same pressure that keeps this lesson’s lettuce crisp. In the hospital, the isotonic register is the only safe place to park a red blood cell; deliver the cell into either of the others and the transfusion becomes a botany demonstration of swelling and shrinking. The ladder in the figure below stages all three fates side by side, each with its osmolarity pill; the next paragraph prices the middle pill, the one the hospital hangs its drips on.' },
    { kind: 'figure', caption: 'the isotonic ladder: below 0.9% NaCl the bath is hypotonic and the cell swells; at 0.9% (0.154 M, 0.308 osmol/L) it is isotonic and holds its shape; above, hypertonic, it shrinks and crenates — dot density marks the salt gradient, and the pills carry the osmolarity line.', svg: fphys8C(720, 430, 'The isotonic ladder: a hypotonic bath swells the cell, the isotonic bath at 0.154 molar and 0.308 osmol per litre holds it, and a hypertonic bath shrinks it', [
      t8c(360, 24, 'the isotonic census — three baths, three fates', 15, f8C.ink, 'middle', '700'),
      b8c(28, 44, 212, 272, f8C.white, f8C.sep, 6),
      b8c(254, 44, 212, 272, f8C.white, f8C.sep, 6),
      b8c(480, 44, 212, 272, f8C.white, f8C.sep, 6),
      t8c(134, 66, 'hypotonic bath', 13, f8C.teal, 'middle', '700'),
      t8c(360, 66, 'isotonic bath', 13, f8C.green, 'middle', '700'),
      t8c(586, 66, 'hypertonic bath', 13, f8C.orange, 'middle', '700'),
      b8c(44, 84, 180, 132, f8C.faint, f8C.faint, 4),
      b8c(270, 84, 180, 132, f8C.faint, f8C.faint, 4),
      b8c(496, 84, 180, 132, f8C.faint, f8C.faint, 4),
      c8c(134, 150, 52, f8C.white, f8C.teal, 2.5),
      c8c(360, 150, 38, f8C.white, f8C.green, 2.5),
      c8c(586, 150, 26, f8C.white, f8C.orange, 2.5),
      d8c(120, 140, f8C.amber, 4),
      d8c(146, 158, f8C.amber, 4),
      d8c(128, 168, f8C.amber, 4),
      d8c(352, 142, f8C.amber, 4),
      d8c(368, 156, f8C.amber, 4),
      d8c(584, 148, f8C.amber, 4),
      a8c(95, 112, 122, 130, f8C.teal, 2.2),
      a8c(175, 190, 150, 172, f8C.teal, 2.2),
      a8c(318, 150, 330, 150, f8C.green, 1.6),
      a8c(402, 150, 390, 150, f8C.green, 1.6),
      a8c(596, 128, 620, 100, f8C.orange, 2.2),
      a8c(576, 172, 552, 196, f8C.orange, 2.2),
      t8c(134, 232, 'bath below 0.9% NaCl', 11.5, f8C.ink, 'middle', '700'),
      t8c(134, 250, 'water rushes in —', 11.5, f8C.ink, 'middle'),
      t8c(134, 266, 'the cell swells, may burst', 11.5, f8C.ink, 'middle'),
      t8c(360, 232, '0.9% NaCl = 0.154 M', 11.5, f8C.ink, 'middle', '700'),
      t8c(360, 250, 'osmolarity 0.308 osmol/L', 11.5, f8C.ink, 'middle'),
      t8c(360, 266, 'no net flow — the cell holds', 11.5, f8C.ink, 'middle'),
      t8c(586, 232, 'bath above 0.9% NaCl', 11.5, f8C.ink, 'middle', '700'),
      t8c(586, 250, 'water leaves —', 11.5, f8C.ink, 'middle'),
      t8c(586, 266, 'the cell shrinks, crenates', 11.5, f8C.ink, 'middle'),
      b8c(90, 286, 88, 22, f8C.panel, f8C.amber, 11),
      t8c(134, 300, 'π below 0.308', 10.5, f8C.ink, 'middle', '700'),
      b8c(316, 286, 88, 22, f8C.panel, f8C.green, 11),
      t8c(360, 300, 'π at 0.308', 10.5, f8C.ink, 'middle', '700'),
      b8c(542, 286, 88, 22, f8C.panel, f8C.orange, 11),
      t8c(586, 300, 'π above 0.308', 10.5, f8C.ink, 'middle', '700'),
      b8c(28, 330, 664, 52, f8C.panel, f8C.teal, 6),
      t8c(360, 350, 'the census reads both sides: water net-flows toward the higher osmotic pressure — always', 12.5, f8C.ink, 'middle', '700'),
      t8c(360, 368, 'isotonic = equal π, no net flow — the hospital line is 0.9% saline: 0.154 M, 0.308 osmol/L', 12, f8C.tealInk, 'middle'),
      t8c(360, 404, 'brine shrivels raw mangoes (hypertonic) · fresh water revives wilted flowers (hypotonic)', 12, f8C.ink, 'middle'),
    ]) },
    { kind: 'para', text: 'The middle pill carries the most quoted number in medical chemistry: 0.9 percent (m/v) sodium chloride — nine grams of NaCl made up to one litre of solution — the strength hospitals call normal saline. Price it. Molarity: n = 9/58.44 = 0.154 mol in one litre, so c = 0.154 M. Now the particle count, because osmotic pressure counts particles and NaCl dissociates: each formula unit delivers one Na⁺ and one Cl⁻, so the factor i = 2 and the OSMOLARITY — the molarity of dissolved particles — is 0.154 × 2 = 0.308 osmol/L. Those two numbers, 0.154 M and 0.308 osmol/L, are the isotonic line: match them and a bathing fluid neither feeds water to the cells nor drains it. Human blood plasma and the cell sap it bathes run their osmotic pressure at just this register, which is why intravenous drips hang at 0.9% and why the census names that strength normal. Note the unit honesty: percent (m/v) is a mass-to-volume recipe — grams per litre of SOLUTION, not per litre of solvent — so no density correction is invited and none should be improvised. Note too the doubling: forgetting i = 2 would price the saline at 0.154 osmol/L, only half the isotonic line — a hypotonic drip disguised as a normal one, and a classic examination slip. The saline register also anchors the everyday census ahead: brine is simply saline pushed hypertonic, fresh water simply saline pushed hypotonic, and every kitchen outcome is the ladder figure wearing an apron.' },
    { kind: 'para', text: 'Watch the census run inside a plant leaf, where the registers get their names written into the tissue. A leaf cell bathing in fresh water sits in a hypotonic bath: water flows in, the sap presses outward against the cell wall, and the cell swells turgid — the wall holds, the pressure builds, and the whole leaf stiffens. That outward press, turgor pressure, is osmotic pressure doing structural work; it is why young seedlings stand though they contain no wood, and why a bunch of celery goes limp in the refrigerator the moment its bath turns isotonic to the leaking sap around it. Move the cell to an isotonic fluid and the traffic across the membrane balances: water crosses both ways at equal rates, the press falls away, and the cell hangs flaccid — alive, but no longer propped. Move it again to a strong salt or sugar bath and the census reverses: π outside now exceeds π inside, water streams out, and the living contents pull away from the wall and shrink — plasmolysis, the hypertonic verdict written in cells large enough to watch under a school microscope. The same three verdicts govern the red blood cell of the transfusion, the guard cells that open and close the leaf’s breathing pores, and the preserved foods of the pantry. What the census never changes is its currency: it always pays in water, always toward the higher osmotic pressure, and a cell’s only defences are to match the bath — as the drip does at 0.308 osmol/L — or to sit behind a wall strong enough to bear the press, as every healthy plant cell does.' },
    { kind: 'para', text: 'Once the census is owned, the kitchen and the garden read like worked examples. Raw mangoes shrivel in brine: the salt bath is far stronger than the fruit’s juice, the register is hypertonic, water flows out through every membrane in the tissue, and the slices leathern — the same drainage that has preserved fish, vegetables and lemons in salt for centuries, because a dewatered cell is a poor home for the microbes of spoilage. Wilted flowers revive in fresh water: tap water is hypotonic to petal and stem sap, water flows in, turgor returns, and the stems stand within the hour. The lettuce of the photograph performs the identical revival at the salad-crisper scale — crisp leaves are simply well-watered, turgid cells wearing their hypotonic bath proudly. Salt a snail and watch the opposite drama at slug scale; sugar a strawberry and watch it syrup — every preserve jar is a hypertonic census at work. The ladder figure above banks the whole census in one frame: the hypotonic bath with its inward arrows and swollen cell, the isotonic bath with balanced traffic and the 0.154 M, 0.308 osmol/L pill, the hypertonic bath with outward arrows and the shrunken remnant. Learn to read any situation by asking the one census question — where is π higher? — and the water’s direction follows without further ceremony. That single question, priced through the saline register, is also how medicine chooses its drips and how this chapter’s next lesson will price the corrections when particles split or pair.' },
    { kind: 'table', caption: 'the isotonic census banked: one comparison — π outside versus π inside — decides every fate, and the 0.154 M line at i = 2 (0.308 osmol/L) is the one the hospital walks', head: ['bath versus the cell', 'salt strength of the bath', 'π comparison', 'net water flow', 'the cell’s fate'], rows: [
      ['hypotonic', 'below 0.9% (m/v) NaCl', 'π(bath) < π(cell)', 'into the cell', 'swells — and may burst'],
      ['isotonic', '0.9% NaCl = 0.154 M', 'π(bath) = π(cell)', 'no net flow', 'holds its shape (normal saline)'],
      ['hypertonic', 'above 0.9% (m/v) NaCl', 'π(bath) > π(cell)', 'out of the cell', 'shrinks and crenates'],
    ] },
    { kind: 'heading', text: 'Reverse Osmosis and Desalination' },
    { kind: 'para', text: 'Osmosis runs one way on its own — toward the concentrated side — but it is not a law of nature that cannot be appealed. Push on the solution side with an applied pressure, and you add a hydraulic vote against the osmotic inflow. Raise the applied pressure to exactly π and the traffic balances: no net flow, the standoff of the osmometer. Push further — the register’s exact condition — and the flow REVERSES: applied pressure greater than π on the solution side drives pure solvent back through the membrane, from the solution toward the solvent, leaving the dissolved salt and everything else stranded on the pushing side. This is REVERSE OSMOSIS, and it is not filtration in the kitchen sense — the membrane passes solvent molecule by molecule under pressure; it does not strain out particles by pore size the way a sieve holds back pasta. The membrane of record is cellulose acetate: a polymer film whose passages admit water and reject the salt ions, tough enough to hold a working pressure many times π. The figure below stages the reversal in two panels: on the left, natural osmosis lifts the solution level above the solvent; on the right, a piston pressing with p > π squeezes pure solvent back across the same membrane. One law, two directions, decided by who applies the pressure. The direction rule of the whole lesson bends here — not because the membrane changed, but because the pressure ledger did: hydraulics outvotes osmosis whenever the applied push exceeds π, and the moment it relaxes, the natural drift resumes.' },
    { kind: 'para', text: 'The appeal of the reversed flow is the desalination register: seawater pressed against cellulose acetate membranes yields fresh water on the far side and a concentrated brine on the near side, turning the ocean into a municipal supply. The physics sets the energy bill with unusual honesty. Seawater is roughly a 0.6 M salt solution — nearly four times the 0.154 M isotonic line — so its osmotic pressure runs at several tens of bar, and the plant must push harder than that, continuously, to keep the flow reversed. Pressure, unlike heat, is a recoverable push: modern plants fit energy-recovery devices that hand the leaving brine’s pressure back to the incoming seawater, which is why reverse osmosis has become the dominant desalination technology worldwide rather than the older distillation routes that boil the ocean. The same reversal serves smaller registers: shipboard watermakers, emergency relief rigs, and the point-of-use cartridges that press household water through a cellulose acetate film for drinking. And the condition on the pressure is the same everywhere, quoted by the register verbatim: applied pressure greater than π on the solution side. Below π, no fresh water; at π, standoff; above π, product. This section also sits where the sloppiest examination answers live, because the flow reversal invites specific misconceptions — the callout below names three, and the quiz prices each. Between them stands the one sentence worth memorising whole: reverse osmosis is osmosis with the pressure ledger turned, nothing more and nothing less.' },
    { kind: 'figure', caption: 'the reverse-osmosis mirror: left, natural osmosis lifts the solution level across the membrane; right, a piston applying p > π on the solution side squeezes pure solvent back through the cellulose acetate film — the desalination register in two panels.', svg: fphys8C(720, 400, 'Reverse osmosis mirror: natural osmosis flows solvent toward the solution on the left; applied pressure greater than pi reverses the flow on the right through a cellulose acetate membrane', [
      t8c(360, 24, 'reverse osmosis — push harder than π and the flow turns round', 15, f8C.ink, 'middle', '700'),
      b8c(28, 44, 328, 250, f8C.white, f8C.sep, 6),
      t8c(192, 66, 'osmosis — the natural drift', 13, f8C.teal, 'middle', '700'),
      t8c(192, 104, 'solvent flows toward the solution', 11, f8C.teal, 'middle', '700'),
      b8c(62, 150, 128, 98, f8C.faint, f8C.faint, 0),
      b8c(194, 142, 128, 106, f8C.panel2, f8C.panel2, 0),
      l8c(60, 112, 60, 250, f8C.ink, 2),
      l8c(60, 250, 324, 250, f8C.ink, 2),
      l8c(324, 250, 324, 112, f8C.ink, 2),
      l8c(62, 150, 190, 150, f8C.teal, 1.5),
      l8c(194, 142, 322, 142, f8C.amber, 1.5),
      l8c(192, 112, 192, 250, f8C.red, 3.5),
      t8c(126, 166, 'pure solvent', 10.5, f8C.tealInk, 'middle', '700'),
      t8c(258, 160, 'solution', 10.5, f8C.amber, 'middle', '700'),
      a8c(120, 206, 178, 206, f8C.teal, 3),
      t8c(192, 268, 'semipermeable membrane', 10.5, f8C.red, 'middle', '700'),
      t8c(192, 292, 'π pulls water in — no push applied', 11.5, f8C.ink, 'middle'),
      b8c(372, 44, 320, 250, f8C.white, f8C.sep, 6),
      t8c(532, 66, 'reverse osmosis — pushed', 13, f8C.orange, 'middle', '700'),
      t8c(532, 104, 'pure solvent squeezed back out', 11, f8C.orange, 'middle', '700'),
      b8c(398, 138, 132, 110, f8C.faint, f8C.faint, 0),
      b8c(534, 150, 132, 98, f8C.panel2, f8C.panel2, 0),
      l8c(396, 112, 396, 250, f8C.ink, 2),
      l8c(396, 250, 668, 250, f8C.ink, 2),
      l8c(668, 250, 668, 112, f8C.ink, 2),
      l8c(398, 138, 530, 138, f8C.teal, 1.5),
      l8c(534, 150, 666, 150, f8C.amber, 1.5),
      l8c(532, 112, 532, 250, f8C.red, 3.5),
      t8c(464, 156, 'solvent', 10.5, f8C.tealInk, 'middle', '700'),
      t8c(600, 166, 'solution', 10.5, f8C.amber, 'middle', '700'),
      b8c(534, 120, 132, 16, f8C.amber, f8C.orange, 3),
      a8c(600, 92, 600, 114, f8C.orange, 3),
      t8c(600, 84, 'applied p > π', 12, f8C.orange, 'middle', '700'),
      a8c(600, 206, 546, 206, f8C.orange, 3),
      t8c(532, 268, 'cellulose acetate membrane', 10.5, f8C.red, 'middle', '700'),
      t8c(532, 292, 'the flow runs solution → solvent', 11.5, f8C.ink, 'middle'),
      b8c(120, 312, 480, 40, f8C.panel2, f8C.orange, 6),
      t8c(360, 328, 'the workhorse: cellulose acetate — seawater in, fresh water out', 12, f8C.ink, 'middle', '700'),
      b8c(28, 360, 664, 34, f8C.panel, f8C.teal, 6),
      t8c(360, 382, 'reverse osmosis: applied p > π on the solution side — the desalination register', 12, f8C.ink, 'middle', '700'),
    ]) },
    { kind: 'callout', tone: 'warn', title: 'Three slips the reversal invites', text: 'Slip one: calling reverse osmosis filtration — the membrane passes solvent molecule by molecule under pressure; it does not strain particles by pore size. Slip two: stating the condition loosely — the register’s condition is exact: applied pressure GREATER than π on the solution side; at exactly π there is no net flow and nothing reverses. Slip three: heating — reverse osmosis is a pressure register, not a temperature one; no bath is boiled, and the cellulose acetate membrane does its work cold. A fourth slip from the census deserves a replay: forgetting i = 2 prices normal saline at 0.154 osmol/L instead of 0.308 — half the isotonic line, a hypotonic drip in normal clothing. Every one of these slips is priced in the quiz below.' },
    { kind: 'heading', text: 'The Osmotic Ledger Sealed' },
    { kind: 'para', text: 'Seal the lesson as one card. The phenomenon: osmosis is the net flow of solvent through a semipermeable membrane toward the solution of higher osmotic pressure — solvent passes, solute cannot. The instrument: the osmometer, whose equilibrium column prices π as the pressure that just stops the flow. The law: van ’t Hoff’s πV = nRT, in concentration form π = cRT, with R = 0.083 L bar mol⁻¹ K⁻¹ in the bar register and 0.0821 L atm mol⁻¹ K⁻¹ in the atm cousin, ratio 1.01325; at 300 K the divisor RT prices to 24.9 L bar mol⁻¹. The walk: M₂ = w₂RT/(πV), run unrounded to the end — the protein register prints n = 2.064 × 10⁻⁵ mol and M₂ = 61,039 g/mol from 1.26 g in 200 cm³ at π = 2.57 × 10⁻³ bar, with the printed 61,022 named honestly as intermediate rounding; the polymer register prints M₂ = 10,000 g/mol from 0.500 g in 250 mL at π = 4.98 × 10⁻³ bar. The census: hypotonic, isotonic, hypertonic, read by one question — where is π higher? — with the isotonic line priced at 0.9% (m/v) NaCl = 9/58.44 = 0.154 M and 0.308 osmol/L at i = 2. The reversal: applied pressure greater than π on the solution side, through cellulose acetate — the desalination register. The advantages: large even when dilute, room temperature, molarity suffices. Eleven lines; the whole lesson recites in under a minute.' },
    { kind: 'para', text: 'One number in this lesson has been deliberately under-explained: the factor i. The saline walk multiplied by 2 because NaCl delivers two particles per formula unit, and the comparison priced in the exercises repeats the same doubling — 2.49 bar against 4.98 bar at equal molarity. But solutes do more than split. Some associate: benzoic acid in benzene pairs up into dimers, halving the particle count; others dissociate fully or partially, multiplying it. The van ’t Hoff factor i — named for the same chemist as the law — is the correction that converts the ideal particle census of this lesson into the real particle census of any solute in any solvent, and it is the entire business of the next lesson, the abnormal register. There the walks of this lesson return with i wearing measured values: molar masses that come out too small when particles split, too large when they pair, and the arithmetic that recovers the true picture. The osmotic law itself carries over untouched — π = icRT is the same line with the factor seated — and so does the molar-mass walk, now carrying a correction term. Nothing new is needed; only honesty about what counts as a particle. That is the right frame to carry forward: colligative properties count particles, this lesson built the counting instrument, and the next lesson audits what the particles actually did.' },
    { kind: 'para', text: 'Return, finally, to the glass on the counter. The lettuce stood wilted because its cells had lost water to the air; it stands crisp because a bath hypotonic to its sap fed water back through membranes too narrow to leak a single sugar molecule. Nothing in the glass knew about botany. A difference in osmotic pressure existed, a membrane offered one road, and physics drove the traffic — the same physics that hangs a hospital’s saline drip at 0.9 percent, that wrinkles a mango in brine, that lifts a thistle funnel’s column to its equilibrium height, that prices a protein’s molar mass from a reading of 2.57 × 10⁻³ bar, and that squeezes fresh water out of the sea whenever a plant pushes harder than π. Small cause, wide reach: one equation, πV = nRT; one direction rule; one census. The macromolecule register this lesson opened — proteins priced politely at bench temperature, polymers weighed without boiling — is the working chemist’s daily instrument, and the salad-crisper revival is its most public demonstration. Carry the direction rule, the divisor 24.9 at 300 K, the saline line at 0.154 M and 0.308 osmol/L, and the reversal condition p > π; the quiz below collects them, the exercises walk them, and the next lesson teaches the particles to misbehave — gently, the way every good register does, one counted particle at a time.' },
    { kind: 'callout', tone: 'exam', title: 'How examiners ask osmosis', text: 'Costume one: the molar-mass walk — protein or polymer data, three given quantities and R, and the expectation that you convert the volume to litres, price RT, take n = πV/(RT), and convert unrounded to M₂; the 61,039-versus-61,022 reconciliation is a favourite honesty probe. Costume two: the saline arithmetic — 0.9% (m/v) to molarity to osmolarity, with the i = 2 doubling either marked or missed. Costume three: the census one-liners — name hypotonic, isotonic or hypertonic from a bath description, or predict a cell’s fate. Costume four: the reversal condition — state p > π on the solution side and name cellulose acetate. Every costume is rehearsed in the quiz and exercises below with the register’s own numbers.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'Osmosis is best defined as the net movement of…',
        options: ['solute particles through a membrane toward the purer solvent', 'solvent molecules through a semipermeable membrane toward the solution of higher osmotic pressure', 'solvent and solute together through any porous wall', 'water up a narrow tube by capillary action'],
        answer: 1,
        explain: 'Osmosis is solvent-only net flow through a semipermeable membrane, and the direction is toward the more concentrated solution — the one with the higher π (option B). Option A has both the traveller and the direction wrong: solute stays put and the flow runs toward the impure side. Option C erases the membrane’s selectivity, which is the whole mechanism, and option D is capillarity — a surface-tension effect with no membrane and no solute at all.' },
      { q: 'At 300 K, a 0.1 M sucrose solution and a 0.1 M NaCl solution are compared. Their osmotic pressures are…',
        options: ['equal — π depends only on the molarity', 'sucrose the higher — big molecules press harder on the membrane', 'both effectively zero — sucrose does not ionise', 'NaCl the higher — i = 2 doubles the particle count, giving π = 4.98 bar against 2.49 bar'],
        answer: 3,
        explain: 'π = icRT counts particles: sucrose keeps i = 1 and reads 0.1 × 0.083 × 300 = 2.49 bar, while NaCl dissociates into two particles and doubles the pressure to 4.98 bar (option D). Option A ignores dissociation entirely; option B inverts the colligative logic — particle identity never enters, only particle count; option C confuses ionisation with existence, for neutral sucrose still counts one particle per molecule and presses with 2.49 bar.' },
      { q: 'Osmometry is the method of record for a protein’s molar mass chiefly because…',
        options: ['it requires boiling the solution to develop a measurable pressure', 'π is large even for dilute solutions, the measurement runs at room temperature, and molarity (not molality) suffices', 'it needs molality, so the solvent mass must be weighed', 'it works only for electrolytes, which give the largest signals'],
        answer: 1,
        explain: 'The register states the advantages verbatim: large magnitude even for dilute solutions, measurement at room temperature, and molarity sufficing — exactly the combination that biomolecules unstable at heat and polymers of poor solubility require (option B). Option A is backwards, for no heating occurs anywhere in the walk; option C describes the molality demand of the elevation and depression methods that osmometry avoids; option D excludes the very clients it should serve, since proteins are non-electrolytes.' },
      { q: 'Normal saline — 0.9% (m/v) NaCl — has which molarity and osmolarity?',
        options: ['9/58.44 = 0.154 M, and 0.308 osmol/L at i = 2', '0.9 M, and 1.8 osmol/L at i = 2', '0.308 M, and 0.154 osmol/L at i = 2', '0.0154 M, and 0.0308 osmol/L at i = 2'],
        answer: 0,
        explain: '0.9% (m/v) means 9 g of NaCl per litre of solution: 9/58.44 = 0.154 M, and dissociation doubles the particle count to 0.154 × 2 = 0.308 osmol/L — the blood-cell isotonic line (option A). Option B misreads percent (m/v) as molarity; option C swaps the two numbers; option D slips a factor of ten in the grams-to-moles step. Missing the i = 2 doubling anywhere prices the drip hypotonic — half the isotonic line.' },
      { q: 'Reverse osmosis begins when…',
        options: ['a pressure less than π is applied to the pure-solvent side', 'the semipermeable membrane is removed and the solution boils', 'an applied pressure greater than π on the solution side drives solvent back through a cellulose acetate membrane', 'the solution is chilled until its freezing point rises'],
        answer: 2,
        explain: 'The register’s condition is exact: applied pressure greater than π on the solution side reverses the flow, and cellulose acetate is the membrane of record (option C). Option A states a push too weak and on the wrong side — the solution side carries the push; option B removes the very boundary osmosis needs; option D garbs the process in the freezing register, which involves no applied push and no reversal at all.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Define osmosis in one sentence, name the membrane property that makes it possible, and state the direction in which the solvent always net-flows.',
          solution: ['Split the definition: osmosis is the NET flow of SOLVENT molecules through a semipermeable membrane — the solute never travels.', 'Name the gatekeeper: semipermeability — passages small enough to admit water molecules but too small for the dissolved particles; cellophane, parchment and cell membranes all show it.', 'Fix the direction: solvent net-flows toward the solution of HIGHER osmotic pressure — toward the more concentrated side, never toward the purer solvent.', 'Check against the register: wilted flowers stand up in fresh water (hypotonic bath — flow inward) and raw mangoes shrivel in brine (hypertonic bath — flow outward).', 'Hence: one sentence — osmosis is solvent-only net flow through a semipermeable membrane toward the more concentrated solution, driven by the π difference.'],
          answer: 'osmosis = the net flow of solvent through a semipermeable membrane toward the solution of higher osmotic pressure (the more concentrated side)' },
        { q: 'A 0.500 g sample of an unknown polymer is dissolved to make 250 mL of solution; at 300 K the osmotic pressure reads 4.98 × 10⁻³ bar. Compute the polymer’s molar mass (R = 0.083 L bar mol⁻¹ K⁻¹).',
          solution: ['Convert the volume first: 250 mL = 0.250 L — R carries litres, so the walk opens with the unit conversion.', 'Price the thermal divisor: RT = 0.083 × 300 = 24.9 L bar mol⁻¹ — the same 24.9 the protein walk divides by at this bench temperature.', 'Take the moles: n = πV/(RT) = (4.98 × 10⁻³ × 0.250)/24.9 = 1.245 × 10⁻³/24.9 = 5.00 × 10⁻⁵ mol.', 'Convert to molar mass: M₂ = w₂RT/(πV) = (0.500 × 24.9)/(4.98 × 10⁻³ × 0.250) = 12.45/(1.245 × 10⁻³) = 10,000 g/mol.', 'Check the register: 10,000 g/mol is polymer territory — a freezing-point walk would have sought a few ten-thousandths of a kelvin; osmometry read it loudly at bench temperature.'],
          answer: 'n = 5.00 × 10⁻⁵ mol; M₂ = 0.500/n = 10,000 g/mol',
          figures: [{ caption: 'the polymer walk banked: πV/(RT) prices 5.00 × 10⁻⁵ mol from the 4.98 × 10⁻³ bar reading, and the convert prints M₂ = 10,000 g/mol — the divisor 24.9 shared with the protein ladder.', svg: fphys8C(640, 322, 'The polymer walk: given data, divisor 24.9, moles 5.00 times ten to the minus five, molar mass 10,000 grams per mole', [
            t8c(320, 24, 'the polymer walk — πV = nRT, four moves', 15, f8C.ink, 'middle', '700'),
            b8c(40, 42, 560, 50, f8C.white, f8C.sep),
            t8c(320, 62, 'given: π = 4.98 × 10⁻³ bar · V = 250 mL = 0.250 L · T = 300 K · w₂ = 0.500 g', 12, f8C.ink, 'middle', '700'),
            a8c(320, 94, 320, 104, f8C.teal, 2),
            b8c(40, 106, 560, 48, f8C.white, f8C.sep),
            t8c(320, 126, 'divisor: RT = 0.083 × 300 = 24.9 L bar mol⁻¹', 12, f8C.ink, 'middle', '700'),
            a8c(320, 156, 320, 166, f8C.teal, 2),
            b8c(40, 168, 560, 56, f8C.white, f8C.sep),
            t8c(320, 190, 'moles: n = πV/(RT) = (4.98 × 10⁻³ × 0.250) / 24.9', 12, f8C.ink, 'middle', '700'),
            t8c(320, 212, 'n = 5.00 × 10⁻⁵ mol', 12, f8C.tealInk, 'middle', '700'),
            a8c(320, 226, 320, 236, f8C.teal, 2),
            b8c(40, 238, 560, 52, f8C.panel, f8C.teal, 6),
            t8c(320, 260, 'M₂ = w₂RT/(πV) = (0.500 × 24.9) / (4.98 × 10⁻³ × 0.250)', 12.5, f8C.ink, 'middle', '700'),
            t8c(320, 280, 'M₂ = 10,000 g/mol', 13, f8C.ink, 'middle', '700'),
            t8c(320, 308, 'a 10,000 g/mol polymer — near-invisible to freezing-point, loud in osmometry', 11.5, f8C.tealInk, 'middle'),
          ]) }] },
      ] },
      { level: 'L3', questions: [
        { q: 'Normal saline is 0.9% (m/v) NaCl — 9 g made up to one litre of solution. Compute its molarity (M(NaCl) = 58.44 g/mol), then its osmolarity at i = 2, and state why hospitals call this strength isotonic.',
          solution: ['Split the recipe: 0.9% (m/v) means 9 g of NaCl made up to one litre of solution — mass to volume, no densities invited.', 'Convert grams to moles: n = 9/58.44 = 0.154 mol in 1 L, so c = 0.154 M.', 'Count the particles: NaCl dissociates into Na⁺ and Cl⁻, so i = 2 and the osmolarity is 0.154 × 2 = 0.308 osmol/L.', 'Check against the census: 0.308 osmol/L outside matches the cell sap’s register — equal π, no net flow, the isotonic standoff.', 'Hence: the hospital line — 0.9% (m/v) NaCl = 0.154 M = 0.308 osmol/L, the strength drips hang at and cells forgive.'],
          answer: 'c = 9/58.44 = 0.154 M; osmolarity = 0.308 osmol/L (i = 2) — the blood-cell isotonic' },
        { q: 'Predict the osmotic pressure of 0.1 M sucrose (i = 1) and 0.1 M NaCl (i = 2) at 300 K with R = 0.083 L bar mol⁻¹ K⁻¹, and explain the ratio between the two readings.',
          solution: ['Write the law with the factor: π = icRT, where i counts particles per formula unit — sucrose stays whole (i = 1), NaCl splits (i = 2).', 'Take sucrose: π = 1 × 0.1 × 0.083 × 300 = 2.49 bar.', 'Take NaCl: π = 2 × 0.1 × 0.083 × 300 = 4.98 bar — the same c and T with the factor doubled.', 'Compare: 4.98/2.49 = 2 exactly — pressure tracks particle count one-for-one when molarity and temperature are held fixed.', 'Hence: osmotic pressure is a particle census, not a mass census — salts at equal molarity shout twice as loud as sugars.'],
          answer: 'π(sucrose) = 2.49 bar; π(NaCl) = 4.98 bar — same molarity, double the particles, double the pressure',
          figures: [{ caption: 'the sucrose-versus-salt bar walk at 300 K: equal molarities, unequal particles — sucrose (i = 1) prices 2.49 bar, NaCl (i = 2) prices 4.98 bar, exactly double.', svg: fphys8C(640, 330, 'Bar walk: sucrose 0.1 molar gives 2.49 bar, NaCl 0.1 molar gives 4.98 bar, double the pressure for double the particles', [
            t8c(320, 24, 'same molarity, different π — the i = 2 story', 15, f8C.ink, 'middle', '700'),
            l8c(60, 250, 580, 250, f8C.ink, 2),
            b8c(140, 160, 110, 90, f8C.faint, f8C.teal, 4),
            b8c(90, 126, 110, 26, f8C.panel, f8C.teal, 12),
            t8c(145, 143, '2.49 bar', 11.5, f8C.ink, 'middle', '700'),
            b8c(390, 70, 110, 180, f8C.panel2, f8C.orange, 4),
            b8c(340, 36, 110, 26, f8C.panel, f8C.orange, 12),
            t8c(395, 53, '4.98 bar', 11.5, f8C.ink, 'middle', '700'),
            t8c(195, 272, '0.1 M sucrose', 12, f8C.ink, 'middle', '700'),
            t8c(195, 290, 'i = 1 — one particle per unit', 10.5, f8C.tealInk, 'middle'),
            t8c(445, 272, '0.1 M NaCl', 12, f8C.ink, 'middle', '700'),
            t8c(445, 290, 'i = 2 — two particles per unit', 10.5, f8C.orange, 'middle'),
            t8c(320, 314, 'π = icRT — same c, same T: double the particles, double the pressure', 12, f8C.ink, 'middle', '700'),
          ]) }] },
      ] },
      { level: 'L5', questions: [
        { q: 'A 200 cm³ aqueous solution contains 1.26 g of a protein and shows π = 2.57 × 10⁻³ bar at 300 K (R = 0.083 L bar mol⁻¹ K⁻¹). Compute n and M₂ unrounded, then reconcile your value with a register that prints 61,022 g/mol.',
          solution: ['Set the register: π = 2.57 × 10⁻³ bar, V = 200 cm³ = 0.200 L, T = 300 K, w₂ = 1.26 g, R = 0.083 L bar mol⁻¹ K⁻¹.', 'Take the moles: n = πV/(RT) = (2.57 × 10⁻³ × 0.200)/(0.083 × 300) = 5.14 × 10⁻⁴/24.9 = 2.064 × 10⁻⁵ mol — carry every digit the arithmetic yields.', 'Convert unrounded: M₂ = w₂RT/(πV) = (1.26 × 24.9)/(2.57 × 10⁻³ × 0.200) = 31.374/(5.14 × 10⁻⁴) = 61,039 g/mol.', 'Reconcile the register: the printed 61,022 is the same walk stopped early — an intermediate (the moles or the numerator) was rounded before the final divide, shifting the last three digits at six-figure precision.', 'State the honesty rule: never re-round mid-walk; quote the end-of-chain value — 61,039 — and name intermediate rounding when a register disagrees in its tail figures.'],
          answer: 'n = 2.064 × 10⁻⁵ mol; M₂ = 61,039 g/mol — the register’s 61,022 is intermediate rounding, same chemistry' },
        { q: 'State the exact condition under which reverse osmosis operates and name the standard membrane material; then give the three advantages that make osmometry the method of record for biomolecules unstable at heat and polymers of poor solubility.',
          solution: ['State the law: reverse osmosis runs when the applied pressure on the solution side EXCEEDS the osmotic pressure — p > π — and not before; at exactly π the traffic merely stands off.', 'Name the hardware: cellulose acetate membranes — water passes under the push, salt ions are rejected; seawater in, fresh water out.', 'Give the three advantages: the magnitude of π is large even for dilute solutions; the measurement runs at room temperature; and molarity (not molality) suffices, so only the solution volume is needed.', 'Match to the clients: biomolecules unstable at heat cannot survive a boiling-point bath; polymers of poor solubility cannot spare the solvent mass molality demands — osmometry asks for neither.', 'Hence: one law serves both ends of the register — plants push harder than π to desalinate the sea, and macromolecule labs read π politely at bench temperature.'],
          answer: 'applied p > π on the solution side, through cellulose acetate; osmometry wins for macromolecules: large even when dilute, room temperature, molarity suffices' },
      ] },
    ] },
  ],
}

export const lessonFphys804: Lesson = {
  id: 'pchem-abnormal-register',
  number: '8.4',
  title: 'The Abnormal Register',
  concepts: [
    'when colligative data disagree: the abnormal molar mass',
    'dissociation multiplies particles: i greater than one',
    'association halves them: i less than one',
    'the van’t Hoff factor i: three equivalent definitions',
    'the dilution register: i climbs toward its ideal',
    'the weak-electrolyte read: i prices the degree of dissociation',
    'the modified colligative equations with i',
    'Ka priced from freezing data',
  ],
  objectives: [
    'Explain why colligative properties misreport molar masses whenever one formula unit does not travel as one particle, and state the register — i above one is dissociation, i below one is association, i at one is ideal — as the diagnostic that reads the particle census straight off the data.',
    'Define the van’t Hoff factor three ways — normal over abnormal molar mass, observed over calculated colligative property, moles of particles after over moles before — and show the three coats return one number, with the inversion law M2(abnormal) = M2(normal)/i as the translator between them.',
    'Walk the association register end to end on benzoic acid in benzene — the freezing walk reporting M2 = 241.98 g/mol against a formula mass of 122, i = 122/241.98 = 0.504, and the dimer census i = 1 - x/2 pricing x = 0.992, 99.2% associated.',
    'Convert factors into degrees with the general law alpha = (i - 1)/(n - 1), apply the modified equations DTb = i Kb m, DTf = i Kf m, pi = i (n2/V) R T and relative lowering = i × (n2/n1), and track the dilution register as i climbs monotonically toward its ideal n.',
    'Extract an acid constant from freezing data alone — the acetic chain i = 1.041, alpha = 0.041, Ka = 1.86 × 10⁻⁵ — and defend the rounding honesty and solvent logic that keep the three-link chain standing.',
  ],
  prerequisites: ['pchem-osmotic-pressure', 'pchem-acid-strength'],
  sources: ['ncert-class-12-solutions', 'openstax-chemistry-2e'],
  blocks: [
    { kind: 'heading', text: 'When the Ledger Disagrees' },
    { kind: 'para', text: 'The colligative ledger built over the last three lessons runs on one silent assumption: one dissolved formula unit, one dissolved particle. Glucose in water, urea in water, the polymer of the osmometer — each unit contributes exactly one particle to the count, and the depressions, elevations and osmotic pressures all priced out accordingly. This lesson is about what happens when the assumption breaks, because break it does, and the breakage announces itself the moment real electrolytes and real molecular solvents are placed on the bench. Run the freezing walk of the previous lesson on aqueous sodium chloride and the depression comes out nearly double what the molality predicts; run it on benzoic acid in benzene and it comes out nearly half. The formula masses, the solvent masses and the cryoscopic constants are all correct — the ledger itself is miscounting particles, and it says so out loud. Chemists call the resulting molar mass ABNORMAL: the number the colligative arithmetic reports when the solution holds more particles per formula unit than the formula admits (dissociation) or fewer (association). The photograph below catches the microscopic event behind the larger register: a salt crystal dissolving, its edges visibly retreating as formula units leave the lattice not as intact pairs but as separate ions, each one an independent body in the count. Every ion that leaves the face multiplies the ledger; every dimer that forms in benzene divides it. The van’t Hoff factor i — this lesson’s central character — is the single number that prices the multiplication or the division, and once it is in hand the whole colligative machine runs again, corrected. Build i from three equivalent definitions, walk it through the classic association and weak-electrolyte cases, watch it climb with dilution, and then write it into every colligative equation.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-8-4-electrolyte.webp', alt: 'A single faceted salt crystal half submerged in clear still water, a soft haze of dissolved particles dispersing outward from its faces in concentric gradients under cool studio light', caption: 'dissociation at the crystal face: one formula unit leaves the lattice as several independent ions — the particle multiplication that makes i exceed one.' },
    { kind: 'para', text: 'The miscount follows from what colligative properties actually sense. The entropy-driven effects — vapour-pressure lowering, boiling elevation, freezing depression, osmotic pressure — are blind to what the particles ARE and sighted only to how MANY there are. A molality computed from the formula unit counts formula units; the property counts particles; when those two numbers differ, every quantity derived from the property is skewed by exactly their ratio. The skew lands on the molar mass first: the freezing walk of the previous lesson computes Kf × w2 × 1000/(DTf × w1), and if the observed depression is double the ideal, the computed molar mass comes out half the true one — the ledger reports the mass PER PARTICLE, and when one formula unit has become two particles, each particle carries half the mass. This is the abnormal molar mass, and the correction that converts it back is the cleanest inversion in the chapter: M2(abnormal) = M2(normal)/i. Quote the law exactly as the register states it — the abnormal molar mass is the normal molar mass divided by the van’t Hoff factor — and notice what it does in both directions. Benzoic acid in benzene reports 241.98 g/mol against a formula mass of 122; the inversion law reads i = 122/241.98 = 0.504 and accuses the solute of dimerisation. Aqueous KCl reports a molar mass near half its formula mass; the same law reads i near 2 and accuses it of splitting. One division, two accusations, both correct — the inversion law is the register’s translator, turning an abnormal mass into a particle count and back again.' },
    { kind: 'para', text: 'The register has exactly three states, and the value of i names the state. When i EXCEEDS one, the solute dissociates: formula units have split, the particle count has multiplied, and the colligative effects run larger than the ideal walk predicts. Aqueous KCl is the textbook case — one formula unit becomes one cation plus one anion, two particles, and measured registers price it just under 2 at ordinary concentrations. When i FALLS BELOW one, the solute associates: molecules have joined, the count has shrunk, and the colligative effects run smaller than predicted. Ethanoic acid in benzene is the classic — the carboxylic acids hydrogen-bond into pairs, two molecules ride as one dimer, and the register reads about 0.5, the dimer’s signature. When i EQUALS one the ledger is ideal: one particle per unit, nothing to correct — the state every non-electrolyte walk of the previous lessons silently assumed. The photograph’s salt crystal tells the dissociation half of the story at the particle scale: at the crystal face, water molecules pry the lattice apart and the escaping units leave as independent ions, not as intact salt pairs — each escapee enlarging the particle count the freezing ledger will later bill. The two directions are not symmetric curiosities; they are the fingerprints of two different chemistries. Association belongs to the nonpolar-solvent world, where polar molecules cling to their own kind; dissociation belongs to the polar-solvent world, where ion-solvent attractions outbid the ion-ion ones. Read i first, name the chemistry second — that order is the habit this lesson drills.' },
    { kind: 'callout', tone: 'insight', title: 'One factor, every equation', text: 'Measure ONE colligative property on a solution whose ideal walk you can compute, divide the observed by the calculated, and you hold i — the particle count per formula unit. That single number then corrects every other colligative prediction for the same solution: multiply the ideal depression, the ideal elevation, the ideal osmotic pressure, the ideal vapour lowering, each by the same i. Nothing else about the solute needs to be known — not its identity, not its charge pattern, only the ratio. This is why examiners love the factor: it converts one measurement into a whole solution’s worth of corrected arithmetic, and it converts one honest walk into a check on every other.' },
    { kind: 'heading', text: 'The van’t Hoff Factor: Three Definitions' },
    { kind: 'para', text: 'The factor is defined three ways, and the register quotes them as one law. DEFINITION ONE, the mass route: i = normal molar mass / abnormal molar mass — the ratio of the formula mass the chemist knows to the molar mass the colligative walk reports. This is the inversion law of the opening section, read as a definition. DEFINITION TWO, the property route: i = observed colligative property / calculated colligative property — the observed depression, elevation, osmotic pressure or vapour lowering divided by what an ideal solute of the same molality would show. This is the definition the numeric walks use, because it needs no molar mass at all, only two depressions. DEFINITION THREE, the particle route: i = total moles of particles after association/dissociation / moles before — the ratio of the actual particle census to the formula-unit census. This is the definition that explains the other two: the abnormal molar mass is small (or large) precisely BECAUSE the particle count has moved, and the property is off precisely BY the amount the particle count has moved. Three routes, one number — and the equivalence is itself a check. Compute i by any two routes on the same data and they must agree; the benzoic walk later in this lesson lands on 0.504 by the mass route, and the particle census of its dimer equilibrium independently returns the same 0.504. When a worked answer prices i by one route only, the other two routes remain as free verification.' },
    { kind: 'para', text: 'The figure below sets the two directions of the register side by side as a mirror. On the left, dissociation: one formula unit MX enters the solvent and leaves as two independent particles, M⁺ and X⁻ — the arrows carry the count upward, and the badge prices the consequence, i greater than one, climbing from the ideal toward 2 as the splitting approaches completion. Aqueous KCl sits in this panel’s register. On the right, association: two ethanoic-acid molecules find each other in benzene and ride as one hydrogen-bonded dimer — the arrows carry the count downward, the badge prices i less than one, falling from the ideal toward 0.5 as the pairing approaches completeness. In the middle stands the ideal itself: i = 1, the state the previous lessons computed in, one particle per formula unit, no correction owed. The mirror is worth a long look because most examination errors in this topic are mirror errors — a student prices i correctly but reads the register backwards, calling 0.504 a dissociation or 1.87 an association. The count tells the story and the value confirms it: splitting makes MORE particles, so the property grows and the abnormal molar mass shrinks below the normal one; joining makes FEWER, so the property shrinks and the abnormal molar mass rises above the normal one. Direction first, number second, register third — the figure fixes that order in a single glance.' },
    { kind: 'figure', caption: 'the particle-count mirror: left, dissociation — one MX unit leaves the solvent as two free ions, the census climbs, i > 1 toward the ceiling n; right, association — two acid molecules weld into one dimer, the census falls, i < 1 toward 0.5; between them the ideal spine i = 1, where no correction is owed.', svg: fphys8D(680, 400, 'The particle count mirror: one formula unit splitting into two ions with i above one, two acid molecules joining into a dimer with i below one, and the ideal i equals one between them', [
      t8d(340, 26, 'the particle-count mirror — one counting factor, two directions', 15, f8D.ink, 'middle', '700'),
      b8d(28, 44, 272, 258, f8D.white, f8D.sep, 6),
      t8d(164, 68, 'dissociation — i above one', 13, f8D.tealInk, 'middle', '700'),
      c8d(58, 96, 16, f8D.panel, f8D.amber, 2), t8d(58, 101, 'i &gt; 1', 11.5, f8D.ink, 'middle', '700'),
      a8d(64, 114, 78, 138, f8D.amber, 2.4),
      c8d(88, 150, 13, f8D.faint, f8D.ink, 1.5), t8d(88, 154.5, 'M⁺', 10.5, f8D.ink),
      c8d(112, 150, 13, f8D.panel2, f8D.ink, 1.5), t8d(112, 154.5, 'X⁻', 10.5, f8D.ink),
      t8d(100, 180, 'one formula unit MX', 10.5, f8D.ink),
      a8d(128, 142, 188, 116, f8D.teal, 2.2), a8d(128, 158, 188, 184, f8D.teal, 2.2),
      c8d(216, 112, 13, f8D.faint, f8D.ink, 1.5), t8d(216, 116.5, 'M⁺', 10.5, f8D.ink),
      c8d(216, 190, 13, f8D.panel2, f8D.ink, 1.5), t8d(216, 194.5, 'X⁻', 10.5, f8D.ink),
      t8d(216, 222, 'two free ions', 10.5, f8D.tealInk),
      t8d(164, 248, 'one unit in, two particles out', 12, f8D.ink, 'middle', '700'),
      t8d(164, 268, 'i climbs from 1 toward 2', 12, f8D.tealInk, 'middle', '700'),
      t8d(164, 288, 'aqueous KCl: i near 2', 11.5, f8D.amber, 'middle'),
      b8d(304, 140, 72, 52, f8D.panel, f8D.teal, 8),
      t8d(340, 162, 'i = 1', 13, f8D.ink, 'middle', '700'),
      t8d(340, 180, 'the ideal', 10, f8D.tealInk, 'middle'),
      b8d(380, 44, 272, 258, f8D.white, f8D.sep, 6),
      t8d(516, 68, 'association — i below one', 13, f8D.orange, 'middle', '700'),
      c8d(622, 96, 16, f8D.panel, f8D.tealInk, 2), t8d(622, 101, 'i &lt; 1', 11.5, f8D.ink, 'middle', '700'),
      a8d(616, 114, 592, 136, f8D.tealInk, 2.4),
      c8d(440, 150, 12, f8D.faint, f8D.ink, 1.5), t8d(440, 154.5, 'HA', 10.5, f8D.ink),
      c8d(480, 150, 12, f8D.faint, f8D.ink, 1.5), t8d(480, 154.5, 'HA', 10.5, f8D.ink),
      t8d(460, 180, 'two acid molecules', 10.5, f8D.ink),
      a8d(496, 142, 548, 132, f8D.teal, 2.2), a8d(496, 158, 548, 168, f8D.teal, 2.2),
      c8d(576, 140, 12, f8D.panel2, f8D.ink, 1.5), c8d(576, 162, 12, f8D.panel2, f8D.ink, 1.5),
      t8d(576, 194, 'one dimer (HA)2', 10.5, f8D.tealInk),
      t8d(516, 248, 'two molecules in, one particle out', 12, f8D.ink, 'middle', '700'),
      t8d(516, 268, 'i falls from 1 toward 0.5', 12, f8D.orange, 'middle', '700'),
      t8d(516, 288, 'ethanoic acid in benzene: i ≈ 0.5', 11.5, f8D.amber, 'middle'),
      b8d(28, 318, 624, 56, f8D.panel, f8D.teal, 6),
      t8d(340, 340, 'i counts particles, not formula units — the whole abnormal register in one line', 12.5, f8D.ink, 'middle', '700'),
      t8d(340, 362, 'above one the solute splits · below one it joins · at one the ledger is ideal', 12, f8D.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Work the definitions once by hand and the equivalence stops being a claim and becomes a reflex. Take the dimer first: if a fraction of ethanoic molecules pair up, the particle census shrinks, so the observed depression shrinks with it — the property route reads i below one — while the mass route reports an abnormal molar mass ABOVE the formula mass, since each surviving particle now carries the mass of two molecules. Divide normal by abnormal and the same i reappears. Take the salt next: each formula unit that splits doubles its contribution, the property route reads i above one, and the abnormal molar mass falls below the formula mass. The number n of particles per formula unit sets the CEILING of the register: complete dissociation drives i all the way to n, so a three-ion electrolyte — an A2B salt releasing one doubly charged cation and two anions — can climb to 3.00, as this lesson’s worked world will show. Incompleteness parks i between 1 and n, and that parking distance is not noise but information: from it the degree of dissociation can be priced, by the general law alpha = (i - 1)/(n - 1), which the weak-electrolyte section will derive and exploit. Association has its own arithmetic — for dimerisation the register reads i = 1 - x/2, so the degree of association x follows from i directly. Every line of this paragraph is one small algebraic move away from the definitions; none of it is memorisation, and every examination question in the register is one of those moves performed slowly.' },
    { kind: 'callout', tone: 'historical', title: 'The factor that settled a 1901 argument', text: 'The abnormal register has one of the great origin stories in physical chemistry. Jacobus Henricus van’t Hoff, studying osmotic pressure through the 1880s, found his dilute-solution laws matching the gas laws beautifully for sugar solutions — and failing by large, systematic factors for salts. He introduced the correction factor i in 1886-1887 as a purely empirical multiplier and confessed he could not explain it. Svante Arrhenius could: his 1887 theory of electrolytic dissociation proposed that salts split into ions IN SOLUTION, so one formula unit contributes more particles than its formula admits — exactly the census the factor was measuring. The two ideas locked together, ions became real, and van’t Hoff took the first Nobel Prize in Chemistry in 1901 for the osmotic laws; Arrhenius took the 1903 prize for the dissociation theory. The i of this lesson is that argument, settled and compressed into one letter.' },
    { kind: 'heading', text: 'The Benzoic Dimer Walk' },
    { kind: 'para', text: 'Now the classic association walk, run slowly. Two grams of benzoic acid — formula mass 122 g/mol — are dissolved in 25 g of benzene, and the solution depresses benzene’s freezing point by 1.62 K; benzene’s cryoscopic constant is 4.9 K kg/mol. The ideal walk of the previous lesson knows nothing of dimers, so run it honestly: M2 = (Kf × w2 × 1000)/(DTf × w1) = (4.9 × 2 × 1000)/(1.62 × 25). The numerator is 9800 and the denominator 40.5, and the quotient is 241.98 g/mol — the ledger reports a molar mass nearly double the formula mass. Nothing is wrong with the arithmetic; the ledger is reporting the mass per PARTICLE, and the particles in benzene weigh two molecules each. The inversion law converts the accusation into a number: i = M2(normal)/M2(abnormal) = 122/241.98 = 0.504 — below one, the association register, almost exactly the dimer value of one-half. The figure below stacks the walk as a ladder: the data on the top rung, the abnormal molar mass 241.98 on the second, the factor 0.504 on the third, and on the bottom rung the census that explains them all. Note how clean the evidence is — benzene is nonpolar and cannot stabilise separated ions, but it also cannot offer the hydrogen-bond network that pure liquid carboxylic acids enjoy, so benzoic acid clings to itself instead, molecule to molecule, two at a time. The next paragraph derives the census behind the last rung.' },
    { kind: 'figure', caption: 'the benzoic dimer walk as a four-rung ladder: 2 g acid (M 122) in 25 g benzene with DTf = 1.62 K prices M2 = 241.98 g/mol; the inversion law gives i = 122/241.98 = 0.504; the dimer census x = 2(1 - i) lands on 0.992 — 99.2% associated.', svg: fphys8D(680, 430, 'The benzoic dimer walk ladder: data gives abnormal molar mass 241.98, inversion law gives i 0.504, dimer census gives 99.2 percent associated', [
      t8d(340, 26, 'the benzoic dimer walk — 122 → 241.98 → 0.504 → 99.2%', 15, f8D.ink, 'middle', '700'),
      b8d(40, 46, 600, 60, f8D.white, f8D.sep),
      t8d(340, 72, 'the data: 2 g benzoic acid (M 122) in 25 g benzene — DTf = 1.62 K · Kf = 4.9', 12.5, f8D.ink, 'middle', '700'),
      t8d(340, 94, 'an ideal solute would read M near 122 — the ledger is about to disagree', 11.5, f8D.tealInk, 'middle'),
      a8d(340, 108, 340, 124, f8D.amber, 2.4),
      b8d(40, 126, 600, 60, f8D.white, f8D.sep),
      t8d(340, 152, 'M2(abnormal) = (Kf × w2 × 1000)/(DTf × w1) = (4.9 × 2 × 1000)/(25 × 1.62) = 241.98 g/mol', 12.5, f8D.ink, 'middle', '700'),
      t8d(340, 174, 'nearly double the formula mass — as if two molecules ride as one particle', 11.5, f8D.tealInk, 'middle'),
      a8d(340, 188, 340, 204, f8D.amber, 2.4),
      b8d(40, 206, 600, 60, f8D.white, f8D.sep),
      t8d(340, 232, 'the inversion law: i = M2(normal)/M2(abnormal) = 122/241.98 = 0.504', 12.5, f8D.ink, 'middle', '700'),
      t8d(340, 254, 'below one — the association register lights up', 11.5, f8D.orange, 'middle'),
      a8d(340, 268, 340, 284, f8D.amber, 2.4),
      b8d(40, 286, 600, 60, f8D.white, f8D.sep),
      t8d(340, 312, 'the dimer census: 2 C6H5COOH ⇌ (C6H5COOH)2 · i = 1 - x/2 → x = 2(1 - 0.504) = 0.992', 12.5, f8D.ink, 'middle', '700'),
      t8d(340, 334, '99.2% associated — benzene swims with dimers, not single acid molecules', 11.5, f8D.tealInk, 'middle'),
      b8d(40, 358, 600, 50, f8D.panel, f8D.teal, 6),
      t8d(340, 380, 'one walk, four reads: 122 → 241.98 → i = 0.504 → 99.2% associated', 13, f8D.ink, 'middle', '700'),
      t8d(340, 400, 'the colligative ledger counted particles, and the particles had joined forces', 12, f8D.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The bottom rung of the ladder deserves its own paragraph, because it converts i into a percentage. In benzene, benzoic acid rides the reversible dimerisation 2 C6H5COOH ⇌ (C6H5COOH)2 — two carboxylic acid molecules pairing through a pair of hydrogen bonds into one neutral dimer. Census the particles: suppose a fraction x of the acid molecules has found a partner. For every TWO molecules that associate, the count drops by ONE — two riders become one vehicle. Starting from one mole of molecules, x moles have paired into x/2 moles of dimers, leaving (1 - x) moles of single molecules, for a total census of (1 - x) + x/2 = 1 - x/2 moles of particles. That census over the original count IS the third definition of i, so i = 1 - x/2, and the degree of association follows: x = 2(1 - i) = 2(1 - 0.504) = 0.992. Read that as chemistry: 99.2% of the benzoic acid molecules in this solution travel as dimers — the association is nearly complete, which is why the register lands so close to the dimer floor of 0.5. The same algebra runs in reverse for examinations: given i, quote x; given x, quote i. And the census logic generalises — any association pattern is a particle count, any particle count is a ratio, and any ratio is i by the third definition. Derive the census fresh each time and the formula can never be misapplied.' },
    { kind: 'callout', tone: 'warn', title: 'Four slips in the abnormal register', text: 'Slip one: reading the register backwards — i above one is DISSOCIATION, i below one is ASSOCIATION; answers that swap them are self-refuting, since a dimer cannot make the solution freeze lower than ideal. Slip two: applying alpha = i - 1 to every electrolyte — the shortcut is legal only when n = 2; for n = 3 the divisor is (n - 1) = 2, and skipping it doubles alpha. Slip three: multiplying the molality itself by i — the factor corrects the colligative PROPERTY, never the concentration bookkeeping; the molality stays the formula-unit count it always was. Slip four: quoting i = n as exact — the dilution register ahead shows every real solute parking BELOW its ideal until dilution sets in. Name the register, check the divisor, correct the property, respect the ceiling: four checks, no slips.' },
    { kind: 'heading', text: 'The Weak-Electrolyte Read' },
    { kind: 'para', text: 'Dissociation now, in its gentlest and most examinable form: the weak electrolyte. Dissolve 0.6 mL of ethanoic (acetic) acid — density 1.06 g/mL — in one litre of water, which is one kilogram, and census before computing: the mass taken is 0.6 × 1.06 = 0.636 g, the moles are 0.636/60 = 0.0106 mol, and the molality is therefore 0.0106 mol/kg. The ideal walk predicts a freezing depression of Kf × m = 1.86 × 0.0106 = 0.0197 K — about two hundredths of a kelvin, a measurement demanding real care. The observed depression is 0.0205 K: larger than ideal, so the solute is splitting, but only slightly. Price the factor by the property route: i = observed/calculated = 0.0205/0.0197 = 1.041. Acetic acid in water parts into CH3COO⁻ and H⁺ — a two-particle event, n = 2 — so the shortcut alpha = i - 1 applies, and the register prices alpha = 0.041. The read is exquisite: 4.1% of the acid molecules have ionised, and 95.9% hold their protons — a weak electrolyte caught in the act by a thermometer. This is the weak-electrolyte register: i barely above one, alpha small, the depression only hundredths of a kelvin different from ideal. Strong electrolytes like the KCl of the register price i near their ceiling; weak ones like this park i just above the floor. The size of the excess over one — not the size of i itself — is the information, and the derivation below converts that excess into an acid strength.' },
    { kind: 'derivation', title: 'From i to alpha to Ka: the weak-electrolyte chain', statement: 'The freezing ledger prices i; the factor prices the degree of dissociation alpha; and alpha prices the ionisation constant Ka. Three moves turn a thermometer reading into an equilibrium constant — the chain this derivation runs on the acetic register.', steps: [
      { label: 'Price the factor from the two depressions', explanation: 'The property route needs only the observed depression divided by the ideal one — both already computed on the register above.', formula: 'i = \\frac{\\text{observed}}{\\text{calculated}} = \\frac{0.0205}{0.0197} = 1.041' },
      { label: 'Convert the factor to a degree of dissociation', explanation: 'Acetic acid splits into two particles, so n = 2 and the general law collapses to the shortcut alpha = i - 1.', formula: '\\alpha = \\frac{i - 1}{n - 1} = \\frac{1.041 - 1}{2 - 1} = 0.041' },
      { label: 'Census the equilibrium concentrations', explanation: 'Of c = 0.0106 mol per kilogram of water, a fraction alpha has split; the two ions appear in equal numbers and the un-ionised acid holds the rest.', formula: '[H^{+}] = [CH_{3}COO^{-}] = c\\alpha, \\quad [CH_{3}COOH] = c(1 - \\alpha)' },
      { label: 'Write Ka from the ionic census', explanation: 'The ionisation constant is the product of the ion concentrations over the un-ionised acid — one alpha cancels between numerator and denominator.', formula: 'K_{a} = \\frac{(c\\alpha)(c\\alpha)}{c(1 - \\alpha)} = \\frac{c\\alpha^{2}}{1 - \\alpha}' },
      { label: 'Evaluate on the acetic register', explanation: 'Substitute c = 0.0106 and alpha = 0.041: the numerator squares the ion concentration, the denominator keeps 95.9% of c, and the constant lands on the acetic value.', formula: 'K_{a} = \\frac{(0.0106 \\times 0.041)^{2}}{0.0106 \\times 0.959} = 1.86 \\times 10^{-5}' },
    ], result: 'Ka = 1.86e-5 — the acetic register priced from freezing data alone: i = 1.041, alpha = 0.041 (4.1% dissociated), and an equilibrium constant a colligative thermometer could see.' },
    { kind: 'para', text: 'The verdict deserves comparison with an independent witness. The acid-strength lesson prices ethanoic acid’s Ka from pH and conductivity measurements, and its register carries the same 1.86 × 10⁻⁵ — a freezing-point experiment on a dilute solution has priced an equilibrium constant to three significant figures using nothing but a thermometer and the particle census. Pause on what happened: colligative properties are supposed to be the least chemically discriminating instruments in the book, blind to identity and sighted only to number — yet because ionisation is precisely a change in NUMBER, the blind instrument sees it perfectly. The chain i → alpha → Ka turns a counting anomaly into acid strength. Two honest caveats keep the method safe. First, the depressions here are hundredths of a kelvin; at such scales the measurement error is a real share of the signal, which is one reason the osmotic-pressure lesson called its instrument the best of the four — osmotic pressures stay large and readable at the dilutions where weak-electrolyte work happens. Second, the chain assumes the only particle event is ionisation; in water at these dilutions that assumption is excellent, in benzene it would be nonsense, since association would masquerade as a negative alpha. Solvent choice is part of the arithmetic, as the benzoic walk already proved — the same acid that dissociates feebly in water dimerises almost totally in benzene, and i alone tells you which world you are in.' },
    { kind: 'para', text: 'The general law behind the shortcut is worth writing once, cleanly. When one formula unit can release n particles, the degree of dissociation alpha and the factor are locked by alpha = (i - 1)/(n - 1) — the excess of i over its floor, divided by the excess of n over the same floor. The acetic walk used the n = 2 collapse; a three-ion electrolyte must keep the divisor. This lesson’s worked world supplies the case: 1.20 g of a solute of molar mass 90 in 100 g of water depresses the freezing point by 0.744 K — and the exercise walk ahead prices i = 3.00 exactly, the ceiling. With n = 3 and i = 3.00, alpha = (3.00 - 1)/(3 - 1) = 1: dissociation complete, every formula unit riding as three free particles, an A2B-type pattern of one doubly charged cation and two anions. Park i anywhere between 1 and 3 and the same law prices alpha — i = 2.32, the K2SO4 register at 0.1 m, converts to alpha = 0.66, two-thirds split. One more mechanism can hold i below its ceiling even at high alpha: ION PAIRING, the transient re-binding of a free cation and anion into a neutral couple that the census counts as one particle. It is strongest where the charges are largest and closest — which is why the magnesium sulfate row of the coming dilution register sits so far below its ideal, and why dilution, which separates the pairs, is its cure.' },
    { kind: 'heading', text: 'The Dilution Register' },
    { kind: 'para', text: 'Because i depends on how hard the particles pull on each other, it cannot be a constant of the solute — it must be a state of the SOLUTION, and the state that matters most is dilution. The register banked below is the chapter’s Table 1.4, quoted whole, and its message is monotone: as molality falls from 0.1 through 0.01 to 0.001, every solute’s i climbs toward its ideal. NaCl rises 1.87 → 1.94 → 1.97; KCl rises 1.85 → 1.94 → 1.98; both closing on the two-particle ideal of 2.00. K2SO4 rises 2.32 → 2.70 → 2.84, closing on its three-particle ideal of 3.00. And MgSO4 rises 1.21 → 1.53 → 1.82 — the most dramatic climb in the table, and the honest portrait of ion pairing: a doubly charged cation and a doubly charged anion at 0.1 m hold each other so tightly that a large share of the formula units ride as pairs, while at 0.001 m the same ions have drifted apart and the register recovers toward 2.00. The physics is the interionic attraction of the electrochemistry chapters in miniature: crowded ions screen each other and travel as couples; dilute ions are strangers and travel alone. The figure below draws the four registers as curves against molality — every one climbing, none quite touching its dashed ideal line, the ideal approached as a limit rather than a destination.' },
    { kind: 'figure', caption: 'the dilution register drawn from Table 1.4: NaCl, KCl, MgSO4 and K2SO4 climb monotonically toward their ideals (2.00, 2.00, 2.00, 3.00) as the molality falls from 0.1 to 0.001 — ion pairing fades, and the particle census approaches the formula promise.', svg: fphys8D(680, 440, 'The dilution register: four curves for NaCl, KCl, MgSO4 and K2SO4 climbing toward dashed ideal lines at 2.00 and 3.00 as molality falls from 0.1 to 0.001', [
      t8d(340, 26, 'the dilution register — i climbs toward its ideal as the solution thins', 15, f8D.ink, 'middle', '700'),
      b8d(70, 50, 540, 300, f8D.white, f8D.sep, 4),
      l8d(110, 62, 110, 340, f8D.ink, 1.5), l8d(110, 340, 600, 340, f8D.ink, 1.5),
      t8d(84, 58, 'i', 13, f8D.ink, 'middle', '700'),
      l8d(104, 260, 110, 260, f8D.ink, 1.2), l8d(104, 180, 110, 180, f8D.ink, 1.2), l8d(104, 100, 110, 100, f8D.ink, 1.2),
      t8d(98, 264, '1', 11.5, f8D.ink, 'end'), t8d(98, 184, '2', 11.5, f8D.ink, 'end'), t8d(98, 104, '3', 11.5, f8D.ink, 'end'),
      l8d(190, 336, 190, 340, f8D.ink, 1.2), l8d(360, 336, 360, 340, f8D.ink, 1.2), l8d(530, 336, 530, 340, f8D.ink, 1.2),
      t8d(190, 330, '0.1 m', 11, f8D.ink, 'middle'), t8d(360, 330, '0.01 m', 11, f8D.ink, 'middle'), t8d(530, 330, '0.001 m', 11, f8D.ink, 'middle'),
      l8d(110, 180, 600, 180, f8D.orange, 1.3, '6 5'), t8d(596, 172, 'ideal 2.00', 10.5, f8D.orange, 'end', '700'),
      l8d(110, 100, 600, 100, f8D.green, 1.3, '6 5'), t8d(596, 92, 'ideal 3.00', 10.5, f8D.green, 'end', '700'),
      l8d(190, 190.4, 360, 184.8, f8D.amber, 2), l8d(360, 184.8, 530, 182.4, f8D.amber, 2),
      d8d(190, 190.4, f8D.amber, 4), d8d(360, 184.8, f8D.amber, 4), d8d(530, 182.4, f8D.amber, 4),
      l8d(190, 192, 360, 184.8, f8D.teal, 2), l8d(360, 184.8, 530, 181.6, f8D.teal, 2),
      d8d(190, 192, f8D.teal, 4), d8d(360, 184.8, f8D.teal, 4), d8d(530, 181.6, f8D.teal, 4),
      l8d(190, 243.2, 360, 217.6, f8D.red, 2), l8d(360, 217.6, 530, 194.4, f8D.red, 2),
      d8d(190, 243.2, f8D.red, 4), d8d(360, 217.6, f8D.red, 4), d8d(530, 194.4, f8D.red, 4),
      t8d(180, 244, '1.21', 10.5, f8D.red, 'end', '700'),
      l8d(190, 154.4, 360, 124, f8D.green, 2), l8d(360, 124, 530, 112.8, f8D.green, 2),
      d8d(190, 154.4, f8D.green, 4), d8d(360, 124, f8D.green, 4), d8d(530, 112.8, f8D.green, 4),
      t8d(530, 128, '2.84', 10.5, f8D.green, 'middle', '700'),
      b8d(126, 250, 216, 58, f8D.paper, f8D.sep, 6),
      d8d(146, 266, f8D.amber, 4), t8d(156, 270, 'NaCl', 10.5, f8D.ink, 'start'),
      d8d(146, 288, f8D.teal, 4), t8d(156, 292, 'KCl', 10.5, f8D.ink, 'start'),
      d8d(236, 266, f8D.red, 4), t8d(246, 270, 'MgSO4', 10.5, f8D.ink, 'start'),
      d8d(236, 288, f8D.green, 4), t8d(246, 292, 'K2SO4', 10.5, f8D.ink, 'start'),
      t8d(340, 368, 'molality falls (0.1 → 0.01 → 0.001 m) — dilution grows rightward', 11.5, f8D.tealInk, 'middle'),
      b8d(70, 384, 540, 42, f8D.panel, f8D.teal, 6),
      t8d(340, 401, 'every register climbs toward its ideal — attractions fade with dilution', 12.5, f8D.ink, 'middle', '700'),
      t8d(340, 419, 'the ideal is approached, never quite reached at finite concentration', 11.5, f8D.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Three reading habits make the figure exam-proof. FIRST: read the direction before the number — every curve rises left to right because the molality axis runs 0.1 down to 0.001; dilution lifts the register, concentration depresses it, and an answer that has i falling with dilution has misread the axis. SECOND: read the gaps between the curves — at 0.1 m the four solutes are spread across half a register (1.21 to 2.32), while at 0.001 m the two-ion salts have nearly converged on 2.00 and K2SO4 alone still climbs toward 3.00; crowding, not chemistry, is what separates them at high molality. THIRD: read the missing heights — no curve touches its dashed ideal, because even at 0.001 m some attraction survives; the ideal is a LIMIT, quoted in the table’s last column as a direction of travel, never as an equality at finite concentration. The table banks the numbers, and its final column names each solute’s particle event — two-ion MX salts, the ion-paired MgSO4, the three-ion K2SO4 — so the ideal column (2.00, 2.00, 2.00, 3.00) reads as the ceiling each register is climbing toward. Quote i WITH its molality, always: i = 1.94 at 0.01 m is a fact; a bare i = 1.94 is half a fact, and examiners mark it accordingly.' },
    { kind: 'table', caption: 'the Table 1.4 register, quoted: i climbs monotonically toward its ideal as molality falls from 0.1 to 0.001 — NaCl and KCl toward 2.00, MgSO4 toward 2.00 with ion pairing showing, K2SO4 toward 3.00.', head: ['solute', 'i at 0.1 m', 'i at 0.01 m', 'i at 0.001 m', 'ideal i (n particles)', 'the particle event'], rows: [
      ['NaCl', '1.87', '1.94', '1.97', '2.00', 'MX — two ions per formula unit'],
      ['KCl', '1.85', '1.94', '1.98', '2.00', 'MX — two ions per formula unit'],
      ['MgSO4', '1.21', '1.53', '1.82', '2.00', '2+/2− ion pairs hold the count down at high molality'],
      ['K2SO4', '2.32', '2.70', '2.84', '3.00', 'M2X — three ions per formula unit'],
    ] },
    { kind: 'heading', text: 'The Register Sealed: the Modified Equations' },
    { kind: 'para', text: 'Everything in the lesson now compresses into one edit: write i into the four colligative laws. The elevation becomes DTb = i Kb m; the depression becomes DTf = i Kf m; the osmotic pressure becomes pi = i (n2/V) R T; the relative vapour-pressure lowering becomes i × (n2/n1). Each is the equation the previous lessons earned, multiplied on the right by the same factor — because each law’s right side is secretly a particle census, and i is the correction the census owes. The figure below shows the four laws as a card, one per row, so the pattern is unmissable: no new constants, no new derivations, one letter. The card is the whole algebraic content of the abnormal register, and it supersedes nothing — at i = 1 every row collapses back to the ideal law of the previous lessons, which is the consistency check all corrected laws must pass. Notice what the card does NOT change: the molality m, the mole ratio n2/n1, the molar concentration n2/V — the concentration bookkeeping still counts formula units exactly as before; only the property side acquires the factor. That asymmetry is the whole trick: compute the bookkeeping the old way, then multiply the prediction by the particle census the solution actually maintains. Four laws, one letter, no exceptions.' },
    { kind: 'figure', caption: 'the modified-equations card: every colligative law gains the same factor — DTb = i Kb m, DTf = i Kf m, pi = i (n2/V) R T, relative lowering = i × (n2/n1) — one multiplier, four equations, no new constants.', svg: fphys8D(680, 310, 'The modified colligative equations card: elevation, depression, osmotic pressure and relative lowering each multiplied by the van t Hoff factor i', [
      t8d(340, 26, 'the modified colligative equations — i written into every law', 15, f8D.ink, 'middle', '700'),
      b8d(70, 46, 540, 50, f8D.white, f8D.sep, 6),
      t8d(92, 76, 'DTb = i Kb m', 15, f8D.tealInk, 'start', '700'), t8d(592, 76, 'boiling elevation × i', 12, f8D.ink, 'end'),
      b8d(70, 102, 540, 50, f8D.white, f8D.sep, 6),
      t8d(92, 132, 'DTf = i Kf m', 15, f8D.tealInk, 'start', '700'), t8d(592, 132, 'freezing depression × i', 12, f8D.ink, 'end'),
      b8d(70, 158, 540, 50, f8D.white, f8D.sep, 6),
      t8d(92, 188, 'pi = i (n2/V) R T', 15, f8D.tealInk, 'start', '700'), t8d(592, 188, 'osmotic pressure × i', 12, f8D.ink, 'end'),
      b8d(70, 214, 540, 50, f8D.white, f8D.sep, 6),
      t8d(92, 244, 'relative lowering = i × (n2/n1)', 15, f8D.tealInk, 'start', '700'), t8d(592, 244, 'vapour ledger × i', 12, f8D.ink, 'end'),
      b8d(70, 272, 540, 30, f8D.panel, f8D.teal, 6),
      t8d(340, 292, 'one factor, four equations — every colligative law gains the same i', 12.5, f8D.ink, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'The card reads in both directions, and choosing the direction is the exam’s real question. FORWARD, with i known: predict the property — take the register value, multiply the ideal walk, report the corrected number. That is the worked example below: K2SO4 at 0.001 m carries i = 2.84 from the table, and the corrected depression is 2.84 × 1.86 × 0.001 ≈ 0.00528 K. BACKWARD, with i unknown: divide the observed property by the ideal walk and price the register — the move every walk in this lesson has run. The choice of WHICH property to measure is strategic, and the card explains the strategy: osmotic pressure dominates, because pi is the only effect that stays large at the dilutions where registers are cleanest — a 0.001 m walk depresses a freezing point by five thousandths of a kelvin, beyond most classroom thermometers, while the same solution sustains an osmotic pressure of thousands of pascals, routine to read. Freezing data earn their keep at higher concentrations and for association in organic solvents, where the effects are bigger; osmometry owns the dilute weak-electrolyte world. And when a question supplies BOTH an observed and an ideal value, resist recomputing — the ratio is i, the register is named by its sign, and the rest is bookkeeping.' },
    { kind: 'example', title: 'The register in both directions — a K2SO4 walk', steps: [
      'Read the register: the dilution table prices K2SO4 at i = 2.84 in 0.001 m solution, climbing toward its three-particle ideal of 3.00.',
      'Forward read — predict: the modified depression DTf = i Kf m with water’s Kf = 1.86 gives DTf = 2.84 × 1.86 × 0.001 ≈ 0.00528 K — five thousandths of a kelvin, which is why dilute-register work prefers the osmometer.',
      'Backward read — price i: reverse the same equation, i = DTf(observed)/(Kf × m); any measured depression against the ideal walk returns the register directly, as every walk in this lesson has run it.',
      'Audit the ceiling: i = 2.84 sits between the nonelectrolyte floor of 1 and the n = 3 ceiling — dissociation well advanced but incomplete, the missing share held by ion pairs and undissociated units.',
      'State the habit: quote i with its molality, multiply the ideal equation, and never write i = n except as the complete-dissociation limit.',
    ], answer: 'DTf = i Kf m = 2.84 × 1.86 × 0.001 ≈ 0.00528 K at 0.001 m; run backward, the same equation prices i from any observed depression.' },
    { kind: 'para', text: 'Seal the register as one card. The three definitions: i = normal molar mass / abnormal molar mass = observed colligative property / calculated colligative property = total moles of particles after association/dissociation / moles before — three routes to one number. The inversion law: M2(abnormal) = M2(normal)/i, the translator between abnormal masses and particle counts. The two directions: dissociation lifts i above one toward the ceiling n set by the formula unit; association lowers it below one, to 0.5 for dimers. The two classic walks: benzoic acid in benzene — M2 = 241.98, i = 0.504, x = 0.992, nearly all dimers — and acetic acid in water — i = 1.041, alpha = 0.041, Ka = 1.86 × 10⁻⁵. The general law: alpha = (i - 1)/(n - 1), with the n = 2 shortcut as its special case. The dilution law: every register climbs monotonically toward its ideal as molality falls — NaCl 1.87 → 1.97, MgSO4 1.21 → 1.82, K2SO4 2.32 → 2.84 across the decade. The four corrected laws: DTb = i Kb m, DTf = i Kf m, pi = i (n2/V) R T, relative lowering = i × (n2/n1). One letter, three definitions, two directions, four laws — that is the whole lesson, and every exercise and quiz item ahead is one piece of this card performed slowly.' },
    { kind: 'para', text: 'The register’s reach extends past this chapter’s last lesson. Backward, it explains what the osmotic-pressure lesson quietly did: the saline register priced normal saline at 0.154 M and an osmolarity of 0.308 osmol/L — that doubling WAS i = 2 in disguise, the sodium chloride of this lesson’s photograph counted as two particles per unit. Forward, the register hands the electrochemistry chapters their opening datum: i below the ideal is the colligative shadow of interionic attraction, the effect that ionic-activity theory will quantify and that conductance will measure independently — conductance prices alpha again, this time through how well the solution carries current, and the two witnesses agree. The acid-strength lesson’s Ka, priced from pH, reappears here priced from freezing points; two instruments, one constant, is the strongest kind of verification chemistry offers. The register also prices practical worlds: the antifreeze walk of the elevation-depression lesson overestimated nothing because ethylene glycol is ideal, but the salt-on-ice register doubles its power exactly because i = 2; intravenous fluids, dialysis solutions and seawater comparisons all carry i in their arithmetic. Wherever a colligative number meets a real electrolyte or a hydrogen-bonding solute, this lesson’s letter stands between the formula count and the particle count, and the honest ledger quotes it.' },
    { kind: 'para', text: 'Return, finally, to the crystal in the photograph. Its dissolving face is the register in slow motion: at each retreating edge, lattice units leave not as intact salt pairs but as separate ions, one formula unit becoming two particles — the microscopic multiplication that the freezing ledger bills as i above one. Nothing in the surrounding pages was decoration: the mirror fixed the two directions, the benzoic ladder walked association to its 99.2% verdict, the weak-electrolyte chain priced a Ka from hundredths of a kelvin, the dilution curves showed every register climbing toward its ideal, and the four-law card wrote the correction into every equation at once. The abnormal register is the chapter’s honesty mechanism — the admission that the neat colligative laws describe an ideal solute that real solutions only approximate, and the letter that prices the approximation. Read a colligative problem the way this lesson taught you: compute the ideal walk, divide the observed by it, name the register from the sign of the excess, and only then interpret the chemistry. The exercises that follow run the three-ion and MX worlds end to end, rebuild the benzoic dimer from raw data, and reconstruct the acetic chain; the quiz checks the reflexes the examinations will assume. Own the letter i and the whole chapter’s arithmetic — ideal and abnormal alike — is one bookkeeping.' },
    { kind: 'callout', tone: 'exam', title: 'How examiners ask the abnormal register', text: 'Three costumes dominate. Costume one: price i from raw data — the walk is always compute-ideal-then-divide; marks live in showing DTf(calc) or M2(normal) before the division, and in naming the register from the result. Costume two: predict with a known i — quote the register value WITH its molality, write the modified equation (DTf = i Kf m or pi = i (n2/V) R T), and multiply; marks vanish when the molality itself gets multiplied by i. Costume three: the chain — i to alpha to Ka, or to the degree of association; marks live in the divisor (n - 1) and in the census that produces i = 1 - x/2 for dimers. In all three, the ceiling check is free credit: i must land between the floor 1 and the ceiling n (or between n and 1 for association), and an answer outside those rails is wrong before it is rounded.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'A solute dissolved in benzene shows a van’t Hoff factor i = 0.504. What particle event does the abnormal register announce?',
        options: ['complete dissociation into three independent ions per formula unit', 'ideal behaviour — i should equal exactly one, and the data are wrong', 'association — the molecules pair into dimers, pushing i below one', 'ion pairing that pins the register near two'],
        answer: 2,
        explain: 'i below one means fewer particles than formula units — the signature of association (option C): for benzoic acid in benzene, i = 122/241.98 = 0.504 and 99.2% of the molecules ride as dimers. Dissociation would push i above one (options A and D), and i = 1 is the ideal, not the observed, register (option B).' },
      { q: 'Which of these is NOT one of the three equivalent definitions of the van’t Hoff factor i?',
        options: ['i = abnormal molar mass / normal molar mass — the mass ratio written upside down', 'i = normal molar mass / abnormal molar mass', 'i = observed colligative property / calculated colligative property', 'i = total moles of particles after association/dissociation / moles before'],
        answer: 0,
        explain: 'The law runs normal over abnormal: i = M2(normal)/M2(abnormal), which is why an associated solute with abnormal mass 241.98 prices i = 122/241.98 = 0.504 below one — option A inverts the ratio and would land above one. Options B, C and D are the three verbatim definitions: the mass route, the property route and the particle route.' },
      { q: 'A weak electrolyte yields at most n = 2 particles per formula unit. Its degree of dissociation alpha is priced from i by:',
        options: ['alpha = 1 - i — the association formula worn backwards', 'alpha = (i - 1)/(n - 1), which for n = 2 collapses to alpha = i - 1', 'alpha = i × (n - 1) — multiply the excess by the ion count', 'alpha = i/(n - 1) — the excess over the ion count'],
        answer: 1,
        explain: 'The general law is alpha = (i - 1)/(n - 1): the particle surplus over the ideal, shared over the surplus available (option B). With n = 2 the denominator is 1 and alpha = i - 1 — the acetic walk prices 1.041 - 1 = 0.041. Option A misreads the association register; options C and D have no basis in the particle census and fail the endpoint check alpha = 1 when i = n.' },
      { q: 'In the Table 1.4 register, K2SO4 shows i = 2.32 at 0.1 m and i = 2.84 at 0.001 m. What does the climb tell?',
        options: ['the solution is associating more as it dilutes — dimers accumulate', 'i is a fixed constant of the solute, so the data must be misread', 'dilution weakens interionic attractions, so the particle count climbs toward the ideal 3.00', 'the ideal factor is 2.32 — dissociation never exceeds what 0.1 m shows'],
        answer: 2,
        explain: 'The register climbs monotonically toward its ideal with dilution: for K2SO4 the three-particle ideal is 3.00, and i = 2.32 → 2.70 → 2.84 approaches it from below as interionic attractions and transient ion pairs fade (option C). Option D mistakes the concentrated value for the ceiling; option A reverses the physics, since association would push i down; option B contradicts the whole dilution register.' },
      { q: 'A 0.0106 m solution of acetic acid in water shows DTf = 0.0205 K against a calculated ideal of 0.0197 K. What does the weak-electrolyte read price?',
        options: ['i = 0.96 — about 4% association, an abnormal dimer register', 'Ka = i = 1.041 — the factor and the acid constant are the same number', 'i = 2.00 — complete dissociation into acetate and hydrogen ions', 'i = 1.041, alpha = 0.041, and Ka ≈ 1.86 × 10⁻⁵ — the full weak-electrolyte read'],
        answer: 3,
        explain: 'The factor is i = 0.0205/0.0197 = 1.041, just above one; for the two-particle weak acid alpha = i - 1 = 0.041, and Ka = (c × alpha)² / (c × (1 - alpha)) = (0.0106 × 0.041)² / (0.0106 × 0.959) = 1.86 × 10⁻⁵ (option D). Option A reads the register backwards, since i above one means dissociation; option B conflates the factor with the constant; option C overstates the dissociation — 4.1% is the honest degree.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'State the three equivalent definitions of the van’t Hoff factor i, and classify each register: a solute in benzene reading i ≈ 0.5; aqueous KCl reading i near 2; an ideal nonelectrolyte reading i = 1.',
          solution: ['Definition one, the mass route: i = normal molar mass / abnormal molar mass — the formula mass the chemist knows divided by the molar mass the colligative walk reports.', 'Definition two, the property route: i = observed colligative property / calculated colligative property — what the solution shows divided by what an ideal solute of the same molality would show.', 'Definition three, the particle route: i = total moles of particles after association/dissociation / moles before — the actual census over the formula-unit census; this route explains the other two.', 'Classify: i ≈ 0.5 sits BELOW one — association; ethanoic acid in benzene dimerises, two molecules travelling as one particle, the dimer register.', 'Classify: KCl near 2 sits ABOVE one — dissociation into two ions per formula unit; i = 1 is the ideal register, one particle per unit and no correction owed.'],
          answer: 'i = normal M / abnormal M = observed / calculated colligative property = moles after / moles before; i ≈ 0.5 association, KCl near 2 dissociation, i = 1 ideal' },
        { q: 'Ethanoic acid dissolved in benzene shows i ≈ 0.5. Its normal molar mass is 60 g/mol. What abnormal molar mass do the colligative data report, and what particle event explains it?',
          solution: ['Quote the inversion law: M2(abnormal) = M2(normal)/i — the abnormal molar mass is the normal one divided by the factor.', 'Substitute: M2(abnormal) = 60/0.5 = 120 g/mol.', 'Interpret the mass: 120 is twice 60 — the ledger is reporting a particle of double the formula mass, the dimer (CH3COOH)2.', 'Name the event: association — two ethanoic acid molecules hydrogen-bond into one dimer, halving the particle count, which is why the register sits at 0.5.', 'Cross-check the register: i = normal/abnormal = 60/120 = 0.5, below one exactly as the association register demands.'],
          answer: 'M2(abnormal) = 60/0.5 = 120 g/mol — the dimer; two molecules associate into one particle, i = 0.5' },
      ] },
      { level: 'L3', questions: [
        { q: 'A solute of molar mass 90 (1.20 g) is dissolved in 100 g of water and the solution freezes 0.744 K below pure water (Kf = 1.86). Price i and name the particle event.',
          solution: ['Census the concentration first: moles = 1.20/90 = 0.01333 mol, so the molality is m = 0.01333/0.100 kg = 0.1333 mol/kg.', 'Compute the ideal depression: DTf(calc) = Kf × m = 1.86 × 0.1333 = 0.248 K — what a nonelectrolyte of this molality would show.', 'Price the factor by the property route: i = observed/calculated = 0.744/0.248 = 3.00.', 'Read the register: i = 3.00 means three particles per formula unit — an A2B-type electrolyte dissociating completely into M²⁺ + 2 X⁻.', 'Audit the ceiling: i has reached its maximum n = 3, so alpha = (3.00 - 1)/(3 - 1) = 1 — nothing is left undissociated to hold the register lower.'],
          answer: 'i = 0.744/0.248 = 3.00 — complete dissociation into 3 particles (an A2B-type electrolyte)',
          figures: [{ caption: 'the 3-ion world walk: molality 0.1333 m prices an ideal depression of 0.248 K; the observed 0.744 K divides by it to i = 3.00 — complete dissociation into three particles, the A2B ceiling.', svg: fphys8D(640, 330, 'The three ion world walk: molality 0.1333, ideal depression 0.248 K, register i equals 3.00 complete dissociation', [
            t8d(320, 24, 'the 3-ion walk — pricing i from freezing data', 15, f8D.ink, 'middle', '700'),
            b8d(40, 44, 560, 58, f8D.white, f8D.sep),
            t8d(320, 68, 'the data: 1.20 g solute (M 90) in 100 g water shows DTf = 0.744 K · Kf = 1.86', 12.5, f8D.ink, 'middle', '700'),
            t8d(320, 90, 'molality m = (1.20/90)/0.100 kg = 0.1333 mol/kg', 12, f8D.tealInk, 'middle', '700'),
            a8d(320, 104, 320, 120, f8D.amber, 2.4),
            b8d(40, 122, 560, 50, f8D.white, f8D.sep),
            t8d(320, 146, 'the ideal read: DTf(calc) = 1.86 × 0.1333 = 0.248 K', 12.5, f8D.ink, 'middle', '700'),
            t8d(320, 164, 'what a nonelectrolyte at this molality would show', 11.5, f8D.tealInk, 'middle'),
            a8d(320, 174, 320, 190, f8D.amber, 2.4),
            b8d(40, 192, 560, 50, f8D.white, f8D.sep),
            t8d(320, 216, 'the register read: i = observed ÷ calculated = 0.744 ÷ 0.248 = 3.00', 12.5, f8D.ink, 'middle', '700'),
            t8d(320, 234, 'the observed depression is triple the ideal walk', 11.5, f8D.tealInk, 'middle'),
            a8d(320, 244, 320, 260, f8D.amber, 2.4),
            b8d(40, 262, 560, 56, f8D.panel, f8D.teal, 6),
            t8d(320, 286, 'i = 3.00 — complete dissociation into 3 particles', 14, f8D.ink, 'middle', '700'),
            t8d(320, 306, 'an A2B-type electrolyte: M²⁺ + 2 X⁻ — i has reached its ceiling n = 3', 12, f8D.tealInk, 'middle'),
          ]) }] },
        { q: 'A solution of acetic acid in water is 0.0106 m. The calculated freezing depression for an ideal solute is 0.0197 K; the observed depression is 0.0205 K. Price i, the degree of dissociation alpha, and Ka.',
          solution: ['Price the factor by the property route: i = observed/calculated = 0.0205/0.0197 = 1.041 — just above one, the weak-electrolyte register.', 'Convert to a degree: alpha = (i - 1)/(n - 1) with n = 2 (CH3COOH ⇌ CH3COO⁻ + H⁺), so alpha = i - 1 = 0.041 — 4.1% dissociated.', 'Set the equilibrium concentrations: the ions share c × alpha = 0.0106 × 0.041 each, and the intact acid holds c(1 - alpha) = 0.0106 × 0.959.', 'Assemble Ka: Ka = (c × alpha)² / (c(1 - alpha)) = (0.0106 × 0.041)² / (0.0106 × 0.959).', 'Evaluate: (0.0106 × 0.041)² ÷ (0.0106 × 0.959) = 1.86 × 10⁻⁵ — the acetic register, priced from freezing data alone.'],
          answer: 'i = 1.041; alpha = 0.041 (4.1% dissociated); Ka = (0.0106 × 0.041)²/(0.0106 × 0.959) = 1.86 × 10⁻⁵' },
      ] },
      { level: 'L5', questions: [
        { q: 'Two grams of benzoic acid (M 122) dissolved in 25 g of benzene depress the freezing point by 1.62 K (Kf = 4.9). Compute the abnormal molar mass, i, and the degree of association x, and cross-check with the inversion law.',
          solution: ['Run the depression walk: M2 = (Kf × w2 × 1000)/(DTf × w1) = (4.9 × 2 × 1000)/(1.62 × 25) = 9800/40.5 = 241.98 g/mol — nearly double the formula mass 122.', 'Price the factor by the mass route: i = M2(normal)/M2(abnormal) = 122/241.98 = 0.504 — below one, the association register.', 'Set the dimer census: 2 C6H5COOH ⇌ (C6H5COOH)2 with degree of association x; per two molecules the particles after are (1 - x) singles + x/2 dimers, so i = 1 - x/2.', 'Price x: x = 2(1 - i) = 2(1 - 0.504) = 0.992 — 99.2% of the acid rides as dimers in benzene.', 'Cross-check by the inversion law: M2(abnormal) = M2(normal)/i = 122/0.504 ≈ 242 g/mol — the same abnormal mass the freezing walk produced, closing the loop.'],
          answer: 'M2 = 241.98 g/mol; i = 122/241.98 = 0.504; x = 2(1 - i) = 0.992 — 99.2% associated into dimers' },
        { q: 'A solute of formula mass 58.5 (0.501 g) in 100 g of water depresses the freezing point by 0.307 K (Kf = 1.86). Price i and the degree of dissociation alpha, and explain why i sits below its ideal.',
          solution: ['Census the concentration: moles = 0.501/58.5 = 0.008564 mol, so the molality is m = 0.008564/0.100 kg = 0.08564 mol/kg.', 'Compute the ideal depression: DTf(calc) = 1.86 × 0.08564 = 0.1593 K.', 'Price the factor: i = observed/calculated = 0.307/0.1593 = 1.927 — above one (dissociation) but below the ideal 2.00.', 'Convert with the general law: alpha = (i - 1)/(n - 1) = (1.927 - 1)/(2 - 1) = 0.927 — 92.7% of the formula units are split into M⁺ + X⁻.', 'Explain the shortfall: the remaining 7.3% ride as intact MX units or transient ion pairs — the same physics that makes the dilution register climb, so dilution would push i upward toward 2.00.'],
          answer: 'm = 0.08564 mol/kg; DTf(calc) = 0.1593 K; i = 1.927; alpha = (1.927 - 1)/(2 - 1) = 0.927 — 92.7% dissociated',
          figures: [{ caption: 'the MX walk: 0.08564 m prices 0.1593 K ideal; the observed 0.307 K prices i = 1.927; the general law alpha = (i - 1)/(n - 1) with n = 2 lands on 92.7% dissociated.', svg: fphys8D(640, 350, 'The MX walk: molality 0.08564, ideal depression 0.1593 K, register i 1.927, alpha 0.927 or 92.7 percent dissociated', [
            t8d(320, 24, 'the MX walk — i above one, short of the ideal', 15, f8D.ink, 'middle', '700'),
            b8d(40, 44, 560, 58, f8D.white, f8D.sep),
            t8d(320, 68, 'the data: 0.501 g solute (M 58.5) in 100 g water shows DTf = 0.307 K · Kf = 1.86', 12.5, f8D.ink, 'middle', '700'),
            t8d(320, 90, 'molality m = (0.501/58.5)/0.100 kg = 0.08564 mol/kg', 12, f8D.tealInk, 'middle', '700'),
            a8d(320, 104, 320, 120, f8D.amber, 2.4),
            b8d(40, 122, 560, 50, f8D.white, f8D.sep),
            t8d(320, 146, 'the ideal read: DTf(calc) = 1.86 × 0.08564 = 0.1593 K', 12.5, f8D.ink, 'middle', '700'),
            t8d(320, 164, 'the register multiplies whatever the ideal walk predicts', 11.5, f8D.tealInk, 'middle'),
            a8d(320, 174, 320, 190, f8D.amber, 2.4),
            b8d(40, 192, 560, 50, f8D.white, f8D.sep),
            t8d(320, 216, 'the register read: i = 0.307 ÷ 0.1593 = 1.927', 12.5, f8D.ink, 'middle', '700'),
            t8d(320, 234, 'above one — dissociation — but below the ideal 2.00', 11.5, f8D.tealInk, 'middle'),
            a8d(320, 244, 320, 260, f8D.amber, 2.4),
            b8d(40, 262, 560, 56, f8D.panel, f8D.teal, 6),
            t8d(320, 286, 'alpha = (i - 1)/(n - 1) = 0.927 — 92.7% dissociated', 13.5, f8D.ink, 'middle', '700'),
            t8d(320, 306, 'the other 7.3% ride as intact MX pairs — which dilution would free (the Table 1.4 law)', 11.5, f8D.tealInk, 'middle'),
            t8d(320, 338, 'the n = 2 shortcut alpha = i - 1 is this law with n = 2 — keep the divisor for n = 3', 12, f8D.ink, 'middle'),
          ]) }] },
      ] },
    ] },
  ],
}

// Harness witness alias — v-fphys804.ts reads the ch.6/7-style seat-letter export name.



export const chapter8: Chapter = {
  number: 8,
  slug: 'solutions-and-colligatives',
  title: 'Solutions and Colligative Properties',
  summary:
    'The solution ledger: Raoult’s law with the ideal honesty; the two-liquid registers; colligative properties computed — elevation, depression, osmotic pressure with the van’t Hoff factor; and the abnormal-molar-mass register priced honestly.',
  status: 'complete',
  lessons: [lessonFphys801, lessonFphys802, lessonFphys803, lessonFphys804],
}
