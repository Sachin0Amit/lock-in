import type { Chapter, Lesson } from '../../../types'

/**
 * Physical Chemistry — chapter 10 "Spectroscopy Foundations"
 * (CLOSED COMPLETE by the CHEMISTRY LANE RUN 28, 2027-01-02 — the 23:35 IST
 * fire, job 594119; six seats banked through the degraded-gateway ladder —
 * wave 1 landed seat 10.5, the sanctioned fast-tier dead-agent retries
 * landed 10.2/10.3/10.4/10.6 and finally 10.1 — assembled byte-pass-through,
 * every helper family disjoint per the chapter contract (K through P);
 * pin_check_fphys10.py 103/103 green BEFORE any prose existed; quiz keys
 * seated FREE vs the live 1,245-key bank).
 *
 * The six seats: 10.1 'The EM Register Read' (c 2.998 × 10⁸ m/s, h 6.626 ×
 * 10⁻³⁴ J s, E = hν and E = hc/λ, the sodium walk 589 nm → 5.09 × 10¹⁴ Hz →
 * 3.37 × 10⁻¹⁹ J = 2.11 eV = 203 kJ mol⁻¹ → ν̄ 1.698 × 10⁴ cm⁻¹, the
 * seven-region ladder radio to gamma, the wavenumber born); 10.2
 * 'Beer-Lambert Computed' (T and %T, A = −log₁₀T, A = εbc, the calibration
 * walk 0.120/75.9 → 0.240/57.5 → 1.20/6.3 on ε 4800 b 1.00, the converter
 * 25.0 %T ↔ 0.602, the window 0.2–0.8, the honest deviations); 10.3
 * 'Rotational and Vibrational Tasters' (the selection-rule idea told
 * gently, E_J = BJ(J+1), the HCl rotational walk μ 0.9801 amu → I
 * 2.646 × 10⁻⁴⁷ kg m² → B 10.58 cm⁻¹ against the quoted 10.59, lines
 * 21.16/42.32 cm⁻¹, the DCl probe 5.44 vs 5.46, the Hooke walk 2990 cm⁻¹ →
 * k 516 N m⁻¹, the D shift 2144 cm⁻¹, the homonuclear law, the band
 * register); 10.4 'The Electronic Preview' (the four transitions priced
 * σ→σ* < 150, n→σ* 150–250, π→π* ethene 165 nm 725 kJ mol⁻¹, n→π* carbonyl
 * 285 nm 420, the conjugation march 165 → 217 → 450 nm as 725 → 551 → 266,
 * the carrot IS the spectrum, the quantum-chemistry doorway); 10.5 'The
 * Characterisation Census' (the CSIR item-11 line verbatim as spine: IR,
 * Raman, NMR, EPR, Mössbauer, UV-vis, NQR, MS, electron spectroscopy,
 * microscopy — each with its witness: g 2.0023, ⁵⁷Fe 14.4 keV, Cl 3:1,
 * Br 1:1); 10.6 'Light and Color: The Wave Ledger' (c = λν and ν̄ = 1/λ
 * formal, the visible register 400–700 nm walked to 298.9 and
 * 170.7 kJ mol⁻¹, sodium both directions, the complement law through
 * Cu²⁺ pale blue and the green leaf, Rayleigh 1/λ⁴, the chapter close).
 *
 * Rasters: 6 AI-generated scenes (instrument (b) of the three-instrument
 * law) under /figures/physical-chemistry/, all through the NO-WATERMARK
 * GATE (z-ai vision strict at native resolution — 6/6 clean after one
 * at-source re-generation of the lab scene; no text or math inside any
 * raster, labels live in the SVG/HTML/KaTeX beside each image).
 *
 * Laws carried: KaTeX dollar law (all math in $...$, SVG text carries none),
 * the caret law (carets only inside KaTeX spans, Unicode superscripts
 * elsewhere), the TeX-escape law (doubled backslashes), amendment-16
 * numbering legibility (labels >= 9.5 units, badges >= 10.5
 * dark-ink-on-light-disc), no-leak law (the folded pool lines never named),
 * the honesty law (every number pinned or trivially derivable —
 * pin_check_fphys10.py 103/103; quiz keys probed free against the LIVE
 * 1,245-key bank before seating, all banked-disjoint), the born-ELI5 law
 * (amendments 17+18 — every seat authored in the little-reader voice from
 * the first draft, definition callouts carrying their 'In five-year-old
 * words:' glosses, the Cengage staircase kept).
 */


// Seat 10.1 · 'The EM Register Read' · helper family K (f10K / g10K / fphys10K / *10k)
// — names disjoint from every sibling seat's family (10.2 owns f10L…/t10l…,
//   10.3 owns f10M…/t10m…, and so on), per the chapter contract in
//   docs/research/fphys-ch10-wip/SPEC_CORE.md.
// Import note: the three-level '../../../src' path is the one every sibling
// part compiles with and resolves to src/data/library/types.

const f10K = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g10K = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

export const fphys10K = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
export const t10k = (x: number, y: number, s: string, size = 13, color = f10K.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g10K}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const t10kp = (x: number, y: number, s: string, size = 13, color = f10K.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${g10K}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const l10k = (x1: number, y1: number, x2: number, y2: number, color = f10K.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
export const b10k = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
export const c10k = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
export const a10k = (x1: number, y1: number, x2: number, y2: number, color = f10K.ink, w = 1.8, dash = ''): string =>
  l10k(x1, y1, x2, y2, color, w, dash) + c10k(x2, y2, 3.5, color)
export const d10k = (cx: number, cy: number, fill = f10K.orange, r = 4.5): string => c10k(cx, cy, r, fill)

/* Figure 1 geometry — wave anatomy as two side-by-side panels: the left panel
 * draws a short-wavelength wave (four tight cycles, orange) under a 'high ν'
 * note and a one-λ measuring bracket, the right panel draws a long-wavelength
 * wave (one lazy cycle, teal) under a 'low ν' note with its own longer λ
 * bracket, and a shared teal verdict strip pins c = λν for both. */

/* Figure 2 geometry — the sodium walk as a ledger: four stacked boxes (λ 589
 * nm measured → ν = c/λ = 5.09 × 10¹⁴ Hz → E = hν = 3.37 × 10⁻¹⁹ J → 2.11 eV
 * = 203 kJ mol⁻¹) linked by arrows, ending in a teal wavenumber verdict box
 * (ν̄ = 1/λ = 1.698 × 10⁴ cm⁻¹). */

/* Figure 3 geometry — the region ladder as one horizontal log bar from 10³ m
 * to 10⁻¹² m split into seven warm-colored segments (radio, microwave, IR,
 * visible, UV, X-ray, gamma), decade tick labels below, a dashed 589 nm
 * sodium marker rising through the visible sliver with a light-disc '589'
 * badge, and an amber verdict strip on the wavelength-up-energy-down law. */

/* Figure 4 geometry — the photon-energy probes as four horizontal bars on one
 * 0–650 kJ mol⁻¹ scale (11.9 J mol⁻¹ sliver, 23.9, sodium's 203, UV's 598),
 * a dashed red bond-breaking marker near 400 kJ mol⁻¹, grid lines, and a red
 * verdict strip on why UV burns and streetlights do not. */

/* Solution figure S1 geometry — the 450 nm walk ledger: three boxes (ν 6.662
 * × 10¹⁴ Hz → E 4.414 × 10⁻¹⁹ J → 265.8 kJ mol⁻¹) feeding a teal bluer-than-
 * sodium verdict against 203 kJ mol⁻¹. */

/* Solution figure S2 geometry — the wavenumber converter: two boxes (589 nm →
 * 1.698 × 10⁴ cm⁻¹; 200 nm → 5.00 × 10⁴ cm⁻¹), a ratio box (2.94, matching
 * 598 ÷ 203), and a teal ruler-reads-energy verdict. */



// Seat 10.2 · 'Beer-Lambert Computed' · helper family L (f10L / g10L / fphys10L / *10l)
// — names disjoint from every sibling seat's family (10.1 owns f10K…/t10k…, 10.3
//   owns f10M…/t10m…, 10.4 f10N…, 10.5 f10O…, 10.6 f10P…), per the chapter
//   contract in docs/research/fphys-ch10-wip/SPEC_CORE.md.
// Import note: the seat brief's '../../../../src' path climbs above the repo
// root (no src/ exists there); the three-level path below is the one every
// sibling part compiles with and resolves to src/data/library/types.

const f10L = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g10L = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

export const fphys10L = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
export const t10l = (x: number, y: number, s: string, size = 13, color = f10L.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g10L}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const t10lp = (x: number, y: number, s: string, size = 13, color = f10L.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${g10L}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const l10l = (x1: number, y1: number, x2: number, y2: number, color = f10L.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
export const b10l = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
export const c10l = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
export const a10l = (x1: number, y1: number, x2: number, y2: number, color = f10L.ink, w = 1.8, dash = ''): string =>
  l10l(x1, y1, x2, y2, color, w, dash) + c10l(x2, y2, 3.5, color)
export const d10l = (cx: number, cy: number, fill = f10L.orange, r = 4.5): string => c10l(cx, cy, r, fill)

/* Figure 1 geometry — the beam budget as a machine: an amber lamp sends the
 * full push P₀ rightward into a teal cuvette (b = 1.00 cm), a thinner teal
 * beam leaves as the survivor P, the drank-gap named above the beam, and
 * three white ledger boxes below carrying T = P/P₀, %T = T × 100 and
 * A = −log₁₀T, closed by a teal strip on the three-clothes idea. */

/* Figure 2 geometry — the calibration ledger: three white boxes stacked for
 * the walk states (c 2.5 × 10⁻⁵ → A 0.120 / 75.9 %T; c 5.0 × 10⁻⁵ → 0.240 /
 * 57.5; c 2.5 × 10⁻⁴ → 1.20 / 6.3), an amber strip on the fair book (double
 * c, double A), and the teal strip 'A doubles, %T does not halve'. */

/* Figure 3 geometry — the calibration curve: A vertical against c running to
 * 2.5 × 10⁻⁴ M, the working window shaded faint teal between A 0.2 and 0.8
 * with dashed edge lines, the straight line through the origin of slope
 * εb = 4,800 L mol⁻¹, the three walk dots sitting on it (0.120, 0.240, 1.20),
 * a slope pill above the band, and x ticks at 0 / 2.5 × 10⁻⁵ / 1.0 × 10⁻⁴ /
 * 2.0 × 10⁻⁴ / 2.5 × 10⁻⁴ (the 5.0 × 10⁻⁵ tick rides the second row). */

/* Figure 4 geometry — the converter dial: a semicircular %T gauge (100 left
 * to 0 right, ticks 100/75/50/25/0) with an orange needle parked at 25.0 %T,
 * three white walk boxes right (percent → fraction T 0.250; A = 2 −
 * log₁₀(25.0) = 0.602; back-walk A 0.602 → 25.0 %T), and a teal strip on the
 * two-clothes truth. */

/* Solution figure S1 geometry — the unknown ledger: meter 50.0 %T → T 0.500,
 * A = 2 − log₁₀(50.0) = 0.301, c = A/(εb) = 0.301/4,800 = 6.27 × 10⁻⁵ M,
 * teal verdict strip naming the concentration and the bench constants. */

/* Solution figure S2 geometry — the dilution ladder: start c 2.5 × 10⁻⁵ M at
 * A 0.120 / 75.9 %T, halve to c 1.25 × 10⁻⁵ M, A = εbc = 0.060, teal strip
 * landing T 0.871 → 87.1 %T — never half of 75.9. */



// Seat 10.3 · 'Rotational and Vibrational Tasters' · helper family M (f10M / g10M / fphys10M / *10m)
// — names disjoint from every sibling seat's family (10.2 owns f10L…/t10l…, 10.4
//   owns f10N…/t10n…), per the chapter contract in
//   docs/research/fphys-ch10-wip/SPEC_CORE.md.
// Import note: the three-level path below is the one every sibling part compiles
// with and resolves to src/data/library/types.

const f10M = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g10M = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

export const fphys10M = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
export const t10m = (x: number, y: number, s: string, size = 13, color = f10M.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g10M}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const t10mp = (x: number, y: number, s: string, size = 13, color = f10M.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${g10M}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const l10m = (x1: number, y1: number, x2: number, y2: number, color = f10M.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
export const b10m = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
export const c10m = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
export const a10m = (x1: number, y1: number, x2: number, y2: number, color = f10M.ink, w = 1.8, dash = ''): string =>
  l10m(x1, y1, x2, y2, color, w, dash) + c10m(x2, y2, 3.5, color)
export const d10m = (cx: number, cy: number, fill = f10M.orange, r = 4.5): string => c10m(cx, cy, r, fill)

/* Figure 1 geometry — the two-taster panel: left card a dumbbell of H and Cl on
 * a rod with a dashed rotation arc over the top, a wavy microwave photon coming
 * in from the upper left, a red center-of-mass dot, and two note lines under the
 * rod; right card the same pair joined by a red zigzag spring, a wavy infrared
 * photon from the upper right, a double-headed stretch arrow under the spring,
 * and two note lines; a teal verdict strip runs the full width below. */

/* Figure 2 geometry — the ladder and the comb side by side: left, four teal
 * rungs J = 0…3 spaced by J(J+1) with amber/red transition arrows between them
 * and B-multiple labels on the right of each rung; right, four even teal sticks
 * on a baseline at 2B, 4B, 6B, 8B with an amber dimension line marking one
 * equal gap; amber verdict strip across the bottom. */

/* Figure 3 geometry — the HCl rotational walk as a four-box ledger: reduced
 * mass box, moment-of-inertia box, rotational-constant box, then a teal verdict
 * box carrying the comb numbers and the register check; arrows chain the boxes. */

/* Figure 4 geometry — seesaw plus isotope bars: left card a beam balanced on an
 * amber fulcrum with the light H ball far out and the heavy Cl ball hugging the
 * pivot and a red center-of-mass dot; right card two horizontal bars, HCl long
 * in teal, DCl short in amber, with three note lines; amber verdict strip below. */

/* Solution figure S1 geometry — the CO walk ledger: four boxes (reduced mass,
 * moment of inertia, rotational constant) feeding a teal first-line verdict. */

/* Solution figure S2 geometry — the force-constant ledger: band-center box and
 * frequency box feeding a teal k = 516 N m⁻¹ verdict strip. */



// Seat 10.4 · 'The Electronic Preview' · helper family N (f10N / g10N / fphys10N / *10n)
// — names disjoint from every sibling seat's family (10.1 owns f10K…/t10k…,
//   10.2 owns f10L…/t10l…, 10.3 owns f10M…/t10m…, 10.5 owns f10O…/t10o…,
//   10.6 owns f10P…/t10p…), per the chapter contract in
//   docs/research/fphys-ch10-wip/SPEC_CORE.md.
// Import note: the seat brief's '../../../../src' path climbs above the repo
// root (no src/ exists there); the three-level path below is the one every
// sibling part compiles with and resolves to src/data/library/types.

const f10N = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g10N = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

export const fphys10N = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
export const t10n = (x: number, y: number, s: string, size = 13, color = f10N.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g10N}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const t10np = (x: number, y: number, s: string, size = 13, color = f10N.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${g10N}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const l10n = (x1: number, y1: number, x2: number, y2: number, color = f10N.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
export const b10n = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
export const c10n = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
export const a10n = (x1: number, y1: number, x2: number, y2: number, color = f10N.ink, w = 1.8, dash = ''): string =>
  l10n(x1, y1, x2, y2, color, w, dash) + c10n(x2, y2, 3.5, color)
export const d10n = (cx: number, cy: number, fill = f10N.orange, r = 4.5): string => c10n(cx, cy, r, fill)

/* Figure 1 geometry — the orbital ladder as five floors: sigma at the bottom
 * (bonded floor), pi above it (the C=C floor), the lone-pair shelf n between
 * pi and the empty pi* landing pad, and the empty sigma* roof on top; four
 * priced jumps listed in a lane on the right, one arrow-icon row each, and a
 * teal verdict strip stating the gap-is-the-price law. */

/* Figure 2 geometry — the transition census as a money ledger: four stacked
 * boxes (sigma→sigma* far UV below ~150 nm; n→sigma* ~150–250 nm; pi→pi*
 * ethene 165 nm at 725 kJ mol⁻¹; n→pi* carbonyl ~285 nm at 420 kJ mol⁻¹),
 * then four qualitative gap bars, widest first, with price pills beside the
 * two priced jumps, and a verdict strip on cheapest-jump-longest-wave. */

/* Figure 3 geometry — the conjugation march on one true 100–500 nm scale:
 * ethene station at 165 nm below the axis, butadiene at 217 nm and
 * beta-carotene at ~450 nm above it, a falling-price arrow 725 → 551 → 266,
 * tick labels every 100 nm, and a verdict strip on the carrot law. */

/* Figure 4 geometry — the absorption band sketch: absorbance against
 * wavelength with a bell-shaped band peaking at a dashed lambda-max drop
 * line, a counting-law panel on the right carrying A = εbc with its unit
 * gloss, and a verdict strip on counting at the fattest point. */

/* Solution figure S1 geometry — the butadiene ledger: three boxes (lambda
 * 217 nm, photon 9.15 × 10⁻¹⁹ J, per mole 551 kJ mol⁻¹) feeding a teal
 * verdict strip carrying the conjugation tax, 725 − 551 = 174 kJ mol⁻¹. */

/* Solution figure S2 geometry — the carotene converter: three boxes (450 nm,
 * photon 4.414 × 10⁻¹⁹ J = 265.8 kJ mol⁻¹) feeding a teal frequency box
 * ν = c/λ = 6.662 × 10¹⁴ Hz. */



// Seat 10.5 · 'The Characterisation Census' · helper family O (f10O / g10O / fphys10O / *10o)
// — names disjoint from every sibling seat's family (10.1 owns f10K…/t10k…, 10.2
//   owns f10L…/t10l…, 10.3 f10M…, 10.4 f10N…, 10.6 f10P…), per the chapter
//   contract in docs/research/fphys-ch10-wip/SPEC_CORE.md.
// Import note: the seat brief's '../../../../src' path climbs above the repo
// root (no src/ exists there); the three-level path below is the one every
// sibling part compiles with and resolves to src/data/library/types.

const f10O = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g10O = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

export const fphys10O = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
export const t10o = (x: number, y: number, s: string, size = 13, color = f10O.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g10O}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const t10op = (x: number, y: number, s: string, size = 13, color = f10O.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${g10O}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const l10o = (x1: number, y1: number, x2: number, y2: number, color = f10O.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
export const b10o = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
export const c10o = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
export const a10o = (x1: number, y1: number, x2: number, y2: number, color = f10O.ink, w = 1.8, dash = ''): string =>
  l10o(x1, y1, x2, y2, color, w, dash) + c10o(x2, y2, 3.5, color)
export const d10o = (cx: number, cy: number, fill = f10O.orange, r = 4.5): string => c10o(cx, cy, r, fill)

/* Figure 1 geometry — the census wheel as a grid: five saturated warm tiles
 * across the top (IR, Raman, NMR, EPR, Mössbauer) and five pale tiles below
 * (UV-vis, NQR, MS, XPS, SEM·TEM), each tile stacked name / one-word read /
 * two witness lines, with a teal verdict strip on the census habit. */

/* Figure 2 geometry — the Raman panel in two boxes: the left box one tight
 * laser color arriving at a sample dot; the right box a spectral baseline
 * with three lines — fainter teal anti-Stokes left of the tall amber Rayleigh
 * at zero, red Stokes right — each named under the baseline, plus a verdict
 * strip carrying mutual exclusion for centrosymmetric CO₂. */

/* Figure 3 geometry — the isotope fingerprint as two mini spectra: the
 * chlorine panel bars 3 units against 1 unit over an m/z axis with the
 * 75.8 / 24.2 note on top, the bromine panel two equal bars, and an amber
 * verdict strip naming both stamps. */

/* Figure 4 geometry — the decision flowchart: a teal start pill 'an unknown
 * arrives', two arrows fanning to a two-column grid of ten numbered cells
 * (badge discs dark-ink-on-light), each cell a two-line question, an arrow,
 * and a saturated instrument pill; teal verdict strip on the workflow law. */

/* Solution figure S1 geometry — the Mössbauer ledger: four stacked boxes
 * (the 14.4 keV recoil-free gamma; isomer shift → electron density →
 * oxidation state; quadrupole splitting → field gradient → symmetry and
 * spin state) feeding a teal verdict that two readings name iron's state. */

/* Solution figure S2 geometry — the chlorine walk: four stacked boxes
 * (M peak from ³⁵Cl 75.8 in 100; M+2 peak from ³⁷Cl 24.2 in 100; the
 * division 75.8 ÷ 24.2 = 3.13) feeding a teal verdict that 3.13 rounds
 * to the famous 3 : 1 fingerprint, bromine's 1 : 1 contrast noted. */



// Seat 10.6 · 'Light and Color: The Wave Ledger' · helper family P (f10P / g10P / fphys10P / *10p)
// — names disjoint from every sibling seat's family (10.1 owns f10K…/t10k…, 10.2
//   owns f10L…/t10l…, through 10.5), per the chapter contract in
//   docs/research/fphys-ch10-wip/SPEC_CORE.md. Engine truth:
//   pin_check_fphys10.py — 103/103 ALL GREEN before prose.

const f10P = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g10P = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

export const fphys10P = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
export const t10p = (x: number, y: number, s: string, size = 13, color = f10P.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g10P}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const t10pp = (x: number, y: number, s: string, size = 13, color = f10P.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${g10P}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const l10p = (x1: number, y1: number, x2: number, y2: number, color = f10P.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
export const b10p = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
export const c10p = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
export const a10p = (x1: number, y1: number, x2: number, y2: number, color = f10P.ink, w = 1.8, dash = ''): string =>
  l10p(x1, y1, x2, y2, color, w, dash) + c10p(x2, y2, 3.5, color)
export const d10p = (cx: number, cy: number, fill = f10P.orange, r = 4.5): string => c10p(cx, cy, r, fill)

/* Figure 1 geometry — the visible register as one bar on a 400–700 nm scale:
 * six proportional bands (violet and blue drawn neutral on the faint teal with
 * dark ink, green/yellow/orange/red as warm saturated fills with bold white
 * labels), edge ticks 400/450/500/570/590/620/700, a dashed sodium 589 marker
 * riding above the yellow band, end notes pricing both edges, and a teal
 * verdict strip carrying the two-end energies. */

/* Figure 2 geometry — the two-end walk as a ledger: a violet box (λ = 400 nm →
 * ν = 7.49 × 10¹⁴ Hz, E = 298.9 kJ mol⁻¹), a red box (λ = 700 nm → ν = 4.28 ×
 * 10¹⁴ Hz, E = 170.7 kJ mol⁻¹), a teal verdict strip reading about twice the
 * energy, and a footnote on the never-blinking triangle. */

/* Figure 3 geometry — the complement law in two side-by-side panels: left,
 * Cu²⁺(aq) drinks the red 600–700 band (170.7–203 kJ mol⁻¹) and the survivor
 * banks pale blue; right, the leaf drinks red and blue and the survivor banks
 * green; each panel a three-chip vertical ledger (drink → removal → survivor)
 * with a full-width amber verdict strip on the law. */

/* Figure 4 geometry — the absorption-vs-emission flip as twin electronic
 * staircases for sodium's 589 nm line: left, the flame absorbs (photon in,
 * electron climbs ground → excited, amber arrow); right, the lamp emits
 * (electron falls excited → ground, orange arrow, photon out); amber verdict
 * strip: one law, two directions. */

/* Solution figure S1 geometry — the converter walk as two three-chip rows with
 * arrows: 589 nm → 5.09 × 10¹⁴ Hz → 1.698 × 10⁴ cm⁻¹ and 450 nm → 6.662 ×
 * 10¹⁴ Hz → 2.222 × 10⁴ cm⁻¹, each row closed by a teal verdict strip. */

/* Solution figure S2 geometry — the complement ledger: three stacked boxes
 * (Cu²⁺ drinks 600–700 nm at 170.7–203 kJ mol⁻¹ → red removed, never reaches
 * the eye → the survivor banks pale blue), arrows between, teal verdict last. */


export const lessonFphys1001: Lesson = {
  id: 'pchem-em-register-read',
  number: '10.1',
  title: 'The EM Register Read',
  concepts: [
    'the electromagnetic wave: electric and magnetic fields riding each other through empty space at c = 2.998 × 10⁸ m s⁻¹, tied by c = λν',
    'the photon: light arrives in indivisible coins of energy E = hν = hc/λ, with h = 6.626 × 10⁻³⁴ J s — higher frequency, richer coin',
    'the sodium walk: λ 589 nm → ν 5.09 × 10¹⁴ Hz → E 3.37 × 10⁻¹⁹ J = 2.11 eV = 203 kJ mol⁻¹ → ν̄ 1.698 × 10⁴ cm⁻¹',
    'the region ladder: radio ~10⁶ Hz → microwave (1 cm = 11.9 J mol⁻¹) → IR (5000 nm = 23.9 kJ mol⁻¹) → visible 400–700 nm → UV (200 nm = 598 kJ mol⁻¹) → X-ray → gamma — wavelength up, energy down',
    'the wavenumber ν̄ = 1/λ in cm⁻¹ — spectroscopy’s favorite ruler, born in this lesson; larger ν̄ means a richer photon',
    'the observing census: wavelengths read from kilometers (10³ m) down to picometers (10⁻¹² m) — one spectrum, seven rooms',
    'the chapter map: every later seat reads one rung — 10.2 counts light through solutions, 10.3 tastes microwave + IR, 10.4 jumps electrons with UV-vis, 10.6 trades in color',
  ],
  objectives: [
    'Name the three wave words — wavelength, frequency and speed — and run c = λν across them, as the sodium walk turns 589 nm into 5.09 × 10¹⁴ Hz.',
    'Price a photon two ways with E = hν and E = hc/λ using h = 6.626 × 10⁻³⁴ J s, and convert one sodium photon into 3.37 × 10⁻¹⁹ J, 2.11 eV and 203 kJ mol⁻¹.',
    'Recite the region ladder from radio (around 10⁶ Hz) to gamma (below 0.01 nm) with its probe energies — microwave 11.9 J mol⁻¹, IR 23.9 kJ mol⁻¹, UV 598 kJ mol⁻¹ — and seat any wavelength on its rung.',
    'Compute wavenumbers with ν̄ = 1/λ in cm⁻¹ and read them as an energy ruler — sodium’s 1.698 × 10⁴ cm⁻¹ against the UV probe’s 5.00 × 10⁴ cm⁻¹.',
    'Explain why the 200 nm photon burns (598 kJ mol⁻¹ crosses the roughly 400 kJ mol⁻¹ bond-breaking mark while sodium’s 203 never reaches it) and map the chapter: 10.2 counting, 10.3 tasters, 10.4 electronic jumps, 10.6 color.',
  ],
  prerequisites: ['fchem-bohr-spectrum'],
  sources: ['ncert-class-11-structure-of-atom', 'openstax-chemistry-2e', 'pavia-intro-spectroscopy'],
  blocks: [
    { kind: 'para', text: 'Walk home under a streetlight after dark and you are walking through an experiment. The lamp above you burns a salt called sodium, and sodium refuses to glow politely in every color at once. It pours out one yellow — one single yellow — and that yellow paints the whole street. Park a prism in that light and the beam does something almost rude: it refuses to spread into a rainbow the way sunlight does. It stays one stubborn yellow band, thin as a receipt line. That stubbornness is the best news in physics, because it means light can be read like a ledger. Every beam carries a number, every number prices a packet of energy, and the packet can be counted, spent and banked. This lesson teaches you to read that ledger. By the end, the streetlight’s yellow will not just look like honey — it will read as 589 nanometers, then as 5.09 × 10¹⁴ waves per second, then as 3.37 × 10⁻¹⁹ joules, then as 203 kilojoules per mole, then as 1.698 × 10⁴ waves per centimetre. Five prices, one photon, one walk.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-10-1-prism.webp', alt: 'a glass prism splitting a narrow beam of light into a fanned spectrum of warm colors on a dark table, the sodium-yellow line held intact in the incident beam', caption: 'a prism at work — the instrument that first taught us light can be sorted, priced and read line by line.' },
    { kind: 'para', text: 'The photograph holds the whole lesson in one frame. A prism sorts light because light is a wave — a ripple of electric and magnetic fields — and every wave carries a length you can measure. The photograph also hints at the deeper story: the beam entering the prism is not a smooth fluid but a stream of tiny packets, each packet carrying a fixed parcel of energy that the prism cannot change, only redirect. So this lesson runs two trades at once. First we learn the wave words — wavelength, frequency and one fixed speed — and the tidy equation that ties them. Then we learn the photon words — one constant, one equation — and start pricing the packets. Once both trades are learned, we spend them on one real beam, the sodium streetlight’s yellow, and walk it step by step from a measured color to a banked energy. Then we stand back and see the whole neighborhood: every color of light from radio whispers to gamma punches, arranged on one ladder that the rest of this chapter will climb rung by rung.' },
    { kind: 'heading', text: 'The Wave Anatomy: Three Words, One Speed' },
    { kind: 'para', text: 'Start with a rope. Flick one end and a hump travels down the line; flick it rhythmically and a train of humps marches along. Light behaves the same way, except the rope is invisible and there are two of them — an electric field and a magnetic field, each a ripple, each driving the other, neither needing air or water or any material to travel through. That is why sunlight crosses empty space to reach us. The whole arrangement is called an electromagnetic wave — the name simply says electric and magnetic ripples moving together — and everything in this lesson, from streetlight yellow to X-rays, is one of these waves. Before pricing anything, you need three words, and each one is smaller than it sounds.' },
    { kind: 'para', text: 'Word one: wavelength. Take the traveling ripple and measure the distance from one crest to the next crest — or trough to trough, or any repeating point to its next twin. That distance is the wavelength, written with the Greek letter λ. It is a pure length, so it wears length units. Light’s wavelengths run from kilometers at the laziest end down to picometers — a picometer is 10⁻¹² of a meter, a thousandth of a nanometer — at the most violent end. When we say the streetlight glows at 589 nm, we are reporting exactly this measurement: crest-to-crest, the yellow ripple repeats every 589 nanometers, where a nanometer is 10⁻⁹ of a meter. Small number, humble meaning — just the size of one repeat of the wave.' },
    { kind: 'para', text: 'Word two: frequency. Stand at one fixed point and count how many crests march past you each second. That count is the frequency, written with the Greek letter ν and measured in hertz — one hertz means one wave per second. Frequency is the wave’s tempo. A lazy radio wave saunters past at around 10⁶ crests per second; the yellow streetlight ripple sprints past at 5.09 × 10¹⁴ crests per second, as we will compute in a moment. Fast tempo means the wave repeats a lot in the time you spend watching it. Notice the trade hiding between the two words: if every crest marches at the same marching speed, then a wave with short repeats must pass often, and a wave with long repeats must pass seldom. Short wavelength and high frequency travel together; long wavelength and low frequency travel together. The trade is not a coincidence — it is bookkeeping, and the bookkeeping has a name.' },
    { kind: 'para', text: 'Word three: the speed. Every electromagnetic wave in empty space marches at exactly the same pace — the speed of light, c = 2.998 × 10⁸ m s⁻¹. That is about three hundred million meters every second, one fixed tempo for the entire family, from sluggish radio to furious gamma. One speed for everyone is what turns the two words above into one equation. Speed equals distance-per-repeat times repeats-per-second: the wave advances one wavelength per cycle, and cycles arrive at the frequency, so the march speed is λ times ν. Written out, the master tie of this whole lesson reads c = λν — the speed of light equals wavelength times frequency. Rearrange it and it becomes a converter: ν = c/λ turns a measured color into a counted tempo, and λ = c/ν runs the trade backward. The next figure draws the trade so you can see it rather than memorize it.' },
    { kind: 'figure', caption: 'wave anatomy in two panels: a short-wavelength wave repeating fast on the left, a long-wavelength wave repeating slowly on the right, both marching at the same speed c — the see-saw behind c = λν.', svg: fphys10K(680, 400, 'Two panels of wave anatomy: the left panel shows a short wavelength wave with four tight cycles labelled high frequency, the right panel shows a long wavelength wave with one lazy cycle labelled low frequency, each with a measuring bracket for one lambda, and a shared verdict strip reading c equals lambda times nu', [
      t10k(340, 24, 'wave anatomy — two shapes, one shared speed', 15, f10K.ink, 'middle', '700'),
      b10k(40, 46, 295, 252, f10K.white, f10K.sep, 8),
      t10k(187, 68, 'panel one — short λ', 13, f10K.orange, 'middle', '700'),
      t10k(187, 86, 'the wave repeats fast', 11, f10K.ink, 'middle'),
      `<path d="M 60 178 q 16 -50 32 0 q 16 50 32 0 q 16 -50 32 0 q 16 50 32 0 q 16 -50 32 0 q 16 50 32 0 q 16 -50 32 0 q 16 50 32 0" stroke="${f10K.orange}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
      l10k(60, 172, 60, 184, f10K.amber, 1.5), l10k(124, 172, 124, 184, f10K.amber, 1.5),
      a10k(60, 266, 124, 266, f10K.amber, 1.5),
      t10k(92, 284, 'one λ — short', 10.5, f10K.amber, 'middle', '700'),
      t10k(187, 306, 'high ν — many crests each second', 11.5, f10K.tealInk, 'middle', '700'),
      b10k(345, 46, 295, 252, f10K.white, f10K.sep, 8),
      t10k(492, 68, 'panel two — long λ', 13, f10K.teal, 'middle', '700'),
      t10k(492, 86, 'the wave repeats slow', 11, f10K.ink, 'middle'),
      `<path d="M 365 178 q 63.75 -50 127.5 0 q 63.75 50 127.5 0" stroke="${f10K.teal}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
      l10k(365, 172, 365, 184, f10K.tealInk, 1.5), l10k(620, 172, 620, 184, f10K.tealInk, 1.5),
      a10k(365, 266, 620, 266, f10K.tealInk, 1.5),
      t10k(492, 284, 'one λ — long', 10.5, f10K.tealInk, 'middle', '700'),
      t10k(492, 306, 'low ν — few crests each second', 11.5, f10K.tealInk, 'middle', '700'),
      b10k(40, 318, 600, 62, f10K.panel, f10K.teal, 8),
      t10k(340, 340, 'both waves march at the same c = 2.998 × 10⁸ m s⁻¹', 12.5, f10K.ink, 'middle', '700'),
      t10k(340, 362, 'c = λν ties the three words — short λ must ride with high ν, and the other way round', 11.5, f10K.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Read the figure as a see-saw, because it is one. The left panel’s wave is cramped — its crests crowd together, its wavelength is short, so its tempo must be high: many crests sweep past any fixed point each second. The right panel’s wave is stretched — one lazy repeat occupies the same room four tight ones did, so its tempo is low. But both ripples advance at the identical speed c; the figure’s verdict strip pins that speed for both panels. The see-saw law falls straight out: because c = λν holds for every member of the family, wavelength and frequency can never rise together. Clamp one, and the other is decided. That is why reading a color is the same act as counting a tempo — the two are one fact wearing two clothes, and the converter between the clothes is a single division.' },
    { kind: 'callout', tone: 'definition', title: 'The electromagnetic wave, defined', text: 'An ELECTROMAGNETIC WAVE is a traveling ripple of oscillating electric and magnetic fields that sustains itself through empty space — no medium required — and every such wave travels at the same speed in vacuum, c = 2.998 × 10⁸ m s⁻¹. Its shape is fixed by two measures: the wavelength λ, the crest-to-crest repeat distance, and the frequency ν, the number of crests passing a fixed point each second, bound together by c = λν. In five-year-old words: light is a wiggle that needs no rope, no water, no air — it carries its own invisible rope along. The wiggle’s width is the wavelength, the wiggle’s tempo is the frequency, and every wiggle, fat or skinny, races along at the very same speed. Width times tempo always lands on that same speed — that is the see-saw every color obeys.' },
    { kind: 'heading', text: 'The Photon: Light Arrives in Coins' },
    { kind: 'para', text: 'The wave story is half the truth, and the half that surprises people is the other half. Light does not deliver its energy smoothly, like a river filling a pond. It delivers in packets — indivisible little coins, each carrying one fixed parcel of energy and no more. The packet is called a photon, and the name earns its keep: you cannot receive half a photon, any more than a vending machine can accept half a coin. A dim beam simply sends fewer coins per second; a bright beam sends more. But the brightness never changes what each individual coin is worth — that price is set by something else entirely, and the something else is the wave’s tempo.' },
    { kind: 'para', text: 'Here is the price tag, and it is the most consequential equation in this chapter: E = hν. The E is the energy carried by one photon. The ν is the frequency you already know — crests per second. And h is a constant of nature called the Planck constant, h = 6.626 × 10⁻³⁴ J s, measured in joule-seconds. The number is astonishingly small, and that smallness is the reason light feels smooth to us: single coins are nearly worthless, so a beam delivering trillions of trillions of them per second feels like a continuous flow. But the law inside the equation is bold and simple. Energy per coin rides on frequency alone — double the tempo, double the price. Slow radio coins are nearly free; the fast yellow coins of the streetlight carry real money; ultraviolet coins carry enough to spend on breaking chemical bonds.' },
    { kind: 'para', text: 'Because frequency and wavelength are locked by c = λν, the price tag has a second face. Substitute ν = c/λ into E = hν and you get E = hc/λ — energy per coin equals two constants over the wavelength. This form makes the see-saw financial: short wavelength means expensive photons, long wavelength means cheap ones. The two faces are the same law, and you should feel free to use whichever the problem hands you. A color on your desk? Take E = hc/λ. A tempo from a datasheet? Take E = hν. In both cases h and c are the same two faithful constants — 6.626 × 10⁻³⁴ J s and 2.998 × 10⁸ m s⁻¹ — and the walk we run next uses both faces on the very same photon, just to prove they agree.' },
    { kind: 'para', text: 'One honest warning about sizes before we price anything. One photon’s energy — a few times 10⁻¹⁹ joules for visible light — is far too small to feel or to weigh usefully on its own. Chemistry never meets a single photon; it meets them by the mole, the chemist’s crowd of 6.022 × 10²³. So the working numbers of this chapter are usually mole-prices: what a whole crowd of photons banks. The streetlight’s yellow coin is priced around 10⁻¹⁹ joules alone, but a mole of those coins banks around 10⁵ joules — hundreds of kilojoules, which is real chemistry money, the same scale as the energy locked inside chemical bonds. Keep both scales in your head: the coin price in joules for one packet, the crowd price in kilojoules per mole for the mole. The sodium walk, coming now, will carry one photon across both scales without dropping it.' },
    { kind: 'callout', tone: 'definition', title: 'The photon and its price, defined', text: 'A PHOTON is one indivisible packet of electromagnetic energy — light delivers energy only in whole photons, never in fractions. The energy of a single photon is E = hν, where ν is the wave’s frequency and h is the PLANCK CONSTANT, h = 6.626 × 10⁻³⁴ J s. Since ν = c/λ, the same price can be written E = hc/λ. Photon energy is proportional to frequency and inversely proportional to wavelength: faster tempo, richer coin; longer wave, cheaper coin. In five-year-old words: light is not a smooth juice poured out of a jug — it is a bag of coins, and the machine only accepts whole coins. Each coin’s worth is decided by how fast the wiggle shivers. Slow shiver, penny. Fast shiver, banknote. The fastest shivers carry enough money to buy a broken bond.' },
    { kind: 'heading', text: 'The Sodium Walk: One Yellow Photon, Priced Four Ways' },
    { kind: 'para', text: 'Now put the tools to work on the beam you met at the door. The sodium streetlight pours out one yellow line, and the spectroscope pins that line at λ = 589 nm — 589 × 10⁻⁹ of a meter, a hair’s-breadth repeat distance. Everything that follows is three honest steps, each using one equation you already own, and each landing on a number you should keep for the rest of your chemistry life. This is the walk the whole chapter is named for: a register read, one measured color converted into every currency a chemist spends.' },
    { kind: 'para', text: 'Step one: color into tempo. The wave’s speed is fixed at c = 2.998 × 10⁸ m s⁻¹, and the master tie c = λν rearranges to ν = c/λ. Feed the numbers: 2.998 × 10⁸ m s⁻¹ divided by 589 × 10⁻⁹ m gives ν = 5.09 × 10¹⁴ Hz. Stop and feel that number. While you read this sentence, more than five hundred trillion crests of yellow light sweep past your eye every second. The division always works this way — meter after meter of march speed chopped into nanometer-sized repeats yields hundreds of trillions of repeats per second, because 10⁸ divided by 10⁻⁹ lands near 10¹⁷ before the 589 trims it down. Visible-light frequencies live in the 10¹⁴–10¹⁵ neighborhood, and you have just computed one honestly.' },
    { kind: 'para', text: 'Step two: tempo into coin price. Multiply by the Planck constant: E = hν = 6.626 × 10⁻³⁴ J s × 5.09 × 10¹⁴ Hz = 3.37 × 10⁻¹⁹ J. That is the price of one yellow photon — one three-thousandth of a billionth of a billionth of a joule, give or take. Small, as promised, and utterly precise: every single photon in that streetlight beam carries exactly this parcel and no other. Chemists often rescale the same price in electronvolts, a unit sized for atomic work — one electronvolt is the energy one electron gains crossing one volt, and our photon reads 2.11 eV (the handy mental shortcut 1240/589 lands on the same number). Same price, smaller clothes.' },
    { kind: 'para', text: 'Step three: coin price into crowd price. Multiply by the crowd: 3.37 × 10⁻¹⁹ J per photon times 6.022 × 10²³ photons per mole banks 203 kJ mol⁻¹. Now the number speaks chemistry. Two hundred and three kilojoules per mole is the same scale as the bond energies you have met — the price of pulling real molecules apart. A mole of yellow photons carries enough money to start unfastening the chemical world, if the molecules agree to accept the coins. You can check the whole walk in one move with the second face of the price tag: E = hc/λ with λ = 589 × 10⁻⁹ m lands on the identical 3.37 × 10⁻¹⁹ J per photon — both faces agree, as they must. The next figure banks the walk as a ledger, one box per step.' },
    { kind: 'figure', caption: 'the sodium walk as a ledger: 589 nm measured, converted to 5.09 × 10¹⁴ Hz, priced at 3.37 × 10⁻¹⁹ J, rescaled to 2.11 eV and 203 kJ mol⁻¹ — with the wavenumber verdict waiting at the bottom.', svg: fphys10K(680, 470, 'The sodium walk ledger: a measured box for lambda 589 nanometres, a conversion box for nu equals c over lambda equals 5.09 times 10 to the 14 hertz, a price box for E equals h nu equals 3.37 times 10 to the minus 19 joules, a units box for 2.11 electronvolts equals 203 kilojoules per mole, and a teal verdict box with wavenumber 1.698 times 10 to the 4 per centimetre', [
      t10k(340, 24, 'the sodium walk — one yellow photon, priced four ways', 15, f10K.ink, 'middle', '700'),
      b10k(40, 42, 600, 62, f10K.white, f10K.sep, 8),
      t10k(340, 64, 'measure the color: λ = 589 nm', 13, f10K.ink, 'middle', '700'),
      t10k(340, 88, 'the sodium streetlight’s single yellow line, crest to crest', 11, f10K.tealInk, 'middle'),
      a10k(340, 106, 340, 122, f10K.ink, 2),
      b10k(40, 124, 600, 62, f10K.white, f10K.sep, 8),
      t10k(340, 146, 'trade it for tempo: ν = c/λ = 5.09 × 10¹⁴ Hz', 13, f10K.ink, 'middle', '700'),
      t10k(340, 170, '2.998 × 10⁸ m s⁻¹ ÷ 589 × 10⁻⁹ m — hundreds of trillions of crests per second', 11, f10K.tealInk, 'middle'),
      a10k(340, 188, 340, 204, f10K.ink, 2),
      b10k(40, 206, 600, 62, f10K.white, f10K.sep, 8),
      t10k(340, 228, 'price one photon: E = hν = 3.37 × 10⁻¹⁹ J', 13, f10K.ink, 'middle', '700'),
      t10k(340, 252, '6.626 × 10⁻³⁴ J s × 5.09 × 10¹⁴ Hz — E = hc/λ lands on the same coin', 11, f10K.tealInk, 'middle'),
      a10k(340, 270, 340, 286, f10K.ink, 2),
      b10k(40, 288, 600, 62, f10K.panel, f10K.amber, 8),
      t10k(340, 310, 'speak the chemist’s units: 2.11 eV = 203 kJ mol⁻¹', 13, f10K.ink, 'middle', '700'),
      t10k(340, 334, 'a mole of yellow photons banks 203 kJ — bond-scale money', 11, f10K.tealInk, 'middle'),
      a10k(340, 352, 340, 368, f10K.ink, 2),
      b10k(40, 370, 600, 62, f10K.panel, f10K.teal, 8),
      t10k(340, 392, 'wavenumber verdict: ν̄ = 1/λ = 1.698 × 10⁴ cm⁻¹', 13, f10K.ink, 'middle', '700'),
      t10k(340, 416, 'four prices, one photon — and spectroscopy’s favorite ruler is already in your hand', 11, f10K.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Read the ledger top to bottom and you have read the entire lesson so far in one picture: measure a color, trade it for a tempo, price the coin, rescale for the crowd. The amber box is the one to remember at exam time — 203 kJ mol⁻¹ is the number a chemist quotes, because chemistry happens to crowds, not to lone photons. The teal box at the bottom introduces the last conversion of the walk, and it deserves its own section, because that little inverted unit — waves per centimetre — is about to become the ruler you use for the rest of spectroscopy. Before the ruler, though, we owe the walk one wider view: where does yellow sit among all the colors light can wear?' },
    { kind: 'heading', text: 'The Region Ladder: Seven Rooms, One See-Saw' },
    { kind: 'para', text: 'Visible light — the band your eye reads, 400 to 700 nm — is one narrow room in a seven-room house. The full house is called the electromagnetic spectrum, and it stretches across fifteen powers of ten: from waves a kilometer long (10³ m) down to gamma rays shorter than a picometer (10⁻¹² m). Every room is the same physics — one speed, one see-saw, one price law — and the rooms differ only in wavelength, which means they differ only in coin price. Walk the house from the ground floor up. Radio waves are the longest and laziest: more than a meter, some kilometers, with frequencies around 10⁶ Hz — coins worth almost nothing. Microwaves shrink to between a millimeter and a meter; our workhorse probe is a 1 cm photon, and a mole of those banks just 11.9 J mol⁻¹ — warming money, not breaking money.' },
    { kind: 'para', text: 'Infrared comes next, from 700 nm out to 1 mm, with frequencies around 10¹³ Hz; our probe there is a 5000 nm photon, priced at 23.9 kJ mol⁻¹ — a thousand times richer than the microwave coin, still shy of bond money. Then the visible room, 400–700 nm, where sodium’s yellow and its 203 kJ mol⁻¹ live alongside every color you have ever seen. Above it the ultraviolet room, 10 to 400 nm, turns serious: our probe is a 200 nm photon worth 598 kJ mol⁻¹ per mole — comfortably past the scale where chemical bonds start to break, which is exactly why the Sun’s UV burns skin while its visible warmth does not. The X-ray room, 0.01 to 10 nm, prices its coins higher still, and the gamma room — below 0.01 nm — carries the richest photons in nature, the only light born inside atomic nuclei. The next figure draws the whole house as one bar, with sodium’s yellow pinned where it belongs.' },
    { kind: 'figure', caption: 'the electromagnetic ladder as one bar from 10³ m to 10⁻¹² m: seven warm-colored rooms from radio to gamma, decade ticks below, and sodium’s 589 nm line marked inside the visible sliver.', svg: fphys10K(680, 340, 'The electromagnetic spectrum as one horizontal bar from 10 to the 3 metres down to 10 to the minus 12 metres, split into seven labeled regions radio, microwave, infrared, visible, ultraviolet, X-ray and gamma, with a dashed marker for the 589 nanometre sodium line inside the visible band and an amber verdict strip on the wavelength energy see-saw', [
      t10k(340, 22, 'the electromagnetic ladder — fifteen powers of ten, seven rooms', 15, f10K.ink, 'middle', '700'),
      l10k(414.6, 66, 414.6, 118, f10K.ink, 1.5, '5 4'),
      c10k(414.6, 56, 13, f10K.panel, f10K.amber, 2),
      t10kp(414.6, 60, '589', 11, f10K.ink, 'middle', '700'),
      t10k(398, 60, 'sodium’s yellow — 589 nm', 11, f10K.amber, 'end', '700'),
      b10k(70, 78, 112, 40, f10K.mid, f10K.mid, 3),
      b10k(182, 78, 112, 40, f10K.teal, f10K.teal, 3),
      b10k(294, 78, 117.8, 40, f10K.amber, f10K.amber, 3),
      b10k(411.8, 78, 9, 40, f10K.orange, f10K.orange, 2),
      b10k(420.8, 78, 59.9, 40, f10K.red, f10K.red, 3),
      b10k(480.7, 78, 112, 40, f10K.green, f10K.green, 3),
      b10k(592.7, 78, 37.3, 40, f10K.tealInk, f10K.tealInk, 3),
      l10k(70, 118, 70, 124, f10K.ink, 1.5), l10k(182, 118, 182, 124, f10K.ink, 1.5), l10k(294, 118, 294, 124, f10K.ink, 1.5), l10k(480.7, 118, 480.7, 124, f10K.ink, 1.5), l10k(630, 118, 630, 124, f10K.ink, 1.5),
      t10k(70, 136, '10³ m', 10.5, f10K.ink, 'middle'), t10k(182, 136, '1 m', 10.5, f10K.ink, 'middle'), t10k(294, 136, '1 mm', 10.5, f10K.ink, 'middle'), t10k(480.7, 136, '1 nm', 10.5, f10K.ink, 'middle'), t10k(630, 136, '10⁻¹² m', 10.5, f10K.ink, 'middle'),
      t10k(126, 158, 'radio', 11.5, f10K.ink, 'middle', '700'), t10k(126, 174, 'around 10⁶ Hz', 10.5, f10K.tealInk, 'middle'),
      t10k(238, 158, 'microwave', 11.5, f10K.ink, 'middle', '700'), t10k(238, 174, '1 cm = 11.9 J mol⁻¹', 10.5, f10K.tealInk, 'middle'),
      t10k(352, 158, 'IR', 11.5, f10K.ink, 'middle', '700'), t10k(352, 174, '5000 nm = 23.9 kJ mol⁻¹', 10.5, f10K.tealInk, 'middle'),
      t10k(416, 158, 'visible', 11.5, f10K.ink, 'middle', '700'), t10k(416, 174, '400–700 nm', 10.5, f10K.ink, 'middle'),
      t10k(451, 196, 'UV', 11.5, f10K.ink, 'middle', '700'), t10k(451, 212, '200 nm = 598 kJ mol⁻¹', 10.5, f10K.tealInk, 'middle'),
      t10k(537, 158, 'X-ray', 11.5, f10K.ink, 'middle', '700'), t10k(537, 174, '0.01–10 nm', 10.5, f10K.tealInk, 'middle'),
      t10k(606, 196, 'gamma', 11.5, f10K.ink, 'middle', '700'), t10k(600, 212, 'below 0.01 nm', 10.5, f10K.tealInk, 'middle'),
      t10k(340, 238, '← longer λ, cheaper photons        shorter λ, richer photons →', 11, f10K.ink, 'middle'),
      b10k(40, 254, 600, 62, f10K.panel, f10K.amber, 8),
      t10k(340, 276, 'the see-saw law: wavelength climbs, coin price sinks — always', 12.5, f10K.ink, 'middle', '700'),
      t10k(340, 298, 'from radio’s 10⁶ Hz whispers to gamma’s picometer punches, every room is one rung of one ladder', 11, f10K.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Stand back from the figure and read its shape. The bar runs left to right through fifteen decades — from 10³ m, a wavelength you could pace out in a field, down to 10⁻¹² m, smaller than any atom’s comfortable size. The rooms are not evenly famous: the visible sliver where sodium’s marker rises is one part in a hundred thousand of the whole bar, which is worth a pause — everything you have ever seen occupies a strip thinner than the line that marks it. Below the bar, each room carries its probe price, and the prices fall as the wavelengths grow: 598 kJ mol⁻¹ at 200 nm, 203 at 589, 23.9 at 5000, 11.9 joules at a centimeter. The see-saw never takes a day off. The dashed marker through the visible sliver is this chapter’s through-line: the streetlight photon, seated exactly where 589 nm belongs.' },
    { kind: 'para', text: 'The ladder deserves a table, because exam questions live in tables. Below, each room lists its wavelength home, the probe photon this chapter prices, and who in the chapters ahead reads that rung. Every number in it is one you have already seen computed or pinned — nothing new, just the same ledger wearing rows.' },
    { kind: 'table', caption: 'the region ladder — seven rooms of the electromagnetic spectrum with this chapter’s probe photons (probe energies per mole of photons; NCERT and OpenStax registers)', head: ['region', 'wavelength home', 'our probe photon (per mole)', 'who reads this rung'], rows: [
      ['radio', 'more than ~1 m, up to kilometers (10³ m)', '~10⁶ Hz photons — nearly free coins', 'the ladder’s floor; broadcast territory, no seat below lives here'],
      ['microwave', '~1 mm to 1 m', '1 cm = 11.9 J mol⁻¹ — warming money only', '10.3, the rotation taster'],
      ['infrared', '700 nm to 1 mm', '5000 nm = 23.9 kJ mol⁻¹', '10.3, the vibration taster'],
      ['visible', '400–700 nm', '589 nm = 203 kJ mol⁻¹ (sodium’s yellow)', '10.2 counts light through solutions; 10.6 trades in color'],
      ['ultraviolet', '10–400 nm', '200 nm = 598 kJ mol⁻¹ — past the bond-breaking mark', '10.4, the electronic jump'],
      ['X-ray', '0.01–10 nm', 'coins far past the bond-breaking mark', 'core-electron territory, met again in 10.5’s census'],
      ['gamma', 'below 0.01 nm', 'the richest coins in nature — nuclear-born', 'beyond this chapter’s seats'],
    ] },
    { kind: 'para', text: 'One more reading of the table before the ruler. Notice the fourth column is the chapter map in disguise — every remaining seat of this book plants its flag on exactly one rung. That is not a slogan; it is the physics of why spectroscopy exists. Molecules can only spend photon money on the chores the photon can afford, so each rung’s price selects which molecular chore it can pay for: microwaves pay for spinning, infrared pays for vibrating, visible and ultraviolet pay for electron jumps. Price the photon and you have already chosen the experiment. The figure that follows makes the money argument directly, drawing the four probe prices as bars against the bond-breaking mark.' },
    { kind: 'heading', text: 'The Wavenumber: Spectroscopy’s Favorite Ruler, Born Here' },
    { kind: 'para', text: 'Now meet the ruler. Flip the wavelength upside down: divide one by λ and you get the number of waves packed into one centimetre — the wavenumber, written ν̄ and read in cm⁻¹, inverse centimetres. Where λ asks how long one wave is, ν̄ asks how many waves fit in a centimetre’s worth of room. Sodium’s yellow line: λ = 589 nm = 5.89 × 10⁻⁵ cm, so ν̄ = 1/λ = 1.698 × 10⁴ cm⁻¹. About seventeen thousand yellow waves fit side by side in a single centimetre. The wavenumber is born right here, in this lesson, and spectroscopy will never let it go: infrared spectra are printed in cm⁻¹, Raman shifts in cm⁻¹, rotational line tables in cm⁻¹. Learn to feel it now and the rest of the chapter reads like a price list.' },
    { kind: 'para', text: 'Why do spectroscopists prefer an upside-down wavelength? Two reasons, both practical. First, the ruler runs the same direction as energy: because E = hc/λ, halving λ doubles the coin price, and ν̄ rises exactly in step. Bigger ν̄, richer photon — no mental flip required, unlike wavelength where bigger means cheaper. Check it with our two registered probes: sodium’s 589 nm reads 1.698 × 10⁴ cm⁻¹, the UV probe’s 200 nm reads 5.00 × 10⁴ cm⁻¹, and the ratio 5.00/1.698 is 2.94 — which is precisely 598/203. The ruler and the energy agree to three digits, because they are the same information in different clothes. Second, wavenumbers keep honest spacing across fifteen decades of wavelengths: a difference of a thousand cm⁻¹ means the same proportional hop wherever you sit on the ladder.' },
    { kind: 'callout', tone: 'definition', title: 'The wavenumber, defined', text: 'The WAVENUMBER ν̄ of light is the reciprocal of its wavelength, ν̄ = 1/λ, quoted in cm⁻¹ — the number of wave repeats packed into one centimetre of travel. It is proportional to photon energy through E = hc ν̄, so it serves as a direct energy ruler: larger ν̄ means a richer photon, and spectroscopic features at higher wavenumber correspond to more energetic light. In five-year-old words: wavelength measures one wave with a ruler; wavenumber counts how many waves squeeze into a centimetre, like counting how many pickets fit in one fence panel. Fewer, fatter pickets mean a lazy cheap wave; more, thinner pickets mean a fast expensive one. The count and the money climb the same staircase — that is why the whole trade keeps its books in cm⁻¹.' },
    { kind: 'para', text: 'The money argument deserves its own picture, and the figure below draws it. Four probe photons, four bars on one kilojoule-per-mole scale: the microwave coin’s 11.9 J mol⁻¹ barely leaves the axis; the IR probe’s 23.9 kJ mol⁻¹ makes a stubby bar; sodium’s yellow climbs to 203; the UV probe towers at 598. Over them all falls a dashed line near 400 kJ mol⁻¹ — the rough scale at which typical chemical bonds start to unfasten when a photon pays for it. Bars that end short of the line can warm and wiggle molecules but cannot break them; bars that cross it can. One glance explains why a microwave oven heats your lunch without unmaking it, why infrared only shivers bonds, and why ultraviolet burns.' },
    { kind: 'figure', caption: 'the photon-energy probes: 11.9 J mol⁻¹, 23.9, 203 and 598 kJ mol⁻¹ as bars on one scale, with the dashed bond-breaking mark near 400 kJ mol⁻¹ — only the UV bar crosses it.', svg: fphys10K(680, 420, 'Photon energy probe bars on a 0 to 650 kilojoule per mole scale: a sliver for the microwave probe at 11.9 joules per mole, a short bar for the infrared probe at 23.9 kilojoules per mole, a mid bar for sodium yellow at 203, a long bar for the ultraviolet probe at 598, a dashed bond-breaking marker near 400, and a red verdict strip on why UV burns', [
      t10k(340, 22, 'the photon-energy probes — who can break a bond?', 15, f10K.ink, 'middle', '700'),
      l10k(223.8, 70, 223.8, 300, f10K.faint, 1), l10k(297.7, 70, 297.7, 300, f10K.faint, 1), l10k(371.5, 70, 371.5, 300, f10K.faint, 1), l10k(445.4, 70, 445.4, 300, f10K.faint, 1), l10k(519.2, 70, 519.2, 300, f10K.faint, 1), l10k(593.1, 70, 593.1, 300, f10K.faint, 1),
      t10k(445.4, 58, 'dashed mark: ~400 kJ mol⁻¹ — bonds start breaking', 11, f10K.red, 'middle', '700'),
      l10k(445.4, 64, 445.4, 300, f10K.red, 1.8, '6 4'),
      l10k(150, 70, 150, 300, f10K.ink, 1.8),
      t10k(142, 96, 'UV probe · 200 nm', 11.5, f10K.ink, 'end', '700'),
      b10k(150, 82, 441.6, 22, f10K.red, f10K.red, 4),
      t10kp(584, 97, '598 kJ mol⁻¹', 12, f10K.white, 'end', '700'),
      t10k(142, 148, 'sodium’s yellow · 589 nm', 11.5, f10K.ink, 'end', '700'),
      b10k(150, 134, 149.9, 22, f10K.amber, f10K.amber, 4),
      t10kp(294, 149, '203 kJ mol⁻¹', 12, f10K.white, 'end', '700'),
      t10k(142, 200, 'IR probe · 5000 nm', 11.5, f10K.ink, 'end', '700'),
      b10k(150, 186, 17.7, 22, f10K.orange, f10K.orange, 4),
      t10k(174, 200, '23.9 kJ mol⁻¹', 11, f10K.ink, 'start', '700'),
      t10k(142, 252, 'microwave probe · 1 cm', 11.5, f10K.ink, 'end', '700'),
      b10k(150, 238, 1.5, 22, f10K.teal, f10K.teal, 1),
      t10k(174, 252, '11.9 J mol⁻¹', 11, f10K.ink, 'start', '700'),
      t10k(223.8, 314, '100', 10.5, f10K.ink, 'middle'), t10k(297.7, 314, '200', 10.5, f10K.ink, 'middle'), t10k(371.5, 314, '300', 10.5, f10K.ink, 'middle'), t10k(445.4, 314, '400', 10.5, f10K.ink, 'middle'), t10k(519.2, 314, '500', 10.5, f10K.ink, 'middle'), t10k(593.1, 314, '600', 10.5, f10K.ink, 'middle'), t10k(150, 314, '0', 10.5, f10K.ink, 'middle'),
      t10k(636, 314, 'kJ mol⁻¹', 10.5, f10K.ink, 'end'),
      b10k(40, 330, 600, 62, f10K.panel, f10K.red, 8),
      t10k(340, 352, 'past the dashed mark, a photon can unfasten bonds — 598 clears it, 203 and below never reach', 12.5, f10K.ink, 'middle', '700'),
      t10k(340, 374, 'why ultraviolet burns skin and streetlights only make light', 11, f10K.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Read the bars as a verdict, because they are one. The microwave bar cannot even be seen against the mark — its whole mole-bank is 11.9 joules, thirty-odd thousand times short of the 400 kJ line, which is why microwaves spin molecules and warm food but never shred it. The IR bar reaches barely six percent of the mark: enough to set bonds vibrating, not breaking. Sodium’s yellow climbs to about half the mark — real money, but bonds refuse the coin; a streetlight can shine on your hand all night with nothing worse than warmth. The UV bar crosses the line with a third to spare, and anything past the line pays for unfastening bonds — the chemistry of sunburn. Keep the dashed line in your head; the exercises will ask you to place photons against it, and the whole discipline of photochemistry lives on which side of that line a photon lands.' },
    { kind: 'heading', text: 'The Chapter Map: Six Seats, One Ladder' },
    { kind: 'para', text: 'This lesson built the ladder; the rest of the chapter climbs it. Seat by seat, here is the route, and every stop is one rung you can already price. Next, seat 10.2 counts light through solutions: a beam of visible or ultraviolet light enters a sample, and the seat’s law — Beer-Lambert — computes exactly how much of the money gets absorbed on the way through. It is the accounting office of the chapter; its currency is the photon money you priced today. After that, seat 10.3 sends two tasters down the lower rungs: a microwave taster that spins whole molecules, and an infrared taster that sets bonds vibrating. Both write their results in wavenumbers — the ruler born in this lesson — so today’s ν̄ = 1/λ is their daily handwriting.' },
    { kind: 'para', text: 'Higher up, seat 10.4 works the ultraviolet-visible rung, where photons are rich enough to jump electrons between orbitals — the electronic jumps behind everything from β-carotene’s orange to the deep colors of metal complexes. Its window is the same visible-UV money you priced here at 203 and 598 kJ mol⁻¹. Then seat 10.5 takes the census of instruments, and seat 10.6 closes the chapter at the visible rung itself, where the see-saw becomes the world you see: it formalizes c = λν and ν̄ = 1/λ, walks the visible band color by color, and explains why copper solutions glow blue and sodium lamps glow yellow — absorption, reflection and the color that survives. Note what 10.6 will revisit: our own streetlight walk, back for an encore at its home rung.' },
    { kind: 'para', text: 'So the map is a ladder, the ladder is a price list, and the price list is one see-saw. Measure a wavelength anywhere on it, and you now hold every other number on the line: tempo from c = λν, coin from E = hν, crowd price from the mole, ruler position from ν̄ = 1/λ. The streetlight you walked under at the start is now a fully priced line item — 589 nm, 5.09 × 10¹⁴ Hz, 3.37 × 10⁻¹⁹ J, 2.11 eV, 203 kJ mol⁻¹, 1.698 × 10⁴ cm⁻¹. The exercises next send bluer photons, longer photons and picometer photons down the same walk, and the quiz checks that the ladder has become reflex. When you can run the walk on any wavelength handed to you, this lesson has done its job, and the chapter is ready to climb.' },
    { kind: 'terms', items: [
      { term: 'wavelength (λ)', def: 'the crest-to-crest repeat distance of a light wave, in metres; light’s λ runs from 10³ m (radio) down to 10⁻¹² m (gamma), with sodium’s yellow at 589 nm.' },
      { term: 'frequency (ν)', def: 'the count of crests passing a fixed point each second, in hertz; tied to wavelength by c = λν — sodium’s yellow repeats 5.09 × 10¹⁴ times per second.' },
      { term: 'speed of light (c)', def: 'the one marching speed shared by every electromagnetic wave in vacuum, c = 2.998 × 10⁸ m s⁻¹ — the constant that makes c = λν a converter.' },
      { term: 'photon', def: 'one indivisible packet of light energy; beams differ only in coins per second, never in half-coins. One yellow photon carries 3.37 × 10⁻¹⁹ J.' },
      { term: 'Planck constant (h)', def: 'the coin-pricing constant of nature, h = 6.626 × 10⁻³⁴ J s; it converts tempo into money through E = hν, or wavelength into money through E = hc/λ.' },
      { term: 'electromagnetic spectrum', def: 'the full seven-room house of light — radio, microwave, infrared, visible (400–700 nm), ultraviolet, X-ray, gamma — one physics, fifteen decades of wavelength.' },
      { term: 'wavenumber (ν̄)', def: 'the reciprocal wavelength ν̄ = 1/λ in cm⁻¹ — spectroscopy’s energy ruler, born in this lesson; sodium’s line reads 1.698 × 10⁴ cm⁻¹ and the UV probe 5.00 × 10⁴ cm⁻¹.' },
      { term: 'bond-breaking mark', def: 'the rough photon price near 400 kJ mol⁻¹ above which photons can unfasten chemical bonds; the 200 nm UV probe clears it at 598, sodium’s 203 never reaches it.' },
    ] },
    { kind: 'exercises', title: 'Work the register', sets: [
      { level: 'L2', questions: [
        { q: 'A violet-blue museum lamp floods a display with light at λ = 450 nm — bluer and tighter than sodium’s streetlight yellow. Run the full sodium-style walk on this color: convert 450 nm to a frequency, price one photon in joules, bank a mole of them in kilojoules, and say how the crowd price compares with sodium’s 203 kJ mol⁻¹.',
          solution: 'Sol. Convert the color to a tempo first: λ = 450 nm = 450 × 10⁻⁹ m, and ν = c/λ = 2.998 × 10⁸ ÷ 450 × 10⁻⁹ = 6.662 × 10¹⁴ Hz — a faster shiver than sodium’s 5.09 × 10¹⁴, as bluer light owes. Now, price one coin with E = hν: 6.626 × 10⁻³⁴ J s × 6.662 × 10¹⁴ Hz = 4.414 × 10⁻¹⁹ J per photon. So, bank the crowd: 4.414 × 10⁻¹⁹ J × 6.022 × 10²³ per mole lands at 265.8 kJ mol⁻¹. So, stand it beside the register: sodium’s yellow banks 203 kJ mol⁻¹, and 265.8 is about 31 percent more — the see-saw kept its promise, because the shorter wavelength rode the higher price. Hence, the 450 nm photon carries ν = 6.662 × 10¹⁴ Hz and E = 4.414 × 10⁻¹⁹ J, banking 265.8 kJ mol⁻¹ — bluer than sodium and richer by a third.',
          answer: 'ν = 6.662 × 10¹⁴ Hz, E = 4.414 × 10⁻¹⁹ J per photon, 265.8 kJ mol⁻¹ per mole — about 31% richer than sodium’s 203',
          figures: [{ caption: 'the 450 nm walk as a ledger: 6.662 × 10¹⁴ Hz, then 4.414 × 10⁻¹⁹ J, then 265.8 kJ mol⁻¹ — a bluer coin than sodium’s 203.', svg: fphys10K(640, 310, 'The 450 nanometre walk ledger: a box for nu equals c over lambda equals 6.662 times 10 to the 14 hertz, a box for E equals h nu equals 4.414 times 10 to the minus 19 joules, a box banking 265.8 kilojoules per mole, and a teal verdict comparing it with sodium at 203 kilojoules per mole', [
            t10k(320, 24, 'the 450 nm walk — a bluer photon priced', 14.5, f10K.ink, 'middle', '700'),
            b10k(40, 44, 560, 44, f10K.white, f10K.sep, 6),
            t10k(320, 64, 'tempo: ν = c/λ = 6.662 × 10¹⁴ Hz', 12.5, f10K.ink, 'middle', '700'),
            t10k(320, 80, '2.998 × 10⁸ ÷ 450 × 10⁻⁹ — faster than sodium’s 5.09 × 10¹⁴', 11, f10K.tealInk, 'middle'),
            b10k(40, 96, 560, 44, f10K.white, f10K.sep, 6),
            t10k(320, 116, 'one coin: E = hν = 4.414 × 10⁻¹⁹ J', 12.5, f10K.ink, 'middle', '700'),
            t10k(320, 132, '6.626 × 10⁻³⁴ × 6.662 × 10¹⁴ — the second face hc/λ agrees', 11, f10K.tealInk, 'middle'),
            b10k(40, 148, 560, 44, f10K.white, f10K.sep, 6),
            t10k(320, 168, 'the crowd: 265.8 kJ mol⁻¹', 12.5, f10K.ink, 'middle', '700'),
            t10k(320, 184, '4.414 × 10⁻¹⁹ × 6.022 × 10²³ — bond-scale money, still shy of the ~400 mark', 11, f10K.tealInk, 'middle'),
            b10k(40, 200, 560, 44, f10K.panel, f10K.teal, 6),
            t10k(320, 220, 'verdict: 265.8 against sodium’s 203 kJ mol⁻¹ — bluer, richer by ~31%', 12.5, f10K.ink, 'middle', '700'),
            t10k(320, 236, 'shorter λ, richer coin — the see-saw never rests', 11, f10K.tealInk, 'middle'),
            b10k(40, 252, 560, 44, f10K.panel, f10K.amber, 6),
            t10k(320, 272, 'ruler check: ν̄ = 1/λ = 2.22 × 10⁴ cm⁻¹ — above sodium’s 1.698 × 10⁴', 12.5, f10K.ink, 'middle', '700'),
            t10k(320, 288, 'the wavenumber read the same verdict before the arithmetic did', 11, f10K.tealInk, 'middle'),
          ]) }] },
        { q: 'The infrared probe of the region ladder is a 5000 nm photon. Convert 5000 nm to a frequency, check it against the ladder’s promise that infrared lives near 10¹³ Hz, and use the register to state the probe’s mole price. Where does that price seat the photon — below or above the microwave probe’s 11.9 J mol⁻¹, and by roughly what factor?',
          solution: 'Sol. Convert first: 5000 nm = 5 × 10⁻⁶ m, so ν = c/λ = 2.998 × 10⁸ ÷ 5 × 10⁻⁶ = 5.996 × 10¹³ Hz. Now, check the ladder: the register pins infrared near 10¹³ Hz, and 5.996 × 10¹³ is just under 6 × 10¹³ — the computation landed on its rung. So, read the price from the register: the 5000 nm probe banks 23.9 kJ mol⁻¹, pinned in the table and on the probe bars. So, seat it against the neighbor below: 23.9 kJ mol⁻¹ against the microwave probe’s 11.9 J mol⁻¹ is 23,900 against 11.9 — a factor of almost exactly 2,000, earned by a 500-fold jump in frequency squared through the two constants, the see-saw compounding across two rungs. Hence, the 5000 nm photon runs at ν ≈ 6.0 × 10¹³ Hz on the 10¹³ rung and banks 23.9 kJ mol⁻¹ — about 2,000 times the microwave coin.',
          answer: 'ν ≈ 6.0 × 10¹³ Hz (the 10¹³ infrared rung), probe price 23.9 kJ mol⁻¹ — about 2,000× the microwave probe’s 11.9 J mol⁻¹' },
        { q: 'Line up the ladder’s four priced probes — microwave 1 cm at 11.9 J mol⁻¹, infrared 5000 nm at 23.9 kJ mol⁻¹, sodium 589 nm at 203 kJ mol⁻¹, ultraviolet 200 nm at 598 kJ mol⁻¹ — and rank them by photon energy. Then, for each, decide from the bond-breaking mark near 400 kJ mol⁻¹ whether a mole of such photons can break typical bonds, and state the wavelength rule the ranking demonstrates.',
          solution: 'Sol. Rank the coins first, smallest to largest: 11.9 J mol⁻¹, then 23.9 kJ mol⁻¹, then 203 kJ mol⁻¹, then 598 kJ mol⁻¹ — microwave, infrared, yellow, ultraviolet, in that order. Now, test each against the dashed mark near 400 kJ mol⁻¹: the microwave coin is tens of thousands of times short, the infrared coin reaches only about six percent of the mark, and sodium’s 203 stops at roughly half — none of the three can break typical bonds. So, test the top coin: 598 clears 400 with a third to spare, so the 200 nm photon is the only one of the four that can unfasten bonds — which is why UV burns and the other three merely warm, wiggle or illuminate. So, read the rule off the ranking: the coins grow richer exactly as the wavelengths shrink — 1 cm, 5000 nm, 589 nm, 200 nm — the see-saw of c = λν and E = hc/λ doing its work across three decades. Hence, the ranking is 11.9 J mol⁻¹ < 23.9 kJ mol⁻¹ < 203 kJ mol⁻¹ < 598 kJ mol⁻¹, only the UV probe crosses the ~400 kJ mol⁻¹ mark, and shorter wavelength always means the richer photon.',
          answer: '11.9 J mol⁻¹ (microwave) < 23.9 kJ mol⁻¹ (IR) < 203 kJ mol⁻¹ (sodium) < 598 kJ mol⁻¹ (UV); only the 200 nm probe crosses the ~400 kJ mol⁻¹ bond-breaking mark — shorter λ, richer photon' },
      ] },
      { level: 'L4', questions: [
        { q: 'Convert two registered colors into the spectroscopist’s ruler. Compute the wavenumber of sodium’s 589 nm line and of the ultraviolet probe’s 200 nm wavelength, both in cm⁻¹. Then read the ruler like an energy meter: take the ratio of the two wavenumbers and confirm it matches the ratio of the register’s energies, 598 against 203 kJ mol⁻¹.',
          solution: 'Sol. Set up the ruler: ν̄ = 1/λ with λ in centimetres, so first dress both wavelengths in cm — 589 nm = 5.89 × 10⁻⁵ cm and 200 nm = 2.00 × 10⁻⁵ cm. Now, flip the sodium line: 1 ÷ 5.89 × 10⁻⁵ = 1.698 × 10⁴ cm⁻¹, the register’s value exactly. So, flip the UV line: 1 ÷ 2.00 × 10⁻⁵ = 5.00 × 10⁴ cm⁻¹, also on the register. So, read the ruler as energy: 5.00 × 10⁴ ÷ 1.698 × 10⁴ = 2.94, and the register’s own ratio is 598 ÷ 203 = 2.94 — the same number to three digits, because ν̄ is proportional to E through E = hc ν̄. Hence, sodium’s yellow reads 1.698 × 10⁴ cm⁻¹ and the UV probe 5.00 × 10⁴ cm⁻¹, with the wavenumber ratio 2.94 matching the energy ratio 598/203 — the ruler and the money are one.',
          answer: '589 nm → ν̄ = 1.698 × 10⁴ cm⁻¹; 200 nm → ν̄ = 5.00 × 10⁴ cm⁻¹; ratio 2.94 = 598/203 — larger ν̄, richer photon',
          figures: [{ caption: 'the wavenumber converter: 589 nm flips to 1.698 × 10⁴ cm⁻¹ and 200 nm to 5.00 × 10⁴ cm⁻¹, with the 2.94 ratio matching 598 ÷ 203.', svg: fphys10K(640, 310, 'The wavenumber converter ledger: a box flipping 589 nanometres to 1.698 times 10 to the 4 per centimetre, a box flipping 200 nanometres to 5.00 times 10 to the 4 per centimetre, a ratio box reading 2.94 matching 598 over 203, and a teal verdict that the ruler reads energy', [
            t10k(320, 24, 'the wavenumber converter — λ turned into ν̄', 14.5, f10K.ink, 'middle', '700'),
            b10k(40, 44, 560, 44, f10K.white, f10K.sep, 6),
            t10k(320, 64, 'sodium’s yellow: 589 nm = 5.89 × 10⁻⁵ cm → ν̄ = 1.698 × 10⁴ cm⁻¹', 12.5, f10K.ink, 'middle', '700'),
            t10k(320, 80, '1 ÷ 5.89 × 10⁻⁵ — the register’s value, flipped honestly', 11, f10K.tealInk, 'middle'),
            b10k(40, 96, 560, 44, f10K.white, f10K.sep, 6),
            t10k(320, 116, 'the UV probe: 200 nm = 2.00 × 10⁻⁵ cm → ν̄ = 5.00 × 10⁴ cm⁻¹', 12.5, f10K.ink, 'middle', '700'),
            t10k(320, 132, '1 ÷ 2.00 × 10⁻⁵ — nearly 3× higher on the ruler', 11, f10K.tealInk, 'middle'),
            b10k(40, 148, 560, 44, f10K.white, f10K.sep, 6),
            t10k(320, 168, 'ruler ratio: 5.00 × 10⁴ ÷ 1.698 × 10⁴ = 2.94', 12.5, f10K.ink, 'middle', '700'),
            t10k(320, 184, 'and the energies agree: 598 ÷ 203 = 2.94', 11, f10K.tealInk, 'middle'),
            b10k(40, 200, 560, 44, f10K.panel, f10K.teal, 6),
            t10k(320, 220, 'verdict: larger ν̄ = richer photon — cm⁻¹ is an energy ruler in disguise', 12.5, f10K.ink, 'middle', '700'),
            t10k(320, 236, 'born in this lesson, worn by every spectrum ahead', 11, f10K.tealInk, 'middle'),
            b10k(40, 252, 560, 44, f10K.panel, f10K.amber, 6),
            t10k(320, 272, 'direction check: 200 nm sits higher than 589 nm on the ruler — shorter λ, bigger ν̄', 12.5, f10K.ink, 'middle', '700'),
            t10k(320, 288, 'no mental flip needed — the ruler climbs with the money', 11, f10K.tealInk, 'middle'),
          ]) }] },
        { q: 'The dashed mark on the probe chart sits near 400 kJ mol⁻¹ — the scale at which typical bonds start to break. Sodium’s yellow banks 203 kJ mol⁻¹ and the 200 nm ultraviolet probe banks 598 kJ mol⁻¹. How far short of the mark does sodium’s coin fall, and by what factor does the UV coin clear it? Finish by explaining, in one sentence each, why a streetlight never causes sunburn and why UV does.',
          solution: 'Sol. Measure sodium’s shortfall first: the mark reads about 400 kJ mol⁻¹ and sodium banks 203 kJ mol⁻¹, so the yellow coin falls 400 − 203 = 197 kJ mol⁻¹ short — barely half the money a bond demands, and bonds do not accept installments. Now, measure the UV surplus: 598 ÷ 400 = 1.5, so the 200 nm photon clears the mark by half again — it pays the breaking price with change to spare, and the change goes into the fragments’ motion. So, answer the streetlight: its 203 kJ mol⁻¹ coins cannot cross the mark, so they can only warm skin and excite electrons harmlessly — no bond unfastens, no sunburn. So, answer the Sun: its short-UV coins near 598 kJ mol⁻¹ sail past the mark and pay for breaking bonds in skin — the chemistry of sunburn is the bond-breaking mark crossed. Hence, sodium’s coin falls 197 kJ mol⁻¹ short of the ~400 mark while the UV coin clears it 1.5× over — one side of the line shines, the other side burns.',
          answer: 'sodium falls ~197 kJ mol⁻¹ short of the ~400 kJ mol⁻¹ mark; the 200 nm UV probe clears it by a factor of 598/400 ≈ 1.5 — streetlights shine, UV burns' },
        { q: 'The ladder’s observing census runs from kilometers (10³ m) to picometers (10⁻¹² m). Price the fastest end of the ladder: take a 1 pm gamma photon, compute its frequency and the energy of one photon in joules, then bank a mole of them and compare with the UV probe’s 598 kJ mol⁻¹. What does the answer say about why gamma rays sit beyond this chapter’s seats?',
          solution: 'Sol. Convert the tempo first: λ = 10⁻¹² m, so ν = c/λ = 2.998 × 10⁸ ÷ 10⁻¹² = 2.998 × 10²⁰ Hz — the fastest shiver on the ladder, eight orders above visible light. Now, price one coin: E = hν = 6.626 × 10⁻³⁴ × 2.998 × 10²⁰ = 1.987 × 10⁻¹³ J per photon. So, bank the crowd: 1.987 × 10⁻¹³ J × 6.022 × 10²³ lands near 1.2 × 10⁸ kJ mol⁻¹ — about 2 × 10⁵ times the UV probe’s 598 kJ mol⁻¹, hundreds of thousands of times past any bond-breaking mark. So, read the verdict: gamma coins are so rich they do not negotiate with chemistry at all — they strip nuclei and shatter any bond in passing, which is why their biology is radiation damage and their chemistry seat in this chapter stays empty. Hence, the 1 pm photon runs at ν = 2.998 × 10²⁰ Hz and carries E = 1.987 × 10⁻¹³ J, banking about 1.2 × 10⁸ kJ mol⁻¹ per mole — the richest coin on the ladder, roughly 2 × 10⁵ times the UV probe.',
          answer: 'ν = 2.998 × 10²⁰ Hz, E = 1.987 × 10⁻¹³ J per photon, ≈ 1.2 × 10⁸ kJ mol⁻¹ per mole — about 2 × 10⁵ × the 598 kJ mol⁻¹ UV probe' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'The photon price law E = hν says what happens when a wave’s frequency is doubled?',
        options: ['the energy of each photon doubles — coins ride the tempo', 'the energy of each photon halves — energy falls as frequency climbs', 'the energy of each photon is unchanged — only brightness changes', 'the energy of each photon quadruples — energy goes as frequency squared', 'nothing measurable — frequency sets color, not energy'],
        answer: 0,
        explain: 'E = hν is a straight proportionality: with h fixed at 6.626 × 10⁻³⁴ J s, doubling ν doubles E per coin, so option A is the law. Option B invented an inverse law that belongs to wavelength, not frequency. Option C confuses the coin price with the coin count — brightness changes coins per second, never the price of one coin. Option D squared the frequency for no reason the equation supports. Option E denies the very link the equation pins: tempo and money are locked together.' },
      { q: 'The sodium streetlight photon, priced through ν = c/λ = 5.09 × 10¹⁴ Hz and E = hν, carries',
        options: ['1.698 × 10⁴ J per photon', '598 kJ per photon', '3.37 × 10⁻¹⁹ J per photon', '6.626 × 10⁻³⁴ J per photon', '2.11 kJ per photon'],
        answer: 2,
        explain: 'Multiply h = 6.626 × 10⁻³⁴ J s by ν = 5.09 × 10¹⁴ Hz and one yellow coin reads 3.37 × 10⁻¹⁹ J, option C. Option A dressed the wavenumber 1.698 × 10⁴ cm⁻¹ in joules it does not wear. Option B is the UV probe’s crowd price, a different rung entirely. Option D is h itself, the per-hertz exchange rate, not a photon’s worth. Option E misconverted the 2.11 eV figure into kilojoules — the honest crowd price is 203 kJ mol⁻¹, and a single coin never carries kilojoules.' },
      { q: 'One mole of the 1 cm microwave probe photons banks',
        options: ['598 kJ mol⁻¹', '11.9 J mol⁻¹', '23.9 kJ mol⁻¹', '203 kJ mol⁻¹', '2.11 eV per mole'],
        answer: 1,
        explain: 'The register pins the 1 cm probe at 11.9 J mol⁻¹ — warming money only, option B. Option A is the 200 nm ultraviolet probe, the richest coin on our chart. Option C is the infrared probe at 5000 nm, a different rung by a factor of about 2,000. Option D is sodium’s yellow at 589 nm. Option E welds an electronvolt tag onto a per-mole phrase that never wears it — 2.11 eV is one sodium photon alone, not a mole of microwave photons.' },
      { q: 'Sodium’s yellow line, written on the spectroscopist’s wavenumber ruler, reads',
        options: ['5.09 × 10¹⁴ cm⁻¹', '589 cm⁻¹', '2.11 × 10⁴ cm⁻¹', '5.00 × 10⁴ cm⁻¹', '1.698 × 10⁴ cm⁻¹'],
        answer: 4,
        explain: 'Flip the wavelength in centimetres: 1 ÷ 5.89 × 10⁻⁵ cm = 1.698 × 10⁴ cm⁻¹, option E — the register’s value and the number every infrared table will use. Option A is the frequency 5.09 × 10¹⁴ Hz wearing the wrong unit. Option B is the bare wavelength number 589 flipped upside down without any unit surgery. Option C swapped the 2.11 eV energy into the ruler’s clothes. Option D is the 200 nm probe’s wavenumber — the UV rung, nearly three times higher than sodium’s.' },
      { q: 'Why does 200 nm ultraviolet burn skin while 1 cm microwave light only warms it?',
        options: ['microwave photons travel slower than UV photons', 'UV photons travel slower, so they linger in the skin', 'both carry the same energy per photon — only the dose differs', 'the microwave probe carries 598 kJ mol⁻¹, plenty to cook bonds gently', 'the 200 nm photon banks 598 kJ mol⁻¹ — past the ~400 kJ mol⁻¹ bond-breaking mark — while the 1 cm photon banks only 11.9 J mol⁻¹'],
        answer: 4,
        explain: 'The honest pricing is option E: 598 kJ mol⁻¹ clears the bond-breaking mark near 400, while 11.9 J mol⁻¹ is tens of thousands of times short — one coin can unfasten bonds, the other can only waggle them. Option A is wrong on physics: all electromagnetic waves travel at the same c. Option B slows the wrong photon and invents a lingering mechanism. Option C denies the see-saw that the whole ladder is built on. Option D mislabels the microwave probe with the UV probe’s price — and cooking bonds gently is not a thing photons do.' },
    ] },
  ],
}

export const lessonFphys1002: Lesson = {
  id: 'pchem-beer-lambert-computed',
  number: '10.2',
  title: 'Beer-Lambert Computed',
  concepts: [
    'transmittance T = P/P₀ — the fraction of the beam that gets through, and %T = T × 100, the meter’s clothes',
    'absorbance A = −log₁₀T = log₁₀(I₀/I) = 2 − log₁₀(%T) — the logarithm of the light the sample drank',
    'the Beer-Lambert law A = εbc with ε in L mol⁻¹ cm⁻¹, b in cm, c in mol L⁻¹ — and εbc working out dimensionless',
    'the calibration walk at ε 4,800 and b 1.00 cm: c 2.5 × 10⁻⁵ M → A 0.120 / 75.9 %T; 5.0 × 10⁻⁵ → 0.240 / 57.5; 2.5 × 10⁻⁴ → 1.20 / 6.3',
    'the law’s cruelty: absorbance doubles when c doubles, but %T does not halve — 75.9 falls to 57.5, not 38',
    'the converter: 25.0 %T ↔ A 0.602 through A = 2 − log₁₀(%T), and the back-walk that lands home again',
    'the calibration curve as the law made visible — slope = εb, unknowns read off the line, the A 0.2–0.8 working window, and the honest deviations at high c, under stray light, and away from λmax',
  ],
  objectives: [
    'Compute transmittance T = P/P₀ and percent transmittance %T = T × 100 from the light that arrives at a sample and the light that leaves it.',
    'Convert either way between %T and absorbance using A = −log₁₀T and the one-line shortcut A = 2 − log₁₀(%T), landing 25.0 %T at A 0.602 and back again.',
    'Price the Beer-Lambert law A = εbc, glossing ε as the molar absorptivity in L mol⁻¹ cm⁻¹, b as the path length in cm and c as the concentration in mol L⁻¹, and show the product εbc is dimensionless.',
    'Run the calibration walk at ε 4,800 L mol⁻¹ cm⁻¹ and b 1.00 cm: c 2.5 × 10⁻⁵ M gives A 0.120 and 75.9 %T; 5.0 × 10⁻⁵ gives 0.240 and 57.5; 2.5 × 10⁻⁴ gives 1.20 and 6.3.',
    'Read unknown concentrations off the calibration curve whose slope is εb, keep readings inside the A 0.2–0.8 working window, and name the honest deviations — high concentration, stray light, and ε quoted at λmax.',
  ],
  prerequisites: ['pchem-em-register-read'],
  sources: ['libretexts-spectroscopy-modules', 'openstax-chemistry-2e', 'pavia-intro-spectroscopy'],
  blocks: [
    { kind: 'para', text: 'Pour two glasses of blackcurrant cordial and hold them up to the window. The first glass got a splash of cordial and a lot of water. Light sails through it almost freely, and the window glows pale purple behind the glass. The second glass got the good stuff — barely any water at all. Hold that one up and the light nearly dies inside it. The drink is deep, dark, almost opaque, and the window barely glows. Nothing mysterious happened. The dark glass simply holds more of the coloring molecules in the light’s path, and every molecule in the road takes its small bite of the beam. More drinkers in the road, more bites taken, less light left over. That is the whole lesson, hiding in a kitchen.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-10-2-tubes.webp', alt: 'a rack of cuvettes holding colored solutions running from pale rose to deep amber, with a light beam passing through the darkest tube and coming out much dimmer', caption: 'cuvettes from pale to deep — the more drinkers in the beam’s road, the dimmer the light that walks out the far side.' },
    { kind: 'para', text: 'The last lesson read the energy of single photons — the register of colors, the ladder from radio to gamma. This lesson counts photons a different way. It does not ask how energetic each one is. It asks how many survive the trip through a sample. That counting needs three numbers, and the lesson builds them in order. First, transmittance: the fraction of the beam that gets through. Second, absorbance: the logarithm of the missing share, the number chemists actually write in notebooks. Third, the Beer-Lambert law, which prices the absorbance from the drinker’s tag, the width of the ride and the size of the crowd. Then the lesson walks the law three times — up a staircase of concentrations, through a converter between meters and logs, and along a straight-line calibration curve — and ends by being honest about where the law bends.' },
    { kind: 'heading', text: 'The Light Budget: Transmittance First' },
    { kind: 'para', text: 'Start with a beam and a little glass box. The box is a cuvette — a tiny, perfectly clear windowed container about the width of two fingers — and it holds the solution being tested. A beam of light arrives at the front face. Call the power of that arriving beam P₀. Some of the beam is drunk by the molecules floating in the road. The rest walks out of the far face, dimmer than it came in. Call the leaving power P. The sample has run a tiny budget on the light. What arrived, what left, and the difference — that difference is the drink. The first number of this lesson is the simple fraction of the budget that survived: the transmitted power divided by the arriving power.' },
    { kind: 'para', text: 'That fraction has a name: the transmittance, T. It is defined as T = P/P₀ — the light that got out, over the light that came in. A perfectly clear sample — plain water, empty air — transmits everything, so T sits at 1. A totally greedy sample transmits nothing, so T sits at 0. Every real solution lives somewhere between. Meters, though, do not like small decimals; they like whole-looking numbers. So the lab dresses T in percent clothes: the percent transmittance, written %T, is just T multiplied by 100. A fraction of 0.759 reads on the meter as 75.9 %T. Same fact, two outfits. The meter wears the percent suit; the equations wear the plain fraction. You will flip between them all lesson, so keep both hangers in the closet.' },
    { kind: 'para', text: 'One honest note about symbols before the budget is drawn. Some books write the arriving light as I₀ and the leaving light as I, using intensity, and define transmittance as I/I. Some write radiant power, P over P₀. The two camps are describing the same ratio — power and intensity ride together, and the fraction is the fraction either way. This lesson prices the budget with P and P₀, and borrows I₀ and I only when the log form of absorbance wants them. Do not let the letter change frighten you. The arriving beam and the leaving beam are the only two characters, whatever clothes the letters wear.' },
    { kind: 'para', text: 'The first figure below lays the whole budget out as a machine. An amber lamp sends the full push, P₀, into the teal cuvette from the left. The beam that leaves on the right is drawn thinner — that is P, the survivor. Above the beam, the gap between the two arrows is named: that gap is what the sample drank. Underneath, three ledger boxes carry the three books this lesson keeps. The fraction book: T = P/P₀. The percent book: %T = T × 100. And the third box shows the log book, A = −log₁₀T, which the next section opens properly. Look at the drawing until the two arrows feel different in weight, because the difference between them is everything the chemistry will price.' },
    { kind: 'figure', caption: 'the beam budget as a machine: the arriving push P₀ enters a cuvette of path b = 1.00 cm, the thinner survivor P leaves, and three ledger boxes carry the fraction, the percent and the log.', svg: fphys10L(680, 350, 'The beam budget: an amber lamp sends the arriving power P zero into a teal cuvette one centimetre wide, a thinner teal beam leaves as the survivor P, and three boxes below carry T equals P over P zero, percent T equals T times 100, and A equals minus log ten T', [
      t10l(340, 24, 'the beam budget — what arrives, what leaves, what the sample drank', 14.5, f10L.ink, 'middle', '700'),
      t10l(340, 52, 'the gap between the arrows is what the sample drank', 11.5, f10L.tealInk, 'middle'),
      c10l(70, 120, 22, f10L.amber),
      c10l(70, 120, 10, f10L.panel2),
      a10l(92, 120, 296, 120, f10L.amber, 4),
      t10l(190, 96, 'P₀ arrives — the full push', 12, f10L.ink),
      b10l(300, 85, 92, 70, f10L.faint, f10L.teal, 4),
      t10l(346, 172, 'the cuvette — b = 1.00 cm', 11, f10L.ink),
      a10l(396, 120, 560, 120, f10L.teal, 2.5),
      t10l(482, 96, 'P leaves — the survivor', 12, f10L.tealInk),
      b10l(40, 200, 190, 74, f10L.white, f10L.sep, 6),
      t10l(135, 228, 'T = P/P₀', 13, f10L.ink, 'middle', '700'),
      t10l(135, 250, 'the fraction that gets through', 10.5, f10L.tealInk),
      b10l(245, 200, 190, 74, f10L.white, f10L.sep, 6),
      t10l(340, 228, '%T = T × 100', 13, f10L.ink, 'middle', '700'),
      t10l(340, 250, 'the meter’s reading', 10.5, f10L.tealInk),
      b10l(450, 200, 190, 74, f10L.white, f10L.sep, 6),
      t10l(545, 228, 'A = −log₁₀T', 13, f10L.ink, 'middle', '700'),
      t10l(545, 250, 'what the sample drank', 10.5, f10L.tealInk),
      b10l(40, 292, 600, 30, f10L.teal, f10L.teal, 6),
      t10lp(340, 312, 'same beam, three books — the fraction, the percent, the log', 12, f10L.white, 'middle', '700'),
    ]) },
    { kind: 'callout', tone: 'definition', title: 'Transmittance, defined', text: 'The TRANSMITTANCE T of a sample is the ratio of the transmitted radiant power to the incident radiant power: $T = P/P_0$. T runs from 0 (nothing gets through) to 1 (everything gets through). The PERCENT TRANSMITTANCE is the same ratio in meter clothes: %T = T × 100, so a meter reading of 75.9 %T means a plain fraction of 0.759. In five-year-old words: T is the share of the light that finished the trip. Imagine one hundred friends walking into a dark corridor full of tickling hands. If seventy-six come out laughing at the far end, the corridor’s transmittance is 0.759 — and the meter, which likes big numbers, calls it 75.9 percent. The friends who never came out are the ones the drink pulled aside.' },
    { kind: 'para', text: 'Transmittance is honest and simple, but it makes a poor notebook number. The trouble is that it shrinks in a lopsided way. Thicken the solution a little and T slides from 1.0 to 0.9. Thicken it the same amount again and T does not fall by the same step — it falls further, to somewhere near 0.8, then 0.65, then 0.4, each push biting deeper than the last. The fraction is running down a curved slide, and curved slides are bad bookkeeping. What chemists want is a number that climbs the same amount for every equal addition of drinkers — a straight riser, not a slide. There is exactly one mathematical tool that turns a sliding fraction into a straight riser, and it is the logarithm. That tool gets its own name and its own section.' },
    { kind: 'heading', text: 'Absorbance: The Logarithm of the Missing Light' },
    { kind: 'para', text: 'Here is the move. Take the transmittance T. Take its base-ten logarithm. Negate it. The result is the absorbance, A: $A = -\\log_{10}T$. Why this exact recipe? Because the logarithm counts ten-folds. Every time the surviving light is cut by a factor of ten, the log drops by exactly one, so the negated log climbs by exactly one. A sample that passes one-tenth of the beam has A = 1. A sample that passes one-hundredth has A = 2. A sample that passes half the beam sits at A near 0.3. Each whole unit of absorbance is one full ten-fold cut in the surviving light — one decade, as the log people say. The curved slide has become a straight staircase, and straight staircases are what notebooks and graphs are made of.' },
    { kind: 'para', text: 'Absorbance carries a second face, written with intensities: A = log₁₀(I₀/I). It is the same statement in different letters — the arriving light over the leaving light, logged. And because meters print %T rather than T, there is a third face that earns its keep every single lab day. Since T = %T/100, and log₁₀(100) = 2, the definition A = −log₁₀T rearranges into the one-line converter: A = 2 − log₁₀(%T). Memorise that line. It lets you walk from any meter reading to an absorbance with one subtraction and one log — no calculator gymnastics, no dropped decimal points. This lesson walks that converter twice, forward and back, once the calibration staircase is built.' },
    { kind: 'para', text: 'Watch what the converter does to a friendly reading. Take 25.0 %T off a meter. The converter says A = 2 − log₁₀(25.0). The log of 25.0 is 1.398, so A = 2 − 1.398 = 0.602. One line, no drama. Now run it backwards: an absorbance of 0.602 means log₁₀(%T) = 2 − 0.602 = 1.398, so %T = 25.0. The door swings both ways, and it always lands exactly home. That two-way walk is the working heart of every spectrophotometer bench: the machine drinks in percent and hands out logs, and you, the chemist, own the one-line dictionary between them.' },
    { kind: 'para', text: 'One naming warning, because the word trips careful students. Absorbance does not mean the fraction absorbed. The fraction absorbed is 1 − T — for 75.9 %T that is about a quarter of the beam. The absorbance is a logarithm, a count of ten-folds drunk, not a share. A of 2 does not mean ‘two percent absorbed’; it means one percent surviving, a hundred-fold cut. Keep the two ideas in separate pockets. The fraction tells you how much light is gone. The absorbance tells you how many ten-fold gulps it took. Notebook chemistry is written in gulps.' },
    { kind: 'callout', tone: 'definition', title: 'Absorbance, defined', text: 'The ABSORBANCE A of a sample is the negative base-ten logarithm of its transmittance: $A = -\\log_{10}T$, equivalently A = log₁₀(I₀/I) or, in meter clothes, A = 2 − log₁₀(%T). Each whole unit of A corresponds to one ten-fold reduction in the light that survives. In five-year-old words: absorbance counts the gulps. Every time the sample drinks down the beam to a tenth of what it was, the sample gets one gulp point. One gulp point means a tenth got through. Two means a hundredth. Half the light surviving is about half a gulp. The number in the notebook is not ‘how much was eaten’ — it is ‘how many ten-fold bites were taken’, and bites stack neatly in a way that eaten shares never do.' },
    { kind: 'para', text: 'Why do chemists care so much about the straight staircase? Because a straight staircase can be graphed as a straight line, and a straight line can be read backwards. If some property of the sample — its concentration, say — climbed in equal steps, and the absorbance climbed in equal matching steps, then plotting one against the other draws a ruler. Point anywhere on the ruler, read a concentration. That is the promise this lesson cashes in the calibration sections. But a ruler needs a price first: how much absorbance does one unit of concentration buy? That price has a famous name, and the law that carries it is next.' },
    { kind: 'heading', text: 'The Beer-Lambert Law: Three Factors, One Price' },
    { kind: 'para', text: 'Now assemble the law. The absorbance of a solution grows with exactly three things. It grows with the drinker’s price tag — how greedily one molecule of the dissolved thing eats light at this color. It grows with the width of the ride — how long a road of solution the beam must cross. It grows with the crowd — how many drinker molecules float in each litre. The Beer-Lambert law says the growth is strictly proportional, all three at once, and it writes the whole story in four symbols: $A = \\varepsilon b c$. Epsilon, ε, is the molar absorptivity — the drinker’s price tag, measured in L mol⁻¹ cm⁻¹. Bee, b, is the path length — the width of the cuvette, measured in cm. Cee, c, is the concentration, measured in mol L⁻¹. Multiply the three, collect the absorbance.' },
    { kind: 'para', text: 'Give each factor its own sentence, because each one is a different knob on the bench. The molar absorptivity ε belongs to the molecule and the wavelength, not to the solution you happened to make. It answers: if one mole of this substance stood in a one-centimetre road, how much light would it drink? A strong drinker at its favorite color carries an ε of many thousands; a pale, reluctant drinker carries an ε of hundreds or tens. The path length b belongs to the glassware, not the chemistry. Standard cuvettes are built with b = 1.00 cm, which is why so many textbook walks simply carry the 1.00 along. The concentration c is the knob you actually turn — dilute, and the absorbance falls in exact proportion; concentrate, and it rises the same way.' },
    { kind: 'para', text: 'Walk the units once, slowly, because the walk proves something lovely. ε wears L mol⁻¹ cm⁻¹. b wears cm. c wears mol L⁻¹. Multiply: the L in ε cancels the L in c. The mol⁻¹ cancels the mol. The cm⁻¹ cancels the cm. Nothing survives — εbc is dimensionless, and so absorbance itself is a pure number. That is why A can sit on both sides of a log with no unit fights, and why an absorbance of 0.240 needs no ‘units’ written after it. The law’s units cancel like polite guests, each pair leaving together.' },
    { kind: 'para', text: 'The law hides a gift for graph-lovers, and the gift is the reason this whole lesson exists. Fix the molecule and the cuvette — fix ε and b — and the law A = εbc is the equation of a straight line through the origin, with concentration c playing the x role and absorbance A playing the y. The slope of that line is the product εb. So the calibration curve a chemist draws in the lab is not an approximation of the Beer-Lambert law. It IS the Beer-Lambert law, drawn. Measure a few known solutions, plot their absorbances, and the line that settles through them carries the slope εb — and any unknown concentration can then be read straight off the same line. The two sections after the next build exactly that machine, one number at a time.' },
    { kind: 'callout', tone: 'definition', title: 'The Beer-Lambert law, defined', text: 'The BEER-LAMBERT LAW states that the absorbance of a solution is directly proportional to the molar absorptivity of the absorbing species, the path length of the light’s ride, and the concentration of the absorbing species: $A = \\varepsilon b c$, with ε in L mol⁻¹ cm⁻¹, b in cm and c in mol L⁻¹. The product εbc is dimensionless, so A carries no units. In five-year-old words: the darkness of the drink is the price of one drinker, times how long a road the light walks, times how many drinkers crowd that road. Greedy drinker, long corridor, big crowd — deep color. Shy drinker, short corridor, thin crowd — pale color. Three ordinary multiplies, one honest darkness, and every laboratory colorimeter on earth is quietly doing the sum.' },
    { kind: 'para', text: 'Everything so far has been anatomy. Now make the law sweat. Pick one analyte — the substance being measured — with a known molar absorptivity, pour it into a standard cell, and watch what the law does at three different concentrations. The staircase that follows is the through-line of the whole lesson. Every number in it comes from the same bench: ε = 4,800 L mol⁻¹ cm⁻¹ and b = 1.00 cm. Keep those two fixed and only the crowd changes. Three stops, three absorbances, three meter readings — and one cruel little surprise about percent transmittance waiting at the second stop.' },
    { kind: 'heading', text: 'The Calibration Walk: Three Concentrations, One Cruelty' },
    { kind: 'para', text: 'First stop. The solution holds c = 2.5 × 10⁻⁵ mol L⁻¹ of the analyte — a thin crowd, one part in forty thousand. The law prices it: A = εbc = 4,800 × 1.00 × 2.5 × 10⁻⁵ = 0.120. Now ask the meter. The definition run in reverse — T as ten raised to the power minus A — gives T = 0.759, and the meter prints 75.9 %T. Most of the beam made it through — three quarters of the photons walked out the far side. This is the comfortable country: pale solution, bright meter, easy reading. Note the shape of the arithmetic too. One multiply gave the absorbance; one power of ten gave the transmittance. The whole walk is just those two moves, repeated.' },
    { kind: 'para', text: 'Second stop — and here comes the cruelty. Double the crowd exactly: c = 5.0 × 10⁻⁵ mol L⁻¹. The law answers instantly and fairly: A = 4,800 × 1.00 × 5.0 × 10⁻⁵ = 0.240. The absorbance doubled, from 0.120 to 0.240, because absorbance is proportional to concentration — that part of the deal is honest. But look at the meter. It does not print anything near half of 75.9. It prints 57.5 %T. The surviving light did not halve; it fell from 75.9 to 57.5, a drop of just over eighteen points. Why? Because percent transmittance is the wrong kind of number — it slides on the curved log slide while absorbance climbs the straight stairs. Doubling the drinkers takes one equal step up the staircase (0.120 to 0.240) and one unequal slide down the meter (75.9 to 57.5). This is the single most useful surprise in the lesson: A doubles, %T does not halve.' },
    { kind: 'para', text: 'Third stop — the crowd goes up ten-fold. c = 2.5 × 10⁻⁴ mol L⁻¹, ten times the first stop. The law keeps its proportion perfectly: A = 4,800 × 1.00 × 2.5 × 10⁻⁴ = 1.20 — ten-fold the first absorbance, exactly as promised. But the meter has nearly died. T reads 0.063, and the meter prints 6.3 %T. Barely six photons in a hundred make it out. The solution is deeply colored now, nearly opaque at this wavelength. The staircase is complete: three crowds, three absorbances walking 0.120, 0.240, 1.20, three meter readings sliding 75.9, 57.5, 6.3. The absorbance rose by fair multiples. The meter fell by cruel ones. Both behaviors come from the same law, and the table below pins the whole register in one honest grid.' },
    { kind: 'table', caption: 'the calibration register — ε 4,800 L mol⁻¹ cm⁻¹ and b 1.00 cm, priced at three concentrations (LibreTexts spectroscopy modules; OpenStax Chemistry 2e)', head: ['concentration c (mol L⁻¹)', 'absorbance A = εbc', 'transmittance %T', 'what the row teaches'], rows: [
      ['2.5 × 10⁻⁵', '0.120', '75.9', 'the first stop — a thin crowd, most of the beam survives'],
      ['5.0 × 10⁻⁵', '0.240', '57.5', 'double the crowd, double the A — and %T does not halve'],
      ['2.5 × 10⁻⁴', '1.20', '6.3', 'ten-fold the crowd, ten-fold the A — the light is nearly gone'],
    ] },
    { kind: 'para', text: 'The second figure turns that register into a ledger you can read at a glance. Three white boxes stack the three stops, each carrying its concentration, its law-priced absorbance and its meter reading. Beneath them, an amber strip records the fair half of the deal — double the crowd, double the absorbance — and the teal strip carries the surprise home in eight words: A doubles, %T does not halve. Read the ledger top to bottom and you have read the entire walk: fair stairs going up, cruel slide coming down, one law driving both.' },
    { kind: 'figure', caption: 'the calibration ledger: three stops priced at ε 4,800 and b 1.00 cm — 0.120 at 75.9 %T, 0.240 at 57.5 %T, 1.20 at 6.3 %T — with the teal strip naming the cruelty.', svg: fphys10L(680, 372, 'The calibration ledger: box one at concentration 2.5 times ten to the minus fifth molar gives absorbance 0.120 and 75.9 percent transmittance; box two at 5.0 times ten to the minus fifth gives 0.240 and 57.5; box three at 2.5 times ten to the minus fourth gives 1.20 and 6.3; an amber strip notes the fair doubling and a teal strip reads A doubles but percent T does not halve', [
      t10l(340, 24, 'the calibration ledger — three concentrations, one law', 14.5, f10L.ink, 'middle', '700'),
      b10l(40, 44, 600, 58, f10L.white, f10L.sep, 6),
      t10l(340, 66, 'c = 2.5 × 10⁻⁵ M → A = εbc = 0.120', 12.5, f10L.ink, 'middle', '700'),
      t10l(340, 86, 'T = 0.759 → 75.9 %T — most of the beam lives', 11, f10L.tealInk),
      b10l(40, 118, 600, 58, f10L.white, f10L.sep, 6),
      t10l(340, 140, 'c = 5.0 × 10⁻⁵ M → A = 0.240 — doubled, exactly', 12.5, f10L.ink, 'middle', '700'),
      t10l(340, 160, 'T = 0.575 → 57.5 %T — and 57.5 is not half of 75.9', 11, f10L.tealInk),
      b10l(40, 192, 600, 58, f10L.white, f10L.sep, 6),
      t10l(340, 214, 'c = 2.5 × 10⁻⁴ M → A = 1.20 — ten-fold in, ten-fold up', 12.5, f10L.ink, 'middle', '700'),
      t10l(340, 234, 'T = 0.063 → 6.3 %T — the light is nearly gone', 11, f10L.tealInk),
      b10l(40, 268, 600, 30, f10L.amber, f10L.amber, 6),
      t10lp(340, 288, 'absorbance is the fair book — double the crowd, double the A', 12, f10L.white, 'middle', '700'),
      b10l(40, 310, 600, 30, f10L.teal, f10L.teal, 6),
      t10lp(340, 330, 'A doubles, %T does not halve — the log keeps the ledger honest', 12, f10L.white, 'middle', '700'),
    ]) },
    { kind: 'heading', text: 'The Converter Walk: 25.0 %T ↔ 0.602' },
    { kind: 'para', text: 'The staircase used the law forwards — concentration in, absorbance out, meter questioned afterwards. Real benches run the other way. The machine hands you a percent; the notebook wants a log. So practice the converter until it is reflex. A meter reads 25.0 %T. First move: shed the percent clothes — T = 25.0/100 = 0.250. Second move: take the definition A = −log₁₀T, which for meter readings folds into the one-liner A = 2 − log₁₀(%T). Feed it 25.0: log₁₀(25.0) = 1.398, so A = 2 − 1.398 = 0.602. The reading that looked bright-and-easy on the meter was actually a sample that drank more than half the beam — more than two-thirds of it, in fact, since only a quarter survived. This is exactly why notebooks log: the meter flatters, the absorbance confesses.' },
    { kind: 'para', text: 'Now walk the door backwards, because bench work needs both directions. Start from A = 0.602 and rebuild the meter reading. The converter in reverse: log₁₀(%T) = 2 − 0.602 = 1.398. Raise ten to that power: %T = 10¹·³⁹⁸ = 25.0. Home again. The pair 25.0 %T and A 0.602 are one fact in two clothes, and the walk between them is reversible because the logarithm is — every forward step has an exact undo. Landmark pairs like this one are worth carrying in your pocket: when a fresh reading appears on a meter, a memorised pair nearby tells you instantly whether the absorbance will land near 0.1, near 0.6, or near 1.2 — inside the good window or outside it.' },
    { kind: 'para', text: 'The fourth figure draws the converter as a machine with a face. On the left, a semicircular dial carries the percent scale from 100 down to 0, and an orange needle parks at 25.0 %T. On the right, three boxes walk the conversion in order: the percent sheds its coat into the fraction 0.250; the one-line converter computes A = 2 − log₁₀(25.0) = 0.602; and the back-walk returns from 0.602 to exactly 25.0 %T. A teal strip underneath states the quiet truth the whole section rests on: 25.0 %T and A 0.602 are one reading in two clothes. Trace the dial with your eyes, then the boxes, then the strip — that triangle is the converter.' },
    { kind: 'figure', caption: 'the converter dial: the needle parked at 25.0 %T, the three-box walk to A = 2 − log₁₀(25.0) = 0.602 and back, and the teal strip on one reading in two clothes.', svg: fphys10L(680, 360, 'The converter dial: a semicircular gauge with ticks at 100, 75, 50, 25 and 0 percent transmittance and an orange needle parked at 25; three boxes on the right walk the reading to a fraction 0.250, then to absorbance A equals 2 minus log ten of 25.0 equals 0.602, then back to 25.0 percent; a teal strip says the two numbers are one reading in two clothes', [
      t10l(340, 24, 'the converter dial — one reading, two clothes', 14.5, f10L.ink, 'middle', '700'),
      `<path d="M 50 250 A 120 120 0 0 1 290 250" stroke="${f10L.sep}" stroke-width="6" fill="none"/>`,
      t10l(46, 272, '100', 10.5, f10L.ink),
      t10l(82, 160, '75', 10.5, f10L.ink),
      t10l(170, 120, '50', 10.5, f10L.ink),
      t10l(258, 160, '25', 10.5, f10L.ink),
      t10l(294, 272, '0', 10.5, f10L.ink),
      l10l(170, 250, 255, 165, f10L.orange, 3),
      c10l(170, 250, 6, f10L.ink),
      t10l(170, 300, 'the meter reads 25.0 %T', 12, f10L.ink, 'middle', '700'),
      b10l(360, 56, 280, 54, f10L.white, f10L.sep, 6),
      t10l(500, 78, 'meter says 25.0 %T → T = 0.250', 12.5, f10L.ink, 'middle', '700'),
      t10l(500, 96, 'the percent sheds its coat', 10.5, f10L.tealInk),
      b10l(360, 122, 280, 54, f10L.white, f10L.sep, 6),
      t10l(500, 144, 'A = 2 − log₁₀(25.0) = 0.602', 12.5, f10L.ink, 'middle', '700'),
      t10l(500, 162, 'the one-line converter', 10.5, f10L.tealInk),
      b10l(360, 188, 280, 54, f10L.white, f10L.sep, 6),
      t10l(500, 210, 'A 0.602 → 25.0 %T — walk it back', 12.5, f10L.ink, 'middle', '700'),
      t10l(500, 228, 'the same door, both directions', 10.5, f10L.tealInk),
      b10l(40, 316, 600, 30, f10L.teal, f10L.teal, 6),
      t10lp(340, 336, '25.0 %T and A 0.602 are one reading in two clothes', 12, f10L.white, 'middle', '700'),
    ]) },
    { kind: 'heading', text: 'The Calibration Curve: The Law as a Straight Line' },
    { kind: 'para', text: 'Now draw the law. Put concentration on the horizontal axis, absorbance on the vertical. The Beer-Lambert law, A = εbc with ε and b fixed, says the plot is a straight line through the origin, and its slope is the fixed product εb. On this lesson’s bench the slope is 4,800 L mol⁻¹ — the molar absorptivity 4,800 times the one-centimetre path. The three walk states must sit on that line, and they do: 2.5 × 10⁻⁵ M sits at A 0.120, 5.0 × 10⁻⁵ at 0.240, 2.5 × 10⁻⁴ at 1.20. Each point is ten-fold or double its neighbor in exactly the way the law demands. A curve this obedient is called a calibration curve, and building one is usually the first hour of any quantitative spectrophotometry job: make three or five known solutions, read each one, plot the dots, and let the straight line settle through them.' },
    { kind: 'para', text: 'The line earns its keep the moment an unknown appears. Measure the unknown’s absorbance — say the meter, after conversion, hands you A = 0.240. The law runs backwards in one division: c = A/(εb) = 0.240/4,800 = 5.0 × 10⁻⁵ mol L⁻¹. Graphically, you would slide along at height 0.240 until you met the line, then drop straight down and read the concentration off the horizontal axis. Same answer either way, because the line is the law. Notice what the unknown does not need: no knowledge of ε as a separate number, no separate path-length correction — just the slope of a line drawn from solutions you prepared yourself. The knowns carry the glassware’s and the instrument’s quirks along with them, so the unknown is judged by its own family. That is why calibration beats bare formula in real labs.' },
    { kind: 'para', text: 'The third figure shows the whole machine in one frame. The straight teal line runs through the origin with slope εb = 4,800 L mol⁻¹. The three walk dots sit exactly on it — 0.120, 0.240 and 1.20 at their concentrations. A faint teal band crosses the plot between A = 0.2 and A = 0.8: that is the working window the next section defends, and the middle dot lives inside it while the outer two stray outside on either side. Read the figure once as physics — a law drawn as a line — and once as craft — a ruler for pricing unknowns — and the lesson’s two halves click together.' },
    { kind: 'figure', caption: 'the calibration curve: absorbance against concentration, the straight line of slope εb = 4,800 L mol⁻¹ through the origin, the three walk dots on it, and the A 0.2–0.8 working window shaded.', svg: fphys10L(680, 420, 'The calibration curve: concentration from zero to 2.5 times ten to the minus fourth molar on the horizontal, absorbance from zero to 1.3 on the vertical, a shaded working window band between A 0.2 and A 0.8, a straight line through the origin of slope 4,800 litres per mole, and three orange dots on the line at 0.120, 0.240 and 1.20', [
      t10l(340, 24, 'the calibration curve — the law drawn as a straight line', 14.5, f10L.ink, 'middle', '700'),
      `<rect x="70" y="173.8" width="550" height="124.7" fill="${f10L.faint}" fill-opacity="0.35"/>`,
      l10l(70, 173.8, 620, 173.8, f10L.tealInk, 1.2, '6 4'),
      l10l(70, 298.5, 620, 298.5, f10L.tealInk, 1.2, '6 4'),
      t10l(96, 190, 'the working window: A 0.2 → 0.8', 11.5, f10L.tealInk, 'start', '700'),
      l10l(70, 58, 70, 340, f10L.ink, 1.8),
      l10l(70, 340, 620, 340, f10L.ink, 1.8),
      t10l(58, 54, 'A', 13, f10L.ink, 'middle', '700'),
      t10l(62, 344, '0', 10.5, f10L.ink, 'end'),
      t10l(62, 302.5, '0.2', 10.5, f10L.ink, 'end'),
      t10l(62, 177.8, '0.8', 10.5, f10L.ink, 'end'),
      l10l(70, 340, 620, 90.8, f10L.teal, 2.5),
      t10l(330, 278, 'slope = εb = 4,800 L mol⁻¹', 11.5, f10L.tealInk, 'middle', '700'),
      d10l(125, 315.1, f10L.orange),
      t10l(125, 303, '0.120', 11, f10L.ink),
      t10l(125, 356, '2.5 × 10⁻⁵', 10.5, f10L.ink),
      d10l(180, 290.2, f10L.orange),
      t10l(180, 276, '0.240', 11, f10L.ink),
      t10l(180, 370, '5.0 × 10⁻⁵', 10.5, f10L.ink),
      d10l(620, 90.8, f10L.orange),
      t10l(606, 84, '1.20', 11, f10L.ink, 'end'),
      t10l(620, 356, '2.5 × 10⁻⁴', 10.5, f10L.ink, 'end'),
      t10l(290, 356, '1.0 × 10⁻⁴', 10.5, f10L.ink),
      t10l(510, 356, '2.0 × 10⁻⁴', 10.5, f10L.ink),
      t10l(345, 392, 'c, the concentration (mol L⁻¹)', 12, f10L.ink, 'middle', '700'),
    ]) },
    { kind: 'heading', text: 'The Working Window and the Honest Edges' },
    { kind: 'para', text: 'A ruler is only trustworthy in its middle. On a real spectrophotometer, very pale solutions push the meter reading high — 90, 95, 99 %T — and there the difference between two similar solutions is a sliver of percent, easily drowned by stray noise. Very dark solutions push the reading low — a few percent or less — and there almost no light reaches the detector at all, so the reading starves. Between the two miseries sits the comfortable band: absorbance from about 0.2 to 0.8. Inside that window, a small error in concentration makes only a small error in absorbance, and the meter still has plenty of light to think with. That is the working window, and the bench craft that follows from it is simple: when a reading lands outside 0.2 to 0.8, dilute or concentrate the sample until it lands inside. The walk’s middle state, A = 0.240, lives comfortably in the window; the pale 0.120 and the dark 1.20 sit outside it on either side.' },
    { kind: 'para', text: 'The law also deserves honesty about where it bends. It is a limiting law — exact in thin, well-behaved solutions, less exact at the edges. Three bends matter. At high concentration the drinkers stop behaving independently: molecules associate, cluster and shade one another, and the tidy proportionality of A to c starts to sag off the straight line. Stray light is the instrument’s own sin: a little light reaches the detector without crossing the sample, and when the true surviving beam is nearly empty — dark solutions, high absorbance — that uninvited light inflates the reading and bends the line downward. And ε is not a constant forever: the molar absorptivity depends on wavelength, so quoting a single ε only makes sense at one named wavelength — conventionally λmax, the peak of the absorption band, where the value is largest and the reading steadiest. Quote ε at λmax, work inside the window, keep the crowd thin — those three habits keep the law honest.' },
    { kind: 'para', text: 'Stand back and count what the lesson banked. Two numbers for the light budget: T = P/P₀ and its meter clothes %T = T × 100. One logarithm to make bookkeeping straight: A = −log₁₀T, with the one-line converter A = 2 − log₁₀(%T), landing 25.0 %T at A 0.602. One priced law: A = εbc, units cancelling to a clean dimensionless product. One walked staircase: 0.120 at 75.9 %T, 0.240 at 57.5, 1.20 at 6.3 — with the cruelty named that A doubles while %T never halves. One straight line with slope εb = 4,800 L mol⁻¹ that turns unknowns into concentrations. And one window, 0.2 to 0.8, plus three honest bends. The seats ahead lean on this law constantly: ultraviolet and visible spectra of real chromophores are read through cuvettes exactly like these, and the color of every colored thing you will ever meet is, in the end, a Beer-Lambert subtraction.' },
    { kind: 'callout', tone: 'insight', title: 'Why −log₁₀ and not the fraction itself', text: 'A fraction like 0.759 compresses badly: halve the light again and you write 0.379, then 0.190 — the numbers crowd near zero and no graph spreads them out. Take −log₁₀ and the same story reads 0.120, 0.420, 0.720 — a ladder where every ten-fold darkening is one neat step. Logarithms turn multiplication of survivals into addition of absorbances, which is why stacked cells simply add their A values.' },
    { kind: 'terms', items: [
      { term: 'transmittance (T)', def: 'the fraction of the beam that gets through: T = P/P₀ — leaving power over arriving power; a thin-crowd solution passes T = 0.759 of the light.' },
      { term: 'percent transmittance (%T)', def: 'transmittance in meter clothes, %T = T × 100; the walk’s meter slides 75.9 → 57.5 → 6.3 while the absorbance climbs fair stairs.' },
      { term: 'absorbance (A)', def: 'the log of the missing light: A = −log₁₀T = log₁₀(I₀/I) = 2 − log₁₀(%T); each whole unit of A is one ten-fold cut in the survivor.' },
      { term: 'molar absorptivity (ε)', def: 'the drinker’s price tag in L mol⁻¹ cm⁻¹ — the absorbance one mole per litre would buy in one centimetre; our analyte charges 4,800, quoted at λmax.' },
      { term: 'path length (b)', def: 'the width of light’s ride through the sample, in cm; the standard cuvette gives b = 1.00 cm, so the calibration slope collapses to ε alone.' },
      { term: 'Beer-Lambert law', def: 'A = εbc with ε in L mol⁻¹ cm⁻¹, b in cm, c in mol L⁻¹ — the product cancels dimensionless; absorbance is proportional to all three factors at once.' },
      { term: 'calibration curve', def: 'the A-versus-c straight line through the origin whose slope is εb = 4,800 L mol⁻¹ on this bench; unknowns read off it by c = A/(εb).' },
      { term: 'working window', def: 'the absorbance band 0.2–0.8 where small concentration errors stay small absorbance errors and the detector still has light to spare; read outside it and the line bends.' },
    ] },
    { kind: 'exercises', title: 'Work the law', sets: [
      { level: 'L2', questions: [
        { q: 'Run the walk’s first stop yourself, with the bench set exactly as in the lesson: ε = 4,800 L mol⁻¹ cm⁻¹, b = 1.00 cm, and a solution holding c = 2.5 × 10⁻⁵ mol L⁻¹ of the analyte. Compute the absorbance the law promises, then work out the transmittance and the percent reading the meter will show.',
          solution: 'Sol. Lay the law on the bench: A = εbc, with every constant known. Now, multiply the three factors: 4,800 × 1.00 × 2.5 × 10⁻⁵ = 0.120, so the absorbance is a small, comfortable 0.120. So, ask what fraction of the beam survives: the definition A = −log₁₀T run in reverse gives T = 0.759 here, because a drink of barely a tenth of a decade leaves most of the light alive. So, dress the fraction for the meter: %T = T × 100 = 75.9, so the needle parks at 75.9 %T and most of the beam walks out alive. Hence, the first stop reads A = 0.120 and 75.9 %T — a thin crowd, a bright meter, and the law priced it in one multiply.',
          answer: 'A = 0.120 and the meter reads 75.9 %T (T = 0.759)' },
        { q: 'Stay at the first stop — c = 2.5 × 10⁻⁵ mol L⁻¹, A = 0.120, 75.9 %T — and then dilute: halve the crowd to c = 1.25 × 10⁻⁵ mol L⁻¹, keeping the same ε = 4,800 and the same b = 1.00 cm. Predict the new absorbance and the new meter reading, and notice which one moved fairly.',
          solution: 'Sol. Trust the proportionality first: the Beer-Lambert law says A grows in strict proportion to c, and halving c must halve A. Now, price the diluted crowd: A = εbc = 4,800 × 1.00 × 1.25 × 10⁻⁵ = 0.060 — exactly half of 0.120, the fair bookkeeping the law promised. So, rebuild the survivor fraction: with A at 0.060 the transmittance climbs to T = 0.871, because light freed from ten-folds of drink returns on the log slide, not the stairs. So, dress it for the meter: %T = 87.1 — and notice that 87.1 is nowhere near half of 75.9; the meter jumped up by only eleven points while the absorbance fell by exactly one half. Hence, the diluted solution reads A = 0.060 and 87.1 %T — the absorbance halves on cue, and the percent never obeys halves.',
          answer: 'A = 0.060 (halved) and 87.1 %T (T = 0.871) — the meter never halves',
          figures: [{ caption: 'the dilution ladder: c halved from 2.5 × 10⁻⁵ to 1.25 × 10⁻⁵ M takes A from 0.120 to 0.060, and the meter jumps from 75.9 %T to 87.1 %T.', svg: fphys10L(640, 300, 'The dilution ladder: box one is the start at concentration 2.5 times ten to the minus fifth molar with absorbance 0.120 and 75.9 percent; box two halves the crowd to 1.25 times ten to the minus fifth; box three prices the law at absorbance 0.060; a teal strip lands the transmittance at 0.871 giving 87.1 percent, never half of 75.9', [
            t10l(320, 24, 'the dilution ladder — halve the crowd, halve the absorbance', 14, f10L.ink, 'middle', '700'),
            b10l(40, 44, 560, 48, f10L.white, f10L.sep, 6),
            t10l(320, 64, 'start: c = 2.5 × 10⁻⁵ M → A 0.120, 75.9 %T', 12.5, f10L.ink, 'middle', '700'),
            t10l(320, 82, 'the walk’s first state, priced and metered', 10.5, f10L.tealInk),
            b10l(40, 104, 560, 48, f10L.white, f10L.sep, 6),
            t10l(320, 124, 'halve the crowd: c = 1.25 × 10⁻⁵ M', 12.5, f10L.ink, 'middle', '700'),
            t10l(320, 142, 'same ε 4,800, same b 1.00 cm — only c moves', 10.5, f10L.tealInk),
            b10l(40, 164, 560, 48, f10L.white, f10L.sep, 6),
            t10l(320, 184, 'A = εbc = 0.060 — halved with the crowd', 12.5, f10L.ink, 'middle', '700'),
            t10l(320, 202, 'the law keeps its proportion exactly', 10.5, f10L.tealInk),
            b10l(40, 226, 560, 46, f10L.teal, f10L.teal, 6),
            t10lp(320, 244, 'T climbs to 0.871 → 87.1 %T — never half of 75.9', 12.5, f10L.white, 'middle', '700'),
            t10lp(320, 262, 'the meter jumps on the log slide; the log stays fair', 11, f10L.white, 'middle'),
          ]) }] },
        { q: 'A meter hands you a reading of 25.0 %T and you want the notebook number. Convert 25.0 %T to absorbance using the one-line converter, then walk the door backwards from your answer and confirm it lands home on 25.0 %T.',
          solution: 'Sol. Write the one-line converter first: A = 2 − log₁₀(%T), which is the definition A = −log₁₀T wearing meter clothes, since log₁₀(100) = 2. Now, feed it the reading: log₁₀(25.0) = 1.398, so A = 2 − 1.398 = 0.602. So, walk backwards to prove the door swings both ways: log₁₀(%T) = 2 − 0.602 = 1.398, and raising ten to 1.398 returns %T = 25.0 exactly. Hence, 25.0 %T and A = 0.602 are one reading in two clothes — forward through the converter lands 0.602, and the back-walk lands home on 25.0.',
          answer: 'A = 2 − log₁₀(25.0) = 0.602, and back again A 0.602 → 25.0 %T' },
      ] },
      { level: 'L4', questions: [
        { q: 'An unknown solution of the same analyte sits in the same bench cell — ε = 4,800 L mol⁻¹ cm⁻¹, b = 1.00 cm — and its meter reads 50.0 %T. Convert to absorbance, then run the Beer-Lambert law backwards to price the unknown’s concentration.',
          solution: 'Sol. Convert the meter reading first: T = 50.0/100 = 0.500, and A = −log₁₀(0.500) = 0.301 — the converter’s cousin, since log₁₀(50.0) = 1.699 and 2 − 1.699 lands on 0.301. Now, run the law backwards: A = εbc solved for the crowd gives c = A/(εb). So, divide: c = 0.301/(4,800 × 1.00) = 0.301/4,800 = 6.27 × 10⁻⁵ mol L⁻¹. So, sanity-check the size: the unknown sits between the walk’s first and second stops — more crowd than 2.5 × 10⁻⁵ at A 0.120, less than the A 0.602 of 25.0 %T territory would demand — and 6.27 × 10⁻⁵ fits that gap neatly. Hence, the unknown’s absorbance is 0.301 and its concentration is 6.27 × 10⁻⁵ mol L⁻¹ — meter to log to law, three moves, one answer.',
          answer: 'A = 0.301 and c = 6.27 × 10⁻⁵ mol L⁻¹',
          figures: [{ caption: 'the unknown ledger: 50.0 %T converts to A 0.301, and the law backwards gives c = 0.301/4,800 = 6.27 × 10⁻⁵ M.', svg: fphys10L(640, 300, 'The unknown ledger: box one reads the meter at 50.0 percent giving a fraction of 0.500; box two converts to absorbance 0.301; box three runs the law backwards dividing 0.301 by 4,800; a teal verdict strip names the unknown concentration 6.27 times ten to the minus fifth molar on the epsilon 4,800, b 1.00 centimetre bench', [
            t10l(320, 24, 'the unknown ledger — from 50.0 %T to a concentration', 14, f10L.ink, 'middle', '700'),
            b10l(40, 44, 560, 48, f10L.white, f10L.sep, 6),
            t10l(320, 64, 'the meter reads 50.0 %T → T = 0.500', 12.5, f10L.ink, 'middle', '700'),
            t10l(320, 82, 'the fraction that survived the cell', 10.5, f10L.tealInk),
            b10l(40, 104, 560, 48, f10L.white, f10L.sep, 6),
            t10l(320, 124, 'A = 2 − log₁₀(50.0) = 0.301', 12.5, f10L.ink, 'middle', '700'),
            t10l(320, 142, 'one line of the converter, meter to notebook', 10.5, f10L.tealInk),
            b10l(40, 164, 560, 48, f10L.white, f10L.sep, 6),
            t10l(320, 184, 'c = A/(εb) = 0.301/4,800 = 6.27 × 10⁻⁵ M', 12.5, f10L.ink, 'middle', '700'),
            t10l(320, 202, 'the Beer-Lambert law run backwards for the crowd', 10.5, f10L.tealInk),
            b10l(40, 226, 560, 46, f10L.teal, f10L.teal, 6),
            t10lp(320, 244, 'verdict: the unknown sits at 6.27 × 10⁻⁵ M', 12.5, f10L.white, 'middle', '700'),
            t10lp(320, 262, 'A 0.301 · ε 4,800 L mol⁻¹ cm⁻¹ · b 1.00 cm', 11, f10L.white, 'middle'),
          ]) }] },
        { q: 'Build the calibration machine and use it. The bench keeps ε = 4,800 L mol⁻¹ cm⁻¹ and b = 1.00 cm, so a plot of absorbance against concentration is a straight line. State the slope of that line, check it against the walk’s second stop, then read off the concentration of an unknown whose absorbance lands at A = 0.240.',
          solution: 'Sol. Name the slope first: the line is A = εbc plotted against c, so its slope is the fixed product εb = 4,800 × 1.00 = 4,800 L mol⁻¹ — the line climbs 0.120 for every step of 2.5 × 10⁻⁵ mol L⁻¹. Now, check the slope against a known stop: at c = 5.0 × 10⁻⁵, the line predicts A = 4,800 × 5.0 × 10⁻⁵ = 0.240, which is exactly the walk’s second stop — the dots and the line agree. So, read the unknown: its absorbance is 0.240, and the law backwards gives c = A/(εb) = 0.240/4,800 = 5.0 × 10⁻⁵ mol L⁻¹. Hence, the calibration slope is εb = 4,800 L mol⁻¹, and the unknown reading A = 0.240 sits at 5.0 × 10⁻⁵ mol L⁻¹ — the line is the law, and the law divides back down.',
          answer: 'slope = εb = 4,800 L mol⁻¹; the unknown at A 0.240 reads c = 5.0 × 10⁻⁵ mol L⁻¹' },
        { q: 'Grade the walk against the working window and the honest edges. Of the three walk states — A 0.120, A 0.240 and A 1.20 — say which sit inside the comfortable A 0.2–0.8 window and which stray outside, explain why the window matters for errors, and name the three bends that pull real curves off the straight line.',
          solution: 'Sol. Set the window’s walls first: the comfortable band runs from A = 0.2 to A = 0.8, where the meter still has light to spare and small concentration errors stay small absorbance errors. Now, grade the stops: A = 0.240 sits inside the band — the walk’s one well-dressed state. A = 0.120 falls below the wall, where a similar solution would read high percent and tiny differences drown in noise. A = 1.20 towers above it, where the beam arrives starved — 6.3 %T — and the reading trembles. So, name the three bends that warp real lines: at high concentration the drinkers associate and shade one another, and proportionality sags; stray light sneaks to the detector without crossing the sample and inflates dark readings; and ε varies with wavelength, so it must be quoted at λmax, the band’s peak. Hence, only the 0.240 stop lives in the window, and the honest bench keeps solutions inside 0.2–0.8, thin-crowded, stray-light-free and quoted at λmax.',
          answer: 'A 0.240 inside the 0.2–0.8 window; 0.120 below and 1.20 above; the bends are association at high c, stray light, and ε quoted at λmax' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'Absorbance is defined by which line?',
        options: ['A = −log₁₀T — the negative log of the transmitted fraction, also A = 2 − log₁₀(%T)', 'A = T/P₀ — the fraction of light the cuvette let past, unlogged', 'A = 10 × %T — the meter percent times ten', 'A = log₁₀T — the plain log with no minus sign', 'A = ε + b + c — the three factors added together'],
        answer: 0,
        explain: 'The pinned definition is A = −log₁₀T, equivalently log₁₀(I₀/I) or 2 − log₁₀(%T), so option A is right. Option B writes a bare fraction — that shape belongs to T itself, not to A. Option C invents a linear scaling the law never uses; percent times ten has no log in it. Option D drops the minus sign, which would make absorbance negative for every real sample, since T is below 1. Option E adds the three factors, but the law multiplies them: A = εbc.' },
      { q: 'On the lesson’s bench — ε 4,800 L mol⁻¹ cm⁻¹, b 1.00 cm — a solution at c = 2.5 × 10⁻⁴ mol L⁻¹ has absorbance',
        options: ['0.120 — the first stop’s price', '0.240 — the doubled stop’s price', '1.20 — ten-fold the crowd, ten-fold the A', '6.3 — the number the meter prints', '0.602 — the converter landmark'],
        answer: 2,
        explain: 'The law prices it in one multiply: A = εbc = 4,800 × 1.00 × 2.5 × 10⁻⁴ = 1.20, so option C is right. Option A is the first stop, priced at ten times lower concentration. Option B belongs to 5.0 × 10⁻⁵ M, the doubled stop. Option D quotes 6.3 %T — a meter reading, not an absorbance. Option E is the converter landmark for 25.0 %T, unrelated to this concentration.' },
      { q: 'Doubling the crowd from c = 2.5 × 10⁻⁵ to 5.0 × 10⁻⁵ mol L⁻¹ moves the meter from 75.9 %T to',
        options: ['75.9 — percent transmittance ignores concentration', '37.95 — %T must halve when c doubles', '57.5 — because A doubled from 0.120 to 0.240', '6.3 — every doubling kills the light outright', '0.240 — the new transmittance equals the new absorbance'],
        answer: 2,
        explain: 'Doubling c doubles A (0.120 → 0.240), and the transmittance falls to T = 0.575, so the meter reads 57.5 %T — option C. Option A would mean the meter never notices the crowd, which contradicts the law. Option B is the cruelty trap: %T does not halve, because it slides on the log curve while A climbs straight stairs. Option D is the ten-fold stop’s reading, far beyond one doubling. Option E confuses clothes: 0.240 is an absorbance, and absorbance is never a percent.' },
      { q: 'A meter reads 25.0 %T. The absorbance is',
        options: ['0.120 — the pale first stop', '0.240 — the doubled stop', '1.20 — the dark ten-fold stop', '2.00 — the log’s ceiling on every dial', '0.602 — from A = 2 − log₁₀(25.0)'],
        answer: 4,
        explain: 'The one-line converter gives A = 2 − log₁₀(25.0) = 2 − 1.398 = 0.602, so option E is right. Options A, B and C are the walk’s three staircase prices — 0.120, 0.240 and 1.20 — none of which belongs to 25.0 %T. Option D grabs the constant 2 in the converter and calls it the answer, but 2 is the anchor from log₁₀(100), not the absorbance itself; the reading 25.0 %T means a quarter of the beam survived, a bit more than half a decade of drink.' },
      { q: 'On this lesson’s bench, the calibration curve of A against c is a straight line whose slope is',
        options: ['zero — A against c would be flat', 'εb = 4,800 L mol⁻¹ — climbing 0.120 for every 2.5 × 10⁻⁵ mol L⁻¹ step', '1.00 — only the path length sets the tilt', '0.602 — the converter constant decides the slope', '2.00 — the log anchor from the percent clothes'],
        answer: 1,
        explain: 'With ε and b fixed, A = εbc is a line through the origin with slope εb = 4,800 × 1.00 = 4,800 L mol⁻¹, and 4,800 × 2.5 × 10⁻⁵ = 0.120 — so option B is right. Option A denies proportionality, which the whole calibration method runs on. Option C keeps only b and forgets that ε prices the climb. Option D is a landmark absorbance from the converter, not a slope. Option E is the log₁₀(100) anchor inside the percent clothes, carrying no slope information at all.' },
    ] },
  ],
}

export const lessonFphys1003: Lesson = {
  id: 'pchem-rotational-vibrational-tasters',
  number: '10.3',
  title: 'Rotational and Vibrational Tasters',
  concepts: [
    'the door-lock law: a molecule drinks a photon only when the drink changes its dipole — the selection rules name which jumps are allowed',
    'the rigid rotor: E_J = BJ(J+1) with B = h/(8π²cI) and I = μr² — microwave lines sit at 2B(J+1), equally spaced, and the spacing IS 2B',
    'the reduced-mass seesaw: μ = m₁m₂/(m₁+m₂) — the light partner rides far from the pivot, and swapping an isotope moves every line',
    'the hydrogen chloride rotational walk: μ 0.9801 amu → I 2.646 × 10⁻⁴⁷ kg m² → B 10.58 cm⁻¹ → lines 21.16 and 42.32 cm⁻¹, first line at λ ≈ 0.473 mm',
    'the quantum spring: ν̄ = (1/2πc)√(k/μ) with Δv = ±1 and a zero-point floor E₀ = ½hν — molecules never sit perfectly still',
    'the hydrogen chloride vibrational walk: ν̄ 2990 cm⁻¹ → ν 8.96 × 10¹³ Hz → k 516 N m⁻¹, and the deuterium shift down to 2144 cm⁻¹',
    'the homonuclear law and the band register: N₂ and O₂ stay silent, CO₂’s asymmetric stretch drinks at 2350 cm⁻¹, and O–H, C–H, C=O own fixed windows',
  ],
  objectives: [
    'Apply the door-lock selection rules — ΔJ = ±1 for spins and Δv = ±1 for stretches — to decide which photons a molecule may drink, and explain why N₂ and O₂ stay silent while CO₂’s asymmetric stretch drinks at 2350 cm⁻¹.',
    'Run the reduced-mass seesaw μ = m₁m₂/(m₁+m₂) and the rotor recipe I = μr², B = h/(8π²cI) to land hydrogen chloride’s B = 10.58 cm⁻¹ against the quoted register’s 10.59.',
    'Read the microwave comb: lines at 2B(J+1) — 21.16 and 42.32 cm⁻¹ for HCl with spacing 21.16 cm⁻¹ and a first line at λ ≈ 0.473 mm — and place any line by counting equal gaps.',
    'Weigh isotopes with light: the DCl probe, μ 1.945 × heavier, drops the constant to 5.44 cm⁻¹ and drags the stretch 2990 → 2144 cm⁻¹ by the 1/√μ law.',
    'Run the vibrational walk ν̄ = (1/2πc)√(k/μ) from the 2990 cm⁻¹ band to ν = 8.96 × 10¹³ Hz and k = 516 N m⁻¹, then read the band register — O–H 3200–3600, C–H 2850–3000, C=O 1650–1750 cm⁻¹ — like a price list.',
  ],
  prerequisites: ['pchem-em-register-read'],
  sources: ['libretexts-spectroscopy-modules', 'pavia-intro-spectroscopy', 'openstax-chemistry-2e'],
  blocks: [
    { kind: 'para', text: 'Twirl a pencil between your fingers. It spins, and it takes a definite push to make it spin faster — a lazy, heavy pencil takes more push than a light one. Now twirl a dumbbell, one light bead on one end and one heavy bead on the other, and notice something odd: the twirl does not pivot at the middle of the rod. It pivots at a point closer to the heavy bead, and the light bead swings around a longer circle. Molecules are those dumbbells. A hydrogen chloride molecule is one light hydrogen bead tied to one heavy chlorine bead, and in the gas phase every molecule spins end over end and its bond stretches and squeezes like a tiny spring — both at once, all day long. This lesson is about catching those two motions with light. Shine the right photon in, and the molecule drinks it — but only the right photon, and only for the right motion. The drink is a spectrum, and the spectrum is a scale that weighs the dumbbell and prices its spring.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-10-3-spring.webp', alt: 'a coiled metal spring stretched between two hands, one coil pulled outward so the gap between the hands widens, photographed against a plain bright background', caption: 'a spring between two hands — the picture this lesson keeps returning to, because a chemical bond behaves exactly like one.' },
    { kind: 'para', text: 'Hold the photograph for a moment, because it is the second half of the lesson in one frame. Two hands pull a coil apart, the coil stretches, and if the hands let go the spring snaps back and bounces — it wobbles. A chemical bond is that coil: two atoms joined by shared electrons that pull them together and push them apart, so the pair sits at a balance length and vibrates about it, forever. The first half of the lesson weighs the spinning dumbbell with microwave light. The second half prices the wobbling spring with infrared light. Two tasters, two windows of the electromagnetic ladder from the last lessons — and both tasters run on one shared rule about which photons a molecule is allowed to drink. That rule comes first, because without it nothing else makes sense.' },
    { kind: 'heading', text: 'The Door-Lock Rule: Which Photons a Molecule May Drink' },
    { kind: 'para', text: 'A molecule does not drink every photon it meets. Most photons pass straight through the gas as if it were not there; a chosen few vanish into the molecule and leave a dark line in the light. Why those few? Picture the molecule carrying a door with a very fussy lock. The lock opens only when the photon does a specific job: it must leave the molecule in a different state of motion than it found it. Not a slightly different state — a genuinely changed one. If the photon cannot change the molecule, the lock stays shut, the photon passes by, and the spectrum shows nothing. Chemists call the list of allowed changes the selection rules, and the whole of molecular spectroscopy is those rules read aloud.' },
    { kind: 'para', text: 'Here is the key the lock actually tests: the dipole. A dipole is a separated pair of charges — a little more positive here, a little more negative there — which every lopsided molecule carries. Hydrogen chloride has one: chlorine holds the shared electrons closer, so the chlorine end sits slightly negative and the hydrogen end slightly positive. When that lopsided dumbbell spins or stretches, the location of its charges sloshes back and forth. Sloshing charge grips light — an oscillating electric field in the molecule can couple to the oscillating electric field of a photon. So the deep version of the door rule is this: a molecule can drink a photon only if drinking it changes the molecule’s dipole situation. No change, no drink. The photon must be able to grab a handle, and the handle is charge that moves.' },
    { kind: 'para', text: 'The rules then get specific about how much each motion may change per photon. For the spinning dumbbell, one photon turns the rotation up or down by exactly one rung — the change in the rotation number J is plus or minus one. For the wobbling spring, one photon raises or lowers the vibration number v by exactly one as well. One photon, one rung: light is too polite to shove the molecule up a whole flight of stairs at a time. These two small rules — one rung of spin, one rung of wobble — are the door-locks for the two tasters ahead. Everything else in this lesson is what you find when you walk through each door and look at the ladder behind it.' },
    { kind: 'para', text: 'Notice what the rule does not say, because the exceptions teach as much as the law. It does not say every molecule has a dipole. A molecule made of two identical atoms — nitrogen, oxygen — has perfectly shared electrons and no dipole at all, and if stretching or spinning such a molecule never creates one, the lock has no keyhole: those molecules are invisible to this whole game. That silence is not a failure of the machine; it is the machine working perfectly, and later in this lesson it becomes a forensic tool. The rule also does not say the molecule must end up higher. A molecule already spinning fast can hand energy back out, and the door opens the other way. The rules count as doors in both directions; the spectra ahead will mostly show the upward drink, but the downward spill exists too.' },
    { kind: 'heading', text: 'The Rotational Taster: A Dumbbell, a Seesaw, a Ladder, a Comb' },
    { kind: 'para', text: 'Start with the spinning. The first figure below puts the two tasters side by side so you can hold both pictures at once: on the left, the hydrogen chloride dumbbell turning end over end under a microwave photon; on the right, the same pair joined by a spring, wobbling under an infrared photon. Look at the left card first. The rod is the bond, the beads are the atoms, and the red dot marks the point the molecule actually pivots about — the center of mass, which sits close to the heavy chlorine bead, not at the middle of the rod. Microwave light, the same rung of the electromagnetic ladder that warms nothing much but turns molecules, offers exactly the right-sized energy nudge to bump this spin from one rung to the next. The molecule drinks, and a line appears in the spectrum.' },
    { kind: 'figure', caption: 'the two tasters side by side: a hydrogen chloride dumbbell spinning under a microwave photon, and the same pair on a spring wobbling under an infrared photon — each motion has its own door and its own rung rule.', svg: fphys10M(680, 380, 'Two panels: on the left a hydrogen and chlorine dumbbell on a rod spins end over end, a dashed rotation arc above it and a wavy microwave photon arriving from the upper left, with a red dot marking the center of mass near the heavy chlorine bead; on the right the same two balls joined by a red zigzag spring that stretches and squeezes, a wavy infrared photon arriving from the upper right, and a double-headed stretch arrow below; a teal verdict strip reads that a molecule drinks only a photon that changes its dipole.', [
      t10m(340, 24, 'the two tasters — one dumbbell spins (microwave), one spring wobbles (infrared)', 15, f10M.ink, 'middle', '700'),
      b10m(30, 42, 305, 268, f10M.white, f10M.sep),
      t10m(182, 64, 'the rotational taster', 13, f10M.tealInk, 'middle', '700'),
      t10m(48, 84, 'microwave photon', 11, f10M.amber, 'start'),
      `<path d="M 48 96 q 9 -9 18 0 q 9 9 18 0 q 9 -9 18 0" stroke="${f10M.amber}" stroke-width="2" fill="none"/>`,
      t10m(185, 102, 'ΔJ = ±1 — one rung per photon', 11.5, f10M.amber, 'middle', '700'),
      `<path d="M 138 146 A 72 72 0 0 1 232 146" stroke="${f10M.amber}" stroke-width="2" fill="none" stroke-dasharray="5 4"/>`,
      a10m(232, 146, 246, 154, f10M.amber, 2),
      l10m(120, 180, 250, 180, f10M.ink, 4),
      c10m(120, 180, 14, f10M.mid),
      t10mp(120, 184, 'H', 11.5, f10M.white, 'middle', '700'),
      c10m(250, 180, 20, f10M.amber),
      t10mp(250, 184, 'Cl', 12, f10M.white, 'middle', '700'),
      d10m(225, 180, f10M.red, 5.5),
      t10m(198, 218, 'center of mass', 11, f10M.red, 'middle'),
      t10m(182, 244, 'rigid rotor: E_J = BJ(J+1)', 12, f10M.ink, 'middle', '700'),
      t10m(182, 264, 'line comb spacing = 2B', 11.5, f10M.tealInk, 'middle'),
      b10m(345, 42, 305, 268, f10M.white, f10M.sep),
      t10m(497, 64, 'the vibrational taster', 13, f10M.tealInk, 'middle', '700'),
      t10m(614, 84, 'infrared photon', 11, f10M.amber, 'end'),
      `<path d="M 560 92 q 9 -9 18 0 q 9 9 18 0 q 9 -9 18 0" stroke="${f10M.amber}" stroke-width="2" fill="none"/>`,
      t10m(497, 130, 'the bond as a spring', 11.5, f10M.red, 'middle', '700'),
      c10m(400, 180, 14, f10M.mid),
      t10mp(400, 184, 'H', 11.5, f10M.white, 'middle', '700'),
      c10m(592, 180, 20, f10M.amber),
      t10mp(592, 184, 'Cl', 12, f10M.white, 'middle', '700'),
      `<polyline points="414,180 432,164 450,196 468,164 486,196 504,164 522,196 540,164 558,196 572,180" stroke="${f10M.red}" stroke-width="2" fill="none"/>`,
      l10m(400, 216, 592, 216, f10M.red, 1.5),
      c10m(400, 216, 3, f10M.red),
      c10m(592, 216, 3, f10M.red),
      t10m(497, 236, 'stretches, squeezes — Δv = ±1', 11.5, f10M.tealInk, 'middle'),
      t10m(497, 264, 'one deep band: the fundamental', 12, f10M.ink, 'middle', '700'),
      t10m(497, 284, 'zero-point: E₀ = ½hν — never still', 11.5, f10M.tealInk, 'middle'),
      b10m(30, 326, 620, 38, f10M.panel, f10M.teal),
      t10m(340, 350, 'two tasters, two doors — a molecule drinks only a photon that changes its dipole', 12.5, f10M.ink, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'Before the ladder comes the weighing, and the weighing is a seesaw. The recipe that prices any dumbbell starts with its reduced mass, written μ, and the formula is μ = m₁m₂/(m₁+m₂) — the two atom masses multiplied, then divided by their sum. Read it as a seesaw bargain. If one bead is feather-light and the other a boulder, the product over the sum lands close to the light bead’s mass: the pair’s spinning character is dominated by flinging the light one around. If the two beads are twins, the formula halves one mass, which is exactly the see-saw balance of two equal riders. The reduced mass is the effective mass the dumbbell spins with — the single number that stands in for the pair. For hydrogen chloride the seesaw gives μ = 0.9801 amu, which converts to 1.628 × 10⁻²⁷ kg; the light hydrogen bead does almost all the travelling, and the number shows it.' },
    { kind: 'para', text: 'Now swing the seesaw out to its full length. Multiply the reduced mass by the square of the bond length r and you have the moment of inertia, I = μr² — the rotational laziness of the dumbbell, the quantity that says how hard it is to speed the spin up. The bond length enters squared, so a long dumbbell is enormously lazier than a short one: double the bond and you quadruple the laziness. This is why spectroscopy can measure bond lengths at all. The laziness depends on where the mass sits and how far out it rides, so a spectrum that pins down I has effectively weighed and measured the molecule with light. No ruler touches the bond; the ruler is the wavelength of the photon the molecule chose to drink. Chemists still quote bond lengths that were first read this way.' },
    { kind: 'para', text: 'The quantum ladder comes next, and it is not a free-spinning wheel. A molecule’s rotation is quantised: it may spin only at certain speeds, one per rung, and the rungs climb by a simple pattern. The energy of rung J reads E_J = BJ(J+1), where B is the rotational constant — the price tag for one unit of laziness. Look at the pattern: rung zero sits at zero, rung one at 2B, rung two at 6B, rung three at 12B. The gaps between rungs GROW as you climb — 2B, then 4B, then 6B — because the J(J+1) curve bends upward. A lazy molecule (large I) has a small B and a crowded, short ladder; a tight little molecule (small I) has a big B and a tall, airy one. One constant B, and the entire ladder is determined.' },
    { kind: 'para', text: 'Send in the photons and watch the doors open. The rule ΔJ = ±1 says each drink hops one rung, so the photon energies that vanish are exactly the rung gaps: 2B for the first hop, 4B for the second, 6B for the third. Each absorbed photon leaves a dark line, and the collection of lines — the second figure below draws it — has a striking shape. The rungs crowd together as they climb, but the LINE COMB they paint is perfectly even: lines at 2B(J+1) sit at 2B, 4B, 6B, 8B, each separated from its neighbour by the same gap. The spacing of the comb IS 2B, plain and constant. That is the free gift of the rigid rotor: one measured spacing hands you the rotational constant directly, with no fitting and no fuss. The ladder bends; the comb does not.' },
    { kind: 'figure', caption: 'the rotational ladder and its line comb: rungs at J(J+1) crowd upward as they climb, but the absorbed lines sit at 2B(J+1) with every gap equal — the spacing of the comb is 2B itself.', svg: fphys10M(680, 420, 'Two panels: on the left an energy ladder with four teal rungs labelled J equals 0, 1, 2 and 3 at spacings of zero, 2B, 6B and 12B, with transition arrows labelled 2B, 4B and 6B climbing between the rungs; on the right a baseline with four equal-height teal sticks labelled 2B, 4B, 6B and 8B, an amber dimension line marking one equal gap, and a note that hydrogen chloride gaps read 21.16 inverse centimetres; an amber verdict strip states that the ladder crowds but the comb stays even.', [
      t10m(340, 24, 'the ladder and the comb — crowded rungs, even lines', 15, f10M.ink, 'middle', '700'),
      t10m(56, 200, 'energy', 11.5, f10M.ink, 'middle'),
      l10m(90, 70, 90, 330, f10M.ink, 1.8),
      t10m(82, 84, 'J = 3', 11.5, f10M.ink, 'end', '700'),
      l10m(95, 80, 250, 80, f10M.teal, 2.5),
      t10m(258, 84, '12B', 11.5, f10M.tealInk, 'start', '700'),
      t10m(82, 204, 'J = 2', 11.5, f10M.ink, 'end', '700'),
      l10m(95, 200, 250, 200, f10M.teal, 2.5),
      t10m(258, 204, '6B', 11.5, f10M.tealInk, 'start', '700'),
      t10m(82, 284, 'J = 1', 11.5, f10M.ink, 'end', '700'),
      l10m(95, 280, 250, 280, f10M.teal, 2.5),
      t10m(258, 284, '2B', 11.5, f10M.tealInk, 'start', '700'),
      t10m(82, 324, 'J = 0', 11.5, f10M.ink, 'end', '700'),
      l10m(95, 320, 250, 320, f10M.teal, 2.5),
      t10m(258, 324, '0', 11.5, f10M.tealInk, 'start', '700'),
      a10m(160, 312, 160, 288, f10M.green, 2),
      t10m(172, 305, '2B', 11.5, f10M.green, 'start', '700'),
      a10m(160, 272, 160, 208, f10M.amber, 2),
      t10m(172, 245, '4B', 11.5, f10M.amber, 'start', '700'),
      a10m(160, 192, 160, 88, f10M.red, 2),
      t10m(172, 145, '6B', 11.5, f10M.red, 'start', '700'),
      l10m(380, 320, 640, 320, f10M.ink, 1.8),
      l10m(410, 320, 410, 190, f10M.teal, 3),
      l10m(470, 320, 470, 190, f10M.teal, 3),
      l10m(530, 320, 530, 190, f10M.teal, 3),
      l10m(590, 320, 590, 190, f10M.teal, 3),
      t10m(410, 340, '2B', 11.5, f10M.ink, 'middle', '700'),
      t10m(470, 340, '4B', 11.5, f10M.ink, 'middle', '700'),
      t10m(530, 340, '6B', 11.5, f10M.ink, 'middle', '700'),
      t10m(590, 340, '8B', 11.5, f10M.ink, 'middle', '700'),
      l10m(410, 155, 470, 155, f10M.amber, 1.5),
      l10m(410, 150, 410, 160, f10M.amber, 1.5),
      l10m(470, 150, 470, 160, f10M.amber, 1.5),
      t10m(440, 145, 'one spacing = 2B', 11.5, f10M.amber, 'middle', '700'),
      t10m(500, 122, 'HCl: gaps of 21.16 cm⁻¹', 11.5, f10M.tealInk, 'middle'),
      t10m(510, 364, 'wavenumber →', 12, f10M.ink, 'middle'),
      b10m(30, 380, 620, 34, f10M.panel, f10M.amber),
      t10m(340, 402, 'the ladder crowds upward, but the comb stays even — lines at ν̃ = 2B(J+1), every gap 2B', 12.5, f10M.ink, 'middle', '700'),
    ]) },
    { kind: 'heading', text: 'The Hydrogen Chloride Rotational Walk' },
    { kind: 'para', text: 'Time to run the whole machine on one real molecule, and the through-line molecule is hydrogen chloride. The walk has four steps — reduced mass, moment of inertia, rotational constant, line comb — and the third figure below lays them out as a ledger you can check line by line. Step one gathers the masses. Hydrogen reads 1.008 amu and chlorine reads 35.45, so the seesaw formula μ = m₁m₂/(m₁+m₂) gives (1.008 × 35.45)/(36.458), which works out to μ = 0.9801 amu. Convert to kilograms and the reduced mass is 1.628 × 10⁻²⁷ kg. Notice how close that sits to the hydrogen mass alone — the seesaw already told you the light bead does the running.' },
    { kind: 'para', text: 'Step two swings in the bond length. Microwave spectra of hydrogen chloride put the bond at r = 1.275 Å, and the moment of inertia follows from I = μr²: square the bond length to get about 1.626 × 10⁻²⁰ m², multiply by the reduced mass, and I lands at 2.646 × 10⁻⁴⁷ kg m². That tiny number is worth a pause. It says the entire spinning laziness of a real molecule is less than a billionth of a billionth of a billionth of a gram-metre-squared — and yet the spectrum pins it down to four figures. The rotational taster is a sensitive scale. Change the bond length by a hair and the comb moves; that is precisely why the method can read bond lengths at all.' },
    { kind: 'para', text: 'Step three converts laziness into a constant. The rotational constant is B = h/(8π²cI), with h the Planck constant from the earlier chapters and c the speed of light — feed in I = 2.646 × 10⁻⁴⁷ kg m² and the formula hands back B = 10.58 cm⁻¹. The units are wavenumbers, inverse centimetres, the spectroscopist’s favorite ruler from the register lesson: a larger wavenumber means a more energetic photon. And there is a quiet triumph waiting here. The quoted register for hydrogen chloride lists B ≈ 10.59 cm⁻¹, measured from careful spectra; our walk, fed nothing but two atomic masses and one bond length, landed at 10.58 — whisker-close. The rigid-rotor machine earns its keep on the very first run.' },
    { kind: 'para', text: 'Step four opens the comb. The lines sit at 2B(J+1), so the first drink is the zero-to-one hop at 2B = 21.16 cm⁻¹, the second is the one-to-two hop at 4B = 42.32 cm⁻¹, and every later line adds another 21.16. Convert the first line to wavelength and you find λ ≈ 0.473 mm — under half a millimetre, squarely on the microwave rung of the electromagnetic ladder. That number is the taster’s address: to weigh a spinning hydrogen chloride molecule you reach for microwave light, not visible light, not infrared. Each region of the ladder interrogates one motion, and the comb tells you which region owns the spin. The spacing is 21.16 cm⁻¹ everywhere — one number, handed to you by the gap between the first two lines, and it is B doubled.' },
    { kind: 'para', text: 'Stand back and admire what just happened, because it is the deepest trick in the chapter. Nobody measured the moment of inertia with instruments. Nobody weighed the molecule while it spun. A gas of hydrogen chloride sat in a beam of microwave light, the comb of dark lines appeared, and four steps of arithmetic turned the comb into a bond length. The ladder crowded upward, the comb stayed even, and the single spacing carried everything. This is spectroscopy’s bargain: the molecule does the measuring itself, every time it drinks a photon. The next section shows the bargain’s sharpest edge — change one bead of the dumbbell and watch the whole comb slide.' },
    { kind: 'figure', caption: 'the hydrogen chloride rotational walk as a ledger: reduced mass 0.9801 amu, moment of inertia 2.646 × 10⁻⁴⁷ kg m², constant B = 10.58 cm⁻¹, and the comb opening at 21.16 cm⁻¹ — with the quoted register reading 10.59, whisker-close.', svg: fphys10M(680, 430, 'A four-box walk ledger for hydrogen chloride: the first box gives the reduced mass 0.9801 amu equal to 1.628 times ten to the minus twenty-seventh kilograms with bond length 1.275 angstroms; the second box gives the moment of inertia 2.646 times ten to the minus forty-seventh kilograms metre squared; the third box gives the rotational constant 10.58 inverse centimetres; the teal verdict box gives the first line 21.16 and second line 42.32 inverse centimetres with spacing 21.16, the first line at about 0.473 millimetres, and a register check that the quoted constant reads about 10.59, whisker-close.', [
      t10m(340, 24, 'the hydrogen chloride rotational walk — μ to I to B to the comb', 15, f10M.ink, 'middle', '700'),
      b10m(40, 50, 600, 66, f10M.white, f10M.sep),
      t10m(340, 76, 'step one — reduced mass: μ = m₁m₂/(m₁+m₂) = 0.9801 amu', 13.5, f10M.ink, 'middle', '700'),
      t10m(340, 100, 'the walk converts: 0.9801 amu = 1.628 × 10⁻²⁷ kg, with bond r = 1.275 Å', 12, f10M.tealInk, 'middle'),
      a10m(340, 120, 340, 136, f10M.ink, 2),
      b10m(40, 140, 600, 66, f10M.white, f10M.sep),
      t10m(340, 166, 'step two — moment of inertia: I = μr² = 2.646 × 10⁻⁴⁷ kg m²', 13.5, f10M.ink, 'middle', '700'),
      t10m(340, 190, 'mass times lever-arm squared — the spin’s laziness, weighed by light alone', 12, f10M.tealInk, 'middle'),
      a10m(340, 210, 340, 226, f10M.ink, 2),
      b10m(40, 230, 600, 66, f10M.white, f10M.sep),
      t10m(340, 256, 'step three — rotational constant: B = h/(8π²cI) = 10.58 cm⁻¹', 13.5, f10M.ink, 'middle', '700'),
      t10m(340, 280, 'one number from one bond length — it fixes the whole ladder', 12, f10M.tealInk, 'middle'),
      a10m(340, 300, 340, 316, f10M.ink, 2),
      b10m(40, 320, 600, 78, f10M.panel, f10M.teal),
      t10m(340, 346, 'the comb: first line 2B = 21.16 cm⁻¹, second 4B = 42.32 cm⁻¹, every gap 21.16 cm⁻¹', 13, f10M.ink, 'middle', '700'),
      t10m(340, 368, 'first line at λ ≈ 0.473 mm — squarely on the microwave rung', 12, f10M.tealInk, 'middle'),
      t10m(340, 390, 'register check: quoted B ≈ 10.59 cm⁻¹ — whisker-close', 12, f10M.tealInk, 'middle', '700'),
    ]) },
    { kind: 'heading', text: 'The Isotope Probe: Swapping Hydrogen for Deuterium' },
    { kind: 'para', text: 'Now play the sharpest trick in the taster’s deck: swap the light bead. Deuterium is hydrogen’s heavy twin — same chemistry, nearly, but double the mass in the nucleus. Replace the hydrogen in hydrogen chloride with deuterium and the bond length barely moves, but the seesaw moves a lot. The reduced mass of DCl works out 1.945 times heavier than HCl’s: the light bead, which did almost all the travelling before, now travels with twice the luggage. The fourth figure below draws the seesaw with its riders and the two bars that come out of it. Nothing about the electronic bond changed; only the riders changed. The spectrum, though, will know instantly.' },
    { kind: 'figure', caption: 'the reduced-mass seesaw and the isotope bars: the light partner rides far from the pivot, and swapping hydrogen for deuterium drops the rotational constant from 10.58 to 5.44 cm⁻¹ — the quoted register reads 5.46.', svg: fphys10M(680, 420, 'Two panels: on the left a balance beam on an amber fulcrum with a small hydrogen ball far from the pivot and a large chlorine ball hugging it, a red dot marking the center of mass, and the reduced mass formula below; on the right two horizontal bars labelled HCl at 10.58 inverse centimetres in teal and DCl at 5.44 inverse centimetres in amber, with notes that the reduced mass grows 1.945 times, the quoted register reads 5.46, and the bond length barely changes; an amber verdict strip says swapping hydrogen for deuterium slides every line down, with the infrared band later falling from 2990 to 2144 inverse centimetres.', [
      t10m(340, 24, 'the reduced-mass seesaw — and what deuterium does to the constant', 15, f10M.ink, 'middle', '700'),
      b10m(30, 42, 320, 260, f10M.white, f10M.sep),
      t10m(190, 64, 'the reduced-mass seesaw', 13, f10M.tealInk, 'middle', '700'),
      t10m(170, 156, 'center of mass', 11.5, f10M.red, 'middle'),
      l10m(70, 180, 310, 180, f10M.ink, 4),
      `<path d="M 205 184 L 190 236 L 220 236 Z" fill="${f10M.panel2}" stroke="${f10M.amber}" stroke-width="2"/>`,
      c10m(100, 180, 12, f10M.mid),
      t10mp(100, 184, 'H', 11.5, f10M.white, 'middle', '700'),
      c10m(245, 180, 22, f10M.amber),
      t10mp(245, 184, 'Cl', 12, f10M.white, 'middle', '700'),
      d10m(205, 180, f10M.red, 6),
      t10m(190, 262, 'the light partner rides far; the heavy one hugs the pivot', 11.5, f10M.ink, 'middle'),
      t10m(190, 284, 'μ = m₁m₂/(m₁+m₂) prices the pair', 12, f10M.tealInk, 'middle', '700'),
      b10m(370, 42, 280, 260, f10M.white, f10M.sep),
      t10m(510, 64, 'the isotope probe', 13, f10M.tealInk, 'middle', '700'),
      t10m(400, 117, 'HCl', 12.5, f10M.ink, 'end', '700'),
      b10m(408, 100, 190, 24, f10M.teal, f10M.teal, 4),
      t10mp(418, 117, '10.58 cm⁻¹', 12, f10M.white, 'start', '700'),
      t10m(400, 169, 'DCl', 12.5, f10M.ink, 'end', '700'),
      b10m(408, 152, 98, 24, f10M.amber, f10M.amber, 4),
      t10m(516, 169, '5.44 cm⁻¹', 12, f10M.ink, 'start', '700'),
      t10m(510, 210, 'μ grows 1.945 × — I grows, B halves', 11.5, f10M.ink, 'middle'),
      t10m(510, 232, 'quoted register for DCl: 5.46 cm⁻¹', 11.5, f10M.tealInk, 'middle'),
      t10m(510, 254, 'same bond, heavier dumbbell', 11.5, f10M.mid, 'middle'),
      b10m(30, 318, 620, 44, f10M.panel, f10M.amber),
      t10m(340, 338, 'swap hydrogen for deuterium and every line slides down — B 10.58 → 5.44 cm⁻¹, gaps 21.16 → 10.88 cm⁻¹', 12.5, f10M.ink, 'middle', '700'),
      t10m(340, 354, 'the same swap later drags the infrared band 2990 → 2144 cm⁻¹ — one isotope, both tasters', 11.5, f10M.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Follow the arithmetic down the chain. Heavier reduced mass means bigger moment of inertia, I = μr² with an unchanged r — and a bigger laziness means a SMALLER rotational constant, because B = h/(8π²cI) divides by I. Divide HCl’s 10.58 by the mass ratio of 1.945 and DCl’s constant lands at 5.44 cm⁻¹, against a quoted register value of 5.46 — whisker-close again. Every line in the comb slides down with it: the first drink falls from 21.16 to about 10.88 cm⁻¹, and the gaps halve. The heavier dumbbell is the lazier dumbbell, and lazy things turn slowly with small steps between their rungs. One swap of one bead, and the whole ladder relocates.' },
    { kind: 'para', text: 'Here is why this trick matters more than it looks. Chemists can hardly see isotopes — deuterium and hydrogen behave almost identically in a test tube, and no balance weighs one atom inside a bond. But the rotational taster weighs them instantly, because the reduced mass is exactly the thing the comb measures. Spot a comb with gaps near 10.9 cm⁻¹ where hydrogen chloride showed 21.16, and you have found deuterium without touching the sample. Spectroscopy built this way discovered deuterium in the first place: a faint extra line in a molecular spectrum that no known molecule could explain. The isotope probe is the taster acting as a scale for particles too small for any pan.' },
    { kind: 'heading', text: 'The Vibrational Taster: Balls on a Spring' },
    { kind: 'para', text: 'Turn to the second taster, the one the spring photograph owns. A chemical bond is not a rigid rod — it is a spring with a stiffness all its own. The two atoms pull toward each other when stretched, push apart when squeezed, and so the pair wobbles endlessly about its balance length. Physicists call the stiffness the force constant, written k, in units of newtons per metre: a big k is a stiff, hard spring, a small k a floppy one. And just like the spinning ladder, the wobble is quantised. The molecule may sit only on certain vibrational rungs, one photon moves it one rung (the rule Δv = ±1), and the rungs are even — every gap is the same height, hν, where ν is the spring’s natural wobble frequency.' },
    { kind: 'para', text: 'The spring’s own frequency comes from Hooke’s law, and the spectroscopy form of it reads ν̄ = (1/2πc)√(k/μ). Read it slowly, because every piece is a character you have met. The wavenumber ν̄ — the band position the spectrometer prints, in cm⁻¹ — grows with the square root of the stiffness k: stiffer bond, faster wobble, higher band. It SHRINKS with the square root of the reduced mass μ: heavier beads, slower wobble, lower band. The same reduced-mass seesaw that priced the spinner prices the spring — light beads fling fast, heavy beads lumber. One formula ties the two tasters together, and it hands you a two-dial recipe: measure the band, then solve for either the stiffness or the mass if you know the other.' },
    { kind: 'para', text: 'One more subtlety, and it is the gentlest shock in quantum mechanics: the lowest rung is not the floor. A classical spring can be told to hold perfectly still, but a quantum spring cannot. Even at rung zero — frozen, absolute zero, no energy added anywhere — the molecule still wobbles with a leftover energy E₀ = ½hν, half a quantum of its own fundamental. This is the zero-point energy, and it means no molecule ever sits perfectly still, not even at the coldest temperature the universe allows. The wobble is not heating; it is built into the quantum floor. Every spectrum you will ever take is taken on molecules that are already moving.' },
    { kind: 'para', text: 'The selection rule Δv = ±1 gives the infrared spectrum its simplest shape: since rungs are evenly spaced and one photon hops one rung, every allowed upward drink has the SAME energy — the gap hν. So a pure quantum spring would show one line. Real bonds stretch a little from perfect springs at large stretch, which smears the line into a broad band centred at the spring’s frequency — the fundamental band, the one deep tone of the bond. That single band position is the taster’s whole output, and it is enough: it measures the spring. Where the microwave taster weighed the dumbbell, the infrared taster prices its spring. The next walk runs the machine on hydrogen chloride and pulls out a number you can hold.' },
    { kind: 'heading', text: 'The Hydrogen Chloride Vibrational Walk and the Deuterium Shift' },
    { kind: 'para', text: 'Shine infrared light through hydrogen chloride gas and one strong band appears, centred at ν̄ = 2990 cm⁻¹. That is the H–Cl spring announcing itself: the fundamental drink, rung zero to rung one. The walk from band to stiffness has three steps, and the first is a conversion you have practised. Wavenumber to frequency: multiply by the speed of light, ν = cν̄, with c = 2.998 × 10¹⁰ cm s⁻¹ working in centimetres. So ν = 2.998 × 10¹⁰ × 2990, and the spring wobbles at ν = 8.96 × 10¹³ Hz — eighty-nine trillion wobbles every second. Check it against the ladder lesson: the infrared rung carries photons around 10¹³ Hz, and our band sits right on the register. The taster and the ladder agree.' },
    { kind: 'para', text: 'Step two is Hooke’s law run backwards. The recipe ν̄ = (1/2πc)√(k/μ) rearranges to k = μ(2πcν̄)² — reduced mass times the square of the wobble’s angular frequency. Feed in μ = 1.628 × 10⁻²⁷ kg from the rotational walk (the same seesaw serves both tasters) and the wobble frequency, and the force constant lands at k = 516 N m⁻¹ — the quoted register value, and the walk hits it exactly. Five hundred and sixteen newtons per metre: pull a hydrogen chloride bond one metre from its balance and it fights back with a force that would lift a small truck. Chemical bonds are stiff springs. Not iron-bar stiff, but far from floppy — and now the stiffness is a measured number, not an adjective.' },
    { kind: 'para', text: 'Step three is the isotope shift, and the seesaw predicts it before any spectrometer runs. Swap hydrogen for deuterium and the reduced mass grows 1.945 times; the wavenumber shrinks as one over the square root of μ. Take the square root of 1.945 — about 1.395 — and divide: 2990 divided by 1.395 gives 2144 cm⁻¹. That is exactly where the D–Cl band is found. The spring is essentially the same spring (same bond, same stiffness), but the heavier beads lumber through the same wobble more slowly, so the tone drops — a bass note where the light version rang a soprano note. Notice the contrast with the rotational probe: there the constant halved outright; here it drops by the milder factor of the square root.' },
    { kind: 'para', text: 'Put the two tasters together and the isotope trick doubles in power. The microwave comb moved by the full mass factor; the infrared band moved by its square root; and BOTH moves are pure bookkeeping on the seesaw formula, with no new physics needed. A chemist handed an unknown hydrogen halide can weigh the beads from the comb and price the spring from the band, and the two answers must agree on μ — one number, two doors, one consistency check. That is the quiet theme of this whole lesson: the molecule is a self-reporting instrument, and every door it opens reports the same underlying weights. Now widen the lens from one bond to a whole laboratory of bonds, because the band position does something even more useful than weighing: it names the bond’s family.' },
    { kind: 'heading', text: 'The Homonuclear Law and the Band Register' },
    { kind: 'para', text: 'Go back to the door-lock rule, because it now explains a silence you have walked past all your life. Nitrogen and oxygen make up almost all of the air, and both are homonuclear — two identical atoms sharing electrons perfectly. Perfect sharing means no dipole: the pair is electrically symmetric end to end. Stretch the bond and each atom moves symmetrically, the sharing stays perfect, and no dipole ever appears; the lock has no keyhole and no photon can turn the key. So N₂ and O₂ are infrared-silent — they show no fundamental band at all, not a weak one, not a shifted one, nothing. The air is transparent to infrared because of symmetry, not because the bonds are weak. Their springs are stiff; their doors simply do not exist.' },
    { kind: 'para', text: 'Carbon dioxide shows the same law with a twist worth savouring. Its two oxygen arms grip the central carbon identically, and in the SYMMETRIC stretch — both arms lengthening and shortening together — the dipoles of the two arms cancel and the band stays silent. But in the ASYMMETRIC stretch, one arm lengthens while the other shortens, the molecule’s charges slosh from one end to the other, and the lock swings open. That asymmetric stretch drinks hard at 2350 cm⁻¹, one of the strongest bands in infrared work. Same molecule, same springs: one motion silent, one motion loud, and the difference is nothing but symmetry. When you meet infrared spectroscopy in the laboratory chapters, this idea — count whether the motion moves the dipole — will settle half the questions before any table is opened.' },
    { kind: 'para', text: 'For bonds that DO carry a dipole, the band positions sort into a remarkably tidy register, and chemists use it as a price list. Bonds to hydrogen — the lightest bead, wobbling fastest — ring highest: the O–H stretch sits at 3200–3600 cm⁻¹ and the C–H stretch at 2850–3000 cm⁻¹. Double bonds, stiff springs, ring lower: the C=O stretch owns 1650–1750 cm⁻¹, and it is usually the sharpest spike in the whole spectrum. The table below collects the register, our walked molecules included. Read a band’s position, and you can often name the family without seeing the molecule at all — which is exactly how an infrared spectrometer earns its bench space, and exactly what the exercises ask you to do.' },
    { kind: 'heading', text: 'What the Tasters Buy' },
    { kind: 'para', text: 'Collect the harvest. From a microwave comb you get the rotational constant B, and from B the moment of inertia, and from I the bond length — geometry weighed by light. From the comb’s slide under isotope substitution you get the reduced mass again from a different door, which is how deuterium was found. From an infrared band you get the force constant k — the stiffness of a bond priced in newtons per metre — and from its isotope shift a second reading of the same seesaw. From WHICH bands appear at all you get the symmetry verdict: homonuclear pairs silent, asymmetric motions loud. Two tasters, one door-lock rule, and out come bond lengths, isotope masses, spring stiffnesses and symmetry verdicts.' },
    { kind: 'para', text: 'And the tasters scale up beyond single small molecules, because every bond in every molecule rings in its register window. A chemist who knows that O–H owns 3200–3600, C–H owns 2850–3000 and C=O owns 1650–1750 can read an unknown’s spectrum like a guest list — who came to the party, and who stayed home. That laboratory skill is built on exactly the two machines you walked today: the spinning dumbbell and the wobbling spring, both priced by the same reduced-mass seesaw, both gated by the same door-lock rule. The next lesson climbs one more rung of the ladder, to photons energetic enough to jump ELECTRONS rather than motions — and the door-lock idea rides along.' },
    { kind: 'callout', tone: 'definition', title: 'The rigid rotor, defined', text: 'The RIGID ROTOR is the model of a molecule as two masses joined by a bond of fixed length r. Its reduced mass is μ = m₁m₂/(m₁+m₂), the seesaw price of the pair. Its moment of inertia is I = μr², the rotational laziness. Its allowed spins carry energies E_J = BJ(J+1), where the ROTATIONAL CONSTANT B = h/(8π²cI) sets the whole ladder from one number. The selection rule ΔJ = ±1 admits one-rung hops, so microwave lines appear at ν̃ = 2B(J+1): equally spaced, and the spacing IS 2B. For hydrogen chloride the walk gives μ = 0.9801 amu = 1.628 × 10⁻²⁷ kg, I = 2.646 × 10⁻⁴⁷ kg m², B = 10.58 cm⁻¹, first line 21.16 cm⁻¹. In five-year-old words: a molecule spins like a twirled baton, but only at certain speeds, one step at a time. The steps leave an even ladder of dark lines, and the space between the lines tells you how heavy the baton is and how long its rod.' },
    { kind: 'callout', tone: 'definition', title: 'The selection rules, defined', text: 'The SELECTION RULES are the door-lock law of spectroscopy: a molecule may drink a photon only if the drink changes its dipole situation, and the rules name how far each motion may jump per photon. For rotation the rule is ΔJ = ±1 — one rung of spin per photon. For vibration the rule is Δv = ±1 — one rung of wobble per photon. A motion that never changes the dipole is forbidden to drink: homonuclear pairs like N₂ and O₂ have no dipole to change and stay infrared-silent, while carbon dioxide’s asymmetric stretch at 2350 cm⁻¹ swings a dipole and drinks hard. In five-year-old words: the molecule’s door has a picky lock. The photon must actually change how the molecule’s charge is arranged — and it may only push the motion up or down one step, never two. No change, no entry; one step, welcome in.' },
    { kind: 'callout', tone: 'definition', title: 'The quantum spring, defined', text: 'The QUANTUM SPRING (harmonic oscillator) models a bond as two masses on a spring of stiffness k, the FORCE CONSTANT in N m⁻¹. The band position follows Hooke’s law: ν̄ = (1/2πc)√(k/μ) — stiff springs ring high, heavy reduced masses ring low, and μ is the same seesaw mass the rotor used. The rule Δv = ±1 with evenly spaced rungs gives one fundamental band per mode. The lowest rung still carries the ZERO-POINT ENERGY E₀ = ½hν, so the wobble never stops, even at absolute zero. The hydrogen chloride walk: ν̄ = 2990 cm⁻¹ → ν = 8.96 × 10¹³ Hz → k = 516 N m⁻¹; the deuterium shift runs 2990/1.395 = 2144 cm⁻¹ by the 1/√μ law. In five-year-old words: a bond is a spring that is never allowed to hold still. Photons can bounce it one step harder, and the tone of the bounce tells you how stiff the spring is and how heavy the balls are.' },
    { kind: 'callout', tone: 'warn', title: 'The silent-gas trap', text: 'N₂ and O₂ fill 99% of every breath of air, and neither shows a single IR band — no dipole change, no absorption, the door never opens. Do not hunt for their fundamentals in an IR spectrum; reach for Raman instead, whose rule needs polarizability, not a dipole. CO₂ shows ONE strong band at 2350 cm⁻¹, not the family its three atoms might suggest — the symmetric stretch keeps the dipole at zero and stays silent.' },
    { kind: 'terms', items: [
      { term: 'reduced mass (μ)', def: 'the seesaw price of a dumbbell, μ = m₁m₂/(m₁+m₂) — the effective mass that spins and wobbles; hydrogen chloride’s reads 0.9801 amu and DCl’s 1.945 × that.' },
      { term: 'moment of inertia (I)', def: 'the rotational laziness, I = μr²; hydrogen chloride’s is 2.646 × 10⁻⁴⁷ kg m² — weighed by the spacing of a microwave comb, no ruler needed.' },
      { term: 'rotational constant (B)', def: 'the ladder-price B = h/(8π²cI); hydrogen chloride’s is 10.58 cm⁻¹ against a quoted 10.59, and the comb spacing is 2B = 21.16 cm⁻¹.' },
      { term: 'selection rule', def: 'the door-lock law: only photon drinks that change the dipole are allowed, one rung per photon — ΔJ = ±1 for spins, Δv = ±1 for stretches.' },
      { term: 'line comb', def: 'the even stack of microwave lines at ν̃ = 2B(J+1) — 21.16, 42.32, … cm⁻¹ for HCl — whose equal gap IS 2B, the whole rotor ladder folded into one spacing.' },
      { term: 'force constant (k)', def: 'the stiffness of the bond-spring in N m⁻¹, priced by ν̄ = (1/2πc)√(k/μ); the walk lands hydrogen chloride at k = 516 N m⁻¹.' },
      { term: 'zero-point energy (E₀)', def: 'the leftover wobble E₀ = ½hν on the lowest rung — molecules never sit perfectly still, not even at absolute zero.' },
      { term: 'homonuclear silence', def: 'the symmetry verdict for N₂ and O₂: identical atoms share electrons perfectly, no dipole ever appears, and the infrared door never opens; CO₂’s symmetric stretch is silent for the same reason while its asymmetric stretch drinks at 2350 cm⁻¹.' },
    ] },
    { kind: 'table', caption: 'the band register — which bond families drink where (cm⁻¹; LibreTexts spectroscopy modules and Pavia, with our walked molecules included)', head: ['bond or motion', 'band (cm⁻¹)', 'door verdict', 'what the row whispers'], rows: [
      ['O–H stretch', '3200–3600', 'drinks', 'broad and strong — the alcohol and water giveaway'],
      ['C–H stretch', '2850–3000', 'drinks', 'carried by nearly every organic molecule in the building'],
      ['C=O stretch', '1650–1750', 'drinks', 'the sharp carbonyl spike — ketones, aldehydes, acids'],
      ['H–Cl stretch', '2990', 'drinks', 'our walked band — k = 516 N m⁻¹ behind the tone'],
      ['D–Cl stretch', '2144', 'drinks', 'the deuterium shift: same spring, heavier beads, 2990/1.395'],
      ['CO₂ asymmetric stretch', '2350', 'drinks', 'one arm lengthens as the other shortens — the dipole sloshes'],
      ['N₂ / O₂', 'no band', 'silent', 'homonuclear pairs — no dipole change, no keyhole, no drink'],
      ['CO₂ symmetric stretch', 'no band', 'silent', 'both arms move together — the two dipoles cancel exactly'],
    ] },
    { kind: 'para', text: 'The register table is the bridge from physics to practice, so read it once more the way a bench chemist does. The first three rows are the permanent residents — O–H, C–H and C=O own fixed windows no matter which molecule carries them, because a bond’s tone is set by its two beads and its stiffness, not by the rest of the skeleton. The next two rows are our walked molecules: hydrogen chloride at 2990 and its deuterium twin at 2144, the 1/√μ law printed as data. The last two rows are the silences, and the silences are information too — a missing band proves a symmetry, which is a fact no balance or thermometer can hand you. Every row, loud or silent, came from the same two machines: the seesaw and the lock.' },
    { kind: 'exercises', title: 'Work the tasters', sets: [
      { level: 'L2', questions: [
        { q: 'Carbon monoxide, the breath-sensor gas, steps onto the rotor. Its register entry reads μ = 6.861 amu and its bond length is r = 1.128 Å. Walk the full rotational recipe — reduced mass to kilograms, moment of inertia, rotational constant, first line — and say where the comb opens.',
          solution: 'Sol. Convert the seesaw price first: one amu is 1.6605 × 10⁻²⁷ kg, so μ = 6.861 amu ≈ 1.139 × 10⁻²⁶ kg. Now, square the lever arm: r = 1.128 Å = 1.128 × 10⁻¹⁰ m, so r² ≈ 1.272 × 10⁻²⁰ m². So, multiply seesaw by lever arm squared: I = μr² ≈ 1.139 × 10⁻²⁶ × 1.272 × 10⁻²⁰ ≈ 1.449 × 10⁻⁴⁶ kg m² — the same rigid-rotor recipe that weighed hydrogen chloride. So, feed the constant: B = h/(8π²cI) lands at 1.924 cm⁻¹, about a fifth of hydrogen chloride’s 10.58, because carbon monoxide is the heavier dumbbell and lazy things climb short ladders. Hence, the comb opens with a first line at 2B = 3.85 cm⁻¹ and every later gap 3.85 cm⁻¹ — the pinned walk from μ = 6.861 amu to the first microwave drink.',
          answer: 'I = 1.449 × 10⁻⁴⁶ kg m², B = 1.924 cm⁻¹, first line 2B = 3.85 cm⁻¹',
          figures: [{ caption: 'the carbon monoxide walk ledger: μ 6.861 amu with r 1.128 Å feeds I = 1.449 × 10⁻⁴⁶ kg m², then B = 1.924 cm⁻¹, and the teal verdict opens the comb at 2B = 3.85 cm⁻¹.', svg: fphys10M(640, 270, 'A four-box ledger for the carbon monoxide rotational walk: the first box gives the reduced mass 6.861 amu, about 1.139 times ten to the minus twenty-sixth kilograms, with bond length 1.128 angstroms; the second box gives the moment of inertia 1.449 times ten to the minus forty-sixth kilograms metre squared; the third box gives the rotational constant 1.924 inverse centimetres, about a fifth of hydrogen chloride; the teal verdict box gives the first line 2B equal to 3.85 inverse centimetres with every gap 3.85.', [
            t10m(320, 22, 'the carbon monoxide walk — μ to I to B to the first line', 14, f10M.ink, 'middle', '700'),
            b10m(40, 40, 560, 44, f10M.white, f10M.sep, 6),
            t10m(320, 60, 'reduced mass: μ = 6.861 amu ≈ 1.139 × 10⁻²⁶ kg', 12.5, f10M.ink, 'middle', '700'),
            t10m(320, 76, 'bond length r = 1.128 Å', 11, f10M.tealInk, 'middle'),
            b10m(40, 92, 560, 44, f10M.white, f10M.sep, 6),
            t10m(320, 112, 'moment of inertia: I = μr² = 1.449 × 10⁻⁴⁶ kg m²', 12.5, f10M.ink, 'middle', '700'),
            t10m(320, 128, 'the same rigid-rotor recipe that weighed HCl', 11, f10M.tealInk, 'middle'),
            b10m(40, 144, 560, 44, f10M.white, f10M.sep, 6),
            t10m(320, 164, 'rotational constant: B = h/(8π²cI) = 1.924 cm⁻¹', 12.5, f10M.ink, 'middle', '700'),
            t10m(320, 180, 'about a fifth of HCl’s 10.58 — the heavier dumbbell', 11, f10M.tealInk, 'middle'),
            b10m(40, 196, 560, 48, f10M.panel, f10M.teal, 6),
            t10m(320, 218, 'first line: 2B = 3.85 cm⁻¹ — and every gap 3.85 cm⁻¹', 12.5, f10M.ink, 'middle', '700'),
            t10m(320, 236, 'deep microwave — heaviness stretches the comb’s scale', 11, f10M.tealInk, 'middle'),
          ]) }] },
        { q: 'Swap the hydrogen in hydrogen chloride for deuterium: the reduced mass grows 1.945 times, the bond length barely moves. Predict DCl’s rotational constant and the spacing of its comb, then check yourself against the quoted register.',
          solution: 'Sol. Name the chain first: heavier μ makes a bigger I = μr², and B = h/(8π²cI) divides by I, so the constant falls by the full mass factor. Now, divide: B(DCl) = 10.58/1.945 = 5.44 cm⁻¹. So, slide the comb: the first line is 2B = 10.88 cm⁻¹ and every gap matches it — half of HCl’s 21.16 spacing, because the lazy dumbbell climbs a shorter, denser ladder. So, check the register: the quoted value for DCl reads 5.46 cm⁻¹, and our walk from the mass ratio alone landed at 5.44 — whisker-close, the same trick that matched HCl’s 10.58 against 10.59. Hence, DCl’s rotational constant is 5.44 cm⁻¹ with comb gaps of 10.88 cm⁻¹, and one isotope swap moved every line in the spectrum without touching the chemistry.',
          answer: 'B(DCl) = 10.58/1.945 = 5.44 cm⁻¹ (quoted 5.46); comb gaps 2B = 10.88 cm⁻¹' },
        { q: 'A microwave comb for hydrogen chloride shows a line at 63.48 cm⁻¹. Using only the walked comb — first line 21.16 cm⁻¹, equal gaps — work out which jump made it, and confirm the line formula ν̃ = 2B(J+1) agrees.',
          solution: 'Sol. The comb is even: the first line sits at 21.16 cm⁻¹ and every neighbour is 21.16 away, because the lines sit at 2B(J+1) with B = 10.58 cm⁻¹. Now, count the gaps: 63.48/21.16 = 3, so the line is the third stick of the comb. So, read the jump: stick three is 2B(J+1) with J+1 = 3, that is J = 2 climbing to J = 3 — the two-to-three hop, allowed because ΔJ = +1 obeys the door rule. So, confirm by the ladder: the energy gap is E(3) − E(2) = 12B − 6B = 6B = 6 × 10.58 = 63.48 cm⁻¹, exactly the observed position. Hence, the 63.48 cm⁻¹ line is the J = 2 → 3 drink at 6B — found by counting equal gaps, then confirmed by the ladder arithmetic, which is the whole rigid-rotor machine in one paragraph.',
          answer: 'the J = 2 → 3 jump at 6B = 63.48 cm⁻¹ — the third stick of the even comb' },
      ] },
      { level: 'L4', questions: [
        { q: 'The H–Cl spring is priced by its own band. Starting from the measured fundamental at ν̄ = 2990 cm⁻¹, run the vibrational walk: convert to frequency, then rearrange Hooke’s law ν̄ = (1/2πc)√(k/μ) with μ = 1.628 × 10⁻²⁷ kg to land the force constant.',
          solution: 'Sol. Convert the band to a wobble: ν = cν̄ with c = 2.998 × 10¹⁰ cm s⁻¹, so ν = 2.998 × 10¹⁰ × 2990 = 8.96 × 10¹³ Hz — right on the infrared rung’s 10¹³ Hz register. Now, rearrange the spring law: ν̄ = (1/2πc)√(k/μ) turns into k = μ(2πcν̄)², reduced mass times the squared angular wobble. So, feed the numbers: 2πcν̄ ≈ 5.63 × 10¹⁴ s⁻¹, its square ≈ 3.17 × 10²⁹ s⁻², and times μ = 1.628 × 10⁻²⁷ kg gives k ≈ 516 N m⁻¹ — a bond that fights back with real force when stretched. Hence, the force constant of the H–Cl spring is k = 516 N m⁻¹, the quoted register value, priced from nothing but a band position and the seesaw mass the rotational walk already handed over.',
          answer: 'ν = 8.96 × 10¹³ Hz and k = μ(2πcν̄)² = 516 N m⁻¹ — the quoted register value',
          figures: [{ caption: 'the force-constant walk ledger: the band center 2990 cm⁻¹ converts through ν = cν̄ = 8.96 × 10¹³ Hz into the teal verdict k = μ(2πcν̄)² = 516 N m⁻¹.', svg: fphys10M(640, 220, 'A three-box ledger for the force-constant walk: the first box gives the band center 2990 inverse centimetres, the hydrogen chloride stretch on the infrared rung; the second box gives the frequency 8.96 times ten to the thirteenth hertz by multiplying by the speed of light; the teal verdict box gives the force constant k = 516 newtons per metre, Hooke’s law run backwards.', [
            t10m(320, 22, 'the force-constant walk — band to frequency to spring stiffness', 14, f10M.ink, 'middle', '700'),
            b10m(40, 40, 560, 44, f10M.white, f10M.sep, 6),
            t10m(320, 60, 'band center: ν̄ = 2990 cm⁻¹ (the H–Cl stretch)', 12.5, f10M.ink, 'middle', '700'),
            t10m(320, 76, 'the infrared rung — 10¹³ Hz country', 11, f10M.tealInk, 'middle'),
            b10m(40, 92, 560, 44, f10M.white, f10M.sep, 6),
            t10m(320, 112, 'frequency: ν = cν̄ = 8.96 × 10¹³ Hz', 12.5, f10M.ink, 'middle', '700'),
            t10m(320, 128, 'c = 2.998 × 10¹⁰ cm s⁻¹ does the converting', 11, f10M.tealInk, 'middle'),
            b10m(40, 144, 560, 52, f10M.panel, f10M.teal, 6),
            t10m(320, 166, 'force constant: k = μ(2πcν̄)² = 516 N m⁻¹', 12.5, f10M.ink, 'middle', '700'),
            t10m(320, 186, 'Hooke’s law run backwards — the spectrum prices the spring', 11, f10M.tealInk, 'middle'),
          ]) }] },
        { q: 'Predict before you look: deuterium chloride’s fundamental band. Use the 1/√μ law — the reduced mass grows 1.945 times while the spring stiffness barely changes — and give the D–Cl band position, checking the walk’s own numbers as you go.',
          solution: 'Sol. State the law first: ν̄ = (1/2πc)√(k/μ), and with k unchanged the band scales as one over the square root of the reduced mass. Now, take the square root: √1.945 = 1.395, so the deuterium band should sit at 2990 divided by 1.395. So, divide: 2990/1.395 = 2144 cm⁻¹ — a bass note below the hydrogen soprano, dropped by the square root rather than the full factor because frequency grows with the SQUARE ROOT of mass, not the mass itself. So, notice the contrast: the rotational constant fell by the full 1.945, but the band fell only by 1.395 — two tasters, two powers of the same isotope swap. Hence, the D–Cl fundamental drinks at 2144 cm⁻¹, exactly where the shift register puts it, and the prediction needed nothing but the seesaw and a square root.',
          answer: 'D–Cl band at 2990/1.395 = 2144 cm⁻¹ — the 1/√μ law, milder than the rotor’s full-factor drop' },
        { q: 'An unknown liquid is scanned in an infrared spectrometer. It shows a broad band near 3300 cm⁻¹, a sharp strong spike near 1700 cm⁻¹, and a small cluster near 2950 cm⁻¹. Read the band register and name every family the liquid carries — and say why the air in the sample cell never appears at all.',
          solution: 'Sol. Take the bands one at a time against the register. Now, the broad band near 3300 cm⁻¹ falls inside the O–H window 3200–3600 cm⁻¹ — broadness is the alcohol or water giveaway, so the liquid carries O–H. So, the sharp spike near 1700 cm⁻¹ falls inside the C=O window 1650–1750 cm⁻¹, and a sharp strong carbonyl spike names ketone, aldehyde or acid character. So, the cluster near 2950 cm⁻¹ falls inside the C–H window 2850–3000 cm⁻¹ — carbon-hydrogen riders, present in nearly every organic molecule. So, the air stays invisible for a symmetry reason, not a weakness: N₂ and O₂ are homonuclear pairs with no dipole to change, so their door never opens at any wavenumber. Hence, the liquid carries O–H, C=O and C–H families — an acid-flavoured guest list read straight off the register — while the nitrogen and oxygen of the air remain bandless witnesses.',
          answer: 'broad 3300 = O–H (3200–3600); sharp 1700 = C=O (1650–1750); cluster 2950 = C–H (2850–3000); N₂/O₂ silent — homonuclear, no dipole change' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'A microwave photon meets a molecule of hydrogen chloride. The door-lock rule says the drink succeeds only if —',
        options: ['the spin moves exactly one rung — ΔJ = ±1 — and the tumbling charges make the dipole change as it turns', 'the spin skips every other rung — ΔJ = ±2 — which would put the comb at 4B(J+1)', 'the vibration changes instead — Δv = ±1 — because microwave light is infrared in disguise', 'the molecule has no dipole to change, since spinning never moves charge', 'any jump is allowed — the rotational ladder carries no door rule at all'],
        answer: 0,
        explain: 'The pinned rotational rule is ΔJ = ±1 with a dipole change, so option A is the law. Option B doubles the step, which would space the comb at 4B(J+1) — but the observed comb is even at 2B(J+1), so ±2 is not what spectra show. Option C crosses the tasters: Δv = ±1 governs the infrared spring, and microwave photons are too small for vibrational rungs. Option D describes the homonuclear silence of N₂ and O₂ — but HCl is polar, its charges genuinely slosh as it tumbles, so its door stands open. Option E deletes the door rule, yet the ladder only ever shows one-rung lines, which is the rule made visible.' },
      { q: 'The equal spacing of a molecule’s microwave comb measures —',
        options: ['B itself — one spacing per constant', '3B — the J(J+1) growth times three', '2B — the spacing IS twice the rotational constant, 21.16 cm⁻¹ for HCl', '4B — the second line’s position, repeated forever', 'BJ(J+1) — the full ladder formula serving as a spacing'],
        answer: 2,
        explain: 'Lines sit at 2B(J+1), so neighbours differ by exactly 2B — option C, and for HCl that is 21.16 cm⁻¹ — double of 10.58, one full gap. Option A undercounts by two and would claim B = 21.16, mistaking the first line for the constant. Option B invents a factor from the J(J+1) curvature, which bends the ladder but never the comb. Option D mistakes the second line’s position for the universal gap — 42.32 is one line, not the spacing law. Option E confuses a level energy with a difference: BJ(J+1) prices rungs, and it is the DIFFERENCES that stack the comb.' },
      { q: 'Our walked rotational constant for hydrogen chloride reads —',
        options: ['21.16 cm⁻¹ — but that is the first line, 2B, not the constant', '5.44 cm⁻¹ — but that is deuterium’s DCl constant', '2990 cm⁻¹ — but that is the infrared stretch, the other taster', '2.646 × 10⁻⁴⁷ kg m² — but that is the moment of inertia I, with units to match', '10.58 cm⁻¹ — with the quoted register at 10.59, whisker-close'],
        answer: 4,
        explain: 'The walk lands B = h/(8π²cI) = 10.58 cm⁻¹ against the quoted 10.59, so option E is correct. Option A quotes the first comb line 2B = 21.16 cm⁻¹ — an output, not the constant. Option B is the isotope probe’s answer for DCl, one bead heavier. Option C belongs to the vibrational taster entirely. Option D is the moment of inertia in kg m² — the laziness that ENTERS the formula, not the constant that comes out; its units give it away.' },
      { q: 'Nitrogen and oxygen make up almost all of the air, yet the infrared band register lists nothing for them. The reason —',
        options: ['their bonds are too stiff, so their bands fall outside the 3200–3600 cm⁻¹ window', 'their bands hide underneath the C–H stretch at 2850–3000 cm⁻¹', 'homonuclear pairs carry no dipole, and symmetric stretching never creates one — no keyhole, no drink', 'their vibrations are too fast for any laboratory spectrometer to catch', 'they only drink microwave light and refuse infrared on principle'],
        answer: 2,
        explain: 'Identical atoms share electrons perfectly, so stretching them symmetrically never moves the dipole, and the door-lock law shuts the door entirely — option C, the homonuclear silence. Option A confuses stiffness with permission: stiff bonds ring at high wavenumbers, but stiffness never mutes a band. Option B invents a hiding place — C–H owns 2850–3000, and nothing about N₂ or O₂ falls there or anywhere. Option D is equipment-bashing; the spectrometer sees fine, there is simply no line to see. Option E misplaces the silence: microwave absence follows the same symmetry law, and these molecules drink nothing in either window.' },
      { q: 'Swap the hydrogen bead of HCl for deuterium and the two tasters respond —',
        options: ['both constants double — heavier beads mean stronger springs and faster spins', 'nothing moves — isotopes leave spectra untouched', 'B grows while the band falls — the seesaw tips one way only', 'both shrink — B drops 10.58 → 5.44 cm⁻¹ and the band falls 2990 → 2144 cm⁻¹, by the full factor and its square root', 'the band rises — a heavier spring wobbles faster, not slower'],
        answer: 3,
        explain: 'Heavier μ means bigger I and a smaller B (the full 1.945 factor: 10.58/1.945 = 5.44), and the band falls by only the square root (2990/1.395 = 2144), so option D names both moves correctly. Option A has the direction backwards — heavier dumbbells are lazier and lumber, not sprint. Option B is false in both windows: the isotope moved the comb (deuterium was FOUND this way) and the band. Option C gets half the story: B falls with everything else, because I = μr² grows and B divides by it. Option E inverts Hooke’s law — frequency grows with the square root of stiffness but SHRINKS with the square root of mass.' },
    ] },
  ],
}

export const lessonFphys1004: Lesson = {
  id: 'pchem-electronic-preview',
  number: '10.4',
  title: 'The Electronic Preview',
  concepts: [
    'the orbital ladder: σ and π bonding floors, the n lone-pair shelf, empty π* and σ* floors above — the gap a photon crosses sets its price',
    'the transition census: σ→σ* far UV below ~150 nm, the widest gap; n→σ* ~150–250 nm; π→π* on ethene λmax 165 nm (725 kJ mol⁻¹); n→π* on the carbonyl ~285 nm (420 kJ mol⁻¹), the weakest and longest',
    'the chromophore: the absorption-owning unit — C=C runs π→π*, C=O runs n→π*; an auxochrome shifts the chromophore’s band',
    'the conjugation walk: ethene 165 nm → 1,3-butadiene 217 nm (551 kJ mol⁻¹) → β-carotene’s eleven C=C ~450 nm (~266 kJ mol⁻¹, visible light)',
    'the conjugation law: more conjugation = smaller gap = redder absorption — far-UV colorless becomes visibly colored; the carrot IS the spectrum',
    'UV-vis counting: Beer-Lambert A = εbc read at the λmax — 10.2’s law doing 10.4’s counting',
    'the doorway: orbitals from wave mechanics, symmetry selection rules and term symbols belong to the quantum-chemistry book (qchem-the-dual-register), taught there, never here',
  ],
  objectives: [
    'Name the orbital ladder — σ and π bonding floors, the n lone-pair shelf, the empty π* and σ* floors above — and read a transition’s price straight off the gap it crosses.',
    'Recite the four-jump census with prices: σ→σ* in the far UV below ~150 nm (the widest gap), n→σ* near 150–250 nm, π→π* on ethene at λmax 165 nm (725 kJ mol⁻¹), and n→π* on a carbonyl at about 285 nm (420 kJ mol⁻¹).',
    'Walk the conjugation march — ethene 165 nm to butadiene 217 nm (551 kJ mol⁻¹) to β-carotene near 450 nm (~266 kJ mol⁻¹) — and state the law it proves: more conjugation, smaller gap, redder absorption.',
    'Spot chromophores (C=C running π→π*, C=O running n→π*) and auxochromes, and say what a lone-pair appendage does to a band without owning the absorption itself.',
    'Convert wavelength to photon energy with E = hc/λ and count chromophores in solution with Beer-Lambert A = εbc, always measured at the λmax.',
  ],
  prerequisites: ['pchem-rotational-vibrational-tasters'],
  sources: ['pavia-intro-spectroscopy', 'openstax-chemistry-2e', 'libretexts-spectroscopy-modules'],
  blocks: [
    { kind: 'para', text: 'Tape a paper star to the wall, shine an ordinary lamp on it, and nothing happens. Now borrow the party trick: a small ultraviolet lamp — the blacklight kind — and the same dull star blazes back at you, ghost-bright, as if it had swallowed the dark and turned it into light. Tonic water does it too, in a glass, on the same sort of night. Nothing in that room changed except the light you fed it. The lamp was handing out bigger photons than the ceiling lamp does, and some things in the room could accept them — because those photons are big enough to do something deeper than warm or wiggle. They are big enough to lift an electron. The glow you saw was the receipt: something drank an ultraviolet photon, and paid part of it straight back as visible light. This lesson is about the drinking half of that trick — the biggest photons chemistry usually asks a molecule to accept, and what a molecule has to own before it can accept one.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-10-4-glow.webp', alt: 'a darkened room where a small ultraviolet lamp makes tonic water, paper stars and highlighter markings blaze with an eerie borrowed light', caption: 'under the UV lamp, quiet things blaze — photons big enough to move electrons have found drinkers, and this lesson prices the drink.' },
    { kind: 'para', text: 'Stand the trick on the ladder this chapter has been climbing. Lesson 10.1 read the whole electromagnetic register and gave you the exchange rate: E = hc/λ, so short wavelength means big photon. Lesson 10.2 turned light getting through a sample into a counting law, Beer-Lambert’s A = εbc. Lesson 10.3 let infrared photons nudge molecules — spin them, and stretch and bend their bonds — and those jumps were small change, tens of kJ mol⁻¹. This lesson climbs to the next rung, where the photons stop nudging and start evicting. An ultraviolet or visible photon carries enough energy to move an ELECTRON — not the bond, the electron — from an orbital it lives in up to an orbital it is normally forbidden to visit. Chemists call that an electronic transition, and it is the jump behind every color you have ever seen a solution show. Four such jumps carry almost all of practical chemistry, and this lesson prices each one.' },
    { kind: 'heading', text: 'The Orbital Ladder: Five Floors and the Rules of the House' },
    { kind: 'para', text: 'Picture a molecule as a small tower, and the electrons as tenants. Each tenant must live on one of the tower’s floors — the floors are the orbitals, the standing patterns quantum mechanics allows. The ground floor is the sigma floor, written σ: electrons there sit between two atoms, head-on, doing the day-to day work of holding the bond together. Above it lies the pi floor, written π, a floor built where two p orbitals meet side-on — the extra floor a double bond owns. On a landing between floors you find the lone pairs: electrons that belong to one atom and no bond. They have a shelf of their own, called n for non-bonding, and the shelf sits above π. And above all the occupied floors, the tower keeps two empty storeys that nobody lives in: π* and σ*, read as pi-star and sigma-star. The star is the name of the game — star floors are antibonding, rooms where an electron, if it ever moved in, would actively push the bond apart.' },
    { kind: 'para', text: 'Why should an empty floor matter to you? Because absorption is tenancy change. Shine light on the tower and a photon may lift one tenant from a full floor up to an empty one. It cannot park the tenant in an already-full room — one floor, one electron pair, and the house rules are strict. So the jumps that matter always run from an occupied floor (σ, π or n) up to an empty one (π* or σ*), and the photon’s energy must match the climb. That is the whole trade: gap size sets the fee, and the fee is carried by one whole photon — not half, not two, one. Give a tenant more energy than the climb needs and the spare has nowhere good to go; give less and the lift simply does not happen. The molecule is a picky customer, and its pickiness is what makes spectra readable.' },
    { kind: 'para', text: 'Now attach the exchange rate from 10.1: E = hc/λ, with h = 6.626 × 10⁻³⁴ J s and c = 2.998 × 10⁸ m s⁻¹. A wide gap demands a big photon, and a big photon is a short wavelength. A narrow gap accepts a small photon, a long wavelength. So every climb on the ladder has a wavelength address, and that address is what an ultraviolet-visible spectrometer records. The trick of this whole lesson is to keep two pictures glued together: the ladder picture, where jumps go floor to floor, and the spectrum picture, where jumps appear as bands at wavelengths. Once glued, you can read a spectrum backwards — from the wavelength where a molecule drinks most, to the size of the gap inside it, to the floors involved.' },
    { kind: 'para', text: 'One honest boundary before the census. The very widest gaps of all — the deep ultraviolet below about 150 nm — are also the jumps every molecule with σ electrons can make, and air itself is full of σ bonds. Oxygen and nitrogen drink there too, so the air goes opaque and ordinary instruments cannot see through it. Working below about 150 nm means pumping the air out and working in a vacuum, which is why practical ultraviolet-visible work starts above that wall. It also explains something you have quietly known all along: an alkane like hexane looks perfectly transparent, invisible to the ultraviolet lamps in a teaching lab. It is not silent. Its only tenants are σ electrons, and its only jumps are buried beyond the wall, at wavelengths no bench-top lamp reaches and no air transmits.' },
    { kind: 'heading', text: 'The Transition Census: Four Jumps, Four Prices' },
    { kind: 'para', text: 'Almost every electronic jump you will meet in a working lab is one of four, and the four differ only in which floors they connect. The census below is worth learning like a bus timetable, because it tells you where a molecule will drink before you ever run the spectrum. First jump: σ → σ*, ground floor to roof. It crosses the entire tower, so it is the widest gap on the ladder and demands the biggest photons — far-ultraviolet light below about 150 nm. Every molecule has σ electrons, so every molecule absorbs there somewhere; but the region sits beyond the air wall, out of everyday sight, which is exactly why molecules full of nothing but σ bonds pass as transparent. The widest gap is real, but it lives where nobody easy can watch.' },
    { kind: 'para', text: 'Second jump: n → σ*. A lone pair — an electron on the non-bonding shelf, already partway up the tower — makes the climb to the σ* roof. Because the shelf starts higher than the σ floor, the gap is narrower and the fee is smaller: bands in the neighborhood of 150–250 nm. This is the jump that lone pairs buy for a molecule. Hang an –OH, an –NH₂ or a halogen onto an otherwise dull chain, and you have installed lone pairs — new tenants on the n shelf — and the molecule gains an absorption it never had. Chemists reach for this jump when they want to understand why simple molecules with hetero atoms start drinking ultraviolet light that their hydrocarbon cousins ignore. It is the first sign that where electrons sit matters as much as how many there are.' },
    { kind: 'para', text: 'Third jump: π → π*, and with it the star of the census. A double bond’s π electrons climb to the empty π* floor — the shortest, most famous climb in organic chemistry. The reference point is ethene, the simplest alkene, with one bare C=C: it drinks hardest at λmax 165 nm. Convert that wavelength at the 10.1 exchange rate and one mole of those photons costs 725 kJ mol⁻¹ — bond-breaking scale, deep ultraviolet, far beyond your eye. Every C=C in every molecule you will ever meet owns this jump. The double bond is doing the absorbing, and it does the absorbing through its π electrons, so the double bond deserves the name chemists give such units — but the name arrives properly in a moment, after the fourth jump takes its place in the table.' },
    { kind: 'para', text: 'Fourth jump: n → π*, the cheapest climb in the whole census. A lone pair on the shelf hops sideways and up to the π* floor — a small gap, because the shelf and the π* landing pad sit close. Its home is the carbonyl, C=O: the oxygen owns lone pairs and the bond owns a π* floor, so the carbonyl offers the n → π* jump at about 285 nm, a photon worth 420 kJ mol⁻¹. Notice what the price says. Of the four jumps, this one needs the least energy and so drinks the longest wavelength — the weakest and the longest of the census, and the reason the carbonyl, not the C=C, is often the first thing an ultraviolet spectrum of an organic molecule admits to. Weakest is not worthless: the cheapest jump is the one nearest your measuring window, and chemistry leans on it constantly.' },
    { kind: 'para', text: 'Set the four in a line and a rule appears, the census’s quiet gift: the wider the gap, the deeper the ultraviolet; the narrower the gap, the closer the band drifts toward the visible. σ → σ* below about 150 nm; n → σ* near 150–250 nm; π → π* on ethene at 165 nm with 725 kJ mol⁻¹; n → π* on the carbonyl near 285 nm with 420 kJ mol⁻¹. Four floors, four fees, one ladder. And the rule carries a promise with it: anything that narrows those gaps further would march the bands toward longer wavelengths and into plain sight. That promise is the conjugation walk, and it is the best walk in this chapter — it ends at a carrot.' },
    { kind: 'heading', text: 'The Conjugation Walk: The Carrot Is the Spectrum' },
    { kind: 'para', text: 'Take two double bonds and instead of stacking them separately, chain them shoulder to shoulder: C=C–C=C, single bond between the doubles. Chemists call that arrangement conjugation — alternating double and single links, a ladder of π floors bolted together. Something wonderful happens to the tower. The π floors of the two units interact and split into a pair of new floors, one pushed a little below the old level and one a little above, and the gap from the highest occupied floor to the lowest empty floor SHRINKS. The tenants now have roomier arrangements and shorter climbs. A narrower gap is a cheaper photon, and a cheaper photon is a longer wavelength. Conjugation does not add tenants; it renovates the staircase.' },
    { kind: 'para', text: 'Now walk the ladder three rungs deep, and watch the price fall. Ethene, one bare C=C: λmax 165 nm, photon 725 kJ mol⁻¹, deep ultraviolet, invisible to any eye. Add the second double bond — 1,3-butadiene, two conjugated C=C: λmax moves out to 217 nm and the photon falls to 551 kJ mol⁻¹. The conjugation tax is real and countable: 725 − 551 = 174 kJ mol⁻¹ cheaper, a discount the second double bond hands out just for lining up. Keep chaining and the march continues rung by rung, each added conjugated C=C narrowing the gap a little more, until the biggest, boldest example on the shelf: β-carotene, the orange of the carrot, with ELEVEN conjugated double bonds. Its λmax has marched clean out of the ultraviolet to about 450 nm, where the photon is down to roughly 266 kJ mol⁻¹ — visible light, blue-country light, light your eye can see.' },
    { kind: 'para', text: 'Stop and look at the carrot, because the carrot IS the spectrum. β-carotene drinks near 450 nm; the light it refuses — the orange and red it lets pass — is the color the eye receives, and so the vegetable wears the complement of its own absorption. A molecule with one bare C=C does the same trick, but at 165 nm, and no eye can follow it there: to the eye it is simply colorless. Conjugation did not teach β-carotene a new kind of jump. It runs the same π → π* as ethene, on the same floors. Conjugation only narrowed the gap until the jump’s price fell from 725 down to about 266 kJ mol⁻¹, down out of the far ultraviolet into the visible window. Far-UV colorless became visibly colored, with nothing added but twelve more aligned double bonds and eleven rungs of walk. Lesson 10.6 will make the absorbed-versus-seen trade formal; here, take it as the walk’s receipts.' },
    { kind: 'para', text: 'The walk also teaches restraint, and the restraint is useful. The march from one double bond to two moves the band a long way — 52 nm in the walk — and the fall in price is steep. Marching on, each further conjugated C=C narrows the gap a little less dramatically; the rungs shorten as the ladder compresses. That is why the register of chromophores is full of small conjugated units with bands in the 200–300 nm country, and why truly deep color demands long chains — carotene’s eleven, not three. When you meet a molecule with intense color, you now know what to suspect: a long conjugated ladder. When you meet a colorless molecule with a carbonyl, you know that too: its cheapest jump, n → π* near 285 nm, is still short of the eye’s window. The ladder explains both, with one law.' },
    { kind: 'heading', text: 'Counting Chromophores: Beer-Lambert at the λmax' },
    { kind: 'para', text: 'So far the lesson has priced jumps. Now it counts them — and the counter is not new. Lesson 10.2 built the law that turns light-through-a-sample into concentration: the Beer-Lambert law, A = εbc. Absorbance A is what the meter logs. The path length b is the width of the cuvette, in cm, usually 1.00. The concentration c is what you usually want, in mol L⁻¹. And ε, the molar absorptivity in L mol⁻¹ cm⁻¹, is the molecule’s own drinking strength — how greedily one mole per litre of it drinks at a given wavelength. Ultraviolet-visible spectroscopy is Beer-Lambert counting pointed at chromophores: pick the wavelength, read the absorbance, and the concentration falls out of a division. The law did not change between lessons; only the tenants did. 10.2’s law is doing 10.4’s counting.' },
    { kind: 'para', text: 'One refinement matters enough to name, and it is the λmax. ε is not a fixed number per molecule — it varies with wavelength, because the band’s shape is part of the physics. An electronic jump never appears as a single razor line; the climb rides together with smaller wiggles (the vibrational tasters of 10.3, still very much alive), so the absorption smears into a band with a fattest point. The wavelength of that fattest point is the λmax, the band’s peak address. At the λmax the molecule drinks hardest, ε is largest, and — the practical prize — ε changes most slowly with a small slip in wavelength. So the counting convention is: set the instrument to the chromophore’s λmax, read A there, and divide by the ε quoted at that same λmax. Measure at a band’s shoulder and a small error in wavelength costs you a big error in ε; measure at the peak and the same slip costs nearly nothing.' },
    { kind: 'para', text: 'The full recipe is short enough to carry in a pocket. Identify the chromophore and pick its census band — a C=O’s n → π* near 285 nm, a conjugated C=C’s π → π* wherever the walk has carried it. Dilute the sample until the reading sits in the honest working window 10.2 mapped, where absorbance stays moderate and the law stays straight. Zero the instrument against the solvent, read A at the λmax, and compute c = A/(εb). The units cancel on inspection — L mol⁻¹ cm⁻¹ times cm times mol L⁻¹ leaves a pure number — which is the quiet way the law proves it has no loose ends. Every concentration you will ever read off a UV-vis spectrum walks this recipe, and every ε it borrows was itself measured at somebody’s λmax. The census names the band; Beer-Lambert counts it.' },
    { kind: 'heading', text: 'The Doorway: What This Lesson Deliberately Does Not Teach' },
    { kind: 'para', text: 'This lesson stops where it stops, on purpose. Behind the ladder there is a deeper register: why orbitals have these shapes and energies at all, why some jumps are allowed and others are forbidden by symmetry, why spectra carry fine structure with names like term symbols. That register belongs to the quantum-chemistry book, and the honest signpost points to its lesson qchem-the-dual-register. Trying to teach orbitals from wave mechanics, symmetry selection rules and term symbols here — in a lesson whose job is to price four jumps and count chromophores — would buy depth at the cost of the one thing a preview owes you: a working map you can carry tomorrow. The doorway stays a doorway. It is marked, it is real, and it will still be there when you want the machinery.' },
    { kind: 'para', text: 'What the preview buys you is already a working toolkit. You can read an ultraviolet-visible band’s address and translate it into a gap, and the gap into floors. You can look at a structure and name its chromophores — C=C running π → π*, C=O running n → π* — and predict which of the two an ordinary instrument will meet first. You can look at a conjugated chain and know, before any measurement, that the λmax marches red as the chain grows, and why a carrot is orange while hexane is invisible. And you can count any of it with Beer-Lambert at the λmax. Four jumps, one walk, one counting law: that is the census, and it is the register the next lessons — the characterisation census and the color ledger — will reach back for.' },
    { kind: 'para', text: 'Close the loop where it opened. The paper star blazed because a UV photon was big enough to promote an electron, and the promoted electron paid its fee back as visible light on the way down. The drinking step you now price exactly: the photon had to match a gap between floors, one of the census’s four jumps. The tonic glass glowed the same way. Nothing about the trick required magic — it required floors, gaps, and photons that match. That is the electronic preview: the biggest photons in ordinary chemistry, four priced jumps, and a walk that carries the deepest ultraviolet all the way out to a carrot’s orange. The exercises below run the prices and the counting; the quiz asks for the census itself.' },
    { kind: 'callout', tone: 'definition', title: 'The electronic transition, defined', text: 'An ELECTRONIC TRANSITION is the absorption of a photon whose energy matches the gap between an occupied molecular orbital (the bonding σ or π levels, or a non-bonding n pair) and an empty antibonding orbital (π* or σ*), promoting one electron from the lower floor to the upper one. The four census jumps, priced: σ → σ* spans the widest gap and lives in the far ultraviolet below about 150 nm; n → σ* runs near 150–250 nm; π → π* on ethene peaks at λmax 165 nm, a photon of 725 kJ mol⁻¹; n → π* on a carbonyl peaks near 285 nm, a photon of 420 kJ mol⁻¹ — the weakest and longest-wavelength jump of the four. In five-year-old words: the electrons live on floors, and the empty floors upstairs are the only rooms left to move into. A photon is the exact lift fee for one climb. Big climb, big fee, short wavelength. Small climb, small fee, long wavelength. The molecule will not pay a wrong-sized fee, and that pickiness is why spectra are so tellable.' },
    { kind: 'callout', tone: 'definition', title: 'Chromophore and auxochrome, defined', text: 'A CHROMOPHORE is the covalently bonded group that owns a molecule’s ultraviolet-visible absorption — the unit in which the absorbing electrons actually live. The two workhorses are the C=C chromophore, which absorbs through the π → π* jump (ethene, λmax 165 nm), and the C=O chromophore, which carries both π → π* and its signature n → π* jump near 285 nm. An AUXOCHROME is a saturated appendage carrying lone pairs — an –OH, –NH₂ or halogen-type neighbor — which shifts the chromophore’s band (and often deepens it) without itself owning the absorption. In five-year-old words: the chromophore is the singer; the auxochrome is the costume. The singer owns the song — the jump and its price. The costume changes how the song sits — nudging the band to a new wavelength address — but a costume never sings. When a spectrum surprises you, ask first which group owns the jump, and second what it is wearing.' },
    { kind: 'callout', tone: 'definition', title: 'Beer-Lambert counting at the λmax, defined', text: 'The BEER-LAMBERT LAW, A = εbc, converts the absorbance A a spectrometer reads into the concentration c of an absorber in solution, given the path length b in cm and the molar absorptivity ε in L mol⁻¹ cm⁻¹ — the absorber’s drinking strength at a stated wavelength. Because ε varies with wavelength, the law’s working convention is to measure at the λMAX, the peak of the absorption band, where ε is largest and least sensitive to a small wavelength slip; the concentration then reads straight out as c = A/(εb). The units cancel: L mol⁻¹ cm⁻¹ × cm × mol L⁻¹ is dimensionless, as an absorbance must be. In five-year-old words: the darker the drink, the more of the coloring stuff is in it — but you must compare glasses of the same width and check the color at its strongest point, where the reading is honest. The λmax is the strongest point, and 10.2’s law is the counter that 10.4 points at chromophores.' },
    { kind: 'terms', items: [
      { term: 'electronic transition', def: 'a photon-promoted jump of an electron from an occupied orbital (σ, π or n) to an empty antibonding one (π* or σ*); the whole photon’s energy must match the gap, and the four census jumps carry nearly all of practical UV-vis.' },
      { term: 'orbital floors (σ, π, n)', def: 'the tenant levels of a molecule: the σ bonding floor from head-on overlap, the π floor from side-on overlap in double bonds, and the n shelf where lone pairs sit above π but below the empty floors.' },
      { term: 'antibonding floors (π*, σ*)', def: 'the empty upper storeys, starred because occupancy works against the bond; absorption is possible only because these vacancies exist to receive the promoted electron.' },
      { term: 'σ → σ* transition', def: 'ground floor to roof — the widest gap of the census, living in the far UV below about 150 nm where air itself is opaque; why all-σ molecules like alkanes pass as transparent.' },
      { term: 'n → σ* transition', def: 'a lone pair climbing to the σ* roof at a discount: bands near 150–250 nm, opened whenever lone-pair tenants (–OH, –NH₂, halogen) are installed on an otherwise σ-only skeleton.' },
      { term: 'π → π* transition', def: 'the double bond’s own jump, π floor to π* floor; ethene, the bare C=C reference, peaks at λmax 165 nm — 725 kJ mol⁻¹ per mole of photons, deep ultraviolet.' },
      { term: 'n → π* transition', def: 'the carbonyl’s signature hop, lone pair to π* pad at about 285 nm and 420 kJ mol⁻¹ — the weakest and longest-wavelength jump of the census, and the nearest one to the working window.' },
      { term: 'chromophore', def: 'the absorption-owning unit of a molecule: C=C runs π → π*, C=O runs n → π*; name it first, because the band’s address belongs to it, not to the molecule as a whole.' },
      { term: 'auxochrome', def: 'a lone-pair-carrying appendage (–OH, –NH₂, halogen type) hooked onto a chromophore; it shifts the band’s wavelength address and often deepens it, but never becomes the absorber itself.' },
      { term: 'conjugation', def: 'double and single bonds chained shoulder to shoulder, so the π floors interact and split; each added conjugated C=C narrows the gap — ethene 165 nm to butadiene 217 nm (551 kJ mol⁻¹) to β-carotene’s eleven C=C near 450 nm (~266 kJ mol⁻¹, visible).' },
      { term: 'λmax', def: 'the wavelength of a band’s fattest point, where the chromophore drinks hardest and ε is steadiest; the only address at which honest Beer-Lambert counting is done.' },
      { term: 'Beer-Lambert counting', def: 'A = εbc with ε in L mol⁻¹ cm⁻¹, b in cm, c in mol L⁻¹ — read A at the λmax, then c = A/(εb); 10.2’s law doing 10.4’s counting on chromophores.' },
    ] },
    { kind: 'table', caption: 'the transition census — four jumps from floor to floor, priced in wavelength and photon energy (Pavia / OpenStax / LibreTexts registers)', head: ['transition', 'floors crossed', 'band address', 'photon price', 'who wears it'], rows: [
      ['σ → σ*', 'bonding floor → σ* roof', 'far UV, below about 150 nm', 'the widest gap — biggest photons', 'every σ-bonded molecule; beyond the air wall, so alkanes look transparent'],
      ['n → σ*', 'lone-pair shelf → σ* roof', 'about 150–250 nm', 'a discount for starting halfway up', 'molecules with lone pairs — –OH, –NH₂, halogen tenants'],
      ['π → π*', 'π floor → π* floor', 'ethene λmax 165 nm', '725 kJ mol⁻¹', 'the bare C=C chromophore, deep ultraviolet'],
      ['n → π*', 'lone-pair shelf → π* pad', 'carbonyl, about 285 nm', '420 kJ mol⁻¹', 'the C=O chromophore — the weakest, longest jump'],
      ['π → π*, conjugated', 'two C=C in a row', '1,3-butadiene λmax 217 nm', '551 kJ mol⁻¹', 'the walk’s second rung — 174 kJ mol⁻¹ cheaper than ethene'],
      ['π → π*, eleven C=C', 'β-carotene’s compressed ladder', 'about 450 nm — visible light', 'about 266 kJ mol⁻¹', 'the carrot itself — far-UV colorless become visibly colored'],
    ] },
    { kind: 'para', text: 'The first figure below the table draws the whole ladder, and it deserves a slow look before the ledger walk. Five floors run across the left: the σ ground floor at the bottom, the π floor above it, the n lone-pair shelf in the middle country, and the two empty storeys — π* and σ* — near the roof. Four priced jumps stand in the lane on the right, each drawn from its starting shelf to its landing floor with its census address beside it. Read the arrows top to bottom and you have read the lesson so far: the widest climb charges the deepest ultraviolet, and every step the starting tenant begins higher — σ to n to π — shortens the gap and lengthens the wave.' },
    { kind: 'figure', caption: 'the orbital ladder: σ and π floors with the n shelf between, empty π* and σ* storeys above, and the four census jumps priced in the lane on the right.', svg: fphys10N(680, 490, 'The orbital ladder: five floors from sigma at the bottom, pi, the lone pair shelf n, and empty pi star and sigma star storeys above; four priced jumps listed to the right, sigma to sigma star below about 150 nanometres, n to sigma star about 150 to 250, pi to pi star ethene 165 nanometres 725 kJ per mol, n to pi star about 285 nanometres 420 kJ per mol', [
      t10n(340, 24, 'the orbital ladder — four jumps, four prices', 15, f10N.ink, 'middle', '700'),
      l10n(70, 82, 70, 388, f10N.ink, 1.8),
      a10n(70, 130, 70, 92, f10N.ink, 1.8),
      t10n(70, 68, 'energy', 11, f10N.ink, 'middle'),
      l10n(90, 110, 330, 110, f10N.red, 4),
      t10n(94, 100, 'σ* — the empty roof', 11.5, f10N.red, 'start', '700'),
      l10n(90, 175, 330, 175, f10N.orange, 4),
      t10n(94, 165, 'π* — empty landing pad', 11.5, f10N.orange, 'start', '700'),
      l10n(90, 245, 330, 245, f10N.amber, 4),
      t10n(94, 235, 'n — the lone-pair shelf', 11.5, f10N.amber, 'start', '700'),
      l10n(90, 315, 330, 315, f10N.teal, 4),
      t10n(94, 305, 'π — the C=C floor', 11.5, f10N.tealInk, 'start', '700'),
      l10n(90, 385, 330, 385, f10N.green, 4),
      t10n(94, 375, 'σ — the bonded floor', 11.5, f10N.green, 'start', '700'),
      l10n(348, 136, 372, 136, f10N.red, 3), l10n(348, 104, 372, 104, f10N.red, 3), a10n(360, 136, 360, 106, f10N.red, 2.2),
      t10n(384, 112, 'σ → σ* · far UV, below ~150 nm', 12, f10N.red, 'start', '700'),
      t10n(384, 130, 'the widest gap — everything drinks there', 10.5, f10N.ink, 'start'),
      l10n(348, 211, 372, 211, f10N.amber, 3), l10n(348, 179, 372, 179, f10N.red, 3), a10n(360, 211, 360, 181, f10N.amber, 2.2),
      t10n(384, 187, 'n → σ* · about 150–250 nm', 12, f10N.amber, 'start', '700'),
      t10n(384, 205, 'a lone pair buys the roof at a discount', 10.5, f10N.ink, 'start'),
      l10n(348, 281, 372, 281, f10N.teal, 3), l10n(348, 249, 372, 249, f10N.orange, 3), a10n(360, 281, 360, 251, f10N.teal, 2.2),
      t10n(384, 257, 'π → π* · ethene λmax 165 nm', 12, f10N.tealInk, 'start', '700'),
      t10n(384, 275, '725 kJ mol⁻¹ — the C=C jump', 10.5, f10N.ink, 'start'),
      l10n(348, 361, 372, 361, f10N.orange, 3), l10n(348, 329, 372, 329, f10N.orange, 3), a10n(360, 361, 360, 331, f10N.orange, 2.2),
      t10n(384, 331, 'n → π* · ~285 nm · 420 kJ mol⁻¹', 12, f10N.orange, 'start', '700'),
      t10n(384, 349, 'the weakest, longest jump — the C=O mark', 10.5, f10N.ink, 'start'),
      b10n(40, 416, 600, 54, f10N.panel, f10N.teal, 8),
      t10n(340, 438, 'gap size is the price — wide gap, short wave, big photon', 12.5, f10N.ink, 'middle', '700'),
      t10n(340, 456, 'the ladder compresses under conjugation — the walk comes next', 11.5, f10N.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The second figure turns the census into money, because the prices deserve to be seen as prices. Four ledger boxes carry the four jumps in descending order of ambition: the σ → σ* jump that crosses the whole tower, the n → σ* jump the lone pairs buy at a discount, the π → π* jump of the C=C chromophore with ethene’s 165 nm and 725 kJ mol⁻¹, and the carbonyl’s n → π* mark near 285 nm and 420 kJ mol⁻¹. Beneath the ledger, four bars compare the gaps themselves, widest first, with the two priced jumps carrying their price pills. The bars fall as the boxes fall — and the falling direction is the chapter’s steering wheel: every chemistry that narrows gaps drives every band to the right, toward longer wavelengths and the visible.' },
    { kind: 'figure', caption: 'the transition census as a ledger and gap bars: four jumps from the widest (σ → σ*, far UV) to the narrowest (n → π*, ~285 nm), with the priced jumps carrying 725 and 420 kJ mol⁻¹.', svg: fphys10N(680, 480, 'The transition census ledger: four boxes for sigma to sigma star far UV below about 150 nanometres, n to sigma star about 150 to 250 nanometres, pi to pi star ethene 165 nanometres 725 kJ per mol, n to pi star carbonyl about 285 nanometres 420 kJ per mol; four gap bars widest to narrowest with price pills; verdict strip on cheapest jump longest wave', [
      t10n(340, 24, 'the transition census — four jumps priced like money', 15, f10N.ink, 'middle', '700'),
      b10n(40, 42, 600, 52, f10N.white, f10N.sep, 8),
      t10n(340, 62, 'σ → σ* — far UV, below about 150 nm', 13, f10N.ink, 'middle', '700'),
      t10n(340, 82, 'the widest gap: every σ bond drinks, air goes opaque', 11.5, f10N.tealInk, 'middle'),
      a10n(340, 98, 340, 110, f10N.ink, 2),
      b10n(40, 114, 600, 52, f10N.white, f10N.sep, 8),
      t10n(340, 134, 'n → σ* — about 150–250 nm', 13, f10N.ink, 'middle', '700'),
      t10n(340, 154, 'lone pairs open a cheaper route to the same roof', 11.5, f10N.tealInk, 'middle'),
      a10n(340, 170, 340, 182, f10N.ink, 2),
      b10n(40, 186, 600, 52, f10N.panel, f10N.amber, 8),
      t10n(340, 206, 'π → π* — the C=C chromophore, ethene λmax 165 nm', 13, f10N.ink, 'middle', '700'),
      t10n(340, 226, 'photon 725 kJ mol⁻¹ — bond-breaking scale', 11.5, f10N.tealInk, 'middle'),
      a10n(340, 242, 340, 254, f10N.ink, 2),
      b10n(40, 258, 600, 52, f10N.panel, f10N.teal, 8),
      t10n(340, 278, 'n → π* — the C=O chromophore, about 285 nm', 13, f10N.ink, 'middle', '700'),
      t10n(340, 298, 'photon 420 kJ mol⁻¹ — the weakest and longest', 11.5, f10N.tealInk, 'middle'),
      l10n(150, 322, 150, 402, f10N.ink, 1.5),
      b10n(150, 324, 300, 14, f10N.red, f10N.red, 4),
      t10n(144, 335, 'σ → σ*', 11.5, f10N.red, 'end', '700'),
      b10n(150, 344, 232, 14, f10N.amber, f10N.amber, 4),
      t10n(144, 355, 'n → σ*', 11.5, f10N.amber, 'end', '700'),
      b10n(150, 364, 172, 14, f10N.teal, f10N.teal, 4),
      t10n(144, 375, 'π → π*', 11.5, f10N.tealInk, 'end', '700'),
      t10n(330, 375, '725 kJ mol⁻¹', 11, f10N.ink, 'start', '700'),
      b10n(150, 384, 118, 14, f10N.orange, f10N.orange, 4),
      t10n(144, 395, 'n → π*', 11.5, f10N.orange, 'end', '700'),
      t10n(276, 395, '420 kJ mol⁻¹', 11, f10N.ink, 'start', '700'),
      t10n(150, 414, 'gap bars, widest first — wider gap means shorter λ, bigger photon', 10.5, f10N.tealInk, 'start'),
      b10n(40, 424, 600, 44, f10N.panel, f10N.amber, 8),
      t10n(340, 442, 'four jumps, four prices — the census is the map a UV-vis spectrum walks', 12, f10N.ink, 'middle', '700'),
      t10n(340, 458, 'cheapest jump is longest wave — the law the conjugation walk rides', 11, f10N.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The third figure is the walk itself, drawn on one honest wavelength scale from 100 to 500 nm so the march cannot cheat. Ethene stands at 165 nm, deep in the ultraviolet, wearing its 725 kJ mol⁻¹ price. Butadiene, two double bonds conjugated into one ladder, has moved to 217 nm at 551 kJ mol⁻¹ — the conjugation tax already paid. And β-carotene, eleven conjugated C=C units long, stands at about 450 nm with roughly 266 kJ mol⁻¹ — clean across the visible border, inside light your own eye carries. The falling-price arrow above the stations says the law out loud: 725, 551, 266, always down as the chain grows. This one figure is the reason a carrot is orange and hexane is nothing at all.' },
    { kind: 'figure', caption: 'the conjugation march on a true 100–500 nm scale: ethene 165 nm (725 kJ mol⁻¹), butadiene 217 nm (551), β-carotene ~450 nm (~266) — the price falls as the ladder grows.', svg: fphys10N(680, 478, 'The conjugation march on a wavelength scale from 100 to 500 nanometres: ethene at 165 nanometres below the axis priced 725 kJ per mol, 1,3-butadiene at 217 nanometres priced 551, beta-carotene at about 450 nanometres priced about 266 in visible light; a falling-price arrow from 725 to 551 to 266; verdict strip on the carrot law', [
      t10n(340, 24, 'the conjugation march — more C=C, smaller gap, redder light', 15, f10N.ink, 'middle', '700'),
      t10n(340, 108, 'prices fall: 725 → 551 → 266 kJ mol⁻¹', 12, f10N.amber, 'middle', '700'),
      a10n(200, 114, 480, 114, f10N.amber, 2),
      l10n(220, 90, 220, 320, f10N.faint, 1), l10n(360, 90, 360, 320, f10N.faint, 1), l10n(500, 90, 500, 320, f10N.faint, 1), l10n(640, 90, 640, 320, f10N.faint, 1),
      t10n(570, 130, 'β-carotene — eleven C=C', 12, f10N.tealInk, 'middle', '700'),
      t10n(570, 148, '~450 nm — visible light', 11.5, f10N.ink, 'middle', '700'),
      t10n(570, 166, '~266 kJ mol⁻¹', 11.5, f10N.ink, 'middle', '700'),
      l10n(570, 172, 570, 314, f10N.teal, 1.5, '5 4'),
      t10n(244, 240, '1,3-butadiene — two C=C', 12, f10N.tealInk, 'middle', '700'),
      t10n(244, 258, 'λmax 217 nm', 11.5, f10N.ink, 'middle', '700'),
      t10n(244, 276, '551 kJ mol⁻¹', 11.5, f10N.ink, 'middle', '700'),
      l10n(244, 282, 244, 314, f10N.teal, 1.5, '5 4'),
      l10n(80, 320, 640, 320, f10N.ink, 1.8),
      t10n(80, 306, '← shorter λ', 10.5, f10N.tealInk, 'middle'),
      t10n(636, 306, 'longer λ →', 10.5, f10N.tealInk, 'middle'),
      d10n(171, 320, f10N.teal, 5), d10n(244, 320, f10N.teal, 5), d10n(570, 320, f10N.teal, 5),
      t10n(100, 340, '100 nm', 10.5, f10N.ink, 'middle'), t10n(220, 340, '200 nm', 10.5, f10N.ink, 'middle'), t10n(360, 340, '300 nm', 10.5, f10N.ink, 'middle'), t10n(500, 340, '400 nm', 10.5, f10N.ink, 'middle'), t10n(632, 340, '500 nm', 10.5, f10N.ink, 'middle'),
      l10n(171, 326, 171, 350, f10N.teal, 1.5, '5 4'),
      t10n(171, 364, 'ethene — one C=C', 12, f10N.tealInk, 'middle', '700'),
      t10n(171, 382, 'λmax 165 nm', 11.5, f10N.ink, 'middle', '700'),
      t10n(171, 400, '725 kJ mol⁻¹', 11.5, f10N.ink, 'middle', '700'),
      b10n(40, 416, 600, 50, f10N.panel, f10N.teal, 8),
      t10n(340, 436, 'more conjugation = smaller gap = redder absorption', 12.5, f10N.ink, 'middle', '700'),
      t10n(340, 454, 'far-UV colorless becomes visibly colored — the carrot IS the spectrum', 11.5, f10N.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The fourth figure closes the lesson’s loop between floors and meters. On the left, an absorption band drawn the way instruments actually meet it: not a single line but a hill, rising and falling across a stretch of wavelengths, because the electronic climb rides with the smaller vibrational wiggles of 10.3. Its fattest point is marked with the dashed drop line and named — the λmax, the address at which ε is biggest and steadiest. On the right sits the counting law itself, A = εbc, with each symbol glossed in its own units and the cancellation shown. Put the halves together and the instrument’s routine appears: aim at the λmax, read A, divide by ε and b, and the concentration is yours.' },
    { kind: 'figure', caption: 'the absorption band and the counting law: a bell-shaped band with its λmax marked, and A = εbc glossed unit by unit — count at the fattest point of the band.', svg: fphys10N(680, 452, 'An absorption band sketch: absorbance on the vertical against wavelength, a bell-shaped band peaking at a dashed lambda max drop line; on the right a counting law panel with A equals epsilon b c and unit glosses; verdict strip on counting at the lambda max', [
      t10n(340, 24, 'the absorption band — counting at the λmax', 15, f10N.ink, 'middle', '700'),
      l10n(90, 100, 90, 340, f10N.ink, 1.8),
      l10n(90, 340, 380, 340, f10N.ink, 1.8),
      t10n(64, 104, 'A', 12, f10N.ink, 'middle', '700'),
      t10n(96, 358, 'shorter λ', 10.5, f10N.ink, 'middle'),
      t10n(374, 358, 'longer λ', 10.5, f10N.ink, 'middle'),
      t10n(235, 378, 'wavelength →', 11, f10N.ink, 'middle'),
      `<path d="M 110 332 C 150 300, 190 190, 250 142 C 310 190, 350 300, 372 326" stroke="${f10N.orange}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
      l10n(250, 142, 250, 340, f10N.teal, 1.5, '5 4'),
      d10n(250, 142, f10N.teal, 4.5),
      t10n(250, 126, 'λmax', 12, f10N.tealInk, 'middle', '700'),
      t10n(180, 196, 'the band — the', 10.5, f10N.orange, 'middle'),
      t10n(180, 212, 'chromophore’s drink', 10.5, f10N.orange, 'middle'),
      b10n(420, 66, 222, 268, f10N.white, f10N.sep, 8),
      t10n(531, 98, 'A = ε b c', 16, f10N.ink, 'middle', '700'),
      t10n(440, 132, 'ε — molar absorptivity', 10.5, f10N.ink, 'start'),
      t10n(440, 150, 'in L mol⁻¹ cm⁻¹,', 10.5, f10N.ink, 'start'),
      t10n(440, 168, 'quoted at the λmax', 10.5, f10N.ink, 'start'),
      t10n(440, 196, 'b — path length, cm', 10.5, f10N.ink, 'start'),
      t10n(440, 224, 'c — concentration,', 10.5, f10N.ink, 'start'),
      t10n(440, 242, 'mol L⁻¹', 10.5, f10N.ink, 'start'),
      t10n(440, 270, 'units cancel:', 10.5, f10N.tealInk, 'start', '700'),
      t10n(440, 288, 'a pure number — A', 10.5, f10N.tealInk, 'start'),
      b10n(40, 392, 600, 44, f10N.panel, f10N.teal, 8),
      t10n(340, 410, '10.2’s law doing 10.4’s counting — read A at the λmax, then c = A/(εb)', 12, f10N.ink, 'middle', '700'),
      t10n(340, 426, 'at the peak a small wavelength slip costs almost nothing', 11, f10N.tealInk, 'middle'),
    ]) },
    { kind: 'exercises', title: 'Work the census', sets: [
      { level: 'L2', questions: [
        { q: 'Price the walk’s second rung. 1,3-butadiene — two C=C units conjugated into one ladder — drinks hardest at λmax 217 nm. Convert that wavelength into the energy of one photon, then into the price per mole, and finally say how much cheaper the conjugated jump is than ethene’s.',
          solution: 'Sol. Lay the converter out: E = hc/λ, with h = 6.626 × 10⁻³⁴ J s, c = 2.998 × 10⁸ m s⁻¹, and λ = 217 nm = 2.17 × 10⁻⁷ m. Now, multiply h and c once: 6.626 × 10⁻³⁴ × 2.998 × 10⁸ = 1.986 × 10⁻²⁵ J m, and divide by 2.17 × 10⁻⁷ m to get 9.15 × 10⁻¹⁹ J for one photon. So, scale to a mole: 9.15 × 10⁻¹⁹ J × 6.022 × 10²³ = 551,000 J — 551 kJ mol⁻¹, the price of the conjugated π → π* jump. So, pay the conjugation tax: ethene’s lone C=C costs 725 kJ mol⁻¹, and 725 − 551 = 174, so butadiene’s jump is 174 kJ mol⁻¹ cheaper — the discount the second conjugated double bond hands out for lining up. Hence, butadiene drinks at λmax 217 nm with photons of 9.15 × 10⁻¹⁹ J — 551 kJ mol⁻¹ per mole, 174 kJ mol⁻¹ cheaper than ethene.',
          answer: '217 nm → 9.15 × 10⁻¹⁹ J per photon = 551 kJ mol⁻¹ — 174 kJ mol⁻¹ cheaper than ethene’s 725',
          figures: [{ caption: 'the butadiene ledger: λmax 217 nm gives a photon of 9.15 × 10⁻¹⁹ J, 551 kJ mol⁻¹ per mole — the conjugation tax reads 725 − 551 = 174 kJ mol⁻¹ cheaper.', svg: fphys10N(640, 290, 'The butadiene ledger: box for lambda max 217 nanometres, box for photon energy 9.15 times ten to the minus nineteen joules, box for 551 kJ per mol per mole, and a teal verdict strip carrying the conjugation tax 725 minus 551 equals 174 kJ per mol cheaper', [
            t10n(320, 22, 'the butadiene ledger — pricing 217 nm', 14.5, f10N.ink, 'middle', '700'),
            b10n(40, 38, 560, 44, f10N.white, f10N.sep, 6),
            t10n(320, 58, 'λmax = 217 nm — two C=C, conjugated', 12.5, f10N.ink, 'middle', '700'),
            t10n(320, 74, 'the walk’s second rung', 11, f10N.tealInk, 'middle'),
            a10n(320, 86, 320, 96, f10N.ink, 2),
            b10n(40, 100, 560, 44, f10N.white, f10N.sep, 6),
            t10n(320, 120, 'E = hc/λ = 9.15 × 10⁻¹⁹ J per photon', 12.5, f10N.ink, 'middle', '700'),
            t10n(320, 136, '1.986 × 10⁻²⁵ J m ÷ 2.17 × 10⁻⁷ m', 11, f10N.tealInk, 'middle'),
            a10n(320, 148, 320, 158, f10N.ink, 2),
            b10n(40, 162, 560, 44, f10N.white, f10N.sep, 6),
            t10n(320, 182, 'per mole: × 6.022 × 10²³ = 551 kJ mol⁻¹', 12.5, f10N.ink, 'middle', '700'),
            t10n(320, 198, 'the photon price of the conjugated π → π* jump', 11, f10N.tealInk, 'middle'),
            a10n(320, 210, 320, 220, f10N.ink, 2),
            b10n(40, 224, 560, 44, f10N.panel, f10N.teal, 6),
            t10n(320, 244, 'the conjugation tax: 725 − 551 = 174 kJ mol⁻¹ cheaper', 12.5, f10N.ink, 'middle', '700'),
            t10n(320, 260, 'ethene’s price, discounted by one lined-up C=C', 11, f10N.tealInk, 'middle'),
          ]) }] },
        { q: 'Line the four census jumps up from the widest gap to the narrowest. For each, name the floors it crosses, the band address it owns, and — where the register prices it — the photon price. Then say which jump the far-UV wall hides from everyday instruments, and why.',
          solution: 'Sol. Start at the top of the ladder: σ → σ* runs from the bonded floor to the σ* roof — the widest gap of the census, living in the far ultraviolet below about 150 nm, where air itself drinks and goes opaque, so every-day instruments cannot watch it. Now, step down a floor: n → σ* sends a lone pair to the same roof for less, with bands near 150–250 nm. So, drop to the double bond: π → π* on the bare C=C of ethene peaks at λmax 165 nm, a photon of 725 kJ mol⁻¹. So, take the cheapest rung: n → π* on the carbonyl at about 285 nm — 420 kJ mol⁻¹, the weakest and longest-wavelength jump of the four, because the lone-pair shelf and the π* pad sit closest together. Hence, the census in order reads σ → σ* (below ~150 nm, the hidden widest gap), n → σ* (~150–250 nm), π → π* (165 nm, 725 kJ mol⁻¹), n → π* (~285 nm, 420 kJ mol⁻¹) — gap narrowing, wavelength stretching, price falling.',
          answer: 'widest to narrowest: σ → σ* < ~150 nm → n → σ* ~150–250 nm → π → π* 165 nm (725 kJ mol⁻¹) → n → π* ~285 nm (420 kJ mol⁻¹)' },
        { q: 'Ethene is the census’s reference point for the double bond. Take its λmax of 165 nm and run the converter yourself: find the energy of one photon in joules, then the price of a mole of photons, and confirm the register’s 725 kJ mol⁻¹.',
          solution: 'Sol. Convert the wavelength to meters first: 165 nm = 1.65 × 10⁻⁷ m, and the converter is E = hc/λ. Now, h × c = 6.626 × 10⁻³⁴ × 2.998 × 10⁸ = 1.986 × 10⁻²⁵ J m, and 1.986 × 10⁻²⁵ ÷ 1.65 × 10⁻⁷ gives 1.20 × 10⁻¹⁸ J for a single photon. So, scale to a mole: 1.20 × 10⁻¹⁸ J × 6.022 × 10²³ = 725,000 J — 725 kJ mol⁻¹, matching the register exactly. So, read the verdict: this is why the bare C=C lives in the deep ultraviolet — only a jump that wide charges 725 kJ mol⁻¹, and only conjugation’s discounts can walk that price down toward the visible, as the carrot proves. Hence, ethene’s π → π* jump drinks λmax 165 nm photons worth 1.20 × 10⁻¹⁸ J each — 725 kJ mol⁻¹ per mole, on the nose.',
          answer: '165 nm → 1.20 × 10⁻¹⁸ J per photon → 725 kJ mol⁻¹ per mole — the register confirmed' },
      ] },
      { level: 'L4', questions: [
        { q: 'Take the carrot’s number. β-carotene’s eleven conjugated C=C units carry its λmax to about 450 nm — visible light. Convert 450 nm into the energy of one photon, into the price per mole, and into the frequency of the wave, and set the price beside ethene’s.',
          solution: 'Sol. Take the station from the march: λ = 450 nm = 4.50 × 10⁻⁷ m, and the converter is E = hc/λ. Now, h × c = 6.626 × 10⁻³⁴ × 2.998 × 10⁸ = 1.986 × 10⁻²⁵ J m, and 1.986 × 10⁻²⁵ ÷ 4.50 × 10⁻⁷ = 4.414 × 10⁻¹⁹ J for one photon. So, scale to a mole: 4.414 × 10⁻¹⁹ J × 6.022 × 10²³ = 265,800 J — 265.8 kJ mol⁻¹, about 266 against the register, and far under ethene’s 725. So, flip to the wave ledger: ν = c/λ = 2.998 × 10⁸ ÷ 4.50 × 10⁻⁷ = 6.662 × 10¹⁴ Hz — 10.1’s triangle at the visible rung. Hence, the carrot drinks 450 nm light worth 4.414 × 10⁻¹⁹ J a photon — 265.8 kJ mol⁻¹, 6.662 × 10¹⁴ Hz — and that is why β-carotene is colored at all: eleven rungs of conjugation walked the price out of the far ultraviolet.',
          answer: '450 nm → 4.414 × 10⁻¹⁹ J per photon = 265.8 kJ mol⁻¹ at 6.662 × 10¹⁴ Hz — versus ethene’s 725',
          figures: [{ caption: 'the carotene converter: 450 nm gives 4.414 × 10⁻¹⁹ J per photon, 265.8 kJ mol⁻¹ per mole, at a frequency of 6.662 × 10¹⁴ Hz.', svg: fphys10N(640, 290, 'The carotene converter: box for 450 nanometres, box for photon energy 4.414 times ten to the minus nineteen joules, box for 265.8 kJ per mol, and a teal box for the frequency 6.662 times ten to the fourteen hertz', [
            t10n(320, 22, 'the carotene converter — 450 nm into energy and frequency', 14.5, f10N.ink, 'middle', '700'),
            b10n(40, 38, 560, 44, f10N.white, f10N.sep, 6),
            t10n(320, 58, 'λ = 450 nm — eleven conjugated C=C', 12.5, f10N.ink, 'middle', '700'),
            t10n(320, 74, 'visible light: the photon the carrot drinks', 11, f10N.tealInk, 'middle'),
            a10n(320, 86, 320, 96, f10N.ink, 2),
            b10n(40, 100, 560, 44, f10N.white, f10N.sep, 6),
            t10n(320, 120, 'E = hc/λ = 4.414 × 10⁻¹⁹ J per photon', 12.5, f10N.ink, 'middle', '700'),
            t10n(320, 136, '1.986 × 10⁻²⁵ J m ÷ 4.50 × 10⁻⁷ m', 11, f10N.tealInk, 'middle'),
            a10n(320, 148, 320, 158, f10N.ink, 2),
            b10n(40, 162, 560, 44, f10N.white, f10N.sep, 6),
            t10n(320, 182, 'per mole: × 6.022 × 10²³ = 265.8 kJ mol⁻¹', 12.5, f10N.ink, 'middle', '700'),
            t10n(320, 198, 'far under ethene’s 725 — the walk’s full discount', 11, f10N.tealInk, 'middle'),
            a10n(320, 210, 320, 220, f10N.ink, 2),
            b10n(40, 224, 560, 44, f10N.panel, f10N.teal, 6),
            t10n(320, 244, 'ν = c/λ = 6.662 × 10¹⁴ Hz', 12.5, f10N.ink, 'middle', '700'),
            t10n(320, 260, 'the wave ledger flip — 10.1’s triangle at work', 11, f10N.tealInk, 'middle'),
          ]) }] },
        { q: 'You are handed two clear solutions. One holds a molecule whose only unsaturation is a lone C=C; the other holds a carbonyl compound. Name the chromophore each solution owns, the census jump each runs with its address, and what hooking an –OH-type auxochrome alongside the chromophore would do to the band.',
          solution: 'Sol. Bottle one owns a C=C chromophore: the absorbing tenants are the π electrons, the jump they book is π → π*, and the bare reference price is ethene’s λmax 165 nm — 725 kJ mol⁻¹, deep ultraviolet. Now, bottle two owns a C=O chromophore: the oxygen brings lone-pair tenants, and the jump that marks carbonyls is n → π*, a shelf-to-pad hop at about 285 nm — 420 kJ mol⁻¹, the weakest and longest run of the census, the one an ordinary instrument meets first. So, dress the singer: an –OH-type auxochrome carries lone pairs of its own, and hung beside a chromophore it shifts the band’s wavelength address — often deepening the drink — while the chromophore still owns the jump, exactly as a costume never sings. Hence, C=C runs π → π* at 165 nm and C=O runs n → π* at ~285 nm; the auxochrome shifts the band but never becomes the absorber.',
          answer: 'C=C chromophore: π → π*, λmax 165 nm; C=O chromophore: n → π*, ~285 nm; an auxochrome shifts the band without owning the absorption' },
        { q: 'A carbonyl solution is to be counted by UV-vis. Explain why the counting wavelength must be the band’s λmax (about 285 nm for the n → π* jump), write the Beer-Lambert law in the form that solves for concentration, walk the unit cancellation, and say why the law’s honesty still depends on the working window 10.2 mapped.',
          solution: 'Sol. Choose the address first: ε varies with wavelength, because the electronic climb rides with the smaller vibrational wiggles and smears into a band — so the census is taken at the λmax, the carbonyl’s n → π* peak near 285 nm, where ε is largest and a small slip in wavelength costs the least. Now, write the counting form: A = εbc rearranged as c = A/(εb), with ε in L mol⁻¹ cm⁻¹, b in cm and c in mol L⁻¹. So, walk the units: L mol⁻¹ cm⁻¹ × cm × mol L⁻¹ cancels completely, leaving the pure number an absorbance must be — the law has no loose ends. So, honor the window: the straight-line promise holds in the moderate range 10.2 mapped, so dilute the sample until A sits honestly in the working window, zero against the solvent, and read. Hence, the recipe is: measure A at the λmax near 285 nm, then c = A/(εb) — 10.2’s law doing 10.4’s counting on the carbonyl’s cheapest jump.',
          answer: 'count at the λmax (~285 nm) because ε is steadiest there; c = A/(εb) with units cancelling to a pure number, inside 10.2’s working window' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'The widest gap in the transition census belongs to —',
        options: ['σ → σ* — the far-UV jump below about 150 nm, where everything absorbs', 'n → σ* — the lone-pair jump near 150–250 nm', 'π → π* — the C=C jump at ethene’s 165 nm', 'n → π* — the carbonyl jump at about 285 nm', 'none — all four gaps are the same width'],
        answer: 0,
        explain: 'σ → σ* crosses from the bonded floor all the way to the σ* roof — the whole tower — so it is the widest gap and lives in the far UV below about 150 nm, option A. Option B starts halfway up the tower (a lone pair), so the gap is already narrower. Option C is the C=C jump at 165 nm, deep UV but not the deepest. Option D is the cheapest and longest jump of all. Option E denies the ladder: the four gaps differ exactly because the starting floors differ.' },
      { q: 'Ethene, the bare C=C reference chromophore, drinks hardest at —',
        options: ['about 285 nm, the carbonyl mark', '217 nm, the butadiene mark', 'about 450 nm, the carotene mark', '165 nm — a photon of 725 kJ mol⁻¹', 'about 150 nm, the far-UV wall'],
        answer: 3,
        explain: 'Ethene’s single unconjugated C=C runs π → π* with λmax 165 nm and a photon price of 725 kJ mol⁻¹, option D. Option A is the carbonyl’s n → π* address, and ethene owns no lone pairs. Option B is butadiene, whose second conjugated C=C has already discounted the jump to 551 kJ mol⁻¹. Option C is β-carotene’s eleven-C=C station, walked there by conjugation ethene never had. Option E is where the σ → σ* census hides beyond the air wall — not where a C=C peaks.' },
      { q: 'The weakest and longest-wavelength jump of the census is —',
        options: ['n → π* on a carbonyl, about 285 nm and 420 kJ mol⁻¹', 'σ → σ* below about 150 nm', 'n → σ* near 150–250 nm', 'π → π* on ethene at 165 nm', 'they all cost the same per photon'],
        answer: 0,
        explain: 'The n shelf and the π* pad sit closest together, so n → π* charges the least — about 285 nm, 420 kJ mol⁻¹ — making it the weakest and longest jump, option A. Option B is the widest, shortest, most expensive jump in the census. Option C crosses a wider gap than n → π* because the σ* roof sits higher than the π* pad. Option D costs 725 kJ mol⁻¹ at 165 nm, far steeper than 420 at 285. Option E is false by the whole ladder: different floors, different gaps, different prices.' },
      { q: 'One rung of the conjugation walk: 1,3-butadiene’s λmax and photon price read —',
        options: ['165 nm and 725 kJ mol⁻¹', '217 nm and 551 kJ mol⁻¹ — 174 kJ mol⁻¹ cheaper than ethene', 'about 450 nm and about 266 kJ mol⁻¹', 'about 285 nm and 420 kJ mol⁻¹', '217 nm but still 725 kJ mol⁻¹'],
        answer: 1,
        explain: 'Conjugating the second C=C into butadiene moves λmax to 217 nm and the photon falls to 551 kJ mol⁻¹ — the conjugation tax of 725 − 551 = 174 kJ mol⁻¹, option B. Option A is ethene’s bare C=C, one rung earlier on the walk. Option C is β-carotene’s eleven-C=C station, several rungs later. Option D is the carbonyl’s n → π* jump, a different chromophore altogether. Option E names the right wavelength but refuses the discount — and narrowing the gap is precisely what conjugation does.' },
      { q: 'UV-vis turns a solution’s drink into a concentration by —',
        options: ['weighing the photons a lamp emits', 'reading %T alone, no law needed', 'measuring at any wavelength — the law does not care', 'dividing the band’s λmax by the path length', 'Beer-Lambert counting: A = εbc, read at the λmax'],
        answer: 4,
        explain: 'The counting law is A = εbc, and because ε varies with wavelength it is read at the λmax where ε is largest and steadiest — then c = A/(εb) — option E. Option A weighs the wrong thing: the lamp’s output is not the sample’s absorption. Option B stops at raw transmission, which is not concentration until the logarithm and the law are applied. Option C ignores that ε changes with wavelength, so a shoulder reading is dishonest. Option D divides two addresses and gets no concentration at all — the law wants absorbance, not the peak’s wavelength.' },
    ] },
  ],
}

export const lessonFphys1005: Lesson = {
  id: 'pchem-inorganic-characterisation-census',
  number: '10.5',
  title: 'The Characterisation Census',
  concepts: [
    'the census idea: one sample, ten instrument families, ten partial ledgers — characterisation is matching the question to the bench',
    'IR reads functional groups: O–H 3200–3600 cm⁻¹ and C=O 1650–1750 cm⁻¹',
    'Raman reads scattered light — Rayleigh unchanged, Stokes red-shifted, anti-Stokes blue-shifted — and mutual exclusion pairs it with IR in centrosymmetric CO₂',
    'NMR chemical shift δ in ppm with TMS at 0; EPR hears unpaired electrons at g 2.0023; Mössbauer names iron through the recoil-free ⁵⁷Fe gamma at 14.4 keV',
    'UV-vis reads d–d transitions and intense charge-transfer bands; NQR hears self-tuned quadrupole nuclei (I > ½), ³⁵Cl in chlorides, no magnet needed',
    'MS weighs m/z — molecular ion plus fragments — with isotope fingerprints: Cl 3 : 1, Br 1 : 1',
    'XPS core binding energies name surface oxidation states; SEM reads surfaces, TEM reads the lattice — and the decision table turns ten families into one workflow',
  ],
  objectives: [
    'Recite the ten-family census — IR, Raman, NMR, EPR, Mössbauer, UV-vis, NQR, MS, electron spectroscopy, microscopy — and pair each family with its one-word read from the census wheel.',
    'Quote each family’s witness number cold: O–H 3200–3600 and C=O 1650–1750 cm⁻¹; TMS at δ 0; g 2.0023; 14.4 keV; ³⁵Cl; m/z; Cl 3 : 1 and Br 1 : 1.',
    'Walk the Raman panel: name the Rayleigh, Stokes and anti-Stokes lines, and apply mutual exclusion to centrosymmetric CO₂.',
    'Compute the chlorine isotope fingerprint exactly — 75.8 ÷ 24.2 = 3.13 ≈ 3 : 1 — and set it against bromine’s 1 : 1 pair.',
    'Use the decision table and the flowchart to route an unknown through the census as a workflow, choosing the right bench for each clue.',
  ],
  prerequisites: ['pchem-electronic-preview'],
  sources: ['csir-net-chemical-sciences', 'pavia-intro-spectroscopy', 'libretexts-spectroscopy-modules'],
  blocks: [
    { kind: 'para', text: 'When you feel unwell, you do not hand the doctor a single number and call it a diagnosis. The doctor works a battery. The pulse is counted first — one cheap reading of one signal. Then the X-ray looks at bones that no pulse can name. Then the blood panel counts what the blood carries, chemical by chemical. Same patient, three tests, three different ledgers. Each test eavesdrops on one system of the body and reports only that system. No single test could carry the whole diagnosis on its own. The real skill of medicine is quieter than the machines. It is knowing which test answers which question, and reading the answers together before saying the word you came for.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-10-5-lab.webp', alt: 'an optical bench of glass prisms, mounted lenses and clean sample cuvettes arranged on soft felt pads in warm light', caption: 'the glassware of the trade — prisms, lenses and cuvettes; every instrument ahead begins with light bent, split or held in glass.' },
    { kind: 'para', text: 'The hall in the photograph is the census made solid. The tall cylinder is a superconducting magnet — a magnet chilled so deep that its current never fades, the beating heart of the NMR bench. The long benches carry spectrometers — machines that split, sort and count light or particles, one ledger per bench. Each bench asks the sample a different question, and each question has a different answer sheet. Nothing in this room is redundant. Every machine hears a story the others cannot hear, and the room only works when the reports come home together. Walk the hall with us, and the exam’s feared “which technique, and why?” becomes a walk you have already taken.' },
    { kind: 'heading', text: 'Why One Machine Never Suffices' },
    { kind: 'para', text: 'Why can no single instrument do the whole job? Because a sample is not one story. It is a bundle of stories wearing one label. Shine infrared light through it and you hear bonds stretching — the functional-group gossip. Bounce light off it and a faint scattered glow reports the symmetric bonds that infrared never sees. Sit it in a magnetic field and its nuclear spins start to sing. Put an iron nucleus under a gamma beam and the iron names its own state. Crash the molecule into fragments and the wreckage weighs it. Sweep a fine beam across its surface and you see where it lives. Every ledger is honest, but every ledger is partial. The census exists because the truth needs several witnesses.' },
    { kind: 'para', text: 'Chemists call this whole game characterisation — the craft of naming an unknown from the evidence it gives off. The word is a mouthful, so gloss it early: characterisation is diagnosis for matter. And the exam world compresses the whole craft into one famous line. The CSIR-NET syllabus carries an item that simply lists ten families — IR, Raman, NMR, EPR, Mössbauer, UV-vis, NQR, mass spectrometry, electron spectroscopy, and the microscopic techniques. Ten names, one line. That line is this lesson’s spine. Each family below gets four things: a name and a gloss, a one-word read, one witness number to quote, and one “reach for it when” line. Quote only the numbers the census gives you — each one is pinned to its family like a key to its lock.' },
    { kind: 'para', text: 'Hold one rule as you walk the hall: a witness number is a hook, not a lecture. You are not learning to run a Mössbauer spectrometer in an afternoon. You are learning that Mössbauer hooks to iron, to a 14.4 keV gamma, and to two readings called the isomer shift and the quadrupole splitting. When an exam question says “an iron compound of unknown state”, the hooks fire, the bench is named, and the marks are yours. Breadth with witnesses — that is the whole method. Depth belongs to later books. The census keeps its promise small, and keeps it exactly.' },
    { kind: 'heading', text: 'The Census Wheel: Ten Families, Ten Reads' },
    { kind: 'para', text: 'The first figure lays the census out as a grid: ten tiles, five across and two down — the exam line drawn as a floor plan. Read every tile the same way, top to bottom. The family’s name sits on top. Below it rides the one-word read: groups, scatter, spins, electrons, iron, colors, gradient, mass, surfaces, seeing. Under the read sits the family’s witness — the number you quote the moment you name this bench in an answer. The warm tiles carry the light-driven families. The pale tiles carry the field-and-particle ones. The order is the exam’s own order, and it will be our walking order too.' },
    { kind: 'figure', caption: 'the census wheel as a grid of ten tiles — each family with its one-word read and its witness number.', svg: fphys10O(680, 380, 'The census wheel: ten tiles in two rows, each tile naming a spectroscopy family, the one-word thing it reads, and its witness number, from IR groups to SEM and TEM seeing', [
      t10o(340, 26, 'the census wheel — ten families, ten reads, ten witnesses', 15, f10O.ink, 'middle', '700'),
      b10o(40, 44, 118, 132, f10O.green, f10O.green, 8), t10op(99, 70, 'IR', 12.5, f10O.white, 'middle', '700'), t10op(99, 98, 'groups', 14, f10O.white, 'middle', '700'), t10op(99, 126, 'O–H 3200–3600', 10.5, f10O.white, 'middle', '700'), t10op(99, 144, 'C=O 1650–1750', 10.5, f10O.white, 'middle', '700'),
      b10o(167, 44, 118, 132, f10O.teal, f10O.teal, 8), t10op(226, 70, 'Raman', 12.5, f10O.white, 'middle', '700'), t10op(226, 98, 'scatter', 14, f10O.white, 'middle', '700'), t10op(226, 126, 'Stokes red-shifted', 10.5, f10O.white, 'middle', '700'), t10op(226, 144, 'anti-Stokes blue', 10.5, f10O.white, 'middle', '700'),
      b10o(294, 44, 118, 132, f10O.amber, f10O.amber, 8), t10op(353, 70, 'NMR', 12.5, f10O.white, 'middle', '700'), t10op(353, 98, 'spins', 14, f10O.white, 'middle', '700'), t10op(353, 126, 'δ in ppm', 10.5, f10O.white, 'middle', '700'), t10op(353, 144, 'TMS at 0', 10.5, f10O.white, 'middle', '700'),
      b10o(421, 44, 118, 132, f10O.orange, f10O.orange, 8), t10op(480, 70, 'EPR', 12.5, f10O.white, 'middle', '700'), t10op(480, 98, 'electrons', 14, f10O.white, 'middle', '700'), t10op(480, 126, 'g = 2.0023', 10.5, f10O.white, 'middle', '700'), t10op(480, 144, 'unpaired only', 10.5, f10O.white, 'middle', '700'),
      b10o(548, 44, 118, 132, f10O.red, f10O.red, 8), t10op(607, 70, 'Mössbauer', 12.5, f10O.white, 'middle', '700'), t10op(607, 98, 'iron', 14, f10O.white, 'middle', '700'), t10op(607, 126, '⁵⁷Fe 14.4 keV', 10.5, f10O.white, 'middle', '700'), t10op(607, 144, 'recoil-free', 10.5, f10O.white, 'middle', '700'),
      b10o(40, 190, 118, 132, f10O.panel, f10O.mid, 8), t10o(99, 216, 'UV-vis', 12.5, f10O.ink, 'middle', '700'), t10o(99, 244, 'colors', 14, f10O.ink, 'middle', '700'), t10o(99, 272, 'd–d bands', 10.5, f10O.tealInk, 'middle', '700'), t10o(99, 290, 'charge-transfer', 10.5, f10O.tealInk, 'middle', '700'),
      b10o(167, 190, 118, 132, f10O.panel2, f10O.tealInk, 8), t10o(226, 216, 'NQR', 12.5, f10O.ink, 'middle', '700'), t10o(226, 244, 'gradient', 14, f10O.ink, 'middle', '700'), t10o(226, 272, 'I > ½ nuclei', 10.5, f10O.tealInk, 'middle', '700'), t10o(226, 290, '³⁵Cl, no magnet', 10.5, f10O.tealInk, 'middle', '700'),
      b10o(294, 190, 118, 132, f10O.faint, f10O.tealInk, 8), t10o(353, 216, 'MS', 12.5, f10O.ink, 'middle', '700'), t10o(353, 244, 'mass', 14, f10O.ink, 'middle', '700'), t10o(353, 272, 'm/z peaks', 10.5, f10O.tealInk, 'middle', '700'), t10o(353, 290, 'Cl 3 : 1 · Br 1 : 1', 10.5, f10O.tealInk, 'middle', '700'),
      b10o(421, 190, 118, 132, f10O.panel, f10O.amber, 8), t10o(480, 216, 'XPS', 12.5, f10O.ink, 'middle', '700'), t10o(480, 244, 'surfaces', 14, f10O.ink, 'middle', '700'), t10o(480, 272, 'core binding', 10.5, f10O.tealInk, 'middle', '700'), t10o(480, 290, 'energies, eV', 10.5, f10O.tealInk, 'middle', '700'),
      b10o(548, 190, 118, 132, f10O.panel2, f10O.red, 8), t10o(607, 216, 'SEM · TEM', 12.5, f10O.ink, 'middle', '700'), t10o(607, 244, 'seeing', 14, f10O.ink, 'middle', '700'), t10o(607, 272, 'SEM: surface', 10.5, f10O.tealInk, 'middle', '700'), t10o(607, 290, 'TEM: lattice', 10.5, f10O.tealInk, 'middle', '700'),
      b10o(40, 336, 600, 34, f10O.panel, f10O.teal, 8),
      t10o(340, 358, 'one sample, ten ledgers — match the question to the family, then quote its witness', 12, f10O.ink, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'The wheel also teaches a quieter habit: read a tile as a job advert, not a textbook chapter. Each family is hired for one skill, and the skill is written right on the tile. IR is hired to name groups. Raman is hired to catch the symmetric bonds that IR waves past. NMR is hired to count places. EPR is hired to find the lonely electrons. Mössbauer is hired whenever iron is the accused. UV-vis is hired for color. NQR is hired for dry chlorides and works with no magnet in the room. MS is hired to weigh. XPS is hired to read the surface’s oxidation state. And the microscopes are hired to see. Match the clue to the job advert, and the census stops being ten chapters and becomes one decision.' },
    { kind: 'heading', text: 'IR and Raman: The Vibration Twins' },
    { kind: 'para', text: 'Start with the family you have already half-met. Seat 10.3 taught you that bonds are balls on springs, and that infrared light is drunk only when the drinking changes a dipole. Infrared spectroscopy — IR, the oldest workhorse of the hall — turns that rule into a group detector. A functional group is the reactive cluster bolted onto a molecule’s skeleton: the O–H of an alcohol, the C=O of a ketone. Each cluster stretches and bends at its own favorite wavenumber, so the IR spectrum reads like a guest list. The pinned witnesses: an O–H stretch lands between 3200 and 3600 cm⁻¹ — broad and thirsty, often soaked in hydrogen bonding. A C=O stretch lands between 1650 and 1750 cm⁻¹ — sharp, loud, and hard to miss. Reach for IR first, always, when the question smells of “does my molecule own this group?”' },
    { kind: 'para', text: 'Beside IR stands its scattered-light sibling. Most photons that meet a sample bounce straight back, their energy unchanged. But a tiny fraction comes home changed — richer or poorer by exactly one vibration. That changed fraction is Raman scattering, and the size of the change is the Raman shift. Three lines tell the whole story, and the next figure draws all three. The Rayleigh line is the unchanged crowd, sitting at zero shift. The Stokes line is red-shifted — it paid a vibration for its passage and carries less energy away. The anti-Stokes line is blue-shifted — it started from a vibration already awake and returns richer than it arrived. Symmetric bonds and nonpolar bonds, the very ones IR ignores, shine here. Raman is the twin that sees what IR cannot.' },
    { kind: 'callout', tone: 'definition', title: 'The Raman shift, defined', text: 'The RAMAN SHIFT is the difference in wavenumber between a scattered photon and the incident photon, quoted in cm⁻¹. Rayleigh scattering carries zero shift — the photon returns with its energy unchanged. Stokes lines carry a positive shift: the photon paid one vibration of energy and returns red-shifted, poorer. Anti-Stokes lines carry a negative shift: the photon left from a vibration already awake and returns blue-shifted, richer. In five-year-old words: nearly all the light bounces home the same color it came in. A few photons come home one note richer or one note poorer. That note — the shift — is the molecule telling you which spring it owns.' },
    { kind: 'para', text: 'Now the law that stitches the twins together. Some molecules own a centre of symmetry — a point you can stand on and flip the entire molecule onto itself, atom for atom. Carbon dioxide is the classic: O=C=O, dead straight, dead symmetric, the exam’s favorite example. For such centrosymmetric molecules the census carries a beautiful rule called mutual exclusion: no vibration is active in both IR and Raman — ever. What IR drinks, Raman refuses. What Raman sees, IR misses. The two spectra are not rivals; they are complementary witnesses, and between them they catch every vibration of the molecule exactly once. That is why a careful identification often runs both twins on the same sample. And an IR-silent band is an invitation to try Raman before you panic.' },
    { kind: 'figure', caption: 'the Raman panel: one color of light in; three lines back — Rayleigh unchanged, Stokes red-shifted, anti-Stokes blue-shifted.', svg: fphys10O(680, 390, 'The Raman panel: a laser color of light arriving at a sample dot on the left, and on the right a spectral baseline with three lines — faint teal anti-Stokes blue-shifted left of the tall amber Rayleigh unchanged at zero, and red Stokes red-shifted to the right', [
      t10o(340, 26, 'the Raman panel — what comes back from the sample', 15, f10O.ink, 'middle', '700'),
      b10o(40, 48, 270, 254, f10O.white, f10O.sep, 8),
      t10o(175, 76, 'one color of light in', 13, f10O.tealInk, 'middle', '700'),
      a10o(66, 160, 146, 160, f10O.amber, 3),
      d10o(166, 160, f10O.orange, 8),
      t10o(166, 196, 'the sample', 11, f10O.ink, 'middle'),
      t10o(175, 244, 'photons arrive at one tight energy', 10.5, f10O.mid, 'middle'),
      t10o(175, 266, 'most bounce home unchanged', 10.5, f10O.tealInk, 'middle'),
      b10o(330, 48, 310, 254, f10O.white, f10O.sep, 8),
      t10o(485, 76, 'what comes back — three lines', 13, f10O.tealInk, 'middle', '700'),
      l10o(365, 232, 615, 232, f10O.ink, 1.8),
      l10o(415, 232, 415, 120, f10O.teal, 3), t10o(415, 252, 'anti-Stokes', 11, f10O.tealInk, 'middle', '700'), t10o(415, 268, 'blue-shifted', 10, f10O.tealInk, 'middle'),
      l10o(490, 232, 490, 96, f10O.amber, 3), t10o(490, 252, 'Rayleigh', 11, f10O.amber, 'middle', '700'), t10o(490, 268, 'unchanged', 10, f10O.amber, 'middle'),
      l10o(565, 232, 565, 150, f10O.red, 3), t10o(565, 252, 'Stokes', 11, f10O.red, 'middle', '700'), t10o(565, 268, 'red-shifted', 10, f10O.red, 'middle'),
      t10o(490, 90, 'anti-Stokes is fainter — it needs an already-awake vibration', 10, f10O.mid, 'middle'),
      b10o(40, 322, 600, 52, f10O.panel, f10O.teal, 8),
      t10o(340, 344, 'mutual exclusion: in centrosymmetric molecules like CO₂ the twins never share a band', 12.5, f10O.ink, 'middle', '700'),
      t10o(340, 364, 'what IR drinks, Raman refuses — and what Raman sees, IR misses', 12, f10O.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The second figure draws the twin law twice over. On the left, one tight color of light arrives at the sample — the laser line, one energy only. On the right, three lines come back. The tall middle line is Rayleigh: unchanged, sitting at zero shift, carrying most of the light. To its left sits anti-Stokes, blue-shifted and fainter, because it needs a vibration that heat has already woken. To its right sits Stokes, red-shifted, the working line of most Raman measurements. Beneath the panel runs the verdict strip: in a centrosymmetric molecule like CO₂, these Raman lines and the IR bands never overlap. Mutual exclusion holds, and the twins split the vibrations between them without sharing a single one.' },
    { kind: 'heading', text: 'The Spin Readers: NMR, EPR, Mössbauer' },
    { kind: 'para', text: 'Leave the light benches and walk to the tall magnet in the photograph. Inside that superconducting cylinder, NMR — nuclear magnetic resonance — runs its clinic. Some nuclei are tiny magnets: they carry spin. In a huge external field those spins line up like compass needles, and they drink radio photons at frequencies set by their electronic neighborhood. The reading is the chemical shift, δ, quoted in ppm — parts per million — with the reference TMS pinned at zero. Every distinct hydrogen reports its own line, and so does every distinct carbon. That list of lines is the address book of the skeleton. Reach for NMR when the question is “which hydrogens, how many, living where?” — the one bench that counts places, not just groups.' },
    { kind: 'callout', tone: 'definition', title: 'The chemical shift, defined', text: 'The CHEMICAL SHIFT δ of a nucleus is the position of its NMR resonance relative to the reference TMS. It is expressed in ppm — parts per million of the spectrometer’s operating frequency. TMS — tetramethylsilane — is pinned at δ = 0 by convention, and every distinct nuclear neighborhood reports its own δ value. In five-year-old words: put the sample in a big magnet and every proton sings at almost the same pitch — but not exactly. We report the tiny difference from TMS’s zero in small friendly ppm numbers. The list of numbers is the address book.' },
    { kind: 'para', text: 'The next bench listens to a different spinner. NMR hears nuclei; EPR — electron paramagnetic resonance — hears unpaired electrons. The rule is brutal and clean: paired spins cancel each other and stay silent, so an all-paired sample is EPR-invisible, whatever else it does. Anything carrying a lonely electron sings. Free radicals sing. Transition-metal ions with unpaired d electrons sing — Mn²⁺ and Cu²⁺ are the register’s named singers. The reading is the g-value — a pure number that anchors the magnetic character of the spin. The free electron sits at g = 2.0023, the anchor of the whole register. Reach for EPR the moment a question whispers “unpaired electron?” — radicals and metal ions have nowhere to hide from it.' },
    { kind: 'para', text: 'One more spin bench, and this one is fussy about its element. Mössbauer spectroscopy fires gamma photons from a radioactive source into a solid and catches them in a matching nucleus — without recoil. Recoil-free is the magic phrase. The emitting and absorbing nuclei sit locked in crystal lattices, so no backward kick steals energy. The gamma line stays razor sharp. The workhorse is iron’s own isotope: the ⁵⁷Fe gamma at 14.4 keV. Two readings fall out of one spectrum. The isomer shift is how far the line sits from its zero. It reports the electron density at the nucleus — and so names the oxidation state. The quadrupole splitting is the line pulled apart in two. It reports the electric-field gradient around the nucleus — and so the symmetry and spin state. Reach for Mössbauer when iron is the question and the answer must come without dissolving the crystal.' },
    { kind: 'para', text: 'Stand back from the three spin benches for one breath, because together they form a neat little ladder of listeners. NMR hears nuclei that carry spin, and it wants the biggest magnet in the hall. EPR hears the electrons’ own spin, and only when one electron is left alone. Mössbauer hears a chosen nucleus through a gamma photon, and only in a solid. Three benches, three spinners, three completely different dials — and none of them overlaps another. When an exam question hands you a spinner — a nucleus, an electron, an isotope — walk this ladder first and the bench picks itself.' },
    { kind: 'heading', text: 'Colors, Gradients, and Mass: UV-vis, NQR, MS' },
    { kind: 'para', text: 'Back to the light hall for the colorful family. Seat 10.4 taught you that UV-vis photons jump electrons between orbitals. In a metal complex the d orbitals sit split apart by the surrounding ligands. An electron hopping between two of those d levels — a d–d transition — drinks a visible photon. That drink is why complexes wear colors at all: the survivor of the drink is what your eye receives. Alongside ride the charge-transfer bands — an electron leaping wholesale from ligand to metal, or the reverse. Those leaps are enormous, so charge-transfer bands are intense, far louder than the modest d–d drinks. Reach for UV-vis when the sample is colored, or when you need a cheap, sensitive count of how much of it is there.' },
    { kind: 'para', text: 'The strangest bench in the hall needs no magnet at all. Some nuclei are lopsided: a nucleus with spin I greater than one half carries an uneven nuclear charge — a quadrupole nucleus. Such a nucleus tunes itself, inside the electric-field gradient of its own surroundings, to a frequency that no external field sets. That self-tuned listening is NQR — nuclear quadrupole resonance — the census’s magnet-free family. Its named witness is ³⁵Cl in chlorides. The chlorine nucleus reports the bonding it lives in — dry solid, no magnet in the room. Reach for NQR when the sample is a chloride solid and the question is what environment that chlorine actually sits in.' },
    { kind: 'para', text: 'The heaviest bench does not listen at all — it weighs. Mass spectrometry charges a molecule, flings it down a vacuum track, and reads its mass-to-charge ratio, written m/z. Two kinds of peak come back. The molecular ion is the whole molecule, charged and counted — the mass itself. The fragments are the crumbs of its breaking, and their pattern is a structural clue. But MS hands you one gift no other bench can: the isotope fingerprint. Chlorine’s two flavors, ³⁵Cl and ³⁷Cl, walk the world as 75.8 and 24.2 parts in every hundred. So one chlorine in a molecule splits its molecular-ion peak into a pair standing 3 : 1. Bromine’s flavors come almost even, so its pair stands 1 : 1. Reach for MS when you need the mass — and let the fingerprint name the halogen for free.' },
    { kind: 'figure', caption: 'the isotope fingerprint as twin bar pairs: one chlorine reads M : M+2 = 3 : 1, one bromine reads 1 : 1.', svg: fphys10O(680, 384, 'The isotope fingerprint: two mini mass spectra side by side, the chlorine panel with an M bar three times the height of its M+2 bar and the 75.8 to 24.2 note above, the bromine panel with two equal bars, and a verdict strip naming both stamps', [
      t10o(340, 26, 'the isotope fingerprint — the M and M+2 pair names the halogen', 15, f10O.ink, 'middle', '700'),
      b10o(40, 48, 290, 240, f10O.white, f10O.sep, 8),
      t10o(185, 74, 'one chlorine — Cl 3 : 1', 13, f10O.amber, 'middle', '700'),
      t10o(185, 98, '³⁵Cl 75.8 · ³⁷Cl 24.2', 11, f10O.tealInk, 'middle', '700'),
      t10o(185, 116, 'parts in every 100', 10, f10O.mid, 'middle'),
      l10o(70, 240, 300, 240, f10O.ink, 1.8),
      b10o(110, 132, 60, 108, f10O.amber, f10O.amber, 4), t10o(140, 126, '3', 12, f10O.ink, 'middle', '700'),
      b10o(210, 204, 60, 36, f10O.amber, f10O.amber, 4), t10o(240, 198, '1', 12, f10O.ink, 'middle', '700'),
      t10o(140, 258, 'M', 11.5, f10O.ink, 'middle', '700'), t10o(240, 258, 'M+2', 11.5, f10O.ink, 'middle', '700'),
      a10o(70, 274, 295, 274, f10O.ink, 1.5), t10o(185, 286, 'm/z →', 10, f10O.ink, 'middle'),
      b10o(350, 48, 290, 240, f10O.white, f10O.sep, 8),
      t10o(495, 74, 'one bromine — Br 1 : 1', 13, f10O.red, 'middle', '700'),
      t10o(495, 98, 'two flavors, nearly even shares', 11, f10O.tealInk, 'middle', '700'),
      t10o(495, 116, 'so the pair stands equal', 10, f10O.mid, 'middle'),
      l10o(380, 240, 610, 240, f10O.ink, 1.8),
      b10o(420, 180, 60, 60, f10O.red, f10O.red, 4), t10o(450, 174, '1', 12, f10O.ink, 'middle', '700'),
      b10o(520, 180, 60, 60, f10O.red, f10O.red, 4), t10o(550, 174, '1', 12, f10O.ink, 'middle', '700'),
      t10o(450, 258, 'M', 11.5, f10O.ink, 'middle', '700'), t10o(550, 258, 'M+2', 11.5, f10O.ink, 'middle', '700'),
      a10o(380, 274, 605, 274, f10O.ink, 1.5), t10o(495, 286, 'm/z →', 10, f10O.ink, 'middle'),
      b10o(40, 312, 600, 56, f10O.panel, f10O.amber, 8),
      t10o(340, 334, 'the pair sits two mass units apart; the height ratio names the halogen', 12.5, f10O.ink, 'middle', '700'),
      t10o(340, 356, 'chlorine 3 : 1 — bromine 1 : 1 — the isotope fingerprint', 12, f10O.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The third figure draws the fingerprint as twin bar pairs on a shared m/z scale. In the chlorine panel the M bar towers three units tall. The M+2 bar, two mass units up, stands one unit — the 3 : 1 stamp, born from 75.8 against 24.2. In the bromine panel the two bars stand equal — the 1 : 1 stamp. Notice what the figure teaches without saying it: the fingerprint is free. You did not run a special isotope experiment. The halogen announced itself inside an ordinary mass spectrum. Read the pair, quote the ratio, name the atom — that is the census habit in one glance.' },
    { kind: 'heading', text: 'Surfaces and Sight: XPS and the Microscopes' },
    { kind: 'para', text: 'Two benches remain, and they answer questions the others cannot even ask. First, the electron bench. Electron spectroscopy — XPS, also called ESCA — measures the binding energy. That is the energy needed to tear a core electron clean out of its atom, quoted in electronvolts. Core electrons sit deep, hugging the nucleus, and their binding energy shifts slightly when the atom’s net charge changes. A more positive atom holds its core electrons tighter, and the eV number climbs. So the binding energy names the oxidation state at the surface — the same metal at two states reports two different eV addresses. Reach for XPS when the question is “which oxidation state lives at the surface?”' },
    { kind: 'callout', tone: 'definition', title: 'The core binding energy, defined', text: 'The CORE BINDING ENERGY of an atom is the energy required to remove one of its inner-shell electrons completely. X-ray photoelectron spectroscopy (XPS, also called ESCA) measures it in electronvolts. Because core electrons feel the atom’s net charge, the binding energy shifts measurably between oxidation states. The eV address names the state sitting at the surface. In five-year-old words: an atom holds its innermost electrons like a fist holds marbles. A more positively charged atom squeezes harder. Measuring the squeeze — in eV — tells you which atom-state you are holding.' },
    { kind: 'para', text: 'Last bench, and the most human: the seeing register. The scanning electron microscope — SEM — sweeps a fine beam across a surface and reads the electrons that bounce back. It reports surface topology: the hills, the grains, the cracks, what the outside of the sample looks like. The transmission electron microscope — TEM — fires its beam through a thin slice instead and reads what survives the crossing. It reports the lattice itself: the planes of atoms, the crystal’s inner architecture, down to the lattice scale where chemistry becomes geometry. SEM is the skin camera. TEM is the bone scanner. Reach for the microscopes when the question is not “what is it?” but “what does it look like?”' },
    { kind: 'heading', text: 'The Decision Table: An Unknown Arrives' },
    { kind: 'para', text: 'Every family now has its name, its read, its witness, and its “reach for it when” line. Fold all ten into one table — the exam’s favorite format and the working lab’s habit. Read the left column as the clue your unknown shows you. The middle column names the bench you walk to. The right column carries the witness you quote when you arrive. Run the table top to bottom and you have rehearsed every “which technique?” question the census can pose.' },
    { kind: 'table', caption: 'the decision table — the clue your unknown shows, the bench you walk to, and the witness you quote on arrival', head: ['the unknown shows…', 'ask…', 'the witness you quote'], rows: [
      ['a broad band at 3200–3600 or a sharp band at 1650–1750 cm⁻¹', 'IR', 'functional groups: O–H 3200–3600, C=O 1650–1750 cm⁻¹'],
      ['a symmetric, nonpolar bond that IR refuses to see', 'Raman', 'scattered light: Rayleigh unchanged, Stokes red-shifted, anti-Stokes blue-shifted'],
      ['a straight, centrosymmetric molecule such as CO₂', 'IR + Raman', 'mutual exclusion — the twins split every vibration, no band shared'],
      ['hydrogens or carbons to count and place', 'NMR', 'chemical shift δ in ppm, TMS pinned at 0'],
      ['a hint of unpaired spin — radicals, Mn²⁺, Cu²⁺', 'EPR', 'unpaired electrons only, g 2.0023 for the free electron'],
      ['an iron compound of unknown state', 'Mössbauer', '⁵⁷Fe 14.4 keV recoil-free; isomer shift + quadrupole splitting'],
      ['a colored metal complex', 'UV-vis', 'd–d transitions make the color; charge-transfer bands make it intense'],
      ['a dry chloride solid and no magnet wanted', 'NQR', 'quadrupole nuclei, I > ½, self-tuned; ³⁵Cl in chlorides'],
      ['a mass to weigh, a halogen to name', 'MS', 'm/z — molecular ion + fragments; isotope fingerprints Cl 3 : 1, Br 1 : 1'],
      ['which oxidation state sits at the surface', 'electron spectroscopy (XPS)', 'core binding energies in eV name the oxidation state'],
      ['what the outside or the lattice looks like', 'microscopy', 'SEM surface topology; TEM lattice scale'],
    ] },
    { kind: 'para', text: 'Notice the table’s quiet honesty: one clue often lights up two rows, and that is not a flaw but the design. The census is not ten strangers in a room; it is one team with overlapping turf. IR and Raman split the vibrations between them. NMR and EPR split the spins. MS alone names masses and halogens; XPS alone names surface states. And in an exam answer, naming the bench AND its witness is what separates a mark from a shrug. “IR, because the C=O window at 1650–1750 cm⁻¹ would show” scores. “IR” alone does not.' },
    { kind: 'figure', caption: 'the decision flowchart: an unknown arrives and its clues route it to the bench that answers — the census as a workflow.', svg: fphys10O(680, 470, 'The decision flowchart: a start pill reading an unknown arrives, fanning to ten numbered cells, each carrying a question about the unknown and an arrow to a named instrument pill from IR to SEM and TEM', [
      t10o(340, 24, 'the census flowchart — the clues choose the bench', 15, f10O.ink, 'middle', '700'),
      b10o(250, 40, 180, 30, f10O.teal, f10O.teal, 15),
      t10op(340, 60, 'an unknown arrives', 12.5, f10O.white, 'middle', '700'),
      a10o(300, 70, 190, 92, f10O.ink, 1.8), a10o(380, 70, 490, 92, f10O.ink, 1.8),
      b10o(40, 96, 290, 54, f10O.white, f10O.sep, 8), c10o(58, 114, 12, f10O.paper, f10O.ink, 1.5), t10o(58, 118, '1', 11, f10O.ink, 'middle', '700'), t10o(78, 112, 'bands smell of O–H', 10.5, f10O.ink, 'start'), t10o(78, 128, 'or C=O groups?', 10.5, f10O.mid, 'start'), a10o(196, 123, 214, 123, f10O.ink, 1.5), b10o(218, 110, 100, 26, f10O.green, f10O.green, 13), t10op(268, 127, 'IR', 11.5, f10O.white, 'middle', '700'),
      b10o(40, 160, 290, 54, f10O.white, f10O.sep, 8), c10o(58, 178, 12, f10O.paper, f10O.ink, 1.5), t10o(58, 182, '2', 11, f10O.ink, 'middle', '700'), t10o(78, 176, 'a symmetric bond', 10.5, f10O.ink, 'start'), t10o(78, 192, 'that IR misses?', 10.5, f10O.mid, 'start'), a10o(196, 187, 214, 187, f10O.ink, 1.5), b10o(218, 174, 100, 26, f10O.teal, f10O.teal, 13), t10op(268, 191, 'Raman', 11.5, f10O.white, 'middle', '700'),
      b10o(40, 224, 290, 54, f10O.white, f10O.sep, 8), c10o(58, 242, 12, f10O.paper, f10O.ink, 1.5), t10o(58, 246, '3', 11, f10O.ink, 'middle', '700'), t10o(78, 240, 'count the H and C', 10.5, f10O.ink, 'start'), t10o(78, 256, 'addresses?', 10.5, f10O.mid, 'start'), a10o(196, 251, 214, 251, f10O.ink, 1.5), b10o(218, 238, 100, 26, f10O.amber, f10O.amber, 13), t10op(268, 255, 'NMR', 11.5, f10O.white, 'middle', '700'),
      b10o(40, 288, 290, 54, f10O.white, f10O.sep, 8), c10o(58, 306, 12, f10O.paper, f10O.ink, 1.5), t10o(58, 310, '4', 11, f10O.ink, 'middle', '700'), t10o(78, 304, 'an unpaired spin', 10.5, f10O.ink, 'start'), t10o(78, 320, 'suspected?', 10.5, f10O.mid, 'start'), a10o(196, 315, 214, 315, f10O.ink, 1.5), b10o(218, 302, 100, 26, f10O.orange, f10O.orange, 13), t10op(268, 319, 'EPR', 11.5, f10O.white, 'middle', '700'),
      b10o(40, 352, 290, 54, f10O.white, f10O.sep, 8), c10o(58, 370, 12, f10O.paper, f10O.ink, 1.5), t10o(58, 374, '5', 11, f10O.ink, 'middle', '700'), t10o(78, 368, 'iron in the', 10.5, f10O.ink, 'start'), t10o(78, 384, 'sample?', 10.5, f10O.mid, 'start'), a10o(196, 379, 214, 379, f10O.ink, 1.5), b10o(218, 366, 100, 26, f10O.red, f10O.red, 13), t10op(268, 383, 'Mössbauer', 11.5, f10O.white, 'middle', '700'),
      b10o(350, 96, 290, 54, f10O.white, f10O.sep, 8), c10o(368, 114, 12, f10O.paper, f10O.ink, 1.5), t10o(368, 118, '6', 11, f10O.ink, 'middle', '700'), t10o(388, 112, 'a colored metal', 10.5, f10O.ink, 'start'), t10o(388, 128, 'complex?', 10.5, f10O.mid, 'start'), a10o(506, 123, 524, 123, f10O.ink, 1.5), b10o(528, 110, 100, 26, f10O.mid, f10O.mid, 13), t10op(578, 127, 'UV-vis', 11.5, f10O.white, 'middle', '700'),
      b10o(350, 160, 290, 54, f10O.white, f10O.sep, 8), c10o(368, 178, 12, f10O.paper, f10O.ink, 1.5), t10o(368, 182, '7', 11, f10O.ink, 'middle', '700'), t10o(388, 176, 'a dry chloride', 10.5, f10O.ink, 'start'), t10o(388, 192, 'solid?', 10.5, f10O.mid, 'start'), a10o(506, 187, 524, 187, f10O.ink, 1.5), b10o(528, 174, 100, 26, f10O.tealInk, f10O.tealInk, 13), t10op(578, 191, 'NQR', 11.5, f10O.white, 'middle', '700'),
      b10o(350, 224, 290, 54, f10O.white, f10O.sep, 8), c10o(368, 242, 12, f10O.paper, f10O.ink, 1.5), t10o(368, 246, '8', 11, f10O.ink, 'middle', '700'), t10o(388, 240, 'weigh it, name', 10.5, f10O.ink, 'start'), t10o(388, 256, 'the halogens?', 10.5, f10O.mid, 'start'), a10o(506, 251, 524, 251, f10O.ink, 1.5), b10o(528, 238, 100, 26, f10O.amber, f10O.amber, 13), t10op(578, 255, 'MS', 11.5, f10O.white, 'middle', '700'),
      b10o(350, 288, 290, 54, f10O.white, f10O.sep, 8), c10o(368, 306, 12, f10O.paper, f10O.ink, 1.5), t10o(368, 310, '9', 11, f10O.ink, 'middle', '700'), t10o(388, 304, 'which oxidation', 10.5, f10O.ink, 'start'), t10o(388, 320, 'state at the top?', 10.5, f10O.mid, 'start'), a10o(506, 315, 524, 315, f10O.ink, 1.5), b10o(528, 302, 100, 26, f10O.teal, f10O.teal, 13), t10op(578, 319, 'XPS', 11.5, f10O.white, 'middle', '700'),
      b10o(350, 352, 290, 54, f10O.white, f10O.sep, 8), c10o(368, 370, 12, f10O.paper, f10O.ink, 1.5), t10o(368, 374, '10', 11, f10O.ink, 'middle', '700'), t10o(388, 368, 'what does it look', 10.5, f10O.ink, 'start'), t10o(388, 384, 'like, up close?', 10.5, f10O.mid, 'start'), a10o(506, 379, 524, 379, f10O.ink, 1.5), b10o(528, 366, 100, 26, f10O.green, f10O.green, 13), t10op(578, 383, 'SEM · TEM', 11.5, f10O.white, 'middle', '700'),
      b10o(40, 414, 600, 42, f10O.panel, f10O.teal, 8),
      t10o(340, 432, 'the census is a workflow — one sample often meets three benches or more', 12.5, f10O.ink, 'middle', '700'),
      t10o(340, 449, 'cheap broad questions first, specialists only when a clue calls them', 12, f10O.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The fourth figure turns the table into a flow. An unknown arrives at the top pill. Each numbered branch below is a question you ask of the clue in your hand. Each arrow lands on the bench that answers it — the badges marking the route. Follow one path: a fat band inside the C=O window routes to IR. Follow another: equal M and M+2 peaks route to MS and convict bromine at 1 : 1. The flowchart is not decoration. It is the decision table wearing shoes. Examiners draw this exact branching when they set “suggest a technique” items — you have walked the route before they ask.' },
    { kind: 'heading', text: 'The Census as a Workflow' },
    { kind: 'para', text: 'Watch the census work as one workflow, because real identification never rests on one bench. A vial arrives, colorless and silent. IR first: a sharp band inside 1650–1750 cm⁻¹ — a C=O lives here. MS next: a clean molecular ion, and its M, M+2 pair stands tall-then-short at 3 : 1 — one chlorine, announced free of charge. NMR third: the address book counts four hydrogens in one neighborhood and none anywhere else. UV-vis, glanced at in passing: nothing colored, no d–d story to tell. The reports agree, and the sample is named without a single argument. Cheap, broad questions first. Specialists only when a clue calls them. And the verdict is whatever the witnesses agree on.' },
    { kind: 'para', text: 'Why does order matter so much in the workflow? Because benches cost different things. IR is cheap, fast, and non-destructive — the pulse check of the hall, and it usually points the search. MS is cheap enough to run early too, and it pays double: a mass and a halogen name in one spectrum. NMR takes more sample and more time, so it earns its slot once the group clues are known. The specialists — EPR, Mössbauer, NQR, XPS — wait until a clue calls them, because each answers one narrow question superbly. And nothing in the census destroys the sample on the way through, so the same vial can visit bench after bench until the witnesses agree. That is the craft the exam line hides: not ten machines, but one sensible queue.' },
    { kind: 'para', text: 'And keep the census’s boundaries honest, because every family goes quiet outside its own question. EPR cannot hear paired electrons, however loud the sample shouts. NQR needs a quadrupole nucleus — spin I greater than one half — or there is nothing in the sample to tune itself. Mössbauer needs the right isotope sitting in a solid, or the gamma photon finds no door to knock on. UV-vis needs something to drink its light; a fully transparent sample tells it nothing at all. The census names candidates and cross-examines witnesses; it rarely convicts on one voice alone. Two benches agreeing beat one bench shouting — in the laboratory, and in the mark scheme.' },
    { kind: 'para', text: 'Look back at the doctor one last time. The pulse was IR — quick, cheap, first through the door. The X-ray was the microscope bench, seeing structure straight. The blood panel was MS and NMR and the rest — chemistry counted, address by address. You came in with ten strange names on a syllabus line. You leave with a hall you can navigate: ten families, ten reads, ten witnesses, one decision table, one workflow. When the exam hands you an unknown now, you will not guess. You will do what the doctor does — run the battery, read the ledgers together, and say the name.' },
    { kind: 'callout', tone: 'exam', title: 'The syllabus line, verbatim', text: 'This census is a named syllabus item — the CSIR-NET Chemical Science register reads: Characterisation of inorganic compounds by IR, Raman, NMR, EPR, Mössbauer, UV-vis, NQR, MS, electron spectroscopy and microscopic techniques. Exam questions hand you a compound and a technique and ask what the witness would say — learn the ONE-sentence read of each family and its witness number, and the line answers itself.' },
    { kind: 'terms', items: [
      { term: 'Raman shift', def: 'the change in wavenumber a scattered photon carries away — zero for Rayleigh, positive and red-shifted (less energy) for Stokes, negative and blue-shifted (more energy) for anti-Stokes. One shift, one vibration.' },
      { term: 'chemical shift (δ)', def: 'a nucleus’s resonance position in ppm, measured from TMS pinned at 0 — the address book entries of NMR, one line per neighborhood.' },
      { term: 'g-value', def: 'the pure number naming a spin’s magnetic character. The free electron anchors the register at g = 2.0023; radicals and metal ions land whisker-close.' },
      { term: 'isomer shift', def: 'the Mössbauer reading of how far the 14.4 keV ⁵⁷Fe line sits from its zero — electron density at the nucleus, and therefore the oxidation state.' },
      { term: 'quadrupole splitting', def: 'the pulling apart of the Mössbauer line in an electric-field gradient — the symmetry and spin state around the nucleus, read as a doublet.' },
      { term: 'd–d transition', def: 'an electron hop between split d levels in a metal complex. It drinks a visible photon; the survivor of the drink is the color you see.' },
      { term: 'charge-transfer band', def: 'the wholesale leap of an electron from ligand to metal (or the reverse) in a complex — a huge jump, so an intense UV-vis band.' },
      { term: 'mass-to-charge (m/z)', def: 'the mass spectrometer’s reading: the ion’s mass over its charge. The molecular ion gives the mass; the fragments give the crumbs.' },
      { term: 'core binding energy', def: 'the energy to tear out a core electron, quoted in eV by XPS. It shifts with the atom’s net charge, and so names the surface oxidation state.' },
      { term: 'quadrupole nucleus', def: 'a nucleus with spin I > ½ and an uneven charge. It tunes itself in its own electric-field gradient, no magnet; ³⁵Cl in chlorides is the named witness.' },
    ] },
    { kind: 'exercises', title: 'Work the census', sets: [
      { level: 'L2', questions: [
        { q: 'A lab sends you an iron compound and its Mössbauer scan. The source is ⁵⁷Fe emitting its famous gamma, absorbed recoil-free. Name what the isomer shift reports, and what the quadrupole splitting reports. Then say why the two together name the iron’s state without dissolving the crystal.',
          solution: 'Sol. Set the census line first: Mössbauer is the iron family, and its witness is the recoil-free ⁵⁷Fe gamma at 14.4 keV. Recoil-free means the nuclei stay locked in solids, so no backward kick steals energy and the line stays sharp. Now, read the isomer shift: it reports the electron density at the nucleus, and electron density tracks oxidation state. The same iron at two states sits at two different shift positions. So, read the quadrupole splitting: the line splits when the nucleus feels an electric-field gradient. The size of the split names the symmetry and spin state around the iron. So, combine the pair: one number for the oxidation state, one for the symmetry. The crystal never dissolved, never touched — and the two readings together name the state. Hence, the isomer shift names the oxidation state and the quadrupole splitting names the field gradient — together they name the iron’s state.',
          answer: 'isomer shift → electron density → oxidation state; quadrupole splitting → field gradient → symmetry and spin state — all read off the 14.4 keV ⁵⁷Fe line',
          figures: [{ caption: 'the Mössbauer ledger: the 14.4 keV recoil-free ⁵⁷Fe gamma feeding the isomer shift and the quadrupole splitting — two readings that name iron’s state.', svg: fphys10O(640, 310, 'The Mössbauer ledger: a box for the 14.4 keV recoil-free gamma, a box for the isomer shift reporting electron density and oxidation state, a box for the quadrupole splitting reporting field gradient and symmetry, and a teal verdict strip naming the iron state', [
            t10o(320, 24, 'the Mössbauer ledger — one nucleus, two readings', 14.5, f10O.ink, 'middle', '700'),
            b10o(40, 44, 560, 44, f10O.white, f10O.sep, 6),
            t10o(320, 64, 'the gamma: ⁵⁷Fe sends 14.4 keV, recoil-free', 12.5, f10O.ink, 'middle', '700'),
            t10o(320, 80, 'the solid holds the nucleus still — no blur, a sharp line', 11, f10O.tealInk, 'middle'),
            a10o(320, 90, 320, 100, f10O.ink, 2),
            b10o(40, 104, 560, 44, f10O.white, f10O.sep, 6),
            t10o(320, 124, 'isomer shift — the line’s position moves with electron density', 12.5, f10O.ink, 'middle', '700'),
            t10o(320, 140, 'electron density at the nucleus → the oxidation state', 11, f10O.tealInk, 'middle'),
            a10o(320, 150, 320, 160, f10O.ink, 2),
            b10o(40, 164, 560, 44, f10O.white, f10O.sep, 6),
            t10o(320, 184, 'quadrupole splitting — the line splits in a field gradient', 12.5, f10O.ink, 'middle', '700'),
            t10o(320, 200, 'the split names the symmetry and spin state around the iron', 11, f10O.tealInk, 'middle'),
            a10o(320, 210, 320, 220, f10O.ink, 2),
            b10o(40, 224, 560, 44, f10O.panel, f10O.teal, 6),
            t10o(320, 244, 'two readings from one nucleus — iron’s state named, sample untouched', 12.5, f10O.ink, 'middle', '700'),
            t10o(320, 260, 'the census family that answers which iron is this', 11, f10O.tealInk, 'middle'),
          ]) }] },
        { q: 'A mass spectrum shows a molecular-ion pair: a tall peak at M, and a short one two units up at M+2, heights near three to one. The lab suspects one chlorine. Compute the ratio from the honest numbers: ³⁵Cl at 75.8 parts, ³⁷Cl at 24.2 parts in every 100. Say what the pair is telling you.',
          solution: 'Sol. Name the two peaks first: M is built from molecules holding ³⁵Cl. M+2 is built from molecules holding ³⁷Cl — two mass units heavier, one peak per flavor. Now, take the register numbers: 75.8 of every 100 chlorine atoms are ³⁵Cl, and 24.2 of every 100 are ³⁷Cl. So, divide the tall by the short: 75.8 ÷ 24.2 = 3.13, which rounds to the famous 3 : 1. So, match the fingerprint: one chlorine atom gives M : M+2 = 3 : 1. Bromine would have stood even at 1 : 1, so the pair convicts chlorine. Hence, 75.8 ÷ 24.2 = 3.13 ≈ 3 : 1 — the chlorine isotope fingerprint, computed and quoted.',
          answer: '75.8 ÷ 24.2 = 3.13 ≈ 3 : 1 — one chlorine atom; the M/M+2 pair is the chlorine fingerprint',
          figures: [{ caption: 'the chlorine walk: M and M+2 from 75.8 and 24.2 parts in a hundred — 75.8 ÷ 24.2 = 3.13 ≈ 3 : 1.', svg: fphys10O(640, 310, 'The chlorine walk: a box for the M peak from 35Cl at 75.8 in 100, a box for the M+2 peak from 37Cl at 24.2 in 100, a box computing 75.8 divided by 24.2 equals 3.13, and a teal verdict strip rounding to 3 to 1', [
            t10o(320, 24, 'the chlorine walk — computing 3 : 1 from honest parts', 14.5, f10O.ink, 'middle', '700'),
            b10o(40, 44, 560, 44, f10O.white, f10O.sep, 6),
            t10o(320, 64, 'M peak — molecules holding ³⁵Cl: 75.8 of every 100', 12.5, f10O.ink, 'middle', '700'),
            t10o(320, 80, 'the lighter flavor, the taller peak', 11, f10O.tealInk, 'middle'),
            a10o(320, 90, 320, 100, f10O.ink, 2),
            b10o(40, 104, 560, 44, f10O.white, f10O.sep, 6),
            t10o(320, 124, 'M+2 peak — molecules holding ³⁷Cl: 24.2 of every 100', 12.5, f10O.ink, 'middle', '700'),
            t10o(320, 140, 'two mass units heavier, the shorter peak', 11, f10O.tealInk, 'middle'),
            a10o(320, 150, 320, 160, f10O.ink, 2),
            b10o(40, 164, 560, 44, f10O.white, f10O.sep, 6),
            t10o(320, 184, 'divide the tall by the short: 75.8 ÷ 24.2 = 3.13', 12.5, f10O.ink, 'middle', '700'),
            t10o(320, 200, 'the ratio of flavors, straight from the register', 11, f10O.tealInk, 'middle'),
            a10o(320, 210, 320, 220, f10O.ink, 2),
            b10o(40, 224, 560, 44, f10O.panel, f10O.teal, 6),
            t10o(320, 244, '3.13 rounds to 3 : 1 — the chlorine fingerprint', 12.5, f10O.ink, 'middle', '700'),
            t10o(320, 260, 'bromine’s pair would have stood equal — 1 : 1', 11, f10O.tealInk, 'middle'),
          ]) }] },
        { q: 'Seat 10.3 told you CO₂’s symmetric stretch stays silent in IR. Raman disagrees — the same vibration shines there. Explain the mutual exclusion law, name what makes CO₂ eligible for it, and say what the law makes IR and Raman to each other.',
          solution: 'Sol. Name the eligibility first: CO₂ is centrosymmetric — a straight O=C=O with a centre of symmetry at the carbon. That centre is a point you can flip the whole molecule through, atom for atom, and land it back on itself. Now, state the law: in a centrosymmetric molecule, no vibration is active in both IR and Raman. Whatever changes the dipole stays Raman-silent. Whatever leaves the dipole untouched stays IR-silent. So, apply it: the symmetric stretch keeps the dipole at zero through the whole wiggle, so IR never drinks it. It still changes the scattered-light bookkeeping, so it shines in Raman. The asymmetric stretch changes the dipole, so IR drinks it, and Raman refuses it. Hence, mutual exclusion makes IR and Raman complementary witnesses — between the two twins, every vibration of CO₂ is caught exactly once.',
          answer: 'centrosymmetric CO₂ obeys mutual exclusion — IR-active is Raman-inactive and the reverse; the twins between them catch every vibration exactly once' },
      ] },
      { level: 'L4', questions: [
        { q: 'Three vials land on your bench: one holds Mn²⁺, one holds Cu²⁺, and one holds a dye whose electrons are all paired. Which vials will an EPR spectrometer hear, which stays silent, and what number anchors the register you quote?',
          solution: 'Sol. State the family rule first: EPR listens to unpaired electrons only. A paired spin cancels its own magnetism and stays silent, whatever else the sample does. Now, sort the vials: Mn²⁺ and Cu²⁺ each carry unpaired d electrons, so both sing. The all-paired dye has nothing unpaired, so EPR hears nothing from it. So, quote the anchor: the free electron sits at g = 2.0023, and real radicals and ions land whisker-close to it. The g-value is the register you read every field against. Hence, Mn²⁺ and Cu²⁺ show EPR signals near g 2.0023, and the paired-electron dye stays EPR-silent — no unpaired electron to listen to.',
          answer: 'Mn²⁺ and Cu²⁺ sing near g 2.0023; the all-paired dye stays EPR-silent — no unpaired electron to hear' },
        { q: 'An NMR bench reports a proton at δ 3.4 ppm, with TMS pinned at zero. Explain what the ppm scale measures, why TMS owns the zero, and what question this bench answers that IR cannot.',
          solution: 'Sol. Name the scale first: the chemical shift δ reports a proton’s resonance position in ppm — parts per million of the spectrometer’s frequency. Tiny frequency differences become small friendly numbers you can compare across machines. Now, defend the zero: TMS — tetramethylsilane — holds δ = 0 by convention. Its twelve equivalent hydrogens give one sharp reference line, and almost every organic proton sits at a readable distance from it. So, read the bench: δ 3.4 ppm places that proton’s neighborhood. The full run of δ values is the hydrogen and carbon address book — who lives where, and how many at each address. IR, by contrast, hears functional groups, not addresses. Hence, NMR answers “which hydrogens sit where, and how many” — the address book IR cannot write.',
          answer: 'δ in ppm measures position from the TMS zero; NMR gives the H/C address book — which hydrogens where — which IR cannot' },
        { q: 'Run the decision table. An unknown shows a sharp IR band inside 1650–1750 cm⁻¹. Its mass spectrum shows M and M+2 peaks standing equal. Its solution is tinted by d–d color. Name each clue’s bench and the reading it hands back, then say which halogen the isotope pair convicts.',
          solution: 'Sol. Take the clues in order, table first. Clue one: a sharp band inside the C=O window 1650–1750 cm⁻¹ — walk to IR, and the reading is a carbonyl functional group. Now, clue two: M and M+2 standing equal — walk to MS, and the reading is the bromine fingerprint 1 : 1. Chlorine would have read 3 : 1, from its 75.8 against 24.2. So, clue three: a tint carried by d–d transitions — walk to UV-vis. The reading is a metal complex wearing its color from the split d levels. Hence, the benches vote IR plus MS plus UV-vis, and the equal mass pair convicts bromine at 1 : 1. The census has named the sample without a single deep dive.',
          answer: 'IR → C=O (1650–1750 cm⁻¹); MS → bromine at 1 : 1; UV-vis → d–d color — bromine convicted by the isotope pair' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'In Raman scattering, the line that comes back with unchanged energy is the —',
        options: ['Rayleigh line — scattered with zero shift', 'Stokes line — red-shifted, less energy', 'anti-Stokes line — blue-shifted, more energy', 'mutual-exclusion line — shared with IR', 'TMS line — the zero of the scale'],
        answer: 0,
        explain: 'Rayleigh scattering returns photons with zero Raman shift — energy unchanged — so option A is the pinned line. Option B is the Stokes line, which pays one vibration and returns red-shifted. Option C is anti-Stokes, which leaves from an already-awake vibration and returns richer. Option D invents a line: mutual exclusion is a rule about IR and Raman never sharing bands, not a spectral line. Option E drags in NMR’s TMS zero, which belongs to a different family entirely.' },
      { q: 'On the NMR chemical-shift scale, the substance pinned at δ = 0 is —',
        options: ['chloroform, a common solvent', 'water, the universal solvent', 'benzene, the six-ring', 'tetramethylsilane (TMS), the reference', 'the sample itself, by definition'],
        answer: 3,
        explain: 'The register pins TMS — tetramethylsilane — at δ = 0, option D; its twelve equivalent hydrogens give one sharp reference line. Option A and option C are ordinary compounds that sit at nonzero shifts on the scale. Option B is not the organic reference at all — water is not where the zero lives. Option E is circular reasoning: the sample is what is being measured, never its own zero.' },
      { q: 'The Mössbauer workhorse for iron studies is the recoil-free gamma of —',
        options: ['³⁵Cl at 75.8 percent abundance', '⁵⁷Fe at 14.4 keV', 'Cu²⁺ at g 2.0023', '⁵⁷Fe at 3 : 1 intensity', 'TMS at zero ppm'],
        answer: 1,
        explain: 'The pinned witness is the ⁵⁷Fe gamma at 14.4 keV, absorbed recoil-free — option B. Option A quotes chlorine’s isotope numbers, which belong to the MS fingerprint, not to gamma absorption. Option C mixes families: g 2.0023 is EPR’s free-electron anchor, not a gamma energy. Option D welds a ratio onto an isotope — 3 : 1 is chlorine’s mass pattern, not an intensity of anything. Option E is NMR’s reference, again the wrong bench.' },
      { q: 'A mass spectrum shows its molecular-ion pair M and M+2 in equal heights. The likeliest resident is —',
        options: ['one bromine atom — Br reads 1 : 1', 'one chlorine atom — Cl reads 3 : 1', 'one fluorine atom — F reads 3 : 1', 'a methyl group — the C–H stamp', 'no halogen at all — the pair would vanish'],
        answer: 0,
        explain: 'Bromine’s two isotopes come in nearly equal shares, so its M and M+2 peaks stand equal at 1 : 1 — option A. Option B is chlorine, whose pair reads 3 : 1 from 75.8 against 24.2 — tall, not equal. Option C invents a fluorine pattern: fluorine carries no such M+2 twin in this register. Option D invents a C–H stamp — hydrogens give no halogen pair two units apart. Option E is backwards: the equal pair is precisely the halogen’s tell, not its absence.' },
      { q: 'The g-value of the free electron — the anchor of the EPR register — reads',
        options: ['0 ppm, the TMS zero', '1 : 1, like bromine', '2.0023', '14.4 keV', '3 : 1, like chlorine'],
        answer: 2,
        explain: 'The free electron’s g-value is 2.0023 — option C — and real radicals and ions land whisker-close to it. Option A is NMR’s ppm zero, a different family’s number. Options B and E are MS isotope ratios, not spin readings. Option D is the Mössbauer gamma energy. Every wrong option is a true number from a neighboring family. That is the census’s favorite trap — quote the right witness to the right bench.' },
    ] },
  ],
}

export const lessonFphys1006: Lesson = {
  id: 'pchem-light-waves-color',
  number: '10.6',
  title: 'Light and Color: The Wave Ledger',
  concepts: [
    'the wave triangle c = λν and its flipped ruler ν̄ = 1/λ in cm⁻¹ — one photon, two honest names',
    'the visible register 400–700 nm: violet 400–450, blue 450–500, green 500–570, yellow 570–590, orange 590–620, red 620–700',
    'the two-end walk: violet 400 nm → 7.49 × 10¹⁴ Hz and 298.9 kJ mol⁻¹; red 700 nm → 4.28 × 10¹⁴ Hz and 170.7 kJ mol⁻¹',
    'sodium’s 589 nm line = 5.09 × 10¹⁴ Hz = 1.698 × 10⁴ cm⁻¹ — the flame drinks it, the lamp pays it back',
    'the complement law: a thing’s color is the light it refuses — Cu²⁺(aq) drinks red 600–700 nm and banks pale blue',
    'chlorophyll drinks red and blue and banks green; the sodium lamp emits 589 nm; Rayleigh scatter ∝ 1/λ⁴ paints the sky',
    'the chapter close: every color you have ever seen is a Beer-Lambert subtraction riding an electronic transition',
  ],
  objectives: [
    'Run the wave triangle both ways — c = λν for frequency and ν̄ = 1/λ for wavenumber in cm⁻¹ — converting sodium’s 589 nm to 5.09 × 10¹⁴ Hz and 1.698 × 10⁴ cm⁻¹, and the blue edge 450 nm to 6.662 × 10¹⁴ Hz and 2.222 × 10⁴ cm⁻¹.',
    'Recite the visible register — violet 400–450, blue 450–500, green 500–570, yellow 570–590, orange 590–620, red 620–700 nm — and place any wavelength, including 589 and 450, on its correct band.',
    'Walk the two ends: violet 400 nm carries 298.9 kJ mol⁻¹ at 7.49 × 10¹⁴ Hz and red 700 nm carries 170.7 kJ mol⁻¹ at 4.28 × 10¹⁴ Hz — the eye’s one-octave window is also an energy ledger spanning about twice.',
    'Apply the complement law in both directions: given Cu²⁺(aq) drinks 600–700 nm, predict the pale blue survivor; given chlorophyll drinks red and blue, predict the green survivor; given a seen color, name the band that was refused.',
    'Distinguish absorption from emission through sodium’s one line — the flame absorbs 589 nm, the lamp emits it — and close the chapter: every color is a Beer-Lambert subtraction plus an electronic transition, with Rayleigh scatter ∝ 1/λ⁴ as the honest sky-blue exception.',
  ],
  prerequisites: ['pchem-electronic-preview'],
  sources: ['ncert-class-11-structure-of-atom', 'openstax-chemistry-2e', 'libretexts-spectroscopy-modules'],
  blocks: [
    { kind: 'para', text: 'Stand at the kitchen sink, fill a glass with water, and stir in half a spoonful of copper(II) sulfate. The blue crystals tumble under the surface, dissolve, and vanish — and the water turns a soft, pale blue, as if the glass had been quietly painted from the inside. Nobody added pigment. The solid crystals were blue, yes, but the solution reads a lighter, thinner blue than the powder ever did, and if you dilute it further the color fades again. Something in the water is choosing which light to keep. That choice — a drink here, a refusal there — is the whole story of color, and it can be priced down to the photon. This lesson closes the chapter by building the ledger that prices it: the wave triangle that converts any wavelength into a frequency and a wavenumber, the visible register from 400 to 700 nanometres walked end to end, the two-way trade of absorption and emission, and the complement law that says a thing’s color is the light it refuses. By the last quiz you will look at that pale beaker and see arithmetic.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-10-6-copper.webp', alt: 'a laboratory beaker of copper(II) sulfate solution glowing a soft pale blue on a bench, white light entering from one side', caption: 'the pale blue beaker — white light entered, the red band was drunk, and the survivor reached the eye.' },
    { kind: 'para', text: 'The photograph holds the question in one frame. White light from the room enters that beaker carrying every wavelength the eye can drink — the full 400 to 700 nanometre window — and the dissolved Cu²⁺ ions quietly drink one shelf of it. What they refuse keeps travelling, exits the far side, lands on your retina, and your brain files the survivor under pale blue. Nothing in that sentence needs paint or dye. Color, the chapter’s last claim, is bookkeeping: light goes in, bands are subtracted, and the remainder is what you see. The chapter has already built the two tools this ledger runs on. Lesson 10.2 built the subtraction engine — the Beer-Lambert law, counting exactly how much light a sample drinks on its way through. Lesson 10.4 built the reason certain bands get drunk at all — electronic transitions, the orbital jumps whose gaps price the photon. This lesson adds the last tool, the wave triangle, then walks the visible register band by band, meets sodium wearing one line two ways, states the complement law, and closes with the sentence every color you have ever seen obeys.' },
    { kind: 'heading', text: 'The Wave Triangle: One Photon, Two Rulers' },
    { kind: 'para', text: 'Begin where light begins behaving like something you can hold in your mind: ripples. Drop a stone in a pond and rings race outward — each ring a crest followed by a trough, the whole pattern repeating as it travels. Light does the same through empty space, only the pond is the universe and the ripples are electric and magnetic fields nudging each other along at a speed nothing else can match. Two numbers describe any ripple train. The wavelength, written λ and measured here in nanometres, is the distance from one crest to the next — the ripple’s length. The frequency, written ν and measured in hertz, counts how many crests pass a fixed point each second — the ripple’s arrival rate. The two are not free to choose separately. Long ripples saunter past a few at a time; short ripples crowd past in dense, hurried succession. Light ties them together with one of physics’ cleanest laws, and that law is the converter this whole lesson runs on.' },
    { kind: 'para', text: 'The law reads c = λν: the speed of light equals the wavelength times the frequency. Every color of light travels at the same speed — c = 2.998 × 10⁸ metres per second — so wavelength and frequency are two names for one photon, trading off against each other forever: long wavelength means low frequency, short wavelength means high frequency. Now run the walk the whole chapter keeps returning to. Sodium streetlights glow yellow at λ = 589 nm. Divide: ν = c/λ = 2.998 × 10⁸ ÷ 589 × 10⁻⁹ = 5.09 × 10¹⁴ hertz. Five hundred trillion crests arrive every second — that is what yellow is, counted honestly. The same walk prices any color you like: violet’s short ripples crowd through faster, red’s long ripples loaf through slower, and the triangle never has to be relearned. One speed, one law, every color in the window.' },
    { kind: 'para', text: 'Spectroscopy keeps a second ruler on the wall, and it is the one chemists actually quote on their charts: the wavenumber, written ν̄ and defined as one over the wavelength, ν̄ = 1/λ, reported in cm⁻¹ — reciprocal centimetres. Where frequency counts ripples per second, wavenumber counts ripples packed into one centimetre of travel. Sodium’s yellow line flips neatly: λ = 589 nm is 589 × 10⁻⁷ cm, so ν̄ = 1 ÷ (589 × 10⁻⁷) = 1.698 × 10⁴ cm⁻¹. Infrared and Raman spectra print their axes in exactly these units, which is why the flipped ruler earns its place: one glance at 1.698 × 10⁴ tells a spectroscopist where the line sits, and bigger wavenumber always means bigger photon. Two rulers, one photon — the triangle hands you whichever name the instrument in front of you prefers.' },
    { kind: 'para', text: 'Why carry both rulers? Because each answers a different question quickly. Frequency connects straight to photon energy — the faster the beat, the harder the punch — while wavenumber connects straight to spectra on paper, where positions are ruled off in centimetres. A wavelength you can picture with a pencil; a frequency you can feel in your bones; a wavenumber you can read off a chart. The exercises will run both conversions until they are reflexes, on sodium’s 589 and on the blue edge at 450 nm, which prices out to 6.662 × 10¹⁴ Hz and 2.222 × 10⁴ cm⁻¹. With the triangle in hand and the two rulers oiled, the register can finally be walked.' },
    { kind: 'callout', tone: 'definition', title: 'The wave triangle, defined', text: 'The WAVE TRIANGLE is the pair of statements that prices any wave of light: $c = \\lambda\\nu$ — the speed of light equals the wavelength times the frequency — and $\\bar{\\nu} = 1/\\lambda$ — the WAVENUMBER, quoted in cm⁻¹, is the wavelength flipped. Wavelength λ is the length of one ripple, measured in nanometres; frequency ν counts ripples arriving per second, measured in hertz; c is the one speed they share. Because every color travels at the same c, long λ forces slow ν and a small photon, while short λ forces fast ν and a big photon. In five-year-old words: light is the one pond where every ripple travels at the same fixed speed. Big lazy ripples arrive slowly — those are red. Tiny quick ripples hurry past — those are violet. The wavenumber just counts how many ripples fit in one centimetre instead of one second. Same wave, two counters, and you may use whichever counter the day needs.' },
    { kind: 'heading', text: 'The Visible Register: The Eye’s One-Octave Window' },
    { kind: 'para', text: 'Now the window itself. The eye drinks only one octave of the vast electromagnetic ladder the chapter opened with: wavelengths from 400 to 700 nanometres, the visible register. The register is carved into six working bands — violet 400–450, blue 450–500, green 500–570, yellow 570–590, orange 590–620, red 620–700 nanometres. Treat the boundaries as friendly bookkeeping rather than brick walls: a 585 nm light does not stop being greenish the instant it crosses 570, and no eye carries a ruler. The bands are agreed shelves, useful for naming where a line lives. What is not bookkeeping is the physics across the window. The triangle runs the same law from one end to the other, and the ends could not be more different: violet carries the biggest photon the eye can catch, red carries the smallest, and everything you have ever seen lives between those two prices. The table below is the chapter’s through-line register — six bands, honest edges, and the walk numbers pinned where they belong.' },
    { kind: 'table', caption: 'the visible register — six working bands from 400 to 700 nm, with the two-end walk and sodium’s line priced in place', head: ['band', 'wavelength range (nm)', 'what the band whispers'], rows: [
      ['violet', '400–450', 'the hottest end — 400 nm walks to 7.49 × 10¹⁴ Hz and 298.9 kJ mol⁻¹'],
      ['blue', '450–500', 'the converter practises here — 450 nm reads 6.662 × 10¹⁴ Hz and 2.222 × 10⁴ cm⁻¹'],
      ['green', '500–570', 'the leaf’s survivor band — chlorophyll drinks red and blue, green passes'],
      ['yellow', '570–590', 'sodium’s home — 589 nm reads 5.09 × 10¹⁴ Hz and 1.698 × 10⁴ cm⁻¹'],
      ['orange', '590–620', 'the sunset shelf — the long-path light just above sodium’s line'],
      ['red', '620–700', 'the lazy end — 700 nm walks to 4.28 × 10¹⁴ Hz and 170.7 kJ mol⁻¹'],
    ] },
    { kind: 'para', text: 'Walk the two ends and price them properly. The short end first: violet at 400 nm gives ν = c/λ = 2.998 × 10⁸ ÷ 400 × 10⁻⁹ = 7.49 × 10¹⁴ Hz, and the photon energy reads 298.9 kJ per mole of photons — enough push to drive real chemistry, which is why the ultraviolet just past this edge burns skin and bleaches dye. The long end: red at 700 nm gives ν = 2.998 × 10⁸ ÷ 700 × 10⁻⁹ = 4.28 × 10¹⁴ Hz and 170.7 kJ mol⁻¹ — a photon the eye still reads, but gently, the faintest push that survives as color. Now set the ends side by side: 298.9 against 170.7 is nearly a factor of two. The eye’s modest one-octave window is secretly a two-to-one energy spread, and every color between the ends is a photon priced by the same triangle that priced sodium’s yellow.' },
    { kind: 'para', text: 'The first figure lays the register out as a single bar, 400 to 700 nanometres, six bands wide, with sodium’s 589 nm line marked where it lives — the yellow band, one nanometre short of the orange border. Look at the bar left to right and you are watching photon energy drain away, ripple by lazier ripple, until the red end banks less than half its violet neighbor’s punch. The verdict strip carries the two-end walk in one line: 298.9 at the violet edge against 170.7 at the red edge, about double across a single window. Notice also what the drawing refuses to do — the violet and blue ends are drawn as plain neutral segments, because this lesson prices light with numbers, not with the very colors it is pricing. The bar is a ruler, not a rainbow.' },
    { kind: 'figure', caption: 'the visible register as one bar, 400 to 700 nm — six bands, sodium’s 589 nm marked in yellow, and the two-end energies 298.9 against 170.7 kJ mol⁻¹ banked in the verdict strip', svg: fphys10P(680, 300, 'The visible register as a horizontal bar from 400 to 700 nanometres: violet 400 to 450 and blue 450 to 500 drawn as neutral segments, green 500 to 570, yellow 570 to 590, orange 590 to 620 and red 620 to 700 as labeled bands, a dashed marker for sodium at 589 nanometres in the yellow band, end notes pricing violet at 298.9 and red at 170.7 kilojoules per mole, and a verdict strip about the one-octave window', [
      t10p(340, 26, 'the visible register — the eye’s one window, 400 to 700 nanometres', 15, f10P.ink, 'middle', '700'),
      b10p(80, 64, 93, 60, f10P.faint, f10P.faint, 0),
      b10p(173, 64, 94, 60, f10P.faint, f10P.faint, 0),
      b10p(267, 64, 131, 60, f10P.green, f10P.green, 0),
      b10p(398, 64, 37, 60, f10P.amber, f10P.amber, 0),
      b10p(435, 64, 56, 60, f10P.orange, f10P.orange, 0),
      b10p(491, 64, 149, 60, f10P.red, f10P.red, 0),
      l10p(80, 64, 640, 64, f10P.ink, 1.5),
      l10p(80, 124, 640, 124, f10P.ink, 1.5),
      t10p(126.5, 99, 'violet', 12, f10P.ink, 'middle', '700'),
      t10p(220, 99, 'blue', 12, f10P.ink, 'middle', '700'),
      t10pp(332.5, 99, 'green', 12.5, f10P.white, 'middle', '700'),
      t10pp(416.5, 99, 'yellow', 11, f10P.white, 'middle', '700'),
      t10pp(463, 99, 'orange', 11.5, f10P.white, 'middle', '700'),
      t10pp(565.5, 99, 'red', 12.5, f10P.white, 'middle', '700'),
      l10p(80, 124, 80, 132, f10P.ink, 1.2), l10p(173, 124, 173, 132, f10P.ink, 1.2), l10p(267, 124, 267, 132, f10P.ink, 1.2), l10p(398, 124, 398, 132, f10P.ink, 1.2), l10p(435, 124, 435, 132, f10P.ink, 1.2), l10p(491, 124, 491, 132, f10P.ink, 1.2), l10p(640, 124, 640, 132, f10P.ink, 1.2),
      t10p(80, 146, '400', 11, f10P.ink, 'middle'), t10p(173, 146, '450', 11, f10P.ink, 'middle'), t10p(267, 146, '500', 11, f10P.ink, 'middle'), t10p(398, 146, '570', 11, f10P.ink, 'middle'), t10p(435, 146, '590', 11, f10P.ink, 'middle'), t10p(491, 146, '620', 11, f10P.ink, 'middle'), t10p(640, 146, '700', 11, f10P.ink, 'middle'),
      t10p(360, 166, 'nanometres', 11, f10P.mid, 'middle'),
      l10p(433, 40, 433, 64, f10P.ink, 1.5, '6 4'),
      t10p(441, 52, 'sodium 589', 11, f10P.ink, 'start', '700'),
      t10p(80, 170, 'the hot end: violet 400 nm — 298.9 kJ mol⁻¹', 11.5, f10P.tealInk, 'start', '700'),
      t10p(640, 170, 'the lazy end: red 700 nm — 170.7 kJ mol⁻¹', 11.5, f10P.amber, 'end', '700'),
      b10p(40, 190, 600, 84, f10P.panel, f10P.teal, 8),
      t10p(340, 216, 'the eye’s whole window is one octave — 400 to 700 nm', 13, f10P.ink, 'middle', '700'),
      t10p(340, 240, 'violet 400 nm carries 298.9 kJ mol⁻¹; red 700 nm carries 170.7', 12, f10P.tealInk, 'middle'),
      t10p(340, 262, 'the window spans about twice the photon energy end to end', 12, f10P.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The second figure prices the two ends as a proper ledger — the chapter’s signature form, one last time. The violet box runs the triangle and banks 7.49 × 10¹⁴ Hz and 298.9 kJ mol⁻¹. The red box runs the identical triangle and banks 4.28 × 10¹⁴ Hz and 170.7. Nothing changed between the two rows except the wavelength; that is the entire point. One law, one fixed speed, two very different photons — and the eye, which drinks the whole spread without complaint, files it all under the single word light. When a ledger this clean closes, you can trust it: the same triangle will price sodium’s line, the leaf’s survivors, and the beaker’s refusal in the sections ahead.' },
    { kind: 'figure', caption: 'the two-end walk as a ledger — violet 400 nm banked at 7.49 × 10¹⁴ Hz and 298.9 kJ mol⁻¹, red 700 nm banked at 4.28 × 10¹⁴ Hz and 170.7, and a teal verdict: about twice the energy across one window', svg: fphys10P(680, 360, 'The two-end walk as a ledger: a violet box converting 400 nanometres to 7.49 times ten to the fourteenth hertz and 298.9 kilojoules per mole, a red box converting 700 nanometres to 4.28 times ten to the fourteenth hertz and 170.7 kilojoules per mole, and a teal verdict strip reading about twice the energy across one window', [
      t10p(340, 26, 'the two-end walk — violet and red priced in the same triangle', 15, f10P.ink, 'middle', '700'),
      b10p(40, 50, 600, 76, f10P.white, f10P.sep, 8),
      t10p(340, 76, 'violet end — λ = 400 nm → ν = c/λ = 7.49 × 10¹⁴ Hz', 13.5, f10P.ink, 'middle', '700'),
      t10p(340, 100, 'photon energy 298.9 kJ mol⁻¹ — the hottest ticket the eye can cash', 12, f10P.tealInk, 'middle'),
      a10p(340, 130, 340, 146, f10P.ink, 2),
      b10p(40, 150, 600, 76, f10P.white, f10P.sep, 8),
      t10p(340, 176, 'red end — λ = 700 nm → ν = c/λ = 4.28 × 10¹⁴ Hz', 13.5, f10P.ink, 'middle', '700'),
      t10p(340, 200, 'photon energy 170.7 kJ mol⁻¹ — the laziest ticket still read as light', 12, f10P.tealInk, 'middle'),
      a10p(340, 230, 340, 246, f10P.ink, 2),
      b10p(40, 250, 600, 76, f10P.panel, f10P.teal, 8),
      t10p(340, 276, 'the ledger verdict: 298.9 against 170.7 — about twice the energy', 13.5, f10P.ink, 'middle', '700'),
      t10p(340, 300, 'same speed, same triangle — only the wavelength changed', 12, f10P.tealInk, 'middle'),
      t10p(340, 344, 'wavelength up, frequency down, energy down — the triangle never blinks', 12, f10P.mid, 'middle'),
    ]) },
    { kind: 'heading', text: 'Drinking and Glowing: Absorption against Emission' },
    { kind: 'para', text: 'A ledger of bands, though, is only inventory. The register comes alive when something starts drinking from it — when a beaker, a leaf, or a cloud of hot vapor takes one band out of the passing light. The first direction is absorption, and you already own the picture. When light passes through a thing, the thing may drink one band of it: photons of a particular wavelength vanish from the beam, and their energy is lifted into the drinker. The register remembers the theft as a gap. White light enters; red 600–700 leaves the party; everything else passes on. Sodium demonstrates the drink in the classic flame test: hold a sodium salt in a flame with white light shining through, and the beam comes out missing exactly 589 nm — a dark line where yellow used to be, because the sodium atoms drank it. The band a flame absorbs is not chosen at random; the atom’s own energy ladder decides which photons it can swallow, as the chapter’s electronic-preview lesson established. Absorption is subtraction with a name.' },
    { kind: 'para', text: 'The second direction is emission, and sodium wears it on every street at night. Excite sodium atoms — the flame’s heat does it in the test, the lamp’s electric discharge does it in the street — and when the excited electrons fall back down their ladder, the atoms pay the energy back as light: the lamp emits 589 nm, the familiar warm yellow of the avenue. Same wavelength, same photon, opposite direction of travel. Absorption took the photon up into the atom; emission hands it back down. The two acts are one law run in two directions, and the ledger’s beauty is that the price never changes: 589 nm, 5.09 × 10¹⁴ Hz, 1.698 × 10⁴ cm⁻¹, whether the photon is being drunk or being paid. The flame writes the line as a dark bar; the lamp writes the same line as a bright bar. Same ink, same number, opposite sign.' },
    { kind: 'para', text: 'The third figure sets the two directions side by side, drawn as one electronic staircase climbed twice. On the left, the flame: a 589 nm photon arrives, the electron jumps from the ground level to the excited level, and the photon vanishes into the jump — absorption, the up direction. On the right, the lamp: the electron falls from the excited level back to the ground level, and the 589 nm photon leaves — emission, the down direction. Same steps, same price, opposite sign, which is exactly why a chemist can read a lamp and a flame with the same line.' },
    { kind: 'figure', caption: 'one line, two directions — the flame absorbs 589 nm as the electron climbs, the lamp emits 589 nm as the electron falls, and the price never changes', svg: fphys10P(680, 400, 'Two electronic staircases for sodium at 589 nanometres: on the left the flame absorbs, a photon arrives and the electron jumps from the ground level up to the excited level; on the right the lamp emits, the electron falls from the excited level down to the ground level and the 589 nanometre photon leaves; a verdict strip reads one law, two directions', [
      t10p(340, 26, 'one line, two directions — sodium at 589 nm', 15, f10P.ink, 'middle', '700'),
      b10p(40, 50, 290, 260, f10P.white, f10P.sep, 8),
      t10p(185, 76, 'the flame — absorption', 13.5, f10P.amber, 'middle', '700'),
      t10p(185, 96, 'the flame drinks a passing 589 nm photon', 11.5, f10P.ink, 'middle'),
      l10p(80, 150, 290, 150, f10P.ink, 2),
      l10p(80, 220, 290, 220, f10P.ink, 2),
      t10p(86, 144, 'excited', 10.5, f10P.ink, 'start'),
      t10p(86, 214, 'ground', 10.5, f10P.ink, 'start'),
      d10p(150, 220, f10P.orange, 6),
      a10p(150, 212, 150, 158, f10P.amber, 2.5),
      t10p(162, 185, '589 nm in', 11.5, f10P.amber, 'start', '700'),
      t10p(185, 250, 'the photon vanishes into the jump', 11, f10P.tealInk, 'middle'),
      b10p(350, 50, 290, 260, f10P.white, f10P.sep, 8),
      t10p(495, 76, 'the lamp — emission', 13.5, f10P.orange, 'middle', '700'),
      t10p(495, 96, 'the lamp hands a 589 nm photon back out', 11.5, f10P.ink, 'middle'),
      l10p(390, 150, 600, 150, f10P.ink, 2),
      l10p(390, 220, 600, 220, f10P.ink, 2),
      t10p(396, 144, 'excited', 10.5, f10P.ink, 'start'),
      t10p(396, 214, 'ground', 10.5, f10P.ink, 'start'),
      d10p(460, 150, f10P.orange, 6),
      a10p(460, 158, 460, 212, f10P.orange, 2.5),
      t10p(472, 185, '589 nm out', 11.5, f10P.orange, 'start', '700'),
      t10p(495, 250, 'the jump pays the photon back — same 589', 11, f10P.tealInk, 'middle'),
      b10p(40, 330, 600, 54, f10P.panel, f10P.amber, 8),
      t10p(340, 352, 'one law, two directions: the flame absorbs 589 nm, the lamp emits 589 nm', 13, f10P.ink, 'middle', '700'),
      t10p(340, 372, '5.09 × 10¹⁴ Hz of photon, drunk up or paid back down', 11.5, f10P.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Why does the same line serve both directions? Because both are the same staircase. A photon can only be drunk if its energy exactly matches a step the atom’s electrons can climb, and once that step is climbed, the fall back down pays out the same energy as light of the same color. There is no third outcome: a photon that does not match a step passes through untouched, and a photon that does match is taken whole. The flame’s dark 589 line and the streetlamp’s bright 589 glow are one sodium staircase read up or down — the first taste of the theme the chapter closes on: color is bookkeeping, and the books balance in both directions.' },
    { kind: 'heading', text: 'The Complement Law: The Survivor Paints the Color' },
    { kind: 'para', text: 'Now the law the whole lesson was built to state, and it begins in the opening beaker. White light offers Cu²⁺(aq) the entire register, 400 to 700 nanometres. The ion drinks one shelf — the deep-red band from 600 to 700 nanometres, photons worth 170.7 to 203 kJ mol⁻¹ — and refuses everything else. The refused light travels on, reaches the eye, and the brain names the survivor: pale blue. The complement law reads: a thing’s color is the complement of the light it drinks. You never see the photons that were eaten; you see the photons that survived the meal. Pale blue is not a possession of the solution — it is the shape of the hole the ion left in white light. The beaker looks the way it looks because of an absence, and the absence can be named to the nanometre.' },
    { kind: 'para', text: 'The law runs the living world too. A leaf is green because chlorophyll drinks two shelves at once — the red band 600–700 and the blue band 450–500 — and refuses the middle. Green, 500–570, passes the leaf by, reflects off its surface, and lands on the eye. The leaf does not make green light and does not own green paint; it is green because it drinks everything else. Run the law in reverse and it becomes a prediction machine, which is what makes it chemistry instead of trivia. Tell me what a thing drinks and I will name its color. Tell me its color and I will name the band it refused. The pale beaker confesses a red drinker. The summer hedge confesses a red-and-blue drinker. One law, read forward or backward, prices both.' },
    { kind: 'para', text: 'The fourth figure draws the law twice over, panel against panel. On the left, the copper ledger: the ion drinks red 600–700, the drink removes red from the passing light, and the survivor banks pale blue. On the right, the leaf ledger: chlorophyll drinks red and blue, the middle band passes through un-drunk, and the survivor banks green. Two drinkers, two different shelves refused, two colors the eye is allowed to see. The verdict strip underneath states the law that both panels obey: a thing’s color is the light it refuses to drink.' },
    { kind: 'callout', tone: 'definition', title: 'The complement law, defined', text: 'The COMPLEMENT LAW of color states: the color a thing shows is the complement of the color it absorbs. White light offers the whole visible register, 400–700 nm; the thing drinks its bands; the surviving wavelengths travel to the eye and are named as the thing’s color. Cu²⁺(aq) absorbs the red band 600–700 nm, so its complement — pale blue — survives to the eye. Chlorophyll absorbs red 600–700 and blue 450–500, so green 500–570 survives and the leaf reads green. The seen color is never the drunk color; the drunk band is precisely what the eye is not shown. In five-year-old words: color is not what a thing keeps; it is what a thing refuses. The light is a plate of snacks. The eater eats its favorite colors, and whatever is left on the plate is what you get to look at. You never see the snack that was eaten — only the snack that survived.' },
    { kind: 'figure', caption: 'the complement law in two panels — Cu²⁺(aq) drinks red 600–700 and banks pale blue; the leaf drinks red and blue and banks green; the eye always sees the survivor', svg: fphys10P(680, 410, 'The complement law in two panels: copper two plus solution drinks the red band 600 to 700 nanometres at 170.7 to 203 kilojoules per mole and the pale blue survivor reaches the eye; a leaf drinks red 600 to 700 and blue 450 to 500 and the green survivor 500 to 570 reaches the eye; a verdict strip reads color equals the light refused', [
      t10p(340, 26, 'the complement law — the survivor paints the color', 15, f10P.ink, 'middle', '700'),
      b10p(40, 50, 290, 270, f10P.white, f10P.sep, 8),
      t10p(185, 76, 'Cu²⁺(aq) — the pale blue beaker', 13, f10P.ink, 'middle', '700'),
      b10p(60, 92, 250, 54, f10P.panel, f10P.red, 8),
      t10p(185, 114, 'drinks red — the 600–700 nm band', 12.5, f10P.ink, 'middle', '700'),
      t10p(185, 134, 'photon energy 170.7–203 kJ mol⁻¹', 11.5, f10P.tealInk, 'middle'),
      a10p(185, 150, 185, 166, f10P.ink, 2),
      b10p(60, 170, 250, 54, f10P.white, f10P.sep, 8),
      t10p(185, 192, 'the red photons never reach the eye', 12, f10P.ink, 'middle', '700'),
      t10p(185, 212, 'a drink leaves no light behind', 11.5, f10P.tealInk, 'middle'),
      a10p(185, 228, 185, 244, f10P.ink, 2),
      b10p(60, 248, 250, 62, f10P.panel, f10P.teal, 8),
      t10p(185, 272, 'the survivor banks pale blue', 12.5, f10P.ink, 'middle', '700'),
      t10p(185, 294, 'what you see is the light it refused', 11.5, f10P.tealInk, 'middle'),
      b10p(350, 50, 290, 270, f10P.white, f10P.sep, 8),
      t10p(495, 76, 'a green leaf — chlorophyll at work', 13, f10P.ink, 'middle', '700'),
      b10p(360, 92, 250, 54, f10P.panel, f10P.red, 8),
      t10p(495, 114, 'drinks red 600–700 and blue 450–500', 12, f10P.ink, 'middle', '700'),
      t10p(495, 134, 'two shelves gone from the offering', 11.5, f10P.tealInk, 'middle'),
      a10p(495, 150, 495, 166, f10P.ink, 2),
      b10p(360, 170, 250, 54, f10P.white, f10P.sep, 8),
      t10p(495, 192, 'green 500–570 passes through un-drunk', 12, f10P.ink, 'middle', '700'),
      t10p(495, 212, 'and reflects off the leaf', 11.5, f10P.tealInk, 'middle'),
      a10p(495, 228, 495, 244, f10P.ink, 2),
      b10p(360, 248, 250, 62, f10P.panel, f10P.green, 8),
      t10p(495, 272, 'the survivor banks green', 12.5, f10P.ink, 'middle', '700'),
      t10p(495, 294, 'the leaf wears the light it refused', 11.5, f10P.tealInk, 'middle'),
      b10p(40, 330, 600, 60, f10P.panel, f10P.amber, 8),
      t10p(340, 354, 'the complement law: a thing’s color is the light it refuses', 13.5, f10P.ink, 'middle', '700'),
      t10p(340, 376, 'Cu²⁺ banks pale blue; the leaf banks green — the eye sees the survivor', 12, f10P.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Notice what the law demands of you: honesty about the drunk band, not the seen color. The amateur question is “why is it blue?” and the amateur answer is “because it is blue”. The ledger question is “what did it drink?” — and the answer, red 600–700, is the one that predicts, connects, and lasts. The law also guards against a tempting error: the color you see is never the color that was drunk. A red-drinking solution can never look red, because red is the one band the eye is not allowed to see there; a blue-looking solution is telling you about a drink on the opposite side of the register. Keep two columns in your notebook — drinks on the left, survivors on the right — and the complement law will not trip you once. It converts looking into pricing, which is the whole trade of this chapter.' },
    { kind: 'heading', text: 'Why the Sky Is Blue: The Scatter Tax' },
    { kind: 'para', text: 'One color in nature refuses to fit the drink-and-refuse story, and honesty requires the exception to be named. The sky is blue, but air does not drink blue light — it redirects it. Molecules of nitrogen and oxygen are far smaller than a wavelength of visible light, and such tiny scatterers bounce light with a strength that grows as one over the fourth power of the wavelength: Rayleigh scatter, ∝ 1/λ⁴. Short wavelengths are scattered hardest, so the violet-and-blue end of the register is flung across the whole dome of the sky while red photons run nearly straight through. The blue overhead is a redirect, not a drink, and the full account of scattering belongs to the physics book — an honest cross-reference, not re-taught here. What this ledger can still claim is the pattern: once again the short end of the register wins the visible show, and once again the win is priced by a power of the wavelength.' },
    { kind: 'para', text: 'The same tax explains the sunset, and the explanation doubles as a check on the law. Near the horizon, sunlight crosses a much longer slab of air than it does at noon; the short wavelengths are scattered out of the beam long before arrival, and what survives the long journey is the long end — orange and red, the lazy photons, the sunset shelf. Daytime sky and evening sky are one law read at two path lengths: scatter hard over a short path and blue fills the dome; scatter hard over a long path and blue is gone before you look. And sodium closes its cameo here, wearing both uniforms in the same paragraph: the streetlamp’s yellow at 589 nm is emission, the atom paying light back, while the flame test showed the same line as absorption, the atom drinking it up. One line, two directions, and a sky priced by 1/λ⁴ between them — the register’s whole cast on stage at once.' },
    { kind: 'heading', text: 'The Chapter Closes: Every Color Is a Subtraction' },
    { kind: 'para', text: 'Step back and read the chapter whole, because this lesson is its last page and the page is one sentence: every color you have ever seen is a Beer-Lambert subtraction riding an electronic transition. The subtraction is lesson 10.2’s law — how much light the sample drank, priced by path length and concentration, turning deeper color into bigger numbers. The transition is lesson 10.4’s register — which bands the sample was able to drink at all, priced by the gaps between orbitals. The wave triangle, built this lesson, converts between the three currencies — wavelength, frequency, wavenumber — so the whole ledger speaks one language. Run the closing inventory through it. Cu²⁺(aq)’s pale blue: a gap able to drink 600–700 nm, with Beer-Lambert deciding how pale. Chlorophyll’s green: gaps drinking red and blue, the middle band surviving. Sodium’s yellow: one atomic gap at 589 nm, worn two ways. One law chooses the bands, one law sets the depth, one triangle prices the ticket — and that is the entire machinery of color.' },
    { kind: 'callout', tone: 'definition', title: 'The electronic transition, defined', text: 'An ELECTRONIC TRANSITION is a photon-driven jump of an electron between orbitals, and the gap between the two orbitals prices the photon: only a wavelength whose photon energy matches the gap can be drunk, and the same wavelength is paid back as light when the electron falls. This is lesson 10.4’s register wearing color’s clothes — the bands that Cu²⁺(aq) and chlorophyll drink are electronic transitions, and the Beer-Lambert law of lesson 10.2 counts how deeply each band is drunk. In five-year-old words: the electron lives on a staircase. A photon that carries exactly the price of one step can lift the electron up — that is absorption. When the electron steps back down, it hands the price back out as light — that is emission. A photon with the wrong price passes by, ignored. Every color you have ever seen is one of these staircases being climbed or descended, with the leftovers named as color.' },
    { kind: 'para', text: 'The ledger, then, closes balanced, and it is worth reading the whole balance sheet once before the exercises drill it. You own the triangle, c = λν with ν̄ = 1/λ in cm⁻¹, run on sodium 589 to 5.09 × 10¹⁴ Hz and 1.698 × 10⁴ cm⁻¹, and on the blue edge 450 to 6.662 × 10¹⁴ Hz and 2.222 × 10⁴. You own the register, 400 to 700 in six priced bands, with the two-end walk banked: violet 298.9 kJ mol⁻¹ against red 170.7, about double. You own absorption and emission as one staircase climbed in two directions, priced identically both ways. You own the complement law — the survivor paints the color — from the beaker to the leaf. And you own the honest exception: Rayleigh scatter, ∝ 1/λ⁴, redirecting rather than drinking, the physics book’s chapter that this ledger only points at.' },
    { kind: 'para', text: 'And so back to the sink, one last time. The beaker sits in the window light, unremarkable, a little pale. You now know its whole secret account. White light offered 400 to 700 nanometres. A gap in the Cu²⁺ ion drank the red shelf at 170.7 to 203 kJ mol⁻¹, the Beer-Lambert engine set how deep the drink went, and the survivor crossed the glass and your eye filed it under pale blue. Nothing was painted. Everything was priced. That is the chapter’s parting gift, and it is a permanent one: you will never again see a color as a bare fact. You will see it as a ledger — a refusal with a wavelength, a survivor with a price — and you will know exactly how to read it.' },
    { kind: 'terms', items: [
      { term: 'wave triangle', def: 'the pricing pair c = λν and ν̄ = 1/λ: frequency is the fixed speed of light divided by wavelength, and the wavenumber is the wavelength flipped into cm⁻¹; every color in the lesson walks through it.' },
      { term: 'wavenumber (ν̄)', def: '1/λ quoted in cm⁻¹, spectroscopy’s favorite ruler; sodium yellow reads 1.698 × 10⁴ cm⁻¹ — bigger wavenumber, bigger photon.' },
      { term: 'visible register', def: 'the eye’s one-octave window, 400–700 nm, in six bands: violet 400–450, blue 450–500, green 500–570, yellow 570–590, orange 590–620, red 620–700.' },
      { term: 'absorption', def: 'a photon drunk: the wavelength vanishes from the passing light and its energy lifts an electron up a gap; the flame test absorbs sodium’s 589 nm line.' },
      { term: 'emission', def: 'a photon paid back: the electron falls down its gap and the wavelength leaves as light; the sodium lamp emits 589 nm at 5.09 × 10¹⁴ Hz — absorption’s down direction.' },
      { term: 'complement law', def: 'a thing’s color is the light it refuses to drink; the survivor reaches the eye and is named the color — Cu²⁺(aq) drinks red 600–700 nm and banks pale blue.' },
      { term: 'Rayleigh scatter', def: 'tiny air particles redirect short wavelengths hardest, strength ∝ 1/λ⁴ — the sky’s blue and the sunset’s red; a redirect, not a drink, and the physics book owns the full account.' },
    ] },
    { kind: 'exercises', title: 'Work the ledger', sets: [
      { level: 'L2', questions: [
        { q: 'Sodium streetlights glow yellow at 589 nm. Walk the converter: turn 589 nm into a frequency in hertz through c = λν, then into a wavenumber in cm⁻¹ through ν̄ = 1/λ, and say which ruler a spectroscopist would quote for the line.',
          solution: 'Sol. Lay the triangle on the table: c = λν with c = 2.998 × 10⁸ m s⁻¹ and λ = 589 nm = 589 × 10⁻⁹ m. Now, divide: ν = c/λ = 2.998 × 10⁸ ÷ 589 × 10⁻⁹ = 5.09 × 10¹⁴ Hz — five hundred trillion ripples arriving every second. So, flip to the second ruler: ν̄ = 1/λ = 1 ÷ (589 × 10⁻⁷ cm) = 1.698 × 10⁴ cm⁻¹, the same line counted per centimetre instead of per second. So, read the two names against each other: the wavenumber is the compact signature a spectroscopist quotes, because spectra are printed on cm⁻¹ axes and 1.698 × 10⁴ places the line at a glance. Hence, sodium’s 589 nm line prices at 5.09 × 10¹⁴ Hz by the frequency ruler and 1.698 × 10⁴ cm⁻¹ by the wavenumber ruler — one photon, two honest names.',
          answer: 'ν = 5.09 × 10¹⁴ Hz; ν̄ = 1.698 × 10⁴ cm⁻¹ — one 589 nm photon, two rulers',
          figures: [{ caption: 'the converter walk: 589 nm to 5.09 × 10¹⁴ Hz to 1.698 × 10⁴ cm⁻¹, and 450 nm to 6.662 × 10¹⁴ Hz to 2.222 × 10⁴ cm⁻¹ — one triangle, three rulers', svg: fphys10P(640, 330, 'The converter walk as two rows of three chips: sodium yellow 589 nanometres converts to a frequency of 5.09 times ten to the fourteenth hertz and a wavenumber of 1.698 times ten to the fourth reciprocal centimetres; blue 450 nanometres converts to 6.662 times ten to the fourteenth hertz and 2.222 times ten to the fourth reciprocal centimetres; each row closes with a teal verdict strip', [
            t10p(320, 24, 'the converter walk — one wavelength, three rulers', 14.5, f10P.ink, 'middle', '700'),
            b10p(40, 44, 180, 60, f10P.white, f10P.sep, 6),
            t10p(130, 68, '589 nm', 13, f10P.ink, 'middle', '700'),
            t10p(130, 88, 'sodium yellow', 11, f10P.mid, 'middle'),
            a10p(222, 74, 228, 74, f10P.ink, 2),
            b10p(230, 44, 180, 60, f10P.white, f10P.sep, 6),
            t10p(320, 68, '5.09 × 10¹⁴ Hz', 12.5, f10P.ink, 'middle', '700'),
            t10p(320, 88, 'frequency: c/λ', 11, f10P.tealInk, 'middle'),
            a10p(412, 74, 418, 74, f10P.ink, 2),
            b10p(420, 44, 180, 60, f10P.white, f10P.sep, 6),
            t10p(510, 68, '1.698 × 10⁴ cm⁻¹', 12.5, f10P.ink, 'middle', '700'),
            t10p(510, 88, 'wavenumber: 1/λ', 11, f10P.tealInk, 'middle'),
            b10p(40, 116, 560, 44, f10P.panel, f10P.teal, 6),
            t10p(320, 142, 'sodium’s line, priced in all three rulers — nm, Hz, cm⁻¹', 12.5, f10P.ink, 'middle', '700'),
            b10p(40, 176, 180, 60, f10P.white, f10P.sep, 6),
            t10p(130, 200, '450 nm', 13, f10P.ink, 'middle', '700'),
            t10p(130, 220, 'the blue edge', 11, f10P.mid, 'middle'),
            a10p(222, 206, 228, 206, f10P.ink, 2),
            b10p(230, 176, 180, 60, f10P.white, f10P.sep, 6),
            t10p(320, 200, '6.662 × 10¹⁴ Hz', 12.5, f10P.ink, 'middle', '700'),
            t10p(320, 220, 'frequency: c/λ', 11, f10P.tealInk, 'middle'),
            a10p(412, 206, 418, 206, f10P.ink, 2),
            b10p(420, 176, 180, 60, f10P.white, f10P.sep, 6),
            t10p(510, 200, '2.222 × 10⁴ cm⁻¹', 12.5, f10P.ink, 'middle', '700'),
            t10p(510, 220, 'wavenumber: 1/λ', 11, f10P.tealInk, 'middle'),
            b10p(40, 248, 560, 44, f10P.panel, f10P.teal, 6),
            t10p(320, 274, 'the same triangle prices the blue edge — 450 nm in, cm⁻¹ out', 12.5, f10P.ink, 'middle', '700'),
          ]) }] },
        { q: 'Walk the register’s two ends with the triangle. Compute the frequency and quote the molar photon energy at violet 400 nm and at red 700 nm, then state what the pair of answers says about the eye’s window.',
          solution: 'Sol. Take the short end first: λ = 400 nm = 400 × 10⁻⁹ m, so ν = c/λ = 2.998 × 10⁸ ÷ 400 × 10⁻⁹ = 7.49 × 10¹⁴ Hz, and the register prices that photon at 298.9 kJ mol⁻¹. Now, walk the long end: λ = 700 nm gives ν = 2.998 × 10⁸ ÷ 700 × 10⁻⁹ = 4.28 × 10¹⁴ Hz, photon energy 170.7 kJ mol⁻¹. So, set the ends side by side: 298.9 against 170.7 is about 1.75 — call it nearly double — so the eye’s one-octave window is also a two-to-one energy spread from red to violet. So, note the direction: wavelength fell, frequency rose, energy rose — the triangle ran the same law at both ends without being retaught. Hence, violet 400 nm carries 7.49 × 10¹⁴ Hz and 298.9 kJ mol⁻¹, red 700 nm carries 4.28 × 10¹⁴ Hz and 170.7 kJ mol⁻¹, and the window spans about twice the photon energy end to end.',
          answer: 'violet 400 nm: 7.49 × 10¹⁴ Hz, 298.9 kJ mol⁻¹; red 700 nm: 4.28 × 10¹⁴ Hz, 170.7 kJ mol⁻¹ — about twice the energy' },
        { q: 'A spectroscope reads a streetlamp’s strongest line at 589 nm and a second lamp’s line at 450 nm. Place each line in its register band, and give both lines’ wavenumbers in cm⁻¹.',
          solution: 'Sol. Place the first line: 589 nm falls between 570 and 590 — the yellow band, one nanometre shy of the orange border. Now, place the second: 450 nm opens the blue band at 450–500, sharing its edge with violet. So, price the pair by the flipped ruler: ν̄ = 1/λ gives 1 ÷ (589 × 10⁻⁷ cm) = 1.698 × 10⁴ cm⁻¹ for sodium yellow, and 1 ÷ (450 × 10⁻⁷ cm) = 2.222 × 10⁴ cm⁻¹ for the blue line. So, compare the two signatures: the blue line’s wavenumber beats the yellow’s — 2.222 against 1.698 × 10⁴ — because the shorter wavelength packs more ripples per centimetre and carries the bigger photon. Hence, 589 nm sits in the yellow band at 1.698 × 10⁴ cm⁻¹ and 450 nm sits at the blue band’s violet-side edge at 2.222 × 10⁴ cm⁻¹.',
          answer: '589 nm: yellow band, 1.698 × 10⁴ cm⁻¹; 450 nm: blue band’s violet-side edge, 2.222 × 10⁴ cm⁻¹' },
      ] },
      { level: 'L4', questions: [
        { q: 'The beaker from the opening photograph holds Cu²⁺(aq), which drinks the 600–700 nm band (photon energies 170.7–203 kJ mol⁻¹). Name the band’s color, name the color the eye banks, and state the law that connects the two.',
          solution: 'Sol. Name the drunk band first: 600–700 nm is the deep-red shelf of the register, photons worth 170.7–203 kJ mol⁻¹, and Cu²⁺(aq) swallows it whole. Now, subtract: white light offered every band from 400 to 700; remove red 600–700 and the remaining bands travel on — the survivor is the complement of red, which the eye reads as pale blue. So, state the law: a thing’s color is the light it refuses; the eye sees the survivor — absorption names the drunk band, the visible color names what is left. So, check the direction as a guard against error: had the ion drunk blue 450–500 instead, the survivor would sit on the red side and the beaker would blush — the pale blue we observe is the fingerprint of a red drinker, never of a blue one. Hence, Cu²⁺(aq) drinks the red band 600–700 nm at 170.7–203 kJ mol⁻¹, and by the complement law the eye banks the survivor: pale blue.',
          answer: 'drunk: red 600–700 nm (170.7–203 kJ mol⁻¹); banked: pale blue — the complement of the refused red',
          figures: [{ caption: 'the complement ledger: Cu²⁺(aq) drinks the red band 600–700 nm at 170.7–203 kJ mol⁻¹, the drink removes red from the light, and the eye banks the pale blue survivor', svg: fphys10P(640, 330, 'The complement ledger as three stacked boxes with arrows: copper two plus solution drinks the red band 600 to 700 nanometres at 170.7 to 203 kilojoules per mole; the drink removes red from the passing light so it never reaches the eye; the survivor banks pale blue and the eye sees the light that was never drunk', [
            t10p(320, 24, 'the complement ledger — what Cu²⁺ drinks, what the eye banks', 14.5, f10P.ink, 'middle', '700'),
            b10p(40, 44, 560, 64, f10P.white, f10P.sep, 6),
            t10p(320, 68, 'Cu²⁺(aq) drinks the red band — 600 to 700 nm', 13, f10P.ink, 'middle', '700'),
            t10p(320, 90, 'photon energies 170.7–203 kJ mol⁻¹, swallowed whole', 11.5, f10P.tealInk, 'middle'),
            a10p(320, 112, 320, 128, f10P.ink, 2),
            b10p(40, 132, 560, 64, f10P.white, f10P.sep, 6),
            t10p(320, 156, 'red refused means red removed — it never reaches the eye', 13, f10P.ink, 'middle', '700'),
            t10p(320, 178, 'the solution cannot store the drink; it can only refuse', 11.5, f10P.tealInk, 'middle'),
            a10p(320, 200, 320, 216, f10P.ink, 2),
            b10p(40, 220, 560, 64, f10P.panel, f10P.teal, 6),
            t10p(320, 244, 'the survivor banks pale blue — the complement of red', 13, f10P.ink, 'middle', '700'),
            t10p(320, 266, 'the eye sees the light that was never drunk', 11.5, f10P.tealInk, 'middle'),
          ]) }] },
        { q: 'A leaf looks green all summer. Walk the complement law through chlorophyll’s drinks — red 600–700 and blue 450–500 — to explain the green survivor, then predict what a leaf that drank everywhere except red would look like.',
          solution: 'Sol. List chlorophyll’s drinks: the red band 600–700 nm and the blue band 450–500 nm both vanish into the leaf’s chemistry. Now, subtract both from the white-light offering: the middle bands survive — green 500–570 rides through un-drunk, reflects off the leaf, and lands on the eye. So, read the law: the leaf’s color is not a color it makes or keeps; it is the light chlorophyll refuses, and the survivor banks green. So, run the reverse case: a leaf that drank every band except red would leave red 620–700 as its survivor, and the complement law predicts a red leaf — the autumn hedge, wearing the band it no longer drinks. Hence, chlorophyll’s red-and-blue drinks leave green 500–570 as the survivor the eye banks; a drink-everything-but-red leaf would bank red instead.',
          answer: 'chlorophyll drinks red 600–700 and blue 450–500, so green 500–570 survives and banks; drink-all-but-red would bank a red leaf' },
        { q: 'One sodium line, two machines: a flame test drinks 589 nm out of a passing beam, and a streetlamp emits 589 nm into the night. Price the line through the wave ledger, then explain why absorption and emission are one law in two directions.',
          solution: 'Sol. Price the line once: λ = 589 nm gives ν = c/λ = 5.09 × 10¹⁴ Hz and ν̄ = 1/λ = 1.698 × 10⁴ cm⁻¹ — the photon’s address, independent of which way it will travel. Now, run the flame: sodium atoms drink a 589 nm photon, the energy lifts an electron up its ladder, and the wavelength is removed from the passing beam — absorption, the up direction, written as a dark line. So, run the lamp: excited sodium atoms let the electron fall back down, and the fall pays the photon back at exactly 589 nm — emission, the down direction, written as bright yellow light. So, see the single law: the same gap prices the photon both ways, because the step up and the step down are the same step; the flame banks a subtraction where the lamp banks an addition. Hence, sodium’s line reads 5.09 × 10¹⁴ Hz and 1.698 × 10⁴ cm⁻¹, and absorption versus emission is one electronic transition run up or down the same staircase.',
          answer: '589 nm = 5.09 × 10¹⁴ Hz = 1.698 × 10⁴ cm⁻¹ — the flame drinks it up, the lamp pays it back down' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'The wave triangle prices every photon. Which line states it correctly?',
        options: ['c = λν, and the wavenumber ν̄ = 1/λ quoted in cm⁻¹', 'c = ν/λ, and the wavenumber ν̄ = λ', 'c = λ + ν, and the wavenumber ν̄ = 1/λ quoted in hertz', 'c = λν only for red light; violet needs its own triangle', 'ν̄ = 1/λ quoted in nanometres, and frequency carries cm⁻¹'],
        answer: 0,
        explain: 'The triangle is c = λν — the fixed speed of light equals wavelength times frequency — and the wavenumber is the wavelength flipped, ν̄ = 1/λ quoted in cm⁻¹, so option A is the pinned pair. Option B inverts both statements: dividing frequency by wavelength produces no speed at all. Option C adds two unlike units and swaps the wavenumber’s unit into hertz, which belongs to frequency. Option D invents an exception no triangle has — one law prices violet and red alike. Option E swaps the two rulers’ units: wavenumber lives in cm⁻¹, frequency in hertz.' },
      { q: 'Walk the register’s violet end: a photon at 400 nm carries —',
        options: ['ν = 4.28 × 10¹⁴ Hz and 170.7 kJ mol⁻¹ — the red end’s numbers', 'ν = 5.09 × 10¹⁴ Hz and 1.698 × 10⁴ cm⁻¹ — sodium’s line', 'ν = 7.49 × 10¹⁴ Hz but only 170.7 kJ mol⁻¹', 'ν = 7.49 × 10¹⁴ Hz and 298.9 kJ mol⁻¹', 'a wavenumber of 2.222 × 10⁴ cm⁻¹ instead of any frequency'],
        answer: 3,
        explain: 'At λ = 400 nm the triangle gives ν = c/λ = 2.998 × 10⁸ ÷ 400 × 10⁻⁹ = 7.49 × 10¹⁴ Hz, and the register prices that photon at 298.9 kJ mol⁻¹ — option D, the two-end walk’s short end. Option A quotes the red end at 700 nm. Option B quotes sodium’s 589 nm line, the yellow band. Option C pairs violet’s frequency with red’s energy — frequency and energy climb together, never apart. Option E quotes the 450 nm wavenumber: the wrong line and the wrong ruler for this question.' },
      { q: 'Sodium’s streetlight line is 589 nm. Its full wave-ledger entry reads —',
        options: ['yellow band — but at 450–500 nm with ν = 6.662 × 10¹⁴ Hz', 'orange band, 590–620 nm, with ν = 5.09 × 10¹⁴ Hz', 'yellow band, 570–590 nm, but ν̄ = 2.222 × 10⁴ cm⁻¹', 'green band, 500–570 nm, with ν = 7.49 × 10¹⁴ Hz', 'yellow band, 570–590 nm, with ν = 5.09 × 10¹⁴ Hz and ν̄ = 1.698 × 10⁴ cm⁻¹'],
        answer: 4,
        explain: '589 nm sits between 570 and 590 — the yellow band, one nanometre shy of orange — and the walk prices it at ν = 5.09 × 10¹⁴ Hz and ν̄ = 1.698 × 10⁴ cm⁻¹, which is option E complete: band, frequency, and wavenumber all correct. Option A names the band wrongly and borrows the 450 nm frequency. Option B is one band off — 589 has not yet crossed 590. Option C places the band rightly but steals the blue line’s wavenumber. Option D files sodium under green with violet’s frequency.' },
      { q: 'A beaker of Cu²⁺(aq) glows pale blue. The complement law says —',
        options: ['the solution drinks red 600–700 nm; the pale blue survivor reaches the eye', 'the solution drinks blue 450–500 nm; the red survivor reaches the eye', 'the solution makes pale blue light and emits it', 'the solution reflects only violet photons and drinks nothing visible', 'the pale blue is the color of the photons the solution drank'],
        answer: 0,
        explain: 'Color is the light refused: Cu²⁺(aq) drinks the red band 600–700 nm, the complement survives the subtraction, and the eye banks pale blue — option A. Option B reverses the ledger: drinking blue would bank red, not blue. Option C confuses absorption with emission — the solution is not a lamp; it holds no excited atoms and emits nothing. Option D claims no visible drink at all, which would leave white light untouched and no color to see. Option E names the drunk photons as the seen color — but the drunk band is precisely what the eye is never shown.' },
      { q: 'The sky is blue. The wave ledger’s honest one-line account is —',
        options: ['the ocean’s color reflects upward and paints the sky', 'air scatters short wavelengths hardest — Rayleigh scatter ∝ 1/λ⁴, so the violet-and-blue end fills the dome', 'the sky emits blue photons it stored overnight', 'oxygen molecules are blue dye, and the air is simply full of them', 'Rayleigh scatter grows as λ⁴, so red is scattered hardest'],
        answer: 1,
        explain: 'Rayleigh scatter prices the redirect by 1/λ⁴: the shorter the wavelength, the harder the bounce, so the violet-and-blue end is thrown across the whole dome while red runs nearly straight — option B, with the full account honestly owned by the physics book. Option A fails on geometry: the blue is overhead, the ocean below. Option C treats the sky as a lamp, contradicting the emission register. Option D mistakes scatter for pigment — thin air holds no dye, and the color fades at altitude for a redirect reason. Option E flips the law: scatter weakens as wavelength grows, which is exactly why red survives long paths and sunsets run red.' },
    ] },
  ],
}


export const chapter10: Chapter = {
  number: 10,
  slug: 'spectroscopy-foundations',
  title: 'Spectroscopy Foundations',
  summary:
    'The light-matter ledger for the chemist: the electromagnetic register read by energy (the sodium walk 589 nm priced end to end); Beer-Lambert’s law computed for the analytical book; rotational and vibrational tasters with the selection-rule idea told gently (HCl read from both ends); the electronic register previewed for the quantum-chemistry book’s doorway; the ten-family characterisation census; and the wave ledger closed on color itself.',
  status: 'complete',
  lessons: [lessonFphys1001, lessonFphys1002, lessonFphys1003, lessonFphys1004, lessonFphys1005, lessonFphys1006],
}
