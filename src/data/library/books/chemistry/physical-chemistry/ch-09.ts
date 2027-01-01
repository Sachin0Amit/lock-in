import type { Chapter, Lesson } from '../../../types'

/**
 * Physical Chemistry — chapter 9 "The Gaseous and Surface Registers"
 * (CLOSED COMPLETE by the CHEMISTRY LANE RUN 27, 2027-01-01 — the 05:35 IST
 * fire, job 593297; nine seats banked harness-green by RUN 26's degraded-
 * gateway ladder (2026-12-31), seat 9.8 DIRECT-WRITTEN by the orchestrator
 * this run on its banked spec after four empty gateway deaths — the
 * orchestrator-direct-write law binds; assembled byte-pass-through, every
 * helper family disjoint per the chapter contract; pin_check_fphys9.py
 * 92/92 green BEFORE any prose existed).
 *
 * The ten seats: 9.1 'Real Gases Again' (the van der Waals inventory, the
 * CO2 walk P_vdw 11.83 vs P_ideal 12.47 bar with Z 0.949, the Boyle
 * temperature 1,027 K, the critical-constant register CO2 304.1 K / 73.9
 * bar from Pc a/(27b²) and Tc 8a/(27Rb)); 9.2 'Adsorption Crafts' (the
 * adsorbate-on-adsorbent census, exothermic dH_ads < 0, the physisorption
 * 20-40 kJ/mol and chemisorption 80-240 kJ/mol bands, the vacuum/gas-mask/
 * chromatography/desiccant applications); 9.3 'The Colloid Census'
 * (lyophilic vs lyophobic, multimolecular/macromolecular/associated,
 * Tyndall, Brownian, electrophoresis, dialysis, Hardy-Schulze
 * Na+ < Ca2+ < Al3+ on a negative sol); 9.4 'The Kinetic Theory and the
 * Molecular Speeds' (u_rms/u_av/u_mp = 1 : 1.128 : 1.224, O2 483.5 m/s at
 * 300 K, H2 1,934 m/s, the H2/O2 ratio 4.00, the sqrt-2 climb to 683.9);
 * 9.5 'Physisorption against Chemisorption: The Isotherm Crafts'
 * (Freundlich x/m = k·p^(1/n) walked k 0.5 n 2: 1.000 at 4 kPa, 1.500 at
 * 9 kPa; Langmuir K 0.5: 0.3333 at 1 kPa saturating to 0.9091 at 20);
 * 9.6 'Emulsions, Surfactants and Micelles' (o/w milk vs w/o butter, soap
 * C17H35COO-Na+ two-faced, micelles above the CMC, cleansing =
 * emulsification); 9.7 'Intermolecular Forces and the Liquid State' (the
 * four-tug ladder, the bp register H2O 373 vs H2S 213, HF 293 vs HCl 188,
 * NH3 240 vs PH3 186, the held-but-sliding truce); 9.8 'Vapour Pressure,
 * Surface Tension and Viscosity of Liquids' (the dynamic-equilibrium
 * escape meter at 2.33e3 Pa, the boiling ceiling law, gamma 7.28e-2 N/m,
 * the capillary walk 29.7 -> 59.4 mm under h = 2*gamma*cos(theta)/(rho*g*r),
 * Poiseuille flow ∝ r⁴, 1 Pa·s = 10 poise); 9.9 'Surfaces and Interfaces'
 * (heterogeneous catalysis via adsorption, the Haber Fe + K2O/Al2O3, the
 * contact V2O5, the Ostwald Pt, the CO poison census); 9.10 'Maxwell's
 * Distribution of Speeds' (the speed bell peaking at u_mp, rms > av > mp,
 * the tail ~ e^(-4.5) ≈ 1.11%, higher T broadens, heavier sits lower-left).
 *
 * Rasters: 10 AI-generated scenes (instrument (b) of the three-instrument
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
 * pin_check_fphys9.py 92/92; quiz keys probed free against the LIVE
 * 1,212-key bank before seating, all banked-disjoint), the born-ELI5 law
 * (amendments 17+18 — every seat authored in the little-reader voice from
 * the first draft, definition callouts carrying their 'In five-year-old
 * words:' glosses, the Cengage staircase kept).
 */


// Seat 9.1 · 'Real Gases Again' · helper family A (f9A / g9A / fphys9A / *9a)
// — names disjoint from every sibling seat's family (9.2 owns f9B…/t9b…, 9.3
//   owns f9C…/t9c…, and so on to 9.10), per the chapter contract in
//   docs/research/fphys-ch09-wip/SPEC_CORE.md.
// Import note: the seat brief's '../../../../src' path climbs above the repo
// root (no src/ exists there); the three-level path below is the one every
// sibling part compiles with and resolves to src/data/library/types.

const f9A = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g9A = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

export const fphys9A = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
export const t9a = (x: number, y: number, s: string, size = 13, color = f9A.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g9A}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const t9ap = (x: number, y: number, s: string, size = 13, color = f9A.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${g9A}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const l9a = (x1: number, y1: number, x2: number, y2: number, color = f9A.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
export const b9a = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
export const c9a = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
export const a9a = (x1: number, y1: number, x2: number, y2: number, color = f9A.ink, w = 1.8, dash = ''): string =>
  l9a(x1, y1, x2, y2, color, w, dash) + c9a(x2, y2, 3.5, color)
export const d9a = (cx: number, cy: number, fill = f9A.orange, r = 4.5): string => c9a(cx, cy, r, fill)

/* Figure 1 geometry — the Z story as curves: axes with pressure running right
 * and Z running up, the ideal line dashed flat at Z = 1, a typical gas curve
 * dipping below it (attractions) and climbing over later (repulsions) with an
 * open circle marking the climb-back crossing, a light-gas curve rising from
 * the start, and a two-row legend low in the empty plot corners. */

/* Figure 2 geometry — the carbon dioxide walk as a ledger: push box (12.745
 * bar), pull-tax box (0.915 bar, subtracted), verdict box (11.83 bar against
 * the ideal 12.47 bar), then a teal strip converting the gap into Z = 0.949. */

/* Figure 3 geometry — the isotherm family in three side-by-side panels: above
 * Tc smooth, just below Tc a short flat stretch, well below Tc a long one;
 * each panel carries its own mini-axes and a one-line note; a teal verdict
 * strip states the plateau-shrink law and the critical point. */

/* Figure 4 geometry — the critical-temperature register as six horizontal
 * bars on one 0–400 K scale with faint grid lines, value pills riding inside
 * the two long bars and beside the four short ones, a dashed 300 K walk
 * marker, and an amber verdict strip on the ceiling law. */

/* Solution figure S1 geometry — the walk ledger: four boxes (push 12.745,
 * pull tax 0.915, vdw 11.83, ideal 12.47) feeding a teal Z = 0.949 verdict. */

/* Solution figure S2 geometry — the critical walk: three boxes (Pc 73.8 bar,
 * Tc 304.0 K, Vc 0.1286 dm³) feeding a teal agrees-with-register verdict. */



// Seat 9.2 · 'Adsorption Crafts' · helper family 9B (f9B / g9B / fphys9B / *9b)
// — names disjoint from every sibling seat's helpers (9.1 owns *9a, 9.3 owns *9c, 9.4 owns *9d,
//   9.5 owns *9e, 9.6 owns *9f, 9.7 owns *9g, 9.8 owns *9h, 9.9 owns *9i, 9.10 owns *9j),
//   per the chapter contract (docs/research/fphys-ch09-wip/SPEC_CORE.md).

export const f9B = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#99f6e4', ice: '#ccfbf1', white: '#ffffff', paper: '#fffdf5' }
export const g9B = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

export const fphys9B = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
export const t9b = (x: number, y: number, s: string, size = 13, color = f9B.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g9B}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const l9b = (x1: number, y1: number, x2: number, y2: number, color = f9B.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
export const b9b = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
export const c9b = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
export const a9b = (x1: number, y1: number, x2: number, y2: number, color = f9B.ink, w = 1.8, dash = ''): string =>
  l9b(x1, y1, x2, y2, color, w, dash) + c9b(x2, y2, 3.5, color)
export const d9b = (cx: number, cy: number, fill = f9B.orange, r = 4.5): string => c9b(cx, cy, r, fill)

/* Figure 1 geometry — the surface-forces map: left panel a lattice of adsorbent particles
 * (8 × 4 discs) with an interior particle's four pulls balanced and an edge particle's net
 * pull pointing inward; right panel the energy well (energy vs distance) with the adsorbed
 * minimum below the zero line and a repulsion wall too close in; teal verdict box banks the
 * surface-energy reading. */

/* Figure 2 geometry — the ΔG ladder: three full-width boxes (ΔH(ads) < 0 gain, ΔS < 0 price,
 * the referee ΔG = ΔH − TΔS) joined by amber arrows, teal verdict box on low-T spontaneity,
 * one footer line. */

/* Figure 3 geometry — the decay map: amount held vs temperature, physisorption falling steeply,
 * chemisorption persisting to far higher T, desorption arrow overhead, two dashed release stubs
 * at 400 K and 833 K tied to the seat's own exercise walks, teal verdict box. */

/* Figure 4 geometry — the applications map: six craft boxes in two rows (gas masks, high-vacuum
 * pumps, silica-gel desiccants, chromatography, ion exchangers, froth flotation), each with an
 * icon disc, two description lines and a band tag, teal verdict box on the shared hunger. */

/* Solution figure S1 geometry — the band-top walk: pair stated (−40 kJ mol⁻¹, −100 J K⁻¹ mol⁻¹),
 * unit match and TΔS = −30, ΔG = −10 kJ mol⁻¹ verdict with release T = 400 K, footer on the band. */

/* Solution figure S2 geometry — the chemisorption walk: pair stated (−150 kJ mol⁻¹, −180 J K⁻¹ mol⁻¹),
 * TΔS = −54 and ΔG = −96 kJ mol⁻¹, verdict release ≈ 833 K with the 400 K comparison, footer teasing 9.5. */



// Seat 9.3 · 'The Colloid Census' · helper family 9C (f9C / g9C / fphys9C / *9c)
// — names disjoint from every sibling seat's helpers (9.1 owns *9a, 9.2 owns *9b, 9.4 owns *9d,
//   9.5 owns *9e, 9.6 owns *9f, 9.7 owns *9g, 9.8 owns *9h, 9.9 owns *9i, 9.10 owns *9j),
//   per the chapter contract (docs/research/fphys-ch09-wip/SPEC_CORE.md).

export const f9C = { ink: '#1e3a8a', mid: '#0284c7', violet: '#6d28d9', sky: '#0284c7', skyInk: '#075985', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#dbeafe', panel2: '#ede9fe', sep: '#93c5fd', faint: '#cffafe', ice: '#e0f2fe', white: '#ffffff', paper: '#fffdf5' }
export const g9C = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

export const fphys9C = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
export const t9c = (x: number, y: number, s: string, size = 13, color = f9C.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g9C}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const l9c = (x1: number, y1: number, x2: number, y2: number, color = f9C.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
export const b9c = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
export const c9c = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
export const a9c = (x1: number, y1: number, x2: number, y2: number, color = f9C.ink, w = 1.8, dash = ''): string =>
  l9c(x1, y1, x2, y2, color, w, dash) + c9c(x2, y2, 3.5, color)
export const d9c = (cx: number, cy: number, fill = f9C.orange, r = 4.5): string => c9c(cx, cy, r, fill)

/* Figure 1 geometry — the size ladder: three band boxes (true solution under 1 nm, the colloid
 * window 1–1000 nm drawn taller and central, suspension over 1000 nm), particle dots sized to
 * each kingdom, dashed boundary ticks labelled 1 nm and 1000 nm, a nanometre note and a teal
 * verdict panel on the between-world plus the filter-paper footer. */

/* Figure 2 geometry — the three families map: three tall boxes (multimolecular, macromolecular,
 * associated) each with an icon disc, two build lines, a pinned examples line and a temperament
 * pill; teal verdict panel on temperament against build; footer teasing lesson 9.6 and the CMC. */

/* Figure 3 geometry — the Tyndall beam anatomy: left panel a torch in clean air with a dashed
 * invisible beam, right panel a torch in fog with a widening beam cone and glowing droplet
 * rings, a small arrow between panels, teal verdict panel and a sky-blue scattering footer. */

/* Figure 4 geometry — the Hardy-Schulze valency ladder: three step boxes ascending (Na⁺ +1,
 * Ca²⁺ +2, Al³⁺ +3) with a rising power arrow at the left and step arrows between rungs, a
 * header naming the negative sol, and an inverse strip pairing power with coagulation value. */

/* Solution figure S1 geometry — the family sort walk: gold sol, starch sol and soap past the
 * CMC each boxed with its build and reason, arrows down the chain, teal verdict shelf and a
 * temperament footer. */

/* Solution figure S2 geometry — the As₂S₃ Hardy-Schulze walk: the negative-sol setup, the
 * pinned valency ladder, the inverse-value flip, teal verdict on AlCl₃ and the positive-sol
 * mirror footer. */



// Seat 9.4 · 'The Kinetic Theory and the Molecular Speeds' · helper family 9D
// (f9D / g9D / fphys9D / t9d / l9d / b9d / c9d / d9d / a9d) — names disjoint from
// every sibling seat's helpers (9.1 owns *9a, 9.2 owns *9b, 9.3 owns *9c, 9.5 owns *9e,
// 9.6 owns *9f, 9.7 owns *9g, 9.8 owns *9h, 9.9 owns *9i, 9.10 owns *9j),
// per the chapter contract (docs/research/fphys-ch09-wip/SPEC_CORE.md).
// Engine truth: pin_check_fphys9.py — O₂ 483.5, N₂ 516.9, H₂ 1934 m s⁻¹ at 300 K;
// ratios 1 : 1.128 : 1.224; H₂/O₂ = 4.00 = √(32/2); ×√2 = 1.4142; 600 K O₂ = 683.9 m s⁻¹.

export const f9D = { ink: '#1e3a8a', mid: '#0284c7', violet: '#6d28d9', sky: '#0284c7', skyInk: '#075985', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#dbeafe', panel2: '#ede9fe', sep: '#93c5fd', faint: '#cffafe', ice: '#e0f2fe', white: '#ffffff', paper: '#fffdf5' }
export const g9D = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

export const fphys9D = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
export const t9d = (x: number, y: number, s: string, size = 13, color = f9D.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g9D}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const l9d = (x1: number, y1: number, x2: number, y2: number, color = f9D.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
export const b9d = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
export const c9d = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
export const a9d = (x1: number, y1: number, x2: number, y2: number, color = f9D.ink, w = 1.8, dash = ''): string =>
  l9d(x1, y1, x2, y2, color, w, dash) + c9d(x2, y2, 3.5, color)
export const d9d = (cx: number, cy: number, fill = f9D.orange, r = 4.5): string => c9d(cx, cy, r, fill)

/* Figure 1 geometry — the three-speeds ladder: three ascending step boxes (most probable 394.8,
 * average 445.5, rms 483.5 m s⁻¹ for O₂ at 300 K) each with its name, symbol, value, ratio rung
 * and a one-line averaging rule; amber step arrows between boxes; a teal verdict panel carrying
 * the pinned ratio 1 : 1.128 : 1.224 and the one-family note; footer on what is held fixed. */

/* Figure 2 geometry — the 300 K walk ladder: a baseline at y320 with three scale bars (O₂ 61 px,
 * N₂ 65 px, H₂ 242 px tall), value labels above each bar, gas-and-mass labels below, a scale
 * note at top left, a teal verdict panel pinning the three walks and the 4.00 ratio, and a
 * footer summarising the walk (7482.6 ÷ M, then root). */

/* Figure 3 geometry — the mass-vs-speed mirror: light panel (H₂, 2 g mol⁻¹, 1934 m s⁻¹, three
 * green up-arrows) against heavy panel (O₂, 32 g mol⁻¹, 483.5 m s⁻¹, three orange down-arrows),
 * a 300 K pill spine between panels, under-panel temperament tags, teal verdict with the
 * 1/√M law and the √(32/2) = √16 = 4.00 ratio, and two footers (N₂ between; the two halves). */

/* Figure 4 geometry — the temperature ×√2 mirror: two thermometer panels (300 K low mercury,
 * 600 K high mercury) each carrying its O₂ speed and its 3/2 RT energy purse, an amber ×1.4142
 * arrow between, a two-line note (speed ×1.4142, energy ×2), a teal verdict with the pinned
 * 483.5 → 683.9 walk, and footers on kelvin-only and the square-root signature. */

/* Solution figure S1 geometry — the 600 K walk: four stacked panels (setup with kg conversion,
 * the √T law, the two-road walk ×1.4142 and direct √(3 × 8.314 × 600 ÷ 0.032), teal verdict
 * 683.9 m s⁻¹ with the energy check 3741.3 → 7482.6 J) and a footer squaring the factor. */

/* Solution figure S2 geometry — the H₂ vs O₂ ratio walk: four stacked panels (setup with both
 * molar masses at 300 K, the ratio law with cancellations, the walk √(32 ÷ 2) = √16 = 4.00 with
 * the register check 1934 ÷ 483.5, teal verdict) and a mirror-check footer (483.5 × 4 = 1934). */



// Seat 9.5 · 'Physisorption against Chemisorption: The Isotherm Crafts' · helper family 9E
// (f9E / g9E / fphys9E / *9e) — names disjoint from every sibling seat's family (9.1 owns *9a,
//   9.2 owns *9b, 9.3 owns *9c, 9.4 owns *9d, 9.6 owns *9f, and so on to 9.10), per the chapter
//   contract in docs/research/fphys-ch09-wip/SPEC_CORE.md.

export const f9E = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#99f6e4', ice: '#ccfbf1', white: '#ffffff', paper: '#fffdf5' }
export const g9E = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

export const fphys9E = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
export const t9e = (x: number, y: number, s: string, size = 13, color = f9E.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g9E}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const l9e = (x1: number, y1: number, x2: number, y2: number, color = f9E.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
export const b9e = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
export const c9e = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
export const a9e = (x1: number, y1: number, x2: number, y2: number, color = f9E.ink, w = 1.8, dash = ''): string =>
  l9e(x1, y1, x2, y2, color, w, dash) + c9e(x2, y2, 3.5, color)
export const d9e = (cx: number, cy: number, fill = f9E.orange, r = 4.5): string => c9e(cx, cy, r, fill)

/* Figure 1 geometry — the two-crafts map: left panel a physisorption slab with three stacked
 * layers of guest discs joined by dashed faint-tug connectors (multilayer, reversible); right
 * panel a chemisorption slab with one bonded row of discs plus one refused guest hovering above
 * (monolayer, specific); each panel carries its own ΔH band pill; teal verdict box banks the
 * velcro-versus-weld reading. */

/* Figure 2 geometry — the Freundlich log-log line: axes log p (right) and log(x/m) (up), the
 * straight signature line from the amber intercept dot log k through the two pinned reads
 * (4 kPa → 1.000, 9 kPa → 1.500) and a hollow 16 kPa → 2.000 marker for the exercise walk,
 * a red note that the line never levels, slope tag 1/n = 0.5, teal footer. */

/* Figure 3 geometry — the Langmuir curve: axes p (kPa) and x/m, a dashed teal monolayer ceiling
 * at x/m → 1, the rising curve bending flat, three pinned points (1 kPa → 0.3333, 4 kPa →
 * 0.6667, 20 kPa → 0.9091) with axis ticks, a teal leader tagging the ≈ linear low-p start
 * (0.1 kPa → 0.0476), flattening note and a low-p/high-p footer. */

/* Figure 4 geometry — the enthalpy ladder: two magnitude bars on one depth axis, the
 * physisorption band 20–40 darkened inside its faint run, the chemisorption band 80–240 dark
 * inside its long run, scale ticks 0–250, craft annotations above and between the bars, teal
 * verdict box on the tenfold depth gap. */

/* Solution figure S1 geometry — the 16 kPa walk: pair stated (k 0.5, n 2 → x/m = k·√p),
 * √16 = 4 → x/m 2.000, ratio check (p ×4 lifts x/m ×2, power ½), teal verdict with the log-line
 * cross-check and the no-ceiling footer. */

/* Solution figure S2 geometry — the low-p read: p 0.1 kPa → K·p 0.05, exact 0.05 ÷ 1.05 =
 * 0.0476 against the ≈ K·p shortcut, contrast at 20 kPa (0.9091 near the ceiling), teal verdict
 * on the ≈ linear start and the shortcut that dies at high p. */



// Seat 9.6 · 'Emulsions, Surfactants and Micelles' · helper family 9F
// (f9F / g9F / fphys9F / *9f) — names disjoint from every sibling seat's family (9.1 owns *9a,
//   9.2 owns *9b, 9.3 owns *9c, 9.4 owns *9d, 9.5 owns *9e, 9.7 owns *9g, and so on to 9.10), per
//   the chapter contract in docs/research/fphys-ch09-wip/SPEC_CORE.md.

export const f9F = { ink: '#1e3a5f', mid: '#0284c7', teal: '#0e7490', tealInk: '#155e75', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#15803d', panel: '#dbeafe', panel2: '#ffedd5', sep: '#fbbf24', faint: '#a5f3fc', ice: '#e0f2fe', white: '#ffffff', paper: '#fffdf5' }
export const g9F = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

export const fphys9F = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
export const t9f = (x: number, y: number, s: string, size = 13, color = f9F.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g9F}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const l9f = (x1: number, y1: number, x2: number, y2: number, color = f9F.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
export const b9f = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
export const c9f = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
export const a9f = (x1: number, y1: number, x2: number, y2: number, color = f9F.ink, w = 1.8, dash = ''): string =>
  l9f(x1, y1, x2, y2, color, w, dash) + c9f(x2, y2, 3.5, color)
export const d9f = (cx: number, cy: number, fill = f9F.orange, r = 4.5): string => c9f(cx, cy, r, fill)

/* Figure 1 geometry — the two-directions mirror: left panel an o/w water sea (ice) carrying amber
 * oil droplets with the members milk · vanishing cream · mayonnaise pill-named below; right panel
 * a w/o oil sea (panel2) carrying ice-blue water droplets with the members butter · cold cream;
 * a banner settles the who-surrounds-whom rule. */

/* Figure 2 geometry — the surfactant anatomy: one tadpole soap molecule drawn at full width, the
 * round hydrophilic head –COO⁻Na⁺ on the water side (ice pill) and the zig-zag hydrophobic tail
 * C₁₇H₃₅ diving toward the grease side (panel2 pill), end labels, captions under each half and a
 * banner that names sodium stearate and the two-faced matchstick analogy. */

/* Figure 3 geometry — the micelle cross-section: a water field (ice) holding the finished club,
 * sixteen hydrophilic heads ringed outside sixteen inward tails around a sep grease core; three
 * annotation cards on the right (tails hide inside · grease rides the core · the CMC switch) tied
 * by dashed leaders; banner pins tails in, heads out. */

/* Figure 4 geometry — the cleansing walk as a four-panel strip: the greasy plate refusing plain
 * water, soap molecules arriving head-up tail-down, tails diving as a micelle closes, and the
 * rinse arrows carrying the loaded club away; banner states cleansing is emulsification. */

/* Solution figure S1 geometry — the churn flip: cream panel (o/w, fat droplets in an ice sea) →
 * amber churn arrow → butter panel (w/o, water droplets in a panel2 fat sea); teal verdict box
 * banks the seat-swap census. */

/* Solution figure S2 geometry — the CMC switch: dilute panel with solo tadpoles scattered in an
 * ice sea, add-soap arrow, concentrated panel with one formed micelle (heads ringed, tails in,
 * sep core) plus one leftover solo; teal verdict box banks the threshold census. */



// Seat 9.7 · 'Intermolecular Forces and the Liquid State' · helper family 9G
// (f9G / g9G / fphys9G / *9g) — names disjoint from every sibling seat's family (9.1 owns *9a,
//   9.2 owns *9b, 9.3 owns *9c, 9.4 owns *9d, 9.5 owns *9e, 9.6 owns *9f, and so on to 9.10), per
//   the chapter contract in docs/research/fphys-ch09-wip/SPEC_CORE.md.

export const f9G = { ink: '#1e3a8a', blue: '#0ea5e9', sky: '#0ea5e9', skyInk: '#0369a1', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#dbeafe', panel2: '#e0f2fe', sep: '#93c5fd', faint: '#bfdbfe', ice: '#cffafe', white: '#ffffff', paper: '#fffdf5' }
export const g9G = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

export const fphys9G = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
export const t9g = (x: number, y: number, s: string, size = 13, color = f9G.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g9G}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const t9gp = (x: number, y: number, s: string, size = 13, color = f9G.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${g9G}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const l9g = (x1: number, y1: number, x2: number, y2: number, color = f9G.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
export const b9g = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
export const c9g = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
export const a9g = (x1: number, y1: number, x2: number, y2: number, color = f9G.ink, w = 1.8, dash = ''): string =>
  l9g(x1, y1, x2, y2, color, w, dash) + c9g(x2, y2, 3.5, color)
export const d9g = (cx: number, cy: number, fill = f9G.orange, r = 4.5): string => c9g(cx, cy, r, fill)

/* Figure 1 geometry — the four-tug strength ladder: four stacked rungs, weakest at the bottom
 * (dispersion, white/teal) climbing to the champion on top (ion-dipole, blue/red), each rung a
 * full-width plate carrying its name, its "what it needs" line and a right-hand rank pill, with a
 * stronger/weaker spine arrow on the left margin and a two-line footer on mixing tugs. */

/* Figure 2 geometry — water's hydrogen-bond anatomy: a central water (red O, two white H, two
 * lone-pair dot pairs above the O) catching two dashed O–H···O bonds from neighbours (top and
 * left) and reaching out with its two H hooks to two more neighbours below, δ⁻ on O, δ⁺ on every
 * H, plus the rule-of-the-bond footer. */

/* Figure 3 geometry — the boiling-point register as a skyline: three twin-tower panels (water
 * 373 K over H₂S 213 K, HF 293 K over HCl 188 K, NH₃ 240 K over PH₃ 186 K), bar heights
 * proportional to kelvin, red H-bonds tags under the light partner, no-H-bond tags under the
 * heavy partner, and a two-line footer naming the N–O–F rule. */

/* Figure 4 geometry — the freedom map: three panels of the same molecular crowd — a lined lattice
 * (solid), a sliding crowd with faint grip lines and one mid-slide hop arrow (liquid), and four
 * flyers with dashed motion arrows (gas) — over a two-line footer stating the truce. */

/* Solution figure S1 geometry — the water-versus-H₂S walk: twin bars 373 K vs 213 K on a shared
 * baseline, H-bonds tint tags beneath, and a right panel that defeats the mass objection line by
 * line, with a register footer. */

/* Solution figure S2 geometry — the HF-versus-HCl walk: twin bars 293 K vs 188 K, chain tint tags,
 * and a right panel crediting small electron-hungry F and excusing big padded Cl, register footer. */



// Seat 9.8 · 'Vapour Pressure, Surface Tension and Viscosity of Liquids' ·
// helper family H (f9H / g9H / fphys9H / *9h) — names disjoint from every
// sibling seat's family (9.7 owns f9G…/t9g…, 9.9 owns f9I…/t9i…), per the
// chapter contract in docs/research/fphys-ch09-wip/SPEC_CORE.md.
// DIRECT-WRITTEN by the orchestrator in CHEMISTRY RUN 27 (2027-01-01, the
// 05:35 IST fire) on its banked spec, after the four empty gateway deaths of
// RUN 26 — the orchestrator-direct-write law binds (protocol v9.1).
// Engine truth: pin_check_fphys9.py 92/92 ALL GREEN. Every number quoted in
// this lesson lives in that engine's 9.8 register (gamma 7.28e-2 N/m, vapour
// pressure 2.33e3 Pa at 20 C, capillary walks 29.7 mm at r 0.5 mm and
// 59.4 mm at r 0.25 mm, 1 Pa.s = 10 poise, Poiseuille flow ∝ r⁴) or is a
// trivial derivation from it.

const f9H = { ink: '#14532d', mid: '#16a34a', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#15803d', panel: '#f0fdf4', panel2: '#fefce8', sep: '#fde68a', sky: '#e0f2fe', skyInk: '#075985', ice: '#ecfeff', white: '#ffffff', paper: '#fffdf5' }
const g9H = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

export const fphys9H = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
export const t9h = (x: number, y: number, s: string, size = 13, color = f9H.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g9H}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const l9h = (x1: number, y1: number, x2: number, y2: number, color = f9H.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
export const b9h = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
export const c9h = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
export const a9h = (x1: number, y1: number, x2: number, y2: number, color = f9H.ink, w = 1.8, dash = ''): string =>
  l9h(x1, y1, x2, y2, color, w, dash) + c9h(x2, y2, 3.5, color)
export const d9h = (cx: number, cy: number, fill = f9H.orange, r = 4.5): string => c9h(cx, cy, r, fill)

/* Figure 1 geometry — the escape meter, open versus sealed: panel A an open
 * dish with one-way up arrows and dashed escapees (the puddle dries), panel
 * B a sealed jar with matched up and down arrows (exit rate = return rate),
 * a teal census strip naming dynamic equilibrium and the 2.33 × 10³ Pa
 * register at 20 °C. */

/* Figure 2 geometry — the boiling ceiling walk: a pressure axis running up,
 * a temperature axis running right, the vapour-pressure curve climbing, the
 * dashed 1 atm ceiling at 1.013 × 10⁵ Pa, the pinned 20 °C point at
 * 2.33 × 10³ Pa, and the meeting point labelled boiling; a verdict strip
 * states the ceiling law. */

/* Figure 3 geometry — the stretched skin: panel A a bulk molecule tugged
 * evenly from every side (net pull zero), panel B a surface molecule missing
 * its upward neighbours with a bold net-inward arrow (the skin tightens), a
 * beaded droplet carrying the γ = 7.28 × 10⁻² N m⁻¹ register, and a verdict
 * strip on cohesion building the skin. */

/* Figure 4 geometry — the two-panel walk: panel A the capillary ledger, two
 * tubes of r 0.5 mm and r 0.25 mm rising 29.7 mm and 59.4 mm with the
 * formula h = 2γ cos θ / (ρ g r) and the halve-r-double-h law strip; panel
 * B the viscosity layers, a channel of sliding layers, the Poiseuille
 * flow ∝ r⁴ law with the double-r ×16 census, and the 1 Pa·s = 10 poise
 * unit pill. */

/* Solution figure S1 geometry — the capillary ladder: three tubes with
 * r 0.5, 0.25 and 0.125 mm riding bars of h 29.7, 59.4 and 118.7 mm, and a
 * strip stating the inverse law r ÷ 2 → h × 2. */

/* Solution figure S2 geometry — the Poiseuille ledger: three pipes with
 * radius ×1, ×2 and ×½ carrying flow ×1, ×16 and ×1/16, and a strip
 * stating the r⁴ census. */



// Seat 9.9 · 'Surfaces and Interfaces' · helper family 9I
// (f9I / g9I / fphys9I / *9i) — names disjoint from every sibling seat's family (9.1 owns *9a,
//   9.2 owns *9b, 9.3 owns *9c, 9.4 owns *9d, 9.5 owns *9e, 9.6 owns *9f, 9.7 owns *9g, 9.8 owns
//   *9h, 9.10 owns *9j), per the chapter contract in docs/research/fphys-ch09-wip/SPEC_CORE.md.

export const f9I = { ink: '#1e3a8a', blue: '#0ea5e9', sky: '#0ea5e9', skyInk: '#0369a1', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#dbeafe', panel2: '#e0f2fe', sep: '#93c5fd', faint: '#bfdbfe', ice: '#cffafe', white: '#ffffff', paper: '#fffdf5' }
export const g9I = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

export const fphys9I = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
export const t9i = (x: number, y: number, s: string, size = 13, color = f9I.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g9I}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const t9ip = (x: number, y: number, s: string, size = 13, color = f9I.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${g9I}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const l9i = (x1: number, y1: number, x2: number, y2: number, color = f9I.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
export const b9i = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
export const c9i = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
export const d9i = (cx: number, cy: number, fill = f9I.orange, r = 4.5): string => c9i(cx, cy, r, fill)
export const a9i = (x1: number, y1: number, x2: number, y2: number, color = f9I.ink, w = 1.8, dash = ''): string =>
  l9i(x1, y1, x2, y2, color, w, dash) + c9i(x2, y2, 3.5, color)

/* Figure 1 geometry — the four-act play as four stacked plates (act 1 adsorb at the top to act 4
 * desorb at the bottom), each carrying its act line, its plain-words line and a right-hand pill,
 * with a downward time arrow on the left margin and a two-line footer on the repeating stage. */

/* Figure 2 geometry — the Haber surface: a slab of finely divided iron with Fe atoms along the top
 * edge and K₂O + Al₂O₃ promoter pockets inside; N₂ and three H₂ pairs arrive with dashed arrows
 * (act 1), the activated-complex panel sits mid-air (acts 2–3), NH₃ escapes top-right with a green
 * arrow and a 'site freed' tag on the slab (act 4), plus a two-line footer. */

/* Figure 3 geometry — the poison mirror: two twin panels — clean Pt with every site open and
 * guests landing, versus CO-poisoned Pt with the top row of sites filled black by CO discs and the
 * desk closed — over a two-line footer on promoters boosting and poisons blocking. */

/* Figure 4 geometry — the industrial trio as three plates (Haber / Contact / Ostwald), each with
 * process line, Unicode equation, signature act line and twin right-hand pills for catalyst and
 * helpers, over a two-line footer on one idea running three factories. */

/* Solution figure S1 geometry — the Contact play: four stacked act plates with teal arrows on the
 * left and a right-hand panel on why V₂O₅ runs it well (the lattice as an oxygen lender). */

/* Solution figure S2 geometry — the unchanged-mass balance: a level beam, two pans each holding
 * 5.0 g of iron (before and after the run), and a green footer band on sites turning over while
 * the iron stays whole. */



// Seat 9.10 · 'Maxwell's Distribution of Speeds' · helper family 9J
// (f9J / g9J / fphys9J / *9j) — names disjoint from every sibling seat's family (9.1 owns *9a,
//   9.2 owns *9b, 9.3 owns *9c, 9.4 owns *9d, 9.5 owns *9e, 9.6 owns *9f, 9.7 owns *9g, 9.8 owns
//   *9h, 9.9 owns *9i), per the chapter contract in docs/research/fphys-ch09-wip/SPEC_CORE.md.

export const f9J = { ink: '#1e3a8a', blue: '#0ea5e9', sky: '#0ea5e9', skyInk: '#0369a1', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', amberInk: '#b45309', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#dbeafe', panel2: '#e0f2fe', sep: '#93c5fd', faint: '#bfdbfe', ice: '#cffafe', white: '#ffffff', paper: '#fffdf5' }
export const g9J = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

export const fphys9J = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
export const t9j = (x: number, y: number, s: string, size = 13, color = f9J.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g9J}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const l9j = (x1: number, y1: number, x2: number, y2: number, color = f9J.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
export const b9j = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
export const c9j = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
export const d9j = (cx: number, cy: number, fill = f9J.orange, r = 4.5): string => c9j(cx, cy, r, fill)
export const a9j = (x1: number, y1: number, x2: number, y2: number, color = f9J.ink, w = 1.8, dash = ''): string =>
  l9j(x1, y1, x2, y2, color, w, dash) + c9j(x2, y2, 3.5, color)

/* Local curve builders — the true Maxwell–Boltzmann shape g(s) = s²·exp(1 − s²), peak 1 at s = 1,
 * drawn as polyline/polygon in pixel space (s = (x − x0)/(xpk − x0), clamped). Not exported. */
const gS = (s: number): number => s * s * Math.exp(1 - s * s)
const bell9j = (x0: number, ybase: number, xpk: number, ypk: number, xA: number, xB: number, color: string, w = 3): string => {
  const amp = ybase - ypk
  const sc = xpk - x0
  const N = 48
  const pts: string[] = []
  for (let i = 0; i <= N; i++) {
    const x = xA + ((xB - xA) * i) / N
    const s = Math.min(3.6, Math.max(0, (x - x0) / sc))
    pts.push(`${x.toFixed(1)},${(ybase - amp * gS(s)).toFixed(1)}`)
  }
  return `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`
}
const bellArea9j = (x0: number, ybase: number, xpk: number, ypk: number, xA: number, xB: number, fill: string, op = 0.16): string => {
  const amp = ybase - ypk
  const sc = xpk - x0
  const N = 48
  const pts: string[] = []
  for (let i = 0; i <= N; i++) {
    const x = xA + ((xB - xA) * i) / N
    const s = Math.min(3.6, Math.max(0, (x - x0) / sc))
    pts.push(`${x.toFixed(1)},${(ybase - amp * gS(s)).toFixed(1)}`)
  }
  return `<polygon points="${pts.join(' ')} ${xB.toFixed(1)},${ybase} ${xA.toFixed(1)},${ybase}" fill="${fill}" opacity="${op}"/>`
}
const strip9j = (x0: number, ybase: number, xpk: number, ypk: number, xa: number, xb: number, fill: string): string => {
  const amp = ybase - ypk
  const sc = xpk - x0
  const yTop = Math.max(...[0, 0.25, 0.5, 0.75, 1].map((f) => ybase - amp * gS(Math.min(3.6, Math.max(0, (xa + (xb - xa) * f - x0) / sc)))))
  return `<rect x="${xa}" y="${yTop.toFixed(1)}" width="${(xb - xa).toFixed(1)}" height="${(ybase - yTop).toFixed(1)}" fill="${fill}" stroke="${f9J.sep}" stroke-width="1"/>`
}

/* Figure 1 geometry — the bell anatomy: the true asymmetric bell on axes (rise from zero, peak at
 * uₘₚ, long high-speed tail with a shaded strip), dashed mark lines at uₘₚ / uₐᵥ / uᵣₘₛ, a top-right
 * legend box naming the three marks in the ratio 1 : 1.128 : 1.224, and a two-line area footer. */

/* Figure 2 geometry — the two-temperature mirror: the 300 K bell (tall, narrow, left) against the
 * 600 K bell (lower, broader, right) on one shared axis, a dashed ladder showing the peak falling
 * as it slides right, below-axis peak labels, an area-equal note top-right and a √2 footer. */

/* Figure 3 geometry — the area strips: the bell sliced into ten vertical strips, dashed separators
 * cutting it into 'slow few / crowded middle / long fast tail', arrows dropping to a re-sorted
 * census bar of three bins, and a footer on the whole area equalling 1, conserved. */

/* Figure 4 geometry — the two-mass mirror: heavy gas bell lower-left (left, taller peak) against a
 * light gas bell higher-right (right, lower peak) at the same temperature, dashed peak marks with
 * below-axis labels, an area-equal note and a footer on the √2 rule running in reverse. */

/* Solution figure S1 geometry — the ordering zoom: a small main bell with three lettered dots near
 * its shoulder, a leader line to a magnified zoom box where the marks spread wide, a mapping band
 * and a footer on the fixed order 1 : 1.128 : 1.224. */

/* Solution figure S2 geometry — the 300 K → 600 K walk for oxygen: two bells on a m s⁻¹ axis with
 * dashed uₘₚ marks and labelled uᵣₘₛ dots at 483.5 and 683.9, temperature swatches and a ×1.4142
 * footer. */


export const lessonFphys901: Lesson = {
  id: 'pchem-real-gases-again',
  number: '9.1',
  title: 'Real Gases Again',
  concepts: [
    'the compressibility factor Z = PV/(nRT): the gas’s honesty score — 1 ideal, below 1 attractions, above 1 repulsions',
    'the van der Waals equation (P + an²/V²)(V − nb) = nRT — the pull tax and the size tax on the ideal law',
    'the a/b register: chlorine’s a 6.343 tops the pulls, helium’s 0.0346 bottoms it; ethane’s b 0.06499 owns the most room',
    'the carbon dioxide walk at 300 K and 2.0 L: 12.745 − 0.915 = 11.83 bar against the ideal 12.47 bar, Z = 0.949',
    'the Boyle temperature of CO₂ at about 1,027 K — the far-off day the two fees balance',
    'critical constants from a and b: Pc = a/(27b²) = 73.8 bar, Tc = 8a/(27Rb) = 304.0 K, Vc = 3b = 0.1286 dm³',
    'the liquefaction law: above Tc no pressure alone works — helium 5.3 K lowest, ammonia 405.5 K highest',
  ],
  objectives: [
    'Compute the compressibility factor Z = PV/(nRT) from a measured state and read its three verdicts — 1 ideal, below 1 attractions, above 1 repulsions — as the walk’s Z = 0.949 does.',
    'Write and read the van der Waals equation (P + an²/V²)(V − nb) = nRT, glossing a as the attraction fee in bar L² mol⁻² and b as the size fee in L mol⁻¹.',
    'Run the carbon dioxide walk at 300 K in 2.0 L: 12.745 bar of size-corrected push, 0.915 bar of pull tax, 11.83 bar real against 12.47 bar ideal.',
    'Derive the critical constants from a and b — Pc = a/(27b²), Tc = 8a/(27Rb), Vc = 3b — and check them against the quoted register of 73.9 bar and 304.1 K.',
    'Use the critical-temperature register (He 5.3 K lowest to NH₃ 405.5 K highest) and the Boyle temperature (CO₂ at about 1,027 K) to decide when cold, when squeeze, and when neither alone can liquefy a gas.',
  ],
  prerequisites: ['pchem-abnormal-register'],
  sources: ['ncert-class-11-states-of-matter', 'openstax-chemistry-2e', 'libretexts-vdw-a8'],
  blocks: [
    { kind: 'para', text: 'Pull a cold bottle of soda from the fridge and stand it on the table. Give it a minute. A soft fog climbs the glass, bead by bead, and the kitchen air did it without being asked. The fog is water vapour — the gas form of water — that drifted near the cold surface, lost its heat, and gave up its gas life to become liquid. The bottle is running a small experiment on the air, and the experiment has a rule. Cool a gas far enough and a squeeze can turn it into a liquid. Warm it too much and no squeeze in the world will do the job alone. That rule is the spine of this lesson. The lesson before this one watched real gases drift away from the ideal-gas law and banked a register of the drift. This lesson builds the machine that explains the drift — two corrections, one famous equation, one table of fees — and then pushes the machine to its limit, where liquid and gas stop being two things. Watch the fog again at the end. It will read differently.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-9-1-fog.webp', alt: 'a cold glass bottle lifted from a refrigerator, fine fog beads blooming across its surface in warm kitchen light', caption: 'fog on a cold bottle — the room’s water vapour cooled into surrender, the picture this lesson keeps returning to.' },
    { kind: 'para', text: 'The photograph holds the whole lesson in one frame. Fog beads on cold glass are gas molecules gathering into liquid — the surrender this chapter will price exactly. Before the surrender, though, the gas has to be honest about its own behaviour, and honesty has a number. The last lesson met gases that refuse to behave ideally: pushed gently, they press softer than the ideal law predicts; pushed hard, they press harder than it predicts. Here you meet the number that grades that refusal — the compressibility factor — and the machine that explains it — the van der Waals equation. The machine carries two fees. One fee prices the pull between molecules. The other prices the room the molecules occupy. Feed the machine a gas from the register table, a temperature and a volume, and it hands back the pressure a real bottle actually feels. Then we push the machine past its comfort, to the critical point, where the fog begins.' },
    { kind: 'heading', text: 'The Z Story: One Number, Three Verdicts' },
    { kind: 'para', text: 'Start inside the ideal gas, because the story is about leaving it. An ideal gas — the tidy textbook gas — rests on two generous assumptions. Its molecules are points, with no size worth counting. Its molecules never pull on each other; they only meet to bounce. Under those assumptions one law runs the show: pressure times volume equals moles times the gas constant times temperature. Written as PV = nRT, it earns its keep on every easy day. Most gases at room temperature and low pressure live close to that law, and the last lesson’s register said exactly how close. The trouble starts when you squeeze. A squeezed gas no longer has the luxury of ignoring its neighbours. Its molecules own room that cannot be squeezed out. Its molecules tug on each other as they pass. The ideal law knows none of this, so the drift begins — and this lesson gives the drift a name, a number, and a repair.' },
    { kind: 'para', text: 'Science grades the drift with one number. Take the pressure and volume a gas actually shows. Divide by what the ideal law promises at the same temperature and the same amount of gas. What you hold is the compressibility factor — Z for short — and the name is heavier than the idea. Z is a report card. Z equal to 1 and the gas behaved ideally; the card reads perfect. Z below 1 and the gas pushed softer than the law claimed — something stole push from the wall, and the thief is the pull between molecules. Z above 1 and the gas pushed harder than the law claimed — the molecules ran out of room and shoved back. One number, three verdicts, no ambiguity. Every section ahead is just this card being filled in, once for a walked state and once for a whole family of curves.' },
    { kind: 'para', text: 'Read the verdict like a coach, not a judge. A gas sitting below 1 is not failing; it is telling you its molecules attract. Every gas with a large pull fee — ammonia, water and chlorine in the register ahead — sags below 1 first when squeezed at ordinary temperatures. A gas sitting above 1 is telling you its molecules are crowded; the size side has taken over the story. And the verdict can flip as you squeeze. The same gas can start under the line, dragged there by pull, then climb over it once the packing is tight enough that refusals matter more than tugs. The lightest gases skip the sag altogether. Hydrogen’s pull fee reads 0.2453 against water’s 5.537 in the register — nearly nothing — so hydrogen’s curve climbs from the start. The sign of Z, read at any state, names the force that is winning there.' },
    { kind: 'para', text: 'How would you actually catch a factor in the wild? You would not need exotic gear. Weigh the gas so you know the moles. Read the gauge for the pressure, the thermometer for the temperature, and measure the bottle for the volume. Multiply, divide, and the factor falls out — one honest decimal. The whole apparatus of this lesson exists because that single division keeps refusing to land exactly on 1. The refusal is small — a few percent in a friendly bottle — but it is never nothing, and it always points somewhere. Point the refusal’s arrow at the forces, and you have turned a plain gauge reading into a story about molecules.' },
    { kind: 'para', text: 'Temperature is the quiet third character in the story. Warm a gas and its molecules rush; the tugs get less time to bite, and the sag shallows. Cool the gas and the tugs hold longer, and the sag deepens toward the surrender you saw on the bottle. Somewhere in between sits a temperature where pull and size balance almost perfectly — the Boyle temperature, which this lesson computes for carbon dioxide at about 1,027 K. The figure waiting under the table below draws the whole story as curves: the ideal line flat at Z = 1, a typical gas dipping under it and climbing over it, and a light gas rising from the start. Hold that picture. The next two sections build the machine that draws it, and the walk after that makes the machine sweat.' },
    { kind: 'heading', text: 'The Pull and the Size: Two Fees on the Ideal Law' },
    { kind: 'para', text: 'The repair begins with a confession: the ideal law forgot two things, and both can be priced. Picture a crowded bus. Every passenger owns a seat, and no squeezing removes the seats — the room the people themselves take up is simply gone to them. That is the size debt. And passengers who are friends lean toward each other as the bus brakes, softening every collision with the walls. That is the pull debt. A real gas is that bus. Its molecules own room — the size fee. Its molecules tug — the pull fee. The van der Waals equation, named for the physicist who first wrote it down, is nothing more than the ideal law with both debts priced and paid. Keep the bus in mind and every symbol in the equation will introduce itself politely.' },
    { kind: 'para', text: 'Here is the machine, quoted whole: (P + an²/V²)(V − nb) = nRT. Do not let the brackets frighten you; each one is a debt being settled. The second bracket carves the size fee out of the volume. n moles of molecules each occupy b litres of room, so the free room the gas can actually be squeezed into is V − nb, not V. The term added to P is the pull repair. Attractions drag incoming molecules back from the wall, so the wall records less push than the motion alone delivers; the term a n²/V² adds that stolen push back. The constant a prices the pull, and its units are bar L² mol⁻². The constant b prices the size, and its units are L mol⁻¹. Both constants come from experiment. Both sit in the register table below, ten gases long.' },
    { kind: 'para', text: 'Why the square in a n²/V²? Because pull is a two-molecule event. A molecule near the wall is tugged by the crowd behind it, and the strength of that tug grows with how many pullers sit nearby — one factor of n over V. The number of tugged molecules at the wall grows the same way — a second factor of n over V. Pullers times pulled gives the square, and the fee a converts the pair count into bar. Squeeze the gas and n over V rises, so the pull term climbs fast. That is exactly why real gases sag hardest in the squeezed middle of their range, and why the sag fades again at extreme packing, where refusals take over. The size fee needs no square. Room is room — nb litres of it — whatever the crowd.' },
    { kind: 'para', text: 'One mole makes the machine easy to read. Set n equal to 1 and the equation shrinks to (P + a/V²)(V − b) = RT — one pull fee spread over the square of the volume, one size fee carved from the volume. The register ahead lists a and b for ten gases, and the spread is wild. Chlorine’s a reads 6.343 bar L² mol⁻². Helium’s reads 0.0346 — nearly two hundred times smaller. Ethane’s b reads 0.06499 L mol⁻¹, the largest room in the table, while helium again tucks in smallest at 0.0238. Big, heavy, electron-rich molecules pull hard. Small, aloof ones barely pull at all. The fees are the gas’s personality, and the walk next puts one personality — carbon dioxide’s — through its paces.' },
    { kind: 'para', text: 'The register lets you play a game worth playing: match the fee to the personality. Compare ammonia with methane. Their size fees sit close — 0.03713 against 0.04301 — so their molecules claim similar room. But their pull fees do not match at all: 4.225 against 2.300, nearly double for ammonia. Same room, twice the grip. That gap is not decoration; it is why ammonia sags harder below 1 than methane does at the same squeeze. Read the table that way — pull against room, gas against gas — and every row stops being arithmetic and starts being character. The fees are the register’s whole language, and you now speak it.' },
    { kind: 'para', text: 'Notice what the machine does not claim, because honest tools know their edges. It does not say molecules are hard marbles with sharp walls; b is a bookkeeping room, a barrier size, not a billiard ball. It does not say the pull has one special cause; a bundles every tug — the faint universal drift and the strong grips alike — into one number. And it does not promise perfection at every extreme; a two-fee repair bends where a full theory would not. But at the temperatures and pressures where bottles live, the machine is startlingly good. Good enough, as the critical section will show, to predict where liquid and gas merge using nothing but a and b. That is the boldest trick a two-fee model can do, and the walk is the doorway to it.' },
    { kind: 'heading', text: 'The Table Walk: One Mole of Carbon Dioxide at 300 K' },
    { kind: 'para', text: 'Time to run the machine with the parking brake off. The state is ordinary and deliberate: one mole of carbon dioxide held at 300 K — a warm room — inside a 2.0 L bottle, with R = 0.08314 bar L mol⁻¹ K⁻¹ as the gas constant in bar-and-litre clothes. Carbon dioxide’s fees come straight from the register below: a = 3.658 bar L² mol⁻² and b = 0.04286 L mol⁻¹. Ask the ideal law first, because it is cheap. It counts the full 2.0 litres, ignores every tug, and reports P = RT/V, which works out to 12.47 bar. That is the promise. Now ask the machine what the bottle actually feels, and keep the two answers apart in your head — the gap between them is the whole lesson.' },
    { kind: 'para', text: 'The machine works in two moves, and the walk keeps them separate. Move one: correct the push. The molecules own 0.04286 litres per mole, so the free room inside the bottle shrinks, and RT spread over that shrunken room reads 12.745 bar. Notice the direction — carving out room makes the push bigger, because the same thermal shove now acts on less space. Move two: pay the pull. The attraction fee spread over the square of 2.0 litres reads a/V² = 3.658/4.0 = 0.915 bar, and this move points down, because the tug steals push from the wall. The verdict is the difference: 12.745 minus 0.915, which is 11.83 bar. Two moves, two fees, one honest pressure.' },
    { kind: 'para', text: 'Stand the two answers side by side, because the gap is the story. The ideal law promised 12.47 bar. The machine delivers 11.83 bar. The real gas pushes about 0.64 bar softer than the tidy prediction — roughly five percent softer. The reason is not mysterious. At 2.0 litres the carbon dioxide molecules sit close enough that their mutual tugs matter, and every tug eases the wall. The ideal law had no tugs to report, so it overshot. The machine priced both fees and landed close to what a real gauge would read. Softer push, one cause: pull. And the amount — 0.915 bar of it — is the pull fee doing exactly what its units promised it would do.' },
    { kind: 'para', text: 'Now collect the report card. The compressibility factor for this state is Z = PV/(nRT) — 11.83 times 2.0 on top, 0.08314 times 300 underneath — and it divides out to 0.949. Below 1: the verdict you can now predict before reading it. Attractions dominate this state. The temperature explains why the pull got its chance. Carbon dioxide’s Boyle temperature sits at a/(Rb), about 1,027 K — far above the walk’s 300 K. Below its Boyle temperature a gas sags first, because the tugs hold long enough to bite; our walk sits deep in sag country. Had the day been warmer than 1,027 K, the size side would have led instead and the factor would have climbed. The register below prices all ten gases. The walk just rode one row of it.' },
    { kind: 'heading', text: 'The Critical Register: Where Two States Merge' },
    { kind: 'para', text: 'Cool the walk’s bottle and watch the verdict move. Each temperature draws its own pressure-volume curve — an isotherm, the word’s Greek root meaning equal heat. Warm isotherms run smooth: squeeze and the pressure climbs, gently at first, then sharply, with no flat stretch anywhere. Cold isotherms grow a flat stretch — a plateau — where the pressure refuses to rise no matter how the volume shrinks. On that plateau the bottle holds two things at once: liquid pooling at the bottom and gas pressing above it. Squeezing does not raise the pressure there; it converts gas into liquid. The plateau is the fog on the cold bottle, drawn as a line. Everything this lesson has priced — pull, room, the sag below 1 — gathers at that plateau.' },
    { kind: 'para', text: 'Now warm the cold isotherms and the plateau does something remarkable: it shortens, from both ends at once. There is one temperature — the critical temperature, Tc — at which the plateau shrinks to a single point and then is gone. Above Tc the smooth curve returns and never comes back: above the critical temperature, no pressure alone can liquefy the gas. The pressure at that vanishing point is the critical pressure, Pc. The volume there is the critical volume, Vc. Three constants, one point on one curve, and every practical question about liquefying a gas hangs on them. This is the register the fog obeys, and the register the liquefaction section will climb.' },
    { kind: 'para', text: 'The van der Waals machine does something bold here: it predicts all three constants from the two fees. Turn the algebra crank and three formulas fall out. Pc = a/(27b²). Tc = 8a/(27Rb). Vc = 3b — the critical volume is just three size fees per mole, a pleasing little fact. Run carbon dioxide’s fees through the crank. Pc = 3.658 divided by 27 times b squared, which comes to 73.8 bar. Tc = 8a/(27Rb), which comes to 304.0 K. Vc = 3 × 0.04286 = 0.1286 dm³. Now check against the measured register: carbon dioxide’s quoted critical point reads 304.1 K and 73.9 bar. The machine, fed nothing but two fees, lands within a whisker of both. A two-fee repair just found the exact spot where liquid and gas stop being two things.' },
    { kind: 'para', text: 'Pause on what that agreement means, because it is the quiet triumph of the lesson. The register’s quoted values were measured on real apparatus — cold baths, pressure gauges, careful hands. The machine’s values came from two numbers read off a table. One agreement is luck. Two agreements — temperature and pressure both landing within a whisker — is structure. The tug that softens a wall reading at 300 K is the same tug that gathers molecules into liquid near the merge point; price it once, and the machine hands you both stories. That is why a and b are worth memorising: they fold a whole gas’s behaviour into two decimals.' },
    { kind: 'para', text: 'The register of critical temperatures across gases is a ladder, and the fourth figure below maps it as bars. Helium sits at the bottom: Tc = 5.3 K, the lowest in the register — five degrees above absolute zero, and no warm squeeze will ever liquefy it. Hydrogen climbs to 33.2 K. Nitrogen reaches 126.0 K and oxygen 154.3 K. Carbon dioxide stretches to 304.1 K, just above a warm room. Ammonia tops the six at 405.5 K — comfortably above any summer afternoon. Each ceiling is a liquefaction boundary. The ladder explains at a glance which gases need cryogenic cold and which surrender to a pump, and the last section walks it bar by bar.' },
    { kind: 'heading', text: 'Liquefaction: Cold First, Then Squeeze' },
    { kind: 'para', text: 'Everything now folds into one recipe, and it is the fog’s recipe: cold first, then squeeze. Below the critical temperature, pressure alone can push a gas into liquid — the plateau does the converting. Above the critical temperature, no pressure alone works: the molecules are too stirred, the tugs too brief, and the would-be liquid will not hold together. So the craft of liquefying a gas is the craft of getting under its ceiling first. Ammonia’s ceiling at 405.5 K sits above room temperature, so a squeeze on a warm day suffices — one reason ammonia moves through refrigeration machinery so willingly. Carbon dioxide’s ceiling at 304.1 K barely clears 300 K, so a warm-day squeeze still works — with almost no warmth to spare.' },
    { kind: 'para', text: 'The cold side of the ladder is harsher. Oxygen’s ceiling at 154.3 K and nitrogen’s at 126.0 K sit far below any winter day, so air must be chilled deep before pressure can squeeze it into liquid — which is exactly how the laboratory’s liquid nitrogen is made. Hydrogen at 33.2 K and helium at 5.3 K live at the bottom of the register. Their liquefaction is cryogenic engineering of the most demanding kind, and helium’s is the hardest of all — the lowest ceiling in the table. Above each ceiling, no compressor on earth helps. Below it, the squeeze is almost easy. The bars on the register map are not decoration; they are the boundaries of the possible.' },
    { kind: 'para', text: 'Why does warmth guard the ceiling? Think kinetic. Liquefaction needs molecules to linger near each other long enough for the pull to gather them into a collective hold. Heat feeds them speed, and speed shortens every visit. Above Tc the visits are too brief for any pressure-gathered crowd to congeal, so the squeeze alone loses its power. The two fees between them set where that boundary falls — which is why the machine could compute Tc from a and b alone. High-fee gases grip and surrender easily. Low-fee gases shrug and stay gaseous. The personality reading of the register and the liquefaction ladder are the same table read twice, once for force and once for temperature.' },
    { kind: 'para', text: 'Where should your practice go next? Two directions pay. First, run the walk yourself until the two moves — carve the room, pay the pull — feel like breathing; the exercises below hand you the same state with the numbers loose. Second, read the ceiling ladder until the order is yours: helium, hydrogen, nitrogen, oxygen, carbon dioxide, ammonia, from 5.3 K up to 405.5 K. The quiz will ask for verdicts — which force wins, which fee is biggest, which gas refuses every warm squeeze. If the fog on the bottle now feels like the bottom row of a priced table, this lesson has done its job.' },
    { kind: 'para', text: 'Look back at the fog with the lesson’s eyes. The water vapour in the kitchen air met a surface far cooler than the air itself; the vapour sat far below its own critical ceiling, deep in squeeze-able country, and the cold glass did the rest — gather, touch, surrender, bead. The lesson banked a number that grades gas honesty — Z, with its three verdicts. It banked a machine with two fees — the van der Waals equation. It walked one state — 11.83 bar against a promised 12.47, factor 0.949. It computed a crossing — the Boyle temperature near 1,027 K. And it mapped a ceiling register — from helium’s 5.3 K to ammonia’s 405.5 K. The lessons ahead on surfaces and liquids lean on these fees again, because the tug priced here is the same tug that builds everything wet and sticky in the chapters to come.' },
    { kind: 'callout', tone: 'definition', title: 'The compressibility factor, defined', text: 'The COMPRESSIBILITY FACTOR Z of a gas is the ratio of its measured pressure-volume product to the ideal-law prediction at the same temperature and amount: $Z = PV/(nRT)$. Z = 1 marks ideal behaviour. Z below 1 says intermolecular attractions dominate the state. Z above 1 says repulsions — molecules refusing to share room — dominate. In five-year-old words: Z is the gas’s honesty score. A perfect 1 means the gas behaved exactly like the tidy pretend gas in the textbook. Below 1 means the molecules leaned on each other as they passed, so pull made the gas softer to squeeze than promised. Above 1 means the molecules were packed too tight and shoved back harder than promised. The walk’s carbon dioxide scores 0.949 — a little soft, a little gripped, entirely honest about it.' },
    { kind: 'callout', tone: 'definition', title: 'The van der Waals equation, defined', text: 'The VAN DER WAALS EQUATION — (P + an²/V²)(V − nb) = nRT — is the ideal-gas law corrected for two real-gas debts. The constant a, the ATTRACTION FEE with units bar L² mol⁻², prices how hard the gas’s own molecules pull on one another; the added term a n²/V² reconstructs the push the pull steals from the walls. The constant b, the SIZE FEE with units L mol⁻¹, prices the room one mole of molecules occupies itself; V − nb is the free room left to squeeze. In five-year-old words: the ideal law forgot that bus passengers own seats and that friends lean on each other. The equation buys back both mistakes — nb seats carved out of the room, and a n²/V² of lean added back onto the push. Two fees, one equation, ten gases priced in the register below.' },
    { kind: 'callout', tone: 'definition', title: 'The critical constants, defined', text: 'The CRITICAL TEMPERATURE Tc of a gas is the highest temperature at which pressure alone can liquefy it; above Tc, no pressure, however large, suffices. The CRITICAL PRESSURE Pc is the pressure that just liquefies the gas at Tc, and the CRITICAL VOLUME Vc is the molar volume at that merged point. The van der Waals machine delivers all three from its fees: Pc = a/(27b²), Tc = 8a/(27Rb), Vc = 3b. In five-year-old words: Tc is the hottest day on which squeezing still works. On a hotter day the molecules are too jumpy to be gathered into a liquid, whatever the pump does. Below it, the pump wins. Each gas carries its own ceiling — helium’s is 5.3 K, ammonia’s is 405.5 K — and every liquefaction trick in industry lives under one of these ceilings.' },
    { kind: 'terms', items: [
      { term: 'compressibility factor (Z)', def: 'the honesty score Z = PV/(nRT): measured push against the ideal promise; 1 ideal, below 1 attractions, above 1 repulsions. The walk scored 0.949 — attractions in charge.' },
      { term: 'van der Waals equation', def: 'the ideal law wearing two corrections — (P + an²/V²)(V − nb) = nRT — with a pricing the pull and b pricing the room the molecules occupy.' },
      { term: 'attraction fee (a)', def: 'the pull price in bar L² mol⁻²; chlorine tops the register at 6.343 and helium bottoms it at 0.0346 — nearly two hundred times weaker a tug.' },
      { term: 'size fee (b)', def: 'the room price in L mol⁻¹; ethane owns the most at 0.06499 and helium the least at 0.0238, so ethane’s gas loses free room soonest.' },
      { term: 'Boyle temperature', def: 'the temperature a/(Rb) at which pull and size balance and the gas behaves nearly ideally across a wide pressure range; carbon dioxide’s reads about 1,027 K.' },
      { term: 'critical temperature (Tc)', def: 'the ceiling above which no pressure alone liquefies a gas; the machine gives Tc = 8a/(27Rb) — ammonia 405.5 K at the top, helium 5.3 K at the bottom.' },
      { term: 'critical pressure (Pc)', def: 'the squeeze that just liquefies the gas at Tc; the machine gives Pc = a/(27b²) — carbon dioxide’s comes to 73.8 bar against a quoted 73.9.' },
    ] },
    { kind: 'table', caption: 'the van der Waals register — attraction fee a and size fee b for ten gases (a in bar L² mol⁻², b in L mol⁻¹; LibreTexts A8)', head: ['gas', 'a (bar L² mol⁻²)', 'b (L mol⁻¹)', 'what the row whispers'], rows: [
      ['H₂', '0.2453', '0.02651', 'a light gas — almost no pull, so its Z climbs from the start'],
      ['He', '0.0346', '0.0238', 'the smallest fees of all — the nearest thing to ideal'],
      ['N₂', '1.370', '0.0387', 'a middle pull and a middle room — the everyday workhorse'],
      ['O₂', '1.382', '0.03186', 'a shade more pull than nitrogen, a shade less room'],
      ['CO₂', '3.658', '0.04286', 'our walk gas — a strong pull tax at 300 K'],
      ['CH₄', '2.300', '0.04301', 'a middling-strong pull with a roomy squeeze'],
      ['NH₃', '4.225', '0.03713', 'a big pull from a compact molecule — grippy'],
      ['C₂H₆', '5.570', '0.06499', 'the biggest size fee in the register — takes room'],
      ['Cl₂', '6.343', '0.05422', 'the biggest pull fee in the register — tugs hardest'],
      ['H₂O', '5.537', '0.03049', 'a huge pull from a small footprint — the fog maker'],
    ] },
    { kind: 'para', text: 'The first figure below the table draws the Z story you have just read, and it deserves a slow look before the ledger walk. The flat dashed line is the ideal promise: Z = 1, at every pressure. The deep curve is a typical gas at ordinary temperature — it dips below the line while attractions lead, bottoms out, then climbs above it once the molecules are packed tight enough for refusals to matter. The small circle marks the climb-back crossing. The shallow curve is a light gas with a tiny pull fee, hydrogen-like: it skips the dip and climbs from the start, because its size side owns the story early. Every curve meets the ideal line somewhere; the crossing is the Boyle-temperature idea made visible.' },
    { kind: 'figure', caption: 'the Z story as curves: the ideal line flat at Z = 1, a typical gas dipping below it (attractions) and climbing back over later (repulsions), and a light gas rising from the start.', svg: fphys9A(680, 400, 'The Z story: pressure on the horizontal, compressibility factor on the vertical; a dashed ideal line at Z equals 1, a typical gas curve dipping below the line and climbing back above it, a light gas curve rising from the start, and a two-row legend', [
      t9a(340, 26, 'the Z story — how the compression factor drifts off 1', 15, f9A.ink, 'middle', '700'),
      t9a(58, 54, 'Z', 13, f9A.ink, 'middle', '700'),
      l9a(70, 58, 70, 334, f9A.ink, 1.8),
      l9a(70, 334, 628, 334, f9A.ink, 1.8),
      l9a(70, 196, 620, 196, f9A.teal, 1.5, '7 5'),
      t9a(66, 200, 'Z = 1', 11.5, f9A.tealInk, 'end', '700'),
      t9a(66, 214, 'ideal line', 11, f9A.tealInk, 'end'),
      t9a(66, 290, '0.9', 11, f9A.ink, 'end'),
      t9a(66, 112, '1.1', 11, f9A.ink, 'end'),
      `<path d="M 90 196 C 150 226, 210 262, 280 260 C 370 258, 480 176, 606 112" stroke="${f9A.teal}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
      `<path d="M 90 194 C 200 178, 380 148, 606 92" stroke="${f9A.amber}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
      c9a(455, 196, 4.5, 'none', f9A.tealInk, 1.5),
      t9a(430, 175, 'above the line — repulsions win late', 11.5, f9A.amber, 'middle'),
      t9a(300, 296, 'below the line — attractions win first', 11.5, f9A.tealInk, 'middle'),
      l9a(96, 318, 140, 318, f9A.teal, 2.5),
      t9a(148, 322, 'a typical gas: dip, then climb', 11, f9A.ink, 'start'),
      l9a(430, 318, 474, 318, f9A.amber, 2.5),
      t9a(482, 322, 'a light gas climbs at once', 11, f9A.ink, 'start'),
      t9a(96, 352, 'low P', 11, f9A.ink, 'start'),
      t9a(600, 352, 'high P', 11, f9A.ink, 'end'),
      t9a(340, 374, 'pressure →', 12, f9A.ink, 'middle'),
    ]) },
    { kind: 'para', text: 'The second figure is the walk’s ledger, drawn like money. The top bar collects the size-corrected push: RT spread over the carved-down room reads 12.745 bar. The middle bar pays the pull tax: a/V² at 2.0 litres is 0.915 bar, pointing down. The bottom bar banks the difference — 11.83 bar — beside the ideal promise of 12.47 bar, and the verdict strip converts the gap into the factor: Z = 0.949, below 1, attractions in charge. Read it top to bottom and you have read the whole van der Waals correction in one picture: carve the room, pay the pull, bank the honest pressure.' },
    { kind: 'figure', caption: 'the carbon dioxide walk as a ledger: 12.745 bar of size-corrected push, minus the 0.915 bar pull tax, lands on 11.83 bar against the ideal 12.47 bar — Z reads 0.949.', svg: fphys9A(680, 430, 'The carbon dioxide walk ledger: a box for the size-corrected push of 12.745 bar, a box for the pull tax of 0.915 bar subtracted, a box for the van der Waals pressure 11.83 bar against the ideal 12.47 bar, and a teal verdict strip with Z equals 0.949', [
      t9a(340, 26, 'the carbon dioxide walk — every bar of pressure accounted for', 15, f9A.ink, 'middle', '700'),
      b9a(40, 50, 600, 66, f9A.white, f9A.sep, 8),
      t9a(340, 74, 'push with the free volume: RT/(V − b) = 12.745 bar', 13.5, f9A.ink, 'middle', '700'),
      t9a(340, 98, 'the b carve-out shrinks the room, so the same push reads higher', 12, f9A.tealInk, 'middle'),
      a9a(340, 120, 340, 136, f9A.ink, 2),
      b9a(40, 140, 600, 66, f9A.white, f9A.sep, 8),
      t9a(340, 164, 'pay the pull tax: a/V² = 0.915 bar, subtracted', 13.5, f9A.ink, 'middle', '700'),
      t9a(340, 188, 'attractions drag each incoming molecule back, easing the wall hits', 12, f9A.tealInk, 'middle'),
      a9a(340, 210, 340, 226, f9A.ink, 2),
      b9a(40, 230, 600, 66, f9A.panel, f9A.amber, 8),
      t9a(340, 254, 'van der Waals pressure: 12.745 − 0.915 = 11.83 bar', 13.5, f9A.ink, 'middle', '700'),
      t9a(340, 278, 'the ideal law alone would have claimed 12.47 bar — the real gas pushes softer', 12, f9A.tealInk, 'middle'),
      a9a(340, 300, 340, 316, f9A.ink, 2),
      b9a(40, 320, 600, 66, f9A.panel, f9A.teal, 8),
      t9a(340, 344, 'compressibility factor: Z = PV/RT = 0.949 — below 1', 13.5, f9A.ink, 'middle', '700'),
      t9a(340, 368, 'attractions dominate this state — the pull tax is winning at 300 K', 12, f9A.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The third figure walks the isotherm family toward the critical point in three panels. The warm panel is smooth from end to end — squeeze all you like, the gas stays gas. The middle panel, just below the ceiling, grows a short flat stretch where liquid and gas share the bottle. The cold panel grows a long one: squeeze there and the pressure holds nearly still while gas converts to liquid. Warm the family and each plateau shortens; at Tc the last one collapses to a point — the critical point — and above it the panels go smooth forever. The verdict strip carries the law that the liquefaction section climbs: above Tc, no pressure alone liquefies the gas.' },
    { kind: 'figure', caption: 'the isotherm family: smooth above Tc, short plateaus just below it, long plateaus well below — the critical point is where the last plateau dies.', svg: fphys9A(680, 400, 'Three panels of pressure-volume isotherms: a smooth curve above the critical temperature, a curve with a short flat plateau just below it, and a curve with a long flat plateau well below it, with a verdict strip about the critical point', [
      t9a(340, 24, 'the isotherm family — pressure against volume as temperature climbs', 15, f9A.ink, 'middle', '700'),
      b9a(40, 44, 190, 250, f9A.white, f9A.sep, 8),
      t9a(135, 66, 'above Tc', 13, f9A.tealInk, 'middle', '700'),
      t9a(135, 84, 'smooth — always a gas', 11, f9A.ink, 'middle'),
      l9a(70, 100, 70, 258, f9A.ink, 1.5),
      l9a(70, 258, 205, 258, f9A.ink, 1.5),
      `<path d="M 80 112 C 105 150, 140 195, 196 240" stroke="${f9A.teal}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
      t9a(146, 148, 'no flat stretch', 11, f9A.tealInk, 'start'),
      t9a(135, 278, 'the curve never levels', 11, f9A.ink, 'middle'),
      b9a(245, 44, 190, 250, f9A.white, f9A.sep, 8),
      t9a(340, 66, 'just below Tc', 13, f9A.amber, 'middle', '700'),
      t9a(340, 84, 'the plateau is short', 11, f9A.ink, 'middle'),
      l9a(275, 100, 275, 258, f9A.ink, 1.5),
      l9a(275, 258, 410, 258, f9A.ink, 1.5),
      `<path d="M 285 112 C 300 148, 315 182, 332 200 L 372 202 C 388 212, 400 224, 408 234" stroke="${f9A.amber}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
      d9a(372, 202, f9A.amber, 5),
      t9a(340, 278, 'flat stretch = liquid + gas', 11, f9A.ink, 'middle'),
      b9a(450, 44, 190, 250, f9A.white, f9A.sep, 8),
      t9a(545, 66, 'well below Tc', 13, f9A.orange, 'middle', '700'),
      t9a(545, 84, 'the plateau runs long', 11, f9A.ink, 'middle'),
      l9a(480, 100, 480, 258, f9A.ink, 1.5),
      l9a(480, 258, 615, 258, f9A.ink, 1.5),
      `<path d="M 490 114 C 505 165, 520 215, 535 240 L 600 242 C 608 248, 612 254, 614 258" stroke="${f9A.orange}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
      t9a(545, 278, 'a long, level squeeze', 11, f9A.ink, 'middle'),
      b9a(40, 312, 600, 58, f9A.panel, f9A.teal, 8),
      t9a(340, 334, 'climb the temperature and each plateau shrinks to a point — the critical point', 12.5, f9A.ink, 'middle', '700'),
      t9a(340, 356, 'above Tc, no pressure alone liquefies the gas — cold first, then squeeze', 12, f9A.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The fourth figure lines the ceilings up as bars on one temperature scale, with the walk’s 300 K marked on it. Helium’s bar is a sliver at 5.3 K. Hydrogen’s reaches 33.2 K. Nitrogen and oxygen stack at 126.0 and 154.3 K. Carbon dioxide stretches to 304.1 K, just past the walk’s marker, and ammonia runs furthest, to 405.5 K. Every bar is a boundary between squeeze-able and squeeze-proof. Gases whose bars end left of the marker — all four cryogenic ones — must be chilled before any pump can touch them. Gases whose bars cross it — carbon dioxide and ammonia — can be liquefied on a warm afternoon by squeeze alone.' },
    { kind: 'figure', caption: 'the critical-temperature register as bars: helium 5.3 K lowest, ammonia 405.5 K highest, carbon dioxide 304.1 K just past the walk’s 300 K marker.', svg: fphys9A(680, 430, 'The critical temperature register as horizontal bars for helium 5.3 K, hydrogen 33.2 K, nitrogen 126.0 K, oxygen 154.3 K, carbon dioxide 304.1 K and ammonia 405.5 K, on a 0 to 400 kelvin scale with a dashed marker at 300 K and a verdict strip on the ceiling law', [
      t9a(340, 26, 'the critical-temperature register — how hot is too hot to squeeze', 15, f9A.ink, 'middle', '700'),
      l9a(243, 58, 243, 300, f9A.faint, 1), l9a(366, 58, 366, 300, f9A.faint, 1), l9a(489, 58, 489, 300, f9A.faint, 1), l9a(612, 58, 612, 300, f9A.faint, 1),
      l9a(120, 58, 120, 300, f9A.ink, 1.8),
      t9a(489, 50, '300 K — our walk', 11, f9A.tealInk, 'middle'),
      l9a(489, 58, 489, 300, f9A.teal, 1.5, '6 4'),
      b9a(120, 65, 6.5, 18, f9A.teal, f9A.teal, 4), t9a(112, 78, 'He', 13, f9A.ink, 'end', '700'), t9a(134.5, 78, '5.3 K', 12, f9A.ink, 'start', '700'),
      b9a(120, 103, 40.8, 18, f9A.teal, f9A.teal, 4), t9a(112, 116, 'H₂', 13, f9A.ink, 'end', '700'), t9a(168.8, 116, '33.2 K', 12, f9A.ink, 'start', '700'),
      b9a(120, 141, 155, 18, f9A.mid, f9A.mid, 4), t9a(112, 154, 'N₂', 13, f9A.ink, 'end', '700'), t9a(283, 154, '126.0 K', 12, f9A.ink, 'start', '700'),
      b9a(120, 179, 189.8, 18, f9A.mid, f9A.mid, 4), t9a(112, 192, 'O₂', 13, f9A.ink, 'end', '700'), t9a(317.8, 192, '154.3 K', 12, f9A.ink, 'start', '700'),
      b9a(120, 217, 374, 18, f9A.amber, f9A.amber, 4), t9a(112, 230, 'CO₂', 13, f9A.ink, 'end', '700'), t9ap(486, 230, '304.1 K', 12, f9A.white, 'end', '700'),
      b9a(120, 255, 498.8, 18, f9A.red, f9A.red, 4), t9a(112, 268, 'NH₃', 13, f9A.ink, 'end', '700'), t9ap(610, 268, '405.5 K', 12, f9A.white, 'end', '700'),
      t9a(120, 322, '0 K', 11, f9A.ink, 'middle'), t9a(243, 322, '100 K', 11, f9A.ink, 'middle'), t9a(366, 322, '200 K', 11, f9A.ink, 'middle'), t9a(489, 322, '300 K', 11, f9A.ink, 'middle'), t9a(612, 322, '400 K', 11, f9A.ink, 'middle'),
      b9a(40, 346, 600, 60, f9A.panel, f9A.amber, 8),
      t9a(340, 370, 'every bar is a ceiling — cross its Tc and no pressure alone liquefies the gas', 12.5, f9A.ink, 'middle', '700'),
      t9a(340, 392, 'helium sits lowest at 5.3 K; ammonia highest at 405.5 K — warm-day squeezable', 12, f9A.tealInk, 'middle'),
    ]) },
    { kind: 'exercises', title: 'Work the register', sets: [
      { level: 'L2', questions: [
        { q: 'You are handed the walk one more time, with the numbers loose. One mole of CO₂ sits at 300 K in a 2.0 L bottle; the register prices its fees at a = 3.658 bar L² mol⁻² and b = 0.04286 L mol⁻¹, and R = 0.08314 bar L mol⁻¹ K⁻¹. Compute the van der Waals pressure and the ideal pressure, and say which one the bottle actually feels.',
          solution: 'Sol. Set the stage: the ideal law counts the full 2.0 litres and ignores every tug, so it claims P = RT/V, which is 0.08314 × 300 spread over 2.0 — 12.47 bar. Now, let the machine correct the push: the molecules own their b room, so the free volume shrinks to 2.0 − 0.04286, and RT over that carved-down room reads 12.745 bar — bigger, because the same shove acts on less space. So, pay the pull: a/V² = 3.658/4.0 = 0.915 bar, and this move points down, because the tugs steal push from the wall. So, take the difference: 12.745 − 0.915 = 11.83 bar, the pressure the bottle actually feels. Hence, the van der Waals pressure is 11.83 bar against the ideal 12.47 bar — the real gas pushes about 0.64 bar softer, and the pull tax is the reason.',
          answer: '11.83 bar by van der Waals against 12.47 bar ideal — the real gas pushes softer',
          figures: [{ caption: 'the carbon dioxide walk ledger: 12.745 bar push, 0.915 bar pull tax, 11.83 bar real pressure against 12.47 bar ideal — Z lands at 0.949.', svg: fphys9A(640, 310, 'Walk ledger: size-corrected push 12.745 bar, pull tax 0.915 bar subtracted, van der Waals pressure 11.83 bar, ideal comparison 12.47 bar, and a teal verdict strip reading Z equals 0.949 with attractions dominating', [
            t9a(320, 24, 'the walk ledger — from the free-volume push to Z below 1', 14.5, f9A.ink, 'middle', '700'),
            b9a(40, 44, 560, 44, f9A.white, f9A.sep, 6),
            t9a(320, 64, 'size-corrected push: RT/(V − b) = 12.745 bar', 12.5, f9A.ink, 'middle', '700'),
            t9a(320, 80, 'b carves the molecule-occupied room out of 2.0 L', 11, f9A.tealInk, 'middle'),
            b9a(40, 96, 560, 44, f9A.white, f9A.sep, 6),
            t9a(320, 116, 'pay the pull tax: a/V² = 0.915 bar — subtract', 12.5, f9A.ink, 'middle', '700'),
            t9a(320, 132, 'the attractions ease the push by 0.915 bar', 11, f9A.tealInk, 'middle'),
            b9a(40, 148, 560, 44, f9A.white, f9A.sep, 6),
            t9a(320, 168, 'van der Waals pressure: 12.745 − 0.915 = 11.83 bar', 12.5, f9A.ink, 'middle', '700'),
            t9a(320, 184, 'the honest pressure of this state', 11, f9A.tealInk, 'middle'),
            b9a(40, 200, 560, 44, f9A.white, f9A.sep, 6),
            t9a(320, 220, 'ideal-law comparison: RT/V = 12.47 bar', 12.5, f9A.ink, 'middle', '700'),
            t9a(320, 236, 'the real gas pushes 0.64 bar softer than the promise', 11, f9A.tealInk, 'middle'),
            b9a(40, 252, 560, 44, f9A.panel, f9A.teal, 6),
            t9a(320, 272, 'Z = PV/RT = 0.949 — below 1, so attractions dominate', 12.5, f9A.ink, 'middle', '700'),
            t9a(320, 288, 'the compression factor reads the winner', 11, f9A.tealInk, 'middle'),
          ]) }] },
        { q: 'Open the register table and read it like a price list. Which gas pays the biggest attraction fee, which pays the smallest, and which owns the most room per mole? Name each winner with its number, then say what each fate does to the gas’s Z at modest pressure.',
          solution: 'Sol. Scan the a column first: chlorine tops the register at a = 6.343 bar L² mol⁻², and helium sits at the bottom with a = 0.0346 bar L² mol⁻² — nearly no pull at all. Now, scan the b column: ethane owns the most room at b = 0.06499 L mol⁻¹, while helium again tucks in smallest at b = 0.0238 L mol⁻¹. So, connect the fees to the factor: below 1 the attractions govern, and a big a drags that sag earlier and deeper at modest pressure. So, chlorine’s huge fee pulls its Z under 1 quickly, while helium’s fee is so tiny that its size side wins instead and its Z climbs above 1 from the start. Hence, the biggest pull is chlorine at 6.343, the smallest is helium at 0.0346, the roomiest is ethane at 0.06499 — and the fees, not the thermometer alone, decide where each gas’s factor drifts.',
          answer: 'biggest a: Cl₂ (6.343 bar L² mol⁻²); smallest a: He (0.0346); largest b: C₂H₆ (0.06499 L mol⁻¹)' },
        { q: 'The walk’s bottle reads 11.83 bar at 2.0 L and 300 K for one mole. Turn that reading into the compressibility factor yourself, and say which force family runs the state.',
          solution: 'Sol. Lay the factor out: Z = PV/(nRT), with P = 11.83 bar, V = 2.0 L, n = 1 mol, R = 0.08314 bar L mol⁻¹ K⁻¹ and T = 300 K. Now, multiply the top: 11.83 × 2.0 = 23.66. So, divide by the ideal product: 0.08314 × 300 = 24.942, and 23.66 against 24.942 divides out to about 0.949. So, read the verdict: the factor sits below 1, and the law of the factor says Z below 1 means attractions dominate. Hence, Z = 0.949 — the pull family runs the state, exactly as the walk’s softer pressure promised.',
          answer: 'Z ≈ 0.949 — attractions dominate the state' },
      ] },
      { level: 'L4', questions: [
        { q: 'Trust the machine with the constants. From a = 3.658 bar L² mol⁻² and b = 0.04286 L mol⁻¹ for CO₂, with R = 0.08314 bar L mol⁻¹ K⁻¹, compute the critical pressure, the critical temperature and the critical volume — then set them beside the quoted register.',
          solution: 'Sol. Write the three exits of the van der Waals machine: Pc = a/(27b²), Tc = 8a/(27Rb) and Vc = 3b. Now, price the pressure: b² works out near 0.001837, times 27 nears 0.0496, and 3.658 over 0.0496 lands at 73.8 bar. So, price the temperature: 27 × R × b comes to about 0.0962, eight times a is 29.264, and the division lands at 304.0 K. So, price the volume: 3 × 0.04286 = 0.1286 dm³ — three size fees per mole, exactly as the formula promises. Hence, the machine predicts Pc = 73.8 bar, Tc = 304.0 K and Vc = 0.1286 dm³, sitting beside the quoted register of 73.9 bar and 304.1 K — the two agree, and the two-fee repair earns its keep.',
          answer: 'Pc 73.8 bar, Tc 304.0 K, Vc 0.1286 dm³ — versus the quoted 73.9 bar and 304.1 K',
          figures: [{ caption: 'the critical-constant walk: Pc 73.8 bar, Tc 304.0 K and Vc 0.1286 dm³ from a and b, matching the quoted register of 73.9 bar and 304.1 K.', svg: fphys9A(640, 310, 'Critical constant walk: box for Pc a over 27 b squared equals 73.8 bar, box for Tc 8a over 27 Rb equals 304.0 K, box for Vc 3b equals 0.1286 cubic decimetres, and a teal verdict strip showing prediction and register agree', [
            t9a(320, 24, 'the critical walk — a and b priced into Pc, Tc and Vc', 14.5, f9A.ink, 'middle', '700'),
            b9a(40, 44, 560, 44, f9A.white, f9A.sep, 6),
            t9a(320, 64, 'critical pressure: Pc = a/(27b²) = 73.8 bar', 12.5, f9A.ink, 'middle', '700'),
            t9a(320, 80, 'straight out of the machine’s fees', 11, f9A.tealInk, 'middle'),
            b9a(40, 96, 560, 44, f9A.white, f9A.sep, 6),
            t9a(320, 116, 'critical temperature: Tc = 8a/(27Rb) = 304.0 K', 12.5, f9A.ink, 'middle', '700'),
            t9a(320, 132, 'the machine predicts the quoted 304.1 K register', 11, f9A.tealInk, 'middle'),
            b9a(40, 148, 560, 44, f9A.white, f9A.sep, 6),
            t9a(320, 168, 'critical volume: Vc = 3b = 0.1286 dm³', 12.5, f9A.ink, 'middle', '700'),
            t9a(320, 184, 'three size fees per mole at the merge point', 11, f9A.tealInk, 'middle'),
            b9a(40, 200, 560, 44, f9A.panel, f9A.amber, 6),
            t9a(320, 220, 'register check: 73.9 bar and 304.1 K quoted', 12.5, f9A.ink, 'middle', '700'),
            t9a(320, 236, 'prediction against measurement — whisker-close', 11, f9A.tealInk, 'middle'),
            b9a(40, 252, 560, 44, f9A.panel, f9A.teal, 6),
            t9a(320, 272, '304.0 K and 73.8 bar predicted — 304.1 K and 73.9 bar quoted', 12.5, f9A.ink, 'middle', '700'),
            t9a(320, 288, 'the two-fee machine earns its keep', 11, f9A.tealInk, 'middle'),
          ]) }] },
        { q: 'The walk sat at 300 K, but the register whispers about a special temperature. Compute CO₂’s Boyle temperature from a and b, explain what the gas promises to do there, and say why 300 K sits on the attraction side instead.',
          solution: 'Sol. Name the special point first: the Boyle temperature reads a/(Rb) — the temperature at which a real gas behaves almost ideally across a wide stretch of pressures, the pull fee and the size fee holding each other in balance. Now, run the division: R × b = 0.08314 × 0.04286 comes to about 0.003563, and 3.658 over 0.003563 lands near 1,027 K. So, set the walk against it: 300 K sits far below 1,027 K, and below its Boyle temperature a gas sags first, because the tugs hold long enough to bite. So, the walk’s factor landing at 0.949 — under 1 — is exactly what 300 K promised. Hence, CO₂’s Boyle temperature is about 1,027 K; the walk’s 300 K lies deep below it, so attractions govern and the factor sags.',
          answer: 'Boyle temperature = a/(Rb) ≈ 1,027 K; 300 K lies far below it, so attractions win and Z = 0.949 < 1' },
        { q: 'A warm afternoon sits at 300 K. Walk the critical-temperature register and sort the six gases — He, H₂, N₂, O₂, CO₂ and NH₃ — into two piles: those a squeeze alone can liquefy that afternoon, and those no warm squeeze can touch. Give the reason in one line for each.',
          solution: 'Sol. Carry the law first: above Tc, no pressure alone liquefies a gas; below Tc, a squeeze works. Now, test each bar against 300 K: ammonia’s ceiling reads 405.5 K — above the afternoon, so a squeeze can do it. CO₂ reads 304.1 K — barely above 300 K, so a squeeze still works, with almost no warmth to spare. So, test the cold side: O₂ at 154.3 K and N₂ at 126.0 K fail, because the afternoon sits far above their ceilings. H₂ at 33.2 K fails worse, and He at 5.3 K fails worst of all — the lowest ceiling in the register and the most squeeze-proof gas on the list. Hence, at 300 K a squeeze alone liquefies ammonia and, just barely, carbon dioxide; oxygen, nitrogen, hydrogen and helium must be cooled under their ceilings before any pump helps.',
          answer: 'liquefiable by squeeze at 300 K: NH₃ (405.5 K) and CO₂ (304.1 K); not liquefiable: O₂ 154.3, N₂ 126.0, H₂ 33.2, He 5.3 K' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'The van der Waals equation, written for n moles, reads —',
        options: ['(P + an²/V²)(V − nb) = nRT — pull added to the push, size carved from the room', '(P − an²/V²)(V + nb) = nRT — both signs flipped', '(P + an²/V²)(V + nb) = nRT — size added instead of carved', '(P − an²/V²)(V − nb) = nRT — pull subtracted instead of added', 'PV = nRT with a and b multiplying the whole law from outside'],
        answer: 0,
        explain: 'The machine adds the pull term to P (attractions steal push, so the repair adds it back) and subtracts nb from V (molecules occupy room), so option A is the pinned form. Option B flips both corrections and would praise crowding. Option C adds room back, letting molecules vanish. Option D subtracts the pull, pretending attractions stiffen walls. Option E welds a and b outside the law, which no correction does.' },
      { q: 'In our walk — 1 mol of CO₂ at 300 K in 2.0 L — the van der Waals pressure reads',
        options: ['12.47 bar, the ideal push', '11.83 bar, the pull tax paid', '12.745 bar, the size-corrected push alone', '0.915 bar, the pull tax alone', '13.66 bar, with the pull added on'],
        answer: 1,
        explain: 'The walk runs 12.745 (size-corrected push) minus 0.915 (pull tax) = 11.83 bar, so option B is right. Option A quotes the ideal law’s promise of 12.47 bar. Option C stops halfway, before the pull is paid. Option D is only the tax, not the pressure. Option E adds the tax instead of subtracting it — the sign of the correction is the whole point.' },
      { q: 'Which register pair belongs to carbon dioxide, our walk gas?',
        options: ['a 0.2453, b 0.02651', 'a 1.370, b 0.0387', 'a 4.225, b 0.03713', 'a 2.300, b 0.04301', 'a 3.658, b 0.04286'],
        answer: 4,
        explain: 'CO₂’s fees are a = 3.658 bar L² mol⁻² and b = 0.04286 L mol⁻¹, option E. Option A is hydrogen’s pair — the lightest pull. Option B is nitrogen’s. Option C is ammonia’s, the grippy one. Option D is methane’s. The walk used exactly 3.658 and 0.04286 to land 12.745 − 0.915 = 11.83 bar.' },
      { q: 'Which gas carries the lowest critical temperature in the register?',
        options: ['ammonia, at 405.5 K', 'carbon dioxide, at 304.1 K', 'oxygen, at 154.3 K', 'nitrogen, at 126.0 K', 'helium, at 5.3 K'],
        answer: 4,
        explain: 'Helium’s ceiling is 5.3 K — the lowest in the register and the hardest gas to liquefy, option E. Option A is the highest ceiling, not the lowest. Options B, C and D climb the middle of the ladder in descending order; each sits above helium, so none can be the floor. Above every one of these ceilings, no pressure alone liquefies the gas.' },
      { q: 'Our walk’s compressibility factor reads Z = 0.949. The state is governed by',
        options: ['repulsions, which would push Z above 1', 'ideal behaviour, which is Z = 1 exactly', 'attractions — Z below 1 means the pull dominates', 'the size fee alone, which sets the sign of Z', 'nothing — Z carries no force information'],
        answer: 2,
        explain: 'Z below 1 is the attractions verdict: the pull stole push from the wall, so option C is right. Option A describes Z above 1, the crowded regime. Option B is the perfect card, not 0.949. Option D is wrong because b alone never drags Z under 1 — carving room pushes the factor up, not down. Option E denies the very reading Z exists for.' },
    ] },
  ],
}

export const lessonFphys902: Lesson = {
  id: 'pchem-adsorption-crafts',
  number: '9.2',
  title: 'Adsorption Crafts',
  concepts: [
    'adsorption: molecules held on a surface, not soaked into the bulk',
    'adsorbate and adsorbent: the grabbed and the grabber, named and glossed',
    'adsorption is exothermic: ΔH(ads) < 0 and the surface warms as it grabs',
    'ΔG = ΔH − TΔS: why low temperature lets ΔH win the spontaneity sum',
    'desorption by heating; sorption when both processes share the stage',
    'the two bands: physisorption 20–40 kJ mol⁻¹, chemisorption 80–240 kJ mol⁻¹',
    'fine powders adsorb more: more surface per gram, more sites open',
    'the applications tour: masks, vacuum pumps, desiccants, columns, beads, ore foam',
  ],
  objectives: [
    'Name the census — adsorbate, adsorbent, adsorption, absorption, sorption, desorption — and place each word on the correct side of the surface.',
    'Read the surface-energy story: why unbalanced pulls at an edge make a grab inevitable, and why a fine powder out-grabs a lump of the same gram.',
    'Run ΔG = ΔH − TΔS on the pinned bands: ΔG(300 K) = −10 kJ mol⁻¹ for the −40/−100 walk and −96 kJ mol⁻¹ for the chemisorption walk at −150/−180.',
    'Compute desorption crossovers from ΔG = 0: 400 K for the band-top physisorption pair, 833 K for the mid-band chemisorption pair, 389 K for the gas-mask pair.',
    'Tour the applications census — gas masks, high-vacuum charcoal pumps, silica-gel desiccants, chromatography, ion exchangers, froth flotation — and match each craft to its adsorbent.',
  ],
  prerequisites: ['pchem-real-gases-again'],
  sources: ['ncert-class-12-surface-chemistry', 'openstax-chemistry-2e', 'libretexts-vdw-a8'],
  blocks: [
    { kind: 'para', text: 'Tonight, open your refrigerator and look at the back corner. You may find a small dish of black granules there. Perhaps it is a box of charcoal, bought once and half forgotten. Here is the quiet surprise: that dish has been working all week. It has been catching molecules. The smelly molecules from onions, from cheese, from last night\u2019s curry drift through the cold air. When they touch the black surface of the charcoal, they stick. They do not soak into the granules. They sit ON the surface, held there. They sit the way flies sit on flypaper. And once stuck, they cannot reach your nose. So the smell fades. Nobody hears this happen. No light flashes. Yet a surface did real work on real molecules, in your kitchen, for free. This lesson gives that work its name, its reason, its heat, and its rewards. You will meet the machines that run on the same trick. Gas masks. Vacuum pumps. Drying packets. Colour columns. Water softeners. Ore foams. By the end you will know exactly what the black dish did to the onion smell. And you will know why warming the dish would set the smell free again.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-9-2-charcoal.webp', alt: 'a shallow dish of black activated charcoal granules standing in front of an open refrigerator door, ready to catch food odour molecules', caption: 'the home register of adsorption: a dish of activated charcoal on fridge duty, catching smell molecules on a vast hidden surface' },
    { kind: 'para', text: 'Now give the trick its name. The name is ADSORPTION — spelled with a D. The word itself tells a small story. AD means to, towards, onto. So adsorption means being held ONTO a surface. Your black granules are doing adsorption. Three words finish the census. The granules, the holder, are the ADSORBENT — the material whose surface does the catching. The smell molecules, the caught ones, are the ADSORBATE — whatever is held on that surface. The catch itself, the event, is adsorption. Keep the flypaper picture close. Adsorbent is the flypaper. Adsorbate is the fly. Adsorption is the landing. One look-alike word waits nearby. It must not steal the show. It is ABSORPTION, spelled with a B. It means soaking IN — the way a towel takes water into its thickness. Your charcoal dish did not soak smells in. It held them on its surface. The difference sounds tiny and is not. Surface versus bulk is a great dividing line in this chapter. We will draw it carefully in a few pages.' },
    { kind: 'para', text: 'Here is the road ahead, so you always know where you are. First, we ask why any surface grabs at all. The answer lives in lonely atoms at the edge. It also explains why fine powders out-grab big lumps. Second, we name the two roles: adsorbate and adsorbent. Then we meet the star adsorbents — activated charcoal and silica gel. Third, we tell the thermodynamic story of the grab. It releases heat. It costs freedom. A referee called ΔG decides when the grab wins. Fourth, we watch the grip fail. Heating drives desorption. The umbrella word sorption covers both processes running at once. Last, we tour the crafts — the applications. Masks, pumps, packets, columns, beads and froth all earn their keep from surfaces. Two energy bands will punctuate the story. Physisorption sits at 20–40 kJ mol⁻¹. Chemisorption sits at 80–240 kJ mol⁻¹. Hold those two numbers gently. Lesson 9.5 will come back to fight over them.' },
    { kind: 'callout', tone: 'insight', title: 'Why surfaces matter to you', text: 'Every grab in this lesson is a transaction between a surface and a molecule. You run dozens of these transactions a day without noticing. The deodoriser dish grabs smells. The drying packet in a shoebox grabs moisture. The water filter on your tap grabs chlorine tastes. The mask a cyclist wears in traffic grabs exhaust vapours. Chemistry files all of these under surface chemistry. The filing is honest. None of them needs the inside of anything — only the skin. That is the deep economy of adsorption. The bulk of a material is busy, bonded, satisfied. The surface is the only place where business is unfinished. So the surface is the only place where new business can be done. Keep this in mind. The whole chapter becomes one sentence: unfinished business lives at surfaces.' },
    { kind: 'heading', text: 'The Surface\u2019s Grab' },
    { kind: 'para', text: 'Why does any surface grab anything? Start inside a solid. A particle deep in the middle has neighbours all around it. Pulls from the left cancel pulls from the right. Pulls from above cancel pulls from below. The particle is pulled equally in every direction. Nothing net happens to it. It is content. Now walk towards the edge. A particle AT the surface is missing its neighbours on one side — the side facing the air. Half of its pulls have nobody to pull on. The pulls that remain do not cancel anymore. They add up into one net pull, aimed inward. The surface particle is unsatisfied. It has spare grip and nothing to grip. So when a passing molecule drifts near, the surface pulls it in and holds it. That catch is adsorption. The unsatisfied grip is its cause.' },
    { kind: 'para', text: 'The spare grip at the edge has a name you should carry for life: SURFACE ENERGY. Surface energy is the extra energy a surface carries because its particles are unsatisfied. It is the energy cost of unfinished business. Now watch what a landing does. A molecule falls into the net pull and settles there. The surface finally gets to use its spare grip. The unsatisfied pulls become satisfied pulls. The surface\u2019s energy FALLS. This is the pinned fact of the section, and it is why the grab happens at all. Where does the fallen energy go? It cannot vanish. It leaves as heat. Touch a freshly pouring adsorbent and you find a faint warmth. Adsorption is EXOTHERMIC — a word meaning heat-out. Every completed grab pays the surface in heat. You will meet this heat again in the ΔG section. There it carries its formal name, the enthalpy of adsorption, and a negative sign. The negative sign means something given out.' },
    { kind: 'para', text: 'The same logic explains a census fact you will use again and again: FINE POWDERS ADSORB MORE. Take one gram of charcoal as one smooth lump. Its grabbing happens only at its outer skin. That is a small area — a few square centimetres. Now grind that same gram into a fine powder. The mass has not changed. But the single skin has been chopped into thousands of skins. Every new face is new surface. More surface per gram means more unsatisfied pulls per gram. That means more grab-sites standing open. That means more adsorbate caught. Grinding is not chemistry at all. It is geometry doing chemistry\u2019s work. Industry pushes the idea to its limit. Charcoal is ACTIVATED by steaming and partly burning it. It turns into a sponge of internal pores. The inner walls of those pores count as surface too. A spoonful of activated charcoal hides enormous working surface. Far more than the visible face of the dish could ever show. That is why the kitchen deodoriser works. That is why the gas mask trusts the same black granule.' },
    { kind: 'figure', caption: 'the surface-forces map: inside the lattice every pull cancels, at the edge a net inward pull waits, and the energy well shows a landing below zero — heat released, freedom lost', svg: fphys9B(680, 400, 'Surface forces map: a lattice where interior pulls cancel and an edge particle has a net inward pull, beside an energy well where a molecule lands below zero energy and releases heat', [
      t9b(184, 68, 'why the surface grabs', 13, f9B.amber, 'middle', '700'),
      c9b(56, 112, 12, f9B.ice, f9B.teal, 1.2), c9b(94, 112, 12, f9B.ice, f9B.teal, 1.2), c9b(132, 112, 12, f9B.ice, f9B.teal, 1.2), c9b(170, 112, 12, f9B.ice, f9B.teal, 1.2), c9b(208, 112, 12, f9B.ice, f9B.teal, 1.2), c9b(246, 112, 12, f9B.ice, f9B.teal, 1.2), c9b(284, 112, 12, f9B.white, f9B.orange, 2.5), c9b(322, 112, 12, f9B.ice, f9B.teal, 1.2),
      c9b(56, 150, 12, f9B.ice, f9B.teal, 1.2), c9b(94, 150, 12, f9B.ice, f9B.teal, 1.2), c9b(132, 150, 12, f9B.ice, f9B.teal, 1.2), c9b(170, 150, 12, f9B.ice, f9B.teal, 1.2), c9b(208, 150, 12, f9B.ice, f9B.teal, 1.2), c9b(246, 150, 12, f9B.ice, f9B.teal, 1.2), c9b(284, 150, 12, f9B.ice, f9B.teal, 1.2), c9b(322, 150, 12, f9B.ice, f9B.teal, 1.2),
      c9b(56, 188, 12, f9B.ice, f9B.teal, 1.2), c9b(94, 188, 12, f9B.ice, f9B.teal, 1.2), c9b(132, 188, 12, f9B.ice, f9B.teal, 1.2), c9b(170, 188, 12, f9B.white, f9B.teal, 2.5), c9b(208, 188, 12, f9B.ice, f9B.teal, 1.2), c9b(246, 188, 12, f9B.ice, f9B.teal, 1.2), c9b(284, 188, 12, f9B.ice, f9B.teal, 1.2), c9b(322, 188, 12, f9B.ice, f9B.teal, 1.2),
      c9b(56, 226, 12, f9B.ice, f9B.teal, 1.2), c9b(94, 226, 12, f9B.ice, f9B.teal, 1.2), c9b(132, 226, 12, f9B.ice, f9B.teal, 1.2), c9b(170, 226, 12, f9B.ice, f9B.teal, 1.2), c9b(208, 226, 12, f9B.ice, f9B.teal, 1.2), c9b(246, 226, 12, f9B.ice, f9B.teal, 1.2), c9b(284, 226, 12, f9B.ice, f9B.teal, 1.2), c9b(322, 226, 12, f9B.ice, f9B.teal, 1.2),
      l9b(170, 176, 170, 164, f9B.ink, 1.6), l9b(170, 200, 170, 212, f9B.ink, 1.6), l9b(158, 188, 146, 188, f9B.ink, 1.6), l9b(182, 188, 194, 188, f9B.ink, 1.6),
      l9b(284, 125, 284, 137, f9B.orange, 2.4),
      t9b(184, 256, 'inside: pulls cancel', 11, f9B.tealInk),
      t9b(184, 272, 'at the edge: net pull inward', 11, f9B.orange),
      t9b(184, 296, 'this hunger is the surface energy', 11.5, f9B.ink, 'middle', '700'),
      t9b(496, 68, 'the energy well', 13, f9B.amber, 'middle', '700'),
      l9b(380, 90, 380, 250, f9B.ink, 1.6), l9b(380, 250, 630, 250, f9B.ink, 1.6),
      l9b(380, 170, 630, 170, f9B.teal, 1.2, '5 4'),
      t9b(626, 162, 'far away: E = 0', 10.5, f9B.tealInk, 'end'),
      t9b(372, 105, 'E', 11, f9B.ink, 'end'),
      l9b(620, 170, 560, 186, f9B.ink, 2.2), l9b(560, 186, 500, 208, f9B.ink, 2.2), l9b(500, 208, 460, 224, f9B.ink, 2.2), l9b(460, 224, 440, 230, f9B.ink, 2.2), l9b(440, 230, 425, 220, f9B.ink, 2.2), l9b(425, 220, 412, 180, f9B.ink, 2.2), l9b(412, 180, 404, 120, f9B.ink, 2.2), l9b(404, 120, 400, 100, f9B.ink, 2.2),
      d9b(440, 230, f9B.orange, 5),
      t9b(430, 96, 'too close: repulsion spikes', 10.5, f9B.red, 'start'),
      t9b(500, 246, 'adsorbed: ΔH(ads) < 0 — heat released', 11, f9B.orange),
      t9b(520, 268, 'distance from the surface →', 11, f9B.ink),
      b9b(40, 322, 600, 48, f9B.panel, f9B.teal, 6),
      t9b(340, 342, 'the lonely edge pulls — surface energy falls when a molecule lands and the grab warms the surface', 12, f9B.ink, 'middle', '700'),
      t9b(340, 360, 'one hunger, written as two facts: ΔH(ads) < 0 and ΔS < 0 — the ΔG story decides the grip', 12, f9B.tealInk),
    ]) },
    { kind: 'para', text: 'Read the two panels of the map above together. They are one story told twice. The left panel is the cause. Inside the lattice, the marked particle\u2019s four pulls cancel, and it stays home. At the edge, the marked particle faces open air. Its pulls do not cancel. The net pull points inward. That spare grip is the surface energy, drawn hungry and waiting. The right panel is the price list. Far from the surface, a molecule sits at zero energy — free and unbothered. As it drifts closer, it is pulled downhill into a well. The bottom of that well is what it means to be ADSORBED. Notice the depth of the well sits BELOW the zero line. Landing releases energy. The released energy is the heat you have already met. Notice the spike on the left wall too. Push the molecule too close and repulsion takes over. So the surface holds visitors at a friendly distance, not in a crushing embrace. Cause on the left. Price list on the right. Every application in this lesson runs on both panels at once.' },
    { kind: 'heading', text: 'Adsorbate and Adsorbent' },
    { kind: 'callout', tone: 'definition', title: 'Adsorption, adsorbate, adsorbent', text: 'Adsorption is the accumulation of a substance at the SURFACE of a solid or liquid. The surface ends up carrying more of the substance than the interior does. The substance that accumulates is the adsorbate. The material whose surface holds it is the adsorbent. In five-year-old words: the adsorbate is the fly, the adsorbent is the flypaper, and adsorption is the landing. The fly never goes inside the paper. It stays on the skin of it. That is the whole point.' },
    { kind: 'para', text: 'Carry the census words with care. Examiners love to shuffle them. The ADSORBENT is the grabber — a solid, almost always, with a huge surface per gram. The ADSORBATE is the grabbed — a gas, a vapour, or a dissolved dye. The pair travels together like a hand and the thing it holds. Your fridge charcoal catches onion vapour: charcoal is the adsorbent, and the vapour molecules are the adsorbate. A water droplet clings to a clean window: glass is the adsorbent, and water is the adsorbate. An old radio tube\u2019s hot filament gathers stray gas on its skin: the metal is the adsorbent, and the gas is the adsorbate. Same two roles, every time. The amount caught is not fixed by the adsorbate alone. Three dials set it, and you can already predict them. More surface per gram catches more. Lower temperature usually holds more — the ΔG story will say why. The very nature of the pair sets the grip strength.' },
    { kind: 'para', text: 'Meet the two star adsorbents by name. The first is ACTIVATED CHARCOAL. It is charcoal steam-treated and partly burned, until it becomes a sponge of microscopic pores. Activation does not change what charcoal is made of. It multiplies the surface the charcoal can show. That is why so many machines reach for the same black granule. The kitchen deodoriser, the gas mask, the water filter and the vacuum pump all hire it. One material, enormous hidden skin, gentle non-specific grip. The second star is SILICA GEL. You know it as the beaded stuff inside little paper packets. Those packets come in shoeboxes, pill bottles and camera bags. Each bead is a rigid sponge of surface too. Its appetite is tuned for water vapour. That is why the packet\u2019s job is keeping things dry. A cousin, ALUMINA, does the same drying work in laboratory desiccators. Neither star cares much about WHICH gas it meets. They grip by the faint universal tug every molecule feels. Chemists call that gentle regime physisorption. They call the strong selective regime chemisorption. The two bands are pinned for the next section and the exercises. Physisorption sits at 20–40 kJ mol⁻¹. Chemisorption sits at 80–240 kJ mol⁻¹.' },
    { kind: 'heading', text: 'The ΔG Story' },
    { kind: 'para', text: 'Now the thermodynamics, and it is simpler than it looks. Fact one: the grab gives out heat. You proved this in the surface-energy section. Satisfied pulls mean fallen energy. Fallen energy leaves as heat. Written in the language of energetics, the enthalpy of adsorption is negative: ΔH(ads) < 0. That is what EXOTHERMIC means — no more, no less. Fact two: the grab costs freedom. Before landing, the molecule was a free citizen of the gas. It wandered anywhere and owned all of space. After landing, it is pinned to one patch of surface, jiggling on a leash. Its disorder has dropped. Written in the language of energetics, the entropy change is negative: ΔS < 0. So the ledger has a gain on one side and a price on the other. We need a referee to say which side wins. The referee is one line long: ΔG = ΔH − TΔS. ΔG is called the Gibbs energy change. Its sign is the verdict. Negative means the process happens by itself. Chemists call that SPONTANEOUS.' },
    { kind: 'para', text: 'Watch the referee work. The gain, ΔH, is negative — that helps. The price enters as −TΔS. Because ΔS itself is negative, −TΔS is positive — that hurts. The size of the hurt is set by T, the absolute temperature in kelvin. At LOW temperature the multiplier T is small. The hurt is small too. The negative ΔH outranks it. The sum ΔG comes out negative. The grab happens by itself. That is the pinned verdict of this lesson. Adsorption is spontaneous because ΔH wins the sum at low temperature. At HIGH temperature the multiplier T grows. The hurt grows with it. Eventually the price overtakes the gain. The sum flips positive. Nature now prefers the opposite move — the molecule leaves the surface. That flip is not a detail. It is the engine of desorption, the next section\u2019s subject. So the temperature dial does double duty here. Low T favours the hold. High T frees the hold. Every number in the exercises reads off exactly this referee line.' },
    { kind: 'figure', caption: 'the ΔG ladder: the grab\u2019s heat gain, the film\u2019s freedom price, and the referee ΔG = ΔH − TΔS — low temperature lets ΔH win', svg: fphys9B(640, 330, 'The delta G ladder: enthalpy of adsorption is negative, entropy change is negative, the referee equation delta G equals delta H minus T delta S, and at low temperature the grab wins', [
      t9b(320, 24, 'the ΔG ladder — the referee of the grab', 15, f9B.ink, 'middle', '700'),
      b9b(40, 48, 560, 56, f9B.white, f9B.sep),
      t9b(320, 70, 'fact one: ΔH(ads) < 0 — the grab releases heat', 13, f9B.ink, 'middle', '700'),
      t9b(320, 90, 'spontaneity loves this side of the ledger', 11.5, f9B.tealInk),
      a9b(320, 104, 320, 116, f9B.amber, 2.2),
      b9b(40, 116, 560, 56, f9B.white, f9B.sep),
      t9b(320, 138, 'fact two: ΔS < 0 — a free gas becomes a held film', 13, f9B.ink, 'middle', '700'),
      t9b(320, 158, 'the TΔS penalty is the price of the hold', 11.5, f9B.tealInk),
      a9b(320, 172, 320, 184, f9B.amber, 2.2),
      b9b(40, 184, 560, 56, f9B.white, f9B.sep),
      t9b(320, 206, 'the referee: ΔG = ΔH − TΔS — add the price to the gain', 13, f9B.ink, 'middle', '700'),
      t9b(320, 226, 'low T keeps the penalty small, so ΔH wins and ΔG < 0', 11.5, f9B.tealInk),
      b9b(40, 240, 560, 56, f9B.panel, f9B.teal, 6),
      t9b(320, 262, 'at low temperature adsorption happens by itself — ΔG < 0', 14, f9B.ink, 'middle', '700'),
      t9b(320, 282, 'raise T and the penalty grows until the grip lets go', 12, f9B.tealInk),
      t9b(320, 316, 'warm gain, lost freedom, temperature as referee — the whole law in one breath', 12, f9B.ink),
    ]) },
    { kind: 'para', text: 'The ladder above is the lesson\u2019s load-bearing wall. Climb it once slowly. Rung one banks the gain: ΔH(ads) < 0, the exothermic fact, the surface warming as it works. Rung two banks the price: ΔS < 0, the freedom the landed molecule surrenders. Rung three assembles the referee: ΔG = ΔH − TΔS. It states the low-temperature verdict — negative ΔG, spontaneous grab. The verdict box underneath adds a promise. Raise T, and the TΔS penalty grows until it overtakes ΔH. Then the grip lets go. Now put real numbers on the ladder. The exercises will run them in full. Take the top edge of the physisorption band: ΔH(ads) = −40 kJ mol⁻¹, with ΔS = −100 J K⁻¹ mol⁻¹. At 300 K the penalty is 30 kJ mol⁻¹. The gain is 40 kJ mol⁻¹. ΔG lands at −10 kJ mol⁻¹ — negative, so the hold stands. The release temperature, where the sum reaches zero, works out near 400 K. The exercises will compute both numbers honestly. Then they will do the same for a grip five times stronger.' },
    { kind: 'callout', tone: 'warn', title: 'The sponge trap', text: 'The commonest mistake in this topic is calling a sponge an adsorbent. A sponge soaks water INTO its thickness. That is ABSORPTION, with a B — a bulk process in a different census box. Adsorption is skin-deep by definition. The adsorbate stays ON the surface and never enters the bulk. The honest test is a dye test. Dissolve a dye. Touch it to the candidate material. Then look. If the colour gathers in a skin-deep layer while the interior stays untouched, you are watching adsorption. If the colour spreads evenly through the whole body, you are watching absorption. Charcoal and silica gel pass the first test. Towels, sugar lumps and sponges pass the second. The two words differ by one letter and by everything else. Keep the B for bulk.' },
    { kind: 'heading', text: 'Desorption and Sorption' },
    { kind: 'para', text: 'Every grip in this lesson can be reversed. The reversal has its own name: DESORPTION. The adsorbate leaves the surface and returns to the gas or the solution. The ΔG referee already told you how to cause it. Raising T inflates the penalty term TΔS. When the penalty outgrows the negative ΔH, the sum ΔG flips positive. The spontaneous direction reverses. The film walks off. So the practical recipe is one word — HEAT. Heat a loaded charcoal dish in a warm oven. The smells come back out. That is why the dish can be refreshed instead of thrown away. Heat a saturated silica-gel packet. Its captured water leaves. That is why drying packets are reusable. Industrial surfaces are regenerated the same way. Desorption by heating is a pinned fact of this seat. The exercises will compute the exact release temperature for each grip. One walk releases near 400 K. Another releases near 833 K. The gas-mask census releases near 389 K. Same referee, different bands, different release points.' },
    { kind: 'callout', tone: 'definition', title: 'Desorption', text: 'Desorption is the reverse of adsorption: the adsorbate leaves the adsorbent\u2019s surface and returns to the gas phase or the solution. Adsorption is exothermic, with ΔH < 0 and ΔS < 0. So raising the temperature drives ΔG positive. Desorption then becomes the spontaneous direction. Hence desorption is caused by heating. In five-year-old words: warming the flypaper lets the flies go. Heat is the release button for every grip in this lesson.' },
    { kind: 'para', text: 'Now settle the B-word fairly. ABSORPTION is the bulk process. The guest enters the whole body of the material and spreads through it evenly. Water entering a towel is absorption. Ammonia gas dissolving into water, molecule by molecule, is absorption. Sugar pulling water into itself is absorption. The guest is no longer a surface visitor. It has become a tenant of the interior. The lab can tell the two apart by the dye test from the warn box. Surface colour means adsorption. All-through colour means absorption. Real materials sometimes do BOTH at once. A porous charcoal may hold a film on its skin while vapour also wanders into its deep pores. Chemistry keeps an umbrella word for the combined behaviour: SORPTION. Sorption means adsorption and absorption running together. You use it when you do not wish to claim which one dominates. It is a census word, not a new mechanism. Under the umbrella you still find the same two citizens — the skin catcher and the bulk soaker.' },
    { kind: 'callout', tone: 'definition', title: 'Absorption and sorption', text: 'Absorption is the uniform take-up of a substance INTO the bulk of a material. The guest distributes through the whole volume, not just the surface. Sorption is the umbrella term for adsorption and absorption taking place together. It is used when the two are not being separated. In five-year-old words: absorption soaks all the way through like a towel. Sorption means the skin catch and the soak happen at the same time. We are simply not choosing between them.' },
    { kind: 'figure', caption: 'the decay map: amount held against temperature — physisorption fades fast, chemisorption hangs on far hotter, with walk crossovers marked at 400 K and 833 K', svg: fphys9B(680, 400, 'Decay map of amount adsorbed against temperature: physisorption falls steeply and is gone by moderate heat while chemisorption persists far hotter, with release stubs at 400 kelvin and 833 kelvin', [
      t9b(340, 24, 'heat against the hold — the decay map', 15, f9B.ink, 'middle', '700'),
      a9b(120, 68, 300, 68, f9B.red, 2.2),
      t9b(210, 58, 'heating — the desorption dial', 11.5, f9B.red),
      l9b(80, 80, 80, 300, f9B.ink, 1.6), l9b(80, 300, 600, 300, f9B.ink, 1.6),
      t9b(74, 100, 'amount', 11, f9B.ink, 'end'),
      t9b(170, 86, 'physisorption — the 20–40 band', 11, f9B.orange, 'middle', '700'),
      l9b(100, 110, 170, 125, f9B.orange, 2.4), l9b(170, 125, 240, 165, f9B.orange, 2.4), l9b(240, 165, 310, 215, f9B.orange, 2.4), l9b(310, 215, 380, 255, f9B.orange, 2.4), l9b(380, 255, 450, 278, f9B.orange, 2.4), l9b(450, 278, 520, 289, f9B.orange, 2.4), l9b(520, 289, 590, 293, f9B.orange, 2.4),
      l9b(100, 95, 170, 105, f9B.ink, 2.4), l9b(170, 105, 240, 120, f9B.ink, 2.4), l9b(240, 120, 310, 140, f9B.ink, 2.4), l9b(310, 140, 380, 163, f9B.ink, 2.4), l9b(380, 163, 450, 190, f9B.ink, 2.4), l9b(450, 190, 520, 220, f9B.ink, 2.4), l9b(520, 220, 590, 252, f9B.ink, 2.4),
      t9b(552, 196, 'chemisorption — the 80–240 band', 11, f9B.ink, 'middle', '700'),
      l9b(300, 270, 300, 300, f9B.teal, 1.4, '4 3'), t9b(300, 264, 'release (Ex. 1)', 10, f9B.tealInk),
      l9b(450, 280, 450, 300, f9B.teal, 1.4, '4 3'), t9b(450, 272, 'release (Ex. 4)', 10, f9B.tealInk),
      t9b(300, 316, '400 K', 10.5, f9B.tealInk, 'middle', '700'),
      t9b(450, 316, '≈ 833 K', 10.5, f9B.tealInk, 'middle', '700'),
      t9b(592, 316, 'temperature →', 11, f9B.ink, 'end'),
      b9b(40, 340, 600, 46, f9B.panel, f9B.teal, 6),
      t9b(340, 358, 'physisorption fades fast with heat; chemisorption hangs on far hotter', 12, f9B.ink, 'middle', '700'),
      t9b(340, 376, 'both crossovers computed in this seat\u2019s exercises: 400 K and 833 K', 11.5, f9B.tealInk),
    ]) },
    { kind: 'para', text: 'The decay map above puts the two regimes on one pair of axes. Temperature runs rightward. The amount held on the surface runs upward. The orange curve is physisorption — the gentle, universal grip of the faint tug. It starts high, because a cold surface holds plenty. Then it falls steeply. Mild heating strips a physisorbed film away, exactly as the ΔG referee promised. The ink curve is chemisorption. Here surface and adsorbate form something much closer to a chemical bond. It too bends downward with heat, but far more slowly. It is still visibly holding when the orange curve has practically vanished. The two dashed stubs on the temperature axis mark this seat\u2019s own walks. One marks 400 K — the band-top physisorption release. One marks about 833 K — the mid-band chemisorption release. Lesson 9.5 will make this contrast official. Reversible against practically irreversible. Non-specific against specific. Multilayer against monolayer. It will quote the same two bands, 20–40 and 80–240 kJ mol⁻¹. For now you only need the shape. Weak grips die young. Deep grips die old.' },
    { kind: 'heading', text: 'The Applications Tour' },
    { kind: 'para', text: 'Time to collect the rewards. Craft one: the GAS MASK. Activated charcoal granules are packed in the canister. Air must pass through them on its way to the wearer. Poison vapours touch the enormous hidden surface. They are grabbed — physisorption, the 20–40 band, non-specific enough to catch many enemy molecules at once. The clean air continues to the lungs. The ΔG census says the hold is spontaneous at everyday temperatures. The desorption census says warm air can drive the poisons back out. That is exactly how such canisters are regenerated instead of dumped. Craft two: the HIGH-VACUUM CHARCOAL PUMP. Old laboratory practice reached very low pressures with a bulb of charcoal cooled in liquid air. The bulb was connected to the chamber. The last stubborn gas traces drift into the cold bulb. Ordinary pumps struggle to finish those traces. They are adsorbed onto the charcoal\u2019s surface. Removing molecules by grabbing them is just as effective as pushing them out. The chamber\u2019s pressure falls and stays down. Warm the bulb later, and the trapped gas comes back out. The pump resets itself.' },
    { kind: 'para', text: 'Craft three: the DESICCANT. Silica gel and alumina hold water vapour on their spongy surfaces. That is why those little beads ride in shoeboxes, medicine bottles and camera cases. Dry goods stay dry. The moisture that would ruin them is caught at a surface instead. Craft four: the ION EXCHANGER. Column beds of resin beads swap ions with the solution flowing past. A water softener trades hardness ions — calcium and magnesium — for sodium at its surface sites. The water leaves soft. The exchange happens at surface sites, so it belongs in this census too. The grip is a site-by-site swap rather than a van der Waals hug. Lesson 9.5\u2019s band ladder will help you see why it sits closer to the chemisorption spirit. Craft five: CHROMATOGRAPHY — literally colour-writing. A chalk or alumina column holds the parts of a mixture with different strengths. A solvent washes through. The weakly held colours run ahead. The strongly held ones lag behind. The mixture parts itself on its way down the column. Adsorption does the separating, site by site.' },
    { kind: 'para', text: 'Craft six: FROTH FLOTATION — the mining world\u2019s way of pulling metal ores out of crushed rock. Powdered ore is stirred into water with oily conditioning agents. Air is bubbled through. The valuable sulphide particles are made greasy by the adsorbed film. They cling to the rising bubbles and ride the foam to the top. The worthless rock, untouched by the film, sinks. Skim the foam, and you have skimmed the metal\u2019s future out of the mud. Notice what did the work. A surface film — adsorption — changed the particles\u2019 whole fate. That completes the tour: six crafts, one shared engine. A mask grabs poison vapours on charcoal. A pump grabs gas traces on cooled charcoal. A packet grabs water on silica gel. A column parts dyes site by site. A bed of beads swaps ions on its resin surfaces. A foam lifts ore on oily films. In every case the recipe is identical. Give the guest a surface with unfinished business. Let surface energy fall.' },
    { kind: 'figure', caption: 'the applications map: six crafts spending the same surface hunger, from gas masks and vacuum pumps to desiccants, columns, beads and ore foam', svg: fphys9B(680, 360, 'Applications map of six adsorption crafts: gas masks, high-vacuum pumps, silica-gel desiccants, chromatography, ion exchangers and froth flotation, each described in its own box', [
      t9b(340, 28, 'the applications map — one hunger, six trades', 15, f9B.ink, 'middle', '700'),
      b9b(28, 52, 196, 96, f9B.white, f9B.sep, 8), c9b(52, 78, 11, f9B.panel2, f9B.orange, 1.5), d9b(52, 78, f9B.orange, 4),
      t9b(140, 82, 'gas masks', 12.5, f9B.ink, 'middle', '700'),
      t9b(140, 104, 'charcoal grabs poison', 10.5, f9B.tealInk), t9b(140, 120, 'vapours before lungs', 10.5, f9B.tealInk),
      t9b(140, 138, 'physisorption', 9.5, f9B.amber, 'middle', '600'),
      b9b(242, 52, 196, 96, f9B.white, f9B.sep, 8), c9b(266, 78, 11, f9B.panel2, f9B.orange, 1.5), d9b(266, 78, f9B.orange, 4),
      t9b(354, 82, 'high-vacuum pumps', 12.5, f9B.ink, 'middle', '700'),
      t9b(354, 104, 'cooled charcoal mops', 10.5, f9B.tealInk), t9b(354, 120, 'the last gas traces', 10.5, f9B.tealInk),
      t9b(354, 138, 'physisorption', 9.5, f9B.amber, 'middle', '600'),
      b9b(456, 52, 196, 96, f9B.white, f9B.sep, 8), c9b(480, 78, 11, f9B.panel2, f9B.orange, 1.5), d9b(480, 78, f9B.orange, 4),
      t9b(568, 82, 'silica-gel desiccants', 12.5, f9B.ink, 'middle', '700'),
      t9b(568, 104, 'gel and alumina hold', 10.5, f9B.tealInk), t9b(568, 120, 'water vapour dry', 10.5, f9B.tealInk),
      t9b(568, 138, 'physisorption', 9.5, f9B.amber, 'middle', '600'),
      b9b(28, 160, 196, 96, f9B.white, f9B.sep, 8), c9b(52, 186, 11, f9B.panel2, f9B.orange, 1.5), d9b(52, 186, f9B.orange, 4),
      t9b(140, 190, 'chromatography', 12.5, f9B.ink, 'middle', '700'),
      t9b(140, 212, 'a chalk column parts', 10.5, f9B.tealInk), t9b(140, 228, 'one dye from many', 10.5, f9B.tealInk),
      t9b(140, 246, 'surface holds differ', 9.5, f9B.amber, 'middle', '600'),
      b9b(242, 160, 196, 96, f9B.white, f9B.sep, 8), c9b(266, 186, 11, f9B.panel2, f9B.orange, 1.5), d9b(266, 186, f9B.orange, 4),
      t9b(354, 190, 'ion exchangers', 12.5, f9B.ink, 'middle', '700'),
      t9b(354, 212, 'resin beads swap ions', 10.5, f9B.tealInk), t9b(354, 228, 'to soften hard water', 10.5, f9B.tealInk),
      t9b(354, 246, 'site swaps', 9.5, f9B.amber, 'middle', '600'),
      b9b(456, 160, 196, 96, f9B.white, f9B.sep, 8), c9b(480, 186, 11, f9B.panel2, f9B.orange, 1.5), d9b(480, 186, f9B.orange, 4),
      t9b(568, 190, 'froth flotation', 12.5, f9B.ink, 'middle', '700'),
      t9b(568, 212, 'ore clings to foam;', 10.5, f9B.tealInk), t9b(568, 228, 'rock sinks below', 10.5, f9B.tealInk),
      t9b(568, 246, 'film grab', 9.5, f9B.amber, 'middle', '600'),
      b9b(28, 268, 624, 56, f9B.panel, f9B.teal, 6),
      t9b(340, 290, 'every station spends the same surface hunger — a grab that warms the surface', 12, f9B.ink, 'middle', '700'),
      t9b(340, 308, 'charcoal appears twice: masks wear it, vacuum pumps cool it — same 20–40 kJ mol⁻¹ band', 11.5, f9B.tealInk),
    ]) },
    { kind: 'para', text: 'Bank the map above as the tour\u2019s group photograph. Six boxes, six trades, one engine. The verdict strip underneath names the shared currency. Every station spends a surface grab that releases heat and falls in energy. Charcoal is the tour\u2019s only two-time visitor. It is worth asking why. The answer is the pore sponge from the adsorbent section. Activation gave it the largest hidden surface per gram of any common material. So any job that needs sheer grabbing area hires it. Catching vapour in a mask. Finishing a vacuum. Refreshing itself in a warm oven. The other crafts need finer judgement. A column must hold different dyes with different strengths. A bead must pick its ion. An ore film must favour sulphide over rock. Those discriminating grips belong to the deeper regime. Its band runs 80–240 kJ mol⁻¹. Lesson 9.5 will sort the two regimes side by side. For now, hold the tour in one line. Surfaces finish unfinished business. The energy they bank comes out as the heat you have been carrying since the first section.' },
    { kind: 'callout', tone: 'historical', title: 'Charcoal\u2019s long service', text: 'Charcoal\u2019s everyday service is older than any theory. Ships of the sailing era stored drinking water in casks charred with charcoal. It kept the water sweet on long voyages — surface chemistry practised as seamanship. Sugar refiners and distillers passed syrups and spirits through charcoal. It stripped off colour and off-tastes — an industrial trick worth fortunes. The First World War turned the craft into armour. Activated charcoal became the working layer of gas masks. It grabbed poison vapours before they reached the lungs. The same canister, scaled to a battlefield. Chemists, meanwhile, spent decades using one word — absorption — for every take-up phenomenon. Then the surface case earned its own name, adsorption. The pair was finally told apart. This lesson\u2019s vocabulary — adsorbate, adsorbent, sorption — is the settled end of that long untangling.' },
    { kind: 'terms', items: [
      { term: 'adsorption', def: 'the holding of a substance ON the surface of a solid or liquid. The surface carries more of it than the interior does. A surface phenomenon with a surface cause.' },
      { term: 'adsorbent', def: 'the material whose surface does the grabbing — charcoal, silica gel, alumina, chalk, resin. Usually a solid with a large surface area per gram.' },
      { term: 'adsorbate', def: 'whatever is held on the adsorbent\u2019s surface — an odour vapour, water, a dye, a poison gas. The fly to the flypaper.' },
      { term: 'desorption', def: 'the reverse move: adsorbate leaving the surface. Caused by heating, which inflates the TΔS penalty until ΔG flips positive.' },
      { term: 'absorption', def: 'the bulk process: the guest enters and spreads through the whole body of the material, towel-style. Not a surface phenomenon.' },
      { term: 'sorption', def: 'the umbrella word for adsorption and absorption running together. Used when the two are not being separated.' },
      { term: 'surface energy', def: 'the extra energy a surface carries because its particles have unsatisfied, unbalanced pulls. It falls when a molecule is adsorbed. The fall leaves as heat.' },
      { term: 'enthalpy of adsorption', def: 'the heat change when adsorption happens, ΔH(ads). Negative, because adsorption is exothermic. Physisorption: 20–40 kJ mol⁻¹. Chemisorption: 80–240 kJ mol⁻¹.' },
      { term: 'entropy change of adsorption', def: 'ΔS for the landing. Negative, because a free gas molecule becomes a held film. Freedom is the price the TΔS term charges.' },
      { term: 'physisorption', def: 'adsorption by weak universal forces. Non-specific, reversible, easily undone by heating. The 20–40 kJ mol⁻¹ band.' },
      { term: 'chemisorption', def: 'adsorption by forces close to chemical bonds. Specific, hard to reverse, persistent to high temperature. The 80–240 kJ mol⁻¹ band.' },
      { term: 'activated charcoal', def: 'charcoal steam-treated into a pore sponge, multiplying its surface per gram. The star adsorbent of masks, filters, deodorisers and vacuum pumps.' },
    ] },
    { kind: 'para', text: 'One paragraph of warning before the census tables. Tables freeze words into place. When you read a row below, picture the guest\u2019s location first. Is it ON the surface? IN the bulk? Or BOTH under the umbrella? Location is the whole dispute. Once the location is settled, the energy column follows. Skin-deep catches release their heat at the surface. Bulk soaking spreads its change through the volume. The everyday-meet column keeps the census honest. Every row must end in something real. You could meet it at home or in the street. That is where this chapter lives.' },
    { kind: 'table', caption: 'the three-way census: adsorption on the surface, absorption in the bulk, sorption when both run together', head: ['census line', 'adsorption', 'absorption', 'sorption'], rows: [
      ['where the guest goes', 'on the surface only', 'into the bulk, evenly', 'both at once — the umbrella word'],
      ['who is who', 'adsorbate held on adsorbent', 'guest spread through the host\u2019s body', 'a skin catch and a soak together'],
      ['energy story', 'surface energy falls; heat is released (ΔH(ads) < 0)', 'bulk takes the guest in through its volume', 'both stories at the same time'],
      ['temperature dial', 'cold favours the hold; heating drives desorption', 'usually warms or cools the bulk mildly', 'follows whichever partner dominates'],
      ['everyday meet', 'fridge charcoal, gas mask, drying packet', 'towel and water, sugar taking water in', 'porous charcoal doing both jobs at once'],
    ] },
    { kind: 'table', caption: 'the applications census: six crafts, one hunger', head: ['craft', 'adsorbent at work', 'what gets grabbed', 'the grip it spends'], rows: [
      ['high-vacuum charcoal pumps', 'cooled activated charcoal', 'the last gas traces in the chamber', 'physisorption, 20–40 kJ mol⁻¹'],
      ['gas masks', 'activated charcoal granules', 'poison vapours before the lungs', 'physisorption, 20–40 kJ mol⁻¹'],
      ['silica-gel desiccants', 'silica gel beads, alumina', 'water vapour', 'physisorption, 20–40 kJ mol⁻¹'],
      ['chromatography', 'chalk or alumina column', 'one dye out of a mixture, site by site', 'differing surface holds'],
      ['ion exchangers', 'resin beads', 'hardness ions swapped for soft ones', 'surface site swaps'],
      ['froth flotation', 'oily film on ore powder', 'ore particles lifted on bubble foam', 'film grab for metal extraction'],
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L2', questions: [
        { q: 'Gas molecules land on fresh charcoal. ΔH(ads) = −40 kJ mol⁻¹ — the top edge of the physisorption band 20–40. ΔS = −100 J K⁻¹ mol⁻¹. Compute ΔG at 300 K. Then find the temperature where the grip lets go.',
          solution: ['Split the pair: ΔH(ads) = −40 kJ mol⁻¹ — the grab\u2019s heat gain, band-top of the pinned 20–40. And ΔS = −100 J K⁻¹ mol⁻¹ — the landed molecule\u2019s lost freedom.', 'Now, match the units before the referee sees them. ΔS = −100 J K⁻¹ mol⁻¹ = −0.100 kJ K⁻¹ mol⁻¹. Now ΔH and TΔS both speak kJ mol⁻¹.', 'So, run the referee at 300 K: ΔG = ΔH − TΔS = −40 − 300 × (−0.100) = −40 + 30 = −10 kJ mol⁻¹. Negative — so the grab happens by itself.', 'Hence, find the release: ΔG = 0 when T = 40 ÷ 0.100 = 400 K. Heat the charcoal past 400 K, and desorption becomes the spontaneous direction.', 'Check the census: −10 kJ mol⁻¹ at 300 K, release near 400 K. A band-top grip: firm at room warmth, freed by mild oven heat. That is the desorption-by-heating register.'],
          answer: 'ΔG(300 K) = −10 kJ mol⁻¹ · grip releases at T ≈ 400 K',
          figures: [{ caption: 'the band-top walk: ΔH −40 with ΔS −100, ΔG −10 kJ mol⁻¹ at 300 K, release computed at 400 K', svg: fphys9B(640, 330, 'The band top walk: enthalpy minus 40 and entropy minus 100, penalty 30 at 300 kelvin, delta G equals minus 10, release temperature 400 kelvin', [
            t9b(320, 24, 'the band-top walk — ΔG at 300 K and the 400 K release', 15, f9B.ink, 'middle', '700'),
            b9b(40, 48, 560, 56, f9B.white, f9B.sep),
            t9b(320, 70, 'the pair: ΔH(ads) = −40 kJ mol⁻¹ · ΔS = −100 J K⁻¹ mol⁻¹', 13, f9B.ink, 'middle', '700'),
            t9b(320, 90, '−40 kJ mol⁻¹ is the top edge of the physisorption band 20–40', 11.5, f9B.tealInk),
            a9b(320, 104, 320, 116, f9B.amber, 2.2),
            b9b(40, 116, 560, 56, f9B.white, f9B.sep),
            t9b(320, 138, 'unit match: ΔS = −0.100 kJ K⁻¹ mol⁻¹ · TΔS = 300 × (−0.100) = −30 kJ mol⁻¹', 13, f9B.ink, 'middle', '700'),
            t9b(320, 158, 'the penalty at 300 K is 30 kJ mol⁻¹ against the gain of 40', 11.5, f9B.tealInk),
            a9b(320, 172, 320, 184, f9B.amber, 2.2),
            b9b(40, 184, 560, 56, f9B.white, f9B.sep),
            t9b(320, 206, 'ΔG = ΔH − TΔS = −40 − (−30) = −10 kJ mol⁻¹ — negative: the grab wins', 13, f9B.ink, 'middle', '700'),
            t9b(320, 226, 'release where ΔG = 0: T = 40 ÷ 0.100 = 400 K', 11.5, f9B.tealInk),
            b9b(40, 240, 560, 56, f9B.panel, f9B.teal, 6),
            t9b(320, 262, 'ΔG(300 K) = −10 kJ mol⁻¹ · grip releases at T ≈ 400 K', 14, f9B.ink, 'middle', '700'),
            t9b(320, 282, 'firm hold at room warmth, freed by mild oven heat — desorption by heating', 12, f9B.tealInk),
            t9b(320, 316, 'band-top physisorption: the strongest weak grip there is', 12, f9B.ink),
          ]) }] },
        { q: 'The bottom edge of the band: a surface grabs with ΔH(ads) = −20 kJ mol⁻¹ and ΔS = −60 J K⁻¹ mol⁻¹. Compute ΔG at 300 K and the release temperature. Then compare the grip with the band-top walk.',
          solution: ['Split the pair: ΔH(ads) = −20 kJ mol⁻¹ — the weakest grip the band allows. And ΔS = −60 J K⁻¹ mol⁻¹ = −0.060 kJ K⁻¹ mol⁻¹ — a smaller price for a gentler hold.', 'Now, run the referee at 300 K: ΔG = −20 − 300 × (−0.060) = −20 + 18 = −2 kJ mol⁻¹. Negative — but only just.', 'So, find the release: ΔG = 0 when T = 20 ÷ 0.060 ≈ 333 K. That is barely above room warmth.', 'Hence, read the census: a band-bottom grip that room temperature barely holds. A warm summer afternoon can shake it loose. Compare Exercise 1: −10 kJ mol⁻¹ held, and release waited until 400 K.', 'Check the pair against the band: lower ΔH meant smaller ΔG margin and earlier release. The 20–40 band is a grip-strength ladder. This walk stands on its bottom rung.'],
          answer: 'ΔG(300 K) = −2 kJ mol⁻¹ · release at T ≈ 333 K — the band-bottom grip, barely held at room warmth' },
        { q: 'The Exercise 2 surface (ΔH(ads) = −20 kJ mol⁻¹, ΔS = −60 J K⁻¹ mol⁻¹) is queried at two temperatures: 300 K and 350 K. Compute ΔG at each. State what happens to the film in each case.',
          solution: ['Split the temperatures: the same surface, ΔH(ads) = −20 kJ mol⁻¹ and ΔS = −0.060 kJ K⁻¹ mol⁻¹. First query 300 K, then 350 K.', 'Now, at 300 K: ΔG = −20 − 300 × (−0.060) = −20 + 18 = −2 kJ mol⁻¹. Negative — so the film holds.', 'So, at 350 K: ΔG = −20 − 350 × (−0.060) = −20 + 21 = +1 kJ mol⁻¹. Positive — so desorption wins, and the film walks off.', 'Hence, fifty kelvin flipped the sign. Heating is the desorption dial — the pinned fact, shown on one surface with two thermometer readings.', 'Check the flip point: ΔG = 0 sits at T = 20 ÷ 0.060 ≈ 333 K. And 350 K stands above it. The sign flip between the two readings is honest arithmetic.'],
          answer: 'ΔG(300 K) = −2 kJ mol⁻¹ (film holds) · ΔG(350 K) = +1 kJ mol⁻¹ (film releases) — heating flipped the grip' },
      ] },
      { level: 'L4', questions: [
        { q: 'A chemisorption grip on a metal surface has ΔH(ads) = −150 kJ mol⁻¹ — mid-band of the pinned 80–240 register. ΔS = −180 J K⁻¹ mol⁻¹. Compute ΔG at 300 K. Find the release temperature. Compare it with the physisorption release of Exercise 1.',
          solution: ['Split the pair: ΔH(ads) = −150 kJ mol⁻¹ — mid-band of the chemisorption register 80–240. And ΔS = −180 J K⁻¹ mol⁻¹ = −0.180 kJ K⁻¹ mol⁻¹ — a big price for a big grip.', 'Now, run the referee at 300 K: ΔG = −150 − 300 × (−0.180) = −150 + 54 = −96 kJ mol⁻¹. Deeply negative — chemical-bond strength holds the film.', 'So, find the release: ΔG = 0 when T = 150 ÷ 0.180 ≈ 833 K. That is a dull-red heat, not a kitchen warmth.', 'Hence, set the two walks side by side. The physisorption walk of Exercise 1 freed at 400 K. This chemisorption grip shrugs off 400 K and holds until roughly 833 K. The band gap 20–40 against 80–240, made into temperatures.', 'Check the lesson 9.5 tease: specificity and near-irreversibility ride on this depth. The 80–240 kJ mol⁻¹ band is why chemisorption plays by different rules. This walk has already priced those rules.'],
          answer: 'ΔG(300 K) = −96 kJ mol⁻¹ · release only at T ≈ 833 K — the chemisorption band\u2019s deep grip',
          figures: [{ caption: 'the chemisorption walk: ΔH −150 with ΔS −180, ΔG −96 kJ mol⁻¹ at 300 K, release only near 833 K', svg: fphys9B(640, 330, 'The chemisorption walk: enthalpy minus 150, entropy minus 180, penalty 54 at 300 kelvin, delta G equals minus 96, release near 833 kelvin', [
            t9b(320, 24, 'the chemisorption walk — deep grip, 833 K release', 15, f9B.ink, 'middle', '700'),
            b9b(40, 48, 560, 56, f9B.white, f9B.sep),
            t9b(320, 70, 'the pair: ΔH(ads) = −150 kJ mol⁻¹ · ΔS = −180 J K⁻¹ mol⁻¹', 13, f9B.ink, 'middle', '700'),
            t9b(320, 90, '−150 kJ mol⁻¹ sits mid-band of the chemisorption register 80–240', 11.5, f9B.tealInk),
            a9b(320, 104, 320, 116, f9B.amber, 2.2),
            b9b(40, 116, 560, 56, f9B.white, f9B.sep),
            t9b(320, 138, 'TΔS at 300 K: 300 × (−0.180) = −54 kJ mol⁻¹ — big, still smaller than the gain', 12.5, f9B.ink, 'middle', '700'),
            t9b(320, 158, 'ΔG = ΔH − TΔS = −150 + 54 = −96 kJ mol⁻¹ — chemical bonds hold', 12.5, f9B.tealInk),
            a9b(320, 172, 320, 184, f9B.amber, 2.2),
            b9b(40, 184, 560, 56, f9B.white, f9B.sep),
            t9b(320, 206, 'release where ΔG = 0: T = 150 ÷ 0.180 ≈ 833 K', 13, f9B.ink, 'middle', '700'),
            t9b(320, 226, 'compare Exercise 1: physisorption freed at 400 K — bonds outlast mild heat', 11.5, f9B.tealInk),
            b9b(40, 240, 560, 56, f9B.panel, f9B.teal, 6),
            t9b(320, 262, 'ΔG(300 K) = −96 kJ mol⁻¹ · release only at T ≈ 833 K', 14, f9B.ink, 'middle', '700'),
            t9b(320, 282, 'the 80–240 band is why lesson 9.5 will call chemisorption specific and stubborn', 12, f9B.tealInk),
            t9b(320, 316, 'same referee as every walk — only the band changed', 12, f9B.ink),
          ]) }] },
        { q: 'A gas-mask census: activated charcoal grabs a poison vapour with ΔH(ads) = −35 kJ mol⁻¹ — inside the physisorption band — and ΔS = −90 J K⁻¹ mol⁻¹. Compute ΔG at 300 K for the wearer\u2019s world. Compute ΔG at 400 K for a warm regeneration oven. State what each reading means.',
          solution: ['Split the census: one poison vapour, one charcoal. ΔH(ads) = −35 kJ mol⁻¹ and ΔS = −0.090 kJ K⁻¹ mol⁻¹. Query the wearer\u2019s 300 K, then a regeneration 400 K.', 'Now, at 300 K: ΔG = −35 − 300 × (−0.090) = −35 + 27 = −8 kJ mol⁻¹. Negative — the mask holds the poison on the charcoal, away from the lungs.', 'So, at 400 K: ΔG = −35 − 400 × (−0.090) = −35 + 36 = +1 kJ mol⁻¹. Positive — the same charcoal now lets the poison go, and warm flowing air can carry it away.', 'Hence, the gas-mask trade in one breath. Cold charcoal protects. Warm charcoal recovers. One band, two services, desorption by heating doing the reset.', 'Check the crossover: ΔG = 0 sits at T = 35 ÷ 0.090 ≈ 389 K, between the two readings. The flip from −8 to +1 across 389 K is exactly what the referee ordered.'],
          answer: 'ΔG(300 K) = −8 kJ mol⁻¹ (mask holds) · ΔG(400 K) = +1 kJ mol⁻¹ (warm air regenerates the charcoal)' },
        { q: 'Classify two grips and run them. Grip A has ΔH(ads) = −30 kJ mol⁻¹. Grip B has ΔH(ads) = −100 kJ mol⁻¹. Both carry ΔS = −90 J K⁻¹ mol⁻¹. Place each ΔH in its pinned band. Compute ΔG for each at 300 K. Name which regime lesson 9.5 pairs with each.',
          solution: ['Split the pair: grip A carries ΔH(ads) = −30 kJ mol⁻¹. Grip B carries ΔH(ads) = −100 kJ mol⁻¹. Both pay ΔS = −90 J K⁻¹ mol⁻¹ = −0.090 kJ K⁻¹ mol⁻¹ at 300 K.', 'Now, place each ΔH in the pinned bands. A sits inside 20–40 kJ mol⁻¹ — physisorption. B sits inside 80–240 kJ mol⁻¹ — chemisorption. The bands alone settle the regime.', 'So, run the referee. A: ΔG = −30 − 300 × (−0.090) = −30 + 27 = −3 kJ mol⁻¹. B: ΔG = −100 + 27 = −73 kJ mol⁻¹. The same TΔS penalty charged twice, against two very different gains.', 'Hence, the classification census. A is the faint universal tug — weak, non-specific, easily heated off. B is bond-strength — deep, selective, persistent. Lesson 9.5 will attach its formal names, reversibility rules and isotherms to exactly this split.', 'Check the margins: both ΔG values are negative at 300 K. But B\u2019s margin of −73 kJ mol⁻¹ survives heating far past A\u2019s −3 kJ mol⁻¹. Depth of grip, not sign alone, is the story the bands tell.'],
          answer: 'A: ΔG(300 K) = −3 kJ mol⁻¹, physisorption band 20–40 · B: ΔG(300 K) = −73 kJ mol⁻¹, chemisorption band 80–240' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check Yourself', items: [
      { q: 'A jar of air meets fresh charcoal granules and the jar\u2019s wall warms a touch. What happened?',
        options: [
          'Adsorption happened — the surface grabbed molecules, its surface energy fell, and the fallen energy left as heat',
          'Absorption happened — the molecules soaked into the charcoal\u2019s bulk, which always cools its surroundings',
          'Nothing happened — charcoal is inert and cannot exchange any energy with a gas',
          'The charcoal melted slightly, and melting always warms the jar wall',
          'The gas expanded inside the jar, and expansion alone heats a wall',
        ],
        answer: 0,
        explain: 'Option A is the pinned chain: the surface grabs, its surface energy falls, and the fallen energy leaves as heat — hence the faint warmth. Option B names the look-alike bulk process, absorption, which is not a surface catch and does not cool anything here. Option C denies the phenomenon your own fridge dish performs. Option D invents a melting that never occurs here. Option E confuses compression-style heating with a surface event — no expansion happened.' },
      { q: 'Adsorption has ΔH < 0 and ΔS < 0. Why is it still spontaneous at low temperature?',
        options: [
          'ΔS turns positive when it is cold, so ΔG is automatically negative',
          'ΔH turns positive at low temperature and takes over the sum',
          'ΔH wins the sum: ΔG = ΔH − TΔS, and the small T keeps the TΔS penalty tiny',
          'Spontaneity depends only on ΔS, and ΔS here is negative anyway',
          'Adsorption is never spontaneous; it must be driven by heating',
        ],
        answer: 2,
        explain: 'Option C is the pinned referee: ΔG = ΔH − TΔS. ΔH is negative and ΔS is negative, so low T shrinks the positive penalty −TΔS, and the negative ΔH outranks it — spontaneous. Option A is wrong because ΔS stays negative; only the multiplier T shrinks. Option B is wrong because ΔH does not flip sign here. Option D forgets the enthalpy half of the ledger. Option E inverts the truth: heating drives desorption, the release, not the grab.' },
      { q: 'Water vapour sits ON silica gel beads. Sugar syrup draws water INTO itself. Which census is right?',
        options: [
          'silica gel adsorbs; the syrup absorbs — surface versus bulk',
          'both adsorb, because every water story is a surface story',
          'silica gel absorbs and the syrup adsorbs — the two words are swapped here',
          'both absorb, since both take water in the same way',
          'neither word applies — both are simply sorption and nothing more can be said',
        ],
        answer: 0,
        explain: 'Option A places each process by the guest\u2019s location. Vapour held ON bead surfaces is adsorption, and water taken through the syrup\u2019s whole bulk is absorption. Option B is wrong because the syrup\u2019s water is a bulk tenant, not a surface film. Option C swaps the letters B and D exactly where they matter. Option D erases the surface-versus-bulk dividing line. Option E hides behind the umbrella word sorption, which cannot replace the location census here.' },
      { q: 'The high-vacuum charcoal pump of the old laboratory register works because…',
        options: [
          'the charcoal is heated until it swells and squeezes gas out through its pores',
          'a spinning fan flings the last molecules out of the chamber by force',
          'the pump burns the leftover gas and vents the combustion products away',
          'cooled activated charcoal grabs the last gas traces onto its vast surface',
          'the whole chamber is frozen so every gas molecule turns into solid ice',
        ],
        answer: 3,
        explain: 'Option D is the pinned craft: a cold charcoal bulb adsorbs the residual gas traces, removing them from circulation and pulling the pressure down. Option A inverts the dial: heating drives desorption and would give the gas back. Option B describes a mechanical roughing pump, not the charcoal finisher. Option C invents combustion that no such pump performs. Option E is a different device\u2019s trick — the charcoal pump removes gas by surface grabbing, not by freezing the chamber.' },
      { q: 'A gram of fine charcoal powder adsorbs far more vapour than a gram of the same charcoal as one smooth lump. Why?',
        options: [
          'the powder weighs more than the lump on the same balance',
          'powder particles are chemically different substances from lump charcoal',
          'the lump\u2019s molecules refuse adsorption; the powder\u2019s molecules accept it',
          'vapour can only enter the lump through one big crack, so it fills the lump instead',
          'the powder exposes far more surface area per gram, so more grab-sites stand open',
        ],
        answer: 4,
        explain: 'Option E is the pinned census fact: grinding multiplies surface without changing mass. Adsorption is a surface census — more surface per gram, more unsatisfied pulls, more sites, more catch. Option A is wrong because the question fixes one gram either way. Option B is wrong because grinding is geometry, not chemistry — same substance, more faces. Option C invents molecular willingness that does not exist; the pulls are the same atoms. Option D confuses bulk soaking with surface holding — the powder simply has vastly more skin.' },
    ] },
  ],
}

export const lessonFphys903: Lesson = {
  id: 'pchem-colloid-census',
  number: '9.3',
  title: 'The Colloid Census',
  concepts: [
    'colloids: the middle kingdom between true solutions and suspensions, 1–1000 nm',
    'dispersed phase and dispersion medium: the scattered and the scattered-through',
    'lyophilic versus lyophobic: reversible solvent-lovers against stabiliser-guarded sols',
    'the three builds: multimolecular, macromolecular, associated (micellar past the CMC)',
    'the charge register: As₂S₃ negative, starch negative, Fe(OH)₃ positive',
    'the three signatures: Tyndall scattering, Brownian zig-zag, electrophoresis drift',
    'coagulation and the Hardy-Schulze rule: Na⁺ < Ca²⁺ < Al³⁺ for a negative sol',
    'purification: dialysis, electrodialysis, ultrafiltration',
  ],
  objectives: [
    'Place any particle on the size ladder — under 1 nm, inside 1–1000 nm, over 1000 nm — and predict what filter paper passes and what a membrane stops.',
    'Sort sols into the census: lyophilic against lyophobic, then multimolecular, macromolecular and associated, with the pinned example on every shelf.',
    'Recite the charge register cold — As₂S₃ negative, starch negative, Fe(OH)₃ positive — and read an electrophoresis drift backwards into a charge.',
    'Run the Hardy-Schulze rule both ways: rank coagulating power by valency, then flip it to rank coagulation values, for negative and positive sols alike.',
    'Choose the right purification tool — dialysis, electrodialysis, ultrafiltration — for a sol carrying stray electrolyte, and say why the colloid stays home.',
  ],
  prerequisites: ['pchem-adsorption-crafts'],
  sources: ['ncert-class-12-surface-chemistry', 'openstax-chemistry-2e', 'libretexts-vdw-a8'],
  blocks: [
    { kind: 'para', text: 'Tonight, take a torch out into the fog. Click it on. In clear dry air, a beam is almost invisible. You see the bulb. You see the wall it strikes. The path between them stays dark. Fog changes everything. In fog, the whole beam lights up. It hangs in the air like a glowing ribbon. You can trace it from your hand all the way to the far hedge. Now ask the honest question. What changed? The torch did not change. The light did not change. What changed is what the light had to travel through. Fog is a swarm of tiny water droplets. Each droplet is big enough to catch a piece of the beam and toss it sideways. Some tossed pieces reach your eye. So the path itself glows. Clean air holds almost nothing of that size. So the beam slips through, untouched and unseen. Hold that glowing ribbon in your mind. It is the door into tonight\u2019s lesson. Milk glows under the same trick. So do smoke, blood, jelly and the fog on the morning road. All of them belong to a middle kingdom of matter. Too finely divided to be a muddy suspension. Too big to hide inside a true solution. Chemists call its residents colloids. Tonight you will take their full census. You will learn what counts and what does not. You will meet the four classes and the charge register. You will catch the three signatures: light, dance and drift. You will learn how a sol dies and how a sol is cleaned. And you will keep meeting them at breakfast, because milk is the census\u2019s kindest specimen.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-9-3-milk.webp', alt: 'a glass of milk on a kitchen table with a torch beam glowing softly through it, fat droplets scattered in water showing the everyday face of a colloid', caption: 'milk pours the colloid census into a glass: fat droplets scattered through water, too small to see one by one, too big to hide' },
    { kind: 'para', text: 'The glass above is tonight\u2019s home specimen. Milk looks like one simple white liquid. It is not. It is a swarm of tiny fat droplets scattered through watery plasma. Each droplet is far too small for your eye to see alone. Yet the swarm is far too big to behave like dissolved sugar. Milk sits in the middle. It is neither a true solution nor a suspension. It is a colloid — and so is the fog outside, the smoke from a fire, the blood in your veins and the jelly in your dessert bowl. One census covers them all. That census is tonight\u2019s lesson. We will measure the middle kingdom. We will shelf its residents into classes. We will read the electric charges they carry. We will watch them scatter light, dance without rest and crawl toward electrodes. We will learn the many ways a colloid dies. And we will learn how to wash one clean without killing it.' },
    { kind: 'para', text: 'Here is the road ahead, so you always know where you are. First, we draw the size ladder. True solutions sit under 1 nanometre. Suspensions swell past 1000. The colloid kingdom owns everything between. Second, we shelf the residents into the four classes: the solvent-loving, the solvent-hating, the soap switch-hitters and the emulsions. Under the shelfing we meet the three particle builds: multimolecular, macromolecular and associated. Third, we read the charge register: As₂S₃ sol negative, starch sol negative, Fe(OH)₃ sol positive. Fourth, we catch the three signatures of colloid life: the Tyndall beam, the Brownian dance and electrophoresis drift. Fifth, we learn coagulation, the colloid\u2019s death, and the Hardy-Schulze rule that ranks the killers. Sixth, we purify: dialysis, electrodialysis and ultrafiltration. Along the way you will reuse last lesson\u2019s adsorption. Surfaces grab ions here too — and the grabs decide a sol\u2019s charge, its stability and its death.' },
    { kind: 'callout', tone: 'insight', title: 'You already live in colloid country', text: 'Count yesterday\u2019s colloids. The fog on the school run — droplets scattered through air. The milk in your tea — fat scattered through water. The jelly set in the fridge — water held inside a solid web. The smoke from a campfire — specks scattered through gas. The blood moving through you right now — proteins and cells carried in plasma. You ate, breathed and walked through a dozen colloids before dinner. Chemistry files all of them in one cabinet because they share one property: each holds particles of in-between size, scattered and not dissolved. That is why one census can cover milk and smoke at once. The substances differ completely. The size pattern does not. Keep this in mind tonight. Every new word you learn is a word about milk, fog, blood and jelly at the same time.' },
    { kind: 'heading', text: 'The Middle Kingdom' },
    { kind: 'para', text: 'Stir a spoon of sugar into water. It vanishes. Every grain has split into single molecules and ions, each smaller than a nanometre. The water stays clear. No beam glows through it. Nothing ever settles. Chemists call this a TRUE SOLUTION — one uniform phase, with guests dissolved molecule by molecule. Now stir a spoon of mud into water instead. The specks are huge — past 1000 nanometres. You can see them singly. They sink if you wait. Filter paper catches them at once. Chemists call this a SUSPENSION — big visible particles riding briefly in a liquid, then falling out. Between these two behaviours stretches the middle kingdom. Particles from 1 to 1000 nanometres across are too big to dissolve as single molecules. They are too small to be seen one by one or to sink on their own. That in-between size is the whole definition of a COLLOID. The unit is the nanometre — one billionth of a metre, written 1 nm, which is 10⁻⁹ m. Memorise the window: 1–1000 nm.' },
    { kind: 'para', text: 'Now name the two roles inside every colloid. The scattered stuff is the DISPERSED PHASE — the droplets in milk, the specks in smoke. The stuff it is scattered through is the DISPERSION MEDIUM — the water in milk, the air in smoke. Two size facts follow at once. First, colloid particles are individually invisible to an ordinary microscope, yet vast next to single molecules. A colloid particle at 100 nm is hundreds of times wider than a water molecule. Second, the size is a gate-keeper. Filter paper\u2019s holes are big. Colloid particles slip through filter paper easily. A membrane — parchment or cellophane — has far smaller pores. Colloid particles cannot fit through a membrane, though ions slip through freely. So the size window is not trivia. It decides what passes what, and it drives the purification tools at the end of tonight\u2019s walk. One more census word: a SOL is a colloid of solid-ish particles scattered in a liquid — gold sol, starch sol, As₂S₃ sol. Tonight\u2019s residents are mostly sols.' },
    { kind: 'figure', caption: 'the size ladder: one drop, three kingdoms — true solution under 1 nm, the colloid window 1–1000 nm, suspension beyond 1000 nm', svg: fphys9C(680, 400, 'Size ladder with three kingdoms: true solution particles under 1 nanometre, the colloid window from 1 to 1000 nanometres, and suspensions beyond 1000 nanometres that settle', [
      t9c(340, 26, 'the size ladder — one drop, three kingdoms', 15, f9C.ink, 'middle', '700'),
      c9c(95, 100, 2.5, f9C.sky), c9c(110, 96, 2.5, f9C.sky), c9c(125, 102, 2.5, f9C.sky), c9c(140, 97, 2.5, f9C.sky), c9c(155, 103, 2.5, f9C.sky), c9c(170, 96, 2.5, f9C.sky), c9c(185, 102, 2.5, f9C.sky), c9c(200, 97, 2.5, f9C.sky), c9c(215, 100, 2.5, f9C.sky),
      c9c(320, 80, 4.5, f9C.mid), c9c(345, 80, 4.5, f9C.mid), c9c(370, 80, 4.5, f9C.mid), c9c(295, 80, 4.5, f9C.mid), c9c(395, 80, 4.5, f9C.mid),
      c9c(498, 98, 10, f9C.violet), c9c(526, 94, 8, f9C.violet), c9c(556, 100, 12, f9C.violet), c9c(588, 94, 9, f9C.violet), c9c(612, 98, 7, f9C.violet),
      b9c(80, 90, 150, 110, f9C.ice, f9C.sky), b9c(250, 70, 200, 150, f9C.panel, f9C.ink, 10), b9c(470, 90, 150, 110, f9C.panel2, f9C.violet),
      l9c(240, 70, 240, 200, f9C.ink, 1.4, '4 3'), t9c(240, 62, '1 nm', 10.5, f9C.ink, 'middle', '700'),
      l9c(460, 70, 460, 200, f9C.ink, 1.4, '4 3'), t9c(460, 62, '1000 nm', 10.5, f9C.ink, 'middle', '700'),
      t9c(155, 124, 'true solution', 12.5, f9C.ink, 'middle', '700'),
      t9c(155, 144, 'under 1 nm', 11, f9C.skyInk),
      t9c(155, 162, 'ions and small molecules', 10, f9C.skyInk),
      t9c(155, 180, 'invisible one by one', 10, f9C.skyInk),
      t9c(350, 100, 'the colloid kingdom', 12.5, f9C.ink, 'middle', '700'),
      t9c(350, 122, '1–1000 nanometres', 12, f9C.skyInk, 'middle', '700'),
      t9c(350, 142, 'aggregates and giant molecules', 10.5, f9C.skyInk),
      t9c(350, 160, 'invisible one by one,', 10.5, f9C.skyInk),
      t9c(350, 178, 'yet big enough to scatter light', 10.5, f9C.skyInk),
      t9c(545, 124, 'suspension', 12.5, f9C.ink, 'middle', '700'),
      t9c(545, 144, 'over 1000 nm', 11, f9C.violet),
      t9c(545, 162, 'specks you can see', 10, f9C.violet),
      t9c(545, 180, 'they settle on standing', 10, f9C.violet),
      t9c(340, 250, 'the nanometre is tiny: 1 nm = 10⁻⁹ m — a million 1-nm specks span one millimetre', 11, f9C.ink),
      b9c(60, 268, 560, 52, f9C.panel, f9C.sky, 6),
      t9c(340, 290, 'the colloid kingdom owns the between-world: 1 to 1000 nanometres', 12.5, f9C.ink, 'middle', '700'),
      t9c(340, 308, 'smaller hides in a true solution; bigger sinks as a suspension', 11, f9C.skyInk),
      t9c(340, 344, 'filter paper passes solutions and colloids; only a membrane gate can stop a colloid', 11.5, f9C.ink),
    ]) },
    { kind: 'para', text: 'Read the ladder above from left to right. The left band is the true solution: dots too small to draw honestly, each under 1 nm. The middle band is the colloid kingdom, drawn taller on purpose. Its residents are aggregates and giant molecules, 1–1000 nm wide. They are invisible one by one, yet big enough to scatter light. The right band is the suspension: specks past 1000 nm that you can see directly and that settle when left alone. The two dashed fences mark the borders at 1 nm and 1000 nm. Now watch what the fences do. Sugar passes both fences. It is a true solution. Mud passes neither. It is a suspension caught by filter paper. A colloid is the middle child: it passes filter paper but is stopped by the membrane. That single sentence is the working heart of the ladder. Examiners test it. Tonight\u2019s exercises will run it with real sizes.' },
    { kind: 'callout', tone: 'definition', title: 'Colloid', text: 'A colloid is a heterogeneous system in which particles 1–1000 nm across — the dispersed phase — are spread through a continuous medium — the dispersion medium. The particles are larger than ordinary molecules, so the system scatters light and cannot pass through a membrane. They are still small enough to stay suspended without settling and to pass through filter paper. In five-year-old words: a colloid is a crowd of specks too small to see one at a time, drifting around inside something else. The specks are too big to be dissolved and too small to sink. Milk, fog and jelly are crowds exactly like that.' },
    { kind: 'heading', text: 'The Four Classes' },
    { kind: 'para', text: 'Size alone does not finish the census. Sols also differ in how they feel about the liquid that holds them. Some substances love their medium. Starch, gelatin and gum arabic mix into water willingly, the way sugar does — though as giant molecules rather than single ones. Chemists call these LYOPHILIC sols. The word means solvent-loving: lyo, solvent, philic, loving. With water as the medium you will also hear hydrophilic — water-loving. The same word, a smaller pond. Other substances feel nothing for their medium. Gold, As₂S₃ and Fe(OH)₃ will not scatter themselves through water on their own. They must be coaxed in and then guarded once there. Chemists call these LYOPHOBIC sols — solvent-hating, hydrophobic when the medium is water. That love-or-hate split is the census\u2019s first great divide. Now add two more shelves: the soap switch-hitters and the emulsions. Four classes, one kingdom.' },
    { kind: 'para', text: 'Class one: the LYOPHILIC sols. Starch, gelatin and gum arabic are the pinned citizens. Look at what they are made of. Starch is a monster molecule — a chain of hundreds of glucose units. Gelatin is shredded protein. Gum is another family of giant natural molecules. So each lyophilic particle is a single MACROMOLECULE — a molecule so large that one of them alone is colloid-sized. The particle does not need to be built. The molecule was born big. This is the MACROMOLECULAR build: one giant molecule per particle. Now watch the behaviour, because it is the class\u2019s signature. Stir starch into hot water and it scatters into a sol. Dry the sol out and you get the starch back. Add hot water again and the sol returns. Nothing was lost or broken. Lyophilic sols are REVERSIBLE — they can be made, unmade and remade again and again. They also need no bodyguard. Their love for the medium keeps them stable.' },
    { kind: 'para', text: 'Class two: the LYOPHOBIC sols. The pinned citizens are the metals, As₂S₃ and Fe(OH)₃. Gold does not want to be friends with water. Neither does arsenious sulphide. So these sols must be manufactured with care. Their particles are built by clumping: thousands of atoms or small molecules aggregate — cling together — until the cluster reaches colloid size. This is the MULTIMOLECULAR build. A gold sol is a swarm of such gold-atom clusters. An S₈ sol is a swarm of clumped sulphur molecules. Because the medium offers no affection, the freshly built particles would drift together and crash out instantly. They must be guarded by a STABILISER — a trace of electrolyte or other agent whose presence keeps the particles apart. Now the sad census fact. Coagulate a lyophilic starch sol and you can rebuild it with warm water. Coagulate a lyophobic gold sol and adding water back does nothing. The built particle is destroyed for good. Lyophobic sols are IRREVERSIBLE.' },
    { kind: 'para', text: 'Class three: the switch-hitters. Ordinary soap is not a colloid at low concentrations. Its molecules sit singly in the water — a plain true solution. But raise the concentration past a threshold and the molecules suddenly team up. They gather into clusters called MICELLES, each cluster colloid-sized. The threshold has a name you must carry: the CMC — the critical micelle concentration, the soap-to-micelle switch point. Below it, true solution. Above it, colloid. Chemists call these ASSOCIATED colloids or micellar colloids — substances that behave as colloids only when enough of them are present to associate. Class four is the EMULSION: liquid droplets scattered in a liquid. Milk is the everyday face — fat scattered through water. Emulsions are famously reluctant to stay mixed, and they run their own full shop. Lesson 9.6 owns that shop. Tonight you only need the shelf label: milk is a colloid of liquid-in-liquid, and the census counts it.' },
    { kind: 'figure', caption: 'the three families map: how a colloid particle is built — multimolecular aggregates, macromolecular giants, micellar switch-hitters past the CMC', svg: fphys9C(680, 360, 'Three families map: multimolecular sols built from thousands of clumped units such as gold sol, macromolecular sols of one giant molecule each such as starch, and associated micellar sols such as soap past its CMC', [
      t9c(340, 28, 'the three families map — how a colloid particle is built', 15, f9C.ink, 'middle', '700'),
      c9c(56, 84, 12, f9C.panel2, f9C.violet, 1.5), d9c(56, 84, f9C.violet, 4),
      b9c(28, 56, 200, 180, f9C.white, f9C.sep, 8),
      t9c(140, 88, 'multimolecular', 12.5, f9C.ink, 'middle', '700'),
      t9c(140, 112, 'thousands of tiny units', 10.5, f9C.skyInk),
      t9c(140, 128, 'cling into one particle', 10.5, f9C.skyInk),
      t9c(140, 150, 'gold · S₈ · As₂S₃ sols', 11, f9C.ink, 'middle', '700'),
      b9c(94, 162, 92, 22, f9C.panel, f9C.sky, 11), t9c(140, 177, 'lyophobic build', 10, f9C.skyInk, 'middle', '700'),
      c9c(274, 84, 12, f9C.panel2, f9C.violet, 1.5), d9c(274, 84, f9C.violet, 4),
      b9c(240, 56, 200, 180, f9C.white, f9C.sep, 8),
      t9c(352, 88, 'macromolecular', 12.5, f9C.ink, 'middle', '700'),
      t9c(352, 112, 'one giant molecule', 10.5, f9C.skyInk),
      t9c(352, 128, 'per particle — born big', 10.5, f9C.skyInk),
      t9c(352, 150, 'starch · cellulose · protein', 11, f9C.ink, 'middle', '700'),
      b9c(306, 162, 92, 22, f9C.panel, f9C.sky, 11), t9c(352, 177, 'lyophilic build', 10, f9C.skyInk, 'middle', '700'),
      c9c(474, 84, 12, f9C.panel2, f9C.violet, 1.5), d9c(474, 84, f9C.violet, 4),
      b9c(452, 56, 200, 180, f9C.white, f9C.sep, 8),
      t9c(564, 88, 'associated (micellar)', 12.5, f9C.ink, 'middle', '700'),
      t9c(564, 112, 'soap stays a true solution', 10.5, f9C.skyInk),
      t9c(564, 128, 'until it passes the CMC', 10.5, f9C.skyInk),
      t9c(564, 150, 'soap past its CMC', 11, f9C.ink, 'middle', '700'),
      b9c(518, 162, 92, 22, f9C.panel, f9C.sky, 11), t9c(564, 177, 'micellar build', 10, f9C.skyInk, 'middle', '700'),
      b9c(60, 252, 560, 52, f9C.panel, f9C.sky, 6),
      t9c(340, 274, 'lyophilic sols build themselves; lyophobic sols must be built and guarded', 12.5, f9C.ink, 'middle', '700'),
      t9c(340, 292, 'the temperament and the build are the two dials every sol answers', 11, f9C.skyInk),
      t9c(340, 332, 'soap\u2019s switch point — the CMC — gets its full shop tour in lesson 9.6', 11.5, f9C.ink),
    ]) },
    { kind: 'para', text: 'Bank the map above as the census\u2019s shelf picture. The left box holds the multimolecular build: many small units clumped into one particle, with gold sol, S₈ sol and As₂S₃ sol as the pinned examples and a lyophobic temperament tag. The middle box holds the macromolecular build: one giant molecule per particle, with starch, cellulose and protein on the shelf and a lyophilic tag. The right box holds the associated build: soap molecules that live as a true solution until they cross the CMC, then bunch into micelles. Notice the pattern underneath. The build and the temperament travel together, but they are not the same dial. Build asks: how is each particle put together? Temperament asks: how does the particle feel about its medium? Examiners can ask either question, so learn both answers for each example. And notice what the map does not claim. Emulsions sit outside it — they are liquid-in-liquid crowds, shelved separately and opened properly in lesson 9.6.' },
    { kind: 'callout', tone: 'definition', title: 'Lyophilic and lyophobic sols', text: 'A lyophilic sol is one whose dispersed phase has strong affinity for the dispersion medium — starch, gelatin and gum arabic in water. Such sols form readily, are reversible, and stay stable without added stabilisers. A lyophobic sol is one whose dispersed phase has little or no affinity for the medium — metals, As₂S₃ and Fe(OH)₃. Such sols need special methods and stabilising agents to be prepared, and they are irreversible: once coagulated, they cannot be rebuilt by simply adding the medium again. In five-year-old words: lyophilic particles love their drink and hold hands with it, so they can be dried out and welcomed back later. Lyophobic particles barely tolerate the drink, so they must be carried in carefully and guarded all the way — and once the crowd collapses, it stays collapsed.' },
    { kind: 'callout', tone: 'warn', title: 'The irreversibility trap', text: 'Two mistakes cost marks here. First: judging a sol by its looks. A starch sol looks milky, so students often guess it is lyophobic — a metal-like stranger. Wrong. Looks do not decide the shelf; affinity does. Starch is a giant molecule that loves water and rebuilds on demand. It is lyophilic no matter how cloudy it appears. Second: assuming every sol can be revived. A dried starch film dissolves again in hot water — reversible. A coagulated gold sol is a graveyard of dead particles. Pouring in more water does not resurrect it — irreversible. The safe test is the rebuild test. Dry the sol, re-wet the residue, and watch. If the sol returns, you had a lyophilic guest. If the residue stays inert, you had a lyophobic one. Run that test in your head before you shelve any example.' },
    { kind: 'heading', text: 'The Charge Register' },
    { kind: 'para', text: 'Now a surprise: colloid particles carry electric charge. Every particle in a sol sits on the same side of some charge, or the sol would destroy itself in moments. Where does the charge come from? You already own the answer from last lesson. Surfaces grab things — that was adsorption. A colloid particle is almost all surface. So its surface preferentially adsorbs ions from the medium. PREFERENTIAL ADSORPTION means the surface picks one ion type over the others — say, it grabs the negatively charged ion of an electrolyte more readily than the positive one. Whichever ion the surface prefers, that is the charge the particle wears. If the particle\u2019s own lattice can furnish ions, those can coat the surface too. Either way, the result is the same: every particle ends up wearing the same charge, like a football team in one kit.' },
    { kind: 'para', text: 'Now memorise tonight\u2019s pinned register, because the exercises and the quiz will call on it. As₂S₃ sol — the arsenious sulphide sol — carries NEGATIVE charge. Starch sol carries NEGATIVE charge. Fe(OH)₃ sol — the ferric hydroxide sol — carries POSITIVE charge. That is the whole register: two negatives and one positive. Why does the charge matter so much? Because identical charges repel. Every negatively charged As₂S₃ particle pushes every other one away. That mutual push is the invisible bodyguard of the entire lyophobic census. It holds the built particles apart and keeps the sol from collapsing. Remove the charge, and the bodyguard quits. The particles drift together, clump, and fall out of the liquid. That collapse has a name — coagulation — and it owns the next section. But first you must learn how a charge is measured. The sol itself will tell you, if you switch on a field.' },
    { kind: 'heading', text: 'Tyndall, Brownian and Electrophoresis' },
    { kind: 'para', text: 'Back to tonight\u2019s torch. The glowing beam through fog has a formal name: the TYNDALL EFFECT. It is the scattering of a beam of light by colloid-sized particles, so that the beam\u2019s own path becomes visible from the side. The particles catch pieces of light and toss them toward your eye. True solutions fail the test — their molecules are far too small to toss light sideways. That failure is useful. Shine a beam through a mystery liquid. If the path glows inside the liquid, the liquid holds colloid particles. If the path stays dark, it is a true solution. The Tyndall effect is the colloid kingdom\u2019s cheapest ID card. Cinema halls show it free of charge: the projector\u2019s beam glows in the dusty air above the seats. And the sky borrows the trick — sunlight scattered by airborne particles and droplets paints that blue dome you look at every day.' },
    { kind: 'figure', caption: 'the Tyndall beam anatomy: a beam stays dark in clean air and glows in fog, because colloid-sized droplets scatter it sideways', svg: fphys9C(680, 360, 'Tyndall beam anatomy: in clean air a torch beam stays invisible, while in fog, colloid-sized droplets scatter the beam sideways so its glowing cone becomes visible', [
      t9c(340, 28, 'the Tyndall beam anatomy — why fog glows and clean air does not', 15, f9C.ink, 'middle', '700'),
      b9c(30, 56, 300, 190, f9C.white, f9C.sep, 8),
      t9c(180, 84, 'clean air — a true solution', 12.5, f9C.ink, 'middle', '700'),
      t9c(180, 108, 'the beam slides through unseen', 10.5, f9C.skyInk),
      t9c(180, 132, 'the beam\u2019s path', 10, f9C.skyInk),
      l9c(80, 140, 315, 140, f9C.skyInk, 1.8, '7 6'),
      t9c(61, 166, 'torch', 10, f9C.ink),
      t9c(180, 220, 'small molecules cannot scatter a beam sideways', 10, f9C.skyInk),
      b9c(350, 56, 300, 190, f9C.panel, f9C.sky, 8),
      t9c(500, 84, 'fog — a colloid aerosol', 12.5, f9C.ink, 'middle', '700'),
      t9c(500, 108, 'droplets catch the beam and toss it sideways', 10.5, f9C.skyInk),
      l9c(398, 138, 642, 104, f9C.mid, 2), l9c(398, 148, 642, 196, f9C.mid, 2),
      c9c(430, 144, 5.5, f9C.faint, f9C.mid, 1), d9c(430, 144, f9C.amber, 2.5),
      c9c(470, 145, 5.5, f9C.faint, f9C.mid, 1), d9c(470, 145, f9C.amber, 2.5),
      c9c(510, 146, 5.5, f9C.faint, f9C.mid, 1), d9c(510, 146, f9C.amber, 2.5),
      c9c(550, 147, 5.5, f9C.faint, f9C.mid, 1), d9c(550, 147, f9C.amber, 2.5),
      c9c(590, 148, 5.5, f9C.faint, f9C.mid, 1), d9c(590, 148, f9C.amber, 2.5),
      c9c(625, 149, 5.5, f9C.faint, f9C.mid, 1), d9c(625, 149, f9C.amber, 2.5),
      t9c(381, 166, 'torch', 10, f9C.ink),
      t9c(500, 222, 'the glowing path is the Tyndall effect', 11, f9C.ink, 'middle', '700'),
      a9c(334, 150, 346, 150, f9C.amber, 2),
      b9c(60, 268, 560, 52, f9C.panel, f9C.sky, 6),
      t9c(340, 290, 'a true solution fails the beam test; a colloid passes it glowing', 12.5, f9C.ink, 'middle', '700'),
      t9c(340, 308, 'scatter needs colloid-sized catchers: 1–1000 nm particles catch, molecules miss', 11, f9C.skyInk),
      t9c(340, 338, 'same trick, giant stage: dust and droplets scatter sunlight into a glowing sky', 11.5, f9C.ink),
    ]) },
    { kind: 'para', text: 'The anatomy above splits one torch into two worlds. In the left panel, the beam crosses clean air — a true solution. Its dashed path stays invisible. Molecules are simply too small to toss light at your eye. In the right panel, the same beam crosses fog — an aerosol, which is a colloid of droplets in gas. The beam widens into a glowing cone. Every glowing ring you see is a droplet that caught light and re-tossed it sideways. That cone is the Tyndall effect, drawn honestly. The verdict strip underneath is the ID-card rule you will use all year: scatter needs colloid-sized catchers. Now add the second signature. Put a drop of a sol under a microscope and watch one particle. It will not sit still. It jiggles — a twitchy, restless zig-zag with no pattern at all. This is BROWNIAN MOTION, named for Robert Brown, who watched pollen grains dance in water in 1827. The cause is invisible but simple: the medium\u2019s molecules bombard the particle from every side, in unequal salvos. Each lopsided salvo shoves the particle a little way. The dance never stops. And it is useful — it stirs every sol from within, so particles never get the long quiet they would need to settle. Brownian motion is why a colloid does not slowly sink like a suspension does.' },
    { kind: 'para', text: 'The third signature is electric. Take a U-tube of sol. Dip in two electrodes and switch on the field. The particles begin to crawl — steadily, all in one direction. This drift is ELECTROPHORESIS: the movement of colloid particles under an electric field. The direction tells you the charge, because opposite charges attract. Particles crawling toward the positive electrode — the anode — must be negative. Particles crawling toward the negative electrode — the cathode — must be positive. So electrophoresis is the register\u2019s lie detector. If As₂S₃ sol crawls to the anode, the register\u2019s NEGATIVE entry is confirmed by the sol\u2019s own motion. If Fe(OH)₃ sol crawls to the cathode, its POSITIVE entry is confirmed the same way. No guessing from colour, no arguing from taste — the charge is read straight off the drift. Keep the two poles straight in your head: opposite charges attract, so the drift direction and the particle\u2019s charge are always opposite. That one rule turns any electrophoresis question into a free mark.' },
    { kind: 'heading', text: 'Coagulation and the Hardy-Schulze Rule' },
    { kind: 'para', text: 'Now the death of a sol. COAGULATION is the settling of colloid particles into a clumped, precipitated mass — the sol ends, and a sediment forms. You already know the machinery. The sol\u2019s bodyguard is the charge on every particle. Identical charges repel, so identical particles stay apart. Kill the charge and the repulsion dies with it. Particles touch, stick, and grow heavy clumps that Brownian motion can no longer carry. They sink. The sol has coagulated. So every coagulation story is a charge-removal story. Tonight\u2019s register lists four honest ways to do it, and you should hold them as a set. Add enough electrolyte. Boil the sol. Pour in a sol of the opposite charge. Or wash the sol so long that its stabilising ions leave. Each one strips the guard in a different way. Each one ends in the same sediment.' },
    { kind: 'para', text: 'Walk the four triggers. Trigger one: ELECTROLYTES. Add a salt solution and its ions crowd around the particles. The particle\u2019s adsorbed charge is neutralised by the opposite charge in the crowd — and the sol collapses. Trigger two: BOILING. Heat stirs everything violently. The bombardment shakes the adsorbed ions off the particle surfaces. The guard falls away, and the particles clump. Boil an Fe(OH)₃ sol and a brown precipitate settles — you will run this in the exercises. Trigger three: OPPOSITELY CHARGED SOLS. Mix As₂S₃ sol, which is negative, with Fe(OH)₃ sol, which is positive. The two crowds destroy each other\u2019s guards on contact. Both sols coagulate together — mutual destruction, a favourite exam question. Trigger four: PERSISTENT DIALYSIS. The washing tool at the end of this lesson removes stray ions. Run it too long and it strips even the stabilising electrolyte the sol needs. The over-washed sol coagulates. Purification, done past its limit, becomes murder.' },
    { kind: 'para', text: 'Trigger one deserves its own law, because exams price it heavily. The law is the HARDY-SCHULZE RULE. It says: the ion that neutralises the sol\u2019s charge — called the FLOCCULATING ION — coagulates with a power that grows with its valency. Valency is the size of the ion\u2019s charge. For a NEGATIVE sol, the flocculating ion must be positive, and the pinned ladder climbs Na⁺ < Ca²⁺ < Al³⁺. Valency 1, then 2, then 3 — and the coagulating power climbs with it. Aluminium\u2019s triple charge does in a whisper what sodium\u2019s single charge barely does in a shout. The rule pairs with a measured quantity: the COAGULATION VALUE — the minimum concentration of electrolyte needed to coagulate the sol. Power and value run opposite ways. The coagulation value is inversely proportional to coagulating power. The strongest ion needs the least electrolyte, so it wins the smallest value. Keep the two ladders separate in your head: power climbs with valency, value falls with it.' },
    { kind: 'figure', caption: 'the Hardy-Schulze valency ladder: for a negative sol, coagulating power climbs with valency and the coagulation value runs the other way', svg: fphys9C(680, 400, 'Hardy-Schulze valency ladder for a negative sol: sodium with valency 1, calcium with valency 2 and aluminium with valency 3 climb in coagulating power while the coagulation value falls in the opposite direction', [
      t9c(340, 26, 'the Hardy-Schulze valency ladder — coagulating a negative sol', 15, f9C.ink, 'middle', '700'),
      t9c(340, 48, 'a negative sol (As₂S₃) is flocculated by positive ions — valency decides the power', 11.5, f9C.ink),
      b9c(80, 250, 180, 64, f9C.ice, f9C.sky, 8),
      t9c(170, 278, 'Na⁺ · valency 1', 12.5, f9C.ink, 'middle', '700'),
      t9c(170, 298, 'the weakest flocculator', 10, f9C.skyInk),
      b9c(280, 170, 180, 64, f9C.panel, f9C.sky, 8),
      t9c(370, 198, 'Ca²⁺ · valency 2', 12.5, f9C.ink, 'middle', '700'),
      t9c(370, 218, 'a stronger flocculator', 10, f9C.skyInk),
      b9c(480, 90, 180, 64, f9C.panel2, f9C.violet, 8),
      t9c(570, 118, 'Al³⁺ · valency 3', 12.5, f9C.ink, 'middle', '700'),
      t9c(570, 138, 'the strongest flocculator', 10, f9C.violet),
      a9c(60, 300, 60, 120, f9C.violet, 2.6),
      t9c(88, 110, 'coagulating power rises', 10.5, f9C.violet, 'start', '700'),
      a9c(262, 270, 276, 240, f9C.violet, 2.2),
      a9c(462, 190, 476, 160, f9C.violet, 2.2),
      b9c(80, 340, 560, 44, f9C.panel, f9C.sky, 6),
      t9c(340, 358, 'coagulation value runs the other way — strongest ion, smallest value', 12, f9C.ink, 'middle', '700'),
      t9c(340, 376, 'power climbs with valency; value ∝ 1 ÷ power — Al³⁺ wins both ladders', 11, f9C.skyInk),
    ]) },
    { kind: 'para', text: 'Climb the ladder above slowly. The bottom rung is Na⁺, valency 1, the weakest flocculator for a negative sol. The middle rung is Ca²⁺, valency 2 — a stronger flocculator. The top rung is Al³⁺, valency 3 — the strongest. The violet arrow on the left names the climb: coagulating power rises with valency. The step arrows between rungs carry the same message one rung at a time. The strip underneath flips the ladder into exam language. The coagulation value is inversely proportional to power — so Al³⁺, the strongest flocculator, carries the smallest coagulation value, and Na⁺ carries the largest. Now mirror the rule for the register\u2019s positive citizen. A positive sol, like Fe(OH)₃, is flocculated by negative ions, and there the anion\u2019s valency rules: SO₄²⁻ out-pulls Cl⁻ for the same reason Al³⁺ out-pulls Na⁺. One law, two mirrors. The flocculating ion is always the one OPPOSITE in charge to the sol, and its valency decides everything.' },
    { kind: 'callout', tone: 'definition', title: 'The Hardy-Schulze rule and coagulation value', text: 'The Hardy-Schulze rule states that the coagulating power of an electrolyte on a sol is governed by the valency of the ion carrying the charge opposite to the sol — the flocculating ion. The greater the valency of the flocculating ion, the greater its coagulating power. For a negative sol, the power order of positive ions is Na⁺ < Ca²⁺ < Al³⁺. The coagulation value is the minimum concentration of an electrolyte required to coagulate a sol, and it is inversely proportional to the flocculating ion\u2019s power. In five-year-old words: to end a sol, you must send an ion of the opposite charge, and the bigger that ion\u2019s charge, the fewer of them you need. A triple-charge ion is three times the bully, so it does the job with the tiniest dose.' },
    { kind: 'callout', tone: 'historical', title: 'Graham\u2019s glue word', text: 'The census owes its name to Thomas Graham. In 1861 he studied substances that refused to pass through a membrane the way crystal salts did. He borrowed the Greek word for glue — kolla — and called the slow, sticky cohort colloids. The fast cohort he named crystalloids, a word you will meet again in the dialysis walk. The kingdom stayed mysterious until 1869, when John Tyndall described the beam-glow that now carries his name — the first reliable sign that a liquid held colloid-sized residents. Robert Brown had already seen the dance in 1827, staring at pollen grains in water, decades before anyone linked it to molecular bombardment. Three observers, three signatures: glue, glow and dance. The theory came later. The watching came first.' },
    { kind: 'heading', text: 'Purifying a Sol' },
    { kind: 'para', text: 'Sols are usually born dirty. A freshly made As₂S₃ sol still floats in the electrolyte mixture that made it. Some electrolyte is good — a trace of it is the stabiliser that guards the lyophobic particles. But excess is poison. You have just met the rule: electrolytes coagulate sols. So the maker must wash the sol without losing it. That washing is PURIFICATION, and tonight\u2019s census gives it three tools. All three exploit one fact you already banked from the size ladder: colloid particles are too big for a membrane\u2019s pores, while ions and small molecules slip through freely. The colloid cannot leave. The impurities can. Every tool is just that gate, used with a different trick. Learn the gate first, and the three tools become one idea in three costumes.' },
    { kind: 'para', text: 'Tool one: DIALYSIS. Pour the sol into a bag of parchment or cellophane — a membrane — and float the bag in running water. Ions and small true-solution solutes, which Graham called crystalloids, wander out through the pores. The colloid particles stay home, too wide for the gate. Change the outside water often, and the electrolyte drains away bit by bit. Tool two: ELECTRODIALYSIS. Plain dialysis is slow, because ions leave only by aimless wandering. So put electrodes in the washing water and switch on a field. Positive ions are pulled one way, negative ions the other. Both leave faster than any wander could manage. Same gate, faster exit. Tool three: ULTRAFILTRATION. Swap the bag for filter paper upgraded with a colloid-sized gate — filter paper treated so its pores hold back colloid particles while washing electrolytes through. Pour the sol through, catch the sol on the paper, and let the impurities run to waste. Three tools, one gate, one census fact: the size window decides who leaves and who stays.' },
    { kind: 'para', text: 'Close the census where it started — at your kitchen table. Milk is the emulsion class: fat droplets scattered in water, glowing faintly in a torch beam. Fog and smoke are aerosols: droplets and specks scattered through air, showing the Tyndall glow on every street lamp in winter. Jelly is a gel: water held inside a solid web, jigging with Brownian unrest it can never act on. Blood is a sol of proteins and cells carried in plasma — the reason your veins are a colloid country too. Every one of them answers tonight\u2019s census: size window, class, build, charge and the signatures. Next lesson opens the emulsion shop properly. Soap, micelles, the CMC and the whole washing trade wait there — and tonight\u2019s associated class is the doorway. For now, carry one sentence home. Colloids are the in-between crowd that scatters light, dances without rest, wears one charge, and dies the moment you take that charge away.' },
    { kind: 'terms', items: [
      { term: 'colloid', def: 'a heterogeneous system whose dispersed particles measure 1–1000 nm — bigger than molecules, smaller than suspension specks. They pass filter paper but not a membrane, scatter light and do not settle.' },
      { term: 'dispersed phase', def: 'the scattered substance inside a colloid — the fat in milk, the specks in smoke. The guest of the system.' },
      { term: 'dispersion medium', def: 'the continuous substance the dispersed phase floats through — the water in milk, the air in fog. The host.' },
      { term: 'sol', def: 'a colloid of solid-like particles scattered in a liquid — gold sol, starch sol, As₂S₃ sol. Tonight\u2019s main residents.' },
      { term: 'lyophilic sol', def: 'a solvent-loving sol — starch, gelatin, gum. Formed readily, reversible, and stable without any stabiliser.' },
      { term: 'lyophobic sol', def: 'a solvent-hating sol — metals, As₂S₃, Fe(OH)₃. Needs special preparation and a stabiliser, and is irreversible once coagulated.' },
      { term: 'multimolecular colloid', def: 'a colloid whose particles are aggregates — thousands of atoms or small molecules clumped together, as in gold sol and S₈ sol.' },
      { term: 'macromolecular colloid', def: 'a colloid whose particles are single giant molecules — starch, cellulose, protein. Born colloid-sized, no clumping needed.' },
      { term: 'associated colloid', def: 'a substance that acts as a colloid only past the CMC, when its molecules gather into micelles — soap is the pinned example.' },
      { term: 'CMC', def: 'the critical micelle concentration — the switch point above which soap molecules associate into micelles and the solution becomes colloidal.' },
      { term: 'Tyndall effect', def: 'the scattering of a light beam by colloid-sized particles, making the beam\u2019s path glow. True solutions fail the test; colloids pass it glowing.' },
      { term: 'Brownian motion', def: 'the restless zig-zag dance of colloid particles under microscopic view, caused by lopsided bombardment from medium molecules. It keeps sols from settling.' },
      { term: 'electrophoresis', def: 'the directed drift of colloid particles in an electric field. Drift toward the anode means negative; toward the cathode, positive.' },
      { term: 'coagulation', def: 'the collapse of a sol into a settled precipitate, caused by removing the particles\u2019 charge — by electrolytes, boiling, oppositely charged sols or persistent dialysis.' },
      { term: 'flocculating ion', def: 'the electrolyte ion that carries charge opposite to the sol and neutralises it. Its valency decides coagulating power.' },
      { term: 'Hardy-Schulze rule', def: 'coagulating power grows with the flocculating ion\u2019s valency — for a negative sol, Na⁺ < Ca²⁺ < Al³⁺.' },
      { term: 'coagulation value', def: 'the minimum electrolyte concentration that coagulates a sol. Inversely proportional to coagulating power — the strongest ion needs the smallest value.' },
      { term: 'dialysis', def: 'purification through a membrane: ions and crystalloids diffuse out, colloid particles stay in. Over-done, it strips the stabiliser and coagulates the sol.' },
      { term: 'electrodialysis', def: 'dialysis hurried by an electric field — electrodes in the wash water pull the ions out faster than wandering alone.' },
      { term: 'ultrafiltration', def: 'purification through upgraded filter paper whose colloid-sized gate holds the sol back while electrolytes wash through.' },
    ] },
    { kind: 'para', text: 'Two census tables now freeze tonight\u2019s facts into place. Read each row with the size picture in your head, and check the charge column against the register you memorised. The first table shelves the classes. The second shelves your everyday neighbours. Both tables use only facts pinned in this lesson, so both are safe to carry into any exam room.' },
    { kind: 'table', caption: 'the class census: build, temperament, pinned charges and examples for every shelf', head: ['class', 'charge register (pinned)', 'examples'], rows: [
      ['multimolecular — thousands of tiny units clumped into each particle; lyophobic', 'As₂S₃ sol: NEGATIVE', 'gold sol, S₈ sol, As₂S₃ sol'],
      ['macromolecular — one giant molecule per particle; lyophilic', 'starch sol: NEGATIVE', 'starch, cellulose, protein, gum'],
      ['associated (micellar) — true solution below the CMC, micelles above it', 'charged heads ride the micelle skin — met fully in lesson 9.6', 'soap solutions past the CMC'],
      ['lyophilic sols — solvent-loving, reversible, self-stable', 'starch sol: NEGATIVE', 'starch, gelatin, gum arabic'],
      ['lyophobic sols — solvent-hating, stabiliser needed, irreversible', 'As₂S₃ sol: NEGATIVE · Fe(OH)₃ sol: POSITIVE', 'metals, As₂S₃, Fe(OH)₃'],
    ] },
    { kind: 'table', caption: 'the everyday census: tonight\u2019s residents at your own table and window', head: ['everyday face', 'its class', 'dispersed phase', 'dispersion medium'], rows: [
      ['milk', 'emulsion', 'fat droplets', 'water'],
      ['fog', 'aerosol', 'water droplets', 'air'],
      ['smoke', 'aerosol', 'carbon and ash specks', 'air'],
      ['blood', 'a sol of proteins and cells', 'proteins and cells', 'plasma'],
      ['jelly', 'gel', 'water held in a solid web', 'the fruit-pectin framework'],
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L2', questions: [
        { q: 'Three specks arrive at your bench: a salt ion measured at 0.3 nm, a gold sol particle measured at 40 nm, and a clay flake measured at 1,800 nm. Place each on tonight\u2019s size ladder. Say which pass filter paper, and name the one a membrane still stops.',
          solution: ['Split the census: the ladder has three kingdoms — true solution under 1 nm, the colloid window 1–1000 nm, suspension over 1000 nm.', 'Now, place each speck. The 0.3 nm ion hides under 1 nm — a true solution citizen. The 40 nm gold particle sits inside the colloid window. The 1,800 nm flake passes 1000 nm — a suspension speck.', 'So, read the gates. The ion and the gold particle both slip through filter paper. The clay flake is caught by the paper at once.', 'Hence, find the membrane result. The ion passes the parchment gate too, but the 40 nm gold particle is far too wide for it and stays in the bag.', 'Check the window: 0.3 is under 1, 40 sits inside 1–1000, and 1,800 passes 1000. Every placement is honest — and the colloid alone is the filter-passing, membrane-stopping middle child.'],
          answer: '0.3 nm — true solution · 40 nm — colloid · 1,800 nm — suspension · filter paper passes the first two; the membrane stops only the 40 nm colloid particle' },
        { q: 'Sort tonight\u2019s three guests — a gold sol, a starch sol, and a soap solution past its CMC — into the three builds. Give one reason for each shelf, then name each guest\u2019s temperament: lyophilic or lyophobic.',
          solution: ['Split the guests: gold sol, starch sol, soap past the CMC — three sols, three different ways of being a colloid.', 'Now, sort the gold. Thousands of gold atoms have clumped into one colloid-sized particle — an aggregate. That is the multimolecular build, and it is lyophobic: the metal loves no medium and must be guarded by a stabiliser.', 'So, sort the starch. Each particle is one giant molecule, a chain of hundreds of units — the macromolecular build. It mixes with water willingly, dries out, and rebuilds on demand, so it is lyophilic.', 'Hence, sort the soap. Below the CMC it is a plain true solution. Past the CMC the molecules bunch into micelles — the associated build, the census\u2019s switch-hitter.', 'Check the figure below: each guest lands on its own shelf with its reason — multimolecular gold, macromolecular starch, associated soap. Three builds, no overlaps, census complete.'],
          answer: 'gold sol — multimolecular, lyophobic · starch sol — macromolecular, lyophilic · soap past the CMC — associated (micellar)',
          figures: [{ caption: 'the family sort walk: gold, starch and soap each boxed with its build and reason, ending on the temperament shelf', svg: fphys9C(640, 330, 'The family sort walk: gold sol as a multimolecular lyophobic aggregate, starch sol as a macromolecular lyophilic giant molecule, and soap past the CMC as an associated micellar colloid', [
            t9c(320, 24, 'the family sort — gold, starch, soap walk into the census', 15, f9C.ink, 'middle', '700'),
            b9c(40, 48, 560, 56, f9C.white, f9C.sep),
            t9c(320, 70, 'gold sol — thousands of gold atoms clumped → multimolecular', 12.5, f9C.ink, 'middle', '700'),
            t9c(320, 90, 'lyophobic: the metal loves no medium and needs a stabiliser', 11, f9C.skyInk),
            a9c(320, 104, 320, 116, f9C.amber, 2.2),
            b9c(40, 116, 560, 56, f9C.white, f9C.sep),
            t9c(320, 138, 'starch sol — one giant molecule per particle → macromolecular', 12.5, f9C.ink, 'middle', '700'),
            t9c(320, 158, 'lyophilic: solvent-loving, reversible — it rebuilds on demand', 11, f9C.skyInk),
            a9c(320, 172, 320, 184, f9C.amber, 2.2),
            b9c(40, 184, 560, 56, f9C.white, f9C.sep),
            t9c(320, 206, 'soap past the CMC — molecules gathered into micelles → associated', 12.5, f9C.ink, 'middle', '700'),
            t9c(320, 226, 'below the CMC the same soap is still a plain true solution', 11, f9C.skyInk),
            b9c(40, 240, 560, 56, f9C.panel, f9C.sky, 6),
            t9c(320, 262, 'gold: multimolecular · starch: macromolecular · soap: associated', 14, f9C.ink, 'middle', '700'),
            t9c(320, 282, 'temperaments: lyophobic, lyophilic, switch-hitter — one census each', 12, f9C.skyInk),
            t9c(320, 316, 'same three builds as the body map — now each with its reason', 12, f9C.ink),
          ]) }] },
        { q: 'A U-tube of As₂S₃ sol carries two electrodes. When the field switches on, the particles crawl toward the positive electrode. Name the effect, state the sol\u2019s charge, and predict where an Fe(OH)₃ sol would crawl in the same tube.',
          solution: ['Split the observation. Particles drifting steadily along a field is not scattering and not the Brownian dance — it is directed travel, the signature called electrophoresis.', 'Now, read the direction. The As₂S₃ particles run to the positive electrode. Opposite charges attract, so the particles must carry negative charge — the pinned register agrees: As₂S₃ sol is negative.', 'So, run the same logic on the register\u2019s positive citizen. Fe(OH)₃ sol carries positive charge, so in the same tube it would crawl the other way — toward the negative electrode.', 'Hence, the census in one line: read the drift against the field, and the charge falls out — negative particles to the anode, positive particles to the cathode.', 'Check the register: As₂S₃ negative and starch negative crawl one way; Fe(OH)₃ positive crawls the other. Electrophoresis is the charge register\u2019s lie detector.'],
          answer: 'the effect is electrophoresis · As₂S₃ sol is negative · an Fe(OH)₃ sol would crawl toward the negative electrode' },
      ] },
      { level: 'L4', questions: [
        { q: 'A fresh As₂S₃ sol meets three salts at the same low concentration: NaCl, CaCl₂ and AlCl₃. Rank their coagulating power, rank their coagulation values, and name the salt that finishes the sol with the least material. Justify every step with the Hardy-Schulze rule.',
          solution: ['Split the setup. The sol is As₂S₃ — pinned negative. So the flocculating ion of each salt is its positive ion: Na⁺, Ca²⁺, Al³⁺.', 'Now, apply Hardy-Schulze: greater valency of the flocculating ion brings greater coagulating power. The valencies climb 1, 2, 3 — so the power order is Na⁺ < Ca²⁺ < Al³⁺, the pinned ladder.', 'So, flip the ladder into values. The coagulation value is the least electrolyte that finishes the job, and it is inversely proportional to power. The smallest value belongs to AlCl₃, then CaCl₂, then NaCl.', 'Hence, the answer salt: AlCl₃ coagulates the sol with the least material, because Al³⁺ tops the valency ladder for a negative sol.', 'Check the figure below: power climbs with valency, and the value runs the other way — two ladders, one law, and the pinned order Na⁺ < Ca²⁺ < Al³⁺ held at every step.'],
          answer: 'power: Na⁺ < Ca²⁺ < Al³⁺ · coagulation values: AlCl₃ smallest, then CaCl₂, then NaCl · the least-material salt is AlCl₃',
          figures: [{ caption: 'the As₂S₃ Hardy-Schulze walk: negative sol, valency ladder Na⁺ < Ca²⁺ < Al³⁺, and the inverse value verdict on AlCl₃', svg: fphys9C(640, 330, 'The arsenious sulphide Hardy-Schulze walk: the negative sol needs positive flocculating ions, power climbs with valency from sodium to calcium to aluminium, and the smallest coagulation value belongs to aluminium chloride', [
            t9c(320, 24, 'the As₂S₃ walk — three salts, one negative sol', 15, f9C.ink, 'middle', '700'),
            b9c(40, 48, 560, 56, f9C.white, f9C.sep),
            t9c(320, 70, 'the sol is negative, so the flocculating ion must be positive', 12.5, f9C.ink, 'middle', '700'),
            t9c(320, 90, 'NaCl, CaCl₂ and AlCl₃ all offer positive ions — only valency differs', 11, f9C.skyInk),
            a9c(320, 104, 320, 116, f9C.amber, 2.2),
            b9c(40, 116, 560, 56, f9C.white, f9C.sep),
            t9c(320, 138, 'valency ladder: Na⁺ (+1) < Ca²⁺ (+2) < Al³⁺ (+3) — power climbs', 12.5, f9C.ink, 'middle', '700'),
            t9c(320, 158, 'Hardy-Schulze: greater flocculating valency, greater coagulating power', 11, f9C.skyInk),
            a9c(320, 172, 320, 184, f9C.amber, 2.2),
            b9c(40, 184, 560, 56, f9C.white, f9C.sep),
            t9c(320, 206, 'coagulation value is inversely proportional to power', 12.5, f9C.ink, 'middle', '700'),
            t9c(320, 226, 'so the value order flips: AlCl₃ needs the least, NaCl the most', 11, f9C.skyInk),
            b9c(40, 240, 560, 56, f9C.panel, f9C.sky, 6),
            t9c(320, 262, 'AlCl₃ coagulates the As₂S₃ sol at the smallest value — Al³⁺ leads', 14, f9C.ink, 'middle', '700'),
            t9c(320, 282, 'then CaCl₂, then NaCl — the pinned order Na⁺ < Ca²⁺ < Al³⁺ held throughout', 12, f9C.skyInk),
            t9c(320, 316, 'same law, positive sol: the anion rules — SO₄²⁻ out-pulls Cl⁻', 12, f9C.ink),
          ]) }] },
        { q: 'A positive Fe(OH)₃ sol faces two electrolytes: NaCl and Na₂SO₄. Which coagulates it better, and why? Then a cook boils the sol, and later someone pours a little As₂S₃ sol into what remains. State the expected outcome of each treatment.',
          solution: ['Split the census. The sol is Fe(OH)₃ — pinned positive. So the flocculating ion of each electrolyte is its negative ion: Cl⁻ from NaCl, SO₄²⁻ from Na₂SO₄.', 'Now, run Hardy-Schulze in its mirror form. Power grows with the flocculating ion\u2019s valency, and here that ion is negative. SO₄²⁻ carries valency 2 against Cl⁻ at 1 — so Na₂SO₄ coagulates the sol better.', 'So, judge the boiling. Heat stirs the particles violently and shakes the adsorbed charge-guard off their surfaces. The boiled Fe(OH)₃ sol coagulates — a brown precipitate settles out.', 'Hence, judge the pour. As₂S₃ sol is negative and Fe(OH)₃ is positive — oppositely charged sols destroy each other\u2019s guards on contact. The mixture coagulates both ways at once.', 'Check the trigger list: an electrolyte with a double-charge ion, boiling, and an oppositely charged sol — three of the four pinned coagulation triggers, each confirmed in one walk.'],
          answer: 'Na₂SO₄ wins — SO₄²⁻ out-pulls Cl⁻ · boiling coagulates the sol into a brown precipitate · adding As₂S₃ coagulates both sols mutually' },
        { q: 'A freshly prepared As₂S₃ sol still carries excess NaCl from its making. Explain how plain dialysis removes it, why electrodialysis works faster, and what ultrafiltration uses instead of a bag. Then say what happens if the dialysis is left to run far too long.',
          solution: ['Split the problem. The bag holds two citizens — colloid particles inside the 1–1000 nm window, and stray Na⁺ and Cl⁻ ions, tiny true-solution wanderers.', 'Now, run the dialysis. The parchment bag is a membrane gate with pores sized between the two citizens. Ions and solvent molecules slip out into the wash water; the colloid particles are far too wide to follow and stay home.', 'So, speed it up with electrodialysis. Put electrodes in the wash water. The field pulls Na⁺ one way and Cl⁻ the other, so the ions leave far faster than aimless wandering allows.', 'Hence, name the third tool. Ultrafiltration swaps the bag for filter paper upgraded with a colloid-sized gate: the electrolyte washes through, and the sol is held back on the paper.', 'Check the ending. Leave the dialysis running too long and it strips even the stabilising electrolyte the sol needs — persistent over-purification coagulates the very sol it was cleaning.'],
          answer: 'dialysis: ions leave through the membrane gate while the colloid stays · electrodialysis speeds the ions out with a field · ultrafiltration uses an upgraded paper gate · over-long dialysis coagulates the sol' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check Yourself', items: [
      { q: 'A torch beam crosses clean air invisibly, then crosses fog and glows along its whole path. What happened in the fog?',
        options: [
          'colloid-sized droplets caught the beam and tossed light sideways — the Tyndall effect',
          'the fog absorbed the light completely and destroyed it before the wall',
          'the beam slowed down so much in fog that its slowness became visible',
          'the droplets warmed up and began to glow with light of their own',
          'clean air scatters light even more strongly, if you could look closely enough',
        ],
        answer: 0,
        explain: 'Option A is the pinned signature: the Tyndall effect is scattering by colloid-sized catchers, and fog is an aerosol full of them. Option B is wrong because the light is not destroyed — it is redirected, which is why the path glows and the far wall still lights up. Option C invents a slowdown that has nothing to do with visibility; scattering, not speed, shows the path. Option D is wrong because the droplets do not emit their own light; they only re-toss the torch\u2019s light. Option E inverts the truth — clean air lacks scatterers of the right size, which is exactly why the beam stays dark there.' },
      { q: 'A fresh As₂S₃ sol meets three salts at equal low concentration: NaCl, CaCl₂ and AlCl₃. Which coagulates it with the smallest coagulation value?',
        options: [
          'NaCl — sodium arrives fastest because it is the lightest ion',
          'CaCl₂ — each salt drops two chlorides, so it simply works twice as hard',
          'AlCl₃ — Al³⁺ tops the valency ladder, so the least electrolyte finishes the job',
          'all three tie — valency has no effect on coagulation at equal concentration',
          'none of them can coagulate the sol — only boiling can end a sol',
        ],
        answer: 2,
        explain: 'Option C is the pinned Hardy-Schulze verdict: the sol is negative, the flocculating ion is the cation, and power climbs with valency — Al³⁺ at 3 beats Ca²⁺ at 2 and Na⁺ at 1. Since coagulation value is inversely proportional to power, the strongest ion needs the smallest value. Option A is wrong because ionic mass decides nothing here — valency does. Option B is wrong because the chloride count is irrelevant; the cation is the flocculating ion. Option D is wrong because equal concentration is exactly the setting where valency sorts the three salts apart. Option E is wrong because electrolytes are the classic coagulation trigger, and boiling is only one of the other ways.' },
      { q: 'In an electrophoresis tube, a sol\u2019s particles crawl steadily toward the positive electrode — the anode. What is the charge on the particles?',
        options: [
          'positive — particles run toward charges like their own',
          'negative — negative particles are pulled toward the positive electrode',
          'neutral — the field drags every particle along regardless of charge',
          'it depends on the colour of the sol in the tube',
          'electrophoresis cannot reveal a sol\u2019s charge at all',
        ],
        answer: 1,
        explain: 'Option B is the pinned rule: opposite charges attract, so a drift toward the anode marks negative particles — exactly the confirmed register entry for As₂S₃ sol. Option A is wrong because like charges repel; a positive particle would crawl toward the cathode. Option C is wrong because a neutral particle feels no pull in the field and would not drift at all. Option D is wrong because colour tells you nothing — the drift direction is the evidence. Option E is wrong because reading charge from drift is precisely what electrophoresis is for.' },
      { q: 'Starch stirred into hot water forms a milky sol that dries out, redissolves on reheating, and repeats the trick indefinitely. Which census entry fits it?',
        options: [
          'a lyophilic macromolecular sol — giant solvent-loving molecules, reversible',
          'a lyophobic multimolecular sol — metal atoms clumped into aggregates',
          'an associated micellar sol — soap molecules gathered past the CMC',
          'a suspension — the grains are over 1000 nm and will soon settle',
          'an emulsion — liquid fat droplets scattered through liquid water',
        ],
        answer: 0,
        explain: 'Option A is the pinned shelf: starch is one giant molecule per particle — macromolecular — it loves water, needs no stabiliser, and rebuilds after drying — lyophilic and reversible. Option B is wrong because starch is not a clump of atoms; it is a single molecule of enormous size. Option C is wrong because no CMC switch is involved; starch is colloid-sized at any concentration. Option D is wrong because a suspension would settle and be caught by filter paper, while a starch sol passes paper and stays stirred by Brownian motion. Option E is wrong because milk\u2019s fat-in-water emulsion is a different census shelf entirely.' },
      { q: 'Dialysis purifies a sol by floating it in a parchment bag in running water. Why do stray Na⁺ and Cl⁻ ions leave while the colloid particles stay home?',
        options: [
          'the ions slowly evaporate through the parchment wall',
          'the membrane\u2019s own charge repels the ions outward',
          'the crowded colloid particles shove the ions out of the bag',
          'the ions are heavier than the colloid, so they sink out of it',
          'ions are tiny enough to slip through the membrane pores, while colloid particles are far too wide to follow',
        ],
        answer: 4,
        explain: 'Option E is the pinned size-gate fact: membrane pores sit between the two citizens, so ions and crystalloids pass and 1–1000 nm colloid particles cannot. Option A is wrong because nothing evaporates through a wet membrane — the ions diffuse as dissolved particles. Option B is wrong because the membrane is a neutral sieve; it separates by pore size, not by charge. Option C is wrong because crowding is not the driver — the same separation works in a dilute sol. Option D is wrong because weight decides nothing here; a small heavy ion passes easily while a huge light colloid particle is stopped.' },
    ] },
  ],
}

export const lessonFphys904: Lesson = {
  id: 'pchem-kinetic-molecular-speeds',
  number: '9.4',
  title: 'The Kinetic Theory and the Molecular Speeds',
  concepts: [
    'the kinetic molecular theory: gases as swarms of tiny hard balls flying straight, elastic, force-free paths',
    'the speed spread: one gas owns many speeds, so no single number can speak for the crowd',
    'the three register speeds: most probable, average and root mean square — √(2RT/M), √(8RT/πM), √(3RT/M)',
    'the pinned ratio ladder u(mp) : u(av) : u(rms) = 1 : 1.128 : 1.224',
    'the 300 K register: O₂ 483.5 m s⁻¹, N₂ 516.9 m s⁻¹, H₂ 1934 m s⁻¹',
    'the mass law: at fixed T, u ∝ 1/√M — H₂ out-runs O₂ by exactly 4.00 = √(32/2)',
    'the temperature law: at fixed M, u ∝ √T — doubling kelvin multiplies speed by √2 = 1.4142',
    'kinetic energy per mole = 3/2 RT: temperature is the energy cash register',
  ],
  objectives: [
    'Recite the kinetic theory postulates — tiny hard balls, straight elastic flight, no forces between crashes, a spread of speeds — and spot which one a claim breaks.',
    'Define the three register speeds in words and formulas, and rank them on the ladder 1 : 1.128 : 1.224 without hesitation.',
    'Compute u(rms) honestly for O₂, N₂ and H₂ at 300 K, converting molar masses to kg mol⁻¹ and landing on 483.5, 516.9 and 1934 m s⁻¹.',
    'Run the mass law and the temperature law as ratio moves: √(32/2) = 4.00 for H₂ over O₂, and ×√2 = 1.4142 when the kelvin temperature doubles.',
    'Tie temperature to energy through 3/2 RT per mole, and explain why a smell crosses a room in seconds even though its molecules fly at hundreds of metres per second.',
  ],
  prerequisites: ['pchem-real-gases-again'],
  sources: ['ncert-class-11-states-of-matter', 'openstax-chemistry-2e', 'libretexts-vdw-a8'],
  blocks: [
    { kind: 'para', text: 'Picture the ball pit at a busy play park. Hundreds of rubber balls, every colour there is. Every ball is flying. One rockets flat across the pit. One bobs almost still in a corner. One smacks the wall and springs away, losing nothing. Two meet mid-air, trade speeds, and part company without a scratch. Nobody rests for long. Nobody gathers in a heap. Now shrink that pit a trillion times over, and you are staring at the air of this room. A gas is a mob of tiny hard balls — flying straight, crashing, springing away, flying on. That picture is not a poem. It is a scientific model, one of the most useful ever drawn. Chemists call it the kinetic molecular theory — kinetic, from the Greek word for movement, because the whole story is movement. Tonight we build that model one postulate at a time. Then we ask it the sharpest question on its books: how fast is a gas molecule, really? The answer surprises almost everyone. There is no single speed. There are three honest speeds — most probable, average, root mean square — sitting on one pinned ladder: 1 : 1.128 : 1.224. By the end of the walk you will put oxygen at 483.5 m s⁻¹, nitrogen at 516.9 m s⁻¹, hydrogen at 1,934 m s⁻¹, and explain why dinner\u2019s smell takes whole seconds, not heartbeats, to find you across the house.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-9-4-splash.webp', alt: 'a play-park ball pit photographed from above, dozens of colourful rubber balls caught mid-bounce with faint motion streaks and one child\u2019s hand reaching in — the everyday portrait of a gas in restless flight', caption: 'the ball pit is the gas: every ball flying its own speed, every crash elastic, the whole pit one restless census' },
    { kind: 'para', text: 'The pit above is the lesson in one toy. Look at it again with theory eyes. The balls are molecules. The flying is thermal motion. The crashes are collisions, and they cost nothing — every ball leaves each bump with exactly the energy it brought. The pit never empties of motion. Last lesson you watched real gases drift away from the tidy ideal law, and you patched them with van der Waals\u2019 two constants, a and b — the constants that confess attractions and bulk. Tonight you descend beneath that law to its engine room. The kinetic model assumes no forces at all between molecules between crashes — and in that limit it hands you the ideal gas law, $PV = nRT$, as a natural result rather than a memorised string. It also hands you tonight\u2019s prizes: the three speed formulas, the mass law, the temperature law and the energy law $\\tfrac{3}{2}RT$ per mole. The model is simple on purpose. Simple models that survive every test are how physics thinks.' },
    { kind: 'para', text: 'Here is tonight\u2019s road, so you always know where you stand. First, the postulates census: the four short claims that define the model — tiny hard balls, straight elastic flight, no forces between crashes, and a spread of speeds. Second, the three speeds: most probable, average, and root mean square — one formula family, one ratio ladder, 1 : 1.128 : 1.224. Third, the 300 K walk: real numbers for oxygen (483.5 m s⁻¹), nitrogen (516.9 m s⁻¹) and hydrogen (1934 m s⁻¹), computed honestly from $u_{rms} = \\sqrt{3RT/M}$. Fourth, the mass law: at one temperature the light fly and the heavy plod — hydrogen beats oxygen by exactly 4.00, the square root of 32 over 2. Fifth, the temperature law: double the kelvin reading and every speed grows by √2 = 1.4142, while the kinetic energy $\\tfrac{3}{2}RT$ doubles. Sixth, the slow smell: why a 500 m s⁻¹ molecule still needs seconds to cross a room. Keep the pit in mind throughout — every formula tonight is just the pit, counted carefully.' },
    { kind: 'callout', tone: 'insight', title: 'You already live in the pit', text: 'Stand in a quiet room and count the fast things around you. A passenger jet crosses the sky at about 250 m s⁻¹. Sound itself — a shiver handed from molecule to molecule — travels at about 340 m s⁻¹. Now the surprise: the nitrogen molecules in that quiet room cruise at 516.9 m s⁻¹ and the oxygen at 483.5 m s⁻¹, the pinned walks for 300 K. The invisible crowd around you outruns jets and outruns sound. You have breathed a hurricane of supersonic specks all your life and felt none of it, because the specks are unimaginably small and they crash and reroute every fraction of a moment. Tonight hands that hurricane its laws.' },
    { kind: 'heading', text: 'The Postulates Census' },
    { kind: 'para', text: 'A POSTULATE is a starting claim — something a model agrees to assume so that it can explain everything else. The kinetic theory needs only four, and each is easy to say in pit language. Postulate one: the particles. A gas is made of molecules so tiny that their own size is nothing next to the room they roam. In the model they are hard little balls — no squish, no springs — and the empty space between them is enormous compared with their width. Postulate two: the paths. Between collisions, each molecule travels dead straight at constant speed. Nothing curves it. Nothing slows it. Nothing speeds it. The straight flight is what no-forces means in action: with no tugging between neighbours, Newton\u2019s first law does all the steering. Only when two balls actually meet does anything happen — and that meeting is the third postulate\u2019s business.' },
    { kind: 'para', text: 'Postulate three: the crashes are ELASTIC. An ELASTIC COLLISION is a collision that keeps every joule of kinetic energy — the energy of motion, $\\tfrac{1}{2}mu^2$ — inside the pair. Two molecules meet, swap speeds like sportsmen trading balls, and depart with exactly the kinetic energy they arrived with. Nothing leaks. Nothing drains away as heat. Now watch what this buys. The molecules hammer the walls of their container — a drum-fire of tiny hits, billions each second on every patch of glass. Each hit nudges the wall a little. The summed nudge per unit area is PRESSURE, and this is where $PV = nRT$ is born: squeeze the same mob into half the room and the wall-hits double, which is Boyle\u2019s law in pit costume. The pressure law and Avogadro\u2019s thread follow the same way. The ideal gas law is not assumed here — it falls out of the pit.' },
    { kind: 'para', text: 'Postulate four: the SPEED SPREAD. At any instant the molecules do not share one speed. A few crawl. A few streak. The great middle owns moderate speeds, and crashes keep reshuffling who is fast and who is slow from moment to moment. Because the spread never rests, no single number can describe it honestly — the model must offer several, and tonight\u2019s three speeds are exactly that census. One bond ties the spread to the thermometer: the AVERAGE KINETIC ENERGY of the molecules is fixed by the absolute temperature alone — $\\tfrac{3}{2}RT$ for every mole of any gas at temperature T. Hotter means faster on average, always, in every gas. And at the same temperature, every gas carries the same average kinetic energy per mole, heavy or light. Hold that sentence. It is the master key to both of tonight\u2019s laws — the mass law and the temperature law.' },
    { kind: 'callout', tone: 'definition', title: 'The kinetic molecular theory', text: 'The KINETIC MOLECULAR THEORY states that a gas is a vast collection of particles in continuous random motion, whose own size is negligible compared with the container, whose intermolecular forces are negligible between collisions, whose collisions are perfectly elastic, and whose average kinetic energy is proportional to the absolute temperature. Pressure is the summed effect of particle collisions with the walls. In five-year-old words: a gas is a bouncy-ball pit shrunk a trillion times. The balls are tiny and hard. They fly straight until they bump. Every bump keeps all the bounce. Nothing rests and nothing settles, and heating simply makes every ball fly faster on average.' },
    { kind: 'callout', tone: 'warn', title: 'Three traps the pit will spring', text: 'Trap one: collisions do not cool the gas. Elastic means nothing leaks — if crashes truly wasted energy, every balloon on Earth would cool itself and sag by lunchtime, and none does. Trap two: grams are not kilograms. The speed formulas want M in kg mol⁻¹ — oxygen enters as 0.032, never 32 — and forgetting the swap throws every answer off by √1000, a factor near 31.6. Trap three: Celsius is not kelvin. The laws ride absolute temperature; 300 K is a warm 27 °C, and doubling the Celsius reading is nowhere near doubling T. Tonight\u2019s exercises will make you dodge all three traps in sequence.' },
    { kind: 'heading', text: 'The Three Speeds' },
    { kind: 'para', text: 'Ask the pit a plain question — how fast is a molecule in this room? — and the honest answer is: which one? The spread means there is a whole crowd of speeds, so a scientist must choose a representative, and different jobs pick different representatives. The first choice is the MOST PROBABLE SPEED, $u_{mp}$: the speed owned by more molecules than any other — the peak of the crowd, the mode of the mob. If you grabbed one molecule at random and wanted the likeliest guess for its speed, you would guess $u_{mp}$. Its formula is $u_{mp} = \\sqrt{2RT/M}$. For oxygen at 300 K it comes to 394.8 m s⁻¹ — the foot of tonight\u2019s ladder, and the speed the whole crowd jostles nearest to.' },
    { kind: 'para', text: 'The second choice is the AVERAGE SPEED, $u_{av}$ — add every speed and divide by the count, the plain everyday mean. Its formula is $u_{av} = \\sqrt{8RT/\\pi M}$, and for oxygen at 300 K it reads 445.5 m s⁻¹. The third choice is the subtle one, and physics favours it: the ROOT MEAN SQUARE SPEED, $u_{rms}$. Square every speed, average the squares, then take the square root: $u_{rms} = \\sqrt{3RT/M}$. Why bother with all that squaring? Because kinetic energy rides the square of speed — $\\tfrac{1}{2}mu^2$ — so the mean of the squares is the speed that carries the energy story. And temperature, remember, is fixed by average kinetic energy. The rms speed is therefore the thermometer\u2019s natural partner. For oxygen at 300 K it reads 483.5 m s⁻¹ — the top of the ladder.' },
    { kind: 'callout', tone: 'definition', title: 'Most probable speed', text: 'The MOST PROBABLE SPEED $u_{mp}$ of a gas is the speed possessed by the largest fraction of its molecules at a given temperature — the peak of the speed distribution. It is defined by $u_{mp} = \\sqrt{2RT/M}$, where R is the gas constant 8.314 J mol⁻¹ K⁻¹, T the absolute temperature and M the molar mass in kg mol⁻¹. It is the smallest of the three register speeds. In five-year-old words: if every ball in the pit lined up by speed, the most probable speed is where the longest queue stands — the likeliest speed to meet when you grab one ball blindfolded.' },
    { kind: 'callout', tone: 'definition', title: 'Average speed', text: 'The AVERAGE SPEED $u_{av}$ of a gas is the arithmetic mean of the speeds of all its molecules at a given temperature, defined by $u_{av} = \\sqrt{8RT/\\pi M}$. It always sits between the most probable speed and the root mean square speed — on the pinned ladder it runs 1.128 times the most probable speed. In five-year-old words: add up every ball\u2019s speed, count the balls, and divide — that is the average. The pit\u2019s plain everyday answer to how fast, nudged above the peak speed by the speedy few.' },
    { kind: 'callout', tone: 'definition', title: 'Root mean square speed', text: 'The ROOT MEAN SQUARE SPEED $u_{rms}$ of a gas is the square root of the mean of the squares of the molecular speeds, defined by $u_{rms} = \\sqrt{3RT/M}$. Because the kinetic energy of one molecule is $\\tfrac{1}{2}mu^2$, the mean square speed fixes the average kinetic energy — and through $\\tfrac{3}{2}RT$ per mole it ties directly to absolute temperature. It is the largest of the three register speeds. In five-year-old words: square every speed (which makes the fast ones shout), average the shouting, then un-square. The result is the speed that does the energy business — the speed the thermometer actually knows.' },
    { kind: 'para', text: 'The ladder below assembles the three choices for one gas — oxygen at 300 K — so you can meet them as a census rather than as rivals. The most probable speed sits at the foot: 394.8 m s⁻¹, the crowd\u2019s peak. The average climbs to 445.5 m s⁻¹, pulled up by the fast minority. The root mean square tops the stairs at 483.5 m s⁻¹, pulled higher still, because squaring leans hardest on the speediest few. The gaps between the rungs — 1 : 1.128 : 1.224 — hold for every gas at every temperature, because the family $\\sqrt{2RT/M}$, $\\sqrt{8RT/\\pi M}$, $\\sqrt{3RT/M}$ differs only in its constant. Memorise the ladder\u2019s shape, not three separate numbers.' },
    { kind: 'figure', caption: 'the three-speeds ladder for O₂ at 300 K: 394.8 : 445.5 : 483.5 m s⁻¹ — the pinned rungs 1 : 1.128 : 1.224', svg: fphys9D(680, 420, 'Three-speeds ladder for oxygen at 300 kelvin: the most probable speed 394.8 metres per second, the average speed 445.5, and the root mean square speed 483.5, standing on the pinned ratio ladder 1 to 1.128 to 1.224', [
      t9d(340, 26, 'the three-speeds ladder — one gas (O₂ at 300 K), three honest averages', 15, f9D.ink, 'middle', '700'),
      b9d(40, 240, 180, 100, f9D.ice, f9D.sky),
      t9d(130, 266, 'most probable speed', 12.5, f9D.ink, 'middle', '700'),
      t9d(130, 284, 'u(mp) = √(2RT/M)', 11, f9D.skyInk),
      t9d(130, 304, '394.8 m s⁻¹', 13, f9D.orange, 'middle', '700'),
      t9d(130, 324, 'ratio rung 1', 11, f9D.skyInk),
      b9d(250, 180, 180, 160, f9D.faint, f9D.mid),
      t9d(340, 206, 'average speed', 12.5, f9D.ink, 'middle', '700'),
      t9d(340, 224, 'u(av) = √(8RT/πM)', 11, f9D.skyInk),
      t9d(340, 246, '445.5 m s⁻¹', 13, f9D.orange, 'middle', '700'),
      t9d(340, 266, 'add every speed,', 10.5, f9D.skyInk),
      t9d(340, 282, 'divide by the count', 10.5, f9D.skyInk),
      t9d(340, 306, 'ratio rung 1.128', 11, f9D.skyInk),
      t9d(340, 324, 'the plain mean', 10.5, f9D.skyInk),
      b9d(460, 120, 180, 220, f9D.panel2, f9D.violet),
      t9d(550, 146, 'root mean square', 12.5, f9D.ink, 'middle', '700'),
      t9d(550, 164, 'u(rms) = √(3RT/M)', 11, f9D.skyInk),
      t9d(550, 186, '483.5 m s⁻¹', 13, f9D.orange, 'middle', '700'),
      t9d(550, 210, 'square every speed,', 10.5, f9D.skyInk),
      t9d(550, 226, 'average, then root', 10.5, f9D.skyInk),
      t9d(550, 250, 'ratio rung 1.224', 11, f9D.skyInk),
      t9d(550, 270, 'the energy speed —', 10.5, f9D.skyInk),
      t9d(550, 286, 'KE rides u²', 10.5, f9D.skyInk),
      t9d(550, 310, 'biggest of the three', 10.5, f9D.skyInk),
      a9d(226, 290, 244, 290, f9D.amber, 2.2),
      a9d(436, 240, 454, 240, f9D.amber, 2.2),
      b9d(40, 348, 600, 46, f9D.panel, f9D.sky, 6),
      t9d(340, 366, 'one instant, one crowd: 394.8 : 445.5 : 483.5 = 1 : 1.128 : 1.224', 12.5, f9D.ink, 'middle', '700'),
      t9d(340, 384, 'all three belong to one family — every speed carries √(RT/M); only the constant differs', 11, f9D.skyInk),
      t9d(340, 410, 'temperature fixed at 300 K, mass fixed at 32 g mol⁻¹ — only the averaging rule changes', 11, f9D.ink),
    ]) },
    { kind: 'para', text: 'Read the stairs above once more with the pit in mind. Only the averaging rule changes from box to box — same gas, same 300 K, same molar mass 32 g mol⁻¹. That is why the ladder\u2019s shape never moves: feed it a lighter gas or a hotter room and every rung slides up or down together, while the gaps stay 1 : 1.128 : 1.224 forever. Examiners love this ladder. They ask which speed is biggest (always the rms), which is smallest (always the most probable), and whether the order can ever flip (it cannot). The next section puts real numbers under the biggest rung for three real gases — and the arithmetic is friendlier than it looks.' },
    { kind: 'heading', text: 'The 300 K Walk' },
    { kind: 'para', text: 'Now the walk — three gases, one temperature, one formula. Set up the tools first. R, the universal gas constant, is 8.314 J mol⁻¹ K⁻¹ — one joule for each mole-kelvin. T is absolute temperature: 300 K, a pleasant warm room. M is the molar mass, and here stands the trap: it must enter in kilograms per mole, because the joule is built on the kilogram. Oxygen\u2019s 32 g mol⁻¹ becomes 0.032 kg mol⁻¹. Now walk the formula $u_{rms} = \\sqrt{3RT/M}$. Build the top of the fraction: 3 × 8.314 × 300 = 7482.6 J mol⁻¹. Divide: 7482.6 ÷ 0.032 = 233,831 J kg⁻¹ — the mean of the squared speeds, ready to be rooted. Take the root: about 483.5. Oxygen\u2019s molecules cruise at 483.5 m s⁻¹ — the pinned walk, more than a kilometre every two seconds, right there in your quiet room.' },
    { kind: 'para', text: 'Nitrogen next — the room\u2019s most plentiful gas. Its molar mass is 28 g mol⁻¹ = 0.028 kg mol⁻¹. The top stays 7482.6 J mol⁻¹; the division changes: 7482.6 ÷ 0.028 = 267,236 J kg⁻¹. The root: 516.9 m s⁻¹ — the pinned nitrogen walk. Hydrogen last, the featherweight: M = 2 g mol⁻¹ = 0.002 kg mol⁻¹. Divide: 7482.6 ÷ 0.002 = 3,741,300 J kg⁻¹. Root: 1934 m s⁻¹ — over a mile every second, the pinned hydrogen walk. Notice the pattern before anyone states it for you. As the molar mass shrinks, the quotient swells and the speed climbs. Same temperature, same R, same 3 — only the mass moved, and the speeds sorted themselves: 483.5, 516.9, 1934 m s⁻¹. The chart below draws the three walks to scale, and the tower on the right is the whole mass law in one picture.' },
    { kind: 'figure', caption: 'the 300 K walk ladder, drawn to scale: O₂ 483.5 · N₂ 516.9 · H₂ 1934 m s⁻¹ — the lightest gas towers four over the heaviest', svg: fphys9D(680, 420, 'Bar chart to scale of root mean square speeds at 300 kelvin: oxygen 483.5 metres per second, nitrogen 516.9, and hydrogen 1934, whose bar towers four times over the oxygen bar', [
      t9d(340, 26, 'the 300 K walk ladder — three gases, one temperature, three speeds', 15, f9D.ink, 'middle', '700'),
      t9d(60, 58, 'bar heights drawn to scale', 11, f9D.skyInk, 'start'),
      t9d(60, 76, 'H₂ towers 4.00 × O₂', 11, f9D.skyInk, 'start'),
      b9d(100, 259, 90, 61, f9D.mid, f9D.ink, 6),
      b9d(280, 255, 90, 65, f9D.sky, f9D.ink, 6),
      b9d(460, 78, 90, 242, f9D.violet, f9D.ink, 6),
      t9d(145, 248, '483.5 m s⁻¹', 12, f9D.ink, 'middle', '700'),
      t9d(325, 244, '516.9 m s⁻¹', 12, f9D.ink, 'middle', '700'),
      t9d(505, 66, '1934 m s⁻¹', 12.5, f9D.ink, 'middle', '700'),
      l9d(60, 320, 620, 320, f9D.ink, 2),
      t9d(145, 340, 'O₂ · 32 g mol⁻¹', 11.5, f9D.ink),
      t9d(325, 340, 'N₂ · 28 g mol⁻¹', 11.5, f9D.ink),
      t9d(505, 340, 'H₂ · 2 g mol⁻¹', 11.5, f9D.ink),
      b9d(40, 356, 600, 46, f9D.panel, f9D.sky, 6),
      t9d(340, 374, 'same 300 K, same R: the lightest gas runs fastest — H₂ 1934 · N₂ 516.9 · O₂ 483.5 m s⁻¹', 12.5, f9D.ink, 'middle', '700'),
      t9d(340, 392, 'H₂ over O₂ = √(32/2) = √16 = 4.00 — the mass law in one pinned ratio', 11, f9D.skyInk),
      t9d(340, 412, 'one line, three walks: 3 × 8.314 × 300 = 7482.6, then ÷ M in kg mol⁻¹, then take the root', 11, f9D.ink),
    ]) },
    { kind: 'para', text: 'The chart above is drawn honestly — bar heights in true proportion, no flattering tricks. The hydrogen bar towers at 1934 m s⁻¹ while oxygen\u2019s modest stick stands at 483.5: a ratio of exactly 4.00, which the next section will prove with pure algebra, no calculator needed. Nitrogen lands between the two at 516.9 — but notice how close it hugs oxygen, because 28 g mol⁻¹ sits near 32 and nowhere near 2. The table below freezes the three walks into the register you should carry into any exam room, rows you can rebuild from scratch in under a minute each.' },
    { kind: 'table', caption: 'the 300 K register: molar masses and root mean square speeds of the three pinned gases', head: ['gas', 'molar mass M', 'u(rms) at 300 K'], rows: [
      ['O₂ — oxygen', '32 g mol⁻¹ = 0.032 kg mol⁻¹', '483.5 m s⁻¹'],
      ['N₂ — nitrogen', '28 g mol⁻¹ = 0.028 kg mol⁻¹', '516.9 m s⁻¹'],
      ['H₂ — hydrogen', '2 g mol⁻¹ = 0.002 kg mol⁻¹', '1934 m s⁻¹'],
    ] },
    { kind: 'para', text: 'Carry this register the way a courier carries addresses. Every row came from one formula, one constant and one temperature — only the masses moved. Hand an exam question any two columns and the third follows: the formula rebuilds speeds from masses, and the mass law — next — rebuilds ratios from masses alone. And notice what the register quietly teaches: all three rows sit at 300 K, so all their differences come from mass alone. Hold the temperature fixed and mass does all the sorting. Hold the mass fixed and temperature does. That clean separation is what makes the next two laws so easy to state and so hard to forget.' },
    { kind: 'heading', text: 'The Mass Law' },
    { kind: 'para', text: 'Here is the first great law, and it deserves a slow walk. Take the rms formula, $u_{rms} = \\sqrt{3RT/M}$, and compare two gases at the same temperature. R is the same for everything. T is the same by setup. The 3 never moves. So every shared factor cancels, and the ratio of the speeds is built from the masses alone: $u_1/u_2 = \\sqrt{M_2/M_1}$. Speed runs opposite to the square root of molar mass — the heavier mob plods, the lighter mob flies. Now apply it to tonight\u2019s extremes, hydrogen and oxygen at 300 K: $\\sqrt{32/2} = \\sqrt{16} = 4.00$. Hydrogen out-runs oxygen by exactly four. The register confirms it without flinching: 1934 ÷ 483.5 = 4.00. Two roads — pure algebra and the pinned walks — land on the same number, and that is what a good law does.' },
    { kind: 'figure', caption: 'the mass-vs-speed mirror at 300 K: light H₂ flies at 1934 m s⁻¹, heavy O₂ plods at 483.5 m s⁻¹ — ratio √(32/2) = 4.00', svg: fphys9D(680, 400, 'Mass versus speed mirror at 300 kelvin: a light hydrogen panel with upward arrows and 1934 metres per second, a heavy oxygen panel with downward arrows and 483.5, a 300 kelvin pill between, and the ratio root of 32 over 2 equals 4', [
      t9d(340, 26, 'the mass-vs-speed mirror — same temperature, heavy walks, light flies', 15, f9D.ink, 'middle', '700'),
      b9d(40, 56, 260, 180, f9D.ice, f9D.sky),
      t9d(170, 80, 'light side: H₂', 13, f9D.ink, 'middle', '700'),
      t9d(170, 100, 'molar mass 2 g mol⁻¹', 11, f9D.skyInk),
      a9d(120, 175, 120, 120, f9D.green, 2.4),
      a9d(170, 175, 170, 120, f9D.green, 2.4),
      a9d(220, 175, 220, 120, f9D.green, 2.4),
      t9d(170, 200, '1934 m s⁻¹', 14, f9D.green, 'middle', '700'),
      t9d(170, 222, 'rms speed at 300 K', 10.5, f9D.skyInk),
      b9d(380, 56, 260, 180, f9D.panel2, f9D.violet),
      t9d(510, 80, 'heavy side: O₂', 13, f9D.ink, 'middle', '700'),
      t9d(510, 100, 'molar mass 32 g mol⁻¹', 11, f9D.violet),
      a9d(460, 120, 460, 175, f9D.orange, 2.4),
      a9d(510, 120, 510, 175, f9D.orange, 2.4),
      a9d(560, 120, 560, 175, f9D.orange, 2.4),
      t9d(510, 200, '483.5 m s⁻¹', 14, f9D.orange, 'middle', '700'),
      t9d(510, 222, 'rms speed at 300 K', 10.5, f9D.violet),
      b9d(308, 130, 64, 32, f9D.white, f9D.sep, 16),
      t9d(340, 151, '300 K', 11.5, f9D.ink, 'middle', '700'),
      t9d(170, 254, 'fast, light, quick to wander', 11, f9D.skyInk),
      t9d(510, 254, 'slow, heavy, a steady plodder', 11, f9D.violet),
      b9d(40, 270, 600, 46, f9D.panel, f9D.sky, 6),
      t9d(340, 288, 'same 300 K → same average kinetic energy → the heavy mob must run slower', 12.5, f9D.ink, 'middle', '700'),
      t9d(340, 306, 'u(rms) ∝ 1/√M: H₂ over O₂ = √(32/2) = √16 = 4.00 — the pinned mirror', 11, f9D.skyInk),
      t9d(340, 332, 'N₂ at 28 g mol⁻¹ lands between the two: 516.9 m s⁻¹, close to its heavy neighbour', 11, f9D.ink),
      t9d(340, 352, 'the same law for every pair: lighter means faster, heavier means slower, at one temperature', 11, f9D.ink),
    ]) },
    { kind: 'para', text: 'The mirror above shows why the law must hold. Both panels share the same 300 K, and at one temperature every mole of any gas carries the same average kinetic energy, $\\tfrac{3}{2}RT$ — the verdict strip states it in one line. But the energy of one molecule is $\\tfrac{1}{2}mu^2$, so a small mass must be paid for with a large speed squared. Hydrogen is sixteen times lighter than oxygen — 2 against 32 — so its speed squared must be sixteen times larger, and the square root of sixteen is exactly 4.00. That is the whole proof. No calculus, no apparatus — just the energy key and one square root. Nitrogen, at 28 against 32, sits much nearer oxygen\u2019s side of the mirror: 516.9 against 483.5, a gentle step rather than a leap.' },
    { kind: 'para', text: 'The mass law answers everyday riddles too. A very light gas reaches such speeds, at any earthly temperature, that a planet\u2019s gravity struggles to hold it forever: over long ages hydrogen leaks away from Earth\u2019s upper air while oxygen and nitrogen stay put. The same law warns engineers that a light gas sneaks through the tiniest gap far faster than a heavy one, because leak speed rides the same square root. And it warns exam candidates never to compare two gases at different temperatures with the mass law alone — the temperature law below moves the ladder too. One variable at a time: hold T fixed and mass sorts the speeds; hold M fixed and temperature sorts them. The two laws are the two halves of $u_{rms} \\propto \\sqrt{T/M}$.' },
    { kind: 'heading', text: 'The Temperature Law' },
    { kind: 'para', text: 'Now hold the mass still and move the thermometer. The formula $u_{rms} = \\sqrt{3RT/M}$ says speed rides the square root of T — multiply the kelvin temperature by 4 and the speed doubles; double the kelvin and the speed grows by √2 = 1.4142. Walk oxygen through it. At 300 K the pinned speed is 483.5 m s⁻¹. At 600 K the direct sum gives 3 × 8.314 × 600 ÷ 0.032 = 467,662 J kg⁻¹, whose root is 683.9 m s⁻¹ — and the shortcut 483.5 × 1.4142 ≈ 683.9 agrees with it (the exact factor rides the unrounded 483.56). Two roads, one number: the pinned 300 → 600 K walk. Notice what the law refuses to do. It never says double. Speed grows as √T, not as T — the ladder climbs, but ever more gently with each extra degree.' },
    { kind: 'para', text: 'Why square root, and why kelvin? Because temperature does not measure speed — it measures energy. The kinetic energy per mole is $\\tfrac{3}{2}RT$: at 300 K that is 1.5 × 8.314 × 300 = 3741.3 J, and at 600 K it is 7482.6 J. The energy doubles exactly with the kelvin reading, while the speed manages only 1.4142 times. Per molecule the story is the same in miniature: the average kinetic energy $\\tfrac{1}{2}mu^2$ equals $\\tfrac{3}{2}k_{\\mathrm{B}}T$, with $k_{\\mathrm{B}} = R/N_{\\mathrm{A}}$ the gas constant for a single molecule. This is the deep meaning of temperature: the kelvin scale is a cash register for molecular kinetic energy, and every gas — heavy or light — holds the same amount per mole at the same T. Heavy gases pay for that shared energy with slower speeds; light gases with faster ones. The mass law and the temperature law are one law wearing two hats.' },
    { kind: 'figure', caption: 'the temperature ×√2 mirror: O₂ at 300 K runs 483.5 m s⁻¹, at 600 K it runs 683.9 m s⁻¹ — speed ×1.4142 while the energy doubles', svg: fphys9D(680, 400, 'Temperature law mirror: a 300 kelvin thermometer panel with low mercury and oxygen at 483.5 metres per second, a 600 kelvin panel with high mercury and 683.9, an amber times 1.4142 arrow between, and energy purses of 3741 and 7483 joules per mole', [
      t9d(340, 26, 'the temperature law — double the kelvin, speeds grow by √2', 15, f9D.ink, 'middle', '700'),
      b9d(60, 56, 220, 180, f9D.ice, f9D.sky),
      t9d(170, 80, '300 K', 13, f9D.ink, 'middle', '700'),
      b9d(158, 92, 24, 90, f9D.white, f9D.sky, 11),
      l9d(170, 132, 170, 176, f9D.red, 8),
      c9d(170, 190, 16, f9D.red),
      t9d(170, 214, 'O₂ 483.5 m s⁻¹', 12, f9D.skyInk, 'middle', '700'),
      t9d(170, 230, 'KE per mole 3,741 J', 10.5, f9D.skyInk),
      b9d(400, 56, 220, 180, f9D.panel2, f9D.violet),
      t9d(510, 80, '600 K', 13, f9D.ink, 'middle', '700'),
      b9d(498, 92, 24, 90, f9D.white, f9D.violet, 11),
      l9d(510, 112, 510, 176, f9D.red, 8),
      c9d(510, 190, 16, f9D.red),
      t9d(510, 214, 'O₂ 683.9 m s⁻¹', 12, f9D.violet, 'middle', '700'),
      t9d(510, 230, 'KE per mole 7,483 J', 10.5, f9D.violet),
      t9d(340, 128, '× √2 = 1.4142', 12.5, f9D.amber, 'middle', '700'),
      a9d(296, 146, 384, 146, f9D.amber, 3),
      t9d(340, 168, 'speed grows ×1.4142,', 11, f9D.skyInk),
      t9d(340, 184, 'energy doubles ×2', 11, f9D.skyInk),
      b9d(40, 270, 600, 46, f9D.panel, f9D.sky, 6),
      t9d(340, 288, 'u(rms) ∝ √T: 483.5 × 1.4142 ≈ 683.9 m s⁻¹ as O₂ warms 300 → 600 K', 12.5, f9D.ink, 'middle', '700'),
      t9d(340, 306, 'energy rides T itself: 3/2 RT — 3,741 J at 300 K becomes 7,483 J at 600 K', 11, f9D.skyInk),
      t9d(340, 332, 'double the Celsius reading and nothing doubles — kelvin is the only honest scale here', 11, f9D.ink),
      t9d(340, 352, 'square the speed factor and you find the energy factor: 1.4142² = 2.000', 11, f9D.ink),
    ]) },
    { kind: 'para', text: 'The mirror above pairs two thermometers and one arrow. Left: 300 K, mercury low, oxygen at 483.5 m s⁻¹, energy purse 3741.3 J per mole. Right: 600 K, mercury high, oxygen at 683.9 m s⁻¹, energy purse 7482.6 J per mole. The arrow between carries ×1.4142 — the speed factor — while the purses double. Square the speed factor and you recover the energy factor: 1.4142² = 2.000. That little square-root dance is the signature of the temperature law, and it only works in kelvin — Celsius readings sit 273 degrees away from the true zero of the pit, where the balls would finally rest.' },
    { kind: 'heading', text: 'The Slow Smell' },
    { kind: 'para', text: 'One riddle remains, and you have earned the answer. If nitrogen molecules cruise at 516.9 m s⁻¹, why does the smell of dinner take several whole seconds to drift from the kitchen to your room — when a straight flight would cross a ten-metre house in a fiftieth of a second? The pit answers. A molecule never flies ten metres straight. It tears across a few tens of nanometres, crashes into a neighbour, ricochets, crashes again — billions of redirects each second. The straight-line distance is short; the zig-zag path is enormous. Progress toward your nose is a drunkard\u2019s walk: fast between crashes, directionless at every crash. Speed is not the bottleneck; the rerouting is. That process has a name — DIFFUSION, the spread of one substance through another by random molecular motion — and it explains why smells crawl while their molecules fly.' },
    { kind: 'para', text: 'And one loose thread leads straight to next lesson. Tonight\u2019s three speeds summarise a crowd whose members never agree — the spread is the fourth postulate. Lesson 9.10 draws the whole crowd: Maxwell\u2019s distribution of molecular speeds, a bell-shaped census whose peak sits exactly at $u_{mp}$, whose average waits just right of it, and whose rms stands further right still — the ladder 1 : 1.128 : 1.224 drawn as a picture. Warm the gas and the bell flattens and slides rightward. Swap to a lighter gas and it stretches taller. Everything you computed tonight becomes a shape you can sketch. For now, pack the register: four postulates, three formulas, one ladder, three walks, two laws, and the energy key $\\tfrac{3}{2}RT$.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner: ratios beat absolutes', text: 'Three moves win most of the marks in this topic. Move one: convert before you compute — masses to kg mol⁻¹, temperatures to kelvin. Move two: when a question asks for a ratio, cancel first — at fixed T the ratio is √(M₂/M₁); at fixed M it is √(T₂/T₁) — no big arithmetic, no rounding drift. Move three: name the ladder 1 : 1.128 : 1.224 and remember it can never reorder: most probable below average below rms, for every gas at every temperature. The pinned walks — O₂ 483.5, N₂ 516.9, H₂ 1934 m s⁻¹ — make excellent checks: if your algebra lands elsewhere, suspect the kilograms.' },
    { kind: 'terms', items: [
      { term: 'kinetic molecular theory', def: 'the model of a gas as a vast crowd of tiny hard particles flying straight between perfectly elastic collisions, with no forces between neighbours and an average kinetic energy fixed by the absolute temperature.' },
      { term: 'postulate', def: 'a starting claim a model agrees to assume so that it can explain everything else. The kinetic theory needs four — tiny hard balls, straight paths, elastic crashes, speed spread.' },
      { term: 'elastic collision', def: 'a collision that conserves kinetic energy: the pair departs with exactly the energy it arrived with, nothing leaked to heat or sound. The reason a gas never settles by crashing.' },
      { term: 'speed spread', def: 'the fact that molecules at one instant own many different speeds, reshuffled by crashes from moment to moment. No single speed can speak for the crowd.' },
      { term: 'most probable speed', def: 'the speed owned by the largest fraction of molecules — the peak of the spread. Formula √(2RT/M); smallest of the three register speeds; 394.8 m s⁻¹ for O₂ at 300 K.' },
      { term: 'average speed', def: 'the arithmetic mean of all the molecular speeds. Formula √(8RT/πM); sits between the peak and the rms, at 1.128 on the pinned ladder; 445.5 m s⁻¹ for O₂ at 300 K.' },
      { term: 'root mean square speed', def: 'the square root of the mean of the squared speeds. Formula √(3RT/M); the energy-bearing speed and the thermometer\u2019s partner; 483.5 m s⁻¹ for O₂ at 300 K.' },
      { term: 'molar mass', def: 'the mass of one mole of a substance. Enters the speed formulas in kg mol⁻¹ — O₂ as 0.032, N₂ as 0.028, H₂ as 0.002 — or every answer breaks by √1000.' },
      { term: 'kelvin temperature', def: 'the absolute temperature the laws ride. Doubling it multiplies every speed by √2 = 1.4142 and doubles the kinetic energy; Celsius readings never obey either rule.' },
      { term: 'kinetic energy per mole', def: 'the average kinetic energy carried by one mole of any gas: 3/2 RT — 3741.3 J at 300 K, 7482.6 J at 600 K, the same for every gas at one temperature.' },
      { term: 'diffusion', def: 'the slow spread of one substance through another by random molecular motion — fast between crashes, directionless at every crash. Why smells crawl while their molecules fly.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L2', questions: [
        { q: 'A party balloon of oxygen sits quietly at 300 K. Its molar mass is 32 g mol⁻¹, and R = 8.314 J mol⁻¹ K⁻¹. Walk the pinned road, one honest step at a time, to the root mean square speed of its molecules.',
          solution: ['Split the setup. The formula is u(rms) = √(3RT/M), and it only agrees with the units when M rides in kilograms per mole — the R constant carries joules, and joules are built on kilograms.',
          'Now, convert the mass. 32 g mol⁻¹ becomes 0.032 kg mol⁻¹. Skipping this step is the classic way to be wrong by √1000, a factor near 31.6.',
          'So, build the top of the fraction. 3 × 8.314 × 300 = 7482.6 J mol⁻¹, and 7482.6 ÷ 0.032 = 233,831 J kg⁻¹ — the mean of the squared speeds, ready to be rooted.',
          'Hence, take the root. √233,831 ≈ 483.5, so the rms speed is 483.5 m s⁻¹ — more than a kilometre every two seconds, right inside the living room.',
          'Check the register: 483.5 m s⁻¹ is the pinned walk for O₂ at 300 K, so the arithmetic matches engine truth exactly.'],
          answer: 'u(rms) of O₂ at 300 K = √(3 × 8.314 × 300 ÷ 0.032) ≈ 483.5 m s⁻¹' },
        { q: 'A nitrogen tank and an oxygen cylinder stand side by side at 300 K. Molar masses: 28 g mol⁻¹ and 32 g mol⁻¹. Compute the rms speed of nitrogen the same way, then say which gas runs faster and why.',
          solution: ['Split the setup. Same formula, new guest: u(rms) = √(3RT/M) with M = 28 g mol⁻¹ = 0.028 kg mol⁻¹, R = 8.314 J mol⁻¹ K⁻¹ and T = 300 K.',
          'Now, run the fraction. The top is again 3 × 8.314 × 300 = 7482.6 J mol⁻¹, and the division becomes 7482.6 ÷ 0.028 = 267,236 J kg⁻¹.',
          'So, root it. √267,236 ≈ 516.9 — nitrogen\u2019s molecules cruise at 516.9 m s⁻¹ at 300 K, the second pinned walk.',
          'Hence, compare. Nitrogen runs faster than oxygen\u2019s 483.5 m s⁻¹ because 28 < 32: at one temperature the lighter mob moves quicker, and the formulas agree without being told.',
          'Check the register: O₂ 483.5, N₂ 516.9, H₂ 1934 m s⁻¹ — tonight\u2019s walk sits exactly where the pinned ladder says it must.'],
          answer: 'u(rms) of N₂ at 300 K ≈ 516.9 m s⁻¹ — faster than O₂\u2019s 483.5 because 28 g mol⁻¹ < 32 g mol⁻¹' },
        { q: 'The three register speeds of any gas ride one family of formulas: √(2RT/M), √(8RT/πM) and √(3RT/M). Show that their ratio is the pinned 1 : 1.128 : 1.224, name each speed, and explain why the rms always wins the ladder.',
          solution: ['Split the family. Every formula carries √(RT/M); only the constant differs — √2, √(8/π) and √3. So the ratio is fixed for every gas at every temperature.',
          'Now, evaluate the constants. √(8/π) ÷ √2 = √(4/π) = 1.128, and √3 ÷ √2 = √(3/2) = 1.224. The ladder is 1 : 1.128 : 1.224 — pinned, gas-proof and temperature-proof.',
          'So, name each rung. The foot is the most probable speed u(mp) — the peak of the crowd. The middle is the average speed u(av) — the plain mean. The top is the root mean square speed u(rms) — the energy speed.',
          'Hence, explain the order. Squaring weights the fast molecules more than the slow ones, so the mean of the squares is pulled upward by the speediest few — and the rms ends on top, always.',
          'Check with oxygen at 300 K: √(2 × 8.314 × 300 ÷ 0.032) ≈ 394.8, the average lands at 445.5, and the rms at 483.5 — 394.8 : 445.5 : 483.5, the pinned ladder built from real speeds.'],
          answer: 'u(mp) : u(av) : u(rms) = 1 : 1.128 : 1.224 — the rms tops the ladder because squaring leans on the fast end of the spread' },
      ] },
      { level: 'L4', questions: [
        { q: 'An oxygen sample warms from 300 K to 600 K. Its rms speed is the pinned 483.5 m s⁻¹ at the cooler mark. Predict the speed at 600 K using the square-root law, then check the energy story with 3/2 RT per mole.',
          solution: ['Split the law. u(rms) = √(3RT/M) says speed rides the square root of T: double the kelvin temperature and the speed grows by √2 = 1.4142 — never by 2.',
          'Now, apply it. 483.5 × 1.4142 ≈ 683.9 m s⁻¹ (the exact factor rides the unrounded 483.56). The direct formula agrees: 3 × 8.314 × 600 ÷ 0.032 = 467,662 J kg⁻¹, and the root of that is 683.9 again.',
          'So, run the energy check. Kinetic energy per mole is 3/2 RT: at 300 K it is 1.5 × 8.314 × 300 = 3741.3 J, and at 600 K it is 7482.6 J — the energy doubled while the speed grew 1.4142-fold.',
          'Hence, close the loop. 1.4142² = 2.000: square the speed factor and you recover the energy factor — exactly why the rms, the energy speed, is the right speed to tie to temperature.',
          'Check the diagram below: two thermometers, one ×1.4142 arrow, and both roads landing on 683.9 m s⁻¹ — the pinned 300 → 600 K walk for O₂.'],
          answer: 'u(rms) at 600 K = 683.9 m s⁻¹ (×√2 = 1.4142); KE per mole doubles 3741.3 → 7482.6 J',
          figures: [{ caption: 'the 600 K walk for O₂: ×√2 = 1.4142 carries 483.5 to 683.9 m s⁻¹ while the energy purse doubles', svg: fphys9D(640, 330, 'The 600 kelvin walk for oxygen: setup with 0.032 kilograms per mole, the square root of temperature law with factor 1.4142, the two-road walk landing on 683.9 metres per second, and the energy check 3741 to 7483 joules per mole', [
            t9d(320, 24, 'the 600 K walk — O₂ doubles its kelvin, ×1.4142 its speed', 14, f9D.ink, 'middle', '700'),
            b9d(40, 40, 560, 56, f9D.white, f9D.sep),
            t9d(320, 62, 'setup: O₂, M = 32 g mol⁻¹ = 0.032 kg mol⁻¹, R = 8.314 J mol⁻¹ K⁻¹', 12, f9D.ink, 'middle', '700'),
            t9d(320, 82, 'at 300 K the pinned walk reads 483.5 m s⁻¹', 11, f9D.skyInk),
            b9d(40, 104, 560, 56, f9D.white, f9D.sep),
            t9d(320, 126, 'law: u(rms) ∝ √T — double the kelvin, multiply the speed by √2 = 1.4142', 12, f9D.ink, 'middle', '700'),
            t9d(320, 146, '600 K is exactly 2 × 300 K, so the factor is exactly √2', 11, f9D.skyInk),
            b9d(40, 168, 560, 56, f9D.white, f9D.sep),
            t9d(320, 190, 'walk: 483.5 × 1.4142 ≈ 683.9 m s⁻¹ — or direct: √(3 × 8.314 × 600 ÷ 0.032)', 12, f9D.ink, 'middle', '700'),
            t9d(320, 210, 'the direct sum gives 683.9 too — two roads, one number', 11, f9D.skyInk),
            b9d(40, 232, 560, 56, f9D.panel, f9D.sky, 6),
            t9d(320, 254, 'answer: 683.9 m s⁻¹ at 600 K — up 41.4 %, not 100 %', 12.5, f9D.ink, 'middle', '700'),
            t9d(320, 274, 'energy check: 3/2 RT climbs 3,741 → 7,483 J mol⁻¹, doubled with T', 11, f9D.skyInk),
            t9d(320, 312, 'speed grew ×1.4142, energy grew ×2 — square the speed factor and you find the energy factor', 11, f9D.ink),
          ]) }] },
        { q: 'Two flasks sit side by side at 300 K — one holds hydrogen (M = 2 g mol⁻¹), the other oxygen (M = 32 g mol⁻¹). Predict the ratio of their rms speeds from the masses alone, then verify it against the pinned speeds 1934 and 483.5 m s⁻¹.',
          solution: ['Split the ratio. At one temperature, u(H₂)/u(O₂) = √(M(O₂)/M(H₂)) — the R, the T and the 3 all cancel, leaving pure masses to argue.',
          'Now, feed the masses. 32 ÷ 2 = 16, and √16 = 4.00. The pinned claim: hydrogen out-runs oxygen by exactly four at any shared temperature.',
          'So, verify with the register. 1934 ÷ 483.5 = 4.00 to three figures — the walks and the law lock together, as the diagram below shows.',
          'Hence, read the meaning. Same temperature, same average kinetic energy per mole — so the sixteen-times-lighter molecules must carry sixteen times the speed squared, which is four times the speed.',
          'Check the mirror: 483.5 × 4 = 1934. The mass law is a two-way door — speeds predict masses, and masses predict speeds.'],
          answer: 'u(H₂)/u(O₂) = √(32/2) = √16 = 4.00 — verified by 1934 ÷ 483.5 = 4.00',
          figures: [{ caption: 'the H₂ vs O₂ ratio walk: the masses alone give √(32 ÷ 2) = 4.00, and the register agrees exactly', svg: fphys9D(640, 330, 'The hydrogen versus oxygen ratio walk: both gases at 300 kelvin, the ratio law leaving only the masses, root of 32 over 2 equals 4.00, and the register check 1934 divided by 483.5 agreeing exactly', [
            t9d(320, 24, 'the H₂ vs O₂ walk — the mass law does all the lifting', 14, f9D.ink, 'middle', '700'),
            b9d(40, 40, 560, 56, f9D.white, f9D.sep),
            t9d(320, 62, 'setup: both gases at 300 K — H₂ M = 2 g mol⁻¹, O₂ M = 32 g mol⁻¹', 12, f9D.ink, 'middle', '700'),
            t9d(320, 82, 'same T, same R — only the molar masses differ', 11, f9D.skyInk),
            b9d(40, 104, 560, 56, f9D.white, f9D.sep),
            t9d(320, 126, 'law: u(rms) ∝ 1/√M, so u(H₂)/u(O₂) = √(32 ÷ 2)', 12, f9D.ink, 'middle', '700'),
            t9d(320, 146, 'temperature and R cancel — the ratio needs the masses alone', 11, f9D.skyInk),
            b9d(40, 168, 560, 56, f9D.white, f9D.sep),
            t9d(320, 190, 'walk: √(32 ÷ 2) = √16 = 4.00 — hydrogen out-runs oxygen four times', 12, f9D.ink, 'middle', '700'),
            t9d(320, 210, 'pinned speeds agree: 1934 ÷ 483.5 = 4.00', 11, f9D.skyInk),
            b9d(40, 232, 560, 56, f9D.panel, f9D.sky, 6),
            t9d(320, 254, 'answer: H₂ 1934 m s⁻¹, O₂ 483.5 m s⁻¹ — ratio exactly 4.00', 12.5, f9D.ink, 'middle', '700'),
            t9d(320, 274, 'mirror check: 483.5 × 4 = 1934 — law and walk lock together', 11, f9D.skyInk),
            t9d(320, 312, 'one temperature, two mobs — mass, not temperature, set the speed gap', 11, f9D.ink),
          ]) }] },
        { q: 'A friend insists: "Air is a mob of sticky balls. Every crash wastes a little energy, so over a hot afternoon the whole room of air should slow down and settle into a dusty heap on the floor." Use the postulates census to answer him, point by point.',
          solution: ['Split the claim into its three beliefs: molecules are sticky, collisions waste energy, and the gas should eventually settle. Each belief now meets a postulate.',
          'Now, the stickiness. The no-forces postulate says molecules fly dead straight between crashes — no tugging, no sticking. That is the ideal-gas picture, and only when real gases are squeezed into van der Waals country do the attractions of last lesson bend it.',
          'So, the wasted energy. The elastic-collision postulate denies it outright: crashes exchange speeds but never leak total kinetic energy. If crashes truly leaked energy, every balloon in the world would cool itself and sag on its own — and none does.',
          'Hence, the settling. Collisions never rest; they redirect and re-energise. The speed spread keeps some molecules fast forever, and the average kinetic energy — 3/2 RT per mole — stays fixed while the gas holds its kelvin reading.',
          'Check the census: the friend broke three postulates in one sentence — no forces, elastic collisions, and the endless spread of speeds. The room stays a restless ball pit; nothing settles until the molecules themselves are taken away.'],
          answer: 'three postulates broken — no forces between molecules, elastic collisions that leak nothing, and a speed spread that never rests; the air settles for nothing' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check Yourself', items: [
      { q: 'A friend claims: "When two gas molecules crash, a little of their motion always leaks away — that is why a gas would slowly settle if left alone." Which postulate does the claim break?',
        options: [
          'the elastic-collision postulate — molecular crashes leak no kinetic energy at all',
          'the tiny-hard-ball postulate — molecules are really large soft sponges',
          'the straight-path postulate — molecules never change direction in flight',
          'the no-forces postulate — gravity grips every molecule between crashes',
          'the speed-spread postulate — all molecules of a gas share one single speed',
        ],
        answer: 0,
        explain: 'Option A names the broken postulate exactly: elastic collisions conserve every joule of kinetic energy, so a gas has no internal leak and never settles by crashing alone. Option B misfires because the claim says nothing about molecular size — the tiny-hard-ball postulate is about negligible size, not about lost energy. Option C is wrong because molecules do change direction constantly, at every crash, and the friend never denied that. Option D misidentifies the claim: the argument was about energy leaking in crashes, not about forces acting between crashes. Option E is wrong because the speed spread is real — molecules own many speeds — but a spread has nothing to do with wasted energy.' },
      { q: 'At one fixed temperature, the three register speeds of a gas sit on a ladder. Which pinned ratio is correct?',
        options: [
          '1 : 1.224 : 1.128 — the rms runs slowest of the three',
          '1 : 1 : 1 — the three speeds agree to three decimal places',
          '1 : 1.128 : 1.224 — the average sits between the peak and the rms',
          '1 : 1.414 : 2 — each speed doubles the one before it',
          '1 : 2 : 3 — the rms triples the most probable speed',
        ],
        answer: 2,
        explain: 'Option C is the pinned ladder: u(mp) : u(av) : u(rms) = 1 : 1.128 : 1.224, with the average between the peak and the rms. Option A swaps the last two rungs and inverts the true order — the rms is always the largest, never the smallest. Option B is wrong because squaring weights the fast molecules, so the three averages genuinely differ; only a crowd with one single speed would tie them. Option D borrows the temperature-law factor √2 = 1.4142 and misuses it as a speed-ratio rung. Option E invents a tripling that no formula produces — the real top rung is 1.224, not 3.' },
      { q: 'Oxygen molecules run 483.5 m s⁻¹ at 300 K. The kelvin temperature doubles to 600 K. What is the new rms speed?',
        options: [
          '967.0 m s⁻¹ — speed doubles right along with temperature',
          '683.9 m s⁻¹ — speed grows by √2 = 1.4142 when kelvin doubles',
          '483.5 m s⁻¹ — temperature never touches molecular speed',
          '241.8 m s⁻¹ — hotter molecules crowd together and slow down',
          '489.0 m s⁻¹ — speed rises about one percent per ten kelvin',
        ],
        answer: 1,
        explain: 'Option B is the pinned walk: u(rms) ∝ √T, so 483.5 × 1.4142 ≈ 683.9 m s⁻¹, matching the direct formula at 600 K exactly. Option A forgets the square root — doubling the kelvin temperature doubles the kinetic energy, and only the square root of that lands in the speed. Option C is wrong because temperature fixes the average kinetic energy; raising T must raise the speeds. Option D inverts the law — nothing in a heated gas cools or slows on average. Option E invents a linear percent rule that no formula supports; the honest factor is exactly √2.' },
      { q: 'Two flasks sit side by side at 300 K — one holds H₂, the other O₂. Which statement is the pinned truth about their rms speeds?',
        options: [
          'O₂ runs faster — the heavier gas is always the quicker gas',
          'they tie — temperature alone fixes the speed of every gas',
          'O₂ runs 2.00 times faster — mass helps the big ones win',
          'H₂ runs 2.00 times faster — the light one doubles the heavy one',
          'H₂ runs 4.00 times faster — the ratio is √(32/2) = √16 = 4',
        ],
        answer: 4,
        explain: 'Option E is the pinned mass law: at fixed temperature u(rms) ∝ 1/√M, so H₂ over O₂ = √(32/2) = √16 = 4.00, confirmed by 1934 ÷ 483.5 = 4.00. Option A reverses the law — mass slows a mob at fixed energy, it never speeds one. Option B is wrong because equal temperature means equal average kinetic energy per mole, not equal speed; the lighter gas must run faster to carry the same energy. Option D has the right winner but the wrong factor — the sixteen-fold mass gap gives a four-fold speed gap, not two-fold. Option C is wrong twice over: mass cannot help the heavy side at equal energy, and the factor is four, not two.' },
      { q: 'The kinetic theory hands temperature a precise job. What exactly does the absolute temperature of a gas measure?',
        options: [
          'the top speed of the fastest molecule in the container',
          'the average kinetic energy of the molecules — 3/2 RT per mole',
          'the total weight of gas squeezed into the container',
          'the number of collisions on the walls each second',
          'the strength of the attractions between neighbouring molecules',
        ],
        answer: 1,
        explain: 'Option B is the kinetic theory\u2019s master key: absolute temperature fixes the average molecular kinetic energy, 3/2 RT per mole for every gas whatever its mass. Option A is wrong because the fastest molecule is one extreme member of a wide spread — temperature is a census of the crowd, not a record holder. Option C confuses mass with energy: a heavy gas and a light gas at one temperature carry the same energy per mole while weighing different amounts. Option D tracks a consequence, not the cause — collision rates also change with density while T may hold still. Option E belongs to real-gas country: the theory\u2019s ideal molecules feel no attractions at all between crashes.' },
    ] },
  ],
}

export const lessonFphys905: Lesson = {
  id: 'pchem-isotherm-crafts',
  number: '9.5',
  title: 'Physisorption against Chemisorption: The Isotherm Crafts',
  concepts: [
    'physisorption: the velcro craft — weak van der Waals grip, non-specific, reversible, multilayer',
    'chemisorption: the weld craft — chemical bonds, specific, practically irreversible, monolayer',
    'the enthalpy bands: ΔH(ads) of 20–40 kJ mol⁻¹ versus 80–240 kJ mol⁻¹ price the two crafts',
    'the adsorption isotherm: x/m plotted against pressure p at one fixed temperature',
    'the Freundlich isotherm: x/m = k · p to the power 1/n, with 1/n between 0 and 1 — no ceiling, fails at saturation',
    'the log trick: log(x/m) = log k + (1/n) · log p — a straight line of slope 0.5 for n = 2',
    'the Langmuir isotherm: x/m = Kp/(1 + Kp) — ≈ linear at low p, saturation below 1 at high p',
    'why two crafts need two curves: monolayer ceilings, specificity and the pressure dial',
  ],
  objectives: [
    'Sort any surface grip into the velcro craft or the weld craft using the pinned enthalpy bands 20–40 and 80–240 kJ mol⁻¹.',
    'Compute Freundlich reads for k 0.5 and n 2 — 1.000 at 4 kPa, 1.500 at 9 kPa, 2.000 at 16 kPa — and work the ratio rule alone.',
    'Convert the Freundlich rule into its log-log straight line, read the slope 1/n = 0.5 and the intercept log k, and state where the line fails.',
    'Compute Langmuir reads for K 0.5 kPa⁻¹ — 0.0476 at 0.1 kPa, 0.3333 at 1 kPa, 0.6667 at 4 kPa, 0.9091 at 20 kPa — and locate the ≈ linear zone.',
    'Match each craft to its curve: which one bends at saturation, which never does, and why the monolayer picture forces a ceiling.',
  ],
  prerequisites: ['pchem-adsorption-crafts'],
  sources: ['ncert-class-12-surface-chemistry', 'openstax-chemistry-2e', 'libretexts-vdw-a8'],
  blocks: [
    { kind: 'para', text: 'Run your hand along a strip of velcro. Then think of a welder fusing two steel plates. Both join things. Yet the two joins could not be more different. Velcro holds by hundreds of tiny hooks. Pull gently and the strips sigh apart. Warm them, chill them, swap the partners — velcro does not care what it grips today. The weld is another creature. The two plates have truly become one metal. To part them you must melt your way back. And a welder is picky about partners. Steel welds to steel. Steel will not weld to a puddle of water. Hold those two pictures: velcro and weld. They are the two ways a surface grabs a molecule, and this lesson is about nothing else. Lesson 9.2 taught you that surfaces grab — molecules sit ON a surface instead of soaking in. Now we ask the deeper question. HOW hard does the surface hold? There are exactly two answers. Every craft in surface chemistry picks one of them. Today you learn to tell the two apart at a glance. You will price each grip in kilojoules per mole. Then you will meet the isotherm — the graph that shows how much a surface holds at each pressure. Two famous curves run that graph: the Freundlich curve and the Langmuir curve. By the last page you will read both, compute both, and know exactly where each one tells the truth.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-9-5-sponge.webp', alt: 'a bone-dry yellow kitchen sponge beside the same sponge soaked through and dripping, showing bulk absorption as the contrast to the surface-only films of adsorption', caption: 'a kitchen sponge drinks water through its whole body — that is absorption; this lesson prices the surface films of adsorption' },
    { kind: 'para', text: 'First, keep the sponge in its place. The sponge drinks water INTO its thickness. That bulk-soaking word is absorption, and lesson 9.2 already fenced it off from adsorption. Adsorption holds its guests ON the skin. Nothing in this lesson soaks anywhere. Every film we price is a surface film. Now for the road ahead. Section one names the two crafts and gives each a personality. Section two prices them in heat — the enthalpy bands. Section three builds the isotherm idea: amount held against pressure, at one fixed temperature. Sections four and five walk the Freundlich curve and its log trick, with our own worked numbers. Section six walks the Langmuir curve to its saturation ceiling. Section seven puts the whole census together and shows why two crafts need two different curves. Keep the velcro-versus-weld question in your pocket the whole way. Every graph in this lesson is secretly answering it.' },
    { kind: 'callout', tone: 'insight', title: 'Why the isotherm matters to you', text: 'An isotherm is a machine\u2019s report card. The charcoal in a gas mask is judged by one question. So are the beads in a drying packet. So is the metal that will catalyse a factory reaction. The question: how much will this surface hold, at this pressure, at this temperature? The answer is a curve. Industry reads such curves the way a doctor reads a pulse. The curve says how hard the surface works when the gas is scarce. It says where the surface quits as the gas crowds in. It even whispers which craft the surface is running. Two curves cover the syllabus. Freundlich is the flexible field-worker. Langmuir is the principled theorist with a parking lot. Learn to read both, and a whole branch of applied chemistry opens its books to you.' },
    { kind: 'heading', text: 'Two Crafts on One Surface' },
    { kind: 'para', text: 'Here is the question this lesson answers. A molecule touches a surface. The surface grabs it. How strong is the hold, and what kind of hold is it? Chemistry splits every grip into two crafts. The soft craft is called PHYSISORPTION. Say the name slowly: physi-sorption. The first half comes from a root meaning physical. So physisorption means physical adsorption — the molecule is held by physical forces, not by any new bond. It is the velcro of our opening. The hard craft is called CHEMISORPTION. Its first half comes from chemical. Chemisorption means chemical adsorption — the surface and the molecule form a true chemical bond. It is the weld of our opening. Two names, two crafts, two whole personalities. Take them one at a time, and let the formal definitions arrive only after the pictures are set.' },
    { kind: 'callout', tone: 'definition', title: 'Physisorption', text: 'Physisorption is adsorption in which the adsorbate is held to the adsorbent by weak van der Waals forces. Those are the faint universal tugs every molecule feels. No chemical bond forms. The grip is non-specific, so any molecule can land anywhere. It is reversible: warming the surface frees the film. The enthalpy of adsorption is small, and the film can stack in many layers. In five-year-old words: physisorption is velcro. Tiny hooks catch the molecule gently. Pull a little and it lets go. Warm it and the hooks open. And one velcro strip will grab anything fuzzy — it is not picky about partners.' },
    { kind: 'para', text: 'Now gloss the fancy word inside the definition. VAN DER WAALS FORCES are the faint tugs that exist between ALL molecules, everywhere, always. Lesson 9.7 will tour them properly. For now you need only this: they are weak, they are universal, and they need no ceremony. Because the tug is universal, physisorption is NON-SPECIFIC. The surface does not check the guest\u2019s identity. Any gas molecule that drifts close gets caught. Because the tug is weak, the grip is REVERSIBLE — warm the surface a little and the film walks off. Desorption, the leaving, costs almost nothing. And here is the detail with the biggest consequences. Once a layer has landed, the top of THAT layer is still a surface with spare pull. A second layer can land on the first. A third on the second. The film grows in a stack. Chemists call this a MULTILAYER film. Velcro on velcro on velcro. No activation energy is needed either — landing is instant. The whole craft runs colder, softer and shallower than you might guess. Its extent falls as temperature rises. It favours low temperature for exactly the ΔG reasons you proved in lesson 9.2.' },
    { kind: 'callout', tone: 'definition', title: 'Chemisorption', text: 'Chemisorption is adsorption in which the adsorbent forms a true chemical bond with the adsorbate. That bond is the kind that holds molecules together in compounds. The grip is highly specific: the surface accepts particular partners and refuses others. It is practically irreversible, and it fills at most one layer, because the bonding sites are used up. Chemical bonds are strong, so the enthalpy of adsorption is large. The process may need activation energy — a kick — before the bond can form. In five-year-old words: chemisorption is welding. The surface and the molecule melt into one chemical whole. Only the right partner welds. Once welded, the join does not come apart by gentle pulling.' },
    { kind: 'para', text: 'Read that definition again for its three hard consequences. First, SPECIFICITY. A chemical bond demands matching partners, like the welder\u2019s steel-to-steel rule. One gas may weld itself to a metal while its neighbour bounces off untouched. Second, IRREVERSIBILITY. A chemical bond does not loosen for gentle warming. Practically, the film stays put. Lesson 9.2\u2019s referee equation already showed this: a deep ΔH grip needs hundreds of kelvin before desorption wins. Third, the MONOLAYER. Bonding needs a free site on the surface. Once every site has bonded its guest, no second layer can form. The top of a bonded layer is chemically satisfied. It is not hungry the way a raw surface is. So the weld craft fills one layer and stops. One more consequence hides in the definition\u2019s last line. Forming a chemical bond can need ACTIVATION ENERGY — an energy kick before the bond bites. That kick gives chemisorption a strange temperature habit you will meet in the bands section: its rate first RISES with temperature, then falls. And one surface can even run both crafts at once — a welded base layer with velcro sheets stacked on top of it.' },
    { kind: 'heading', text: 'The Enthalpy Bands' },
    { kind: 'para', text: 'Craft talk is fine. Numbers are better. Lesson 9.2 proved that every grab releases heat: the enthalpy of adsorption, ΔH(ads), is negative. This lesson pins the sizes of that heat, as magnitude bands, one band per craft. The velcro craft sits in a band of 20 to 40 kilojoules per mole. The weld craft sits in a band of 80 to 240 kilojoules per mole. Read those bands as price tags. A physisorbed mole pays the surface 20 to 40 kJ of warmth when it lands. A chemisorbed mole pays 80 to 240. The weld band starts where the velcro band tops out at three times its floor, and stretches to six times its ceiling. That is a deep, honest gap between two kinds of holding.' },
    { kind: 'para', text: 'The bands are not lonely numbers. Each one drags its whole craft census behind it. The 20–40 band travels with van der Waals weakness, non-specific grabbing, reversibility, multilayer stacking, no activation, and an extent that falls as temperature rises. The 80–240 band travels with chemical bonds, partner specificity, practical irreversibility, one-layer-only filling and a possible activation kick. It also travels with an odd temperature habit. The RATE of chemisorption first rises with temperature. The kick helps molecules over the barrier. Then, past a maximum, the rate falls. The exothermic equilibrium pulls the landing back. Memorise the two bands as a pair. They are the fastest sorting tool in this chapter. See a ΔH near 30? Think velcro. See one near 150? Think weld. The map below pins both crafts side by side so you can audit any grip against its band.' },
    { kind: 'figure', caption: 'the two-crafts map: a velcro slab stacking three reversible layers against a weld slab of one bonded row refusing a wrong partner', svg: fphys9E(680, 400, 'The two crafts map: a physisorption slab with three stacked reversible layers in the 20 to 40 band, and a chemisorption slab with one bonded monolayer row in the 80 to 240 band that refuses a wrong partner', [
      t9e(340, 24, 'the two crafts on one surface', 15, f9E.ink, 'middle', '700'),
      b9e(24, 40, 306, 268, f9E.white, f9E.teal),
      t9e(177, 62, 'physisorption — the velcro craft', 12.5, f9E.tealInk, 'middle', '700'),
      t9e(177, 84, 'faint van der Waals tugs · non-specific', 10.5, f9E.ink),
      t9e(177, 102, 'reversible: warming peels the film away', 10.5, f9E.orange),
      t9e(177, 120, 'stacking multilayer: sheet upon sheet', 10.5, f9E.ink),
      b9e(64, 132, 226, 24, f9E.panel, f9E.amber, 12),
      t9e(177, 148, 'ΔH band 20–40 kJ mol⁻¹', 11.5, f9E.ink, 'middle', '700'),
      t9e(177, 176, 'guests stack: layer 1, 2, 3 — no ceiling yet', 10.5, f9E.tealInk),
      b9e(44, 252, 266, 20, f9E.ice, f9E.teal, 4),
      c9e(62, 238, 7, f9E.white, f9E.teal, 1.2), c9e(85, 238, 7, f9E.white, f9E.teal, 1.2), c9e(108, 238, 7, f9E.white, f9E.teal, 1.2), c9e(131, 238, 7, f9E.white, f9E.teal, 1.2), c9e(154, 238, 7, f9E.white, f9E.teal, 1.2), c9e(177, 238, 7, f9E.white, f9E.teal, 1.2), c9e(200, 238, 7, f9E.white, f9E.teal, 1.2), c9e(223, 238, 7, f9E.white, f9E.teal, 1.2), c9e(246, 238, 7, f9E.white, f9E.teal, 1.2), c9e(269, 238, 7, f9E.white, f9E.teal, 1.2), c9e(292, 238, 7, f9E.white, f9E.teal, 1.2),
      c9e(85, 220, 7, f9E.white, f9E.teal, 1.2), c9e(108, 220, 7, f9E.white, f9E.teal, 1.2), c9e(131, 220, 7, f9E.white, f9E.teal, 1.2), c9e(154, 220, 7, f9E.white, f9E.teal, 1.2), c9e(177, 220, 7, f9E.white, f9E.teal, 1.2), c9e(200, 220, 7, f9E.white, f9E.teal, 1.2), c9e(223, 220, 7, f9E.white, f9E.teal, 1.2), c9e(246, 220, 7, f9E.white, f9E.teal, 1.2), c9e(269, 220, 7, f9E.white, f9E.teal, 1.2),
      c9e(108, 202, 7, f9E.white, f9E.teal, 1.2), c9e(131, 202, 7, f9E.white, f9E.teal, 1.2), c9e(154, 202, 7, f9E.white, f9E.teal, 1.2), c9e(177, 202, 7, f9E.white, f9E.teal, 1.2), c9e(200, 202, 7, f9E.white, f9E.teal, 1.2), c9e(223, 202, 7, f9E.white, f9E.teal, 1.2), c9e(246, 202, 7, f9E.white, f9E.teal, 1.2),
      l9e(131, 231, 131, 227, f9E.teal, 1.2, '2 2'), l9e(177, 231, 177, 227, f9E.teal, 1.2, '2 2'), l9e(223, 231, 223, 227, f9E.teal, 1.2, '2 2'), l9e(131, 213, 131, 209, f9E.teal, 1.2, '2 2'), l9e(177, 213, 177, 209, f9E.teal, 1.2, '2 2'), l9e(223, 213, 223, 209, f9E.teal, 1.2, '2 2'),
      t9e(177, 288, 'adsorbent surface', 10.5, f9E.ink),
      b9e(350, 40, 306, 268, f9E.white, f9E.orange),
      t9e(503, 62, 'chemisorption — the weld craft', 12.5, f9E.orange, 'middle', '700'),
      t9e(503, 84, 'true chemical bonds · specific to a partner', 10.5, f9E.ink),
      t9e(503, 102, 'needs activation to bite · practically irreversible', 10.5, f9E.ink),
      t9e(503, 120, 'monolayer: one sheet, then the sites run out', 10.5, f9E.tealInk),
      b9e(390, 132, 226, 24, f9E.panel2, f9E.orange, 12),
      t9e(503, 148, 'ΔH band 80–240 kJ mol⁻¹', 11.5, f9E.ink, 'middle', '700'),
      b9e(370, 252, 266, 20, f9E.ice, f9E.orange, 4),
      l9e(392, 252, 392, 246, f9E.orange, 2.4), l9e(415, 252, 415, 246, f9E.orange, 2.4), l9e(438, 252, 438, 246, f9E.orange, 2.4), l9e(461, 252, 461, 246, f9E.orange, 2.4), l9e(484, 252, 484, 246, f9E.orange, 2.4), l9e(507, 252, 507, 246, f9E.orange, 2.4), l9e(530, 252, 530, 246, f9E.orange, 2.4), l9e(553, 252, 553, 246, f9E.orange, 2.4), l9e(576, 252, 576, 246, f9E.orange, 2.4), l9e(599, 252, 599, 246, f9E.orange, 2.4), l9e(622, 252, 622, 246, f9E.orange, 2.4),
      c9e(392, 238, 8, f9E.white, f9E.orange, 2), c9e(415, 238, 8, f9E.white, f9E.orange, 2), c9e(438, 238, 8, f9E.white, f9E.orange, 2), c9e(461, 238, 8, f9E.white, f9E.orange, 2), c9e(484, 238, 8, f9E.white, f9E.orange, 2), c9e(507, 238, 8, f9E.white, f9E.orange, 2), c9e(530, 238, 8, f9E.white, f9E.orange, 2), c9e(553, 238, 8, f9E.white, f9E.orange, 2), c9e(576, 238, 8, f9E.white, f9E.orange, 2), c9e(599, 238, 8, f9E.white, f9E.orange, 2), c9e(622, 238, 8, f9E.white, f9E.orange, 2),
      c9e(438, 200, 8, f9E.red, f9E.white, 1.5),
      t9e(452, 203, 'wrong partner: refused', 10, f9E.red, 'start'),
      t9e(503, 288, 'adsorbent surface', 10.5, f9E.ink),
      b9e(24, 320, 632, 52, f9E.panel, f9E.teal, 6),
      t9e(340, 342, 'two grips, two crafts: velcro stacks and releases — weld bites and holds', 12, f9E.ink, 'middle', '700'),
      t9e(340, 360, 'the enthalpy bands 20–40 and 80–240 kJ mol⁻¹ price the difference', 12, f9E.tealInk),
    ]) },
    { kind: 'para', text: 'Audit the map panel by panel. The left panel is the velcro craft. Its guest discs stack in three layers, joined by dashed connectors that stand for faint tugs. Nothing stops the stack — no ceiling yet. Its band pill reads 20–40 kJ mol⁻¹, and its caption line promises the film peels off when warmed. The right panel is the weld craft. Every guest sits in one bonded row, each disc welded to the slab by a thick short bond. Above them hovers one red stranger labelled wrong partner: refused. That refused disc is SPECIFICITY drawn in one circle. The right panel\u2019s band pill reads 80–240 kJ mol⁻¹ — three to six times deeper. Now carry the map into the next sections. The velcro panel will grow layers freely, so its uptake curve never wants to flatten. The weld panel runs out of sites after one row, so its uptake curve must flatten. That single difference builds the whole story of the isotherms.' },
    { kind: 'heading', text: 'The Isotherm Idea' },
    { kind: 'callout', tone: 'definition', title: 'Adsorption isotherm', text: 'An adsorption isotherm is the graph of the amount adsorbed per unit mass of adsorbent, x/m, against pressure p at ONE fixed temperature. Each temperature gives its own curve — hence iso-therm, same temperature. In five-year-old words: it is the surface\u2019s growth chart. Lean on the gas harder, and the film grows. Keep the weather (the temperature) fixed so the growth chart stays honest, and draw the line of growth against leaning.' },
    { kind: 'para', text: 'Now unpack the pieces, because examiners start here. The quantity x/m is a ratio. The numerator x is the mass of gas adsorbed. The denominator m is the mass of adsorbent doing the adsorbing. So x/m is the load per gram — how many grams of gas each gram of surface holds. It is the film\u2019s weight on the surface\u2019s scales. The pressure p is the gas\u2019s push. Raise the pressure and you crowd more molecules against the surface each second, so more land and x/m grows. The temperature is held FIXED while you dial the pressure. Why? Because temperature is a second dial, and a film is sensitive to both. Warming a film shakes guests off, as lesson 9.2 proved with ΔG. If you turned two dials at once, the curve would tangle both effects. One dial at a time keeps the science clean. Fix T, sweep p, plot the result: that plotted curve is the isotherm.' },
    { kind: 'para', text: 'Every isotherm you will ever read has the same three neighbourhoods. At LOW pressure the film is thin and the sites are mostly empty. Fresh surface welcomes every arrival, and uptake climbs briskly. At MEDIUM pressure the film is working hard and the curve climbs steadily. At HIGH pressure the craft\u2019s true character shows. A weld surface runs out of sites: its curve must flatten toward a ceiling. A pure velcro stack has no ceiling, so it keeps climbing. But real surfaces always bend a little at the top. An honest rule must know where it stops working. Two famous rules describe these curves. The Freundlich rule is an empirical formula — a curve-fitter, honest over the middle range. The Langmuir rule is a principled formula built from the monolayer picture — it knows about ceilings. The next two sections walk them, one at a time, with our own worked numbers riding along.' },
    { kind: 'heading', text: 'The Freundlich Walk' },
    { kind: 'para', text: 'The first rule is the older and simpler one. FREUNDLICH — a name you can remember as friend-like — proposed in 1909 a plain power law. In modern notation the Freundlich isotherm reads $x/m = k\\,p^{1/n}$. Two dials sit in the formula. The dial k sets the OVERALL SIZE of the uptake: bigger k, bigger film, all else equal. The dial n sets the GENTLENESS: it controls how fast the uptake grows as pressure rises. The formula is written with a fractional power, one over n. The pinned census for that power: 1/n lies between 0 and 1, always. Never zero, never one, always in between. That little fraction is the whole personality of the curve. A power smaller than one means growth that slows as it climbs — brisk when the surface is empty, sluggish when it is busy.' },
    { kind: 'para', text: 'Time to ride our own worked example, the one this lesson computes everywhere. Take k = 0.5 and n = 2. Then the power 1/n is one half, so the rule becomes x/m = k·√p. The square root makes the walk painless. At p = 4 kPa: the root of 4 is 2, so x/m = 0.5 × 2 = 1.000. At p = 9 kPa: the root of 9 is 3, so x/m = 0.5 × 3 = 1.500. Stop and admire the pair. Tripling the pressure from 4 to 9 lifted the film only from 1.000 to 1.500 — a ratio of 1.5. The film grew, but far less than the pressure did. That is the fractional power doing its gentle work. You can even skip the formula and reason by ratio alone. From 4 kPa to 9 kPa the pressure multiplies by 2.25. The power ½ turns that into 1.5. So the film multiplies by 1.5. Same answer, no square roots needed.' },
    { kind: 'para', text: 'The walk\u2019s habit deserves a name: sub-linear growth. Double the pressure and the film LESS than doubles. Quadruple it and the film doubles — as 4 to 16 kPa takes x/m from 1.000 to 2.000, a ratio of exactly 2. The bigger n is, the gentler the climb. And one more honest note before we trust this rule too far. The Freundlich rule is a fit, not a theory. It has no ceiling built in, because a power law never flattens. Real surfaces DO flatten at high pressure — the sites fill, the film stops. So the Freundlich curve is trustworthy over the middle pressures and disgraceful near saturation. Keep that warning; it returns in the log trick and again in the exercises. The figure below draws our own line so you can see the sub-linear habit with your own eyes.' },
    { kind: 'figure', caption: 'the freundlich log-log line for k 0.5, n 2: straight through 1.000 at 4 kPa and 1.500 at 9 kPa, slope 0.5', svg: fphys9E(640, 400, 'The Freundlich log-log line: a straight line of slope 0.5 through intercept log k, marked at 4 kPa giving 1.000, 9 kPa giving 1.500, and a hollow marker at 16 kPa giving 2.000, with a red note that the line never levels', [
      t9e(320, 24, 'the Freundlich line: log(x/m) against log p', 14, f9E.ink, 'middle', '700'),
      a9e(80, 330, 612, 330, f9E.ink, 2),
      a9e(80, 330, 80, 60, f9E.ink, 2),
      t9e(346, 352, 'log p — pressure on the log scale →', 11.5, f9E.ink),
      t9e(74, 56, 'log(x/m) ↑', 10.5, f9E.ink, 'end'),
      l9e(80, 310, 560, 70, f9E.mid, 2.6),
      d9e(80, 310, f9E.amber, 4.5),
      t9e(94, 316, 'intercept = log k (k = 0.5, so log k ≈ −0.3)', 10.5, f9E.amber, 'start'),
      t9e(500, 96, 'slope = 1/n = 0.5', 11.5, f9E.amber, 'end', '700'),
      t9e(150, 130, 'no flat ceiling — the line never levels', 10.5, f9E.red, 'start'),
      d9e(210, 245, f9E.teal, 5),
      t9e(220, 258, '4 kPa → x/m 1.000', 10.5, f9E.ink, 'start', '700'),
      d9e(330, 185, f9E.teal, 5),
      t9e(322, 176, '9 kPa → x/m 1.500', 10.5, f9E.ink, 'end', '700'),
      c9e(420, 140, 5.5, f9E.white, f9E.orange, 2.5),
      t9e(430, 158, '16 kPa → 2.000 — your walk', 10.5, f9E.orange, 'start'),
      b9e(60, 366, 560, 28, f9E.panel, f9E.teal, 6),
      t9e(340, 384, 'a straight log-log line with slope 0.5 — the Freundlich signature for k 0.5, n 2', 11.5, f9E.ink, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'Read the line in the figure above, and notice what a strange plot it is. Both axes carry logarithms — the horizontal axis logs the pressure, the vertical logs the uptake. On log-log paper our power law straightens into one clean line. Three markers ride it. The first pinned read, 4 kPa → x/m 1.000, sits low on the line. The second, 9 kPa → 1.500, sits higher. The hollow orange marker at 16 kPa → 2.000 belongs to the exercise walk you will compute in a moment. The amber tag names the line\u2019s slope: 1/n, which for n = 2 is 0.5. The red note whispers the rule\u2019s secret weakness: nothing on this line ever levels. How do you measure that slope from data? You take logarithms by hand — which is exactly the trick of the next section.' },
    { kind: 'heading', text: 'The Log Trick' },
    { kind: 'para', text: 'Here is the oldest lab trick on the syllabus, and it is lovely. You cannot SEE a power in a scatter of data. But you can take logarithms of both sides of the Freundlich rule. Do it, and the power law turns into the equation of a straight line: $\\log(x/m) = \\log k + (1/n)\\,\\log p$. Compare it with the schoolbook line y = c + m·x. The y of our line is log(x/m). The x of our line is log p. The intercept c is log k. The slope m is the Freundlich factor 1/n itself. So a chemist plots log(x/m) against log p, lays a ruler on the points, and reads two dials straight off the graph. The slope hands over 1/n. The intercept hands over log k, and k follows. One plot, both constants, no guessing.' },
    { kind: 'para', text: 'Test the trick on our own numbers, k = 0.5 and n = 2. The slope must be 1/n = 0.5. The intercept must be log 0.5, which is about minus 0.3. Now check the two pinned reads against the line. At p = 4 kPa: log(x/m) should be log k + 0.5 × log 4. That is minus 0.3 plus 0.5 × 0.602 — which is 0. And log 1.000 is indeed 0. At p = 9 kPa: the line predicts minus 0.3 plus 0.5 × 0.954, which is 0.176. And log 1.500 is indeed 0.176. The line, the rule and the reads all sing the same note. This is why the slope is quoted as 0.5 in the pinned register: slope equals 1/n equals one half whenever n is 2.' },
    { kind: 'para', text: 'Now the honesty clause. The log trick inherits the Freundlich rule\u2019s weakness, and adds one of its own. Because a power law never flattens, the log-log line never bends either. Plot REAL data near saturation and the points fall away BELOW the straight line — the film refuses to keep climbing while the line insists. So laboratories trust the log plot only over the middle-pressure stretch, where the fit is honest. The moment a plot curls downward at high pressure, the Freundlich rule has told you everything it knows. You need a rule with a ceiling. That rule is next. It comes from counting sites instead of fitting curves, and it ends in a parking lot.' },
    { kind: 'heading', text: 'Langmuir and the Saturation Ceiling' },
    { kind: 'para', text: 'Picture an empty parking lot at dawn. Cars arrive faster and faster as morning traffic builds. At first, nearly every arriving car finds a space. But the lot has a fixed number of spaces. Once they are all taken, the lot is full, and no amount of extra traffic parks another car. That lot is the Langmuir picture of a surface. The spaces are SITES — bonding spots on the surface. The cars are gas molecules. And the lot being full is the MONOLAYER: one layer of guests occupying every site, after which uptake must stop. The weld craft thinks exactly this way, which is why Langmuir\u2019s rule and chemisorption belong together. The rule even agrees with our map: the right panel\u2019s bonded row is a full parking lot.' },
    { kind: 'para', text: 'Langmuir turned the lot into a formula, and the formula balances two traffic flows: molecules landing on free sites, and molecules leaving occupied ones. The result is the Langmuir isotherm, $x/m = Kp/(1 + Kp)$. Its dial K measures grip strength per unit pressure — a number with units of one over pressure, kPa⁻¹ in our work. The formula hides two simple behaviours. At LOW pressure, Kp is tiny next to 1. The denominator is about 1, so x/m is about K·p. Uptake is ≈ LINEAR in the pressure — the curve leaves the origin as a straight line, the nearly empty lot waving cars straight in. At HIGH pressure, Kp is huge. The denominator is about Kp, so x/m is about 1 — the uptake flattens toward the value 1 and cannot pass it. That ceiling is the full lot, the monolayer, drawn as a dashed line on every honest Langmuir plot.' },
    { kind: 'para', text: 'Ride our own worked surface now: K = 0.5 kPa⁻¹. At p = 0.1 kPa: Kp is 0.05, so x/m = 0.05 ÷ 1.05 = 0.0476. That hugs the shortcut K·p = 0.05 — the ≈ linear start. At p = 1 kPa: Kp is 0.5, so x/m = 0.5 ÷ 1.5 = 0.3333. At p = 4 kPa: Kp is 2, so x/m = 2 ÷ 3 = 0.6667. At p = 20 kPa: Kp is 10, so x/m = 10 ÷ 11 = 0.9091 — nearly touching the ceiling. Watch the census in that list. Four reads, four characters: a linear start, a working middle, a flattening top, a ceiling that is approached but never crossed. Langmuir saturates BELOW 1. That is the pinned signature of the principled rule. The figure below draws all four neighbourhoods of our own curve so you can see the lot filling.' },
    { kind: 'figure', caption: 'the langmuir curve for K 0.5 kPa⁻¹: ≈ linear start at 0.1 kPa, pinned points 0.3333, 0.6667, 0.9091, and the dashed monolayer ceiling', svg: fphys9E(640, 400, 'The Langmuir curve: uptake against pressure rising from a linear start, bending through the pinned points 0.3333 at 1 kilopascal, 0.6667 at 4 kilopascals and 0.9091 at 20 kilopascals, flattening toward the dashed monolayer ceiling of one', [
      t9e(320, 22, 'the Langmuir curve: one layer, then the ceiling', 14, f9E.ink, 'middle', '700'),
      a9e(80, 330, 612, 330, f9E.ink, 2),
      a9e(80, 330, 80, 56, f9E.ink, 2),
      t9e(74, 52, 'x/m ↑', 10.5, f9E.ink, 'end'),
      t9e(346, 352, 'pressure p (kPa) →', 11.5, f9E.ink),
      l9e(80, 80, 540, 80, f9E.teal, 1.6, '7 5'),
      t9e(636, 84, 'ceiling: x/m → 1', 10.5, f9E.tealInk, 'end'),
      t9e(320, 96, 'as p grows the curve flattens — the sites run out', 10.5, f9E.tealInk),
      l9e(80, 330, 93, 281, f9E.mid, 2.4), l9e(93, 281, 106, 248, f9E.mid, 2.4), l9e(106, 248, 132, 207, f9E.mid, 2.4), l9e(132, 207, 158, 182, f9E.mid, 2.4), l9e(158, 182, 184, 166, f9E.mid, 2.4), l9e(184, 166, 236, 146, f9E.mid, 2.4), l9e(236, 146, 288, 133, f9E.mid, 2.4), l9e(288, 133, 340, 125, f9E.mid, 2.4), l9e(340, 125, 444, 114, f9E.mid, 2.4), l9e(444, 114, 600, 106, f9E.mid, 2.4),
      a9e(150, 300, 86, 318, f9E.teal, 1.6),
      t9e(154, 296, '0.1 kPa → 0.0476 — the ≈ linear start', 10.5, f9E.tealInk, 'start'),
      c9e(106, 248, 5, f9E.orange, f9E.white, 1.5),
      t9e(120, 262, '1 kPa → 0.3333', 10.5, f9E.ink, 'start', '700'),
      c9e(184, 166, 5, f9E.orange, f9E.white, 1.5),
      t9e(192, 186, '4 kPa → 0.6667', 10.5, f9E.ink, 'start', '700'),
      c9e(600, 106, 5, f9E.orange, f9E.white, 1.5),
      t9e(592, 136, '20 kPa → 0.9091', 10.5, f9E.ink, 'end', '700'),
      t9e(80, 348, '0', 10.5, f9E.tealInk), t9e(106, 348, '1', 10.5, f9E.tealInk), t9e(184, 348, '4', 10.5, f9E.tealInk), t9e(600, 348, '20', 10.5, f9E.tealInk),
      t9e(320, 384, 'low p reads ≈ linear · high p hugs the ceiling — one curve, two readings', 11.5, f9E.ink, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'Trace the curve in the figure above from left to right, and the parking lot fills before your eyes. Near the origin, the teal leader tags the pinned low-p read: 0.1 kPa → 0.0476. It rides the ≈ linear start, where the empty lot waves every car in. The first orange point, 1 kPa → 0.3333, sits where traffic has built but spaces remain. The second, 4 kPa → 0.6667, is the lot past half full — the curve is already bending. The third, 20 kPa → 0.9091, nearly touches the dashed ceiling. That ceiling is the monolayer: x/m approaches 1 and never passes it. Compare this picture with the Freundlich line of the previous figure. One bends, one never does. That contrast is not a drawing style. It is the difference between a rule that counts sites and a rule that only fits.' },
    { kind: 'heading', text: 'Why Two Crafts, Why Two Curves' },
    { kind: 'para', text: 'Now assemble the whole census. The velcro craft — physisorption — grips by faint van der Waals tugs. It is non-specific, reversible, needs no activation, stacks layer upon layer, and its extent falls as temperature rises. Its heat band is 20–40 kJ mol⁻¹. The weld craft — chemisorption — grips by true chemical bonds. It is specific, practically irreversible, may need an activation kick, fills one layer only, and its rate rises with temperature to a maximum, then falls. Its heat band is 80–240 kJ mol⁻¹. The curves inherit their crafts. A rule built for a surface with fixed sites must bend at the top. Langmuir saturates below 1. It is the natural curve for the monolayer craft. A rule built by pure curve-fitting has no sites to count. Freundlich never levels. It serves the mid-pressure stretch of any isotherm and fails at saturation.' },
    { kind: 'para', text: 'So how does a chemist choose a curve for fresh data? Run the diagnostics you have just learned. Plot log(x/m) against log p. If the points lie on a straight line of slope between 0 and 1, the Freundlich rule is honest in that range. The slope reads 1/n directly. If the same plot curls downward at high pressure, the surface has hit its sites. Switch to Langmuir. Fit K from the low-pressure linear stretch. Check the ceiling near 1. If the low-pressure data hug a straight line through the origin, that is the Langmuir ≈ linear start — K·p with the 1 forgotten. A weld surface probed at room temperature almost always shows the Langmuir shape. A soft velcro film at low coverage often fits Freundlich beautifully. Two crafts, two curves, and now you own the sorting table.' },
    { kind: 'figure', caption: 'the enthalpy ladder: the 20–40 kJ mol⁻¹ velcro band against the 80–240 kJ mol⁻¹ weld band on one depth axis', svg: fphys9E(640, 400, 'The enthalpy ladder: a depth axis in kilojoules per mole with the physisorption band 20 to 40 darkened inside a faint bar and the chemisorption band 80 to 240 dark inside a long bar, scale ticks to 250, and a verdict on the tenfold gap', [
      t9e(320, 24, 'the enthalpy ladder: pricing the two grips', 14, f9E.ink, 'middle', '700'),
      t9e(320, 66, 'physisorption: faint tug — reversible, multilayer, no activation', 10.5, f9E.tealInk),
      t9e(92, 96, 'physisorption', 10.5, f9E.tealInk, 'end'),
      b9e(100, 78, 72, 26, f9E.faint, f9E.teal),
      b9e(136, 78, 36, 26, f9E.teal, f9E.teal),
      t9e(180, 96, '20–40', 10.5, f9E.ink, 'start', '700'),
      t9e(320, 136, 'chemisorption: true bonds — specific, monolayer, needs activation', 10.5, f9E.orange),
      t9e(92, 168, 'chemisorption', 10.5, f9E.orange, 'end'),
      b9e(100, 150, 432, 26, f9E.panel2, f9E.orange),
      b9e(244, 150, 288, 26, f9E.orange, f9E.orange),
      t9e(540, 168, '80–240', 10.5, f9E.ink, 'start', '700'),
      l9e(100, 176, 100, 182, f9E.ink, 1.4), l9e(190, 176, 190, 182, f9E.ink, 1.4), l9e(280, 176, 280, 182, f9E.ink, 1.4), l9e(370, 176, 370, 182, f9E.ink, 1.4), l9e(460, 176, 460, 182, f9E.ink, 1.4), l9e(550, 176, 550, 182, f9E.ink, 1.4),
      t9e(100, 196, '0', 10.5, f9E.ink), t9e(190, 196, '50', 10.5, f9E.ink), t9e(280, 196, '100', 10.5, f9E.ink), t9e(370, 196, '150', 10.5, f9E.ink), t9e(460, 196, '200', 10.5, f9E.ink), t9e(550, 196, '250', 10.5, f9E.ink),
      t9e(320, 220, 'grip depth — magnitude of ΔH(ads) in kJ mol⁻¹ →', 11.5, f9E.ink),
      t9e(320, 244, 'the weld craft may need an activation kick before the bond bites', 10.5, f9E.ink),
      t9e(320, 262, 'velcro: extent falls as T rises · weld: rate rises to a max, then falls', 10.5, f9E.tealInk),
      b9e(60, 280, 560, 52, f9E.panel, f9E.teal, 6),
      t9e(340, 302, 'the bands are the census: 20–40 for velcro, 80–240 for weld', 12, f9E.ink, 'middle', '700'),
      t9e(340, 320, 'a tenfold depth gap is why the two crafts price differently', 11.5, f9E.tealInk),
    ]) },
    { kind: 'para', text: 'Climb the ladder in the figure above and feel the depth gap. The top bar is the velcro band. Its dark 20–40 stretch is a short stripe near the axis — a shallow well that modest warming can empty. The lower bar is the weld band: its dark 80–240 stretch runs from three times the velcro floor to six times the velcro ceiling. Between the bars sit the craft captions — activation for one, none for the other. Below the axis sit the temperature habits: the velcro extent simply falls as T rises, while the weld rate climbs to a maximum before falling. Read the ladder as the final audit tool. When an exam hands you an enthalpy of adsorption, place it on this axis first. The band it lands in names the craft, and the craft names the curve.' },
    { kind: 'para', text: 'One last look forward, and the lesson closes its loop. Lesson 9.2\u2019s black granules in the fridge run the velcro craft — non-specific, reversible, 20–40 kJ mol⁻¹ — which is why gentle warming regenerates them. The catalyst metals of lesson 9.9 will run the weld craft. Reactants must chemisorb before they can react. That is exactly why the monolayer picture and Langmuir\u2019s sites will matter there. And the isotherm you can now read is the bridge between the two worlds. It prices the surface. It names the craft. It warns you honestly where each rule stops telling the truth. Velcro and weld. Freundlich and Langmuir. Two grips, two curves, one graph-reading skill you will use for the rest of surface chemistry.' },
    { kind: 'terms', items: [
      { term: 'x/m', def: 'the mass x of gas adsorbed per mass m of adsorbent — the load per gram, the isotherm\u2019s vertical quantity' },
      { term: 'adsorption isotherm', def: 'the curve of x/m against pressure p at one fixed temperature; each temperature owns its own curve' },
      { term: 'physisorption', def: 'adsorption by weak van der Waals forces — non-specific, reversible, multilayer, no activation, band 20–40 kJ mol⁻¹, extent falls with temperature' },
      { term: 'chemisorption', def: 'adsorption by true chemical bonds — specific, practically irreversible, monolayer, may need activation, band 80–240 kJ mol⁻¹, rate rises to a max then falls' },
      { term: 'Freundlich isotherm', def: 'the empirical power rule $x/m = k\\,p^{1/n}$ with k the capacity dial and 1/n between 0 and 1; honest mid-range, fails at saturation' },
      { term: 'Freundlich factor 1/n', def: 'the fractional power and the slope of the log-log line; for n = 2 it is 0.5, and the rule reads x/m = k·√p' },
      { term: 'log form', def: 'the straight-line rewrite $\\log(x/m) = \\log k + (1/n)\\,\\log p$ — slope gives 1/n, intercept gives log k' },
      { term: 'Langmuir isotherm', def: 'the site-counting rule $x/m = Kp/(1 + Kp)$ — ≈ linear at low p where K·p is small, saturating toward 1 at high p' },
      { term: 'monolayer ceiling', def: 'the saturation value of the Langmuir curve: one full layer of bonded guests, approached but never crossed' },
    ] },
    { kind: 'table', caption: 'the two-craft census: every cell is a pinned register value from this lesson', head: ['census line', 'physisorption — the velcro craft', 'chemisorption — the weld craft'], rows: [
      ['grip type', 'weak van der Waals forces', 'true chemical bonds'],
      ['enthalpy band ΔH(ads)', '20–40 kJ mol⁻¹', '80–240 kJ mol⁻¹'],
      ['specificity', 'non-specific — any molecule welcome', 'specific — picky about its partner'],
      ['reversibility', 'reversible — warming frees the film', 'practically irreversible'],
      ['layers built', 'multilayer stack', 'monolayer only'],
      ['activation', 'none — landing is instant', 'may need an activation kick'],
      ['temperature habit', 'extent falls as T rises', 'rate rises to a max, then falls'],
      ['natural curve', 'Freundlich fits the mid range, fails at saturation', 'Langmuir — ≈ linear start, ceiling below 1'],
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L2', questions: [
        { q: 'A charcoal sample follows the Freundlich rule with k = 0.5 and n = 2. Predict x/m at 16 kPa. Then check the answer by ratio alone, against the pinned read of 1.000 at 4 kPa.',
          solution: ['Frame the rule: $x/m = k\\,p^{1/n}$ with k = 0.5 and n = 2. The power 1/n is one half, so for this sample the rule reads x/m = k·√p — a square-root climb.', 'Now, take the square root of the pressure: √16 = 4. The walk was chosen so the root is clean.', 'So, multiply: x/m = 0.5 × 4 = 2.000. The Freundlich prediction at 16 kPa is 2.000.', 'Hence, check by ratio alone: 4 kPa to 16 kPa multiplies the pressure by 4. The power ½ turns 4 into 2. So the film doubles, 1.000 → 2.000. Two roads, one answer.', 'The census holds: 2.000 at 16 kPa, twice the 1.000 held at 4 kPa. And note the shape of the climb: no ceiling appears anywhere, because a power law never flattens. Freundlich keeps climbing at every pressure you feed it.'],
          answer: 'x/m at 16 kPa = 2.000 — twice the 1.000 held at 4 kPa, by rule and by ratio',
          figures: [{ caption: 'the 16 kPa walk: k 0.5, n 2 give x/m = k·√p, so √16 = 4 and x/m = 2.000', svg: fphys9E(640, 330, 'The 16 kilopascal walk: k 0.5 and n 2 give x/m equals k times root p, root 16 is 4, x/m equals 2.000, ratio check doubling, verdict box and no-ceiling footer', [
            t9e(320, 24, 'the 16 kPa walk — Freundlich, k 0.5 · n 2', 15, f9E.ink, 'middle', '700'),
            b9e(40, 48, 560, 56, f9E.white, f9E.sep),
            t9e(320, 70, 'the pair: k = 0.5 · n = 2 → the power ½, so x/m = k·√p', 13, f9E.ink, 'middle', '700'),
            t9e(320, 90, 'Freundlich grows x/m as p to the power 1/n — with n 2 that is √p', 11.5, f9E.tealInk),
            a9e(320, 104, 320, 116, f9E.amber, 2.2),
            b9e(40, 116, 560, 56, f9E.white, f9E.sep),
            t9e(320, 138, 'at p 16: √16 = 4 → x/m = 0.5 × 4 = 2.000', 13, f9E.ink, 'middle', '700'),
            t9e(320, 158, 'the pinned reads: 1.000 at 4 kPa and 1.500 at 9 kPa', 11.5, f9E.tealInk),
            a9e(320, 172, 320, 184, f9E.amber, 2.2),
            b9e(40, 184, 560, 56, f9E.white, f9E.sep),
            t9e(320, 206, 'ratio check: p ×4 lifts x/m ×2 — 2.000 is twice 1.000', 13, f9E.ink, 'middle', '700'),
            t9e(320, 226, 'power ½: (16 ÷ 4) to the power ½ = 2 — doubling, not quadrupling', 11.5, f9E.tealInk),
            b9e(40, 240, 560, 56, f9E.panel, f9E.teal, 6),
            t9e(320, 262, 'x/m at 16 kPa = 2.000 — Freundlich, k 0.5, n 2', 14, f9E.ink, 'middle', '700'),
            t9e(320, 282, 'the log line log(x/m) = log k + 0.5·log p predicts the same 2.000', 12, f9E.tealInk),
            t9e(320, 316, 'no saturation bend here — Freundlich keeps climbing', 12, f9E.ink),
          ]) }] },
        { q: 'Use the ratio rule alone, no square roots. The sample of Exercise 1 holds x/m = 1.000 at 4 kPa. Predict its x/m at 9 kPa. Then confirm with the full rule.',
          solution: ['Start from the pinned read: x/m = 1.000 at p = 4 kPa, on the same k = 0.5, n = 2 surface.', 'Now, scale the pressure: 9 ÷ 4 = 2.25. The power is ½, so the film scales by 2.25 to the power ½ — which is 1.5.', 'So, lift the read: 1.000 × 1.5 = 1.500. The prediction is 1.500 at 9 kPa.', 'Hence, confirm with the full rule: x/m = 0.5 × √9 = 0.5 × 3 = 1.500. The ratio road and the formula road land on the same number.', 'The ratio 1.500 ÷ 1.000 = 1.5 is the pinned census for this pressure pair: tripling-ish pressure, gentle half-again film. Sub-linear growth, exactly as the power ½ promised.'],
          answer: 'x/m at 9 kPa = 1.500 — the ratio 1.5 over the 4 kPa read, confirmed by 0.5 × √9' },
        { q: 'The log-log line of this sample passes through (log 4, log 1.000) and (log 9, log 1.500). Read the slope, name n, and predict x/m at 16 kPa from the line alone.',
          solution: ['Write the line: $\\log(x/m) = \\log k + (1/n)\\,\\log p$. Its slope is the Freundlich factor 1/n — that is the whole log trick.', 'Now, take the rise between the two points: log 1.500 − log 1.000 = 0.176 − 0 = 0.176.', 'So, take the run: log 9 − log 4 = 0.954 − 0.602 = 0.352. Slope = 0.176 ÷ 0.352 = 0.5, so 1/n = 0.5 and n = 2 — the sample\u2019s own dial, read off the graph.', 'Hence, climb to 16 kPa on the line: log(x/m) = 0 + 0.5 × 0.602 = 0.301. Undo the log: 10 to the power 0.301 is 2.000.', 'The line alone returned the same 2.000 as Exercise 1\u2019s direct walk: rule, ratio and log-log line all agree. One warning rides along — this line never bends, so near saturation the real data will fall below it.'],
          answer: 'slope 0.5 → n = 2 · log(x/m) at 16 kPa = 0.301 → x/m = 2.000 from the line' },
      ] },
      { level: 'L4', questions: [
        { q: 'A metal surface follows the Langmuir rule with K = 0.5 kPa⁻¹. Compute x/m at 1 kPa and at 4 kPa. State what the near-doubling of the read tells you about the denominator.',
          solution: ['Frame the rule: $x/m = Kp/(1 + Kp)$ with K = 0.5 kPa⁻¹ — the site-counting curve with its ceiling at 1.', 'Now, at 1 kPa: Kp = 0.5 × 1 = 0.5, so x/m = 0.5 ÷ 1.5 = 0.3333. The lot is a third full.', 'So, at 4 kPa: Kp = 0.5 × 4 = 2, so x/m = 2 ÷ 3 = 0.6667. That is almost exactly double the 1 kPa read.', 'Hence, read the trend honestly: quadrupling the pressure did not quadruple the read. The denominator 1 + Kp grows with p — from 1.5 to 3 — and that growth is the curve bending toward the monolayer ceiling.', 'Census: 0.3333 at 1 kPa and 0.6667 at 4 kPa, both pinned reads. The linear shortcut K·p is already drifting from the truth: K·p at 4 kPa would say 2, but the ceiling caps the read at 0.6667.'],
          answer: 'x/m = 0.3333 at 1 kPa · x/m = 0.6667 at 4 kPa — the denominator bending the curve toward the ceiling' },
        { q: 'The same surface (K = 0.5 kPa⁻¹) is probed at 0.1 kPa. Compute the exact read and compare it with the ≈ linear shortcut K·p. Then explain why the shortcut works here but fails at 20 kPa.',
          solution: ['Set the scene: p = 0.1 kPa is the deep low-pressure zone, where the parking lot is nearly empty.', 'Now, run the rule exactly: K·p = 0.5 × 0.1 = 0.05. So x/m = 0.05 ÷ 1.05 = 0.0476.', 'So, compare with the shortcut: the ≈ linear read says x/m ≈ K·p = 0.05. The exact 0.0476 sits a few percent below it — the shortcut is honest here because 1 + K·p ≈ 1 when K·p is small.', 'Hence, test the shortcut where it dies: at 20 kPa, K·p = 10, and the shortcut would predict a read of 10. That is nonsense past the ceiling. The exact rule gives 10 ÷ 11 = 0.9091. The shortcut only works while K·p stays small.', 'The census: 0.0476 at 0.1 kPa is the pinned ≈ linear read. The curve starts as a straight line of slope K, then bends to saturate below 1. Linear low, bending high: the Langmuir signature in one walk.'],
          answer: 'x/m at 0.1 kPa = 0.0476 · the shortcut K·p = 0.05 works low and dies high (20 kPa → 0.9091, not 10)',
          figures: [{ caption: 'the low-p read: K 0.5 at 0.1 kPa gives exactly 0.0476 against the ≈ linear shortcut 0.05', svg: fphys9E(640, 330, 'The low pressure read: K 0.5 at 0.1 kilopascal gives K p 0.05, exact read 0.05 divided by 1.05 is 0.0476, shortcut works low, at 20 kilopascals exact 0.9091 near the ceiling, verdict and footer', [
            t9e(320, 24, 'the low-p read — Langmuir, K 0.5 kPa⁻¹', 15, f9E.ink, 'middle', '700'),
            b9e(40, 48, 560, 56, f9E.white, f9E.sep),
            t9e(320, 70, 'the probe: p = 0.1 kPa → K·p = 0.5 × 0.1 = 0.05', 13, f9E.ink, 'middle', '700'),
            t9e(320, 90, 'denominator 1 + K·p = 1.05 — barely more than 1 at low p', 11.5, f9E.tealInk),
            a9e(320, 104, 320, 116, f9E.amber, 2.2),
            b9e(40, 116, 560, 56, f9E.white, f9E.sep),
            t9e(320, 138, 'exact: x/m = 0.05 ÷ 1.05 = 0.0476', 13, f9E.ink, 'middle', '700'),
            t9e(320, 158, 'shortcut: ≈ K·p = 0.05 — the pinned ≈ linear low-p read', 11.5, f9E.tealInk),
            a9e(320, 172, 320, 184, f9E.amber, 2.2),
            b9e(40, 184, 560, 56, f9E.white, f9E.sep),
            t9e(320, 206, 'contrast at 20 kPa: exact read 10 ÷ 11 = 0.9091 — near the ceiling 1', 13, f9E.ink, 'middle', '700'),
            t9e(320, 226, 'the shortcut dies at high p: K·p = 10 is not small, and 1 + K·p is not ≈ 1', 11.5, f9E.tealInk),
            b9e(40, 240, 560, 56, f9E.panel, f9E.teal, 6),
            t9e(320, 262, 'x/m at 0.1 kPa = 0.0476 — the curve starts ≈ linear', 14, f9E.ink, 'middle', '700'),
            t9e(320, 282, 'kPa⁻¹ is K\u2019s unit: grip counted per kPa of pressure', 12, f9E.tealInk),
            t9e(320, 316, 'Langmuir saturates below 1 — Freundlich never does', 12, f9E.ink),
          ]) }] },
        { q: 'At 20 kPa the Langmuir surface of Exercise 5 reads 0.9091. Explain what happens as the pressure rises further. Then explain why the Freundlich rule with k = 0.5, n = 2 would disgrace itself on the same data.',
          solution: ['Read the ceiling first: the monolayer picture allows x/m to approach 1 and never pass it. At 20 kPa the read is already 0.9091 — the lot is nine-tenths full.', 'Now, push the pressure: at p = 40 kPa, K·p = 20, and x/m = 20 ÷ 21 = 0.9524. Closer to the ceiling, still below it. At 100 kPa, K·p = 50 and the read is 50 ÷ 51 = 0.9804. The curve hugs the ceiling.', 'So, run the Freundlich rival on the same data. With k = 0.5, n = 2 it reads 0.5 × √40 = 3.162 at 40 kPa — far past the ceiling of 1. At 100 kPa it claims 5. A rule with no sites cannot know the lot is full.', 'Hence, the verdict: Langmuir saturates below 1 because the monolayer counts sites. Freundlich has no ceiling. It overshoots wildly at high pressure and is trusted only over the middle range.', 'The census closes the lesson: two crafts, two curves. The weld craft\u2019s monolayer demands the Langmuir bend. The curve-fit of Freundlich serves the mid-range and hands over when the ceiling appears.'],
          answer: 'Langmuir saturates below 1 (0.9091 at 20 kPa → 0.9524 at 40 kPa) · Freundlich overshoots (3.162 at 40 kPa) and never bends' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check Yourself', items: [
      { q: 'A film on a charcoal surface peels off completely when you warm it a little. Which craft is running, and why?',
        options: [
          'physisorption — the velcro craft: a weak, reversible van der Waals grip inside the 20–40 kJ mol⁻¹ band',
          'chemisorption — the weld craft, because only the strongest grips can ever be reversed by warming',
          'absorption, because a film that leaves must have been soaked inside the bulk all along',
          'desorption gone wrong — a film that peels off proves the surface never truly held anything',
          'a multilayer Langmuir film, since Langmuir curves always reverse when warmed',
        ],
        answer: 0,
        explain: 'Option A is the pinned census: physisorption is weak, reversible, van der Waals, band 20–40 kJ mol⁻¹ — so mild warming frees the film. Option B is backwards: the weld craft\u2019s deep 80–240 grips are practically irreversible, the opposite of peeling. Option C confuses the surface film with bulk soaking — absorption is the sponge\u2019s trick, not this film\u2019s. Option D denies the real hold physisorption provides; a reversible grip is still a grip. Option E misuses Langmuir, which is an isotherm rule, not a film type, and never promises reversal on warming.' },
      { q: 'A Freundlich plot of log(x/m) against log p is a straight line of slope 0.5. What is n?',
        options: [
          '0.25',
          '1',
          '2',
          '4',
          'n cannot be recovered from the slope at all',
        ],
        answer: 2,
        explain: 'Option C is the pinned algebra: the log trick gives slope = 1/n, so 1/n = 0.5 and n = 2. Option A squares the confusion, treating the slope as 1 over n squared. Option B reads the slope as n itself, swapping the fraction. Option D inverts the relationship, as if n = 1/slope with the roles flipped. Option E gives up too early. Recovering 1/n from the slope is precisely why the log trick exists, and it works for every Freundlich line.' },
      { q: 'For K = 0.5 kPa⁻¹ the Langmuir read at 20 kPa is 0.9091. What happens as the pressure climbs further?',
        options: [
          'x/m keeps growing without limit, following the Freundlich climb',
          'x/m falls back down toward the low-pressure value 0.0476',
          'the curve hands over to the Freundlich log-log straight line',
          'x/m flattens toward the monolayer ceiling of 1 — the sites run out',
          'the ceiling itself rises with pressure, so no flattening ever appears',
        ],
        answer: 3,
        explain: 'Option D is the pinned behaviour: Langmuir saturates below 1 as the sites fill — at 20 kPa the read 0.9091 already hugs the ceiling. Option A is Freundlich\u2019s failure mode, not Langmuir\u2019s truth. Option B invents a reversal the rule never makes; the read only approaches 1. Option C confuses two separate models that describe different regimes. Option E breaks the monolayer picture — the ceiling is the fixed count of bonding sites in one layer, so it cannot rise with pressure.' },
      { q: 'Which census line matches physisorption, the velcro craft?',
        options: [
          'chemical bonds, specific, monolayer, ΔH band 80–240 kJ mol⁻¹',
          'ΔH band 80–240 kJ mol⁻¹, needs activation, practically irreversible',
          'weak van der Waals grip, non-specific, multilayer, ΔH band 20–40 kJ mol⁻¹',
          'a weak grip that is nevertheless chemically specific to one partner',
          'ΔH band 240 kJ mol⁻¹, covalent bonding, multilayer stacking',
        ],
        answer: 2,
        explain: 'Option C is the pinned band: physisorption grips by weak van der Waals forces, is non-specific, stacks multilayers, and sits at 20–40 kJ mol⁻¹. Options A and B describe the weld craft — bonds, specificity, activation and the 80–240 band. Option D mixes the crafts: specificity belongs to chemical bonding, never to the universal faint tug. Option E doubles the band to 240, adds covalent bonding, yet keeps multilayer stacking — a chimera, since bonded monolayers cannot stack chemically.' },
      { q: 'At very low pressure, what does the Langmuir curve do?',
        options: [
          'jumps straight up to the monolayer ceiling',
          'follows the Freundlich log-log line of slope 0.5',
          'becomes exactly flat, as if the surface were saturated already',
          'switches over to chemisorption and releases no heat',
          'runs ≈ linear in p — at 0.1 kPa with K 0.5 kPa⁻¹ it reads 0.0476, close to the shortcut K·p = 0.05',
        ],
        answer: 4,
        explain: 'Option E is the pinned low-p read: when K·p is small, the denominator 1 + K·p ≈ 1, so x/m ≈ K·p. That is exactly linear — our surface reads 0.0476 against the 0.05 shortcut. Option A skips the whole empty-lot regime and lands at the ceiling. Option B borrows the Freundlich signature, a different rule\u2019s line. Option C claims saturation where nearly every site is still free. Option D invents a model switch and contradicts the exothermic census — every adsorption releases heat.' },
    ] },
  ],
}

export const lessonFphys906: Lesson = {
  id: 'pchem-emulsions-surfactants-micelles',
  number: '9.6',
  title: 'Emulsions, Surfactants and Micelles',
  concepts: [
    'emulsions: liquid-in-liquid colloids — fine droplets of one liquid held inside another by an emulsifier coat',
    'the two families: oil in water (milk, vanishing cream, mayonnaise) against water in oil (butter, cold cream)',
    'why naked droplets split: coalescence at the skins, and why an emulsifier coat (protein, gum, soap) saves them',
    'the surfactant: a two-faced molecule — hydrophobic tail C₁₇H₃₅– and hydrophilic head –COO⁻Na⁺ on one body',
    'soap = sodium stearate C₁₇H₃₅COO⁻Na⁺, the classic two-faced emulsifier and associated colloid',
    'micelles above the CMC: tails packed in, heads facing out, grease riding the core',
    'cleansing = emulsification — grease smuggled out in micelle cores and swept away by the rinse',
    'demulsification: heating, freezing or centrifuging breaks the coats and splits the emulsion',
  ],
  objectives: [
    'Sort any everyday emulsion into o/w or w/o by naming which liquid forms the droplets and which liquid is the sea.',
    'Draw the two faces of a soap molecule — the hydrophobic tail C₁₇H₃₅– and the hydrophilic head –COO⁻Na⁺ — and say which end dives into grease.',
    'Explain why a shaken oil-and-vinegar dressing splits while mayonnaise holds, using the emulsifier coat and coalescence.',
    'Describe a micelle above the CMC — tails in, heads out, grease in the core — and state what changes at the threshold.',
    'Walk the full cleansing sequence from greasy plate to rinse, and list three ways to demulsify an emulsion on purpose.',
  ],
  prerequisites: ['pchem-colloid-census'],
  sources: ['ncert-class-12-surface-chemistry', 'openstax-chemistry-2e', 'libretexts-vdw-a8'],
  blocks: [
    { kind: 'para', text: 'Shake the oil-and-vinegar bottle on your kitchen shelf. For one shining moment the dressing turns milky and uniform. Then, minute by minute, the magic quits. Fat amber beads gather. The bottle forgets its shake and settles into two stubborn layers. Oil caps the top. Vinegar pools below. You have just watched a whole chapter of chemistry fail inside a bottle. Now look around your breakfast table. Milk is mostly water and mostly fat — yet it never splits. Mayonnaise holds oil and vinegar together and refuses to part them. Butter is fat that traps water and stays creamy. Cold cream seals water inside oil and spreads it on skin. These foods do the very thing the dressing bottle cannot do. This lesson explains their trick. You will meet the emulsion — a liquid carried in tiny drops inside another liquid. You will meet the emulsifier — the coat-maker that keeps the guest from escaping. And you will meet soap, the two-faced molecule that turns the trick into the cleanest thing in your house.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-9-6-soap.webp', alt: 'a bar of simple pale soap beside a sink of white suds, the everyday two-faced molecule that turns greasy plates into rinseable micelle cargo', caption: 'simple soap: the two-faced emulsifier that turns grease into rinseable cargo' },
    { kind: 'para', text: 'The soap bar pictured above is the hero of this lesson. Plain soap does what the bottle cannot: it convinces oil and water to share a home. Lesson 9.3 already met soap once. There it played the associated colloid — tiny clusters that appear only past a threshold. Now soap takes the lead role. Here is the road ahead. Section one names the two directions an emulsion can face: oil in water, and water in oil. Section two explains why naked droplets split, and who saves them. Section three dissects the two-faced surfactant, right down to sodium stearate itself. Section four builds the micelle and its CMC threshold. Section five walks the cleansing action, dish by dish. Section six shows how to break an emulsion on purpose. Section seven tours your kitchen and bathroom, where every idea goes to work. Keep the shaken bottle in your mind. Each section answers one question about it: why did it split, and what would have saved it?' },
    { kind: 'callout', tone: 'insight', title: 'Why emulsions run your day', text: 'You have eaten an emulsion today, washed with one, and smoothed one on your skin. Milk, mayonnaise and homogenised cream carry fat to you through water. Soap and detergent carry grease away from you through water. Cold cream carries water to your skin through oil. Butter carries milk\u2019s water inside fat. Industry plays the same game. Paints are emulsions. Many medicines are emulsions. Even the dairy\u2019s homogeniser is only a disciplined shaker with a plan. The emulsifier is the quiet hero in every case. This lesson hands you the census of the whole family: who surrounds whom, who keeps the peace, who breaks it, and how the two-faced soap molecule earns its keep in every sink on earth.' },
    { kind: 'heading', text: 'Two Directions: Oil in Water, Water in Oil' },
    { kind: 'para', text: 'Start with the picture of the shaken bottle. Tiny oil beads float for a moment in the vinegar. That scattered crowd is the seed of every emulsion. An EMULSION is a colloid in which one liquid spreads as fine droplets through another liquid. Two words describe the cast. The DISPERSED PHASE is the liquid that becomes the droplets — the inside guest. The DISPERSION MEDIUM is the liquid that spreads those droplets — the outside sea. Lesson 9.3 gave you both names for every colloid; here they finally earn their keep. So every emulsion answers one question first: which liquid is the guest, and which liquid is the sea? There are only two honest answers. The two answers name the two families.' },
    { kind: 'para', text: 'The first family is OIL IN WATER, written o/w. Here oil is the guest. Tiny oil droplets drift through a water sea. Milk is the everyday star: fat droplets spread through watery milk. Vanishing cream is a cosmetic member: it spreads on skin and seems to disappear, because its water sea simply rinses away. Mayonnaise is the kitchen member: oil droplets held in a vinegar-and-egg sea. The second family is WATER IN OIL, written w/o. The seats have swapped. Now water is the guest, sealed as droplets inside an oil sea. Butter is the classic: milk\u2019s own water trapped inside fat. Cold cream is the cosmetic member: it feels greasy and stays put, because the oil sea clings to skin. Same two liquids, same tiny droplets — only the seating has changed.' },
    { kind: 'para', text: 'Pause on one tiny detail: the milky look. A true solution, like sugar in tea, stays clear — its guests are single molecules, far too small to disturb light. An emulsion looks milky because its droplets are far bigger than molecules. Each bead packs thousands upon thousands of molecules, and that crowd scatters light. Lesson 9.3 named this the Tyndall effect — a beam of light leaves a visible path through a colloid. Shine a torch through milk and the beam glows inside the glass. That glow is your proof of droplets. It separates every emulsion from every solution at a glance. Solutions are clear. Emulsions are milky.' },
    { kind: 'callout', tone: 'definition', title: 'Emulsion', text: 'An emulsion is a liquid-in-liquid colloid: fine droplets of one liquid, called the dispersed phase, spread through another liquid, called the dispersion medium, and stabilised by a small amount of a third substance called an emulsifier. Shaking alone cannot keep the two liquids mixed. Without the emulsifier coat, the droplets merge and the liquids separate again. Emulsions face two directions: oil in water (o/w) and water in oil (w/o). In five-year-old words: an emulsion is a snow-globe of oil. Tiny oil beads float around inside water instead of pooling into one cap. A special coat-maker hugs every bead so the beads cannot hug each other and grow.' },
    { kind: 'para', text: 'Test the two families against your own kitchen, because the test is the whole skill. Does the food rinse away with water? Then water is the sea, and you hold an o/w emulsion. Does it need soap to wash off? Then oil is the sea, and you hold a w/o emulsion. The mirror map below lays both families side by side. Look left and see oil beads drifting in a pale water sea, with milk, vanishing cream and mayonnaise pill-named as the members. Look right and see water beads sealed in a rich oil sea, with butter and cold cream as the members. Keep this mirror in your pocket. The table near the end of the lesson will audit it cell by cell.' },
    { kind: 'figure', caption: 'the two-directions mirror: oil droplets floating in a water sea against water droplets sealed in an oil sea, each family with its everyday members named', svg: fphys9F(680, 400, 'The two directions mirror: left panel oil in water with amber oil droplets floating in an ice water sea labelled milk, vanishing cream and mayonnaise; right panel water in oil with blue water droplets sealed in a cream oil sea labelled butter and cold cream; banner states who surrounds whom decides the family', [
      t9f(340, 24, 'the two directions of one emulsion', 15, f9F.ink, 'middle', '700'),
      b9f(24, 44, 306, 300, f9F.white, f9F.teal),
      t9f(177, 66, 'oil in water — the o/w family', 12.5, f9F.tealInk, 'middle', '700'),
      t9f(177, 84, 'droplets: oil · sea: water', 10.5, f9F.ink),
      b9f(36, 96, 282, 180, f9F.ice, f9F.faint),
      c9f(76, 132, 13, f9F.sep, f9F.amber, 1.6), c9f(126, 150, 13, f9F.sep, f9F.amber, 1.6), c9f(176, 128, 13, f9F.sep, f9F.amber, 1.6), c9f(226, 150, 13, f9F.sep, f9F.amber, 1.6), c9f(276, 132, 13, f9F.sep, f9F.amber, 1.6),
      c9f(96, 192, 13, f9F.sep, f9F.amber, 1.6), c9f(146, 210, 13, f9F.sep, f9F.amber, 1.6), c9f(196, 190, 13, f9F.sep, f9F.amber, 1.6), c9f(246, 214, 13, f9F.sep, f9F.amber, 1.6),
      c9f(76, 244, 13, f9F.sep, f9F.amber, 1.6), c9f(136, 248, 13, f9F.sep, f9F.amber, 1.6), c9f(196, 246, 13, f9F.sep, f9F.amber, 1.6), c9f(256, 244, 13, f9F.sep, f9F.amber, 1.6),
      t9f(177, 294, 'oil droplets float in a water sea', 10.5, f9F.tealInk),
      b9f(44, 302, 266, 26, f9F.panel, f9F.teal, 4),
      t9f(177, 319, 'milk · vanishing cream · mayonnaise', 10.5, f9F.ink, 'middle', '600'),
      b9f(350, 44, 306, 300, f9F.white, f9F.orange),
      t9f(503, 66, 'water in oil — the w/o family', 12.5, f9F.orange, 'middle', '700'),
      t9f(503, 84, 'droplets: water · sea: oil', 10.5, f9F.ink),
      b9f(362, 96, 282, 180, f9F.panel2, f9F.sep),
      c9f(402, 132, 13, f9F.ice, f9F.mid, 1.6), c9f(452, 150, 13, f9F.ice, f9F.mid, 1.6), c9f(502, 128, 13, f9F.ice, f9F.mid, 1.6), c9f(552, 150, 13, f9F.ice, f9F.mid, 1.6), c9f(602, 132, 13, f9F.ice, f9F.mid, 1.6),
      c9f(422, 192, 13, f9F.ice, f9F.mid, 1.6), c9f(472, 210, 13, f9F.ice, f9F.mid, 1.6), c9f(522, 190, 13, f9F.ice, f9F.mid, 1.6), c9f(572, 214, 13, f9F.ice, f9F.mid, 1.6),
      c9f(402, 244, 13, f9F.ice, f9F.mid, 1.6), c9f(462, 248, 13, f9F.ice, f9F.mid, 1.6), c9f(522, 246, 13, f9F.ice, f9F.mid, 1.6), c9f(582, 244, 13, f9F.ice, f9F.mid, 1.6),
      t9f(503, 294, 'water droplets drift in an oil sea', 10.5, f9F.orange),
      b9f(370, 302, 266, 26, f9F.panel, f9F.orange, 4),
      t9f(503, 319, 'butter · cold cream', 10.5, f9F.ink, 'middle', '600'),
      b9f(24, 352, 632, 32, f9F.panel, f9F.sep),
      t9f(340, 372, 'one shake, two outcomes — who surrounds whom decides the family', 12, f9F.ink, 'middle', '700'),
    ]) },
    { kind: 'heading', text: 'Why They Split — and Who Saves Them' },
    { kind: 'para', text: 'Return to the bottle and ask the honest question. Why must the dressing split? The answer lives at the droplet\u2019s skin. Making droplets costs surface area, and lesson 9.8 will price that cost as surface tension. Here you need only the consequence. A crowd of naked droplets wants to shrink. Whenever two droplets touch, their oily skins can join, and two beads become one bigger bead. Chemists call the merger COALESCENCE — droplets fusing like raindrops on a window pane. Big drops rise faster than small ones. So the merged crowd races upward, collects, and becomes the oil cap again. Shaking built a crowd. Merging tore it down. The bottle always wins the long game.' },
    { kind: 'para', text: 'Now let somebody save the droplets. The saviour is the EMULSIFIER — a third substance added in small amount that wraps each droplet in a protective coat. The coat does two jobs at once. It stands between the oily skins, so two droplets cannot merge when they touch. And it carries a charged, water-loving face outward, so the droplets even repel each other slightly. Lesson 9.3\u2019s charge story returns here: charged coats keep colloid guests apart. Nature and the grocer supply emulsifiers everywhere. PROTEINS, like the egg in mayonnaise, wrap droplets in a soft shield. GUMS, like the acacia gum of old pharmacies, thicken the sea and slow every collision. SOAP, our hero, coats droplets with its charged heads. A coat, not a shake, is what makes an emulsion last.' },
    { kind: 'para', text: 'Notice what the emulsifier changes, and what it does not. It does not make oil and water love each other. Nothing can do that. It makes peace possible by stationing a peacemaker at every boundary. That is why the mayonnaise jar sits stable for months while your dressing bottle splits in minutes. The mayonnaise carries a full coat of egg protein around every oil bead. The dressing carries no coat at all. Even a coated emulsion is a quiet truce, not a marriage. Heat it, freeze it, or spin it hard, and the coat fails — you will meet those breakers in section six. For now, hold one census line. No coat, no emulsion.' },
    { kind: 'callout', tone: 'definition', title: 'Emulsifier (the surfactant)', text: 'An emulsifier is a stabiliser added to an emulsion in small amount; it coats each droplet and prevents the droplets from coalescing, keeping the emulsion stable. Common emulsifiers include proteins, gums and soaps. Most emulsifiers are surfactants — surface-active molecules carrying a water-fearing tail and a water-loving head. The tail turns into the droplet; the head faces the outside liquid. In five-year-old words: an emulsifier is a tiny raincoat for every droplet. Oil beads and water beads cannot hold hands through a raincoat. Each bead wears its own coat, so nobody merges, and the mixture stays mixed.' },
    { kind: 'heading', text: 'The Two-Faced Surfactant' },
    { kind: 'para', text: 'Open the emulsifier\u2019s coat and look at one molecule. A SURFACTANT — the word squashes surface-active agent — is a molecule with two opposite faces on one body. Face one is the HYDROPHOBIC TAIL. Hydro- means water; -phobic means fearing. The tail is a long hydrocarbon chain, built of carbon and hydrogen, and it behaves exactly like the oil it resembles. It hides from water and hugs grease. Face two is the HYDROPHILIC HEAD. -Philic means loving. The head carries an electric charge, and charged things dissolve happily in water. So the head loves water and turns toward it. One molecule, two faces, two loyalties. Picture a two-faced matchstick: dip one end in wax and it clings to grease; dip the other end in honey and it clings to water. Soap is that matchstick.' },
    { kind: 'para', text: 'Name the real molecule now, because the exam will. Soap is SODIUM STEARATE, written C₁₇H₃₅COO⁻Na⁺. Read it in halves. The tail half is C₁₇H₃₅–: a chain of seventeen carbon atoms draped with hydrogens — a long oily rope. The head half is –COO⁻Na⁺: a charged carboxylate group holding its sodium partner. The tail is hydrophobic. The head is hydrophilic. There they are, the two faces, drawn on the anatomy figure below. The figure sets one molecule between its two homes. To the left sits the water side, where only the round head can live. To the right sits the grease side, where only the rope-like tail can sink. Every washing story in section five is this one molecule choosing where each face should go.' },
    { kind: 'figure', caption: 'the anatomy of a surfactant: soap drawn as a round hydrophilic head of –COO⁻Na⁺ joined to a zig-zag hydrophobic tail of C₁₇H₃₅, with the water side and the grease side marked', svg: fphys9F(680, 360, 'The anatomy of a surfactant: one soap molecule with a round hydrophilic head COO minus Na plus on the water side and a zig-zag hydrophobic tail C17H35 diving to the grease side, captions naming each half, banner naming sodium stearate and the two-faced matchstick', [
      t9f(340, 24, 'the two-faced soap molecule', 15, f9F.ink, 'middle', '700'),
      t9f(170, 102, 'the head turns to the water', 10.5, f9F.tealInk),
      a9f(170, 110, 170, 120, f9F.tealInk, 2),
      b9f(30, 140, 72, 56, f9F.ice, f9F.tealInk, 6),
      t9f(66, 162, 'water', 11.5, f9F.tealInk, 'middle', '700'),
      t9f(66, 178, 'side', 11.5, f9F.tealInk, 'middle', '700'),
      c9f(170, 168, 42, f9F.white, f9F.tealInk, 2.5),
      t9f(170, 173, '–COO⁻Na⁺', 11.5, f9F.tealInk, 'middle', '700'),
      l9f(212, 168, 238, 146, f9F.amber, 6), l9f(238, 146, 264, 190, f9F.amber, 6), l9f(264, 190, 290, 146, f9F.amber, 6), l9f(290, 146, 316, 190, f9F.amber, 6), l9f(316, 190, 342, 146, f9F.amber, 6), l9f(342, 146, 368, 190, f9F.amber, 6), l9f(368, 190, 394, 146, f9F.amber, 6), l9f(394, 146, 420, 190, f9F.amber, 6), l9f(420, 190, 446, 146, f9F.amber, 6), l9f(446, 146, 468, 168, f9F.amber, 6), l9f(468, 168, 480, 168, f9F.amber, 6),
      b9f(516, 140, 134, 56, f9F.panel2, f9F.amber, 6),
      t9f(583, 162, 'grease', 11.5, f9F.amber, 'middle', '700'),
      t9f(583, 178, 'side', 11.5, f9F.amber, 'middle', '700'),
      t9f(170, 238, 'hydrophilic head', 12, f9F.tealInk, 'middle', '700'),
      t9f(170, 256, 'loves water', 10.5, f9F.ink),
      t9f(330, 238, 'hydrophobic tail C₁₇H₃₅', 12, f9F.amber, 'middle', '700'),
      t9f(330, 256, 'hides from water · dives into grease', 10.5, f9F.ink),
      t9f(583, 230, 'the tail end seeks grease', 10.5, f9F.amber),
      b9f(24, 290, 632, 44, f9F.panel, f9F.sep),
      t9f(340, 308, 'soap = sodium stearate C₁₇H₃₅COO⁻Na⁺ — the classic two-faced molecule', 11.5, f9F.ink, 'middle', '700'),
      t9f(340, 326, 'one end waxed for grease, one end honeyed for water — a two-faced matchstick', 10.5, f9F.tealInk),
    ]) },
    { kind: 'para', text: 'Why does nature build such a two-faced molecule at all? Because oil and water refuse each other, somebody must touch both at once. Only a molecule with two faces can bridge them. Stand a surfactant at an oil-water boundary and watch the seats. Tails burrow into the oil face. Heads stand in the water face. The boundary, which once repelled both liquids, is now crowded with go-betweens. This is the surface activity that named the molecule: it works at surfaces. In an emulsion, the same seats appear on every droplet. On a grease patch, the same seats appear on the dirt. And in the next section, when the water grows crowded and no boundary is left to stand on, the two faces invent the micelle.' },
    { kind: 'heading', text: 'Micelles above the CMC' },
    { kind: 'para', text: 'Drop a pinch of soap into clean water and watch the molecules swim. Each one floats alone: head proud in the water, tail nervously curled away from it. Dilute soap behaves like a solution of solo swimmers. Now keep adding soap. The water grows crowded with tails that hate being wet. Past a certain amount, the tails refuse to swim alone any longer. Dozens of molecules fold together into a ball: all tails packed in the middle, out of the water\u2019s reach, and all heads lined on the outside, greeting the water. The ball is the MICELLE. Lesson 9.3 named this behaviour the associated colloid. Now you can watch the association happen.' },
    { kind: 'para', text: 'Give the threshold its name, because it governs all soap work. The CRITICAL MICELLE CONCENTRATION, always shortened to CMC, is the narrow concentration above which micelles begin to form. Below the CMC, added soap dissolves as separate ions and molecules — solo swimmers, no clubs. Above the CMC, extra soap does not linger solo; it joins clubs. The water now holds micelles. Think of a party guest threshold. Invite a few friends and everyone stands alone against the walls. Invite enough and groups form that talk to themselves. The CMC is the invitation count at which the first group closes. Nothing dramatic happens to the water. What changes is the soap\u2019s social plan — and, as section five shows, its cleaning power.' },
    { kind: 'callout', tone: 'definition', title: 'Micelle', text: 'A micelle is an aggregate of surfactant molecules that forms in a liquid above the critical micelle concentration (CMC): the hydrophobic tails cluster in the interior, away from water, while the hydrophilic heads line the surface, facing the water. Grease or oil can be trapped in the tail-filled core. In five-year-old words: a micelle is a sleepover ball of soap molecules. All the oily tails hide inside, like friends under one blanket. All the water-loving heads hold hands on the outside. Anything greasy nearby gets pulled into the middle and carried like luggage.' },
    { kind: 'para', text: 'The cross-section figure below shows the finished club. Study its three zones from outside in. The rim is a ring of hydrophilic heads, every one of them touching the surrounding water. Inside the rim, dozens of hydrophobic tails point inward, packed like a hedgehog\u2019s spines turned around. And in the very centre sits the micelle\u2019s prize: a pocket that behaves like oil. Grease settles into that pocket the way sugar settles into tea. The figure also banks the CMC switch at its side, with solo swimmers on one card and formed clubs on the other. Memorise the shape — tails in, heads out — because the cleansing walk in the next section is nothing but this shape built around your dinner dirt.' },
    { kind: 'figure', caption: 'the micelle in cross-section: hydrophilic heads facing the water, hydrophobic tails packed inward, a grease drop riding the core, with the CMC switch card beside it', svg: fphys9F(680, 408, 'The micelle in cross section: a water field holding the club with sixteen hydrophilic heads ringed outside sixteen inward tails around a grease core, annotation cards naming tails hide inside, grease rides the core and the CMC switch, banner tails in heads out', [
      t9f(340, 24, 'the micelle — the soap club above the CMC', 15, f9F.ink, 'middle', '700'),
      b9f(40, 52, 356, 300, f9F.ice, f9F.faint),
      t9f(218, 74, 'every tail hides from the water', 10.5, f9F.tealInk),
      c9f(314, 206, 12, f9F.white, f9F.tealInk, 1.6), c9f(302.7, 242.7, 12, f9F.white, f9F.tealInk, 1.6), c9f(281.9, 273.9, 12, f9F.white, f9F.tealInk, 1.6), c9f(251, 294.7, 12, f9F.white, f9F.tealInk, 1.6), c9f(218, 302, 12, f9F.white, f9F.tealInk, 1.6), c9f(185, 294.7, 12, f9F.white, f9F.tealInk, 1.6), c9f(154.1, 273.9, 12, f9F.white, f9F.tealInk, 1.6), c9f(133.3, 242.7, 12, f9F.white, f9F.tealInk, 1.6), c9f(122, 206, 12, f9F.white, f9F.tealInk, 1.6), c9f(133.3, 169.3, 12, f9F.white, f9F.tealInk, 1.6), c9f(154.1, 138.1, 12, f9F.white, f9F.tealInk, 1.6), c9f(185, 117.3, 12, f9F.white, f9F.tealInk, 1.6), c9f(218, 110, 12, f9F.white, f9F.tealInk, 1.6), c9f(251, 117.3, 12, f9F.white, f9F.tealInk, 1.6), c9f(281.9, 138.1, 12, f9F.white, f9F.tealInk, 1.6), c9f(302.7, 169.3, 12, f9F.white, f9F.tealInk, 1.6),
      l9f(298, 206, 270, 206, f9F.amber, 3.5), l9f(291.9, 236.6, 266, 225.9, f9F.amber, 3.5), l9f(274.6, 262.6, 254.8, 242.8, f9F.amber, 3.5), l9f(248.9, 279.9, 237.9, 254, f9F.amber, 3.5), l9f(218, 286, 218, 258, f9F.amber, 3.5), l9f(187.1, 279.9, 198.1, 254, f9F.amber, 3.5), l9f(161.4, 262.6, 181.2, 242.8, f9F.amber, 3.5), l9f(144.1, 236.6, 170, 225.9, f9F.amber, 3.5), l9f(138, 206, 166, 206, f9F.amber, 3.5), l9f(144.1, 175.4, 170, 186.1, f9F.amber, 3.5), l9f(161.4, 149.4, 181.2, 169.2, f9F.amber, 3.5), l9f(187.1, 132.1, 198.1, 158, f9F.amber, 3.5), l9f(218, 126, 218, 154, f9F.amber, 3.5), l9f(248.9, 132.1, 237.9, 158, f9F.amber, 3.5), l9f(274.6, 149.4, 254.8, 169.2, f9F.amber, 3.5), l9f(291.9, 175.4, 266, 186.1, f9F.amber, 3.5),
      c9f(218, 206, 40, f9F.sep, f9F.amber, 2.5),
      t9f(218, 210, 'grease', 11, f9F.ink, 'middle', '700'),
      t9f(218, 340, 'heads face the water on every side', 10.5, f9F.tealInk),
      l9f(296, 142, 416, 100, f9F.teal, 1.6, '4 3'),
      b9f(416, 64, 224, 64, f9F.white, f9F.teal),
      t9f(528, 86, 'tails hide inside', 12, f9F.tealInk, 'middle', '700'),
      t9f(528, 104, 'head ends out, tail ends in', 10.5, f9F.ink),
      t9f(528, 120, 'only above the CMC', 10.5, f9F.tealInk),
      l9f(328, 206, 416, 180, f9F.amber, 1.6, '4 3'),
      b9f(416, 144, 224, 64, f9F.white, f9F.amber),
      t9f(528, 166, 'grease rides the core', 12, f9F.amber, 'middle', '700'),
      t9f(528, 184, 'tail ends hug the grease drop', 10.5, f9F.ink),
      t9f(528, 200, 'heads keep the club afloat', 10.5, f9F.ink),
      l9f(240, 318, 416, 270, f9F.teal, 1.6, '4 3'),
      b9f(416, 224, 224, 72, f9F.panel, f9F.teal, 6),
      t9f(528, 248, 'the CMC switch', 12.5, f9F.ink, 'middle', '700'),
      t9f(528, 268, 'dilute soap: solo swimmers', 10.5, f9F.tealInk),
      t9f(528, 284, 'past the threshold: clubs form', 10.5, f9F.tealInk),
      b9f(24, 364, 632, 32, f9F.panel, f9F.sep),
      t9f(340, 384, 'tails in, heads out — the micelle is the soap molecule\u2019s hiding place', 12, f9F.ink, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'Study the club once more for its quiet lesson in cooperation. No single molecule is a micelle. A micelle needs dozens of members, all facing the same way. That is why the change arrives suddenly at the CMC rather than slowly. Below the threshold, each molecule finds only water, so it waits alone. At the threshold, molecules find each other faster than they lose each other, and the ball closes. A bigger ball shelters more tail from the water, so once growth starts it runs quickly. Scientists call this a cooperative effect — many small identical choices flipping together. You will meet the same sudden-switch logic again in freezing, in boiling, and throughout life.' },
    { kind: 'heading', text: 'The Cleansing Walk' },
    { kind: 'para', text: 'Now put the micelle to work on a greasy plate. Plain water cannot help. Water and grease refuse to mix, so the water slides over the film and leaves it smiling. Soap arrives and changes the rules. Each soap molecule stands on the grease patch with its tail down and its head up. Tails burrow into the grease, because grease and hydrocarbon tail are old friends. Heads stay in the wash water, because they love it. Within moments, every grease patch wears a fur coat of soap molecules: tails in, heads out.' },
    { kind: 'para', text: 'Add the sponge and the scrubbing, which chemists call agitation. The coat of heads lets water grip the grease patch from every side. The patch lifts off the plate as a droplet. Then the micelle closes around it: tails wrap the grease cargo in the core, and heads face outward to the water. The grease now sits exactly where the micelle wants it — inside. Suspended in the wash water, the loaded micelle cannot return to the plate. The four-step strip below shows the whole walk: the greasy plate, the soap arriving, the tails diving, and the rinse sweeping the loaded club away.' },
    { kind: 'figure', caption: 'the grease-capture sequence in four steps: a greasy plate refusing plain water, soap molecules arriving tail-first, a micelle closing around the grease, and the rinse carrying the loaded club away', svg: fphys9F(680, 360, 'The cleansing walk in four panels: a greasy plate with grease blobs refusing plain water, soap tadpoles arriving heads in water tails reaching, tails diving as a micelle closes around the grease, and rinse arrows carrying the loaded club away; banner cleansing is emulsification', [
      t9f(340, 24, 'the cleansing walk, four steps', 15, f9F.ink, 'middle', '700'),
      b9f(24, 44, 148, 256, f9F.white, f9F.teal),
      t9f(98, 66, 'the greasy plate', 11.5, f9F.ink, 'middle', '700'),
      b9f(40, 110, 116, 16, f9F.panel2, f9F.amber, 4),
      c9f(70, 104, 9, f9F.sep, f9F.amber, 1.5), c9f(110, 103, 10, f9F.sep, f9F.amber, 1.5), c9f(146, 105, 8, f9F.sep, f9F.amber, 1.5),
      t9f(98, 150, 'grease clings on', 10.5, f9F.ink),
      c9f(56, 220, 7, f9F.ice, f9F.mid, 1.5), c9f(88, 232, 7, f9F.ice, f9F.mid, 1.5), c9f(120, 222, 7, f9F.ice, f9F.mid, 1.5), c9f(148, 235, 7, f9F.ice, f9F.mid, 1.5),
      t9f(98, 270, 'plain water slides off', 10.5, f9F.tealInk),
      b9f(186, 44, 148, 256, f9F.white, f9F.teal),
      t9f(260, 66, 'soap arrives', 11.5, f9F.ink, 'middle', '700'),
      b9f(202, 110, 116, 16, f9F.panel2, f9F.amber, 4),
      c9f(232, 104, 9, f9F.sep, f9F.amber, 1.5), c9f(272, 103, 10, f9F.sep, f9F.amber, 1.5), c9f(308, 105, 8, f9F.sep, f9F.amber, 1.5),
      c9f(210, 160, 7, f9F.white, f9F.tealInk, 1.8), l9f(217, 160, 240, 150, f9F.amber, 3),
      c9f(250, 190, 7, f9F.white, f9F.tealInk, 1.8), l9f(257, 190, 280, 180, f9F.amber, 3),
      c9f(300, 158, 7, f9F.white, f9F.tealInk, 1.8), l9f(307, 158, 330, 150, f9F.amber, 3),
      t9f(260, 230, 'tails reach the grease', 10.5, f9F.ink),
      t9f(260, 270, 'heads stay in the wash', 10.5, f9F.tealInk),
      b9f(348, 44, 148, 256, f9F.white, f9F.teal),
      t9f(422, 66, 'tails dive in', 11.5, f9F.ink, 'middle', '700'),
      c9f(422, 140, 24, f9F.sep, f9F.amber, 2),
      c9f(384, 108, 7, f9F.white, f9F.tealInk, 1.8), l9f(391, 108, 404, 122, f9F.amber, 3),
      c9f(460, 110, 7, f9F.white, f9F.tealInk, 1.8), l9f(453, 110, 440, 124, f9F.amber, 3),
      c9f(380, 168, 7, f9F.white, f9F.tealInk, 1.8), l9f(387, 168, 400, 156, f9F.amber, 3),
      c9f(462, 170, 7, f9F.white, f9F.tealInk, 1.8), l9f(455, 170, 442, 156, f9F.amber, 3),
      t9f(422, 230, 'tails hug the grease', 10.5, f9F.ink),
      t9f(422, 270, 'a micelle is born', 10.5, f9F.amber, 'middle', '700'),
      b9f(510, 44, 148, 256, f9F.white, f9F.teal),
      t9f(584, 66, 'rinse carries it', 11.5, f9F.ink, 'middle', '700'),
      c9f(584, 150, 34, f9F.white, f9F.tealInk, 2.2),
      c9f(611, 150, 4.5, f9F.ice, f9F.tealInk, 1.2), c9f(603, 169, 4.5, f9F.ice, f9F.tealInk, 1.2), c9f(584, 177, 4.5, f9F.ice, f9F.tealInk, 1.2), c9f(565, 169, 4.5, f9F.ice, f9F.tealInk, 1.2), c9f(557, 150, 4.5, f9F.ice, f9F.tealInk, 1.2), c9f(565, 131, 4.5, f9F.ice, f9F.tealInk, 1.2), c9f(584, 123, 4.5, f9F.ice, f9F.tealInk, 1.2), c9f(603, 131, 4.5, f9F.ice, f9F.tealInk, 1.2),
      c9f(584, 150, 13, f9F.sep, f9F.amber, 1.5),
      a9f(560, 198, 560, 240, f9F.mid, 2.2), a9f(584, 198, 584, 240, f9F.mid, 2.2), a9f(608, 198, 608, 240, f9F.mid, 2.2),
      t9f(584, 270, 'the club rides away', 10.5, f9F.tealInk),
      b9f(24, 312, 632, 36, f9F.panel, f9F.sep),
      t9f(340, 334, 'cleansing is emulsification: soap smuggles grease out in micelle cores', 12, f9F.ink, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'Name the lesson\u2019s quiet summary: CLEANSING IS EMULSIFICATION. Soap does not dissolve grease the way sugar dissolves in water. Soap turns grease into an emulsion — fine droplets coated and carried — and then holds each droplet inside a micelle until the rinse removes it. The dirt was never destroyed. It was smuggled. That is why rinsing matters so much: the cargo must leave the dish, not merely leave the plate\u2019s centre. And that is why the same soap works on clothes, skin and floors alike. Grease is grease, and the two-faced molecule bridges every kind of it to water.' },
    { kind: 'callout', tone: 'warn', title: 'Do not say “dissolved”', text: 'It is tempting to say soap dissolves grease. Retire that word here. A dissolved guest spreads as single molecules through the liquid, like sugar in tea. A micelle carries its grease as a whole droplet, sealed in the core — the grease stays grease from wash to rinse. That difference is the definition of an emulsion, not a solution. Milk fat is not dissolved either; it is dispersed. Keep the two words apart in the exam: solution for single molecules, emulsion for coated droplets, micelle for the carrying club.' },
    { kind: 'heading', text: 'Demulsification: Breaking the Emulsion on Purpose' },
    { kind: 'para', text: 'If coats can be made, they can be broken. DEMULSIFICATION is the deliberate splitting of an emulsion into its two liquids. Dairies, refineries and pharmacies all need the breaker, not only the maker. Cream must give up its butter. Crude oil arrives mixed with salty water and must be parted before refining. The strategy is always the same: attack the coat. An emulsion is only as strong as the emulsifier film around each droplet. Break the film, and coalescence from section two takes over instantly. The droplets merge, the sea rejects them, and the two liquids separate into clean layers.' },
    { kind: 'para', text: 'Three gentle-sounding breakers do most of the work. HEATING warms the coat loose: the emulsifier film softens and lets go, while the droplets bang together faster. FREEZING does it with cold: ice crystals squeeze and pierce the droplets and tear their coats. The CENTRIFUGE does it with force: spinning presses the droplets against one another far harder than gravity ever could, until the coats give way. The dairy\u2019s cream separator is a centrifuge, and hospital labs spin blood samples for the same reason. Each breaker ends the same way. The coat fails, the droplets merge, and the emulsion splits.' },
    { kind: 'para', text: 'Notice the pattern in the three breakers. Each one attacks the peace-keeping coat rather than the liquids themselves. Heat shakes the film apart. Cold and ice puncture it. Spin crushes the droplets together until the film fails. None of them changes what oil and water are. They simply remove the referee, and the fight from section two resumes. Keep the trio as your exam census: heating, freezing, centrifuging. One more kitchen breaker hides nearby. Churning cream knocks its droplets so hard that the whole emulsion flips its seats — that story closes the lesson in the tour below.' },
    { kind: 'heading', text: 'The Everyday Tour' },
    { kind: 'para', text: 'Walk home with the lesson and count the emulsions you pass. The tour below lists six stops, and each one runs on an idea you can now name. The dish sink runs micelles. Homogenised milk runs a disciplined o/w emulsion with droplets forced small. Butter runs the churn\u2019s seat-flip. Cold cream and vanishing cream run the two families as rivals on the same shelf. Detergents run soap\u2019s synthetic cousins. And mayonnaise runs a protein coat doing peacekeeping at speed. Read the tour once for pleasure. Read it again for the exam: every stop is a census line in disguise.' },
    { kind: 'list', items: [
      'the dish sink: soap builds micelles around grease, and the rinse carries each loaded club away',
      'homogenised milk: the creamery forces fat droplets smaller so they stay spread — an o/w emulsion kept uniform on purpose',
      'butter churning: knocking cream flips the emulsion from o/w to w/o, and the water ends up sealed in fat',
      'cold cream against vanishing cream: the w/o seal and the o/w vanish, one jar each, same shelf',
      'detergents: synthetic two-faced cousins of soap, built on the same tail-and-head plan, tuned for hard water',
      'mayonnaise: oil whipped into vinegar with egg — the egg protein plays the emulsifier',
    ] },
    { kind: 'para', text: 'One practical note ends the tour: dose. The cleansing walk needs soap past the CMC, or no micelles form and the grease has no carrier. That is why a few drops in a full sink clean poorly — the dose is diluted below the threshold. It is also why the second squeeze of soap helps so much more than the first. And it is why rinse water, not soap water, does the final carrying: the loaded clubs leave with the rinse. Measure soap by the job, not by hope. A sink needs its threshold crossed. A face needs far less.' },
    { kind: 'para', text: 'The lesson closes where the bottle began. The shaken dressing failed for one reason only: its droplets had no coats. Every success on the tour — the held mayonnaise, the uniform milk, the clean plate — is that same failure answered by an emulsifier. And the emulsifier\u2019s power comes from one design trick: a hydrophobic tail and a hydrophilic head built on one molecule. Lesson 9.7 will ask why those two faces behave so differently, by touring the intermolecular forces that make water cling and oil shrug. For now, carry three census lines. Emulsions face two ways, and the sea names the family. Coats, not shakes, keep emulsions alive. Above the CMC, soap hides its tails and carries your grease away.' },
    { kind: 'terms', items: [
      { term: 'emulsion', def: 'a liquid-in-liquid colloid — fine droplets of one liquid (the dispersed phase) spread through another liquid (the dispersion medium) and held there by an emulsifier' },
      { term: 'dispersed phase', def: 'the liquid that becomes the droplets — the inside guest; oil in o/w, water in w/o' },
      { term: 'dispersion medium', def: 'the liquid that spreads the droplets — the outside sea; the sea liquid names the family' },
      { term: 'oil in water (o/w)', def: 'the emulsion family with oil droplets in a water sea — milk, vanishing cream and mayonnaise are the pinned members' },
      { term: 'water in oil (w/o)', def: 'the emulsion family with water droplets in an oil sea — butter and cold cream are the pinned members' },
      { term: 'coalescence', def: 'the merging of two naked droplets into one bigger drop — the engine that splits an uncoated emulsion back into layers' },
      { term: 'emulsifier', def: 'a stabiliser (protein, gum, soap) added in small amount that coats every droplet and blocks coalescence' },
      { term: 'surfactant', def: 'a surface-active agent — a two-faced molecule with a hydrophobic tail and a hydrophilic head; most emulsifiers are surfactants' },
      { term: 'hydrophobic tail', def: 'the water-fearing hydrocarbon end of a surfactant — in soap the C₁₇H₃₅– rope that dives into grease' },
      { term: 'hydrophilic head', def: 'the water-loving charged end of a surfactant — in soap the –COO⁻Na⁺ head that faces the wash water' },
      { term: 'soap', def: 'sodium stearate, C₁₇H₃₅COO⁻Na⁺ — the classic two-faced emulsifier and the associated colloid met in lesson 9.3' },
      { term: 'micelle', def: 'the soap club above the CMC — tails packed inside, heads facing out, grease riding the core' },
      { term: 'critical micelle concentration (CMC)', def: 'the narrow soap concentration above which micelles form; below it the molecules swim solo' },
      { term: 'cleansing action', def: 'soap\u2019s washing trick — micelle emulsification of grease, with dirt trapped in the core and swept away by the rinse' },
      { term: 'demulsification', def: 'the deliberate splitting of an emulsion into its two liquids — by heating, freezing or centrifuging the coats off' },
    ] },
    { kind: 'table', caption: 'the o/w against w/o census: every cell quotes this lesson\u2019s pinned families and members', head: ['census line', 'oil in water — the o/w family', 'water in oil — the w/o family'], rows: [
      ['droplets (dispersed phase)', 'oil — tiny amber droplets', 'water — tiny sealed droplets'],
      ['sea (dispersion medium)', 'water spreads them', 'oil spreads them'],
      ['everyday members', 'milk · vanishing cream · mayonnaise', 'butter · cold cream'],
      ['feel and behaviour', 'watery — rinses away, as vanishing cream does', 'greasy — seals moisture in, as cold cream does'],
      ['what the emulsifier coat must suit', 'the water sea — charged heads face outward to water', 'the oil sea — the coat must sit well around fat'],
      ['failure without the coat', 'droplets coalesce and the oil caps the bottle', 'droplets coalesce and the water pools out'],
      ['how it is broken on purpose', 'heating, freezing or centrifuging — the coat fails', 'the same trio — churning flips the seats first'],
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L2', questions: [
        { q: 'Run the kitchen census: milk, vanishing cream, mayonnaise, butter and cold cream. Sort each food into the o/w or w/o family, and say which liquid forms the droplets in each case.',
          solution: ['Frame the family rule: name the droplets first, because the droplet liquid names the family. Oil droplets in a water sea make o/w; water droplets in an oil sea make w/o.', 'Now, take the three watery ones. Milk, vanishing cream and mayonnaise all spread and rinse like water. Each hides tiny oil droplets in a water sea — all three are o/w.', 'So, take the two rich ones. Butter and cold cream feel greasy and seal like oil. Each hides tiny water droplets in an oil sea — both are w/o.', 'Hence, the census lands: three o/w members — milk, vanishing cream, mayonnaise — and two w/o members — butter, cold cream.', 'Feel the pattern behind the sort. If the food rinses off with water, water is the sea. If it needs soap to wash off, oil is the sea. The sea names the family, every time.'],
          answer: 'o/w: milk, vanishing cream, mayonnaise · w/o: butter, cold cream — the sea liquid names the family' },
        { q: 'Write sodium stearate as its two ends. Name each end and its personality, and state which end dives into a grease spot on a dirty dish.',
          solution: ['Frame the molecule: soap is sodium stearate, C₁₇H₃₅COO⁻Na⁺. Read it as two ends joined at one bond, like the two-faced matchstick.', 'Now, split it. The long chain C₁₇H₃₅– is the hydrophobic TAIL. Hydro- means water and -phobic means fearing — the tail hides from water and hugs grease.', 'So, the other end, –COO⁻Na⁺, is the hydrophilic HEAD. -Philic means loving — the charged head loves water and turns outward to it.', 'Hence, on a greasy dish the TAIL dives into the grease spot while the HEAD stays out in the wash water. One molecule bridges the two enemies at once.', 'The census: tail C₁₇H₃₅–, water-fearing and grease-loving; head –COO⁻Na⁺, water-loving and grease-refusing. This bridge is the whole secret of washing.'],
          answer: 'tail C₁₇H₃₅– hydrophobic — it dives into grease · head –COO⁻Na⁺ hydrophilic — it stays in the water' },
        { q: 'You shake an oil-and-vinegar dressing hard and pour it over salad. Two minutes later the bottle shows two layers again. Explain what the droplets did, and name the missing helper that would have kept them mixed.',
          solution: ['Frame the scene: shaking tears the oil cap into thousands of tiny droplets, and for one moment the mix looks uniform — a temporary emulsion.', 'Now, watch the naked droplets. No coat guards them. Any two that touch share direct oil-on-oil contact and merge into one bigger drop — coalescence.', 'So, the merges snowball. Bigger drops rise faster than small ones, meet others, and the oil collects into one cap again. The layers return.', 'Hence, the missing helper is an EMULSIFIER — a coat-maker such as protein, gum or soap. It must wrap every droplet before the droplets rejoin.', 'The census: shaking alone builds only a temporary emulsion. The coat, not the shake, is what keeps a dressing — or a mayonnaise — alive for months.'],
          answer: 'naked droplets coalesced and re-split the layers · an emulsifier coat (protein, gum or soap) is the missing keeper' },
      ] },
      { level: 'L4', questions: [
        { q: 'Cream is an o/w emulsion. Churning turns it into butter. Describe the flip that happens inside the churn, and name the emulsion family on each side of the churn.',
          solution: ['Frame the start: cream hides fat droplets in a watery sea — oil in water, family o/w, the same family as milk.', 'Now, churn. Knocking the droplets against each other tears their coats and forces the fat into contact. Droplet after droplet shares its fat and merges.', 'So, the sea flips. The fat has gathered into one continuous fat mass, and the leftover water is now the trapped droplet guest. Droplet and sea have swapped seats.', 'Hence, butter is water in oil — family w/o. It feels greasy and seals moisture in, exactly as its new family predicts.', 'The census: cream o/w on one side of the churn, butter w/o on the other. Same two liquids, same churn — only who-surrounds-whom changed. That flip is why butter is butter.'],
          answer: 'cream is o/w · churning flips the seats, so butter is w/o — water droplets sealed in fat. The flip map in the figure shows the drop and the sea simply trading places.',
          figures: [{ caption: 'the churn flip: cream as o/w with fat droplets in a water sea, the churn arrow, then butter as w/o with water droplets sealed in fat', svg: fphys9F(640, 340, 'The churn flip: left panel cream as oil in water with amber fat droplets in an ice water sea, a churn arrow labelled knock and merge, right panel butter as water in oil with blue water droplets sealed in a cream fat sea, verdict box cream o w to butter w o the seats swap', [
            t9f(320, 24, 'the churn flips the seats', 15, f9F.ink, 'middle', '700'),
            b9f(30, 48, 250, 200, f9F.white, f9F.teal),
            t9f(155, 70, 'cream — o/w', 12, f9F.tealInk, 'middle', '700'),
            b9f(42, 84, 226, 120, f9F.ice, f9F.faint),
            c9f(80, 120, 11, f9F.sep, f9F.amber, 1.5), c9f(130, 140, 11, f9F.sep, f9F.amber, 1.5), c9f(180, 118, 11, f9F.sep, f9F.amber, 1.5), c9f(100, 170, 11, f9F.sep, f9F.amber, 1.5), c9f(160, 180, 11, f9F.sep, f9F.amber, 1.5), c9f(220, 160, 11, f9F.sep, f9F.amber, 1.5), c9f(60, 180, 11, f9F.sep, f9F.amber, 1.5),
            t9f(155, 222, 'fat droplets in a water sea', 10.5, f9F.tealInk),
            t9f(325, 132, 'churn', 12, f9F.amber, 'middle', '700'),
            a9f(290, 148, 360, 148, f9F.amber, 3),
            t9f(325, 166, 'knock + merge', 10.5, f9F.ink),
            b9f(370, 48, 240, 200, f9F.white, f9F.orange),
            t9f(490, 70, 'butter — w/o', 12, f9F.orange, 'middle', '700'),
            b9f(382, 84, 216, 120, f9F.panel2, f9F.sep),
            c9f(420, 120, 11, f9F.ice, f9F.mid, 1.5), c9f(470, 140, 11, f9F.ice, f9F.mid, 1.5), c9f(520, 118, 11, f9F.ice, f9F.mid, 1.5), c9f(440, 170, 11, f9F.ice, f9F.mid, 1.5), c9f(500, 180, 11, f9F.ice, f9F.mid, 1.5), c9f(560, 160, 11, f9F.ice, f9F.mid, 1.5),
            t9f(490, 222, 'water droplets sealed in fat', 10.5, f9F.orange),
            b9f(90, 258, 460, 44, f9F.panel, f9F.teal, 6),
            t9f(320, 276, 'cream o/w → churn → butter w/o: the drop and the sea swap places', 11.5, f9F.ink, 'middle', '700'),
            t9f(320, 292, 'same liquids, new seating — the family changes from o/w to w/o', 10.5, f9F.tealInk),
          ]) }] },
        { q: 'A soap solution is diluted until no micelles form at all. Then more soap is added until every fresh molecule joins a club. Name the threshold between the two regimes and describe what the molecules do on each side of it.',
          solution: ['Frame the two regimes: soap in water can swim solo or form clubs. Which regime runs depends on how much soap is present in the water.', 'Now, take the dilute side. Below the threshold, each two-faced molecule floats alone — head proud in the water, tail shy and curled. No clubs exist.', 'So, cross the threshold: the CRITICAL MICELLE CONCENTRATION, the CMC. Past it, tails crowd together and flee the water by packing inward, tails in and heads out. The micelle is born.', 'Hence, the CMC is the switch: below it, solo swimmers; above it, micelles with tails in and heads out. Soap added beyond the CMC mostly builds more clubs, not more solos.', 'The census: dilute means solos, past the CMC means clubs. The threshold idea governs every two-faced molecule in water — and lesson 9.3\u2019s associated colloid was this club all along.'],
          answer: 'the threshold is the CMC · below it soap swims solo, above it micelles form with tails in and heads out — the two-tank figure maps both regimes',
          figures: [{ caption: 'the CMC switch: dilute soap swimming solo below the threshold, then concentrated soap clubbing into micelles above it', svg: fphys9F(640, 340, 'The CMC switch: left panel dilute soap below the CMC with solo tadpole molecules scattered in a water sea, an add soap arrow, right panel concentrated soap above the CMC with one formed micelle heads ringed tails inward around a grease core plus one leftover solo, verdict box below the CMC solos above it micelles', [
            t9f(320, 24, 'solo swimmers, then the club', 15, f9F.ink, 'middle', '700'),
            b9f(30, 48, 250, 200, f9F.white, f9F.teal),
            t9f(155, 70, 'dilute — below the CMC', 12, f9F.tealInk, 'middle', '700'),
            b9f(42, 84, 226, 120, f9F.ice, f9F.faint),
            c9f(80, 110, 6, f9F.white, f9F.tealInk, 1.5), l9f(86, 110, 104, 104, f9F.amber, 2.5),
            c9f(140, 130, 6, f9F.white, f9F.tealInk, 1.5), l9f(146, 130, 164, 124, f9F.amber, 2.5),
            c9f(210, 105, 6, f9F.white, f9F.tealInk, 1.5), l9f(216, 105, 234, 99, f9F.amber, 2.5),
            c9f(95, 170, 6, f9F.white, f9F.tealInk, 1.5), l9f(101, 170, 119, 164, f9F.amber, 2.5),
            c9f(180, 175, 6, f9F.white, f9F.tealInk, 1.5), l9f(186, 175, 204, 169, f9F.amber, 2.5),
            c9f(240, 150, 6, f9F.white, f9F.tealInk, 1.5), l9f(246, 150, 258, 144, f9F.amber, 2.5),
            t9f(155, 222, 'each molecule swims alone', 10.5, f9F.tealInk),
            t9f(325, 132, 'add soap', 11.5, f9F.amber, 'middle', '700'),
            a9f(290, 148, 360, 148, f9F.amber, 3),
            t9f(325, 166, 'cross the CMC', 10.5, f9F.ink),
            b9f(370, 48, 240, 200, f9F.white, f9F.orange),
            t9f(490, 70, 'concentrated — above the CMC', 12, f9F.orange, 'middle', '700'),
            b9f(382, 84, 216, 120, f9F.ice, f9F.faint),
            c9f(524, 144, 5, f9F.white, f9F.tealInk, 1.4), c9f(514, 168, 5, f9F.white, f9F.tealInk, 1.4), c9f(490, 178, 5, f9F.white, f9F.tealInk, 1.4), c9f(466, 168, 5, f9F.white, f9F.tealInk, 1.4), c9f(456, 144, 5, f9F.white, f9F.tealInk, 1.4), c9f(466, 120, 5, f9F.white, f9F.tealInk, 1.4), c9f(490, 110, 5, f9F.white, f9F.tealInk, 1.4), c9f(514, 120, 5, f9F.white, f9F.tealInk, 1.4),
            l9f(516, 144, 504, 144, f9F.amber, 2.5), l9f(508.4, 162.4, 499.9, 153.9, f9F.amber, 2.5), l9f(490, 170, 490, 158, f9F.amber, 2.5), l9f(471.6, 162.4, 480.1, 153.9, f9F.amber, 2.5), l9f(464, 144, 476, 144, f9F.amber, 2.5), l9f(471.6, 125.6, 480.1, 134.1, f9F.amber, 2.5), l9f(490, 118, 490, 130, f9F.amber, 2.5), l9f(508.4, 125.6, 499.9, 134.1, f9F.amber, 2.5),
            c9f(490, 144, 12, f9F.sep, f9F.amber, 1.5),
            c9f(412, 180, 6, f9F.white, f9F.tealInk, 1.5), l9f(418, 180, 432, 174, f9F.amber, 2.5),
            t9f(490, 222, 'tails in, heads out — clubs form', 10.5, f9F.orange),
            b9f(90, 258, 460, 44, f9F.panel, f9F.teal, 6),
            t9f(320, 276, 'below the CMC: solos · above the CMC: micelles, tails in and heads out', 11.5, f9F.ink, 'middle', '700'),
            t9f(320, 292, 'the CMC is the switch every two-faced molecule obeys', 10.5, f9F.tealInk),
          ]) }] },
        { q: 'A greasy plate refuses plain water but surrenders to soap, a sponge and a rinse. Walk the full cleansing story from grease to rinse, and name the cargo that finally leaves the plate.',
          solution: ['Frame the stubborn start: grease and water refuse to mix, so plain water slides over the film without lifting any of it.', 'Now, soap arrives. Tails dive into the grease while heads stay in the water. Every grease patch grows a fur coat of soap molecules, tails in and heads out.', 'So, scrubbing lifts the patch. The whole grease lump packs into a micelle — grease in the core, tails around it, heads facing the wash water.', 'Hence, name the cargo: the grease now rides inside a micelle that water trusts, so the rinse sweeps plate, water and loaded club away together.', 'The census: cleansing is emulsification. Soap turned the grease into coated droplets and carried each one in a micelle core. The plate was never dissolved — it was smuggled, then rinsed.'],
          answer: 'soap tails dive → a micelle closes with grease in the core → the rinse sweeps the loaded club away — cleansing is emulsification' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check Yourself', items: [
      { q: 'You shake an oil-and-vinegar bottle. Minutes later, two layers sit in it again. What does this show?',
        options: [
          'shaking alone makes only a temporary emulsion — without an emulsifier coat, the droplets touch, merge and re-split',
          'the shaking simply failed — shaking harder, for longer, could have made the two layers permanent',
          'the vinegar dissolved the oil, and the oil later crystallised out into a solid layer',
          'the oil rose because oil is heavier than water, so the layers are just density settling',
          'the returning layers prove the mixture was never an emulsion, even for a moment',
        ],
        answer: 0,
        explain: 'Option A is the pinned census: shaking builds droplets, but naked droplets coalesce, and the layers return — only an emulsifier coat keeps an emulsion alive. Option B is wrong because no amount of shaking manufactures a coat; it only delays the same merger. Option C invents chemistry that never happens: vinegar does not dissolve oil, and oil does not crystallise on a shelf. Option D flips the physics — oil is the lighter liquid, so it caps the top, and density alone never explains the split of a uniform moment. Option E denies the temporary emulsion you actually saw; the milky moment was real, just uncoated.' },
      { q: 'In soap, sodium stearate C₁₇H₃₅COO⁻Na⁺, which part is the hydrophilic head?',
        options: [
          'the long hydrocarbon chain C₁₇H₃₅–, because it is the biggest part of the molecule',
          'the whole molecule, because both of its ends love water equally well',
          'the –COO⁻Na⁺ end — the charged, water-loving head that turns outward to the water',
          'the middle carbon of the chain, the only part that can touch water directly',
          'sodium stearate has no head at all — soap is hydrophobic along its entire length',
        ],
        answer: 2,
        explain: 'Option C is the pinned anatomy: soap splits into the hydrophobic tail C₁₇H₃₅– and the hydrophilic head –COO⁻Na⁺, and the charged head is the water-loving face. Option A mistakes size for chemistry — the long tail is the biggest part, which is exactly why it is the water-fearing one. Option B erases the two-faced design; the ends have opposite loyalties, not equal ones. Option D invents a hydrophile in the middle of an oily rope, where no charge lives. Option E denies the head entirely, which would leave soap unable to bridge grease and water and useless for washing.' },
      { q: 'A soap solution is clearly above its CMC. What are the two-faced molecules doing there?',
        options: [
          'they keep floating solo, exactly as they did in the dilute solution below the threshold',
          'they pack side by side into flat sheets that sink to the bottom of the vessel',
          'they turn heads inward and tails outward, hiding their heads from the water',
          'they split back into oil and water, since micelles reverse every emulsion',
          'they club into micelles — hydrophobic tails packed inside, hydrophilic heads facing the water',
        ],
        answer: 4,
        explain: 'Option E is the pinned picture: above the CMC, tails flee the water by packing inward and heads line the outside — tails in, heads out. Option A describes the dilute regime that the solution has already left behind. Option B invents sinking sheets; micelles are balls that stay spread in the water, not sediments. Option C reverses the seating — heads inward would put the water-loving face in hiding and the oily tails against the water, the exact opposite of stability. Option D confuses micelle formation with demulsification; forming clubs is how soap works, not how emulsions break.' },
      { q: 'Cream is churned until it becomes butter. What has actually changed?',
        options: [
          'nothing but texture — cream and butter are both o/w emulsions, only thicker',
          'the seats swapped: cream is o/w, but butter is w/o — water droplets now sit sealed in fat',
          'the churn destroyed the emulsifier, so butter is not an emulsion at all',
          'the water evaporated during churning, leaving pure solid fat behind',
          'churning turned the fat into protein, which is why butter counts as a protein emulsion',
        ],
        answer: 1,
        explain: 'Option B is the pinned flip: churning merges the fat droplets into one continuous fat sea, so the leftover water becomes the droplets — cream o/w becomes butter w/o. Option A misses the whole story: the families differ, not just the thickness, which is why butter feels greasy while cream rinses. Option C claims butter is no emulsion, yet it still holds water droplets sealed in fat. Option D invents evaporation; the water is still there, just relocated into droplets. Option E swaps substances — churning changes seating, not chemistry, and no fat becomes protein in the churn.' },
      { q: 'A factory must split a cosmetic emulsion back into its two liquids. Which route would actually do it?',
        options: [
          'adding more emulsifier and shaking harder, to strengthen every coat',
          'demulsification — heating, freezing or spinning in a centrifuge, to break the coats',
          'chilling the emulsion gently, since mild cooling always tightens every coat for good',
          'adding more oil, because extra oil always dissolves the droplets back into one liquid',
          'diluting with water, which thins any emulsion until it separates into two pure layers',
        ],
        answer: 1,
        explain: 'Option B is the pinned census of breakers: heating, freezing and centrifuging all attack the emulsifier coat until coalescence wins and the liquids part. Option A does the opposite of the goal — more coat and more shaking make the emulsion stronger, not split. Option C misreads freezing: gentle chilling alone does not weld coats, and real freezing is a breaker because ice tears the films. Option D invents a solvent trick; extra oil cannot dissolve a coated droplet population into one phase. Option E confuses dilution with separation — adding water thins the emulsion but leaves every coat intact.' },
    ] },
  ],
}

export const lessonFphys907: Lesson = {
  id: 'pchem-intermolecular-forces-liquid-state',
  number: '9.7',
  title: 'Intermolecular Forces and the Liquid State',
  concepts: [
    'the four-tug ladder: dispersion < dipole-dipole < hydrogen bond < ion-dipole, weakest to strongest',
    'dispersion (London) forces: universal, born of electron-cloud wobble, growing with size',
    'dipole-dipole: permanent δ⁺/δ⁻ ends aligning minus-to-plus like fridge magnets',
    'hydrogen bond: H riding on N/O/F reaching a lone pair — water\u2019s O–H···O web',
    'ion-dipole: a full ionic charge grips a polar end — Na⁺·(H₂O)₆, the champion',
    'the boiling-point register: H₂O 373 K vs H₂S 213 K, HF 293 K vs HCl 188 K, NH₃ 240 K vs PH₃ 186 K',
    'the liquid state: forces hold + thermal energy slides — solids locked, liquids sliding-cohesive, gases free',
  ],
  objectives: [
    'Rank the four intermolecular forces — dispersion, dipole-dipole, hydrogen bond, ion-dipole — and state what each one needs from its partners.',
    'Explain dispersion as the universal electron-cloud wobble, and predict its growth with molecular size through polarizability, using the chlorine-bromine-iodine climb.',
    'Draw and read water\u2019s O–H···O web: two H hooks, two lone pairs, four neighbours, and a notation that separates the dash from the dots.',
    'Quote the boiling-point register — H₂O 373 K vs H₂S 213 K, HF 293 K vs HCl 188 K, NH₃ 240 K vs PH₃ 186 K — and attribute every anomaly to the N–O–F rule.',
    'Explain the liquid state as the truce — forces hold, thermal energy slides — against locked solids and free gases.',
  ],
  prerequisites: ['pchem-abnormal-register'],
  sources: ['ncert-class-11-states-of-matter', 'openstax-chemistry-2e', 'libretexts-vdw-a8'],
  blocks: [
    { kind: 'para', text: 'Wake up before the sun on a cool morning. Walk out onto the grass. Look down. The lawn is wearing jewellery. Hundreds of round dew drops sit on the blades, shining. Stop and ask the child\u2019s question. Why are the drops round? Why do they sit on the grass at all? Why do they not spread into a thin wet film, or fly off into the air? You are looking at the invisible made visible. Between every two water molecules in that dew run tiny tugs. Each tug is far too small to see. But dew is a crowd. A single drop carries more molecules than you could count in a lifetime. Whispers add up. The tugs pull the water into beads. The tugs hold the beads on the blades. The tugs even decide whether the lawn keeps its shimmer until sunrise or dries into a memory by noon. This lesson is about those tugs. Chemists call them intermolecular forces — the forces BETWEEN molecules. They are the quiet heroes of the liquid world. Your abnormal-register lesson caught their shadow already: real gases sat below ideal pressure because their molecules attract. Now you meet the attractions themselves, one by one, ranked from weakest to strongest.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-9-7-dew.webp', alt: 'a green lawn at dawn beaded with dozens of round, shining dew drops clinging tightly to the grass blades, each drop held together and held on by invisible tugs between neighbouring water molecules', caption: 'dew beads on the morning grass — every round, clinging drop is the tug census of this lesson made visible' },
    { kind: 'para', text: 'Here is the road. Section one takes the inventory: four tugs, one ladder. Sections two to five tour the ladder rung by rung — dispersion, dipole-dipole, hydrogen bond, ion-dipole. Section six walks the boiling-point register and solves its famous mystery. Section seven settles the liquid state itself: the truce that lets water flow yet hold its volume. After the tour you will find the formal definitions boxed, a shelf of terms, a census table, and four pictures that pin the whole story. Then come worked exercises and a final check-yourself quiz. Keep the dew drop in your pocket the whole way. Every section will pay it back.' },
    { kind: 'heading', text: 'The Four-Tug Inventory' },
    { kind: 'para', text: 'Start with the magnets on your fridge. A fridge magnet is small. Yet it grips hard enough to hold a note, a photo, a bus pass. Molecules are a bit like that. Each one carries electrical charges — electrons pulling one way, nuclei pulling the other. When two molecules come near, those charges tug at each other. The tugs are tiny. A single tug is a whisper. But molecules live in crowds. A drop of water holds more molecules than there are stars you can point at. Whispers add up. Crowds of whispers decide whether a substance sits as a solid, flows as a liquid, or flies as a gas. So the first job of this lesson is a census: how many kinds of tug exist, and how strong is each?' },
    { kind: 'para', text: 'Now name the idea properly. INTERMOLECULAR FORCES are the attractions between neighbouring molecules. Say the word slowly: inter-molecular. Inter means between — between molecules, not inside them. Inside each molecule run chemical bonds, the INTRAMOLECULAR kind. Intra means inside. The O–H bonds holding one water molecule together are intramolecular and very strong. Boiling water never breaks them. Boiling breaks only the tugs BETWEEN molecules. That division is the whole game. Chemistry builds molecules. Intermolecular forces gather them into liquids and solids. When you boil a kettle you are not destroying water. You are only letting the crowd break hands and scatter as steam. Keep the two words paired forever: intra inside, inter between.' },
    { kind: 'para', text: 'So how many kinds of tug are there? Four. Chemists rank them on one ladder, weakest to strongest. Rung one: the DISPERSION FORCE — the universal wobble-tug every molecule feels. Rung two: the DIPOLE-DIPOLE FORCE — polar molecules snapping into line. Rung three: the HYDROGEN BOND — a special giant reserved for H riding on N, O or F. Rung four: the ION-DIPOLE FORCE — a full ionic charge gripping a polar molecule, the champion. Each term gets its full tour below, with a small gloss the moment it lands. For now hold the shape: one ladder, four rungs, weakest to strongest. Every substance you own — the water in your bottle, the salt on your plate, the air itself — stands somewhere on this ladder.' },
    { kind: 'callout', tone: 'insight', title: 'Why one ladder runs your kitchen', text: 'Look around a kitchen through tug-glasses. Water beads on washed grapes — the hydrogen-bond web pulls it together. Salt vanishes into soup — ion-dipole tugs drag each ion into a shell of waters. Cooking oil slicks flat and refuses to mix — its long molecules grip each other by dispersion alone, with no web to weave with water. Even the smell of dinner reaching you is the census at work: weak tugs let molecules escape the pot as vapour. One ladder explains beads, dissolving, mixing and smells. That is the power of a good census.' },
    { kind: 'heading', text: 'Dispersion: the Universal Tug' },
    { kind: 'para', text: 'Begin at the bottom rung, because everyone lives there. Take two molecules of any kind — water or wax, oxygen or octane. Zoom in on one molecule\u2019s electron cloud. It is not a rigid shell. It wobbles, like a water balloon in a gust. At one instant the electrons may crowd to the left. That instant makes the molecule briefly lopsided: a touch negative on the left, a touch positive on the right. Chemists call this an INSTANTANEOUS DIPOLE — a fleeting split of charge that exists for a moment and vanishes. That lopsided cloud pushes and pulls on its neighbour\u2019s cloud. The neighbour wobbles to match. The two lopsided shapes lock into a tiny attraction. Chemists call the result the DISPERSION FORCE, also the LONDON FORCE after Fritz London, who explained it in 1930. One wobble INDUCES — summons — the matching wobble in the other, so these are also called induced-dipole forces. Whatever the name, the recipe is fixed: wobble invites wobble, and the pair holds hands.' },
    { kind: 'para', text: 'Here is the first surprising fact. NOBODY escapes this tug. Methane, with its perfectly symmetric charge, feels it. Helium, a lone neutral atom, feels it. Even a nonpolar liquid such as hexane runs on little else. Dispersion is the universal force — the only rung every molecule in the universe stands on. That is why helium can be chilled into liquid helium. That is why nitrogen gas condenses when cold enough. No molecule is ever truly tug-free. So when your teacher says nonpolar, do not hear no-forces. Hear this instead: only dispersion, and nothing louder.' },
    { kind: 'para', text: 'The second fact is the size law. Bigger electron clouds wobble more easily. A tiny cloud, like helium\u2019s, grips its electrons tightly and barely sways. A big cloud, like iodine\u2019s, is floppy — its far-out electrons sway at the smallest nudge. Chemists name this floppiness POLARIZABILITY: how easily a cloud distorts. More polarizability means stronger dispersion tugs, and stronger tugs mean higher melting and boiling points. Watch the halogen family prove it. Chlorine, with small clouds, is a gas at room temperature. Bromine, with bigger clouds, is a liquid. Iodine, with the biggest clouds of the three, is a shimmering solid. Same kind of molecule, same kind of tug — only the size of the cloud climbs. And the state of matter climbs with it.' },
    { kind: 'callout', tone: 'warn', title: 'The “no forces” trap', text: 'The most common trap in this chapter is the phrase nonpolar. Students read it as no forces. It never means that. Nonpolar molecules still feel dispersion — always, everywhere. Oxygen gas, nitrogen gas, methane, the noble gases: all liquefy when chilled, which would be impossible with zero tugs. The safe habit is a two-step check. First, grant the substance its dispersion rung — it is owed. Then ask whether anything louder joins on top: a permanent dipole, a hydrogen bond, an ion. Granting the base rung first is how chemists never fall into the trap.' },
    { kind: 'heading', text: 'Polar Alignment: the Dipole-Dipole Tug' },
    { kind: 'para', text: 'Rung two needs a new player: the polar molecule. In most bonds, electrons are shared unevenly. The atom that hogs them wears a partial negative charge, written δ⁻. The starved partner wears a partial positive charge, written δ⁺. The symbol δ means a fraction of a charge — not a full charge, just a lean. A molecule with such permanent δ⁺ and δ⁻ ends is called a DIPOLE: two poles, like a magnet. Hydrogen chloride, HCl, is a clean example. Cl pulls the shared electrons toward itself, so H wears δ⁺ and Cl wears δ⁻. One end minus, one end plus, forever. The molecule is a permanent little magnet.' },
    { kind: 'para', text: 'Now put two dipoles near each other and watch them behave like the magnets on your fridge. Turn two fridge magnets loose in a drawer. They snap together, north to south, minus to plus. Molecules do the same. In liquid HCl, each molecule twists so its δ⁺ end faces a neighbour\u2019s δ⁻ end. Chemists call this the DIPOLE-DIPOLE FORCE: the alignment tug between permanent dipoles. It beats dispersion between molecules of similar size, because a permanent pull never pauses. A wobble must wait for a lucky instant. A dipole tugs every instant it exists. Still, it is a gentle giant. The charges are only partial, so rank two stays far below the rungs above it.' },
    { kind: 'para', text: 'One honest footnote. A polar molecule never loses rung one. Its cloud still wobbles, so dispersion still runs underneath the alignment tug. The ladder is additive, not exclusive. Rung one is the floor of every substance. The higher rungs are floors built on top of it. Keep that picture in your pocket. It will explain the boiling-point register in a few pages.' },
    { kind: 'heading', text: 'The Hydrogen Bond: the Special Tug' },
    { kind: 'para', text: 'Now the rung that rearranges a whole planet. Picture the hydrogen atom: one proton, one electron — the smallest atom there is. When H bonds to a small, electron-hungry partner, something dramatic happens. The partner — nitrogen N, oxygen O, fluorine F — drags the shared electrons hard toward itself. What remains on the H side is nearly a naked proton: a δ⁺ charge with almost no electron padding left. That exposed H becomes a perfect little hook. Meanwhile the partner atoms own LONE PAIRS — pairs of valence electrons held by the atom but not spent in any bond. A lone pair is spare negative charge, sitting out in the open like a free chair.' },
    { kind: 'para', text: 'The hook finds the chair. The exposed H of one molecule reaches across and settles onto the lone pair of a neighbour. Chemists call this the HYDROGEN BOND, and write it with dots. Water\u2019s signature is O–H···O. Read the notation aloud. The O–H dash is the real bond inside one molecule. The three dots are the tug reaching across to the next molecule\u2019s O. The dash is intramolecular; the dots are intermolecular. The rule is strict, and it is worth memorising. The H must ride on N, O or F, and it must reach a lone pair on another N, O or F. H on carbon barely plays — carbon is too gentle a partner. That is why CH₄ runs on dispersion alone while H₂O runs on webs.' },
    { kind: 'para', text: 'A sticky note is mildly tacky all over. But press its glue corner and it grips far harder. The hydrogen bond is the glue corner of the intermolecular world: molecules that qualify stick together with unusual strength. Water qualifies gloriously. Each water molecule carries two H hooks — its two H atoms — and two free chairs — the two lone pairs on its O. So every water can hold up to four neighbours at once. That is a full web. In ice, the web locks into open hexagonal cages. In liquid water, the web keeps breaking and re-forming, hand over hand. The web is why water is liquid at room temperature. It is why water beads on grass, dissolves salts, and carries nutrients through your blood. Your body is a hydrogen-bond museum: DNA\u2019s two strands zipper through N–H···N and O–H···O rungs, and proteins fold by the same dots.' },
    { kind: 'heading', text: 'Ion-Dipole: the Champion Tug' },
    { kind: 'para', text: 'Rung four changes the game: it admits a full charge. An ION is an atom or molecule that has gained or lost electrons outright. It carries a real, whole charge, written with a superscript: Na⁺, Cl⁻. Compare that with a dipole\u2019s δ — a mere lean. A full charge grips far harder than any lean. So when an ion meets a polar molecule, the tug is the deepest in this lesson. Chemists call it the ION-DIPOLE FORCE: the attraction between a full ionic charge and the charged end of a polar molecule. The ion hunts the molecule\u2019s opposite end, and the molecule has no choice but to face it.' },
    { kind: 'para', text: 'Watch it work in a glass of water as salt dissolves. A Na⁺ ion lands among the waters. Every water turns its O(δ⁻) end toward the ion — the minus end knows its customer. Six waters pack around Na⁺ in a snug shell, written Na⁺·(H₂O)₆: one ion in the middle, six water magnets hugging it. The Cl⁻ runs the mirror show, H-ends-first. Chemists call such a cluster a HYDRATION SHELL — the water crowd an ion drags with it through solution. The ion-dipole grips are strong enough to pry Na⁺ and Cl⁻ out of the crystal lattice. That is why salt vanishes into water almost silently. The crystal\u2019s bonds are paid off in water tugs.' },
    { kind: 'para', text: 'Why does rung four crown the ladder? Because of the size of the charge. Dispersion is a wobble. Dipole-dipole is a lean meeting a lean. The hydrogen bond is an exposed lean meeting a spare pair. But ion-dipole is a WHOLE charge meeting a lean — no contest. Keep the champion in mind. It will reappear when substances dissolve, and it sits at the top of the census table below.' },
    { kind: 'heading', text: 'The Boiling-Point Register Ladder' },
    { kind: 'para', text: 'Now put the ladder to work on numbers. Boiling is a tug-versus-heat contest. In a liquid, tugs hold every molecule in the crowd while heat shakes them. Boiling happens at the temperature where shaking beats holding everywhere — where molecules across the liquid can tear free and fly. So a deeper tug needs a higher boiling point. The boiling point is a tug-meter. Read it, and you have weighed the forces. Chemists keep careful registers of boiling points, and this lesson\u2019s register holds three famous pairs. Quote them, never guess them.' },
    { kind: 'para', text: 'Read the register aloud, pair by pair. Water boils at 373 K. Its family-mate H₂S boils at just 213 K — a gap of 160 K. HF boils at 293 K. Its mate HCl boils at 188 K — a gap of 105 K. NH₃ boils at 240 K. Its mate PH₃ boils at 186 K — a gap of 54 K. Now stare at the pairs. In every pair, the second partner is HEAVIER: S outweighs O, Cl outweighs F, P outweighs N. Heavier clouds mean bigger wobbles, so the heavier mate owns the bigger dispersion tug. If dispersion were the whole story, the heavier mate would boil HIGHER. Instead it boils far LOWER. The register is shouting an anomaly at you.' },
    { kind: 'para', text: 'The anomaly resolves in one rule. The light partner in each pair carries its H on N, O or F — and weaves hydrogen bonds. Water runs the O–H···O web. HF chains up as H–F···F–H. NH₃ links N–H···N. Each web adds a rung-three grip that the heavier mate can never run, because S, Cl and P are too big and too padded to expose their H. The hydrogen bond outweighs every extra wobble the heavier atom buys. Wherever N, O or F sits, the boiling point leaps. That is the whole mystery, and it is why the register is quoted and never guessed.' },
    { kind: 'para', text: 'Make the register your own. Quote water 373 K against H₂S 213 K. Quote HF 293 K against HCl 188 K. Quote NH₃ 240 K against PH₃ 186 K. Three pairs, three anomalies, one cause. When an exam asks why water boils so high for such a small molecule, the answer is not mass. It is not gravity. It is not hydrogen\u2019s fame. It is the web: H on O reaching a lone pair, multiplied by trillions.' },
    { kind: 'heading', text: 'The Liquid State: Held but Sliding' },
    { kind: 'para', text: 'Now gather the census and explain the star of the show: the liquid itself. Every state of matter is one battle. Intermolecular tugs pull molecules together; thermal energy shakes them apart. The state you see is whoever is winning. In a SOLID, tugs win completely. Molecules sit in fixed sites of a lattice, jiggling in place but never trading places. Shape and volume both hold. In a GAS, heat wins completely. Tugs are too faint to gather anyone. Molecules fly free and fill every corner of the room. Between the two extremes runs the liquid — the state of the truce.' },
    { kind: 'para', text: 'The liquid truce works like this. The tugs are still strong enough to hold the crowd together. So a liquid keeps its volume and refuses to expand and fill the room. But the thermal energy is strong enough to let every molecule slide past its neighbours and swap seats. Hold hands in a tight crowd and shuffle. The crowd stays one crowd, yet people keep changing who stands beside them. That is a liquid. Chemists call it the sliding-cohesive state. Cohesive, because tugs hold the crowd. Sliding, because heat shuffles the seats. It is why water pours from a bottle, yet still fills a glass exactly to the brim and no further.' },
    { kind: 'para', text: 'Return to the dew drop, and read it with new eyes. Why round? The O–H···O web pulls the surface crowd inward, gathering the drop into the tightest shape — a bead. Why does the bead sit on the blade instead of flying? The web holds the crowd while the blade and gravity keep it placed. Why does the whole lawn dry by noon? Heat climbs until, molecule by molecule, the shaking beats the web at the surface, and the crowd escapes as vapour. One battle — tugs against heat — explains the beads, the clinging and the drying. The next lesson turns that battle into numbers: vapour pressure, surface tension and viscosity. Today you own the physics beneath them.' },
    { kind: 'callout', tone: 'insight', title: 'The truce is the takeaway', text: 'If you keep one sentence from this lesson, keep this one. Liquids are held but sliding. Forces hold; thermal energy slides. Solids are held and locked. Gases are free. Every property of a liquid you will ever meet — evaporation, boiling, surface tension, viscosity, dew, raindrops — is the truce wearing different clothes. When the next lesson prices the truce in pascals and newtons, you will already know what it is pricing.' },
    { kind: 'heading', text: 'The Formal Definitions' },
    { kind: 'para', text: 'The tour is done. Now let the formal definitions arrive — the boxed kind your syllabus quotes. Three belong in boxes: the umbrella term, the specialist rung, and the champion rung. Each box carries its five-year-old translation. Read the formal sentence first. Then read the small words.' },
    { kind: 'callout', tone: 'definition', title: 'Intermolecular forces', text: 'Intermolecular forces are the attractions between neighbouring molecules — the forces that hold a substance together as a liquid or a solid and must be paid in heat to melt or boil it. They act BETWEEN molecules, never inside them. The chemical bonds INSIDE each molecule are intramolecular and far stronger: boiling water tears no O–H bond. Chemists rank them weakest to strongest as dispersion, dipole-dipole, hydrogen bond, ion-dipole. In five-year-old words: they are the magnets between molecules. Fridge magnets hold your drawing gently, from the outside. Nobody takes the magnet apart to let go of the drawing — and boiling does not take a molecule apart either. It only peels the crowd off the fridge.' },
    { kind: 'callout', tone: 'definition', title: 'Hydrogen bond', text: 'A hydrogen bond is the attraction between a hydrogen atom bonded to a small, strongly electron-hungry atom — N, O or F — and a lone pair on a neighbouring N, O or F. It is written X–H···Y, as in water\u2019s O–H···O. The exposed δ⁺ H reaches across; the lone pair catches it. It is the strongest tug between neutral molecules, and it builds the webs that hold water, HF and NH₃ together. In five-year-old words: a sticky note is mildly tacky all over, but one corner carries a strip of stronger glue. The hydrogen bond is that glue strip on a molecule. H must ride on N, O or F, and it must find a lone pair to stick to.' },
    { kind: 'callout', tone: 'definition', title: 'Ion-dipole force', text: 'An ion-dipole force is the attraction between a full ionic charge and the permanent dipole of a polar molecule. The ion grips the molecule\u2019s oppositely charged end — Na⁺ facing the O(δ⁻) side of water. It is the strongest intermolecular force in this lesson\u2019s census, because a full charge pulls harder than any partial charge. Six waters close around Na⁺ as the shell Na⁺·(H₂O)₆. In five-year-old words: a full magnet versus a half magnet. A whole magnet snaps onto the fridge door; the little partial charges only tug. When salt meets water, every ion gets its own crowd of water magnets.' },
    { kind: 'terms', items: [
      { term: 'intermolecular force', def: 'the tug BETWEEN neighbouring molecules; it decides melting, boiling and the liquid state itself.' },
      { term: 'intramolecular bond', def: 'the strong bond INSIDE one molecule — the O–H bonds of H₂O; boiling never touches it.' },
      { term: 'dispersion (London) force', def: 'the universal rung: a momentary electron-cloud wobble induces a matching wobble in a neighbour; it grows with size.' },
      { term: 'instantaneous dipole', def: 'the fleeting δ⁺/δ⁻ split a cloud makes at one instant of its wobble.' },
      { term: 'polar molecule (dipole)', def: 'a molecule with permanent δ⁺ and δ⁻ ends, drawn by unequal electron sharing.' },
      { term: 'dipole-dipole force', def: 'the alignment tug between two permanent dipoles, minus-end to plus-end, like fridge magnets.' },
      { term: 'hydrogen bond', def: 'the specialist giant: H riding on N, O or F reaching a lone pair on another N, O or F — written O–H···O.' },
      { term: 'lone pair', def: 'a pair of valence electrons held by one atom but not used in any bond; the hydrogen bond\u2019s target.' },
      { term: 'ion-dipole force', def: 'the champion: a full ionic charge gripping the charged end of a polar molecule — Na⁺·(H₂O)₆.' },
      { term: 'hydration shell', def: 'the cluster of waters an ion drags with it in solution — six waters around Na⁺.' },
      { term: 'boiling point', def: 'the temperature at which thermal energy beats the deepest tug everywhere in the liquid; a tug-meter in kelvin.' },
    ] },
    { kind: 'table', caption: 'the four-tug census: what each force needs, its rank from weakest to strongest, and where you meet it', head: ['the force', 'what it needs', 'its rank', 'where you meet it'], rows: [
      ['dispersion (London) force', 'any two molecules — a cloud wobble induces a matching wobble; grows with size', '1 — weakest, but universal', 'iodine solid, bromine liquid, chlorine gas; liquid helium and liquid nitrogen'],
      ['dipole-dipole force', 'two permanent dipoles snapping δ⁺ to δ⁻, like fridge magnets', '2 — stronger, polar molecules only', 'HCl neighbours in liquid hydrogen chloride'],
      ['hydrogen bond', 'H riding on N, O or F reaching a lone pair on another N, O or F', '3 — the specialist giant', 'water\u2019s O–H···O web; HF chains; NH₃ links'],
      ['ion-dipole force', 'a full ion gripping a polar molecule\u2019s charged end', '4 — strongest', 'Na⁺·(H₂O)₆ — six waters hugging a sodium ion'],
    ] },
    { kind: 'heading', text: 'Four Pictures That Pin the Census' },
    { kind: 'para', text: 'Words done. Now four pictures, one per big idea, in the order you learned them. Read each caption, then read the drawing, then return to the text that names it. Pictures are not decoration here; they are the census drawn to the scale of understanding.' },
    { kind: 'para', text: 'First, the ladder itself. The strength-ladder figure below stacks all four rungs in one frame — weakest at the bottom, champion on top. Notice what each rung demands of its partners. Notice also the footer: real liquids mix several tugs at once, and the boiling point rides the deepest one. When you finish the gallery, return to this figure and run the census table against it. The two agree rung for rung.' },
    { kind: 'figure', caption: 'the four-tug strength ladder: dispersion, dipole-dipole, hydrogen bond, ion-dipole — weakest at the bottom, champion on top', svg: fphys9G(680, 472, 'The four-tug strength ladder: four stacked rungs from weakest to strongest — dispersion for any two molecules, dipole-dipole for polar pairs, the hydrogen bond for H on N O or F reaching a lone pair, and ion-dipole where a full ion grips a polar molecule, with a stronger-to-weaker arrow beside the rungs', [
      t9g(340, 26, 'the four-tug strength ladder — weakest at the bottom, strongest on top', 15, f9G.ink, 'middle', '700'),
      t9g(340, 46, 'each rung needs more than the rung below; every molecule owns rung 1', 11, f9G.skyInk),
      a9g(20, 392, 20, 84, f9G.red, 2.2),
      t9g(21, 52, 'stronger', 10, f9G.red),
      t9g(20, 408, 'weaker', 10, f9G.tealInk),
      b9g(40, 64, 600, 74, f9G.panel2, f9G.red),
      t9g(64, 97, '4 · ion-dipole — the champion', 13.5, f9G.ink, 'start', '700'),
      t9g(64, 122, 'a full ion grips the charged end of a polar molecule (Na⁺ in water)', 10.5, f9G.ink, 'start'),
      b9g(520, 87, 104, 28, f9G.white, f9G.red, 14),
      t9g(572, 105, 'strongest', 11, f9G.red),
      b9g(40, 152, 600, 74, f9G.panel, f9G.orange),
      t9g(64, 185, '3 · hydrogen bond — the specialist', 13.5, f9G.ink, 'start', '700'),
      t9g(64, 210, 'H riding on N, O or F reaches a lone pair — water\u2019s O–H···O', 10.5, f9G.ink, 'start'),
      b9g(520, 175, 104, 28, f9G.white, f9G.orange, 14),
      t9g(572, 193, 'very strong', 11, f9G.orange),
      b9g(40, 240, 600, 74, f9G.ice, f9G.amber),
      t9g(64, 273, '2 · dipole-dipole — the polar pair-up', 13.5, f9G.ink, 'start', '700'),
      t9g(64, 298, 'two polar molecules snap their δ⁺ and δ⁻ ends together', 10.5, f9G.ink, 'start'),
      b9g(520, 263, 104, 28, f9G.white, f9G.amber, 14),
      t9g(572, 281, 'stronger', 11, f9G.amber),
      b9g(40, 328, 600, 74, f9G.white, f9G.teal),
      t9g(64, 361, '1 · dispersion (London) — the universal tug', 13.5, f9G.ink, 'start', '700'),
      t9g(64, 386, 'any two molecules — a wobble induces a wobble; grows with size', 10.5, f9G.ink, 'start'),
      b9g(520, 351, 104, 28, f9G.white, f9G.teal, 14),
      t9g(572, 369, 'weakest', 11, f9G.tealInk),
      b9g(40, 412, 600, 52, f9G.panel, f9G.sky, 6),
      t9g(340, 432, 'rank is a ladder, not a wall: a real liquid mixes several tugs at once', 12, f9G.ink),
      t9g(340, 452, 'boiling point rides the deepest tug a substance can run', 11.5, f9G.skyInk),
    ]) },
    { kind: 'para', text: 'Second, the specialist in action. The anatomy figure below draws one central water molecule and its web: two hydrogen bonds arriving at its lone pairs, two leaving from its H hooks — four neighbours in all. Find the three symbols of the story: the δ⁻ on oxygen, the δ⁺ on each H, and the dashed O–H···O bridges between them. Then count the neighbours. Two in, two out. That is the web that lifts water 160 K above H₂S.' },
    { kind: 'figure', caption: 'water\u2019s hydrogen-bond anatomy: two O–H···O bonds arrive at the lone pairs, two leave from the H hooks — four neighbours in all', svg: fphys9G(680, 400, 'Water hydrogen-bond anatomy: a central water molecule with delta minus on oxygen and delta plus on its two hydrogens catches two dashed hydrogen bonds from neighbouring waters at its two lone pairs and reaches out with its two hydrogens to two more neighbours, forming the O H O web', [
      t9g(340, 24, 'water\u2019s hydrogen-bond anatomy — the O–H···O web', 15, f9G.ink, 'middle', '700'),
      t9g(244, 58, 'neighbour water', 10.5, f9G.skyInk, 'end'),
      c9g(340, 54, 18, f9G.red),
      t9gp(340, 59, 'O', 13, f9G.white, 'middle', '700'),
      l9g(340, 72, 340, 79, f9G.blue, 2.5),
      c9g(340, 88, 9, f9G.white, f9G.blue, 1.5),
      t9g(340, 92, 'H', 10.5, f9G.ink),
      t9g(356, 94, 'δ⁺', 11, f9G.orange, 'start'),
      l9g(340, 99, 340, 138, f9G.teal, 2, '4 4'),
      t9g(354, 122, 'a hydrogen bond', 11, f9G.tealInk, 'start'),
      t9g(300, 128, 'two lone pairs', 10.5, f9G.ink, 'end'),
      d9g(322, 150, f9G.ink, 2.5), d9g(330, 155, f9G.ink, 2.5), d9g(350, 155, f9G.ink, 2.5), d9g(358, 150, f9G.ink, 2.5),
      c9g(340, 190, 24, f9G.red),
      t9gp(340, 196, 'O', 14, f9G.white, 'middle', '700'),
      t9g(302, 172, 'δ⁻', 12, f9G.blue, 'end'),
      l9g(322, 208, 306, 218, f9G.blue, 2.5), l9g(358, 208, 374, 218, f9G.blue, 2.5),
      c9g(300, 222, 10, f9G.white, f9G.blue, 1.5),
      t9g(300, 226, 'H', 10.5, f9G.ink),
      c9g(380, 222, 10, f9G.white, f9G.blue, 1.5),
      t9g(380, 226, 'H', 10.5, f9G.ink),
      t9g(300, 250, 'δ⁺', 11, f9G.orange, 'middle'), t9g(380, 250, 'δ⁺', 11, f9G.orange, 'middle'),
      t9g(402, 214, 'H(δ⁺) → lone pair', 10.5, f9G.tealInk, 'start'),
      l9g(388, 228, 434, 263, f9G.teal, 2, '4 4'),
      d9g(440, 262, f9G.ink, 2.5), d9g(446, 268, f9G.ink, 2.5),
      c9g(470, 290, 18, f9G.red),
      t9gp(470, 295, 'O', 13, f9G.white, 'middle', '700'),
      t9g(470, 326, 'neighbour water', 10.5, f9G.skyInk),
      l9g(291, 228, 243, 262, f9G.teal, 2, '4 4'),
      d9g(232, 270, f9G.ink, 2.5), d9g(238, 264, f9G.ink, 2.5),
      c9g(206, 292, 18, f9G.red),
      t9gp(206, 297, 'O', 13, f9G.white, 'middle', '700'),
      t9g(206, 326, 'neighbour water', 10.5, f9G.skyInk),
      t9g(104, 158, 'neighbour water', 10.5, f9G.skyInk),
      c9g(104, 190, 18, f9G.red),
      t9gp(104, 195, 'O', 13, f9G.white, 'middle', '700'),
      l9g(122, 190, 127, 190, f9G.blue, 2.5),
      c9g(136, 190, 9, f9G.white, f9G.blue, 1.5),
      t9g(136, 194, 'H', 10.5, f9G.ink),
      t9g(136, 214, 'δ⁺', 11, f9G.orange),
      l9g(147, 190, 308, 190, f9G.teal, 2, '4 4'),
      t9g(240, 208, 'another bond lands on O', 10.5, f9G.tealInk),
      b9g(24, 344, 632, 48, f9G.panel, f9G.sky, 6),
      t9g(340, 362, 'the rule: H must ride on N, O or F, and reach a lone pair on one of them', 12, f9G.ink),
      t9g(340, 381, 'two bonds out from its H hooks, two bonds in to its lone pairs — the O–H···O net', 11.5, f9G.skyInk),
    ]) },
    { kind: 'para', text: 'Third, the register as a skyline. The anomaly figure below plots the three famous pairs as twin towers — and every light partner towers over its heavier mate. The tag under each tower names the reason: H bonds where N, O or F sits, none where S, Cl or P sits. Three pairs, three anomalies, one rule. Keep the numbers exact: 373 over 213, 293 over 188, 240 over 186.' },
    { kind: 'figure', caption: 'the boiling-point register as a skyline: water 373 K over H₂S 213 K, HF 293 K over HCl 188 K, NH₃ 240 K over PH₃ 186 K', svg: fphys9G(680, 440, 'Boiling-point register skyline: three twin-tower panels — water 373 kelvin over H two S 213 kelvin, HF 293 kelvin over HCl 188 kelvin, NH three 240 kelvin over PH three 186 kelvin — the lighter partner always towers because it weaves hydrogen bonds', [
      t9g(340, 26, 'the boiling-point register — three famous anomalies', 15, f9G.ink, 'middle', '700'),
      t9g(340, 46, 'bar heights are proportional to boiling point in kelvin', 10.5, f9G.skyInk),
      b9g(24, 58, 204, 290, f9G.white, f9G.sep),
      t9g(126, 80, 'water vs H₂S', 12.5, f9G.ink),
      b9g(56, 111, 44, 189, f9G.sky, f9G.skyInk, 4),
      t9g(78, 103, '373 K', 12, f9G.ink),
      b9g(132, 192, 44, 108, f9G.amber, f9G.amber, 4),
      t9g(154, 184, '213 K', 12, f9G.ink),
      l9g(40, 300, 212, 300, f9G.ink, 1.5),
      t9g(78, 318, 'H₂O', 12, f9G.ink),
      t9g(154, 318, 'H₂S', 12, f9G.ink),
      t9g(78, 336, 'H bonds!', 10, f9G.red),
      t9g(154, 336, 'no H bond', 10, f9G.ink),
      b9g(240, 58, 204, 290, f9G.white, f9G.sep),
      t9g(342, 80, 'HF vs HCl', 12.5, f9G.ink),
      b9g(272, 151, 44, 149, f9G.sky, f9G.skyInk, 4),
      t9g(294, 143, '293 K', 12, f9G.ink),
      b9g(348, 205, 44, 95, f9G.amber, f9G.amber, 4),
      t9g(370, 197, '188 K', 12, f9G.ink),
      l9g(256, 300, 428, 300, f9G.ink, 1.5),
      t9g(294, 318, 'HF', 12, f9G.ink),
      t9g(370, 318, 'HCl', 12, f9G.ink),
      t9g(294, 336, 'H bonds!', 10, f9G.red),
      t9g(370, 336, 'no H bond', 10, f9G.ink),
      b9g(456, 58, 204, 290, f9G.white, f9G.sep),
      t9g(558, 80, 'NH₃ vs PH₃', 12.5, f9G.ink),
      b9g(488, 178, 44, 122, f9G.sky, f9G.skyInk, 4),
      t9g(510, 170, '240 K', 12, f9G.ink),
      b9g(564, 206, 44, 94, f9G.amber, f9G.amber, 4),
      t9g(586, 198, '186 K', 12, f9G.ink),
      l9g(472, 300, 644, 300, f9G.ink, 1.5),
      t9g(510, 318, 'NH₃', 12, f9G.ink),
      t9g(586, 318, 'PH₃', 12, f9G.ink),
      t9g(510, 336, 'H bonds!', 10, f9G.red),
      t9g(586, 336, 'no H bond', 10, f9G.ink),
      b9g(24, 360, 632, 60, f9G.panel, f9G.sky, 6),
      t9g(340, 382, 'in each pair the heavier partner boils LOWER — the light one weaves the H bonds', 12.5, f9G.ink),
      t9g(340, 404, 'the anomaly sits exactly where N, O or F sits: H₂O, HF, NH₃ carry it; H₂S, HCl, PH₃ cannot', 11.5, f9G.skyInk),
    ]) },
    { kind: 'para', text: 'Fourth, the freedom map. The state map below sets the same crowd of molecules in three frames: locked in a lattice, sliding while cohesion holds, and flying free. Find the truce in the middle frame — faint grip lines between neighbours, one molecule caught mid-slide. That middle frame is this lesson\u2019s destination, and the dew drop lives there.' },
    { kind: 'figure', caption: 'the freedom map: solids locked, liquids sliding-cohesive, gases free — the liquid frame is the truce', svg: fphys9G(680, 400, 'Freedom map: the same molecular crowd in three panels — solid molecules locked in a lined lattice, liquid molecules sliding while faint grip lines hold the crowd and one molecule hops mid-slide, gas molecules flying apart with dashed motion arrows — the liquid panel is the held-but-sliding truce', [
      t9g(340, 24, 'the freedom map — locked, sliding, free', 15, f9G.ink, 'middle', '700'),
      b9g(24, 44, 204, 252, f9G.panel, f9G.teal),
      t9g(126, 66, 'solid — locked', 12.5, f9G.tealInk),
      l9g(60, 96, 188, 96, f9G.skyInk, 1), l9g(60, 128, 188, 128, f9G.skyInk, 1), l9g(60, 160, 188, 160, f9G.skyInk, 1), l9g(60, 192, 188, 192, f9G.skyInk, 1),
      l9g(60, 96, 60, 192, f9G.skyInk, 1), l9g(92, 96, 92, 192, f9G.skyInk, 1), l9g(124, 96, 124, 192, f9G.skyInk, 1), l9g(156, 96, 156, 192, f9G.skyInk, 1), l9g(188, 96, 188, 192, f9G.skyInk, 1),
      c9g(60, 96, 9, f9G.sky, f9G.white, 1.2), c9g(92, 96, 9, f9G.sky, f9G.white, 1.2), c9g(124, 96, 9, f9G.sky, f9G.white, 1.2), c9g(156, 96, 9, f9G.sky, f9G.white, 1.2), c9g(188, 96, 9, f9G.sky, f9G.white, 1.2),
      c9g(60, 128, 9, f9G.sky, f9G.white, 1.2), c9g(92, 128, 9, f9G.sky, f9G.white, 1.2), c9g(124, 128, 9, f9G.sky, f9G.white, 1.2), c9g(156, 128, 9, f9G.sky, f9G.white, 1.2), c9g(188, 128, 9, f9G.sky, f9G.white, 1.2),
      c9g(60, 160, 9, f9G.sky, f9G.white, 1.2), c9g(92, 160, 9, f9G.sky, f9G.white, 1.2), c9g(124, 160, 9, f9G.sky, f9G.white, 1.2), c9g(156, 160, 9, f9G.sky, f9G.white, 1.2), c9g(188, 160, 9, f9G.sky, f9G.white, 1.2),
      c9g(60, 192, 9, f9G.sky, f9G.white, 1.2), c9g(92, 192, 9, f9G.sky, f9G.white, 1.2), c9g(124, 192, 9, f9G.sky, f9G.white, 1.2), c9g(156, 192, 9, f9G.sky, f9G.white, 1.2), c9g(188, 192, 9, f9G.sky, f9G.white, 1.2),
      t9g(126, 238, 'tugs lock every site', 10.5, f9G.ink),
      t9g(126, 256, 'energy only jiggles', 10.5, f9G.skyInk),
      b9g(240, 44, 204, 252, f9G.panel2, f9G.amber),
      t9g(342, 66, 'liquid — sliding-cohesive', 12.5, f9G.amber),
      l9g(288, 100, 330, 118, f9G.skyInk, 1), l9g(330, 118, 372, 96, f9G.skyInk, 1), l9g(288, 100, 300, 152, f9G.skyInk, 1),
      l9g(300, 152, 346, 158, f9G.skyInk, 1), l9g(330, 118, 390, 140, f9G.skyInk, 1), l9g(346, 158, 378, 186, f9G.skyInk, 1),
      l9g(282, 196, 330, 204, f9G.skyInk, 1), l9g(330, 204, 396, 222, f9G.skyInk, 1), l9g(300, 244, 352, 246, f9G.skyInk, 1),
      a9g(338, 109, 392, 84, f9G.amber, 1.6, '3 3'),
      c9g(288, 100, 9, f9G.sky, f9G.white, 1.2), c9g(330, 118, 9, f9G.sky, f9G.white, 1.2), c9g(372, 96, 9, f9G.sky, f9G.white, 1.2),
      c9g(300, 152, 9, f9G.sky, f9G.white, 1.2), c9g(346, 158, 9, f9G.sky, f9G.white, 1.2), c9g(390, 140, 9, f9G.sky, f9G.white, 1.2),
      c9g(282, 196, 9, f9G.sky, f9G.white, 1.2), c9g(330, 204, 9, f9G.sky, f9G.white, 1.2), c9g(378, 186, 9, f9G.sky, f9G.white, 1.2),
      c9g(300, 244, 9, f9G.sky, f9G.white, 1.2), c9g(352, 246, 9, f9G.sky, f9G.white, 1.2), c9g(396, 222, 9, f9G.sky, f9G.white, 1.2),
      t9g(342, 272, 'tugs hold the crowd', 10.5, f9G.ink),
      t9g(342, 288, 'energy slides neighbours', 10.5, f9G.skyInk),
      b9g(456, 44, 204, 252, f9G.white, f9G.red),
      t9g(558, 66, 'gas — free', 12.5, f9G.red),
      a9g(509, 101, 566, 80, f9G.red, 1.6, '5 4'),
      a9g(616, 124, 640, 110, f9G.red, 1.6, '5 4'),
      a9g(508, 191, 472, 170, f9G.red, 1.6, '5 4'),
      a9g(613, 240, 648, 250, f9G.red, 1.6, '5 4'),
      c9g(500, 104, 9, f9G.sky, f9G.white, 1.2), c9g(608, 128, 9, f9G.sky, f9G.white, 1.2),
      c9g(516, 196, 9, f9G.sky, f9G.white, 1.2), c9g(604, 236, 9, f9G.sky, f9G.white, 1.2),
      t9g(558, 272, 'tugs too faint to matter', 10.5, f9G.ink),
      t9g(558, 288, 'energy flies free', 10.5, f9G.skyInk),
      b9g(24, 308, 632, 56, f9G.panel, f9G.sky, 6),
      t9g(340, 330, 'the liquid state is the truce: forces hold the crowd, thermal energy slides it', 12.5, f9G.ink),
      t9g(340, 352, 'solids are locked, liquids slide-cohesive, gases are free — one battle, three outcomes', 11.5, f9G.skyInk),
    ]) },
    { kind: 'para', text: 'That closes the gallery. Four figures, four anchors: the ladder ranks the tugs, the anatomy shows the web, the skyline quotes the register, and the map places the liquid state. Now practise until the census is yours. The exercises below walk the three classic moves — ranking by boiling point, closing the water-versus-H₂S gap, and classifying tugs — then push into the champion and the truce.' },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L2', questions: [
        { q: 'Here are four substances from the register: H₂S, NH₃, HF and H₂O. Rank them from lowest to highest boiling point, and name the deepest tug each one runs. Then explain why the order is not the order of mass.',
          solution: [
            'List the register first: H₂S boils at 213 K, NH₃ at 240 K, HF at 293 K and H₂O at 373 K.',
            'Now, name the deepest tug each runs. H₂S owns dispersion plus a small dipole-dipole tug — S never plays the hydrogen-bond game. NH₃ adds an N–H···N hydrogen bond on top. HF runs a strong H···F hydrogen bond. H₂O runs the full O–H···O web, two hooks and two chairs per molecule.',
            'So, sort by tug depth, and the register agrees: the deepest tug wins the highest boiling point. H₂S (213 K) < NH₃ (240 K) < HF (293 K) < H₂O (373 K).',
            'Check the mass trap: H₂S, at 34 u, looks like it should win on size, yet it sits lowest. Mass grows dispersion a little. The hydrogen bond grows the grip a lot.',
            'Hence, the order by boiling point is H₂S 213 K, then NH₃ 240 K, then HF 293 K, then H₂O 373 K — exactly the depth of each substance\u2019s deepest tug.',
          ],
          answer: 'H₂S 213 K < NH₃ 240 K < HF 293 K < H₂O 373 K — ranked by the deepest tug each substance runs' },
        { q: 'Water and H₂S look like sisters — O and S sit in the same family of the periodic table. Yet water boils at 373 K and H₂S boils at 213 K. Explain the 160 K gap from the tugs alone, and defeat the mass objection on the way.',
          solution: [
            'State the register: H₂O boils at 373 K; H₂S boils at 213 K. The gap is 373 − 213 = 160 K.',
            'Now, weigh the rivals. H₂S is the heavier sister — S (32 u) outweighs O (16 u). Heavier electron clouds wobble more, so H₂S actually owns the bigger dispersion tug.',
            'So, dispersion cannot explain the gap; it points the wrong way. The gap must come from a tug H₂S cannot run at all. Water\u2019s H atoms ride on O — small and electron-hungry — so each water weaves O–H···O bonds into a four-neighbour web. H₂S\u2019s H atoms ride on S — big, padded, gentle — so no hydrogen bond forms.',
            'Hence, 160 K of boiling point is the hydrogen bond\u2019s price tag. Escape from liquid water needs enough heat to tear the web. Escape from liquid H₂S needs only enough heat to beat faint wobbles.',
            'The census closes it: quote the register — 373 K against 213 K — and credit the gap to the O–H···O web, never to mass.',
          ],
          answer: 'the 160 K gap (373 K vs 213 K) is the O–H···O hydrogen-bond web — H₂S, with H on big soft S, cannot weave it',
          figures: [{ caption: 'the water-versus-H₂S gap: heavier H₂S still boils 160 K lower, because only water weaves the O–H···O web', svg: fphys9G(640, 330, 'Water versus H two S gap: two bars show 373 kelvin against 213 kelvin on one baseline, and a side panel explains that the 160 kelvin gap is the O H O web since heavier H two S boils lower', [
            t9g(320, 24, 'the water-versus-H₂S gap — one tug, 160 kelvin', 14, f9G.ink, 'middle', '700'),
            l9g(60, 240, 300, 240, f9G.ink, 1.5),
            b9g(90, 54, 44, 186, f9G.sky, f9G.skyInk, 4),
            t9g(112, 46, '373 K', 12, f9G.ink),
            b9g(210, 133, 44, 107, f9G.amber, f9G.amber, 4),
            t9g(232, 125, '213 K', 12, f9G.ink),
            t9g(112, 258, 'H₂O', 12, f9G.ink),
            t9g(232, 258, 'H₂S', 12, f9G.ink),
            t9g(112, 276, 'O–H···O web', 10, f9G.red),
            t9g(232, 276, 'only faint tugs', 10, f9G.ink),
            b9g(320, 60, 296, 180, f9G.panel, f9G.sky, 6),
            t9g(468, 84, 'the gap = 373 − 213 = 160 K', 12.5, f9G.ink, 'middle', '700'),
            t9g(468, 106, 'H₂S is HEAVIER (S > O), so its', 11, f9G.ink),
            t9g(468, 124, 'dispersion is bigger — yet it', 11, f9G.ink),
            t9g(468, 142, 'boils 160 K lower. The H bond', 11, f9G.ink),
            t9g(468, 160, 'outweighs every extra wobble.', 11, f9G.ink),
            t9g(468, 186, 'escape needs 373 K of heat', 11, f9G.skyInk),
            t9g(468, 204, 'to tear the O–H···O web.', 11, f9G.skyInk),
            b9g(24, 288, 592, 30, f9G.white, f9G.sep, 4),
            t9g(320, 306, 'register: H₂O 373 K · H₂S 213 K — quote it, never guess it', 11.5, f9G.skyInk),
          ]) }] },
        { q: 'Sort each neighbour pair below into its deepest tug, and give the tug\u2019s rank on the ladder: CH₄ touching CH₄; HCl touching HCl; H₂O touching H₂O; Na⁺ meeting a water molecule in brine.',
          solution: [
            'Ask one question per pair: what does each partner own? A wobbling cloud, a permanent dipole, an H on N/O/F, or a full charge?',
            'Now, CH₄···CH₄. Methane is symmetric — no dipole, no H on N/O/F, no ion. Only the universal wobble runs. Deepest tug: dispersion, rank 1.',
            'Now, HCl···HCl. Chlorine pulls electrons, so H wears δ⁺ and Cl wears δ⁻ — a permanent dipole. Neighbours snap minus-to-plus like fridge magnets. Deepest tug: dipole-dipole, rank 2, with dispersion running underneath as always.',
            'Now, H₂O···H₂O. Polar ends PLUS H riding on O, reaching O\u2019s lone pairs. Deepest tug: the hydrogen bond, rank 3 — the O–H···O web.',
            'Now, Na⁺···H₂O in brine. A full ionic charge grips the O(δ⁻) end of each water. Deepest tug: ion-dipole, rank 4 — the champion. Six waters form the shell around Na⁺.',
            'So, the census completes: dispersion, dipole-dipole, hydrogen bond, ion-dipole — ranks 1 to 4, one per pair.',
            'Hence, the deepest tugs are CH₄···CH₄ dispersion, HCl···HCl dipole-dipole, H₂O···H₂O hydrogen bond, and Na⁺–water ion-dipole.',
          ],
          answer: 'CH₄ dispersion (rank 1) · HCl dipole-dipole (rank 2) · H₂O hydrogen bond (rank 3) · Na⁺–water ion-dipole (rank 4)' },
      ] },
      { level: 'L4', questions: [
        { q: 'HF boils at 293 K. HCl boils at 188 K. HF is the LIGHTER partner, yet it boils 105 K higher. Explain the anomaly with the rule of the hydrogen bond, and say what F has that Cl lacks.',
          solution: [
            'Quote the register: HF 293 K; HCl 188 K. The gap is 293 − 188 = 105 K, and it favours the lighter molecule — an anomaly.',
            'Now, ask who can weave. F is small and electron-hungry, so H in HF sits exposed — δ⁺ and nearly naked. One HF\u2019s H reaches the lone pair on the next F: H–F···F–H chains grip hard.',
            'Now, watch Cl. It is big and padded. Its electron cloud cushions the δ⁺ H, and no hydrogen bond forms in HCl. HCl keeps dispersion plus its dipole-dipole snap — respectable, but rank 2 at best.',
            'So, the tug ladders differ. HF runs rank 3, the hydrogen bond. HCl tops out at rank 2, dipole-dipole. A rank 3 grip beats every rank 2 grip of comparable size.',
            'Check the register\u2019s pattern: H₂O 373 K vs H₂S 213 K, HF 293 K vs HCl 188 K, NH₃ 240 K vs PH₃ 186 K — the same anomaly every time the light partner carries N, O or F.',
            'Hence, the 105 K gap is the hydrogen bond\u2019s work: F is small and electron-hungry, Cl is big and cushioned.',
          ],
          answer: 'HF boils 105 K above HCl (293 K vs 188 K) because F weaves H–F···F–H hydrogen bonds; big padded Cl cannot',
          figures: [{ caption: 'the HF-versus-HCl gap: 105 K paid in hydrogen bonds — F small and electron-hungry, Cl big and cushioned', svg: fphys9G(640, 330, 'HF versus HCl gap: two bars show 293 kelvin against 188 kelvin on one baseline, and a side panel explains the 105 kelvin gap as the hydrogen bond that small electron-hungry F weaves and big padded Cl cannot', [
            t9g(320, 24, 'the HF-versus-HCl gap — 105 kelvin of hydrogen bond', 14, f9G.ink, 'middle', '700'),
            l9g(60, 240, 300, 240, f9G.ink, 1.5),
            b9g(90, 93, 44, 147, f9G.sky, f9G.skyInk, 4),
            t9g(112, 85, '293 K', 12, f9G.ink),
            b9g(210, 146, 44, 94, f9G.amber, f9G.amber, 4),
            t9g(232, 138, '188 K', 12, f9G.ink),
            t9g(112, 258, 'HF', 12, f9G.ink),
            t9g(232, 258, 'HCl', 12, f9G.ink),
            t9g(112, 276, 'H···F chains', 10, f9G.red),
            t9g(232, 276, 'no H bond', 10, f9G.ink),
            b9g(320, 60, 296, 180, f9G.panel2, f9G.orange, 6),
            t9g(468, 84, 'the gap = 293 − 188 = 105 K', 12.5, f9G.ink, 'middle', '700'),
            t9g(468, 106, 'F is small and electron-hungry,', 11, f9G.ink),
            t9g(468, 124, 'so H–F···F–H chains grip hard.', 11, f9G.ink),
            t9g(468, 142, 'Cl is big and padded — its δ⁺ H', 11, f9G.ink),
            t9g(468, 160, 'is cushioned; no H bond forms.', 11, f9G.ink),
            t9g(468, 186, 'HF even boils just above room', 11, f9G.skyInk),
            t9g(468, 204, 'heat: 293 K ≈ 20 °C.', 11, f9G.skyInk),
            b9g(24, 288, 592, 30, f9G.white, f9G.sep, 4),
            t9g(320, 306, 'register: HF 293 K · HCl 188 K — the N–O–F rule decides', 11.5, f9G.skyInk),
          ]) }] },
        { q: 'Drop a pinch of salt into water. The crystal vanishes, yet water molecules are far smaller than the ions they catch. Explain which tug pays for the dissolving, and why that tug outranks every other tug in this lesson.',
          solution: [
            'Name the players. Na⁺ and Cl⁻ carry full charges. Water carries only partial ones — O wears δ⁻, H wears δ⁺.',
            'Now, watch the arrival. Each Na⁺ turns nearby waters O-end-first and grips them with ion-dipole tugs. Six waters close around it: the shell Na⁺·(H₂O)₆. Each Cl⁻ runs the mirror trick, H-ends-first.',
            'So, count the payment. Pulling Na⁺ and Cl⁻ out of the crystal costs deep ionic bonds. The shells pay it back with ion-dipole grips — the strongest tug on our ladder, because a FULL charge grabs a partial charge far harder than a partial grabs a partial.',
            'Now, rank the field. Dispersion holds any two molecules. Dipole-dipole needs two dipoles. The hydrogen bond is the specialist giant. But only ion-dipole lets a full charge join the game.',
            'Hence, ion-dipole is the champion that dissolves the salt: each Na⁺ rides in a six-water shell, and the crystal\u2019s ions trade lattice bonds for water tugs.',
          ],
          answer: 'the ion-dipole tug (rank 4) pays for dissolving: Na⁺ gathers a shell of six waters, Na⁺·(H₂O)₆ — full charge beats every partial-charge grip' },
        { q: 'A liquid flows out of a bottle, yet it never spreads to fill the whole room. A solid keeps its shape, and a gas fills everything. Explain all three behaviours with one battle — tugs against thermal energy.',
          solution: [
            'Set up the battle. Every substance runs two opponents: intermolecular tugs that hold molecules together, and thermal energy that shakes them apart.',
            'Now, the solid. Tugs dominate completely. Molecules lock into fixed lattice sites — they jiggle but never swap places. Shape and volume both stay.',
            'Now, the liquid — the truce. Tugs still hold the crowd, so volume stays fixed. But thermal energy is strong enough to let neighbours slide past and swap seats. The liquid flows yet will not expand to fill the room.',
            'Now, the gas. Thermal energy wins outright. Tugs are too faint to matter, so molecules fly free and spread through every corner.',
            'So, place dew on the map. Its drops bead up because water\u2019s tugs pull the crowd together — cohesion — while the crowd still flows along the grass.',
            'Hence, one battle explains the freedom map: solids locked, liquids held-but-sliding, gases free.',
          ],
          answer: 'solids locked (tugs win fully), liquids sliding-cohesive (tugs hold volume, heat slides neighbours), gases free (heat wins)' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check Yourself', items: [
      { q: 'Water boils at 373 K, yet H₂S — its heavier family-mate — boils at 213 K. Which tug explains the 160 K gap?',
        options: [
          'hydrogen bonds — water\u2019s O–H···O web, which H₂S cannot weave because its H rides on big, padded S',
          'gravity — H₂S is heavier, so gravity holds its molecules down until 213 K',
          'ion-dipole tugs, because both liquids carry dissolved ions at every temperature',
          'dispersion — H₂S\u2019s bigger cloud gives it the stronger grip, which is why it boils lower',
          'dipole-dipole alone; hydrogen bonds play no part in water\u2019s boiling point',
        ],
        answer: 0,
        explain: 'Option A is the pinned register: water weaves O–H···O bonds — H on O reaching a lone pair — and that rank-3 web costs 160 K of extra heat to tear. Option B invents a force: gravity never sets boiling points, tugs do. Option C fabricates ions; pure liquids run neutral tugs, and ion-dipole needs a real ion. Option D defeats itself — a STRONGER grip would RAISE the boiling point, not lower it. Option E undercounts: dipole-dipole alone is rank 2 and cannot bridge a 160 K gap; the web is the whole story.' },
      { q: 'Which of these molecules feel dispersion forces?',
        options: [
          'only polar molecules with permanent δ⁺ and δ⁻ ends',
          'only the noble gases, since nothing else tugs there',
          'only giant molecules such as iodine and long wax chains',
          'every molecule in every sample — polar or not, the cloud wobble never sleeps',
          'only molecules that carry a full ionic charge',
        ],
        answer: 3,
        explain: 'Option D is the pinned census: dispersion is the universal rung — any two molecules, a wobbling cloud inducing a wobbling cloud — so every option that fences it off fails. Option A is backwards: polar molecules feel dispersion PLUS dipole-dipole, never dispersion to the exclusion of the rest. Option B exiles the noble gases to uniqueness when they are simply the purest dispersion cases. Option C confuses the size law (bigger clouds wobble harder) with ownership — small molecules feel it too, just more gently. Option E confuses dispersion with ion-dipole, which needs a full charge that dispersion never asks for.' },
      { q: 'HF boils at 293 K while HCl boils at 188 K. The 105 K anomaly exists because…',
        options: [
          'chlorine is smaller than fluorine, so HCl packs more neatly',
          'HCl feels no intermolecular tugs of any kind',
          'F is small and electron-hungry, so HF weaves strong H–F···F–H chains while padded Cl cannot run any hydrogen bond',
          'HF is a liquid at room temperature while HCl is a gas, so the two registers cannot be compared',
          'the difference is pure accident with no tug explanation',
        ],
        answer: 2,
        explain: 'Option C is the pinned rule: H must ride on small, electron-hungry N, O or F to reach a lone pair — F qualifies, big padded Cl does not, so HF chains while HCl settles for rank 2. Option A is factually backwards — Cl is LARGER than F — and packing neatness is not the tug-meter here. Option B erases HCl\u2019s real dispersion and dipole-dipole tugs; it boils at 188 K, not in a tug-free world. Option D is a false comparison: 293 K and 188 K are both honest boiling points, and the register compares them happily. Option E gives up exactly where the lesson\u2019s rule answers.' },
      { q: 'A pinch of salt vanishes in water, and each Na⁺ ends up inside a shell of about six waters. Which tug runs that shell, and why does it win?',
        options: [
          'dispersion — the wobble alone gathers waters around the ion',
          'hydrogen bonds between the chloride ion and the oxygen atoms',
          'dipole-dipole tugs between the water molecules themselves, excluding the ion',
          'no tug at all — the ion simply drifts through the water unattended',
          'ion-dipole — the full Na⁺ charge grips each water\u2019s O(δ⁻) end, the deepest tug on the ladder',
        ],
        answer: 4,
        explain: 'Option E is the pinned champion: a FULL charge gripping a partial one outranks every partial-meets-partial tug, and the shell Na⁺·(H₂O)₆ is its portrait. Option A underprices the work — dispersion cannot pry a lattice apart or turn the waters O-end-first. Option B miswires the partners: chloride is the ion being hydrated H-end-first; it does not donate H bonds to oxygens here. Option C dissolves the ion out of the picture, ignoring that the waters reorient AROUND Na⁺. Option D denies the very tugs that pay for dissolving — the crystal\u2019s bonds must be repaid, and only ion-dipole grips can repay them.' },
      { q: 'A liquid pours from a bottle, yet never expands to fill the whole room. Which sentence states the liquid truce exactly?',
        options: [
          'its molecules carry no tugs, so nothing stops them spreading like a gas',
          'its molecules are locked into fixed lattice sites, like a solid',
          'gravity squeezes the liquid into the bottom of its container and nowhere else',
          'its hydrogen bonds snap forever, letting the liquid run away to nothing',
          'its tugs still hold the crowd together while thermal energy slides neighbours past each other — held but sliding',
        ],
        answer: 4,
        explain: 'Option E is the pinned truce: forces hold the crowd (fixed volume) while thermal energy slides the seats (flow) — sliding-cohesive in one phrase. Option A describes a gas and would let the liquid fill the room, which it never does. Option B describes a solid; locked sites cannot pour from a bottle. Option C miscredits gravity, which shapes puddles but cannot explain why a liquid keeps its volume in a sealed flask. Option D breaks the census: water\u2019s hydrogen bonds keep re-forming, and non-water liquids flow happily without any H bonds at all.' },
    ] },
  ],
}

export const lessonFphys908: Lesson = {
  id: 'pchem-vapour-surface-viscosity',
  number: '9.8',
  title: 'Vapour Pressure, Surface Tension and Viscosity of Liquids',
  concepts: [
    'vapour pressure: the escape crowd\u2019s steady push at dynamic equilibrium — water holds 2.33 × 10³ Pa at 20 °C',
    'dynamic equilibrium: escape and return running at the same rate, both crossings never stopping',
    'the boiling ceiling law: a pot boils when its vapour pressure reaches the pressure pressing on it',
    'surface tension γ: the surface\u2019s stretched skin — water holds 7.28 × 10⁻² N m⁻¹ at 20 °C',
    'capillary rise h = 2γcosθ/(ρgr): halve the radius, double the climb — 29.7 mm at r 0.5 mm, 59.4 mm at r 0.25 mm',
    'viscosity η: the layers\u2019 drag — Poiseuille flow rides r⁴, and 1 Pa·s = 10 poise',
    'heat turns all three dials: vapour pressure climbs, surface tension and viscosity fall',
  ],
  objectives: [
    'Define vapour pressure through dynamic equilibrium and quote water\u2019s 2.33 × 10³ Pa register at 20 °C.',
    'State the boiling ceiling law and explain why a mountaineer\u2019s pot boils cooler while a pressure cooker\u2019s boils hotter.',
    'Explain surface tension as the surface\u2019s inward pull and quote water\u2019s 7.28 × 10⁻² N m⁻¹ register at 20 °C.',
    'Compute capillary rise with h = 2γcosθ/(ρgr) and run the halve-the-radius-double-the-climb law through the 29.7 mm and 59.4 mm walks.',
    'Read viscosity as the layers\u2019 drag, apply Poiseuille\u2019s r⁴ law, convert with 1 Pa·s = 10 poise, and predict what heat does to all three properties.',
  ],
  prerequisites: ['pchem-intermolecular-forces-liquid-state'],
  sources: ['ncert-class-11-states-of-matter', 'openstax-chemistry-2e', 'libretexts-vdw-a8'],
  blocks: [
    { kind: 'para', text: 'The rain has just stopped. Walk to the window. Round beads of water sit on the glass, holding their perfect shapes. A fat one lets go and slides down — slowly, lazily, leaving a wet trail. A smaller one races past it. In the kitchen, a pot of water has begun to sing, and soon it will boil. Stop and ask the child\u2019s questions. Why is every drop ROUND? Why do the drops slide like honey instead of flying like gravel? Why does the pot boil at all, and why does the puddle by the door dry up without ever boiling? Your last lesson gave you the tugs — the intermolecular forces holding every liquid crowd together. It ended with a promise: the next lesson would price that truce in real numbers. This lesson keeps the promise.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-9-8-raindrops.webp', alt: 'large round raindrops resting on a dark window glass with a blurred grey rainy street beyond, each drop bulging like a tiny lens and holding its round shape against gravity while a few merge into sliding streaks', caption: 'round raindrops on dark glass — the stretched skin holding each bead, the slow sliding layers, and the escape crowd beyond them, all in one window' },
    { kind: 'para', text: 'Here is the road. Section one and two watch molecules escape a liquid\u2019s surface and meet the census called dynamic equilibrium — the balance behind VAPOUR PRESSURE. Section three turns that balance into the boiling ceiling law, the reason a pot boils at a fixed temperature. Section four zooms into the surface itself and finds why it acts like a stretched skin — SURFACE TENSION. Section five hangs a tube in water and watches the liquid CLIMB, then prices the climb with one small formula. Section six measures the drag between sliding layers — VISCOSITY — and meets the r⁴ law that runs your taps and your blood. Section seven watches heat turn all three dials at once. Then come the boxed definitions, a shelf of terms, a census table, and four pictures that pin the numbers. Six worked exercises follow, and a final quiz. Keep the raindrop in your pocket the whole way — every section will pay it back.' },
    { kind: 'heading', text: 'The Escape Meter: Vapour Pressure' },
    { kind: 'para', text: 'Start with a puddle on the playground. Where does it go? No one boiled it. No one carried it away. Yet by afternoon the grey patch on the asphalt is gone. The explanation lives at the puddle\u2019s surface. Molecules in a liquid jostle constantly — your last lesson called thermal energy the shaker that slides neighbours past each other. Some surface molecules get a lucky shake, one strong enough to tear them free of their neighbours\u2019 tugs. They leap into the air above the puddle. Chemists call that crossing EVAPORATION — molecules leaving the liquid\u2019s surface for the air. Do the same at home: a wet handshake dries; a wiped bench dries; the puddle dries. Escape is always running, whenever liquid meets air.' },
    { kind: 'para', text: 'Now seal the escape route. Pour some water into a jar and screw the lid tight. Escape keeps running — the lucky molecules still leap. But now the leapers have nowhere to go. They crowd the air gap above the water, wander, dive back, and rejoin the liquid. Chemists call that crossing CONDENSATION — molecules from the vapour returning to the liquid. So inside the sealed jar two crowds move in opposite directions at once: leaps out, dives back. At first the leaps outnumber the dives, because the air gap holds few molecules. But every minute the gap crowd grows, and the dives grow with it. Soon the two rates meet — the same number of molecules leave the surface each second as rejoin it. The gap crowd stops growing. Nothing stops moving; the two crossings simply run even. Chemists call that steady state DYNAMIC EQUILIBRIUM — an equilibrium where both crossings continue at equal rates. Dynamic, because the traffic never stops.' },
    { kind: 'callout', tone: 'insight', title: 'Equilibrium is a census, not a ceasefire', text: 'The word equilibrium fools many readers into picturing stillness. Nothing is still in that jar. Thousands of molecules escape every second; thousands return every second. Equilibrium means the two CROWDS hold steady, not the two molecules. Picture a market with one open gate in and one open gate out: if as many people enter each minute as leave, the crowd inside stays the same size while everyone keeps walking. That is the whole picture. The census stays level because the two rates tie.' },
    { kind: 'para', text: 'Now put a number on that trapped crowd. The escaped molecules wander the air gap, bumping the walls and the water surface exactly like any gas — pressure is just bump-force spread over area. The pressure those escaped molecules exert, once the two crossings run even, is called the VAPOUR PRESSURE of the liquid. Every liquid owns one at every temperature. Water, at 20 °C, holds a vapour pressure of 2.33 × 10³ Pa. Say it slowly: two point three three kilopascals. The air pressing on the same window carries about 1.013 × 10⁵ Pa — a hundred kilopascals. So the escape crowd pushes roughly forty-three times lighter than the whole atmosphere. It is a small crowd. But it is a real one, it has a measured push, and it runs every clothesline and every drying puddle you have ever met.' },
    { kind: 'para', text: 'Two honest checks. First, the jar\u2019s size does not matter. Make the air gap twice as big and the pressure still settles at 2.33 × 10³ Pa — a bigger gap just holds more escaped molecules, spread thinner, until the same push returns. Second, the amount of liquid does not matter either, as long as some liquid remains. A teaspoon and a litre in sealed jars at 20 °C both settle at the same vapour pressure. The equilibrium is set by the temperature and the liquid itself — never by the jar\u2019s furniture. Keep both checks; exams love them.' },
    { kind: 'heading', text: 'The Boiling Ceiling Law' },
    { kind: 'para', text: 'Warm the jar and the census changes. Heat feeds the shaker. More surface molecules earn a lucky shake strong enough to tear free, so the escape rate climbs. The dives need a moment to catch up, then the equilibrium re-settles — with a BIGGER vapour crowd and a bigger push. Vapour pressure grows with temperature, every liquid, every time. Give it a number walk: water\u2019s vapour pressure at 20 °C is 2.33 × 10³ Pa; keep heating and the push climbs — thousands, then tens of thousands of pascals — until, at 100 °C, it reaches about 1.013 × 10⁵ Pa. At that moment the escape crowd pushes as hard as the atmosphere pressing down on the pot. Nothing can hold the liquid together any more. Bubbles of pure vapour can now survive inside the bulk of the liquid — and that survival is exactly what your eyes call boiling.' },
    { kind: 'para', text: 'So here is the law, and it is worth memorising word for word. A liquid boils at the temperature where its vapour pressure equals the pressure pressing on it. Chemists call that outside push the EXTERNAL PRESSURE — at sea level it is the atmosphere\u2019s 1.013 × 10⁵ Pa. The law explains the mountain and the pressure cooker in one breath. Climb a mountain and the air thins: the ceiling drops below 1.013 × 10⁵ Pa, so the climbing vapour curve reaches it sooner — water boils cooler up there, around 70 °C on a high pass, and eggs cook slowly. Seal a pressure cooker and the steam raises the ceiling above 1.013 × 10⁵ Pa, so the curve must climb further — water boils hotter, near 120 °C, and dinner speeds up. The pot never chose 100 °C. The ceiling chose it.' },
    { kind: 'callout', tone: 'warn', title: 'The “hotter means boiling” trap', text: 'Many students believe boiling is a temperature-thing: heat water to 100 °C and it must boil. The trap snaps shut on a mountain. Water there boils at a much lower temperature while still hot — because the ceiling fell, not because the water turned cold. The boiling point is a MEETING POINT between two pressures, the climbing vapour curve and the pressing atmosphere. Change either one and the meeting moves. Quote the law: vapour pressure equals external pressure. Never quote a bare number without naming the ceiling that number assumed.' },
    { kind: 'heading', text: 'The Stretched Skin: Surface Tension' },
    { kind: 'para', text: 'Return to the window and stare at one round raindrop. Why round? Zoom into the liquid at three places. Deep inside the drop, one molecule sits surrounded by neighbours on every side — left, right, above, below. All the tugs cancel; the molecule is pulled evenly and feels nothing. Now look at the surface. A molecule sitting IN the surface has neighbours beside it and below — but above it there is only air, and air offers no tugs worth counting. So the pulls no longer cancel. The surface molecule feels a net tug INWARD, back into the crowd. Every surface molecule carries that inward bias, all the time, around the whole boundary. The cheapest way for the surface to shrink that biased zone is to curl into the shape with the least skin for its volume: a sphere. That is why raindrops bead, why dew rounds, why a tap\u2019s trickle necks into drops. Big falling drops flatten a little under the air\u2019s push, but the beading instinct is surface tension at work.' },
    { kind: 'para', text: 'The inward pull makes the surface behave like a stretched elastic skin. Poke a needle sideways at water and the skin resists. Rest a clean paper clip flat on water and the skin carries it — steel is denser than water, but the skin holds if you do not tear it. Water-striders skate on ponds the same way, their feet dimpling the skin without breaking it. Chemists measure the skin\u2019s strength as force per unit length and call it SURFACE TENSION, written with the Greek letter γ (gamma). Water\u2019s surface tension at 20 °C is 7.28 × 10⁻² N m⁻¹ — read it as seven point two eight times ten to the minus two newtons per metre. Quote it, never guess it.' },
    { kind: 'para', text: 'Where does the skin come from? From the tugs of your last lesson. COHESION is the name-and-gloss word for tugs between LIKED molecules — water gripping water. ADHESION is the word for tugs between DIFFERENT molecules — water gripping glass. The stretched skin is cohesion at the boundary: surface molecules gripped inward by their like neighbours. Different liquids run different skins. Honey grips itself far harder than water does, so honey\u2019s surface tension beats water\u2019s. And soap\u2019s whole magic — your 9.6 lesson\u2019s two-faced molecules — is that it crashes into water\u2019s surface, wedges between the gripped neighbours, and loosens the skin. That is exactly why soapy water spreads flat and wets dishes while plain water beads off greasy plates. Lower the skin, and the water stops beading and starts cleaning.' },
    { kind: 'heading', text: 'The Climbing Tube: Capillary Rise' },
    { kind: 'para', text: 'Now dip the edge of a paper towel into water and watch a small miracle. The water CLIMBS. It walks up the towel against gravity, wetting it higher and higher, until it stops at some height. Plants run this trick in every stem, soil feeds roots with it, and your last drop of juice climbs the tilted straw. The climbing has a name — CAPILLARY RISE, capillary from the Latin for hair, because it lives in the thinnest tubes — and it is a tug-of-war you already own the tools to read. Adhesion, the water-glass tug, grabs the water at the tube\u2019s wall and pulls the edge up the glass. Cohesion, the water-water tug, holds the crowd together in a curved surface — a meniscus — across the tube. Surface tension then pulls along that curved edge, and the pull lifts the column. Gravity pulls the column down. The climbing stops where the two balance.' },
    { kind: 'para', text: 'Balance the two forces with care and one small formula falls out. The climb height h is $h = \\dfrac{2\\gamma\\cos\\theta}{\\rho g r}$ — surface tension γ, the contact angle θ, the liquid\u2019s density ρ, gravity g, and the tube\u2019s radius r. The CONTACT ANGLE θ is the name-and-gloss word for how the surface meets the wall: water wets clean glass, its surface tips UP to hug the wall, θ sits near zero, and cos θ stays positive — so water climbs. Mercury refuses to wet glass; its surface domes DOWN, cos θ runs negative, and mercury actually SINKS below the outside level in a glass tube. Every term earns its place. Now run the formula with water\u2019s pinned register — γ = 7.28 × 10⁻² N m⁻¹, θ near zero, ρ = 1,000 kg m⁻³, g = 9.81 m s⁻² — through two tubes.' },
    { kind: 'para', text: 'Tube one: radius 0.5 mm — half a millimetre, a thin straw. Push the numbers through and the column climbs h = 2 × 7.28 × 10⁻² / (1,000 × 9.81 × 0.0005) = 0.0297 m — 29.7 mm, nearly three centimetres of lift from a few millimetres of tube. Tube two: radius 0.25 mm — HALF the radius. Watch what the formula does. r sits in the denominator, and it is the only thing that changed: the whole fraction doubles. The climb doubles too: 59.4 mm. That is the law to carry: halve the radius, double the climb. And it keeps running — a 0.125 mm tube climbs 118.7 mm, a capillary as fine as a hair lifts water almost twelve centimetres. The thinner the tube, the higher the walk. Paper towels wick because their fibres are hair-thin tubes in the thousands; soil drinks because the gaps between grains are tiny tubes; tall trees pull sap through micro-capillaries no wider than a hair. The r in the denominator is the whole engineering trick.' },
    { kind: 'callout', tone: 'insight', title: 'Why the climb is a tug-of-war census', text: 'Keep the physical picture beside the formula, and the formula stops being magic. Adhesion starts the climb — the wall grips the edge. Surface tension transmits it — the curved meniscus pulls the whole column along the rim. Gravity collects the bill — the taller the column, the heavier it hangs. The climb height is simply the height where surface tension\u2019s lift exactly pays gravity\u2019s bill. Halve the tube and the rim\u2019s pull-per-weight improves by exactly two; the balanced column doubles. That is all h = 2γcosθ/(ρgr) says, written once so you never need to re-derive it under an exam clock.' },
    { kind: 'heading', text: 'The Layer Drag: Viscosity' },
    { kind: 'para', text: 'Pour honey and water side by side and watch the race. Water empties the cup in a second or two. Honey takes its time — a slow, thick ribbon. Your last lesson explained liquids as held-but-sliding crowds: cohesion holds the crowd while thermal energy lets neighbours swap seats. VISCOSITY, written with the Greek letter η (eta), measures how much the tugs tax that sliding. Picture the liquid in layers, like a stack of blankets pulled sideways. The layer touching the wall barely moves — the wall\u2019s adhesion grips it. Layers further out slide faster, each riding on the one below. η prices the friction BETWEEN those layers: big η means layers grip each other hard and slide grudgingly; small η means they skate. Honey\u2019s long, tangling molecules grip their neighbours on every side, so honey\u2019s η dwarfs water\u2019s. Tar and cold grease climb higher still.' },
    { kind: 'para', text: 'Give the drag its unit. Chemists measure viscosity in pascal-seconds (Pa·s) — pressure multiplied by time, the honest unit of a drag that builds with pushed area and sliding speed. The older register uses the poise, named for the physicist Jean Poiseuille. The conversion is pinned and simple: 1 Pa·s = 10 poise. So water\u2019s viscosity near room temperature, about 10⁻³ Pa·s, reads as 10⁻² poise — one centipoise, the reference every viscosity table quotes. Honey sits near 10 Pa·s — ten thousand times water’s drag. Compare with the pip: liquid helium, cooled almost to absolute zero, slides with nearly ZERO viscosity and crawls up walls — the strangest demonstration that viscosity is just the tugs taxing the slide.' },
    { kind: 'para', text: 'Now the law that runs your plumbing. Push liquid through a tube and the flow rate depends violently on the tube\u2019s radius. Poiseuille measured it: flow rides the FOURTH power of the radius. Double the radius — flow multiplies by 2⁴ = 16. Halve it — flow drops to one sixteenth. The reason hides in the layered picture: widening the tube both makes the fastest lane wider AND gives the wall drag less say. The r⁴ law is why wide arteries matter and narrow ones are dangerous; why a garden hose kinked to half radius drops to a trickle; why engineers would rather widen a pipe than lengthen it. Quote it as flow ∝ r⁴, and let the sixteen-fold census make it unforgettable.' },
    { kind: 'heading', text: 'Heat Turns All Three Dials' },
    { kind: 'para', text: 'One last sweep, and it ties this lesson to the truce of your last lesson. Raise the temperature and all three instruments move at once — in opposite directions. The escape meter climbs: more lucky shakes mean more leapers, so vapour pressure rises with T, which is the whole boiling story. The skin softens: hotter molecules wobble harder, hold the surface grid more loosely, so surface tension falls with T — hot water spreads and wets better, which is why warm soapy water washes dishes best. The drag thins: hotter layers slide past each other more freely, so viscosity falls too — cold engine oil crawls, hot oil flows, and honey stirred into hot tea loosens immediately. One battle, three dials: thermal energy gaining on the tugs. Read any row of the table below and you can predict its neighbours.' },
    { kind: 'para', text: 'Keep the three instruments in one pocket. Vapour pressure meters the ESCAPE — how hard the leaving crowd pushes once it settles. Surface tension meters the SURFACE — how hard the boundary pulls inward to shrink itself. Viscosity meters the SLIDE — how hard the layers tax each other. Escape, surface, slide: every liquid behaviour you will meet in this book — drying, boiling, beading, climbing, flowing — prices out through one of the three. The formal boxes below say each one the grown-up way, then hand you the five-year-old words.' },
    { kind: 'callout', tone: 'definition', title: 'Vapour pressure', text: 'A liquid\u2019s vapour pressure is the pressure exerted by its vapour when the liquid and its vapour stand in dynamic equilibrium — molecules escaping the surface at exactly the rate molecules return. It depends only on the liquid and its temperature, never on the jar\u2019s size or the liquid\u2019s amount; it grows with temperature; and a liquid boils when its vapour pressure reaches the external pressure pressing on it (water: 2.33 × 10³ Pa at 20 °C, reaching the 1.013 × 10⁵ Pa sea-level ceiling at 373 K). In five-year-old words: leave the gate open in both directions and the crowd evens out — as many dogs run out of the yard each minute as run back in. Once the yard\u2019s population stops changing, the pushing on the fence has a steady size. That steady push is the vapour pressure.' },
    { kind: 'callout', tone: 'definition', title: 'Surface tension', text: 'Surface tension (γ) is the force per unit length along a liquid\u2019s surface, born because surface molecules lack upward neighbours and feel a net inward tug — the surface tightens like a stretched skin and pulls into the least-skin shape, a sphere. Water carries γ = 7.28 × 10⁻² N m⁻¹ at 20 °C; it falls as temperature rises and falls sharply when a surfactant wedges into the surface. In five-year-old words: the top of the water is a trampoline stretched tight by tugs from below. The dancers underneath pull the cover down; the cover squeezes back and holds round beads, carries a paper clip, and lets an insect skate.' },
    { kind: 'callout', tone: 'definition', title: 'Viscosity', text: 'Viscosity (η) is a liquid\u2019s internal friction — the drag between layers sliding past each other, measured in pascal-seconds (1 Pa·s = 10 poise). It grows with the strength of intermolecular tugs and with molecular tangling, falls as temperature rises, and throttles flow through tubes by Poiseuille\u2019s law: flow rate ∝ r⁴. In five-year-old words: pouring the liquid is sliding a stack of blankets. Gooey blankets stick together and move grudgingly — that is honey. Slick blankets slip freely — that is water. The stickiness between the blankets is viscosity.' },
    { kind: 'terms', items: [
      { term: 'evaporation', def: 'molecules leaving a liquid\u2019s surface for the air; it runs at any temperature, from the surface only.' },
      { term: 'condensation', def: 'vapour molecules returning to the liquid; the backward crossing that grows as the vapour crowd grows.' },
      { term: 'dynamic equilibrium', def: 'the steady state where escape and return run at the SAME rate — both crossings continue, the crowds hold level.' },
      { term: 'vapour pressure', def: 'the push of a liquid\u2019s trapped vapour at dynamic equilibrium — water 2.33 × 10³ Pa at 20 °C; grows with temperature.' },
      { term: 'boiling point', def: 'the temperature where vapour pressure equals the external pressure; the meeting point of the climbing curve and the pressing ceiling.' },
      { term: 'surface tension (γ)', def: 'force per unit length along the surface — the stretched-skin strength; water 7.28 × 10⁻² N m⁻¹ at 20 °C.' },
      { term: 'cohesion', def: 'the tugs between LIKE molecules — water gripping water; the skin\u2019s engine.' },
      { term: 'adhesion', def: 'the tugs between DIFFERENT molecules — water gripping glass; the capillary\u2019s starter.' },
      { term: 'capillary rise', def: 'a liquid\u2019s climb up a thin tube, height h = 2γcosθ/(ρgr) — halve r, double h.' },
      { term: 'contact angle (θ)', def: 'the angle a surface makes at the wall; near 0° for wetting water on glass (climb), past 90° for non-wetting mercury (dip).' },
      { term: 'viscosity (η)', def: 'the drag between sliding layers, in Pa·s — 1 Pa·s = 10 poise; water ≈ 10⁻³ Pa·s at room temperature.' },
      { term: 'Poiseuille\u2019s law', def: 'flow through a tube ∝ r⁴ — double the radius, sixteen times the flow.' },
    ] },
    { kind: 'table', caption: 'the three-instrument register: what each property meters, water\u2019s pinned value at 20 °C, its unit family, and which way heat pushes it', head: ['the instrument', 'what it meters', 'water at 20 °C', 'its units', 'heat does this'], rows: [
      ['vapour pressure', 'the escape crowd\u2019s steady push at dynamic equilibrium', '2.33 × 10³ Pa', 'pascals (Pa)', 'raises it — boiling waits where it meets the ceiling'],
      ['surface tension γ', 'the surface\u2019s inward pull — the stretched skin', '7.28 × 10⁻² N m⁻¹', 'newtons per metre (N m⁻¹)', 'lowers it — hot water wets and spreads better'],
      ['viscosity η', 'the drag between sliding layers', '≈ 10⁻³ Pa·s', 'Pa·s or poise (1 Pa·s = 10 poise)', 'lowers it — cold oil crawls, hot oil flows'],
    ] },
    { kind: 'heading', text: 'Four Pictures That Pin the Register' },
    { kind: 'para', text: 'Words done. Now four pictures, one per big idea, in the order you learned them. Read each caption, then read the drawing, then return to the text that names it. Pictures are not decoration here; they are the register drawn to the scale of understanding.' },
    { kind: 'para', text: 'First, the escape meter itself. The open-versus-sealed figure below sets the two crossings side by side. In the open dish the escape runs one way forever, and the puddle pays for it. In the sealed jar the return traffic arrives, the two rates meet, and the census settles at 2.33 × 10³ Pa. Find the equal-rate crossing in panel B — that crossing IS dynamic equilibrium.' },
    { kind: 'figure', caption: 'the escape meter, open versus sealed: one-way escape dries the puddle; matched crossings settle the sealed jar at 2.33 × 10³ Pa', svg: fphys9H(680, 420, 'Escape meter open versus sealed: panel A shows an open dish where molecules leap out and never return so the puddle dries, panel B shows a sealed jar where exit and return arrows run at the same rate and the trapped vapour holds a pressure of 2.33 times ten to the third pascal at 20 degrees Celsius', [
      t9h(340, 26, 'the escape meter — open dish versus sealed jar', 15, f9H.ink, 'middle', '700'),
      t9h(340, 46, 'the same escape always runs; only the return crossing changes', 11, f9H.skyInk),
      b9h(24, 58, 304, 300, f9H.white, f9H.sep),
      t9h(176, 80, 'panel A — the open dish', 12.5, f9H.amber),
      t9h(176, 120, 'escapes — and never return', 11, f9H.ink),
      a9h(100, 280, 100, 232, f9H.mid, 2), a9h(176, 280, 176, 232, f9H.mid, 2), a9h(252, 280, 252, 232, f9H.mid, 2),
      a9h(100, 226, 88, 196, f9H.ink, 1.6, '4 4'), a9h(176, 226, 176, 190, f9H.ink, 1.6, '4 4'), a9h(252, 226, 264, 196, f9H.ink, 1.6, '4 4'),
      b9h(60, 286, 232, 30, f9H.sky, f9H.tealInk, 4),
      d9h(96, 300, f9H.tealInk, 3.5), d9h(140, 306, f9H.tealInk, 3.5), d9h(184, 298, f9H.tealInk, 3.5), d9h(228, 306, f9H.tealInk, 3.5), d9h(268, 300, f9H.tealInk, 3.5),
      t9h(176, 340, 'the puddle dries', 11.5, f9H.skyInk),
      b9h(352, 58, 304, 300, f9H.panel, f9H.teal),
      t9h(504, 80, 'panel B — the sealed jar', 12.5, f9H.tealInk),
      b9h(392, 88, 224, 26, f9H.ice, f9H.tealInk, 13),
      t9h(504, 105, 'vp at 20 °C: 2.33 × 10³ Pa', 12, f9H.tealInk),
      b9h(392, 130, 224, 186, f9H.white, f9H.ink, 6),
      b9h(392, 118, 224, 14, f9H.sep, f9H.ink, 4),
      a9h(452, 266, 452, 228, f9H.mid, 2), a9h(528, 266, 528, 228, f9H.mid, 2),
      a9h(490, 228, 490, 266, f9H.tealInk, 2), a9h(430, 228, 430, 262, f9H.tealInk, 2),
      c9h(468, 168, 4, f9H.amber), c9h(500, 152, 4, f9H.amber), c9h(540, 170, 4, f9H.amber), c9h(574, 158, 4, f9H.amber), c9h(520, 196, 4, f9H.amber), c9h(566, 196, 4, f9H.amber),
      t9h(504, 340, 'exit rate = return rate — the census settles', 11.5, f9H.tealInk),
      b9h(392, 270, 224, 46, f9H.sky, f9H.tealInk, 4),
      d9h(420, 292, f9H.tealInk, 3.5), d9h(460, 298, f9H.tealInk, 3.5), d9h(500, 290, f9H.tealInk, 3.5), d9h(540, 298, f9H.tealInk, 3.5), d9h(580, 292, f9H.tealInk, 3.5),
      b9h(24, 368, 632, 42, f9H.panel, f9H.teal, 6),
      t9h(340, 386, 'dynamic equilibrium: the escape and the return never stop — they run even', 12.5, f9H.ink),
      t9h(340, 402, 'the trapped vapour pushes 2.33 × 10³ Pa at 20 °C — water\u2019s pinned register', 11, f9H.tealInk),
    ]) },
    { kind: 'para', text: 'Second, the ceiling walk. The boiling figure below draws the climbing vapour-pressure curve against the dashed ceiling of the outside air. Two pinned points anchor it: water\u2019s 2.33 × 10³ Pa at 20 °C, and the meeting with the 1.013 × 10⁵ Pa sea-level ceiling at 373 K. Everything between is the same story, told warmer.' },
    { kind: 'figure', caption: 'the boiling ceiling walk: the vapour-pressure curve climbs with temperature and boiling waits where it meets the 1.013 × 10⁵ Pa ceiling', svg: fphys9H(680, 440, 'Boiling ceiling walk: a curve of vapour pressure climbs with temperature on axes, a dashed ceiling line marks the one atmosphere ceiling of 1.013 times ten to the fifth pascal, the pinned point at 20 degrees Celsius reads 2.33 times ten to the third pascal, and the curve meets the ceiling at 373 kelvin where boiling begins', [
      t9h(340, 26, 'the boiling ceiling walk — vapour pressure climbs toward the ceiling', 15, f9H.ink, 'middle', '700'),
      t9h(340, 46, 'water\u2019s curve: 2.33 × 10³ Pa at 20 °C, meeting the sea-level ceiling at 373 K', 11, f9H.skyInk),
      t9h(96, 66, 'vapour pressure →', 11.5, f9H.ink, 'start'),
      l9h(90, 70, 90, 360, f9H.ink, 1.8), l9h(90, 360, 620, 360, f9H.ink, 1.8),
      l9h(90, 90, 620, 90, f9H.red, 2, '6 5'),
      t9h(96, 82, 'the 1 atm ceiling — 1.013 × 10⁵ Pa', 11, f9H.red, 'start'),
      `<polyline points="90,340 200,318 300,285 400,240 480,185 540,130 585,90" fill="none" stroke="#d97706" stroke-width="3"/>`,
      d9h(150, 326, f9H.tealInk, 5.5),
      t9h(150, 308, '20 °C — 2.33 × 10³ Pa', 11, f9H.tealInk),
      l9h(150, 312, 150, 320, f9H.tealInk, 1.2),
      t9h(600, 66, '373 K — boiling', 12, f9H.red, 'end'),
      l9h(585, 70, 585, 84, f9H.red, 1.4),
      t9h(355, 382, 'temperature → (20 °C … 100 °C)', 11.5, f9H.ink),
      b9h(24, 392, 632, 42, f9H.panel2, f9H.amber, 6),
      t9h(340, 410, 'the pot boils when the escape crowd reaches the ceiling pressing on it', 12.5, f9H.ink),
      t9h(340, 426, 'mountain: lower ceiling → cooler boil · pressure cooker: higher ceiling → hotter boil', 11, f9H.amber),
    ]) },
    { kind: 'para', text: 'Third, the stretched skin. The surface-tension figure below sets a bulk molecule beside a surface molecule. Count the arrows: the bulk molecule is tugged evenly from every side and cancels to zero; the surface molecule misses its upward tugs and carries a bold net pull inward. That inward bias, summed over the whole boundary, is the skin — and water\u2019s skin strength is the pinned 7.28 × 10⁻² N m⁻¹.' },
    { kind: 'figure', caption: 'the stretched skin: a bulk molecule\u2019s tugs cancel, a surface molecule is pulled inward, and the boundary tightens into beads', svg: fphys9H(680, 430, 'Stretched skin anatomy: panel A shows a bulk molecule pulled evenly by six neighbours so all tugs cancel, panel B shows a surface molecule missing its upward tugs and carrying a bold net pull inward below a dashed surface line, then a round bead and the register pill gamma equals 7.28 times ten to the minus two newtons per metre at 20 degrees Celsius', [
      t9h(340, 26, 'the stretched skin — why the surface pulls inward', 15, f9H.ink, 'middle', '700'),
      t9h(340, 46, 'bulk molecules are tugged evenly; surface molecules miss their upward tugs', 11, f9H.skyInk),
      b9h(24, 58, 304, 240, f9H.white, f9H.sep),
      t9h(176, 80, 'a bulk molecule — even tugs', 12, f9H.tealInk),
      a9h(120, 180, 156, 180, f9H.ink, 1.6), a9h(232, 180, 196, 180, f9H.ink, 1.6),
      a9h(136, 140, 162, 166, f9H.ink, 1.6), a9h(216, 140, 190, 166, f9H.ink, 1.6),
      a9h(136, 220, 162, 194, f9H.ink, 1.6), a9h(216, 220, 190, 194, f9H.ink, 1.6),
      c9h(120, 180, 12, f9H.sky, f9H.tealInk, 1.5), c9h(232, 180, 12, f9H.sky, f9H.tealInk, 1.5),
      c9h(136, 140, 12, f9H.sky, f9H.tealInk, 1.5), c9h(216, 140, 12, f9H.sky, f9H.tealInk, 1.5),
      c9h(136, 220, 12, f9H.sky, f9H.tealInk, 1.5), c9h(216, 220, 12, f9H.sky, f9H.tealInk, 1.5),
      c9h(176, 180, 16, f9H.mid),
      t9h(176, 185, 'M', 13, f9H.white, 'middle', '700'),
      t9h(176, 280, 'tugs cancel — net pull zero', 11, f9H.ink),
      b9h(352, 58, 304, 240, f9H.panel, f9H.teal),
      t9h(504, 80, 'a surface molecule — inward bias', 12, f9H.tealInk),
      l9h(376, 140, 632, 140, f9H.tealInk, 2, '6 4'),
      t9h(624, 132, 'the surface', 10.5, f9H.tealInk, 'end'),
      t9h(504, 108, 'no tugs from above', 10.5, f9H.red),
      l9h(494, 172, 494, 158, f9H.red, 1.6, '3 3'), l9h(504, 172, 504, 158, f9H.red, 1.6, '3 3'), l9h(514, 172, 514, 158, f9H.red, 1.6, '3 3'),
      a9h(448, 190, 484, 190, f9H.ink, 1.6), a9h(560, 190, 524, 190, f9H.ink, 1.6),
      a9h(464, 230, 490, 204, f9H.ink, 1.6), a9h(544, 230, 518, 204, f9H.ink, 1.6),
      c9h(448, 190, 12, f9H.sky, f9H.tealInk, 1.5), c9h(560, 190, 12, f9H.sky, f9H.tealInk, 1.5),
      c9h(464, 230, 12, f9H.sky, f9H.tealInk, 1.5), c9h(544, 230, 12, f9H.sky, f9H.tealInk, 1.5),
      c9h(504, 190, 16, f9H.orange),
      t9h(504, 195, 'M', 13, f9H.white, 'middle', '700'),
      a9h(504, 214, 504, 252, f9H.red, 2.4),
      t9h(504, 272, 'net pull inward', 11, f9H.red),
      c9h(120, 342, 26, f9H.sky, f9H.tealInk, 2),
      t9h(158, 338, 'a bead: least skin for its volume', 11.5, f9H.ink, 'start'),
      b9h(360, 324, 296, 30, f9H.ice, f9H.tealInk, 15),
      t9h(508, 343, 'water: γ = 7.28 × 10⁻² N m⁻¹ at 20 °C', 12, f9H.tealInk),
      b9h(24, 376, 632, 44, f9H.panel, f9H.teal, 6),
      t9h(340, 394, 'cohesion builds the skin: surface molecules gripped inward by their like neighbours', 12.5, f9H.ink),
      t9h(340, 411, 'soap loosens the skin — that is why soapy water spreads and wets', 11, f9H.tealInk),
    ]) },
    { kind: 'para', text: 'Fourth, the climb and the drag together. The capillary panel draws the two pinned tubes — r 0.5 mm climbing 29.7 mm, r 0.25 mm climbing 59.4 mm — with the balance formula riding beneath. The viscosity panel draws the sliding layers and the r⁴ ledger: radius ×1 flows ×1, radius ×2 flows ×16, radius ×½ flows ×1/16, with the pinned unit pill 1 Pa·s = 10 poise closing the row.' },
    { kind: 'figure', caption: 'the climb and the drag: capillary rise doubles when the radius halves, and Poiseuille flow rides the fourth power of the radius', svg: fphys9H(680, 450, 'Climb and drag: panel A shows two capillary tubes where radius 0.5 millimetre climbs 29.7 millimetres and radius 0.25 millimetre climbs 59.4 millimetres with the balance formula h equals 2 gamma cos theta over rho g r, panel B shows sliding viscosity layers and the Poiseuille ledger where radius times one flows times one, radius times two flows times sixteen and radius times one half flows times one sixteenth with the pill 1 Pa second equals 10 poise', [
      t9h(340, 26, 'the climb and the drag — capillary rise and the r⁴ law', 15, f9H.ink, 'middle', '700'),
      t9h(340, 46, 'halve the tube, double the climb; double the radius, sixteen times the flow', 11, f9H.skyInk),
      b9h(24, 58, 304, 320, f9H.panel, f9H.teal),
      t9h(176, 80, 'capillary climb', 12.5, f9H.tealInk),
      b9h(70, 120, 16, 180, f9H.white, f9H.ink, 4),
      b9h(200, 120, 10, 180, f9H.white, f9H.ink, 4),
      b9h(70, 235, 16, 65, f9H.sky, f9H.tealInk, 2),
      b9h(200, 169, 10, 131, f9H.sky, f9H.tealInk, 2),
      t9h(96, 238, 'h 29.7 mm', 10.5, f9H.tealInk, 'start'),
      t9h(220, 166, 'h 59.4 mm', 10.5, f9H.tealInk, 'start'),
      l9h(50, 300, 300, 300, f9H.ink, 1.8),
      t9h(78, 318, 'r 0.5 mm', 10.5, f9H.ink), t9h(205, 318, 'r 0.25 mm', 10.5, f9H.ink),
      b9h(44, 336, 264, 28, f9H.white, f9H.tealInk, 13),
      t9h(176, 354, 'h = 2γ cos θ / (ρ g r)', 12, f9H.tealInk),
      b9h(352, 58, 304, 320, f9H.white, f9H.sep),
      t9h(504, 80, 'viscous flow — the r⁴ law', 12.5, f9H.amber),
      b9h(380, 110, 248, 90, f9H.white, f9H.ink, 4),
      l9h(384, 137, 624, 137, f9H.skyInk, 1), l9h(384, 164, 624, 164, f9H.skyInk, 1), l9h(384, 178, 624, 178, f9H.skyInk, 1),
      a9h(400, 124, 470, 124, f9H.mid, 2), a9h(400, 150, 520, 150, f9H.mid, 2.4), a9h(400, 172, 560, 172, f9H.orange, 2.8), a9h(400, 194, 456, 194, f9H.mid, 1.8),
      t9h(504, 218, 'the wall grips — the slowest layer', 10.5, f9H.skyInk),
      b9h(380, 250, 60, 18, f9H.white, f9H.ink, 4), t9h(452, 263, 'r ×1 → flow ×1', 10.5, f9H.ink, 'start'),
      b9h(380, 280, 120, 26, f9H.white, f9H.orange, 4), t9h(512, 297, 'r ×2 → flow ×16', 10.5, f9H.orange, 'start'),
      b9h(380, 314, 30, 12, f9H.white, f9H.ink, 4), t9h(422, 324, 'r ×½ → flow ×1/16', 10.5, f9H.skyInk, 'start'),
      b9h(380, 336, 248, 28, f9H.ice, f9H.tealInk, 13),
      t9h(504, 354, '1 Pa·s = 10 poise', 12, f9H.tealInk),
      b9h(24, 388, 632, 44, f9H.panel, f9H.teal, 6),
      t9h(340, 406, 'the r in the denominator doubles the climb; the r⁴ in the flow law squares the stakes twice', 12.5, f9H.ink),
      t9h(340, 423, 'h ∝ 1/r — halve r, double h · flow ∝ r⁴ — halve r, flow ÷ 16', 11, f9H.tealInk),
    ]) },
    { kind: 'para', text: 'That closes the gallery. Four figures, four anchors: the escape meter pins the equilibrium, the ceiling walk pins the boiling law, the skin anatomy pins the beading instinct, and the climb-and-drag panel pins both radius laws. Now practise until the register is yours. The exercises below walk the three classic moves — reading the escape meter, running the capillary law, converting viscosity units — then push into the ceiling law and the r⁴ census.' },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L2', questions: [
        { q: 'You pour 50 mL of water into a sealed jar, hold it at 20 °C, and wait until the crossings run even. (a) What push does the trapped vapour exert? (b) You swap the water into a jar with twice the air gap, same temperature. Does the push change?',
          solution: [
            'Quote the register first: water\u2019s vapour pressure at 20 °C is 2.33 × 10³ Pa. Once escape and return run even, the trapped crowd pushes exactly that hard — that is what the words vapour pressure mean.',
            'Now, swap the jar. A bigger air gap at the SAME temperature holds the same kind of escape-and-return balance. At the old push, the bigger gap would hold fewer molecules per litre, so more would leap out than dive back — and the crowd would grow until the push returned to 2.33 × 10³ Pa.',
            'So, the equilibrium is set by the liquid and its temperature, never by the jar\u2019s furniture. The 50 mL amount does not matter either, as long as some liquid remains.',
            'Hence, (a) the trapped vapour pushes 2.33 × 10³ Pa, and (b) the push stays 2.33 × 10³ Pa in the bigger jar — same liquid, same temperature, same equilibrium.',
          ],
          answer: '(a) 2.33 × 10³ Pa — water\u2019s pinned register at 20 °C; (b) unchanged, 2.33 × 10³ Pa — the equilibrium cares about the liquid and its temperature, never the jar' },
        { q: 'A student hangs two glass capillary tubes in water. The first has radius 0.5 mm, the second has radius 0.25 mm. Predict each climb, and state the law that connects them.',
          solution: [
            'Quote the register and the formula: h = 2γcosθ/(ρgr) with water\u2019s γ = 7.28 × 10⁻² N m⁻¹, θ near zero, ρ = 1,000 kg m⁻³, g = 9.81 m s⁻².',
            'Now, tube one. Push r = 0.5 mm through: h = 2 × 7.28 × 10⁻² / (1,000 × 9.81 × 0.0005) = 0.0297 m — a climb of 29.7 mm.',
            'Now, tube two. Halve the radius: r = 0.25 mm. r sits alone in the denominator, so the whole fraction doubles — the climb doubles to 59.4 mm.',
            'So, run the law once more for the taste of it: r = 0.125 mm doubles again to 118.7 mm — a hair-thin tube lifting water almost twelve centimetres.',
            'Hence, the climbs are 29.7 mm and 59.4 mm, and the law is halve the radius, double the climb — h ∝ 1/r.',
          ],
          answer: 'r 0.5 mm → 29.7 mm; r 0.25 mm → 59.4 mm; halve the radius, double the climb (h ∝ 1/r — a 0.125 mm tube would reach 118.7 mm)',
          figures: [{ caption: 'the capillary ladder: r ÷ 2 → h × 2 — 29.7 mm, 59.4 mm, 118.7 mm', svg: fphys9H(640, 330, 'Capillary ladder: three tubes with radius 0.5, 0.25 and 0.125 millimetres ride climbing bars of 29.7, 59.4 and 118.7 millimetres, each halving of the radius doubling the climb, with a side panel naming the inverse law', [
            t9h(320, 24, 'the capillary ladder — halve the radius, double the climb', 14, f9H.ink, 'middle', '700'),
            b9h(90, 207, 18, 53, f9H.sky, f9H.tealInk, 3),
            t9h(99, 199, '29.7 mm', 11, f9H.tealInk), t9h(99, 278, 'r 0.5 mm', 10.5, f9H.ink),
            b9h(210, 153, 18, 107, f9H.sky, f9H.tealInk, 3),
            t9h(219, 145, '59.4 mm', 11, f9H.tealInk), t9h(219, 278, 'r 0.25 mm', 10.5, f9H.ink),
            b9h(330, 46, 18, 214, f9H.sky, f9H.tealInk, 3),
            t9h(339, 38, '118.7 mm', 11, f9H.tealInk), t9h(339, 278, 'r 0.125 mm', 10.5, f9H.ink),
            l9h(60, 260, 420, 260, f9H.ink, 1.5),
            b9h(430, 60, 180, 180, f9H.panel, f9H.teal, 6),
            t9h(520, 86, 'the inverse law', 12.5, f9H.ink, 'middle', '700'),
            t9h(520, 110, 'r ÷ 2 → h × 2', 12, f9H.tealInk, 'middle', '700'),
            t9h(520, 136, 'each halving of the', 10.5, f9H.ink), t9h(520, 152, 'radius doubles the', 10.5, f9H.ink), t9h(520, 168, 'balanced column —', 10.5, f9H.ink),
            t9h(520, 192, 'that is why towels', 10.5, f9H.skyInk), t9h(520, 208, 'wick and soil drinks', 10.5, f9H.skyInk),
            b9h(24, 296, 592, 26, f9H.ice, f9H.tealInk, 4),
            t9h(320, 313, 'r ÷ 2 → h × 2 — 29.7 → 59.4 → 118.7 mm', 11.5, f9H.tealInk),
          ]) }] },
        { q: 'An engine oil carries a viscosity of 0.25 Pa·s. Convert it to poise. Then place water\u2019s 10⁻³ Pa·s on the same poise ladder, and say which of the two flows more easily — and why.',
          solution: [
            'Quote the pinned conversion: 1 Pa·s = 10 poise. That one line does all the work.',
            'Now, the oil. 0.25 Pa·s × 10 = 2.5 poise — the oil reads two and a half poise on the older register.',
            'Now, the water. 10⁻³ Pa·s × 10 = 10⁻² poise — one centipoise, the reference every viscosity table quotes.',
            'So, compare the two: water carries 0.01 poise against the oil\u2019s 2.5 poise — the oil drags 250 times harder between its layers.',
            'Hence, water flows more easily: its small η means its layers skate past each other, while the oil\u2019s long molecules grip their neighbours and slide grudgingly.',
          ],
          answer: 'oil: 0.25 Pa·s = 2.5 poise; water: 10⁻³ Pa·s = 10⁻² poise (1 centipoise); water flows easier — smaller η means less drag between layers' },
      ] },
      { level: 'L4', questions: [
        { q: 'Hang two tubes in two liquids. Water climbs a clean glass tube; mercury in the same glass tube DIPS below the outside level. Explain both behaviours with the contact angle and the sign of cos θ.',
          solution: [
            'Write the formula once: h = 2γcosθ/(ρgr). Everything hangs on the sign of cos θ.',
            'Now, water on glass. Water WETS clean glass — adhesion grips the wall, the surface tips up to hug it, and the contact angle θ sits near zero. cos θ is positive, so h is positive: the column climbs, 29.7 mm at r 0.5 mm by the pinned register.',
            'Now, mercury on glass. Mercury refuses to wet glass — cohesion inside the liquid beats adhesion to the wall, the surface domes DOWN, and θ lands past 90°. cos θ is negative, so h comes out negative: the column sinks below the outside level.',
            'So, the same formula runs both shows. The climb and the dip are the wetting sign flipped, nothing more.',
            'Hence, water climbs because it wets glass (θ ≈ 0°, cos θ > 0); mercury dips because it does not (θ > 90°, cos θ < 0).',
          ],
          answer: 'water: wets glass, θ ≈ 0°, cos θ > 0 → climbs (29.7 mm at r 0.5 mm); mercury: non-wetting, θ > 90°, cos θ < 0 → dips below the outside level' },
        { q: 'A gardener pinches a hose to half its inner radius. A plumber swaps a narrow pipe for one of double the radius. Predict what each move does to the flow, and name the law that prices both.',
          solution: [
            'Quote the law first: Poiseuille\u2019s rule — flow ∝ r⁴. The fourth power is the whole surprise.',
            'Now, the gardener. Halve the radius: the flow rides (½)⁴ = 1/16 of its old value. The hose turns from a stream into a trickle — sixteen times less water each second.',
            'Now, the plumber. Double the radius: the flow rides (2)⁴ = 16 times its old value. One size-step buys a sixteen-fold jump.',
            'So, the pinch and the upgrade are the same law running both ways — and the reason is layered: widening the tube both widens the fast lanes and lets the wall\u2019s drag lose its say.',
            'Hence, the pinched hose drops to one sixteenth of its flow; the doubled pipe carries sixteen times the flow — flow ∝ r⁴ prices both.',
          ],
          answer: 'hose at half radius: flow ×1/16 — the trickle; pipe at double radius: flow ×16 — the sixteen-fold jump; Poiseuille\u2019s flow ∝ r⁴ prices both',
          figures: [{ caption: 'the Poiseuille ledger: r ×2 → ×16, r ×½ → ×1/16 — the fourth power prices every pipe', svg: fphys9H(640, 330, 'Poiseuille ledger: three pipes drawn with radius times one flowing times one, radius times two flowing times sixteen and radius times one half flowing times one sixteenth, with a side panel explaining the fourth power and the strip flow proportional to r to the fourth', [
            t9h(320, 24, 'the Poiseuille ledger — flow rides r⁴', 14, f9H.ink, 'middle', '700'),
            b9h(60, 70, 120, 20, f9H.white, f9H.ink, 4), a9h(70, 80, 170, 80, f9H.mid, 2),
            t9h(196, 84, 'r ×1 → flow ×1', 11.5, f9H.ink, 'start'),
            b9h(60, 120, 240, 28, f9H.white, f9H.orange, 4), a9h(70, 134, 290, 134, f9H.orange, 2.6),
            t9h(316, 138, 'r ×2 → flow ×16 — the sixteen-fold jump', 11.5, f9H.orange, 'start'),
            b9h(60, 180, 60, 14, f9H.white, f9H.ink, 4), a9h(70, 187, 112, 187, f9H.mid, 1.6),
            t9h(136, 190, 'r ×½ → flow ×1/16 — the trickle', 11.5, f9H.skyInk, 'start'),
            b9h(420, 60, 190, 160, f9H.panel2, f9H.amber, 6),
            t9h(515, 86, 'why r⁴?', 12.5, f9H.ink, 'middle', '700'),
            t9h(515, 110, 'wider lane = faster', 10.5, f9H.ink), t9h(515, 126, 'top speed AND more', 10.5, f9H.ink), t9h(515, 142, 'room for fast lanes —', 10.5, f9H.ink), t9h(515, 158, 'the wall\u2019s drag loses', 10.5, f9H.ink), t9h(515, 174, 'its say.', 10.5, f9H.ink),
            t9h(515, 198, 'hence ×2 radius =', 10.5, f9H.orange), t9h(515, 214, '2 × 2 × 2 × 2 = 16', 11.5, f9H.orange, 'middle', '700'),
            b9h(24, 240, 592, 64, f9H.panel, f9H.teal, 6),
            t9h(320, 262, 'flow ∝ r⁴ — quote the fourth power before any tap, hose or artery question', 12, f9H.ink),
            t9h(320, 284, 'double r → ×16 · halve r → ×1/16 · the census never lies', 11.5, f9H.tealInk),
          ]) }] },
        { q: 'A mountaineer cooks at a high pass where the air presses far lighter than at sea level. Explain why her pot boils — hot but early — around 70 °C, and why a pressure cooker\u2019s sealed lid pushes the boil the other way.',
          solution: [
            'Quote the ceiling law: a liquid boils when its vapour pressure reaches the pressure pressing on it. At sea level that ceiling is 1.013 × 10⁵ Pa, and water\u2019s curve meets it at 373 K.',
            'Now, the mountain. Thin air means a LOWER ceiling — well below 1.013 × 10⁵ Pa. The climbing vapour curve reaches a lower line sooner, so the meeting happens at a cooler temperature — around 70 °C on a high pass.',
            'Now, the cooker. The sealed lid traps steam above the food and RAISES the ceiling beyond 1.013 × 10⁵ Pa. The curve must climb further before it meets the line, so the boil lands hotter — near 120 °C — and dinner speeds up.',
            'So, neither the mountain nor the cooker touched the water. Both moved the CEILING, and the ceiling picks the boiling point.',
            'Hence, the mountaineer\u2019s pot boils early and cool (ceiling down), the cooker\u2019s boils late and hot (ceiling up) — vapour pressure equals external pressure, every time.',
          ],
          answer: 'the ceiling moved, not the water: thin air drops the ceiling below 1.013 × 10⁵ Pa so the boil lands cool (~70 °C); the cooker\u2019s trapped steam raises it so the boil lands hot (~120 °C)' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check Yourself', items: [
      { q: 'You seal some water in a jar and hold it at 20 °C until the crossings run even. What push does the trapped vapour exert?',
        options: [
          '2.33 × 10³ Pa — the escape crowd\u2019s steady push once escape and return run even',
          '7.28 × 10⁻² N m⁻¹ — the number belongs to the stretched skin, not the jar',
          '1.013 × 10⁵ Pa — that is the atmosphere pressing on the lid, not the vapour inside',
          'zero Pa — a settled equilibrium means nothing pushes any more',
          '2.33 × 10⁵ Pa — a hundred-fold inflation of the pinned register',
        ],
        answer: 0,
        explain: 'Option A is the pinned register: water\u2019s vapour pressure at 20 °C is 2.33 × 10³ Pa, the push of the trapped crowd at dynamic equilibrium. Option B quotes the surface-tension value — a different instrument measured in different units. Option C names the external ceiling, not the liquid\u2019s own vapour push. Option D confuses steady with silent — equilibrium means the rates tie, while the crowd keeps pushing. Option E inflates the register a hundred-fold with no law behind it.' },
      { q: 'Inside the sealed jar, what exactly does DYNAMIC equilibrium mean?',
        options: [
          'the escaping has stopped, so the vapour crowd freezes in place',
          'the returning has stopped, so no molecule dives back any more',
          'every molecule has escaped, leaving the liquid empty',
          'the vapour pressure keeps climbing forever, never settling',
          'escape and return run at the SAME rate — both crossings continue while the crowds hold level',
        ],
        answer: 4,
        explain: 'Option E is the pinned census: thousands of molecules leave and thousands return each second, at equal rates — dynamic, because the traffic never stops. Option A kills the escape; option B kills the return; either would end the exchange the word describes. Option C describes a fully evaporated sample, which needs an open jar and patience, not equilibrium. Option D denies the settling that defines equilibrium — the push holds steady at 2.33 × 10³ Pa at 20 °C.' },
      { q: 'Which line states water\u2019s surface tension correctly?',
        options: [
          'γ = 7.28 × 10⁻² N m⁻¹ at 20 °C — force per unit length along the stretched skin',
          'γ = 2.33 × 10³ Pa — pressure units meter escape, not skin',
          'γ = 1.013 × 10⁵ N m⁻¹ — a full-atmosphere skin, a million times too strong',
          'γ = 10 poise — the poise prices viscosity, a different instrument entirely',
          'γ = 7.28 × 10² N m⁻¹ — ten thousand times the pinned register',
        ],
        answer: 0,
        explain: 'Option A is the pinned register: water\u2019s surface tension at 20 °C is 7.28 × 10⁻² N m⁻¹, read as force per unit length along the boundary. Option B recycles the vapour-pressure number in pressure units. Option C inflates the skin to atmospheric size. Option D confuses the poise — viscosity\u2019s unit — with the skin\u2019s newtons per metre. Option E shifts the exponent from minus two to plus two, a ten-thousand-fold slip.' },
      { q: 'A capillary tube of radius 0.5 mm lifts water 29.7 mm. What does a tube of radius 0.25 mm lift?',
        options: [
          '14.85 mm — the climb halves with the radius',
          '59.4 mm — halving the radius doubles the climb, h ∝ 1/r',
          '118.8 mm — the climb squares when the radius halves',
          '29.7 mm — the climb never depends on the tube at all',
          '0 mm — a thinner tube strangles the climb to nothing',
        ],
        answer: 1,
        explain: 'Option B is the pinned walk: r sits alone in the denominator of h = 2γcosθ/(ρgr), so halving r doubles h — 29.7 mm → 59.4 mm. Option A reads the law backwards. Option C invents a square law; the climb is inverse, not inverse-square, though the 0.125 mm tube\u2019s 118.7 mm IS another doubling. Option D ignores the r in the formula entirely. Option E breaks the physics — thinner tubes climb HIGHER, which is why towels wick and soil drinks.' },
      { q: 'A pipe\u2019s radius is doubled. By Poiseuille\u2019s law, what happens to the flow it carries?',
        options: [
          'it doubles — flow rides the radius itself',
          'it quadruples — flow rides the radius squared',
          'it multiplies sixteenfold — flow rides r⁴, and 2⁴ = 16',
          'it stays the same — the radius never touches the flow',
          'it falls to one sixteenth — wider pipes throttle the flow',
        ],
        answer: 2,
        explain: 'Option C is the pinned census: Poiseuille\u2019s law prices flow as ∝ r⁴, so doubling the radius multiplies the flow by 2 × 2 × 2 × 2 = 16. Option A reads the first power, option B the second — both underprice the jump. Option D ignores the law that runs taps, hoses and arteries. Option E runs the law backwards — wider pipes carry more, and halving the radius is what drops the flow to ×1/16.' },
    ] },
  ],
}

export const lessonFphys909: Lesson = {
  id: 'pchem-surfaces-interfaces',
  number: '9.9',
  title: 'Surfaces and Interfaces',
  concepts: [
    'interface: the one-word boundary between two phases — and a surface is its gas-facing kind',
    'chemically hungry surfaces: boundary atoms with unbalanced attractions that grab whatever lands',
    'the adsorption theory four-act play: adsorb → the lattice weakens bonds → activated complex → products desorb, sites freed',
    'the industrial trio: Haber N₂ + 3H₂ ⇌ 2NH₃ on finely divided Fe, Contact SO₂ → SO₃ on V₂O₅, Ostwald NH₃ → NO on Pt',
    'promoters boost, poisons block: K₂O + Al₂O₃ behind iron; CO occupying Pt/Pd sites forever',
    'the catalyst\u2019s promises: unchanged in mass and composition, works in small amounts, specific to its reaction',
    'zeolites and enzymes: shape-selective pores and lock-and-key pockets — nature\u2019s surfaces',
  ],
  objectives: [
    'Define interface and surface, and explain why boundary atoms are chemically hungry while bulk atoms are satisfied.',
    'Narrate the adsorption theory of heterogeneous catalysis as four acts — adsorb, weaken, complex, desorb — with sites freed at the close.',
    'Quote the industrial trio with equations and catalysts: Haber (finely divided Fe, promoted by K₂O + Al₂O₃), Contact (V₂O₅), Ostwald (Pt).',
    'Contrast promoters with poisons, and explain how CO locks Pt/Pd sites permanently even in tiny amounts.',
    'State the catalyst\u2019s three promises — unchanged, small amounts, specificity — and extend them to zeolites and enzymes.',
  ],
  prerequisites: ['pchem-isotherm-crafts'],
  sources: ['ncert-class-12-surface-chemistry', 'openstax-chemistry-2e', 'libretexts-vdw-a8'],
  blocks: [
    { kind: 'para', text: 'Picture the last big celebration you attended, with a band playing in one room. Watch where the dancing actually happens. It happens on the floor. Not on the walls, not in the doorway, not up at the ceiling — on the floor. The room holds hundreds of people, yet only the ones standing on the floor can dance. Chemistry has a room just like this. When a gas or a liquid meets a solid, most of its molecules drift about the room like wallflowers. But the ones that touch the solid\u2019s floor change. They stick, they shuffle, they sometimes leave as new substances entirely. That floor is the subject of this lesson. Chemists call it the surface, and it is the busiest dance floor in the material world. Your isotherm-crafts lesson measured how much sticks to a surface. Now you learn why sticking matters: on the world\u2019s best floors, sticking runs factories. The photograph above shows one of them — a plant where nitrogen and hydrogen are turned into ammonia on a floor made of iron, a reaction that helps feed the planet. Small floors, big consequences.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-9-9-haber.webp', alt: 'an industrial ammonia plant at dusk, tall reactors and tangled pipes where the Haber process combines nitrogen and hydrogen into ammonia on a finely divided iron catalyst', caption: 'the Haber plant — the four-act surface play scaled up to help feed the world' },
    { kind: 'para', text: 'Here is the road ahead. First, the boundary census: what an interface is and why it deserves its own chapter. Second, why surfaces grab — the hunger of boundary atoms. Third, the four-act play: the step-by-step story of how a surface makes a reaction fast. Fourth, the industrial trio — Haber, Contact and Ostwald — three giant processes that run on three famous surfaces. Fifth, promoters versus poisons: the helpers that boost and the molecules that block. Sixth, the catalyst\u2019s three promises, plus a taste of zeolites. Last, enzymes — nature\u2019s own surfaces. After the tour you will find the formal definitions boxed, a shelf of terms, a census table and four pictures that pin the story. Then come worked exercises and a final quiz. Keep the dance floor in your head the whole way. Every section pays it back.' },
    { kind: 'heading', text: 'The Boundary Census' },
    { kind: 'para', text: 'Begin with a cup of tea on the table. Look closely at what the cup really is. It is not one thing — it is several worlds stacked in layers. There is the tea, all one liquid. There is the air above it. There is the cup\u2019s ceramic wall, and the table beneath. Chemists call each of those uniform worlds a PHASE — a region of matter that is the same all the way through. The tea is one phase. The air is another. The ceramic is a third. Wherever two phases touch, there is a line between them. That line has a name, and the name is the star of this lesson.' },
    { kind: 'para', text: 'Now name it properly. The INTERFACE is the boundary that separates two phases from each other. Say the word slowly: inter-face. Inter means between. Face means the facing layer of each phase. So the interface is the between-face — the place where the tea faces the air, or the iron faces the gas. Here is the crucial idea, and it fits in one breath: the interface is one word, both sides. It belongs to neither phase alone. The tea side leans in; the air side leans in. The boundary is shared property. A hotel gives you a homely picture of it. The front desk is not quite the lobby and not quite the office behind it. It is the between-place where both worlds meet — and, as you will see, where all the important business happens.' },
    { kind: 'para', text: 'One special case gets its own word. When one of the two phases is a gas, chemists call the boundary a SURFACE. The skin of a puddle, where water meets air, is a surface. The outside of an iron block, where metal meets air, is a surface. Solid-to-solid and liquid-to-liquid boundaries stay interfaces; gas-facing boundaries are surfaces. Why bother splitting hairs? Because this lesson\u2019s biggest story — catalysis — happens mostly on gas-facing surfaces, where reactant gases land on a solid. So keep the census: interface is the umbrella word for any boundary, and surface is its gas-facing branch. From here on, we will walk both.' },
    { kind: 'heading', text: 'Why Surfaces Grab' },
    { kind: 'para', text: 'Ask a child\u2019s question next: why would a surface be special at all? The answer hides inside a comparison. Look at an atom deep inside a solid. It has neighbours on every side — left, right, up, down, front, back. Every one of its pulls is answered by an equal pull from a neighbour. It is satisfied, cosily surrounded, and it has no reason to reach out. Now look at an atom on the surface. It has neighbours below and beside it. But above it? Nothing. Half its company is missing. Its pulls point downward and inward, unbalanced. That atom is not satisfied. It is, in the chemist\u2019s honest word, hungry.' },
    { kind: 'para', text: 'That hunger has a proper name. The unbalanced pulls give the surface extra energy, called SURFACE ENERGY — you may have already met its liquid cousin as surface tension, the stretched-skin effect. The hungry atoms also carry what old textbooks beautifully called FREE VALENCES: unused gripping power, like hands held out with nothing in them. When a gas molecule drifts down and comes within reach, those hands close around it. The molecule sticks to the surface. That sticking is ADSORPTION — the word you met in the adsorption-crafts and isotherm-crafts lessons. Recall the cast: the molecule that sticks is the ADSORBATE, and the surface that holds it is the ADSORBENT. Guest and desk. The desk, remember, is hungry by construction. Boundary atoms with missing neighbours are the whole reason sticking happens at all.' },
    { kind: 'para', text: 'Now a fact that industry adores: hunger grows with surface area. A big smooth block has one floor — its outside. Grind that block into a fine powder and you slice it into millions of pieces, each with its own floor. The total floor area explodes. The same mass of iron, finely divided, offers thousands of times more landing spots than one solid lump. This is why every catalytic surface in this lesson is FINELY DIVIDED — spread out as small grains, gauze or powder. More floor, more hungry atoms, more chances for the reaction to dance. Your isotherm lesson measured how much sticks on such floors. This lesson asks the follow-up question: what happens down there after the landing?' },
    { kind: 'callout', tone: 'insight', title: 'surfaces run the world', text: 'Once you see hungry surfaces, you see them everywhere. The fertiliser that grew your lunch was made on an iron surface. The petrol in a bus was refashioned through tiny pore-mouthed crystals. The clean exhaust leaving a car passed over platinum sites that caught the poison and unmade it. The digestion that fuels you runs on protein surfaces inside your gut. Every one of these is a boundary doing bulk chemistry\u2019s job — faster, cheaper, gentler. The biggest industries on Earth are, at bottom, real estate businesses for hungry atoms.' },
    { kind: 'heading', text: 'The Four-Act Play' },
    { kind: 'para', text: 'Set the stage with a useful split. In some reactions, all the players share one phase — gases reacting with gases, for instance. Chemists call that HOMOGENEOUS catalysis when a helper of the same phase speeds it. But this lesson\u2019s star is the other kind. HETEROGENEOUS catalysis is catalysis where the catalyst sits in a different phase from the reactants — usually a solid surface helping gases or liquids. The word heterogeneous simply means different-in-kind. The reactants are the crowd in the room; the catalyst is the floor they dance on. The explanation of how the floor speeds the dance is called the ADSORPTION THEORY of heterogeneous catalysis. It tells the whole story as a play in four acts. Learn the acts and you own every industrial process in this chapter.' },
    { kind: 'para', text: 'Act one: adsorb. The reactant molecules — call them A and B — drift down to the surface and stick to free spots on it, exactly as the adsorption lessons taught. Each free spot is called an ACTIVE SITE: a place where landing is possible and useful. Think of the hotel desk again. A and B are guests arriving in the lobby. No reaction can be arranged until they check in. Adsorption is the check-in. It gathers the guests in one small, crowded place instead of leaving them scattered through the whole room — and crowding, as any matchmaker knows, is halfway to a partnership.' },
    { kind: 'para', text: 'Act two: the lattice weakens the old bonds. Here comes the act that makes surfaces magical. Once A and B are gripped by the surface atoms, the grip tugs at the bonds inside them. Picture two friends holding hands tightly. Now picture a crowd gently pulling each of them sideways. Their handhold stretches, strains, weakens. On the surface, A\u2019s old bond to itself and B\u2019s old bond to itself both loosen. The classic example is nitrogen, N₂, whose N≡N triple bond is one of the toughest grips in chemistry. In the gas phase, almost nothing can loosen it. Held on an iron surface, it turns tender. The lattice does not attack the bond with brute force. It holds the molecule in just the right spot and lets the unbalanced pulls do the softening.' },
    { kind: 'para', text: 'Act three: the activated complex forms. With the old bonds loosened, A and B are free to try something new: joining each other. On the surface they arrange themselves into a strained, halfway structure where old bonds are half-broken and the new bond is half-made. Chemists call this the ACTIVATED COMPLEX — the hilltop of the reaction, the point of highest strain that reactants must cross to become products. Every reaction has such a hilltop. The surface\u2019s gift is that it builds the hilltop lower and closer: guests already checked in, bonds already loosened, partners already side by side. The hardest part of the journey is done before the journey starts.' },
    { kind: 'para', text: 'Act four: products desorb, sites freed. The new molecule AB, formed on the surface, does not stay forever. It shakes loose, lifts off and rejoins the gas. Chemists call the leaving DESORPTION — the check-out. And the moment AB leaves, its spot on the surface stands empty again: a freed active site, ready for the next arrivals. This is why a surface can process molecule after molecule, hour after hour. The play is a loop, not a one-night show. Adsorb, weaken, complex, desorb — then the curtain rises again on the very same stage. The four-act figure in the gallery below lays out all four acts in one frame; read it plate by plate and match each act to the sentences you have just read.' },
    { kind: 'heading', text: 'The Industrial Trio' },
    { kind: 'para', text: 'Why does the four-act play deserve a factory? Because industry lives on speed. Many reactions are perfectly willing in principle but painfully slow in practice. Nitrogen and hydrogen WANT to become ammonia — the mixture would happily head that way given enough time. But the N≡N bond\u2019s stubbornness makes the wait absurd. A surface changes the wait. By running the four acts, it lets the same reaction finish in seconds inside a pipe instead of centuries outside one. One warning to bank now: a catalyst speeds the arrival; it never changes where the journey ends. That promise gets its own section soon. First, meet the three famous factories built on the play.' },
    { kind: 'para', text: 'Factory one: the HABER PROCESS, the ammonia maker. Its equation is N₂ + 3H₂ ⇌ 2NH₃ — one nitrogen molecule and three hydrogen molecules becoming two ammonia molecules, written with the double arrow because the reaction runs both ways. The catalyst is FINELY DIVIDED IRON — iron ground small so thousands of hungry atoms face the gas. Its promoters, a word we will define carefully in a moment, are K₂O and Al₂O₃ mixed into the iron. The iron surface\u2019s hardest act is act two: loosening the N≡N triple bond. Once that grip softens, hydrogen atoms join on step by step, and NH₃ desorbs. Every granule of fertiliser that feeds a field traces back to this play on this floor.' },
    { kind: 'para', text: 'Factory two: the CONTACT PROCESS, the sulfuric acid maker. Its heart is 2SO₂ + O₂ → 2SO₃ — two sulfur dioxide molecules and one oxygen molecule becoming two sulfur trioxide molecules. The catalyst is V₂O₅, vanadium pentoxide, read as V-two-O-five. Its signature trick is lending oxygen: the V₂O₅ lattice loosens O₂\u2019s grip and hands oxygen atoms to waiting SO₂ guests, making SO₃, which leaves as act four demands. The SO₃ then becomes sulfuric acid — the most produced industrial chemical on the planet, sitting behind fertiliser, batteries and a thousand other goods.' },
    { kind: 'para', text: 'Factory three: the OSTWALD PROCESS, the nitric acid maker. Its opening move is 4NH₃ + 5O₂ → 4NO + 6H₂O — ammonia burned in oxygen to make nitrogen monoxide and water. The catalyst is Pt, platinum, run as a fine gauze so the gas meets acres of hungry surface. Platinum\u2019s signature act is the opposite of iron\u2019s: instead of loosening N≡N to build ammonia, it loosens N–H bonds to unbuild it, stripping hydrogen away as NO forms. Ammonia in, nitric acid out — and nitric acid feeds fertiliser and explosives alike. Three factories, three surfaces, one play. The gallery\u2019s Haber figure and trio map below will pin all of this in pictures.' },
    { kind: 'heading', text: 'Promoters versus Poisons' },
    { kind: 'para', text: 'A star catalyst never works alone. Around it stand two kinds of helpers — and they pull in opposite directions. First, the boosters. A PROMOTER is a substance mixed with a catalyst that makes the catalyst MORE effective, without running the reaction itself. The Haber process is the textbook case: iron is the catalyst, and K₂O plus Al₂O₃ are its promoters. They do not adsorb nitrogen or form ammonia. They simply make the iron\u2019s sites better at doing all of that — like a friend who sharpens the dancer\u2019s shoes without ever stepping on the floor. The play still runs entirely on iron.' },
    { kind: 'para', text: 'Now the blockers. A CATALYTIC POISON is a substance that destroys the catalyst\u2019s effectiveness by occupying its active sites — and refusing to leave. The classic villain is carbon monoxide, CO, which poisons Pt and Pd surfaces. Here is the cruel mechanism, act by act. CO lands on a site, as any guest would. But it never completes the play. It does not react, and it does not check out. The site stays occupied — forever, for practical purposes. Each CO molecule that lands permanently removes one site from the game. Even a tiny amount of CO can wall off a shocking share of the surface, because every site it takes is gone for good. The desk does not wear out; it is simply full of guests who never leave.' },
    { kind: 'para', text: 'Keep the two roles in one tidy contrast. Promoters boost; poisons block. A promoter stands behind the catalyst and raises its game — K₂O and Al₂O₃ behind iron. A poison sits on the catalyst\u2019s seats and empties the room of working sites — CO on Pt and Pd. The contrast matters in real plants, too: engineers guard their catalysts from poisoned air streams the way you would guard a desk from gum in the lock. And the poison lesson cuts both ways — the same permanent grip that ruins a converter in one setting is precisely what lets a gas mask\u2019s charcoal trap harmful molecules in another. Hunger is powerful; direction decides whether it serves you.' },
    { kind: 'callout', tone: 'warn', title: 'the promoter-poison mix-up', text: 'The classic exam trap is swapping the two roles. Remember the direction of the help. A promoter BOOSTS from behind: it is mixed INTO the catalyst and makes the sites better — K₂O + Al₂O₃ behind iron in the Haber process. A poison BLOCKS from the front: it lands ON the sites and stays — CO on Pt/Pd, occupying sites forever. A promoter is never consumed and never hosts the reaction; a poison is never consumed either, but for the worst possible reason: it will not leave. Boost from behind, block from the front — quote the pair in that order and you cannot mix them up.' },
    { kind: 'heading', text: 'The Catalyst\u2019s Three Promises' },
    { kind: 'para', text: 'Every honest catalyst makes three promises, and the exams adore testing them. Promise one: the catalyst is NOT consumed. Run the reaction all day, and the catalyst comes out unchanged in mass and in chemical composition. The four-act play explains why: the surface hosts every act but joins none permanently. Act four hands back the stage, site by site, so the catalyst ends exactly as it began. It may look different during the run — gripped, loosened, crowded — but at the end the books balance. Catalyst in, catalyst out, same mass, same substance.' },
    { kind: 'para', text: 'Promise two: small amounts work. Because the sites turn over endlessly, one patch of surface can process molecule after molecule without wearing out. A whisper of catalyst can shepherd a torrent of reactants. No factory stockpiles tonnes of catalyst to match tonnes of product; it needs only enough to keep enough sites busy. This promise follows straight from the first: nothing is consumed, so nothing needs constant replacing. Promise three: SPECIFICITY. A catalyst is picky. Finely divided iron speeds ammonia\u2019s formation, and only that family of reactions — the same iron does nothing for SO₂. V₂O₅ lends oxygen to SO₂ but will not build NH₃. One catalyst, one job. Chemists also call this selectivity: the surface\u2019s sites fit some guests and ignore others, which is why the industrial trio needs three different floors.' },
    { kind: 'para', text: 'Here is a taster of where specificity can go: the zeolites. A ZEOLITE is an aluminosilicate mineral riddled with tunnels and pores of one exact size — a solid full of doorways, each doorway the same width. Their catalysis is called SHAPE-SELECTIVE because the pore mouth admits only molecules of the right shape, like a bouncer checking sizes at the door. The famous zeolite ZSM-5 converts alcohols directly into petrol: small, rightly shaped guests slip in, react inside the pore, and leave as fuel. Two molecules might be equally eager chemically, yet the zeolite takes only the one that fits. Specificity, upgraded from chemistry to geometry.' },
    { kind: 'callout', tone: 'warn', title: 'the equilibrium trap', text: 'The most tempting wrong idea in catalysis is that a catalyst makes MORE product appear. It does not. A catalyst speeds the forward and the backward play alike, so the mixture reaches its balance point faster — but the balance point itself never moves. The position of equilibrium, and with it the yield at that temperature, is set by thermodynamics, not by the surface. The catalyst\u2019s gift is time, not destination. Say it plainly in any answer: the catalyst changes the rate, never the equilibrium position.' },
    { kind: 'heading', text: 'Enzymes: Nature\u2019s Surfaces' },
    { kind: 'para', text: 'Now the deepest version of the whole story — the one running inside you this second. Living cells perform thousands of reactions: splitting sugar, building protein, burning fuel. Yet a cell is no furnace. It runs at the gentle temperature of a warm bath, at ordinary pressure, in water. How? Because cells own the finest catalysts known. An ENZYME is a biological catalyst — a large protein molecule whose folded shape creates a pocket that is, in every sense of this lesson, a surface: hungry, specific, endlessly reusable. Enzymes are nature\u2019s surfaces. Every trick you have learned — sites, complexes, freed sites — runs inside them.' },
    { kind: 'para', text: 'The pocket works on a picture every child understands: a lock and a key. The reactant molecule, called the SUBSTRATE, must fit the enzyme\u2019s pocket — its ACTIVE SITE — the way a key fits its one lock. Right shape, right grip, and no other molecule quite matches. That is the LOCK-AND-KEY model, and it is specificity taken to its perfection: thousands of different enzymes share one cell, each waiting for its own key, none confusing its work with a neighbour\u2019s. And once the key turns, look closely — it is our play. The substrate adsorbs into the pocket: act one. The enzyme\u2019s grip strains the substrate\u2019s bonds: act two. The activated complex forms inside the pocket: act three. The product desorbs and the pocket stands empty, ready to repeat: act four, sites freed.' },
    { kind: 'para', text: 'Meet two working enzymes and trace the promises through them. Invertase sits in the sugar bowl of biology: it takes cane sugar and splits it into the two simpler sugars glucose and fructose — and only that reaction. Urease takes urea and splits it into ammonia and carbon dioxide — and only that. Both keep every promise. They emerge from each pass unchanged, ready to run again. They work in vanishingly small amounts. And each is fiercely specific, refusing every molecule that is not its key. When this chapter\u2019s industrial trio seems impressive, remember that your body runs a far finer trio of a million factories at bath temperature, on surfaces folded from string. The floor metaphor ends where it began: chemistry happens where the guests stand — and life chose its floors long before we did.' },
    { kind: 'heading', text: 'The Formal Definitions' },
    { kind: 'para', text: 'The tour is complete. Now let the formal definitions arrive — the boxed kind your syllabus quotes. Three belong in boxes: the boundary itself, the catalysis that runs on it, and the two helpers that boost or block it. Each box carries its five-year-old translation right after the formal sentence. Read the formal words first, then the small ones.' },
    { kind: 'callout', tone: 'definition', title: 'Interface and surface', text: 'An interface is the boundary that separates two phases of matter — the shared facing-layer where a solid, liquid or gas meets another phase. It belongs to neither phase alone; it is one word, both sides. The interface is only a molecule or so thick, yet it is chemically distinct: its particles have neighbours on one side only, so their attractions are unbalanced and the boundary carries surface energy. A surface is the interface where one of the two phases is a gas — a solid\u2019s skin or a liquid\u2019s top. In five-year-old words: an interface is the front desk of a hotel. The desk is not quite the lobby and not quite the office. It is the between-place where both worlds meet — and it is where all the important business happens.' },
    { kind: 'callout', tone: 'definition', title: 'Heterogeneous catalysis (the adsorption theory)', text: 'A catalyst is a substance that increases the rate of a reaction without being consumed: it emerges unchanged in mass and chemical composition, works in small amounts, and is specific to a given reaction. Heterogeneous catalysis is catalysis in which the catalyst is in a different phase from the reactants — usually a solid surface helping gases or liquids. The adsorption theory explains it in four acts: the reactants adsorb on active sites; the lattice grips them so their old bonds weaken; the loosened species form the activated complex on the surface; the products desorb, freeing the sites to run the play again. In five-year-old words: the catalyst is the hotel desk clerk. Guests check in, sort out their business, and check out — all day long. At the end of the shift the clerk is still there, unchanged, ready for tomorrow\u2019s guests.' },
    { kind: 'callout', tone: 'definition', title: 'Promoter and catalytic poison', text: 'A promoter is a substance that enhances the activity of a catalyst without itself running the reaction — it is mixed with the catalyst and makes its sites more effective, as K₂O and Al₂O₃ promote finely divided iron in the Haber process. A catalytic poison is a substance that blocks the catalyst by occupying its active sites permanently, as carbon monoxide, CO, occupies the sites of Pt and Pd — each occupied site is lost to the reaction for good, so even tiny amounts can shut the surface down. In five-year-old words: a promoter is the friend who sharpens the dancer\u2019s shoes — help from behind, never on the floor. A poison is gum stuck in the desk\u2019s drawer: nobody checks in anymore, and the gum does not come out.' },
    { kind: 'terms', items: [
      { term: 'interface', def: 'the boundary that separates two phases — one word, both sides; the home of all surface chemistry.' },
      { term: 'surface', def: 'an interface where one of the phases is a gas: a solid\u2019s skin or a liquid\u2019s top.' },
      { term: 'phase', def: 'a region of matter uniform throughout — a solid, a liquid, a gas, or one liquid inside another.' },
      { term: 'adsorption', def: 'molecules sticking to a surface; act one of every heterogeneous catalysis — your isotherm lessons measured how much sticks.' },
      { term: 'adsorbate and adsorbent', def: 'the molecule that sticks and the surface that holds it — guest and desk.' },
      { term: 'chemically hungry surface', def: 'a surface whose atoms have neighbours on one side only, leaving unbalanced pulls and free valences that grab whatever lands.' },
      { term: 'surface energy', def: 'the extra energy a boundary carries because of its unbalanced attractions — the stretched-skin effect, priced.' },
      { term: 'finely divided', def: 'spread as small grains, gauze or powder, so the same mass offers far more hungry surface area.' },
      { term: 'active site', def: 'a spot on the surface where reactants can land and react — the check-in desk of the four-act play.' },
      { term: 'activated complex', def: 'the strained hilltop arrangement on the surface: old bonds half-broken, the new bond half-made.' },
      { term: 'heterogeneous catalysis', def: 'catalysis where the catalyst sits in a different phase from the reactants, and the play runs on the surface.' },
      { term: 'catalyst', def: 'a substance that speeds a reaction and ends unchanged in mass and composition, working in small amounts, specifically.' },
      { term: 'promoter', def: 'a substance that boosts a catalyst\u2019s activity from behind — K₂O + Al₂O₃ behind iron in the Haber process.' },
      { term: 'catalytic poison', def: 'a substance that occupies active sites permanently — CO on Pt/Pd; occupied forever, the site is lost.' },
      { term: 'specificity (selectivity)', def: 'one catalyst, one job: iron builds NH₃, V₂O₅ lends oxygen, Pt strips H — each refuses the others\u2019 work.' },
      { term: 'shape-selective catalysis', def: 'zeolite catalysis where pore mouths admit only fit-shaped molecules; ZSM-5 turns alcohols into petrol.' },
      { term: 'enzyme', def: 'a biological catalyst — nature\u2019s surface — a protein pocket running the four acts in lock-and-key style.' },
    ] },
    { kind: 'table', caption: 'the industrial trio census: equation, catalyst, helpers, and the act each surface does best — quote it, never guess it', head: ['the process', 'the equation', 'the catalyst', 'the helpers', 'what the surface does best'], rows: [
      ['Haber process', 'N₂ + 3H₂ ⇌ 2NH₃', 'finely divided Fe', 'promoters K₂O + Al₂O₃', 'loosens the N≡N triple bond so NH₃ can form and desorb'],
      ['Contact process', '2SO₂ + O₂ → 2SO₃', 'V₂O₅', 'none in this census', 'loosens O₂ and lends oxygen atoms to SO₂, making SO₃'],
      ['Ostwald process', '4NH₃ + 5O₂ → 4NO + 6H₂O', 'Pt (gauze)', 'none in this census', 'loosens N–H bonds of NH₃ as NO forms and leaves'],
    ] },
    { kind: 'heading', text: 'Four Pictures That Pin the Play' },
    { kind: 'para', text: 'Words done. Now four pictures, one per big idea, in the order you learned them. Read each caption, then read the drawing, then return to the text that names it. Pictures are not decoration here; they are the play drawn to the scale of understanding.' },
    { kind: 'para', text: 'First, the play itself. The four-act figure below stacks the acts in one frame, act one at the top, act four at the bottom, with a time arrow marching down the left. Notice what each act costs and what it returns. Act one costs a landing; act two costs a grip; act three costs a hilltop; act four returns everything — products off, sites freed. When you finish the gallery, come back and run the trio census table against this ladder. The two agree act for act.' },
    { kind: 'figure', caption: 'the four-act play as stacked plates: adsorb, weaken, complex, desorb — with the time arrow running down and the stage never leaving', svg: fphys9I(680, 470, 'Four stacked plates showing the four-act play of heterogeneous catalysis with a downward time arrow on the left: act one adsorb the check-in, act two the lattice weakens the old bonds, act three the activated complex on the hilltop, act four products desorb and sites are freed, and a footer stating the catalyst is the stage that never leaves', [
      t9i(340, 26, 'the four-act play, plate by plate', 15, f9I.ink, 'middle', '700'),
      t9i(340, 46, 'act 1 at the top, act 4 at the bottom — the arrow is time', 11, f9I.skyInk),
      a9i(24, 84, 24, 388, f9I.teal, 2.2),
      t9i(24, 74, 'act 1', 10, f9I.tealInk),
      t9i(24, 408, 'act 4', 10, f9I.tealInk),
      b9i(44, 64, 588, 74, f9I.white, f9I.teal),
      t9i(66, 96, 'act 1 · adsorb', 13.5, f9I.ink, 'start', '700'),
      t9i(66, 120, 'A and B land on free active sites of the surface', 10.5, f9I.ink, 'start'),
      b9i(492, 82, 124, 30, f9I.panel, f9I.teal, 14),
      t9i(554, 101, 'the check-in', 11, f9I.tealInk),
      b9i(44, 152, 588, 74, f9I.panel, f9I.sky),
      t9i(66, 184, 'act 2 · bonds weaken', 13.5, f9I.ink, 'start', '700'),
      t9i(66, 208, 'the lattice grips A and B until old bonds stretch', 10.5, f9I.ink, 'start'),
      b9i(492, 170, 124, 30, f9I.white, f9I.sky, 14),
      t9i(554, 189, 'bonds loosen', 11, f9I.skyInk),
      b9i(44, 240, 588, 74, f9I.ice, f9I.amber),
      t9i(66, 272, 'act 3 · complex forms', 13.5, f9I.ink, 'start', '700'),
      t9i(66, 296, 'half-broken, half-made — the activated complex on the hilltop', 10.5, f9I.ink, 'start'),
      b9i(492, 258, 124, 30, f9I.white, f9I.amber, 14),
      t9i(554, 277, 'the hilltop', 11, f9I.amber),
      b9i(44, 328, 588, 74, f9I.panel2, f9I.green),
      t9i(66, 360, 'act 4 · desorb', 13.5, f9I.ink, 'start', '700'),
      t9i(66, 384, 'AB leaves as product; the site stands empty and freed', 10.5, f9I.ink, 'start'),
      b9i(492, 346, 124, 30, f9I.white, f9I.green, 14),
      t9i(554, 365, 'the check-out', 11, f9I.green),
      b9i(44, 414, 588, 40, f9I.panel, f9I.sky, 6),
      t9i(338, 432, 'the play repeats thousands of times; the stage never leaves', 11.5, f9I.ink),
      t9i(338, 448, 'sites freed at every close of act — the loop is the whole secret', 11, f9I.skyInk),
    ]) },
    { kind: 'para', text: 'Second, the play in its most famous theatre. The Haber figure below draws one slab of finely divided iron with its Fe atoms along the top edge and its promoters K₂O and Al₂O₃ pocketed inside the slab. Follow the story clockwise from the left: an N₂ molecule and three H₂ guests arrive and adsorb — act one. The activated-complex panel floats mid-air over the slab — acts two and three, where the N–N grip loosens and N–H bonds form. Then NH₃ escapes at the top right with a green arrow — act four — while a freed site is tagged on the slab. Find the promoters and notice they sit beside the sites, never on them: boost from behind.' },
    { kind: 'figure', caption: 'the Haber surface: N₂ and 3H₂ adsorb on finely divided iron, the lattice loosens the bonds, NH₃ desorbs and the site is freed', svg: fphys9I(680, 450, 'The Haber surface diagram: a slab of finely divided iron with iron atoms along its top edge and potassium oxide and aluminium oxide promoter pockets inside; an N two molecule and three H two pairs arrive with dashed arrows onto free sites, an activated complex panel floats above the slab, N H three escapes with a green arrow at the top right, and a freed site is tagged on the slab', [
      t9i(340, 24, 'the Haber surface — N₂ + 3H₂ ⇌ 2NH₃ on finely divided iron', 14.5, f9I.ink, 'middle', '700'),
      t9i(340, 44, 'promoters K₂O + Al₂O₃ sit in the slab and boost the sites around them', 11, f9I.skyInk),
      t9i(74, 92, 'act 1 · adsorb', 11, f9I.tealInk, 'start'),
      c9i(96, 122, 11, f9I.blue),
      t9ip(96, 127, 'N', 11, f9I.white, 'middle', '700'),
      c9i(122, 122, 11, f9I.blue),
      t9ip(122, 127, 'N', 11, f9I.white, 'middle', '700'),
      l9i(107, 122, 111, 122, f9I.ink, 2.5),
      t9i(109, 150, 'N≡N', 11, f9I.skyInk),
      a9i(109, 158, 128, 294, f9I.teal, 2, '6 4'),
      c9i(206, 108, 7, f9I.white, f9I.blue, 1.5),
      t9i(206, 112, 'H', 10, f9I.ink),
      c9i(222, 108, 7, f9I.white, f9I.blue, 1.5),
      t9i(222, 112, 'H', 10, f9I.ink),
      c9i(246, 128, 7, f9I.white, f9I.blue, 1.5),
      t9i(246, 132, 'H', 10, f9I.ink),
      c9i(262, 128, 7, f9I.white, f9I.blue, 1.5),
      t9i(262, 132, 'H', 10, f9I.ink),
      c9i(286, 108, 7, f9I.white, f9I.blue, 1.5),
      t9i(286, 112, 'H', 10, f9I.ink),
      c9i(302, 108, 7, f9I.white, f9I.blue, 1.5),
      t9i(302, 112, 'H', 10, f9I.ink),
      t9i(254, 166, '3 H₂ arrive too', 11, f9I.skyInk),
      a9i(254, 174, 256, 294, f9I.teal, 2, '6 4'),
      b9i(310, 196, 216, 60, f9I.panel2, f9I.orange, 8),
      t9i(418, 222, 'acts 2–3 · the complex', 12, f9I.ink, 'middle', '700'),
      t9i(418, 242, 'N–N loosens, N–H bonds form', 10.5, f9I.ink),
      a9i(418, 258, 418, 294, f9I.orange, 2, '6 4'),
      c9i(560, 150, 13, f9I.blue),
      t9ip(560, 155, 'N', 12, f9I.white, 'middle', '700'),
      c9i(544, 136, 7, f9I.white, f9I.blue, 1.5),
      t9i(544, 140, 'H', 10, f9I.ink),
      c9i(576, 136, 7, f9I.white, f9I.blue, 1.5),
      t9i(576, 140, 'H', 10, f9I.ink),
      c9i(560, 172, 7, f9I.white, f9I.blue, 1.5),
      t9i(560, 176, 'H', 10, f9I.ink),
      t9i(560, 200, 'NH₃ desorbs', 11, f9I.green),
      a9i(578, 128, 608, 92, f9I.green, 2),
      t9i(612, 74, 'act 4 · desorb', 11, f9I.green, 'end'),
      t9i(490, 288, 'site freed', 10, f9I.green),
      d9i(490, 297, f9I.green, 3),
      b9i(40, 310, 600, 52, f9I.panel, f9I.skyInk, 4),
      c9i(70, 310, 8, f9I.sky, f9I.skyInk, 1.5),
      c9i(130, 310, 8, f9I.sky, f9I.skyInk, 1.5),
      c9i(190, 310, 8, f9I.sky, f9I.skyInk, 1.5),
      c9i(250, 310, 8, f9I.sky, f9I.skyInk, 1.5),
      c9i(310, 310, 8, f9I.sky, f9I.skyInk, 1.5),
      c9i(370, 310, 8, f9I.sky, f9I.skyInk, 1.5),
      c9i(430, 310, 8, f9I.sky, f9I.skyInk, 1.5),
      c9i(490, 310, 8, f9I.sky, f9I.skyInk, 1.5),
      c9i(550, 310, 8, f9I.sky, f9I.skyInk, 1.5),
      c9i(610, 310, 8, f9I.sky, f9I.skyInk, 1.5),
      c9i(120, 336, 10, f9I.amber),
      t9i(134, 340, 'K₂O', 10, f9I.ink, 'start'),
      c9i(214, 336, 10, f9I.teal),
      t9i(228, 340, 'Al₂O₃', 10, f9I.ink, 'start'),
      t9i(300, 340, 'promoters boost the sites beside them', 10, f9I.ink, 'start'),
      t9i(340, 380, 'finely divided iron — thousands of exposed atoms, thousands of free sites', 11, f9I.ink),
      b9i(40, 398, 600, 38, f9I.panel, f9I.sky, 6),
      t9i(340, 416, 'one pass: the grip loosens N≡N, hands over H atoms, and NH₃ flies free', 11, f9I.ink),
      t9i(340, 430, 'the sites empty again — the play repeats', 10.5, f9I.skyInk),
    ]) },
    { kind: 'para', text: 'Third, the warning label of the lesson. The poison-mirror figure below shows the same platinum desk twice. On the left, the clean surface: every site an open circle, guests landing on two of them, business running fast. On the right, the poisoned surface: the top row of sites filled solid black with CO discs that will not leave, the remaining sites idle, the desk closed while reactants wait outside. Study the symmetry. Nothing about the platinum changed — the difference is entirely the guests. That is what makes a poison a poison: it is not wear, not burnout, just occupation forever.' },
    { kind: 'figure', caption: 'the poison mirror: clean platinum with every site open against CO-poisoned platinum with its sites occupied forever', svg: fphys9I(680, 400, 'The poison mirror: two twin panels of the same platinum surface — on the left a clean desk with every site an open circle and guests landing, on the right a poisoned desk with the top row of sites filled solid by carbon monoxide discs and the desk closed — over a footer on promoters boosting and poisons blocking', [
      t9i(340, 24, 'the poison mirror — same platinum, two futures', 14.5, f9I.ink, 'middle', '700'),
      t9i(340, 44, 'a promoter widens the door; a poison locks it shut', 11, f9I.skyInk),
      b9i(30, 66, 300, 244, f9I.white, f9I.teal, 8),
      t9i(180, 92, 'clean Pt — the busy desk', 12, f9I.tealInk, 'middle', '700'),
      d9i(78, 118, f9I.teal, 5),
      d9i(146, 118, f9I.teal, 5),
      d9i(282, 118, f9I.orange, 5),
      c9i(78, 136, 10, f9I.panel, f9I.skyInk, 1.5),
      c9i(146, 136, 10, f9I.panel, f9I.skyInk, 1.5),
      c9i(214, 136, 10, f9I.panel, f9I.skyInk, 1.5),
      c9i(282, 136, 10, f9I.panel, f9I.skyInk, 1.5),
      c9i(78, 196, 10, f9I.panel, f9I.skyInk, 1.5),
      c9i(146, 196, 10, f9I.panel, f9I.skyInk, 1.5),
      c9i(214, 196, 10, f9I.panel, f9I.skyInk, 1.5),
      c9i(282, 196, 10, f9I.panel, f9I.skyInk, 1.5),
      t9i(180, 248, 'every site open — guests check in and out', 10.5, f9I.ink),
      t9i(180, 270, 'the reaction runs fast', 10.5, f9I.tealInk),
      b9i(350, 66, 300, 244, f9I.white, f9I.red, 8),
      t9i(500, 92, 'CO-poisoned Pt — the locked desk', 12, f9I.red, 'middle', '700'),
      c9i(398, 136, 11, f9I.ink),
      t9ip(398, 141, 'CO', 10.5, f9I.white, 'middle', '700'),
      c9i(466, 136, 11, f9I.ink),
      t9ip(466, 141, 'CO', 10.5, f9I.white, 'middle', '700'),
      c9i(534, 136, 11, f9I.ink),
      t9ip(534, 141, 'CO', 10.5, f9I.white, 'middle', '700'),
      c9i(602, 136, 11, f9I.ink),
      t9ip(602, 141, 'CO', 10.5, f9I.white, 'middle', '700'),
      c9i(398, 196, 10, f9I.panel, f9I.skyInk, 1.5),
      c9i(466, 196, 10, f9I.panel, f9I.skyInk, 1.5),
      c9i(534, 196, 10, f9I.panel, f9I.skyInk, 1.5),
      c9i(602, 196, 10, f9I.panel, f9I.skyInk, 1.5),
      t9i(500, 248, 'CO holds the sites — forever', 10.5, f9I.ink),
      t9i(500, 270, 'reactants wait; the desk is closed', 10.5, f9I.red),
      b9i(30, 326, 620, 50, f9I.panel2, f9I.orange, 6),
      t9i(340, 346, 'promoters boost the sites (K₂O + Al₂O₃ in Haber); poisons block them (CO on Pt/Pd)', 11, f9I.ink),
      t9i(340, 364, 'a poisoned catalyst is not worn out — its sites are simply occupied', 10.5, f9I.skyInk),
    ]) },
    { kind: 'para', text: 'Fourth, the whole chapter on one map. The trio map below stacks the three factories in three plates: Haber, Contact, Ostwald. Each plate carries the process name, its equation in true chemical shorthand, a line naming the act that surface does best, and twin pills for catalyst and helpers. Read the plates in order and the pattern jumps out: three different equations, three different lattices — iron, V₂O₅, platinum — and underneath them the identical play. Quote this map when any exam asks who runs what on what.' },
    { kind: 'figure', caption: 'the industrial trio on one map: Haber on promoted iron, Contact on V₂O₅, Ostwald on platinum — three factories, one play', svg: fphys9I(680, 480, 'The industrial trio map: three stacked plates for the Haber process on finely divided iron with potassium oxide and aluminium oxide promoters, the Contact process on V two O five, and the Ostwald process on platinum gauze, each plate carrying its process line, its equation, its signature act and twin pills for catalyst and helpers, over a footer on one idea running three factories', [
      t9i(340, 24, 'the industrial trio — one map, three factories', 14.5, f9I.ink, 'middle', '700'),
      t9i(340, 44, 'equation, catalyst, helpers — quote the census, never guess it', 11, f9I.skyInk),
      b9i(40, 62, 600, 100, f9I.panel, f9I.sky),
      t9i(62, 92, 'Haber process — ammonia from thin air', 13.5, f9I.ink, 'start', '700'),
      t9i(62, 120, 'N₂ + 3H₂ ⇌ 2NH₃', 12.5, f9I.skyInk, 'start', '700'),
      t9i(62, 146, 'its hardest act: loosening the N≡N triple bond', 10.5, f9I.ink, 'start'),
      b9i(450, 78, 170, 26, f9I.white, f9I.sky, 13),
      t9i(535, 95, 'catalyst: finely divided Fe', 10.5, f9I.skyInk),
      b9i(450, 110, 170, 26, f9I.ice, f9I.sky, 13),
      t9i(535, 127, 'promoters: K₂O + Al₂O₃', 10.5, f9I.ink),
      b9i(40, 172, 600, 100, f9I.white, f9I.teal),
      t9i(62, 202, 'Contact process — sulfuric acid\u2019s first step', 13.5, f9I.ink, 'start', '700'),
      t9i(62, 230, '2SO₂ + O₂ → 2SO₃', 12.5, f9I.tealInk, 'start', '700'),
      t9i(62, 256, 'its signature act: lending oxygen to SO₂', 10.5, f9I.ink, 'start'),
      b9i(450, 188, 170, 26, f9I.panel, f9I.teal, 13),
      t9i(535, 205, 'catalyst: V₂O₅', 10.5, f9I.tealInk),
      b9i(450, 220, 170, 26, f9I.panel, f9I.teal, 13),
      t9i(535, 237, 'no promoter in this census', 10.5, f9I.ink),
      b9i(40, 282, 600, 100, f9I.ice, f9I.amber),
      t9i(62, 312, 'Ostwald process — nitric acid\u2019s first step', 13.5, f9I.ink, 'start', '700'),
      t9i(62, 340, '4NH₃ + 5O₂ → 4NO + 6H₂O', 12.5, f9I.amber, 'start', '700'),
      t9i(62, 366, 'its signature act: stripping H from NH₃ as NO forms', 10.5, f9I.ink, 'start'),
      b9i(450, 298, 170, 26, f9I.white, f9I.amber, 13),
      t9i(535, 315, 'catalyst: Pt (gauze)', 10.5, f9I.amber),
      b9i(450, 330, 170, 26, f9I.white, f9I.amber, 13),
      t9i(535, 347, 'no promoter in this census', 10.5, f9I.ink),
      b9i(40, 396, 600, 56, f9I.panel, f9I.sky, 6),
      t9i(340, 418, 'three factories, one idea — adsorb, weaken, complex, desorb', 11.5, f9I.ink, 'middle', '700'),
      t9i(340, 438, 'ammonia for fields, SO₃ for acid, NO for nitric acid: the same play on three stages', 10.5, f9I.skyInk),
    ]) },
    { kind: 'exercises', title: 'Worked Exercises', sets: [
      { level: 'L3', questions: [
        { q: 'Take the Contact process one act at a time. Sulfur dioxide and oxygen must become sulfur trioxide — 2SO₂ + O₂ → 2SO₃ — on a V₂O₅ catalyst. Walk the four-act play for this pair of reactants, naming what the lattice does at every act and what stands empty at the end.',
          solution: [
            'Quote the play before the chemistry: adsorb, weaken, complex, desorb — four acts on one surface.',
            'Now, act 1. SO₂ and O₂ from the gas stream land on free sites of the V₂O₅ lattice and hold there — adsorption, the check-in your isotherm lessons measured and this lesson explains.',
            'Now, act 2. The lattice grips O₂ so firmly that its O–O bond stretches and weakens. In the gas phase that bond is stubborn; held on the surface, it turns tender.',
            'Now, act 3. The loosened oxygen and a neighbouring SO₂ gather into the activated complex on the surface — old bonds half-broken, the new S–O link half-made.',
            'So, act 4. SO₃ desorbs and flies off into the gas, and the site stands empty again — freed for the next SO₂ and the next O₂.',
            'Hence, the V₂O₅ surface runs the whole play — adsorb, weaken, complex, desorb — SO₃ leaves, and the catalyst stays whole.',
          ],
          answer: 'the four acts on V₂O₅: adsorb SO₂ and O₂, weaken O₂\u2019s bond, form the activated complex, desorb SO₃ with the site freed',
          figures: [{ caption: 'the Contact play, act by act: SO₂ and O₂ adsorb, the lattice loosens O₂, the complex hands oxygen over, SO₃ desorbs — site freed', svg: fphys9I(640, 310, 'The Contact process play in four stacked act plates with arrows between them: act one sulfur dioxide and oxygen adsorb on V two O five, act two the lattice loosens the oxygen bond, act three the complex hands oxygen to sulfur dioxide, act four sulfur trioxide desorbs and the site is freed, beside a panel explaining why V two O five runs it well as an oxygen lender', [
            t9i(320, 24, 'the Contact play, act by act — 2SO₂ + O₂ → 2SO₃ on V₂O₅', 13.5, f9I.ink, 'middle', '700'),
            b9i(30, 48, 320, 44, f9I.white, f9I.teal),
            t9i(44, 75, 'act 1 · SO₂ and O₂ adsorb on V₂O₅', 10.5, f9I.ink, 'start'),
            a9i(190, 94, 190, 112, f9I.teal, 2),
            b9i(30, 116, 320, 44, f9I.panel, f9I.sky),
            t9i(44, 143, 'act 2 · the lattice loosens O₂\u2019s bond', 10.5, f9I.ink, 'start'),
            a9i(190, 162, 190, 180, f9I.teal, 2),
            b9i(30, 184, 320, 44, f9I.ice, f9I.amber),
            t9i(44, 211, 'act 3 · the complex hands O to SO₂', 10.5, f9I.ink, 'start'),
            a9i(190, 230, 190, 248, f9I.teal, 2),
            b9i(30, 252, 320, 44, f9I.panel2, f9I.green),
            t9i(44, 279, 'act 4 · SO₃ desorbs — site freed', 10.5, f9I.ink, 'start'),
            b9i(370, 48, 240, 248, f9I.panel2, f9I.orange, 8),
            t9i(490, 76, 'why V₂O₅ runs it well', 12, f9I.ink, 'middle', '700'),
            t9i(386, 108, 'act 2 is the gift:', 10.5, f9I.ink, 'start'),
            t9i(386, 126, 'the V₂O₅ lattice loosens', 10.5, f9I.ink, 'start'),
            t9i(386, 144, 'the O–O bond, so oxygen', 10.5, f9I.ink, 'start'),
            t9i(386, 162, 'can join SO₂ one atom at', 10.5, f9I.ink, 'start'),
            t9i(386, 180, 'a time. act 4 frees the', 10.5, f9I.ink, 'start'),
            t9i(386, 198, 'site, and the same site', 10.5, f9I.ink, 'start'),
            t9i(386, 216, 'runs again. V₂O₅ is a', 10.5, f9I.ink, 'start'),
            t9i(386, 234, 'lender, not a loser:', 10.5, f9I.ink, 'start'),
            t9i(386, 252, 'it ends as it began.', 10.5, f9I.ink, 'start'),
          ]) }] },
        { q: 'A chemist weighs out 5.0 g of finely divided iron, runs the Haber reaction over it for hours, then filters the iron out and weighs it again: 5.0 g, exactly. Tonnes of ammonia were made in between. Explain the unchanged mass with the four-act play, and say what the catalyst is really doing all those hours.',
          solution: [
            'State the puzzle: 5.0 g before, 5.0 g after, and hours of product in between. Where did the catalyst go? Nowhere — and the play shows why.',
            'Now, follow one site through one pass. It adsorbs N₂ and H₂, loosens their bonds, hosts the activated complex, and releases NH₃. Act four hands the site back empty — the iron is exactly where it started.',
            'Now, multiply that pass. Thousands of sites stand on the finely divided surface, and the play repeats on every one, hour after hour. Every pass restores every site.',
            'So, the catalyst joins every act but is consumed by none. It is the stage, not an actor who exits with the script — the guests change, the desk stays.',
            'Check the promise in symbols: $m_{\\text{in}} = m_{\\text{out}}$ — mass in equals mass out, and the composition is unchanged too, so the iron can run again at once.',
            'Hence, the balance never moves: the sites turn over pass after pass, the iron does not — 5.0 g before, 5.0 g after, whole and ready.',
          ],
          answer: 'the sites turn over pass after pass while the iron itself is regenerated every time — 5.0 g before, 5.0 g after, unchanged in mass and composition',
          figures: [{ caption: 'the balance never moves: 5.0 g of iron before the run, 5.0 g after — the sites turned over, the iron stayed whole', svg: fphys9I(640, 300, 'A balance scale level and unmoved: the left pan holds five point zero grams of iron catalyst before the run and the right pan holds five point zero grams after the run, with a green footer band explaining that the sites turn over while the iron does not, staying whole and ready for the next pass', [
            t9i(320, 26, 'the balance never moves — 5.0 g before, 5.0 g after', 13.5, f9I.ink, 'middle', '700'),
            t9i(170, 84, 'before the run', 11, f9I.skyInk),
            t9i(470, 84, 'after the run', 11, f9I.skyInk),
            l9i(140, 96, 500, 96, f9I.ink, 3),
            c9i(320, 96, 6, f9I.ink),
            l9i(320, 102, 320, 150, f9I.ink, 3),
            l9i(170, 96, 170, 138, f9I.ink, 1.5),
            l9i(470, 96, 470, 138, f9I.ink, 1.5),
            b9i(120, 138, 100, 28, f9I.panel, f9I.sky, 13),
            t9i(170, 156, '5.0 g Fe', 11, f9I.ink),
            b9i(420, 138, 100, 28, f9I.panel, f9I.sky, 13),
            t9i(470, 156, '5.0 g Fe', 11, f9I.ink),
            t9i(170, 184, 'catalyst in', 10.5, f9I.tealInk),
            t9i(470, 184, 'catalyst out', 10.5, f9I.tealInk),
            t9i(320, 184, 'mass unchanged', 11, f9I.ink, 'middle', '700'),
            b9i(60, 208, 520, 64, f9I.panel2, f9I.green, 6),
            t9i(320, 230, 'the sites turn over; the iron does not', 11, f9I.ink),
            t9i(320, 250, 'same mass, same composition — ready for the next pass', 10.5, f9I.skyInk),
          ]) }] },
        { q: 'The Haber process mixes three solids into its reactor bed: finely divided iron, K₂O and Al₂O₃. Sort the three by role — who runs the reaction, who boosts it — and explain why the boosters are not called catalysts themselves.',
          solution: [
            'Sort the cast first: iron runs the reaction; K₂O and Al₂O₃ stand behind it.',
            'Now, iron. Finely divided means thousands of exposed, hungry atoms, so thousands of active sites — the four-act play has room to run everywhere at once.',
            'Now, the helpers. K₂O and Al₂O₃ are PROMOTERS: they make the iron\u2019s sites more effective at adsorbing, weakening and releasing, without running any part of the play themselves.',
            'So, why not call them catalysts? The reaction happens ON iron\u2019s sites — N₂ lands there, loosens there, becomes NH₃ there. The helpers never host a single act; they only sharpen the host.',
            'Hence, finely divided Fe is the catalyst of the Haber process, and K₂O + Al₂O₃ are its promoters — the boost squad behind the star, never the star.',
          ],
          answer: 'finely divided Fe is the catalyst; K₂O and Al₂O₃ are promoters — they boost the sites but never host the play themselves' },
      ] },
      { level: 'L4', questions: [
        { q: 'Three gas bottles stand beside a platinum-based converter: hydrogen, carbon monoxide and nitrogen. One of them can quietly shut the platinum down even in tiny amounts. Pick the poison, explain what it does to the active sites, and say why the other two bottles are harmless.',
          solution: [
            'Scan the bottles for the one that wants the sites forever, not for one pass.',
            'Now, hydrogen and nitrogen. They adsorb, take part in a pass, and desorb — guests who check in and check out. At worst they crowd the surface for a moment.',
            'Now, carbon monoxide. CO grips Pt and Pd sites with a hold that does not let go: the sites stay occupied, reactants cannot land, and the desk is closed no matter how many guests wait in the lobby.',
            'So, the verdict: CO is the poison. It is not eaten and not carried away — it simply sits, and because every site it takes is gone for good, even a tiny amount can wall off a huge share of the surface.',
            'Hence, the poison is carbon monoxide — permanent occupation of active sites on Pt/Pd — while hydrogen and nitrogen are only ever visitors.',
          ],
          answer: 'carbon monoxide — it occupies Pt/Pd active sites permanently, so real reactants can never check in again' },
        { q: 'Match each industrial equation to its catalyst and to the act that surface does best: (a) N₂ + 3H₂ ⇌ 2NH₃, (b) 2SO₂ + O₂ → 2SO₃, (c) 4NH₃ + 5O₂ → 4NO + 6H₂O. Then name the process each pair belongs to.',
          solution: [
            'Set out the trio\u2019s cast: finely divided Fe, V₂O₅ and Pt — one catalyst per process, no sharing.',
            'Now, (a). Ammonia from N₂ and H₂ is the HABER process, on finely divided iron with K₂O + Al₂O₃ as promoters. The surface\u2019s hardest act is loosening the N≡N triple bond.',
            'Now, (b). SO₂ to SO₃ is the CONTACT process on V₂O₅. The surface\u2019s signature act is lending oxygen: loosening O₂ and handing oxygen to SO₂.',
            'Now, (c). NH₃ to NO is the OSTWALD process on Pt. The surface\u2019s signature act is the mirror of iron\u2019s: loosening N–H bonds as NO forms.',
            'So, the map closes: Fe–Haber–NH₃, V₂O₅–Contact–SO₃, Pt–Ostwald–NO. Three lattices, three jobs, one play.',
            'Hence, (a) finely divided Fe promoted by K₂O + Al₂O₃, (b) V₂O₅, (c) Pt — the Haber, Contact and Ostwald processes in that order.',
          ],
          answer: '(a) Haber on finely divided Fe with K₂O + Al₂O₃ promoters, (b) Contact on V₂O₅, (c) Ostwald on Pt' },
        { q: 'Living cells run thousands of reactions at the temperature of a warm bath — no furnace, no high pressure. Explain why enzymes make that possible: name the lock-and-key picture, connect the enzyme\u2019s pocket to the four-act play, and point out the one promise enzymes share with every catalyst in this lesson.',
          solution: [
            'Start home-first. A key opens one door and no other. An enzyme is the door; its substrate is the key.',
            'Now, name the parts. An enzyme is a protein catalyst in living things. The reactant, called the substrate, must fit the enzyme\u2019s active site the way a key fits its one lock — the lock-and-key model.',
            'Now, connect the acts. The substrate adsorbs into the pocket — act one. The enzyme\u2019s grip strains the substrate\u2019s bonds — act two. The activated complex forms inside the pocket — act three. The product desorbs and the pocket stands empty — act four, sites freed.',
            'So, the pocket is a surface in miniature: hungry, fiercely specific, and reusable. Its specificity is why thousands of enzymes can share one cell, each waiting for its own key.',
            'Hence, enzymes make bath-warm chemistry possible because their pockets weaken bonds far more cleverly than any furnace — and, like every catalyst here, they emerge unchanged, ready to run again.',
          ],
          answer: 'enzymes are nature\u2019s surfaces: the substrate\u2019s key fits the active-site lock, the four acts run inside the pocket, and the enzyme emerges unchanged, ready to repeat' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check Yourself', items: [
      { q: 'In the adsorption theory\u2019s four-act play, what does the catalyst\u2019s lattice actually do for the reactants?',
        options: [
          'it adsorbs them on active sites and weakens their old bonds, so the activated complex forms on a lower hill',
          'it supplies the energy the reactants are missing, like a battery feeding the surface',
          'it changes the reaction\u2019s products, making entirely new substances that would not form otherwise',
          'it raises the energy hill so that only the rarest molecules react, which saves reactants',
          'it dissolves the reactants into its own lattice, where they react without any bonds weakening',
        ],
        answer: 0,
        explain: 'Option A is the pinned play: adsorb, weaken the bonds, form the complex, desorb — the lattice\u2019s grip pays the hill down. Option B invents an energy supply; the catalyst offers sites, not watts — reactants still climb, just from a lower start. Option C confuses rate with destination: a catalyst never invents new products, it only helps the reaction arrive faster. Option D is backwards — the lattice LOWERS the effective hill instead of raising it to ration reactants. Option E breaks act 2 entirely: dissolution is not catalysis, and the play needs bonds weakened on the surface, not swallowed.' },
      { q: 'The Haber process — N₂ + 3H₂ ⇌ 2NH₃ — runs on which catalyst-and-helper pair?',
        options: [
          'platinum gauze, promoted by a whisper of carbon monoxide',
          'V₂O₅, promoted by K₂O and Al₂O₃',
          'finely divided copper, with steam as the promoter',
          'finely divided iron, with carbon monoxide keeping the sites busy',
          'finely divided iron, with K₂O + Al₂O₃ as promoters',
        ],
        answer: 4,
        explain: 'Option E is the pinned census: finely divided Fe runs the four acts on the N≡N bond, and K₂O + Al₂O₃ are its promoters. Option A doubles the error — Pt belongs to the Ostwald process, and CO is a poison, not a promoter. Option B grafts the Contact catalyst onto Haber\u2019s equation; V₂O₅ lends oxygen, it cannot loosen N≡N. Option C invents both a catalyst and a promoter the register never lists. Option D gets the iron right but hands the sites to a poison — CO occupying sites forever is the recipe for a stalled plant, not a promoted one.' },
      { q: 'Why is carbon monoxide called a catalytic poison rather than just another reactant?',
        options: [
          'because CO reacts so fast that it uses up all the reactants before the intended reaction can start',
          'because CO occupies the active sites of Pt/Pd permanently, so real reactants can never reach them again',
          'because CO melts the catalyst surface at reaction temperature and ruins its shape',
          'because CO cools the surface down until the reaction cannot run at all',
          'because CO dissolves the catalyst into the gas stream, carrying it away atom by atom',
        ],
        answer: 1,
        explain: 'Option B is the pinned mechanism: CO grips Pt/Pd sites and does not let go — occupied forever, the desk is closed. Option A mistakes speed for harm; a poison works by staying, not by racing. Option C invents melting — nothing in this register melts anything. Option D confuses blocking with chilling; the sites stay warm, they are simply full. Option E invents dissolution — the catalyst is not carried away at all; it is walled in by guests who never check out.' },
      { q: 'Which pairing of process and catalyst is exactly right?',
        options: [
          'Ostwald process — V₂O₅ turning SO₂ into SO₃',
          'Contact process — finely divided Fe making ammonia',
          'Contact process — V₂O₅ turning SO₂ into SO₃',
          'Haber process — Pt gauze turning NH₃ into NO',
          'Ostwald process — Fe turning N₂ and H₂ into NH₃',
        ],
        answer: 2,
        explain: 'Option C is the pinned map: the Contact process runs 2SO₂ + O₂ → 2SO₃ on V₂O₅, the oxygen lender. Option A hangs the wrong reaction on the right catalyst — V₂O₅ is Contact, not Ostwald. Option B swaps the Contact equation onto Haber\u2019s iron; iron loosens N≡N, it does not hand oxygen to SO₂. Option D stuffs Ostwald\u2019s reaction and catalyst under Haber\u2019s name. Option E gives Haber\u2019s catalyst to Ostwald\u2019s reaction — Fe builds NH₃, Pt strips it back to NO.' },
      { q: 'Which sentence states the catalyst\u2019s three promises exactly?',
        options: [
          'unchanged in mass and composition after the reaction, effective in small amounts, and specific to a given reaction',
          'consumed slowly over time, needed in large amounts, and able to catalyse any reaction you point it at',
          'changed into a new substance by the reaction, then regenerated by burning the product off',
          'able to shift the equilibrium position so that more product exists at equilibrium',
          'required in a one-to-one mass ratio with the reactants, and a permanent ingredient of the product',
        ],
        answer: 0,
        explain: 'Option A is the pinned trio: unchanged in mass and composition, works in small amounts, and is specific to its reaction. Option B promises the opposite of every clause — nothing is consumed, tiny amounts suffice, and specificity forbids one-catalyst-fits-all. Option C invents a burning regeneration no register quotes; the catalyst regenerates itself by act four. Option D is the classic trap: a catalyst speeds arrival at equilibrium but never shifts the equilibrium position or the yield it sets. Option E turns the helper into an ingredient — the catalyst is not part of the product and never weighs against it one-to-one.' },
    ] },
  ],
}

export const lessonFphys910: Lesson = {
  id: 'pchem-maxwell-speeds',
  number: '9.10',
  title: 'Maxwell\u2019s Distribution of Speeds',
  concepts: [
    'the Maxwell\u2013Boltzmann distribution: a gas\u2019s speed census — how the count of molecules spreads across speeds',
    'the bell shape: rises from zero, peaks at the most probable speed, and grows a long high-speed tail',
    'the three marks u\u2098\u209a : u\u2090\u1d65 : u\u1d63\u2098\u209b = 1 : 1.128 : 1.224 — rms leads, average follows, peak trails',
    'area under the bell = 1: the census is conserved — heating redistributes molecules, never loses them',
    'higher temperature: peak slides right, the bell broadens and flattens; heavier molecules: bell lower-left',
    'the tail\u2019s door: evaporation\u2019s escapers, reaction rates and diffusion all lean on the few fastest',
    'history: Maxwell derived the speed census in 1860; Boltzmann framed the energy law beneath it',
  ],
  objectives: [
    'Sketch the Maxwell\u2013Boltzmann bell from memory and label its rise from zero, its peak, its long tail and its conserved unit area.',
    'Place the three marks — most probable, average and rms speed — in the fixed order 1 : 1.128 : 1.224 and explain why each sits where it does.',
    'Predict how the bell moves and reshapes when the kelvin temperature rises (peak right, broader, flatter, area 1) or the molecules are made heavier (lower-left).',
    'Use the tail to explain evaporation\u2019s escapers, the steep climb of reaction rates past the chemistry door, and diffusion.',
    'Tell the story of Maxwell\u2019s 1860 derivation and Boltzmann\u2019s energy law, and connect the bell to the speed formulas of lesson 9.4.',
  ],
  prerequisites: ['pchem-kinetic-molecular-speeds'],
  sources: ['ncert-class-11-states-of-matter', 'openstax-chemistry-2e', 'libretexts-vdw-a8'],
  blocks: [
    { kind: 'para', text: 'Picture sports day at your school. The whistle blows for the hundred-metre race. Twelve runners sprint down their lanes. Do they cross the line together? Never. One runner flies ahead. A few trail behind, laughing. The rest crowd the middle seconds. Now look at the finish-time list on the notice board. It is not one time. It is a spread. A gas is a sports day with more runners than you could ever count. Every molecule of it runs, collides, turns and runs again, billions of times a second. And every gas keeps a list of speeds — never one speed, always a spread. This lesson is about that list. Chemists call it the Maxwell\u2013Boltzmann distribution — the gas\u2019s speed census. The name is long. The idea is just the finish-time board. Your speeds lesson (9.4) handed you three famous speeds for a gas. Here you meet the whole crowd those three numbers summarise. You will see why the census draws a bell, why the bell keeps its area, and how heat and mass move it. You will meet the tail — the few fast runners — and learn why evaporation, reaction rates and diffusion all lean on them. The photograph below shows a human crowd spilling across a plaza. Some people dawdle. Most stroll at mid-pace. A few hurry far ahead. Read that crowd as your first bell.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-9-10-crowd.webp', alt: 'a wide plaza crowded with people moving at many different paces, a few standing nearly still at the edges, a dense crowd strolling through the middle, and a few fast walkers streaming far ahead — a human picture of a speed distribution', caption: 'the crowd is the bell — a few slow, a crowded middle, a few fast, and every person counted once' },
    { kind: 'para', text: 'Here is the road ahead. First, the bell idea: how a gas\u2019s speed census takes shape and why it looks like a hill. Second, the three marks: most probable, average and rms speed, seated on one curve in a fixed order. Third, the conserved area: why the space under the bell equals one whole census, no matter what. Fourth, heat: how warming slides the peak right and flattens the hill. Fifth, mass: how heavier molecules pull the bell lower-left. Sixth, the tail\u2019s door: evaporation, reaction rates and diffusion, all run by the few fastest. Seventh, the history: Maxwell\u2019s brilliant 1860 guess made rigorous, and Boltzmann\u2019s energy law beneath it. After the tour you will find the formal definitions boxed, a shelf of terms, a temperature census table and four pictures that pin the story. Then come worked exercises and a final quiz. Keep the sports-day board in your head the whole way. Every section pays it back.' },
    { kind: 'heading', text: 'The Bell of Speeds' },
    { kind: 'para', text: 'Start with a sealed jar of plain air on your desk. Inside it, molecules swarm. They collide about a billion times per second, each collision swapping speeds around like cards in a shuffle. One instant a molecule races; the next it strolls. Watch any single molecule and you see pure chaos. But step back and count, and something calm appears. At every instant, the share of molecules moving at each speed settles into the same steady pattern. The individual runners change places constantly. The pattern itself does not budge. That steady pattern is the star of this lesson. Chemists call it a DISTRIBUTION — the word for how a count spreads itself across a set of values. The gas distributes its molecules over speeds. Your census board lists how many molecules sit near each speed.' },
    { kind: 'para', text: 'Now draw the census. Put speed along the bottom axis. Put the count of molecules up the side. Near speed zero the census reads zero — no molecule stands perfectly still, because a molecule at rest would be a sitting target for the very next nudge. Rising from that zero, the count climbs steeply. It climbs to a rounded summit, then slides down a long, gentle slope toward high speeds. The slope runs out flat, hugging the axis, but it never quite touches zero — some molecule, somewhere, is always extremely fast. The curve you have just pictured is the DISTRIBUTION CURVE. It looks like a bell, so everyone simply calls it the BELL. Remember its three regions: a steep left wall, a rounded peak, a long right slope. Almost every question in this lesson is a question about one of those three regions.' },
    { kind: 'para', text: 'Why a bell, and not some other shape? Think about the shuffle. Each collision deals out speed the way cards deal out hands. Most deals land middling — a middling hand is easy to get, because many combinations make one. Extreme deals are rare — an all-aces hand needs a freak alignment, and so does a speed near zero or a speed far above the crowd. So the middle of the census crowds full, and both extremes thin out. The summit of the bell sits on the MOST PROBABLE SPEED — the speed owned by the largest share of molecules at that instant. Chemists give it the symbol $u_{\\text{mp}}$, said out loud as u-m-p. Under the peak, more molecules live than under any other slice of the same width. That single sentence is the anchor for everything that follows.' },
    { kind: 'heading', text: 'Three Marks on One Bell' },
    { kind: 'para', text: 'One number cannot carry a whole spread, so chemists mark three speeds on the same bell. Mark one: the most probable speed, $u_{\\text{mp}}$ — the peak itself, the speed under the summit. Mark two: the AVERAGE SPEED, $u_{\\text{av}}$ — add up every molecule\u2019s speed and divide by the count; the plain everyday mean. Mark three: the ROOT-MEAN-SQUARE SPEED, $u_{\\text{rms}}$ — square every speed first, average those squares, then take the square root at the end. Root-mean-square sounds fearsome, but your speeds lesson already put it to work: $u_{\\text{rms}} = \\sqrt{3RT/M}$, with $u_{\\text{av}} = \\sqrt{8RT/(\\pi M)}$ and $u_{\\text{mp}} = \\sqrt{2RT/M}$ beside it. Three formulas, three marks — and each mark lands on a different spot of the same bell.' },
    { kind: 'para', text: 'Where does each mark land? The three formulas fix a ratio that never changes as long as the gas is ideal: $u_{\\text{mp}} : u_{\\text{av}} : u_{\\text{rms}} = 1 : 1.128 : 1.224$. Read it slowly. The most probable speed is the shortest of the three. The average speed runs about thirteen per cent further out. The rms speed runs about twenty-two per cent further out, and it is always the longest. So on the graph the marks march outward in a fixed order: peak first, average next, rms last. Chemists compress that order into one line — rms > av > mp — and examiners quote it constantly. Why does the rms lead? Squaring before averaging gives the fast runners extra weight, because a big number squared swells much more than a small one. The tail\u2019s few sprinters tug the rms mark furthest right.' },
    { kind: 'para', text: 'Notice how close the three marks really sit: within twenty-two per cent of one another, all on the bell\u2019s right shoulder. On a drawing they bunch together — which is exactly why the anatomy figure in the gallery below zooms in and pins all three with dashed lines. Do not let the bunching fool you into thinking the marks are interchangeable. Each answers a different question. The peak answers: which speed is most common? The average answers: how far does a molecule travel in a given time, on mean? The rms answers: how much kinetic energy does the gas carry, on mean — because energy grows with the square of speed, the rms is the speed tied to temperature itself. Three marks, three questions, one bell. Keep the trio straight and half of this lesson is already yours.' },
    { kind: 'heading', text: 'The Conserved Area' },
    { kind: 'para', text: 'Now ask the question the picture begs: what does the space under the curve mean? Slice the bell into thin vertical strips. Each strip spans a narrow band of speeds. The strip\u2019s area counts the molecules whose speeds fall in that band. Wide strip, wide band. Tall strip, many molecules. So area is not decoration — area is census. Every molecule contributes to exactly one strip. Add up all the strips and you have counted every molecule in the gas. Chemists normalise the drawing so that the whole area equals exactly 1. Area 1 means: the whole census, everyone accounted for, nobody missed and nobody counted twice.' },
    { kind: 'para', text: 'That little number — area equals 1 — is a promise with big consequences. Heat the gas, and the bell reshapes: the summit slides right and dips down. Freeze the gas, and the bell huddles left and sharpens. In both cases the area stays exactly 1, because warming and cooling merely shuffle molecules between speeds. They never create molecules out of energy, and they never delete one. The census is CONSERVED — kept whole through every change. Whenever a picture in this lesson seems to have lost height, look for the height\u2019s new address: it will be hiding in extra width.' },
    { kind: 'para', text: 'Here is a homely way to hold the idea. Picture the census as a jug of water. You can pour the water into a tall narrow glass or a wide shallow dish. The shape changes completely. The volume does not. The bell is the same water in different glasses. The strips figure in the gallery below makes it literal: the same bell, cut into strips, re-sorted into three bins — a thin slow band, a crowded middle, a long fast tail. The bins look nothing like the hill. Their total still comes to exactly 1. Say it once more, because exams love it: heating redistributes the census; it never shrinks it.' },
    { kind: 'heading', text: 'Heat Broadens the Bell' },
    { kind: 'para', text: 'Warm the gas and watch the marks. Every speed mark grows with the square root of the kelvin temperature — that is what the three formulas of lesson 9.4 say. Double the kelvin temperature and every mark is multiplied by the square root of 2, which is 1.4142. The peak slides right by that factor. So does the average mark, and so does the rms mark. Nothing about the ratio 1 : 1.128 : 1.224 changes; the whole constellation of marks simply marches right along the speed axis. Hotter means faster, and the bell says so in one picture.' },
    { kind: 'para', text: 'But a picture has two directions, and the second one delivers the surprise. If the peak moves right and the area must stay 1, the summit cannot keep its height. The bell widens, so it must flatten. The hot gas\u2019s bell is a broad, low hill; the cold gas\u2019s bell is a tall, narrow spike. Same census, two glasses — the water poured wider sits lower. The two-temperature mirror in the gallery below draws both bells on one axis so you can see the trade at a glance: the 600 K hill is lower and wider than the 300 K hill, yet both fence off exactly the same area.' },
    { kind: 'para', text: 'The flattening has a flip side worth circling in your notes: heat fattens the tail. As the whole bell spreads right, the share of molecules out on the far slope grows steeply — far faster than the modest creep of the average speed. A hot gas holds many more genuinely fast molecules than a warm one, even though its typical speed has barely moved. That single fact runs half of chemistry: faster evaporation from hot liquids, faster reactions in hot mixtures, faster spreading of hot perfumes through a room. Keep it in your pocket for the tail\u2019s door, two sections from now.' },
    { kind: 'heading', text: 'Mass Shifts the Bell' },
    { kind: 'para', text: 'Hold the temperature fixed and swap the gas for a heavier one. The formulas go to work again: every mark carries the molar mass $M$ under its square root, so heavier means slower. Double the mass and every mark shrinks by the square root of 2 — the heat rule running in reverse. The heavy gas\u2019s bell sits lower-left: lower speeds, further left on the axis. The light gas\u2019s bell sits further right. Nothing about the temperature changed; only the runners\u2019 build did. Heavy runners amble, light runners fly, at one and the same track temperature.' },
    { kind: 'para', text: 'And the peak height answers the mass shift too. The heavy gas packs its whole census into a narrower band of speeds — a narrower glass — so its bell stands taller at the peak. The light gas spreads its census over a wide range — a wider glass — so its peak squats lower. The two-mass mirror in the gallery shows the pair: the heavy bell hugs the left and stands tall; the light bell reaches right and crouches. Both enclose area 1, always. Mass moves the bell sideways and trades height for narrowness, exactly as heat does — but in the opposite direction.' },
    { kind: 'para', text: 'This is why the lightest gases behave so strangely in daily life. Hydrogen and helium molecules are featherweights, so at room temperature their bells sit far to the right of oxygen\u2019s and nitrogen\u2019s — their typical runners are much faster. Fast runners explore. They wander further between collisions, they leak through tiny cracks faster, they escape a planet\u2019s gravity more easily. Earth holds its nitrogen and oxygen comfortably, but it has long since lost most of its primordial hydrogen to space. One bell rule — mass pulls the census lower-left — explains a planet\u2019s lost air, a balloon\u2019s slow deflation, and why a whiff of perfume crosses a room long before its heavier neighbours do.' },
    { kind: 'heading', text: 'The Tail\u2019s Door' },
    { kind: 'para', text: 'Now walk to the bell\u2019s far right edge — the TAIL, the long thin slope of unusually fast molecules. How thin is it? At the scale of three times the most probable speed, the tail\u2019s exponential factor is about e to the minus 4.5, and e to the minus 4.5 is 0.0111 — roughly 1.11 per cent at that scale. Call it one runner in about ninety, out at that mark. Thin, but mighty. Everything dramatic a gas does — the chemistry as well as the physics — is contracted out to that thin crowd. The middle of the bell does the counting. The tail does the doing.' },
    { kind: 'para', text: 'Watch the tail run evaporation first. A molecule leaves a liquid\u2019s surface only if its speed carries enough energy to break the grip of its neighbours — call that grip the door. The vast middle of the census runs at the door and bounces back. Only tail members clear it. Every molecule that escapes a puddle, a wet shirt or a cup of tea came from the tail\u2019s escapers. And each departure steals one of the fastest runners the liquid owns, so the census left behind shifts left and the liquid cools — the everyday miracle of evaporative cooling, from sweating skin to panting dogs, is the tail being picked over.' },
    { kind: 'para', text: 'The same door governs chemistry. Most reactions need a collision energetic enough to cross an energy line — chemists call the line the activation hurdle, and you can picture it as the chemistry door. The molecules able to force that door are tail members, and the tail is steep: a small rise in temperature shifts the whole bell right only a little, yet the share of molecules past the door multiplies many times over. That is why a modest warm-up can make a reaction race. And diffusion — the slow spreading of one gas through another, perfume through still air — rides the speed spread too: the fastest carriers wander furthest and mix the room first. Evaporation, reaction rates, diffusion. One thin tail, three enormous consequences.' },
    { kind: 'heading', text: 'How the Bell Was Found' },
    { kind: 'para', text: 'Close the tour with the people behind the curve. In 1860, James Clerk Maxwell — a Scottish physicist with a taste for seeing mathematics inside everyday chaos — asked a question nobody could yet answer: can you compute the spread of speeds in a gas without tracking a single molecule? He reasoned from chance and collision alone, the way you might reason about dice without rolling them, and out of the argument came the bell. He derived the census shape on paper before any instrument could see it. ELI5: Maxwell found the finish-time board\u2019s shape without ever watching a race. The distribution still carries his name proudly.' },
    { kind: 'para', text: 'One piece was missing, and Ludwig Boltzmann supplied it. Boltzmann showed the deeper law underneath: the share of molecules holding any given energy falls off exponentially — high-energy members are always rare, by a fixed ratio per step of energy. That exponential falloff is the BOLTZMANN ENERGY LAW, and you have already met its signature: the tail factor e to the minus something is Boltzmann\u2019s handwriting. Maxwell built the bell; Boltzmann explained why the right slope must fall the way it falls. Chemistry honours both by naming the whole census the Maxwell\u2013Boltzmann distribution.' },
    { kind: 'para', text: 'Their bell turned out to be one of science\u2019s great quiet workhorses. It sets how fast engines burn fuel, how refrigerators move heat, how medicines spread through tissue, how planets keep or lose their atmospheres. Every one of those is the same three-line story you now own: a conserved census, marks in a fixed ratio, a thin tail holding the door. Two people, one curve, and a century and a half of payoff. Not bad for a question about invisible runners.' },
    { kind: 'heading', text: 'The Formal Definitions' },
    { kind: 'para', text: 'The tour is complete. Now let the formal definitions arrive — the boxed kind your syllabus quotes. Three belong in boxes: the distribution itself, the three characteristic speeds, and the tail that runs the gas\u2019s important business. Each box carries its five-year-old translation right after the formal sentence. Read the formal words first, then the small ones.' },
    { kind: 'callout', tone: 'definition', title: 'Maxwell\u2013Boltzmann distribution of speeds', text: 'The Maxwell\u2013Boltzmann distribution of molecular speeds is the rule that states what fraction of the molecules of a gas possess each speed at a given temperature. Plotted against speed $u$, it gives the distribution curve: zero at $u = 0$, a steep rise to a peak at the most probable speed, and a long high-speed tail that approaches the axis without touching it. The total area under the curve equals 1 — the whole census of molecules, each counted exactly once — so the area between two speeds gives the fraction of molecules whose speeds lie in that interval. In five-year-old words: it is the finish-time board of the gas\u2019s endless sports day. A few runners dawdle, most crowd the middle, a few sprint far ahead — and every runner is listed exactly once.' },
    { kind: 'callout', tone: 'definition', title: 'The three characteristic speeds', text: 'Three speeds summarise the distribution, in a fixed order that never changes for an ideal gas: the most probable speed $u_{\\text{mp}} = \\sqrt{2RT/M}$, at the curve\u2019s peak; the average speed $u_{\\text{av}} = \\sqrt{8RT/(\\pi M)}$, the plain mean of all the speeds; and the root-mean-square speed $u_{\\text{rms}} = \\sqrt{3RT/M}$, built by squaring the speeds, averaging the squares and taking the square root. Their ratio is fixed: $u_{\\text{mp}} : u_{\\text{av}} : u_{\\text{rms}} = 1 : 1.128 : 1.224$ — in words, rms > av > mp. Every mark grows as the square root of the kelvin temperature and shrinks as the square root of the molar mass. In five-year-old words: three ways to summarise the class\u2019s sprint times — the most common time, the ordinary average, and the strict version that gives the fast kids extra credit.' },
    { kind: 'callout', tone: 'definition', title: 'The high-speed tail', text: 'The high-speed tail is the thin right-hand end of the distribution curve — the small fraction of molecules moving far faster than the typical speed. The tail is exponentially scarce: at the scale of three times the most probable speed, its factor is about e to the minus 4.5, roughly 1.11 per cent at that scale. Because only tail members carry the energy to cross high thresholds, the tail supplies the escapers in evaporation, the molecules that clear the activation hurdle in reactions, and the fastest carriers in diffusion. In five-year-old words: the tail is the tiny group of super-fast kids. They are almost never the majority — but they are the only ones strong enough to open the heavy door, so whatever needs the door opened waits for them.' },
    { kind: 'terms', items: [
      { term: 'Maxwell\u2013Boltzmann distribution', def: 'the rule giving the fraction of a gas\u2019s molecules at each speed at a given temperature — the speed census drawn as a bell.' },
      { term: 'distribution', def: 'how a count spreads across values: here, how many molecules move at each speed.' },
      { term: 'distribution curve (the bell)', def: 'the graph of the census: zero at speed zero, a peak at the most probable speed, a long high-speed tail, total area 1.' },
      { term: 'most probable speed, uₘₚ', def: 'the speed under the bell\u2019s peak, owned by the largest share of molecules; $u_{\\text{mp}} = \\sqrt{2RT/M}$.' },
      { term: 'average speed, u\u2090\u1d65', def: 'the plain mean of all molecular speeds; sits just right of the peak — $u_{\\text{av}} = \\sqrt{8RT/(\\pi M)}$.' },
      { term: 'root-mean-square speed, u\u1d63\u2098\u209b', def: 'square, average, then square-root; the energy-bearing speed tied to temperature — $u_{\\text{rms}} = \\sqrt{3RT/M}$; always the rightmost mark.' },
      { term: 'the fixed ratio', def: 'uₘₚ : uₐᵥ : uᵣₘₛ = 1 : 1.128 : 1.224 at every temperature for an ideal gas — peak, then average, then rms.' },
      { term: 'conserved census (area = 1)', def: 'the whole area under the bell equals 1; heating reshapes the bell but never loses or invents a molecule.' },
      { term: 'broadening', def: 'what warming does: the bell widens and flattens while its peak slides right — height traded for width, area kept.' },
      { term: 'mass shift', def: 'what heavier molecules do: every mark shrinks by the √2 rule in reverse, so the bell sits lower-left with a taller peak.' },
      { term: 'high-speed tail', def: 'the thin far-right slope of unusually fast molecules — about 1.11 per cent of the census at the 3 × uₘₚ scale.' },
      { term: 'escapers', def: 'the tail molecules fast enough to break free of a liquid\u2019s surface; evaporation is the tail being picked, and the liquid cools as it loses them.' },
      { term: 'the chemistry door (activation hurdle)', def: 'the energy line a collision must clear for reaction; only tail members force it, which is why small warm-ups speed reactions steeply.' },
      { term: 'diffusion', def: 'the spreading of one gas through another; the speed spread sets the pace, and the fastest carriers lead the mixing.' },
      { term: 'Boltzmann energy law', def: 'the exponential rule beneath the bell: the share of molecules holding high energy falls off by a fixed ratio per energy step.' },
    ] },
    { kind: 'table', caption: 'the temperature census for oxygen: each doubling of the kelvin temperature multiplies every mark by √2 = 1.4142, widening and flattening the bell — values rounded to 0.1 m s⁻¹', head: ['temperature', 'uₘₚ (m s⁻¹)', 'uₐᵥ (m s⁻¹)', 'uᵣₘₛ (m s⁻¹)', 'what the bell does'], rows: [
      ['150 K', '279.2', '315.0', '341.9', 'tall, narrow, hugging the left'],
      ['300 K (room temperature)', '394.8', '445.5', '483.5', 'the reference bell of lesson 9.4'],
      ['600 K', '558.4', '630.0', '683.9', 'peak slid right — lower and wider'],
      ['1200 K', '789.7', '891.0', '967.1', 'broad and flat, spread far right'],
    ] },
    { kind: 'heading', text: 'Four Pictures That Pin the Bell' },
    { kind: 'para', text: 'Words done. Now four pictures, one per big idea, in the order you learned them. Read each caption, then read the drawing, then return to the section that names it. Pictures are not decoration here; they are the census drawn to the scale of understanding.' },
    { kind: 'para', text: 'First, the anatomy. The anatomy figure below draws one bell with its full cast: the steep rise from zero, the peak seated on the most probable speed, the two shoulder marks for average and rms speed, the shaded tail strip, and the legend carrying the ratio 1 : 1.128 : 1.224. Match each dashed mark line to the sentences you read in the three-marks section. When an exam says \u2018mark the three speeds on the curve\u2019, this is the picture to rebuild from memory.' },
    { kind: 'figure', caption: 'the bell\u2019s anatomy: rise from zero, peak at the most probable speed, the average and rms marks on the right shoulder, the long tail, and the fixed ratio 1 : 1.128 : 1.224', svg: fphys9J(680, 420, 'The anatomy of the Maxwell-Boltzmann bell: axes with count of molecules against speed, the curve rising from zero to a peak at the most probable speed, dashed mark lines on the right shoulder for the average and rms speeds, a shaded high-speed tail strip with an arrow label, a legend box giving the three marks in the ratio 1 to 1.128 to 1.224, and a footer saying the area under the whole bell equals one with the marks marching peak, average, rms', [
      t9j(340, 24, 'the bell of speeds — one gas, every speed, counted', 14.5, f9J.ink, 'middle', '700'),
      t9j(340, 44, 'rises from zero, peaks at uₘₚ, long high-speed tail', 11, f9J.skyInk),
      l9j(60, 330, 640, 330, f9J.ink, 2.2),
      l9j(60, 330, 60, 70, f9J.ink, 2.2),
      t9j(66, 84, 'rises from zero —', 10.5, f9J.skyInk, 'start'),
      t9j(66, 102, 'no molecule stands still', 10.5, f9J.skyInk, 'start'),
      bellArea9j(60, 330, 260, 110, 460, 640, f9J.amber, 0.18),
      bell9j(60, 330, 260, 110, 60, 640, f9J.blue, 3),
      a9j(540, 252, 540, 316, f9J.amberInk, 1.6, '4 3'),
      t9j(540, 244, 'the tail — few but fast', 10.5, f9J.amberInk),
      l9j(260, 110, 260, 330, f9J.teal, 1.6, '5 4'),
      l9j(286, 117, 286, 330, f9J.sky, 1.6, '5 4'),
      l9j(305, 130, 305, 330, f9J.orange, 1.6, '5 4'),
      d9j(260, 110, f9J.teal, 4),
      d9j(286, 117, f9J.sky, 4),
      d9j(305, 130, f9J.orange, 4),
      t9j(260, 346, 'uₘₚ', 10.5, f9J.tealInk),
      t9j(636, 346, 'speed u →', 10.5, f9J.ink, 'end'),
      b9j(424, 62, 210, 100, f9J.panel2, f9J.sky, 6),
      t9j(529, 82, 'the three marks', 12, f9J.ink, 'middle', '700'),
      c9j(440, 100, 4, f9J.teal),
      t9j(452, 104, 'uₘₚ · most probable — the peak', 10.5, f9J.ink, 'start'),
      c9j(440, 120, 4, f9J.sky),
      t9j(452, 124, 'uₐᵥ · average — 1.128 × uₘₚ', 10.5, f9J.ink, 'start'),
      c9j(440, 140, 4, f9J.orange),
      t9j(452, 144, 'uᵣₘₛ · rms — 1.224 × uₘₚ', 10.5, f9J.ink, 'start'),
      b9j(40, 368, 600, 44, f9J.panel, f9J.sky, 6),
      t9j(340, 386, 'area under the whole bell = 1 — every molecule counted exactly once', 11, f9J.ink),
      t9j(340, 402, 'the marks march outward in a fixed order: peak, then average, then rms', 10.5, f9J.skyInk),
    ]) },
    { kind: 'para', text: 'Second, the heat mirror. The two-temperature figure below stands the 300 K bell beside the 600 K bell on one shared axis. Follow the dashed ladder: the hot peak has slid right and stepped down, exactly as the conserved-area rule demands. Check the labels — every mark of the hot bell is 1.4142 times its cold counterpart, and the footer says where the lost height went.' },
    { kind: 'figure', caption: 'the two-temperature mirror: the 300 K bell tall and narrow against the 600 K bell lower and broader — same census, same area, marks slid right by the √2 rule', svg: fphys9J(680, 420, 'The two-temperature mirror for one gas: the 300 K bell drawn tall and narrow with its peak mark on the left, the 600 K bell drawn lower and broader with its peak slid right, a dashed ladder from the cold peak down to the hot peak labelled peak falls, below-axis labels for the 300 K and 600 K peaks, a note that both bells enclose the same area of one, and a footer on the same gas and same area with every speed mark growing by the square root of two when the kelvin temperature doubles', [
      t9j(340, 24, 'two temperatures, one census', 14.5, f9J.ink, 'middle', '700'),
      t9j(340, 44, 'heat pushes the peak right and flattens the bell — the area never changes', 11, f9J.skyInk),
      l9j(60, 320, 640, 320, f9J.ink, 2.2),
      l9j(60, 320, 60, 70, f9J.ink, 2.2),
      t9j(68, 64, 'count ↑', 10.5, f9J.ink, 'start'),
      bell9j(60, 320, 230, 120, 60, 640, f9J.blue, 3),
      bell9j(60, 320, 300, 179, 60, 640, f9J.orange, 3),
      t9j(70, 84, '300 K — tall and narrow', 11, f9J.skyInk, 'start'),
      t9j(450, 108, '600 K — lower and broader', 11, f9J.orange, 'start'),
      l9j(230, 120, 230, 320, f9J.blue, 1.6, '5 4'),
      l9j(300, 179, 300, 320, f9J.orange, 1.6, '5 4'),
      d9j(230, 120, f9J.blue, 4),
      d9j(300, 179, f9J.orange, 4),
      l9j(234, 120, 296, 120, f9J.ink, 1.4, '4 3'),
      a9j(300, 124, 300, 170, f9J.ink, 1.6),
      t9j(312, 146, 'peak falls', 10.5, f9J.ink, 'start'),
      t9j(230, 338, '300 K peak', 10.5, f9J.skyInk),
      t9j(300, 338, '600 K peak', 10.5, f9J.orange),
      t9j(636, 338, 'speed u →', 10.5, f9J.ink, 'end'),
      t9j(556, 140, 'both bells enclose', 10.5, f9J.ink),
      t9j(556, 158, 'the same area — 1', 10.5, f9J.ink),
      b9j(40, 366, 600, 42, f9J.panel, f9J.sky, 6),
      t9j(340, 384, 'same gas, same area = 1 — heating only spreads the census over more speeds', 11, f9J.ink),
      t9j(340, 400, 'double the kelvin temperature and every speed mark grows × 1.4142 (√2)', 10.5, f9J.skyInk),
    ]) },
    { kind: 'para', text: 'Third, the strips. The area-strips figure below cuts one bell into ten equal-width strips and then re-sorts them into three bins under the axis: a thin slow band, the crowded middle, and the long fast tail. The bins do not look like the hill at all — and that is the whole lesson of the conserved area. Count the bins and you count the census, exactly 1, no matter how you re-sort it.' },
    { kind: 'figure', caption: 'the conserved area as strips: the bell sliced into equal-width strips and re-sorted into the slow few, the crowded middle and the long fast tail — all bins together equal 1', svg: fphys9J(680, 400, 'The conserved-area strips figure: a bell curve sliced by ten vertical strips of equal width, dashed separator lines cutting it into three labelled regions called the slow few, the crowded middle and the long fast tail, three arrows dropping from the regions to a re-sorted census bar of three matching bins, and a footer stating that all the strips together hold the whole census with area equal to one and nothing lost when heating moves molecules between strips', [
      t9j(340, 24, 'the census, sliced and re-sorted', 14.5, f9J.ink, 'middle', '700'),
      t9j(340, 44, 'same strips, any arrangement — the total never budges from 1', 11, f9J.skyInk),
      strip9j(60, 240, 280, 100, 60, 118, f9J.panel),
      strip9j(60, 240, 280, 100, 118, 176, f9J.ice),
      strip9j(60, 240, 280, 100, 176, 234, f9J.panel),
      strip9j(60, 240, 280, 100, 234, 292, f9J.ice),
      strip9j(60, 240, 280, 100, 292, 350, f9J.panel),
      strip9j(60, 240, 280, 100, 350, 408, f9J.ice),
      strip9j(60, 240, 280, 100, 408, 466, f9J.panel),
      strip9j(60, 240, 280, 100, 466, 524, f9J.ice),
      strip9j(60, 240, 280, 100, 524, 582, f9J.panel),
      strip9j(60, 240, 280, 100, 582, 640, f9J.ice),
      l9j(190, 95, 190, 240, f9J.ink, 1.4, '5 4'),
      l9j(430, 95, 430, 240, f9J.ink, 1.4, '5 4'),
      bell9j(60, 240, 280, 100, 60, 640, f9J.blue, 3),
      t9j(125, 120, 'the slow few', 10.5, f9J.skyInk),
      t9j(310, 84, 'the crowded middle', 10.5, f9J.skyInk),
      t9j(540, 130, 'the long fast tail', 10.5, f9J.amberInk),
      l9j(60, 240, 640, 240, f9J.ink, 2.2),
      t9j(66, 96, 'count of molecules ↑', 10, f9J.ink, 'start'),
      t9j(636, 258, 'speed u →', 10.5, f9J.ink, 'end'),
      a9j(125, 246, 125, 288, f9J.skyInk, 1.6),
      a9j(310, 246, 310, 288, f9J.blue, 1.6),
      a9j(540, 246, 540, 288, f9J.amberInk, 1.6),
      b9j(60, 292, 130, 30, f9J.ice, f9J.sky),
      t9j(125, 311, 'slow few', 10.5, f9J.ink),
      b9j(190, 292, 240, 30, f9J.panel, f9J.blue),
      t9j(310, 311, 'the big middle — most molecules', 10.5, f9J.ink),
      b9j(430, 292, 210, 30, f9J.panel2, f9J.orange),
      t9j(535, 311, 'the fast tail — few but special', 10.5, f9J.ink),
      b9j(40, 336, 600, 48, f9J.panel, f9J.sky, 6),
      t9j(340, 356, 'all the strips together hold the whole census — area = 1, nothing lost', 11, f9J.ink),
      t9j(340, 374, 'heating only moves molecules between strips — the total never changes', 10.5, f9J.skyInk),
    ]) },
    { kind: 'para', text: 'Fourth, the mass mirror. The two-mass figure below sets a heavier gas against a lighter one at the same temperature. The heavy bell hugs the left with a taller peak; the light bell reaches right and crouches lower. Find the two dashed peak marks and read the footer: the √2 rule runs in reverse when mass grows, and both bells still fence off area 1.' },
    { kind: 'figure', caption: 'the two-mass mirror at one temperature: the heavier gas\u2019s bell lower-left with a taller peak, the lighter gas\u2019s bell further right and lower — both enclosing area 1', svg: fphys9J(680, 420, 'The two-mass mirror at the same temperature: the heavier gas bell sitting lower-left on the speed axis with a taller peak and a dashed mark at its peak labelled heavier peak, the lighter gas bell sitting further right with a lower peak and a dashed mark labelled lighter peak, name labels for both gases, a note that both bells enclose the same area of one, and a footer on the same temperature and same area with the square-root-two rule running in reverse for heavier molecules', [
      t9j(340, 24, 'two masses, one temperature', 14.5, f9J.ink, 'middle', '700'),
      t9j(340, 44, 'heavier molecules slow down — their bell hugs the left and stands taller', 11, f9J.skyInk),
      l9j(60, 320, 640, 320, f9J.ink, 2.2),
      l9j(60, 320, 60, 70, f9J.ink, 2.2),
      t9j(68, 64, 'count ↑', 10.5, f9J.ink, 'start'),
      bell9j(60, 320, 244, 115, 60, 640, f9J.amber, 3),
      bell9j(60, 320, 320, 180, 60, 640, f9J.teal, 3),
      t9j(76, 92, 'the heavier gas', 11, f9J.amberInk, 'start', '700'),
      t9j(76, 110, 'slower marks, taller peak', 10.5, f9J.amberInk, 'start'),
      t9j(430, 96, 'the lighter gas', 11, f9J.tealInk, 'start', '700'),
      t9j(430, 114, 'faster marks, lower peak', 10.5, f9J.tealInk, 'start'),
      l9j(244, 115, 244, 320, f9J.amberInk, 1.6, '5 4'),
      l9j(320, 180, 320, 320, f9J.tealInk, 1.6, '5 4'),
      d9j(244, 115, f9J.amberInk, 4),
      d9j(320, 180, f9J.tealInk, 4),
      t9j(244, 340, 'heavier uₘₚ', 10.5, f9J.amberInk),
      t9j(320, 340, 'lighter uₘₚ', 10.5, f9J.tealInk),
      t9j(636, 340, 'speed u →', 10.5, f9J.ink, 'end'),
      t9j(556, 140, 'both bells enclose', 10.5, f9J.ink),
      t9j(556, 158, 'the same area — 1', 10.5, f9J.ink),
      b9j(40, 366, 600, 42, f9J.panel, f9J.sky, 6),
      t9j(340, 384, 'same temperature, same area = 1 — mass moves the bell along the speed axis', 11, f9J.ink),
      t9j(340, 400, 'heavier marks sit at lower speeds — every mark falls by the √2 rule in reverse', 10.5, f9J.skyInk),
    ]) },
    { kind: 'exercises', title: 'Worked Exercises', sets: [
      { level: 'L3', questions: [
        { q: 'You have drawn the bell of a gas at some temperature. Your friend asks where the three famous speeds go: most probable, average, root-mean-square. Place all three marks on the bell, give the fixed ratio that spaces them, and explain why the rms mark always finishes last.',
          solution: [
            'Set out the cast before placing anyone: three marks, one bell, and a ratio the ideal gas never breaks.',
            'Now, place the peak. The most probable speed $u_{\\text{mp}}$ sits exactly under the summit — it is the speed with the biggest share of molecules, and that is what the peak means.',
            'Now, place the average. $u_{\\text{av}}$ lands just right of the peak, at 1.128 times $u_{\\text{mp}}$ — the tail pulls any plain average toward the fast side.',
            'Now, place the rms. $u_{\\text{rms}}$ lands furthest right, at 1.224 times $u_{\\text{mp}}$ — squaring before averaging gives the fast runners extra weight.',
            'So, the spacing is fixed: $u_{\\text{mp}} : u_{\\text{av}} : u_{\\text{rms}} = 1 : 1.128 : 1.224$, in the order peak, then average, then rms — rms > av > mp.',
            'Check the picture against the zoom figure below: the shoulder marks bunch on the real bell, and the magnified box spreads them so the order is visible.',
            'Hence, the marks go peak first, average second, rms third — 1 : 1.128 : 1.224 — and the rms leads because squaring rewards speed.',
          ],
          answer: 'uₘₚ under the peak, uₐᵥ at 1.128 × uₘₚ, uᵣₘₛ at 1.224 × uₘₚ — order 1 : 1.128 : 1.224, rms last because squaring gives fast runners extra weight',
          figures: [{ caption: 'the three marks, zoomed: the bunched shoulder dots on the bell spread wide in the magnified box — peak, average, rms in the fixed ratio 1 : 1.128 : 1.224', svg: fphys9J(640, 300, 'The ordering zoom figure: a small bell curve with three bunched lettered dots A, B and C on its right shoulder and dashed drop lines, a dashed leader from the shoulder to a magnified zoom box where the same three marks spread wide with labels u mp, u av and u rms beneath them, a mapping band assigning A to u mp, B to u av and C to u rms with the ratio 1 to 1.128 to 1.224, and a footer on the fixed order peak then average then rms because squaring gives fast runners extra weight', [
            t9j(320, 24, 'the three marks on one shoulder — zoomed to be seen', 13.5, f9J.ink, 'middle', '700'),
            l9j(40, 200, 340, 200, f9J.ink, 2),
            l9j(40, 200, 40, 60, f9J.ink, 2),
            bell9j(40, 200, 170, 100, 40, 340, f9J.blue, 3),
            l9j(170, 100, 170, 200, f9J.teal, 1.5, '4 3'),
            l9j(187, 103, 187, 200, f9J.sky, 1.5, '4 3'),
            l9j(199, 109, 199, 200, f9J.orange, 1.5, '4 3'),
            d9j(170, 100, f9J.teal, 4),
            d9j(187, 103, f9J.sky, 4),
            d9j(199, 109, f9J.orange, 4),
            t9j(170, 218, 'A', 11, f9J.tealInk, 'middle', '700'),
            t9j(187, 218, 'B', 11, f9J.skyInk, 'middle', '700'),
            t9j(199, 218, 'C', 11, f9J.orange, 'middle', '700'),
            t9j(336, 218, 'speed →', 10.5, f9J.ink, 'end'),
            l9j(205, 96, 368, 104, f9J.ink, 1.3, '5 4'),
            b9j(370, 46, 240, 130, f9J.panel2, f9J.sky, 6),
            l9j(385, 152, 595, 152, f9J.ink, 1.8),
            bell9j(410, 152, 455, 76, 410, 590, f9J.blue, 2.4),
            l9j(455, 76, 455, 152, f9J.teal, 1.4, '4 3'),
            l9j(493, 78, 493, 152, f9J.sky, 1.4, '4 3'),
            l9j(522, 88, 522, 152, f9J.orange, 1.4, '4 3'),
            d9j(455, 76, f9J.teal, 3.5),
            d9j(493, 78, f9J.sky, 3.5),
            d9j(522, 88, f9J.orange, 3.5),
            t9j(455, 170, 'uₘₚ', 10.5, f9J.tealInk),
            t9j(493, 170, 'uₐᵥ', 10.5, f9J.skyInk),
            t9j(522, 170, 'uᵣₘₛ', 10.5, f9J.orange),
            b9j(370, 186, 240, 56, f9J.panel, f9J.sky, 6),
            t9j(490, 206, 'A = uₘₚ · B = uₐᵥ · C = uᵣₘₛ', 11, f9J.ink),
            t9j(490, 228, 'uₘₚ : uₐᵥ : uᵣₘₛ = 1 : 1.128 : 1.224', 10.5, f9J.skyInk),
            b9j(40, 252, 560, 40, f9J.panel, f9J.sky, 6),
            t9j(320, 270, 'the order never changes: peak, average, rms — 1 : 1.128 : 1.224', 11, f9J.ink),
            t9j(320, 286, 'squaring before averaging gives the fast runners extra weight, so uᵣₘₛ leads', 10.5, f9J.skyInk),
          ]) }] },
        { q: 'A puddle on the playground quietly shrinks on a cool, dry day — and the playground air feels cooler where the puddle was. Use the bell and its tail to explain both facts: who is allowed to leave the water, and what their leaving does to the water left behind.',
          solution: [
            'Start at the surface. A water molecule escapes only if its speed carries enough energy to break the grip of the neighbours around it — picture that grip as a door.',
            'Now, consult the census. The bell\u2019s crowded middle runs at the door and bounces back; it does not have the energy to leave.',
            'Now, walk to the tail. The tail is thin — about 1.11 per cent of the census at the 3 × uₘₚ scale — but its members are the only ones past the door. Every escaper is a tail member.',
            'So, follow the leavers. Each departure removes one of the water\u2019s very fastest molecules. The census left behind shifts toward lower speeds — the bell of the remaining water slides left.',
            'Now, read the temperature. Speed marks set the temperature of the water, so a left-shifted bell is cooler water. That is the cool air you felt over the empty puddle.',
            'Hence, evaporation is the tail\u2019s door at work: the rare fast molecules escape, and the water they abandon is left slower — and so cooler — than before.',
          ],
          answer: 'only the rare fast molecules in the high-speed tail clear the escape door; losing its fastest members shifts the remaining census left, so the water left behind cools' },
        { q: 'A bottle of oxygen sits at 300 K, and your speeds lesson pinned its rms speed at 483.5 m s⁻¹. The bottle is warmed to 600 K. Using the doubling rule × √2 = 1.4142, state what happens to every speed mark on the bell, check the rms value, and describe the bell\u2019s new shape.',
          solution: [
            'Quote the rule first: every speed mark grows as the square root of the kelvin temperature, so doubling T multiplies each mark by √2 = 1.4142.',
            'Now, apply it to the marks. Each of $u_{\\text{mp}}$, $u_{\\text{av}}$ and $u_{\\text{rms}}$ at 600 K is exactly 1.4142 times its 300 K value — the ratio 1 : 1.128 : 1.224 is untouched.',
            'Now, check the anchor from your speeds lesson: oxygen\u2019s rms speed at 300 K is 483.5 m s⁻¹, so at 600 K it grows by × 1.4142 to 683.9 m s⁻¹.',
            'So, follow the shape. The marks slid right, the peak slid right with them — and because the area must stay 1, the taller-looking peak must step down: the bell is now lower and broader.',
            'Check the trade in one line: height was spent buying width, and the census — area 1 — came through whole.',
            'Hence, at 600 K every oxygen mark is × 1.4142 of its 300 K value, the rms speed reads 683.9 m s⁻¹, and the bell is wider and flatter with its area still exactly 1.',
          ],
          answer: 'every mark grows × 1.4142; oxygen\u2019s rms speed goes 483.5 → 683.9 m s⁻¹, the peak slides right and the bell broadens and flattens with area still 1',
          figures: [{ caption: 'oxygen\u2019s walk from 300 K to 600 K: both bells on one axis, marks at × 1.4142, the rms speed 483.5 → 683.9 m s⁻¹, the peak lower and the census whole', svg: fphys9J(640, 340, 'The oxygen temperature walk: two Maxwell-Boltzmann bells for oxygen on one speed axis in metres per second, the 300 K bell tall and narrow in blue with a dashed peak mark labelled u mp 394.8 and a labelled rms dot at 483.5, the 600 K bell lower and broader in orange with a dashed peak mark labelled u mp 558.4 and a labelled rms dot at 683.9, temperature swatch labels, and a footer stating that doubling the kelvin temperature multiplies every mark by 1.4142 so 483.5 becomes 683.9 with the bell wider, the peak lower and the area still one', [
            t9j(320, 24, 'oxygen from 300 K to 600 K — the same census, spread wider', 13.5, f9J.ink, 'middle', '700'),
            t9j(320, 44, 'every speed mark × 1.4142; the peak height falls by the same factor', 11, f9J.skyInk),
            l9j(40, 250, 600, 250, f9J.ink, 2.2),
            l9j(40, 250, 40, 66, f9J.ink, 2.2),
            t9j(90, 92, '300 K', 11, f9J.skyInk, 'start', '700'),
            t9j(150, 110, '600 K', 11, f9J.orange, 'start', '700'),
            bell9j(40, 250, 261, 110, 40, 600, f9J.blue, 3),
            bell9j(40, 250, 353, 151, 40, 600, f9J.orange, 3),
            l9j(261, 110, 261, 250, f9J.blue, 1.6, '5 4'),
            l9j(353, 151, 353, 250, f9J.orange, 1.6, '5 4'),
            d9j(261, 110, f9J.blue, 4),
            d9j(353, 151, f9J.orange, 4),
            d9j(311, 123, f9J.blue, 4),
            d9j(423, 160, f9J.orange, 4),
            t9j(311, 102, 'uᵣₘₛ 483.5', 10.5, f9J.skyInk),
            t9j(423, 138, 'uᵣₘₛ 683.9', 10.5, f9J.orange),
            t9j(261, 268, 'uₘₚ 394.8', 10.5, f9J.skyInk),
            t9j(353, 268, 'uₘₚ 558.4', 10.5, f9J.orange),
            t9j(596, 268, 'speed (m s⁻¹) →', 10.5, f9J.ink, 'end'),
            b9j(40, 296, 560, 36, f9J.panel, f9J.sky, 6),
            t9j(320, 312, 'double the kelvin temperature and every mark grows × 1.4142 (√2)', 11, f9J.ink),
            t9j(320, 327, '483.5 m s⁻¹ becomes 683.9 m s⁻¹ — the bell widens, the peak lowers, area stays 1', 10.5, f9J.skyInk),
          ]) }] },
      ] },
      { level: 'L4', questions: [
        { q: 'A chemist warms a reaction mixture by a modest amount — a small rise in kelvin temperature. The average speed of its molecules creeps up only slightly, yet the reaction rate leaps. Explain the leap with the bell: which part of the census runs the chemistry, and why does a small rightward shift change it so steeply?',
          solution: [
            'Frame the door first. A reaction needs a collision energetic enough to cross an energy line — the activation hurdle, the chemistry door.',
            'Now, ask who can force that door. The bell\u2019s crowded middle falls short of the line and bounces. Only the thin high-speed tail stands past it — the tail is the reacting few.',
            'Now, warm the gas gently. Every mark grows as the square root of T, so the whole bell shifts right only a little — the average barely moves.',
            'Now, watch the tail instead. The tail is the bell\u2019s steep exponential edge — its share grows by fixed factors per step, the way e to the minus 4.5 shrinks them at the 3 × uₘₚ scale. A small shift of the whole curve multiplies the tail\u2019s share many times over.',
            'So, the door\u2019s traffic climbs steeply even though the typical speed hardly changed: rate follows the tail, not the average.',
            'Hence, the modest warm-up speeds the reaction steeply because the thin tail past the chemistry door grows steeply — the reacting few multiply while the average creeps.',
          ],
          answer: 'the reacting few are the tail molecules past the activation hurdle; a small rightward shift of the whole bell multiplies that thin tail steeply, so the rate leaps while the average barely moves' },
        { q: 'Two flasks sit side by side in the same room, so both gases share one temperature. Flask one holds a gas whose molecules are twice as heavy as the molecules in flask two. Sketch where each bell peaks, say which peak stands taller, and name the one thing about the two bells that stays exactly equal.',
          solution: [
            'Quote the mass rule: every speed mark carries the molar mass under a square root, so heavier molecules mean smaller marks at the same temperature.',
            'Now, the heavy flask. Twice the mass shrinks every mark by the √2 rule in reverse, so its bell sits lower-left — peak further left, and squeezed into a narrower band of speeds.',
            'Now, the light flask. Its marks run larger, so its bell reaches further right, spread over a wider band of speeds.',
            'So, read the peak heights. A narrower glass holds the same census taller: the heavy gas\u2019s peak stands higher; the light gas\u2019s wider bell crouches lower.',
            'Now, name what never changes. Each flask holds its own full census — the area under each bell is exactly 1, whatever the mass.',
            'Hence, same temperature, two bells: the heavy gas lower-left with a taller peak, the light gas further right with a lower peak — and both areas exactly 1.',
          ],
          answer: 'the heavier gas\u2019s bell sits lower-left (every mark shrunk by the √2 rule in reverse) with a taller, narrower peak; the lighter gas\u2019s bell reaches further right and lower — and both enclose area 1' },
        { q: 'Your friend studies the two-temperature figure and protests: \u201CThe hot gas\u2019s bell is shorter than the cold one — you have lost molecules!\u201D Set the friend right. Say what the area under each bell counts, where the missing height went, and why nothing was created or destroyed by the heating.',
          solution: [
            'Agree with the observation before correcting the reading: yes, the hot bell is shorter at the peak. The friend has read the height and stopped one step early.',
            'Now, define the measurement. The area under a bell counts the whole census — every molecule, once. That area is normalised to exactly 1 for any gas at any temperature.',
            'Now, follow the height. Heating slides every mark right by the √2 factor, so the bell spreads over a wider band of speeds. The height lost at the peak reappears as extra width — the same water poured into a wider glass.',
            'So, measure the hot bell\u2019s whole footprint. Wider at every mark, lower at the summit — and its area still closes at exactly 1, the same as the cold bell\u2019s.',
            'Now, the conservation itself. Warming shuffles energy between molecules; it creates no new ones and deletes none. Redistribution cannot change the total count.',
            'Hence, no molecules are lost: the hot bell\u2019s missing height returns as extra width, and both bells enclose the same area, 1 — the census is conserved.',
          ],
          answer: 'the area under each bell counts the whole census and stays exactly 1; the hot bell\u2019s lost height reappears as extra width, so heating redistributed the molecules and lost none' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check Yourself', items: [
      { q: 'A gas is heated from 300 K to 600 K. What does the Maxwell\u2013Boltzmann bell do?',
        options: [
          'the peak slides right, the bell broadens and flattens, and the area stays exactly 1',
          'the peak slides left and the bell sharpens into a tall spike',
          'the whole bell lifts upward so the enclosed area grows larger than 1',
          'the peak stays exactly where it was while only the tail grows longer',
          'the bell flips over, so most molecules become the slowest ones',
        ],
        answer: 0,
        explain: 'Option A is the pinned picture: every mark grows × 1.4142 when the kelvin temperature doubles, the peak slides right, and the conserved area forces the summit down — broader, flatter, area still 1. Option B describes cooling, not heating: cold bells huddle left and sharpen. Option C breaks conservation — warming redistributes the census and can never enlarge the total area beyond 1. Option D is half-true used wrongly: the tail does fatten, but the peak itself slides right; it cannot hold still. Option E invents a flip — heating shifts all marks right, so the fast share grows; the slow share shrinks instead of dominating.' },
      { q: 'Which line states the fixed spacing of the three characteristic speeds?',
        options: [
          '1 : 1.224 : 1.128, with the rms speed leading from the left',
          '1 : 2 : 3, with the three marks equally spaced along the axis',
          '1.224 : 1.128 : 1, placing the most probable speed furthest right',
          'all three speeds are equal at every temperature for an ideal gas',
          '1 : 1.128 : 1.224, in the order peak, then average, then rms',
        ],
        answer: 4,
        explain: 'Option E is the pinned ratio: uₘₚ : uₐᵥ : uᵣₘₛ = 1 : 1.128 : 1.224, so the order is peak, average, rms — rms > av > mp. Option A swaps the last two ratios and still claims rms leads from the left, which contradicts itself. Option B invents equal spacing the formulas never give. Option C reverses the whole march — the most probable speed is the shortest mark, never the longest. Option D erases the spread the bell exists to describe; the three speeds differ because the tail weighs on the averages differently.' },
      { q: 'The area under the whole Maxwell\u2013Boltzmann bell equals exactly 1. What does that tell you?',
        options: [
          'it counts only the fast molecules that live in the tail',
          'it is the whole census: every molecule counted once, so heating redistributes but never loses',
          'it equals the rms speed of the gas at that temperature',
          'it grows when the gas is heated and shrinks when the gas is cooled',
          'it is a drawing convention with no physical meaning at all',
        ],
        answer: 1,
        explain: 'Option B is the conserved-census law: the enclosed area is normalised to 1 because every molecule contributes to exactly one strip, so heating can only move molecules between speeds. Option A shrinks the census to the tail — the tail is a thin slice of the area, not the whole. Option C confuses an area with a speed; no area can equal a velocity. Option D is the classic trap: heating trades height for width and the area holds at 1 through every temperature. Option D and C both fail the same conservation test, and Option E is simply defeatist — area is the census; it is the most meaningful thing on the page.' },
      { q: 'Why do the rare molecules in the high-speed tail matter so much for evaporation?',
        options: [
          'because the tail molecules are the most numerous ones in the gas',
          'because tail molecules stay behind and warm the remaining liquid',
          'because the tail makes the liquid\u2019s surface tension stronger',
          'because only the rare fast molecules in the tail can break free of the surface — the tail supplies the escapers',
          'because the slowest molecules evaporate first, leaving the fast ones behind',
        ],
        answer: 3,
        explain: 'Option D is the tail\u2019s door: escaping the liquid\u2019s grip needs energy that only the thin fast tail owns, so every escaper is a tail member. Option A is backwards — the tail holds about 1.11 per cent of the census at the 3 × uₘₚ scale; the middle holds the crowd. Option B inverts the cooling: losing the fastest members shifts the remaining census left, so the liquid cools instead of warming. Option C invents a surface-tension boost no census can supply. Option E picks the wrong runners entirely — slow molecules are the first to bounce back from the escape door, never the first through it.' },
      { q: 'Which sentence tells the history of the speed distribution correctly?',
        options: [
          'Maxwell measured oxygen\u2019s rms speed in 1860, and Boltzmann used it to build the first thermometer',
          'Maxwell proved that molecules never collide, and Boltzmann merely named the tail after himself',
          'Boltzmann discovered the bell in 1860, and Maxwell spent forty years trying to deny it',
          'Maxwell derived the speed distribution in 1860, and Boltzmann framed the exponential energy law beneath it',
          'the bell came from telescope surveys of star speeds, not from gases at all',
        ],
        answer: 3,
        explain: 'Option D is the pinned history: Maxwell reasoned from chance and collisions in 1860 and derived the whole distribution on paper; Boltzmann later supplied the exponential energy law that forces the tail\u2019s falloff — hence the joint name. Option A invents a measurement and a thermometer no register records. Option B denies the very collisions the derivation is built on and slanders Boltzmann\u2019s real contribution. Option C swaps the roles and invents a forty-year feud. Option E relocates the bell to astronomy; the distribution belongs to the molecules of a gas, though the mathematics travels widely.' },
    ] },
  ],
}


export const chapter9: Chapter = {
  number: 9,
  slug: 'gaseous-and-surface',
  title: 'The Gaseous and Surface Registers',
  summary:
    'The real-gas story — van der Waals’ corrections with the critical register (the physics shelf’s heat book cross-referenced for the pure side); and surface chemistry — adsorption with the Freundlich-and-Langmuir crafts, colloids classified with the coagulation register, catalysis’s heterogeneous surface told.',
  status: 'complete',
  lessons: [lessonFphys901, lessonFphys902, lessonFphys903, lessonFphys904, lessonFphys905, lessonFphys906, lessonFphys907, lessonFphys908, lessonFphys909, lessonFphys910],
}
