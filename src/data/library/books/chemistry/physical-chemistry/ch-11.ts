import type { Chapter, Lesson } from '../../../types'

/**
 * Physical Chemistry — chapter 11 "Photochemistry and the Photophysical Register"
 * (CLOSED COMPLETE by the CHEMISTRY LANE RUN 30, 2027-01-02 — the 05:35 IST
 * fire, job 594812; five seats banked through the degraded-gateway ladder —
 * wave 1 landed seat 11.2, the sanctioned fast-tier dead-agent retries landed
 * 11.1 and 11.4, and the orchestrator DIRECT-WRITE fallback authored 11.3 and
 * 11.5 after four empty deaths each — assembled byte-pass-through, every
 * helper family disjoint per the chapter contract (Q through U);
 * pin_check_fphys11.py 74/74 green BEFORE any prose existed; quiz keys
 * seated FREE vs the live 1,270-key bank).
 *
 * The five seats: 11.1 'The Two Laws' (the Grotthuss-Draper principle 1817/
 * 1842 and the Stark-Einstein law 1908-1913, the photon price ladder 598 /
 * 478.7 / 399.2 / 265.8 / 170.7 kJ mol⁻¹ at 200/250/300/450/700 nm, the
 * einstein at 300 nm 399.2, the kT coin 2.49 and the 160× sunburn ratio,
 * the absorbed-fraction honesty I_abs = I₀(1 − 10⁻ᴬ)); 11.2 'Quantum Yield'
 * (Φ = molecules reacted ÷ photons absorbed, walk-a 1.0 × 10⁻⁴ ÷ 2.5 ×
 * 10⁻⁵ = 4.0, walk-c 0.012 ÷ 0.030 = 0.4, the H₂ + Cl₂ chain up to 10⁶ HCl
 * per blue quantum, the Beer tie-in A 0.301 → T 0.50 halving 2.0 × 10¹⁶ to
 * 1.0 × 10¹⁶ photons s⁻¹, the fluorescence census 0.13/0.60/0.94/0.95);
 * 11.3 'Jablonski Read' (S₀/S₁/T₁, absorption 10⁻¹⁵ s, vibrational
 * relaxation 10⁻¹⁴–10⁻¹¹ s, fluorescence canon 10⁻⁸ s, ISC 10⁻⁸–10⁻³ s,
 * phosphorescence 10⁻⁴–10⁻¹ s, the triplet's 10⁴× patience, the 10⁷
 * decay-count walk, Kasha's rule, the Na 589 nm → 203 kJ mol⁻¹ anchor);
 * 11.4 'The Atmospheric Preview' (the Chapman cycle 1930 in four steps, the
 * 242 nm O₂ photolysis gate priced 494.4 kJ mol⁻¹ against the ~498 O=O
 * bond, the O₃ band 240-310 nm, the shield 200-310 nm drinking 97-99% of
 * 200-315 nm, UV-C/B/A 100-280/280-315/315-400 nm, the 220 DU hole
 * threshold, the 300-vs-600 nm 2.0× walk — framed as the environmental
 * book's preview); 11.5 'Vision' (rhodopsin λmax 498 nm per Nathans 1990,
 * the 3.99 × 10⁻¹⁹ J = 240.2 kJ mol⁻¹ visual photon, the 11-cis → all-trans
 * snap in ~200 fs per Schoenlein 1991, the 50,000× speed victory over the
 * 10⁻⁸ s fluorescence canon, the Hecht-Schlaer-Pirenne 5-14 rod threshold,
 * the L/M/S cone census 560/530/420 nm).
 *
 * Rasters: 5 AI-generated scenes (instrument (b) of the three-instrument
 * law) under /figures/physical-chemistry/, all through the NO-WATERMARK
 * GATE (z-ai vision strict at native resolution; no text or math inside
 * any raster, labels live in the SVG/HTML/KaTeX beside each image).
 *
 * Laws carried: KaTeX dollar law (all math in $...$, SVG text carries none),
 * the caret law (carets only inside KaTeX spans, Unicode superscripts
 * elsewhere), amendment-16 numbering legibility (labels >= 9.5 units,
 * badges >= 10.5 dark-ink-on-light-disc), no-leak law (the folded pool
 * lines never named), the honesty law (every number pinned or trivially
 * derivable — pin_check_fphys11.py 74/74; quiz keys probed free against
 * the LIVE 1,270-key bank before seating, all banked-disjoint), the
 * born-ELI5 law (amendments 17+18 — every seat authored in the
 * little-reader voice from the first draft, definition callouts carrying
 * their 'In five-year-old words:' glosses, the Cengage staircase kept).
 */


// Seat 11.1 · 'The Two Laws' · helper family Q (f11Q / g11Q / fphys11Q / *11q)
// — names disjoint from every sibling seat's family (11.2 owns f11R…/t11r…,
//   11.3 owns f11S…/t11s…, 11.4 owns f11T…, 11.5 owns f11U…), per the chapter
//   contract in docs/research/fphys-ch11-wip/SPEC_CORE.md.
// Import note: the three-level '../../../src' path is the one every sibling
// part compiles with and resolves to src/data/library/types.
// Every number printed below is pinned in pin_check_fphys11.py (74/74):
// hc = 1.986 × 10⁻²⁵ J m; 200 nm → 9.93 × 10⁻¹⁹ J → 598 kJ mol⁻¹;
// 250 nm → 478.7 kJ mol⁻¹; 300 nm → 399.2 kJ mol⁻¹; 450 nm → 265.8;
// 700 nm → 170.7; kT at 300 K = 2.49 kJ mol⁻¹; the sunburn ratio 160×;
// A = 0.301 → half the beam absorbed.

const f11Q = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g11Q = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

export const fphys11Q = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
export const t11q = (x: number, y: number, s: string, size = 13, color = f11Q.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g11Q}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const t11qp = (x: number, y: number, s: string, size = 13, color = f11Q.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${g11Q}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const l11q = (x1: number, y1: number, x2: number, y2: number, color = f11Q.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
export const b11q = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
export const c11q = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
export const a11q = (x1: number, y1: number, x2: number, y2: number, color = f11Q.ink, w = 1.8, dash = ''): string =>
  l11q(x1, y1, x2, y2, color, w, dash) + c11q(x2, y2, 3.5, color)
export const d11q = (cx: number, cy: number, fill = f11Q.orange, r = 4.5): string => c11q(cx, cy, r, fill)

/* Figure 1 geometry — absorbed versus transmitted as two side-by-side
 * panels: the left panel draws a pale cell that passes a thick exit beam and
 * drinks only two thin sips, the right panel draws a dark cell that drinks
 * three thick gulps and releases only a thin ribbon, and a red verdict
 * strip pins the Grotthuss-Draper gatekeeper rule underneath both. */

/* Figure 2 geometry — the photon price ladder as five horizontal bars on one
 * 0–650 kJ mol⁻¹ scale (598, 478.7, 399.2, 265.8 and 170.7 for 200, 250, 300,
 * 450 and 700 nm), faint grid lines each hundred, a dashed red bond mark at
 * ~400, tick labels below, and a red verdict strip on the see-saw. */

/* Figure 3 geometry — the two-coin panel: a small thermal coin (2.49 kJ
 * mol⁻¹, kT at 300 K) ringed by a crowd of faint dots on the left, one large
 * 300 nm photon coin (399.2 kJ mol⁻¹) on the right, a 160× ratio arrow
 * between them, and an amber verdict strip on shared heat versus exact
 * coins. */

/* Figure 4 geometry — the two law cards: the left card carries the
 * Grotthuss-Draper statement, its 1817/1842 date pill and a three-box flow
 * (light in → absorbed? → change); the right card carries the Stark-Einstein
 * statement, its 1908–1913 date pill and a two-box flow (one photon → one
 * molecule); a red verdict strip reads the pair as gatekeeper plus counter. */

/* Solution figure S1 geometry — the 250 nm einstein walk ledger: four
 * stacked boxes (λ 250 nm measured → E = hc/λ = 7.95 × 10⁻¹⁹ J → one einstein
 * = 478.7 kJ mol⁻¹ → the Stark-Einstein verdict of at most one mole) linked
 * by arrows. */

/* Solution figure S2 geometry — the absorbed-fraction bar pair at A = 0.301:
 * a full-length incident bar above a half-length absorbed bar, a dashed
 * guide dropping from one end to the other, the Beer-Lambert arithmetic box,
 * and the Grotthuss-Draper verdict on which half may act. */



// Seat 11.2 · 'Quantum Yield' · helper family R (f11R / g11R / fphys11R / *11r)
// — names disjoint from every sibling seat's family (11.1 owns f11Q…/t11q…,
//   11.3 owns f11S…/t11s…, 11.4 f11T…, 11.5 f11U…), per the chapter contract
//   in docs/research/fphys-ch11-wip/SPEC_CORE.md.
// Every number printed below is pinned in pin_check_fphys11.py (74/74).

const f11R = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g11R = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

export const fphys11R = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
export const t11r = (x: number, y: number, s: string, size = 13, color = f11R.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g11R}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const t11rp = (x: number, y: number, s: string, size = 13, color = f11R.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${g11R}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const l11r = (x1: number, y1: number, x2: number, y2: number, color = f11R.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
export const b11r = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
export const c11r = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
export const a11r = (x1: number, y1: number, x2: number, y2: number, color = f11R.ink, w = 1.8, dash = ''): string =>
  l11r(x1, y1, x2, y2, color, w, dash) + c11r(x2, y2, 3.5, color)
export const d11r = (cx: number, cy: number, fill = f11R.orange, r = 4.5): string => c11r(cx, cy, r, fill)

/* Figure 1 geometry — the yield ledger as a left-to-right flow: a white panel
 * of orange photon dots (photons absorbed), a middle amber panel holding three
 * choice chips (react / glow / warm, widths computed from their labels), a
 * white panel of green product dots (molecules reacted), then a teal fraction
 * strip naming Φ = molecules reacted ÷ photons absorbed and an amber verdict. */

/* Figure 2 geometry — the three registers as three columns on one log ladder:
 * faint gridlines at 10⁰, 10², 10⁴ and 10⁶ (each rung a hundredfold step), the
 * Φ = 0.4 stub (lossy) barely lifting off the floor, Φ = 1.0 topping out
 * exactly on the 10⁰ line (perfect primary), Φ = 10⁶ reaching the top rung
 * (chain register); white bold value labels ride inside the saturated bars. */

/* Figure 3 geometry — the Beer tie-in as two panels: the left panel's orange
 * beam carries 2.0 × 10¹⁶ photons s⁻¹ incident, the right panel's green beam
 * stops in a small cell that drinks half of it (1.0 × 10¹⁶ photons s⁻¹
 * absorbed at A = 0.301, T = 0.50), with an arithmetic strip and a verdict. */

/* Figure 4 geometry — the fluorescence-yield census as four horizontal bars on
 * a 0 → 1 scale with faint quarter gridlines: tryptophan 0.13 (red), quinine
 * sulfate 0.60 (amber), rhodamine 6G 0.94 (orange), fluorescein 0.95 (green);
 * owner names sit left of the axis, white value labels ride inside the bars. */

/* Solution figure S1 geometry — the walk-a ledger: two count boxes (1.0 × 10⁻⁴
 * mol reacted over 2.5 × 10⁻⁵ mol photons absorbed), a division box landing
 * on 4.0, and a teal verdict seating the score in the chain register. */

/* Solution figure S2 geometry — the H₂/Cl₂ chain fuse cartoon: one blue photon
 * lights one fuse (Cl₂ → 2 Cl·), the chain loop regrows the fuse while it makes
 * HCl, a shelf of HCl product boxes piles up, and a red verdict carries the
 * 10⁶ HCl-per-quantum register. */



// Seat 11.3 · 'Jablonski Read' · helper family S (f11S / g11S / fphys11S / *11s)
// — names disjoint from every sibling seat's family (11.1 owns f11Q…/t11q…,
//   11.2 owns f11R…/t11r…, 11.4 owns f11T…/t11t…, 11.5 owns f11U…/t11u…),
//   per the chapter contract in docs/research/fphys-ch11-wip/SPEC_CORE.md.
// Import note: the three-level '../../../src' path is the one every sibling
// part compiles with and resolves to src/data/library/types.

const f11S = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g11S = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

export const fphys11S = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
export const t11s = (x: number, y: number, s: string, size = 13, color = f11S.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g11S}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const t11sp = (x: number, y: number, s: string, size = 13, color = f11S.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${g11S}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const l11s = (x1: number, y1: number, x2: number, y2: number, color = f11S.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
export const b11s = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
export const c11s = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
export const a11s = (x1: number, y1: number, x2: number, y2: number, color = f11S.ink, w = 1.8, dash = ''): string =>
  l11s(x1, y1, x2, y2, color, w, dash) + c11s(x2, y2, 3.5, color)
export const d11s = (cx: number, cy: number, fill = f11S.orange, r = 4.5): string => c11s(cx, cy, r, fill)

/* Figure 1 geometry — THE JABLONSKI DIAGRAM: an energy axis on the left, the
 * S0 baseline low, the S1 plateau high, the T1 triplet shelf between them, an
 * up arrow for absorption at 10⁻¹⁵ s, a short squiggle for vibrational
 * relaxation, a straight down arrow for fluorescence at the 10⁻⁸ s canon, the
 * ISC door dropping from S1 to T1, and a lazy squiggle from T1 down for
 * phosphorescence — every arrow labelled with its Unicode timescale. */

/* Figure 2 geometry — the timescale log ladder: five process bars on a decade
 * axis running 10⁻¹⁵ s to 10⁰ s (30.7 units per decade from x=140), each bar
 * spanning its pinned range, process names on the left, decade ticks below,
 * and a verdict strip carrying the 10⁷ decay-count ratio. */

/* Figure 3 geometry — the sodium glow walk as a ledger: three stacked boxes
 * (589 nm measured → the photon price 203 kJ mol⁻¹ → the 10⁻⁸ s glow canon)
 * linked by arrows, ending in a teal verdict box. */

/* Figure 4 geometry — the two-register verdict: two side-by-side panels, the
 * left showing a lamp bar and a glow bar of the same length (fluorescence
 * stops with the lamp), the right showing a lamp bar and a long fading tail
 * (phosphorescence outlives the lamp). */

/* Solution figure S1 geometry — the decay-count walk ledger: three boxes
 * (one phosphorescence lifetime 10⁻¹ s, one fluorescent lifetime 10⁻⁸ s, the
 * division 10⁻¹ ÷ 10⁻⁸ = 10⁷) feeding a teal verdict. */

/* Solution figure S2 geometry — the triplet door diagram: the S1 shelf, the
 * ISC arrow dropping to the T1 shelf, the slow squiggle down to S0, with the
 * 10⁻⁸–10⁻³ s door label and the 10⁻⁴–10⁻¹ s glow label. */



// Seat 11.4 · 'The Atmospheric Preview' · helper family T (f11T / g11T / fphys11T / *11t)
// — names disjoint from every sibling seat's family (11.1 owns f11Q…/t11q…,
//   11.2 owns f11R…/t11r…, 11.3 owns f11S…/t11s…, 11.5 owns f11U…/t11u…), per
//   the chapter contract in docs/research/fphys-ch11-wip/SPEC_CORE.md.
// Import note: the three-level '../../../src' path is the one every sibling
// part compiles with and resolves to src/data/library/types.
// Every number printed below is pinned in pin_check_fphys11.py (74/74):
// O₂ photolysis threshold < 242 nm (LibreTexts Chem 315: 'shorter than about
// 240 nm'); the 242 nm photon price 494.4 kJ mol⁻¹; O₃ photolysis band
// 240-310 nm; shield band 200-310 nm, max absorption near 250 nm; 97-99% of
// the Sun's 200-315 nm UV absorbed; UV-C 100-280 / UV-B 280-315 / UV-A
// 315-400 nm; ozone-hole threshold 220 DU (NASA Ozone Watch); the 300 vs
// 600 nm ratio walk 2.0× (399.2 against 199.6 kJ mol⁻¹).

const f11T = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g11T = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

export const fphys11T = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
export const t11t = (x: number, y: number, s: string, size = 13, color = f11T.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g11T}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const t11tp = (x: number, y: number, s: string, size = 13, color = f11T.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${g11T}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const l11t = (x1: number, y1: number, x2: number, y2: number, color = f11T.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
export const b11t = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
export const c11t = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
export const a11t = (x1: number, y1: number, x2: number, y2: number, color = f11T.ink, w = 1.8, dash = ''): string =>
  l11t(x1, y1, x2, y2, color, w, dash) + c11t(x2, y2, 3.5, color)
export const d11t = (cx: number, cy: number, fill = f11T.orange, r = 4.5): string => c11t(cx, cy, r, fill)

/* Figure 1 geometry — the Chapman cycle as a wheel: four labelled station
 * boxes at the compass points (top: O₂ + hν under 242 nm → 2 O·; right:
 * O· + O₂ + A → O₃ + A; bottom: O₃ + hν 240-310 nm → O₂ + O·; left:
 * O₃ + O· → 2 O₂), a faint circle through the middle with four teal arc
 * arrows chasing clockwise, a hub note (made as fast as spent · Chapman
 * 1930), and a verdict strip on the shield being photochemistry. */

/* Figure 2 geometry — the UV band ladder: a 100-400 nm axis at 1.8 px per
 * nm carrying three band segments (UV-C red, UV-B orange, UV-A teal), a
 * shaded shield bar from 200 to 310 nm above them with the '97-99% drunk
 * here' note, a dashed marker at the 250 nm maximum, and an amber verdict
 * strip on what reaches the ground. */

/* Figure 3 geometry — the bond-survival bars: three photon prices on one
 * 0-600 kJ mol⁻¹ scale (494.4 at the 242 nm gate in teal, 399.2 at 300 nm
 * in amber, 199.6 at 600 nm in orange), a dashed red line at the ~498
 * kJ mol⁻¹ O=O bond the gate coin lands level with, and a red verdict strip
 * naming the gate a price gate. */

/* Figure 4 geometry — the ground's UV budget in three lanes: UV-C stopped
 * whole by the ozone wall, UV-B stopped to a thin leak, UV-A arriving whole
 * past a shield that barely touches it, over an amber budget strip. */

/* Solution figure S1 geometry — the sun-shield ratio ledger: three stacked
 * boxes (300 nm → 399.2 kJ mol⁻¹; 600 nm → 199.6; ratio 2.0×) feeding a
 * teal verdict on halving the wavelength. */

/* Solution figure S2 geometry — the shield bar measured: the full 100-400
 * nm UV row split into its three bands, the 200-310 nm shield strip riding
 * above it, ruler ticks below, and a bracket reading the window as 110 nm
 * of the 300 nm row. */



// Seat 11.5 · 'Vision' · helper family U (f11U / g11U / fphys11U / *11u)
// — names disjoint from every sibling seat's family (11.1 owns f11Q…/t11q…,
//   11.2 owns f11R…/t11r…, 11.3 owns f11S…/t11s…, 11.4 owns f11T…/t11t…),
//   per the chapter contract in docs/research/fphys-ch11-wip/SPEC_CORE.md.
// Import note: the three-level '../../../src' path is the one every sibling
// part compiles with and resolves to src/data/library/types.

const f11U = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const g11U = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

export const fphys11U = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
export const t11u = (x: number, y: number, s: string, size = 13, color = f11U.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${g11U}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const t11up = (x: number, y: number, s: string, size = 13, color = f11U.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${g11U}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
export const l11u = (x1: number, y1: number, x2: number, y2: number, color = f11U.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
export const b11u = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
export const c11u = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
export const a11u = (x1: number, y1: number, x2: number, y2: number, color = f11U.ink, w = 1.8, dash = ''): string =>
  l11u(x1, y1, x2, y2, color, w, dash) + c11u(x2, y2, 3.5, color)
export const d11u = (cx: number, cy: number, fill = f11U.orange, r = 4.5): string => c11u(cx, cy, r, fill)

/* Figure 1 geometry — the rhodopsin absorption bump: a smooth curve rising
 * from a flat baseline, peaking exactly over the 498 nm mark on a 400-600 nm
 * axis (2.7 units per nanometre from x=80), a dashed peak marker with a
 * light-disc '498 nm' badge, decade-free tick labels below, and a verdict
 * strip naming the price the peak implies. */

/* Figure 2 geometry — the cis-to-trans two-panel: the left panel draws a
 * bent bead chain with its kink, the right panel a straight bead chain, and
 * an arrow between the panels carries the 200 fs note. */

/* Figure 3 geometry — the speed contrast bars: two horizontal bars on a log
 * axis from 10⁻¹⁵ s to 10⁻⁶ s (53.3 units per decade from x=120), the shape
 * change at 200 fs against the fluorescence canon at 10⁻⁸ s, with the
 * 50,000× ratio labelled between them. */

/* Figure 4 geometry — the cone census: three vertical sticks rising from a
 * 400-600 nm axis at 420, 530 and 560 nm, each labelled with its owner
 * (S-cone, M-cone, L-cone). */

/* Solution figure S1 geometry — the 498 nm price walk ledger: three boxes
 * (498 nm measured → 3.99 × 10⁻¹⁹ J per photon → 240.2 kJ mol⁻¹ per mole)
 * feeding a teal verdict. */

/* Solution figure S2 geometry — the photon-count walk: a row of rod circles
 * each holding one photon dot, a bracket reading 5 to 14 rods, and the
 * 'one thought' verdict bar. */


export const lessonFphys1101: Lesson = {
  id: 'pchem-two-photo-laws',
  number: '11.1',
  title: 'The Two Laws',
  concepts: [
    'the Grotthuss-Draper law: only light absorbed by a system can bring about a photochemical change — Grotthuss 1817, Draper 1842',
    'the Stark-Einstein law: every photon absorbed activates exactly one molecule in the primary act — Stark and Einstein, 1908 to 1913',
    'the einstein: one mole of photons, banking 399.2 kJ mol⁻¹ at 300 nm and 478.7 kJ mol⁻¹ at 250 nm',
    'the photon price ladder E = hc/λ with hc = 1.986 × 10⁻²⁵ J m — 598 kJ mol⁻¹ at 200 nm falling to 170.7 kJ mol⁻¹ at 700 nm',
    'the absorbed fraction I_abs = I₀(1 − 10⁻ᴬ): chapter 10’s Beer-Lambert law deciding which photons may act; A = 0.301 hands half the beam to chemistry',
    'the two coins: the thermal kT = 2.49 kJ mol⁻¹ at 300 K against the 300 nm einstein at 399.2 kJ mol⁻¹ — a 160× gap',
    'the chapter map: 11.2 grades the law’s "at most" as quantum yield, 11.3 times the excited state, 11.4 and 11.5 spend the laws on sky and eye',
  ],
  objectives: [
    'State the Grotthuss-Draper law and apply it: decide which beams may act, and compute the absorbed fraction with I_abs = I₀(1 − 10⁻ᴬ), as A = 0.301 hands half the beam to chemistry.',
    'State the Stark-Einstein law in both forms — one photon activates one molecule, and one einstein activates at most one mole — and run the 250 nm walk to 478.7 kJ mol⁻¹.',
    'Price photons with E = hc/λ using hc = 1.986 × 10⁻²⁵ J m: 9.93 × 10⁻¹⁹ J and 598 kJ mol⁻¹ at 200 nm, falling to 170.7 kJ mol⁻¹ at 700 nm.',
    'Contrast the two coins: the thermal kT = 2.49 kJ mol⁻¹ at 300 K against the 300 nm einstein at 399.2 kJ mol⁻¹, and quote the 160× sunburn ratio.',
    'Read the two laws as one register — gatekeeper, then counter — and place the five ladder photons against the dashed ~400 kJ mol⁻¹ bond mark.',
  ],
  prerequisites: ['pchem-light-waves-color'],
  sources: ['wiki-photoelectrochem-laws', 'wiki-photochemistry', 'openstax-chemistry-2e'],
  blocks: [
    { kind: 'para', text: 'Set a glass flask of pale liquid on a wooden bench, where a narrow shaft of sunlight can find it. Watch the beam for a while. Dust motes drift through the light like slow snow. The liquid glows softly where the beam enters it, and the bench holds a small warm circle where the beam lands. Nothing else seems to happen. Now ask the two questions this lesson exists to answer. First: does the light that passes straight through the flask change anything at all? Second: when light does change something, how much does each single molecule get? The first question has a blunt answer. Only the light the liquid drinks can act. The second question has a beautiful answer. One particle of light wakes one molecule — never more, never less. Two questions, two laws, and both were written down more than a century ago. This lesson reads both laws, prices the coins they count, and shows why they turn photochemistry into a vending machine that gives exact change.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-11-1-flask.webp', alt: 'a glass conical flask of pale liquid standing on a wooden lab bench while a narrow shaft of sunlight passes through it, dust motes drifting in the bright beam', caption: 'a shaft of sunlight crossing a flask of pale liquid — the beam that passes through untouched does nothing; only the light the liquid absorbs can begin a change.' },
    { kind: 'para', text: 'The photograph holds both laws in one frame. The beam enters the flask. Some of it comes out the far side, still bright, still busy — and chemically idle. Some of it never comes out at all. The liquid drinks that part, and only that part can start a reaction. That is the first law, and it sounds almost too simple to be a law. Behind it waits the second question. When the liquid swallows one particle of light, how many molecules can that one particle wake? Exactly one. That is the second law, and its exactness is what makes photochemistry feel like a coin machine while ordinary chemistry feels like a crowded market. Notice the dust motes too. They shine because they scatter light sideways, and scattered light is a third fate — like transmitted light, it never enters the chemistry. This lesson walks both laws, prices the coins they count, and ends with two numbers worth carrying forever: 2.49 and 399.2 kilojoules per mole, the two coins every later seat will spend.' },
    { kind: 'heading', text: 'Law One: Only the Light You Drink Can Act' },
    { kind: 'para', text: 'Start in a parking lot on a sunny afternoon. Two cars sit side by side, one white, one black. Touch both. The black one burns your hand. The white one only warms it. Nothing about the sunlight differs — the very same beam falls on both cars. The difference is what each paint drinks. Black paint swallows nearly every photon that lands on it, and the swallowed light becomes heat. White paint refuses most of the photons and bounces them back toward your eye — which is exactly why you see it as white. Refused light does no work at all. The dark shirt you regret wearing in summer behaves the same way, and so does a pale liquid in a sunbeam. Light that is absorbed can do work. Light that is reflected or transmitted does nothing, however brightly it shines.' },
    { kind: 'para', text: 'Chemistry states the parking-lot lesson as its first law of photochemistry. It is called the GROTTHUSS-DRAPER LAW — the principle of photochemical activation, the rule that decides which light is allowed to act at all. In plain words: only light that a system absorbs can bring about a photochemical change in that system. The law carries two names because two people found it, a generation apart. Theodor Grotthuss set the idea down in 1817. John William Draper gave it its clear statement in 1842. Both were telling chemists the same patient thing. Shine all the light you like on a substance. If the substance will not absorb it, no chemistry will happen — not slowly, not faintly, not at all. The law is a gatekeeper, and the gate has no exceptions.' },
    { kind: 'para', text: 'Now put the law in a beam’s clothing, because a laboratory needs numbers. Shine a lamp through a glass cell of liquid. The beam arrives with a certain strength — call the arriving light I₀, the incident intensity. Two fates await it, and only two. Part of the beam passes through and out the far side; that part is the transmitted light. Part of the beam is drunk by the liquid; that part is the absorbed light, and its strength is written I_abs. The first law says the books must be kept on the drunk part alone. Chapter 10 already handed you the accountant’s tool. The Beer-Lambert law ties the absorbance A to the fraction of the beam that gets through: the transmitted fraction is 10⁻ᴬ. Whatever is not transmitted must have been drunk. So the absorbed fraction is one minus that, and the absorbed intensity reads I_abs = I₀(1 − 10⁻ᴬ). Read that little formula twice. It is the honest ledger of every photochemical experiment you will ever run, and it is the first place examiners look for cheaters.' },
    { kind: 'figure', caption: 'two fates for one beam: a pale solution transmits a thick exit beam and drinks almost nothing, while a dark solution drinks most of the beam and lets only a thin ribbon through — only the drunk part can act.', svg: fphys11Q(680, 410, 'Two panels of light meeting a glass cell: on the left a pale liquid passes a thick transmitted beam and drinks only a little, on the right a dark liquid drinks most of the beam and releases only a thin ribbon, with a verdict strip stating that only absorbed light can act, the Grotthuss-Draper law of 1817 and 1842', [
      t11q(340, 24, 'absorbed or transmitted — only one fate does chemistry', 15, f11Q.ink, 'middle', '700'),
      b11q(40, 46, 295, 262, f11Q.white, f11Q.sep, 8),
      t11q(187, 68, 'panel one — pale solution', 13, f11Q.orange, 'middle', '700'),
      t11q(187, 86, 'most of the beam passes through', 11, f11Q.ink, 'middle'),
      t11q(80, 172, 'light in', 10.5, f11Q.ink, 'middle'),
      a11q(56, 186, 104, 186, f11Q.ink, 2.5),
      b11q(108, 132, 130, 108, f11Q.paper, f11Q.sep, 6),
      t11q(173, 156, 'pale liquid', 11, f11Q.ink, 'middle'),
      a11q(150, 210, 150, 226, f11Q.amber, 2),
      a11q(196, 210, 196, 226, f11Q.amber, 2),
      a11q(242, 186, 312, 186, f11Q.teal, 5),
      t11q(285, 206, 'thick exit beam', 10.5, f11Q.tealInk, 'middle'),
      t11q(173, 258, 'barely drunk', 10.5, f11Q.amber, 'middle'),
      b11q(345, 46, 295, 262, f11Q.white, f11Q.sep, 8),
      t11q(492, 68, 'panel two — dark solution', 13, f11Q.tealInk, 'middle', '700'),
      t11q(492, 86, 'most of the beam is drunk inside', 11, f11Q.ink, 'middle'),
      t11q(385, 172, 'light in', 10.5, f11Q.ink, 'middle'),
      a11q(361, 186, 409, 186, f11Q.ink, 2.5),
      b11q(413, 132, 130, 108, f11Q.ink, f11Q.ink, 6),
      t11qp(478, 156, 'dark liquid', 11, f11Q.white, 'middle'),
      a11q(440, 200, 440, 228, f11Q.amber, 4),
      a11q(478, 200, 478, 228, f11Q.amber, 4),
      a11q(516, 200, 516, 228, f11Q.amber, 4),
      a11q(547, 186, 617, 186, f11Q.teal, 1.5),
      t11q(585, 206, 'thin exit beam', 10.5, f11Q.tealInk, 'middle'),
      t11q(478, 258, 'most coins drunk here', 10.5, f11Q.amber, 'middle'),
      b11q(40, 322, 600, 62, f11Q.panel, f11Q.red, 8),
      t11q(340, 344, 'only the absorbed part can act — Grotthuss 1817, Draper 1842', 12.5, f11Q.ink, 'middle', '700'),
      t11q(340, 366, 'light that passes through untouched is money that never enters the machine', 11, f11Q.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Read the figure as a tale of two cells. The left cell holds a pale liquid. The beam enters, and almost all of it marches out the far side as a thick bright ribbon. The chemistry that cell can do is nearly nothing, because it drank nearly nothing — two thin sips, no more. The right cell holds a dark liquid. The beam enters exactly the same way, but only a thin ribbon escapes. Everything else was absorbed inside, and that absorbed part is the cell’s entire chemical budget for the day. Notice what the figure refuses to draw: any arrow at all from the transmitted beam to a reaction. There is none to draw. The transmitted light may warm the bench, light the room, please your eye. It will never rearrange one molecule of the liquid it passed through, because it never became the liquid’s money.' },
    { kind: 'para', text: 'One honest warning belongs with the gatekeeper. Absorption is not the same thing as dark color to your eye — it only means the molecules take up those particular photons. A crystal may look perfectly clear and still drink ultraviolet thirstily; your eyeballs cannot see the drinking, but the sunburn can feel it. This is why photochemists never trust their eyes about the first law. They measure the absorbance A at the working wavelength on an instrument, then compute the absorbed fraction from the ledger. What looks idle may be busy, and what looks busy may be idle. The instrument, not the eye, keeps the gate.' },
    { kind: 'callout', tone: 'definition', title: 'The Grotthuss-Draper law, defined', text: 'The GROTTHUSS-DRAPER LAW, the principle of photochemical activation, states that only light absorbed by a system can bring about a photochemical change in that system; transmitted, reflected and scattered light are chemically inert, however bright. The absorbed intensity follows from the Beer-Lambert law of chapter 10 as I_abs = I₀(1 − 10⁻ᴬ), where I₀ is the incident intensity and A is the absorbance at the working wavelength. In five-year-old words: the drink is the whole thing. A beam of light is like a glass of juice offered to the liquid. The liquid can only use what it truly swallows. Whatever it refuses pours straight past and does nothing — even if it is the biggest, brightest glass of juice in the world. Want to know how much was swallowed? Ask the little window called absorbance, and the Beer-Lambert trick turns it into a fraction.' },
    { kind: 'heading', text: 'Law Two: One Photon, One Molecule' },
    { kind: 'para', text: 'The first law decides which light may act. The second law decides how much acting each particle of light can do. Find a turnstile at a subway station, or a gumball machine in a shop. Put in one coin. The turnstile spins once. The machine drops one gumball. One coin, one turn, one treat — never two treats for one coin, and never half a treat for half a coin. The machine has no family discounts and no group tickets. Photochemistry keeps exactly this kind of machine at its heart, and the coin is the photon, the smallest packet light delivers. The whole second law is one sentence about that machine: the exchange rate never changes.' },
    { kind: 'para', text: 'The rule has a name: the STARK-EINSTEIN LAW — also called the photochemical equivalence law, the law of one-for-one exchange between light and matter. In plain words: every photon that a system absorbs activates exactly one molecule in the primary act — the very first step of the photochemical change. The law carries two names because Johannes Stark and Albert Einstein stated it between 1908 and 1913, while physics was still quarreling about what photons were. Their claim is blunt. A photon cannot be split between two molecules. A molecule cannot collect a discount by taking half a photon today and the other half tomorrow. The exchange rate is one for one — always, everywhere, at every wavelength the system agrees to absorb.' },
    { kind: 'para', text: 'Why is the rate so rigid? Think about the energy books. A photon arrives carrying one fixed parcel of energy, priced by its wavelength alone. When a molecule absorbs it, that whole parcel lands on one molecule, and only one. There is no mechanism for halving the parcel in mid-air, because the photon is one indivisible coin — chapter 10 taught you that light delivers energy only in whole photons. So the parcel cannot be shared, and a second molecule cannot be paid from the same coin. What happens after the payment is a different story. The woken molecule may react, may glow, may dump the energy as heat, or may pass the excitement to a neighbor. The law is silent about all of that, because the law governs only the door where the coin is paid.' },
    { kind: 'para', text: 'Scaled up to the chemist’s crowd, the law becomes a price list — and it needs one new word. One mole of photons — 6.022 × 10²³ of them, all of one wavelength — is called one EINSTEIN, named in the law’s honor. One einstein is simply the mole of light, the same way one mole of carbon is 6.022 × 10²³ atoms. Now the per-mole restatement reads: one einstein of absorbed light activates at most one mole of molecules in the primary act. Read the phrase "at most" carefully, because that is where the honesty lives. The law promises one activation per photon, never more. It does not promise the activation will become product. A woken molecule may still waste its coin, and seat 11.2 will grade exactly how often that waste happens.' },
    { kind: 'para', text: 'Why "at most" and not "exactly"? Because the primary act is only the first domino. A photon wakes one molecule — that part is fixed and exact, forever. But the woken molecule may then pass its excitement along, and a chain reaction may run far beyond the first push; seat 11.2 will count a famous chain where one photon’s work grows enormous. The law also forbids the opposite cheat. No photon, however rich, can wake two molecules at the primary door. One coin, one turn. The equivalence is exact at the door, whatever happens inside the fairground afterwards. Keep those two halves apart in your head — primary exactness, secondary freedom — and no exam question about this law will ever trip you.' },
    { kind: 'para', text: 'What is one coin worth? Chapter 10 priced photons, and the price tag returns here with new work to do. A photon’s energy is E = hc/λ, where h is the Planck constant, c is the speed of light, and λ is the wavelength. Group the two constants together and you get one fixed number worth memorizing: hc = 1.986 × 10⁻²⁵ J m. Divide it by any wavelength in meters and you hold the price of one coin in joules. Multiply that price by 6.022 × 10²³ and you hold the price of one einstein in joules per mole — the number a chemist actually quotes. The shorter the wavelength, the richer every coin. That single see-saw builds the whole price ladder this lesson now climbs, rung by rung, from harsh ultraviolet down to deep red.' },
    { kind: 'figure', caption: 'the photon price ladder: bars at 200, 250, 300, 450 and 700 nm on one 0 to 650 kJ mol⁻¹ scale — 598, 478.7, 399.2, 265.8 and 170.7 — with the dashed bond mark near 400.', svg: fphys11Q(680, 410, 'The photon price ladder: five horizontal bars on a 0 to 650 kilojoule per mole scale for light at 200, 250, 300, 450 and 700 nanometres, valued at 598, 478.7, 399.2, 265.8 and 170.7 kilojoules per mole, with faint grid lines each hundred, a dashed red bond-breaking mark near 400, and a verdict that shorter wavelength means a richer coin', [
      t11q(340, 24, 'the photon price ladder — five colors, one kJ mol⁻¹ scale', 15, f11Q.ink, 'middle', '700'),
      t11q(451.5, 56, 'dashed mark: ~400 kJ mol⁻¹ — bonds unfasten', 11, f11Q.red, 'middle', '700'),
      l11q(225.4, 64, 225.4, 296, f11Q.faint, 1), l11q(300.8, 64, 300.8, 296, f11Q.faint, 1), l11q(376.2, 64, 376.2, 296, f11Q.faint, 1), l11q(526.9, 64, 526.9, 296, f11Q.faint, 1), l11q(602.3, 64, 602.3, 296, f11Q.faint, 1),
      l11q(451.5, 64, 451.5, 296, f11Q.red, 1.8, '6 4'),
      l11q(150, 64, 150, 296, f11Q.ink, 1.8),
      l11q(150, 296, 640, 296, f11Q.ink, 1.8),
      t11q(142, 86, '200 nm — UV', 11.5, f11Q.ink, 'end', '700'),
      b11q(150, 74, 450.8, 24, f11Q.red, f11Q.red, 4),
      t11qp(590.8, 90, '598 kJ mol⁻¹', 11.5, f11Q.white, 'end', '700'),
      t11q(142, 130, '250 nm — UV', 11.5, f11Q.ink, 'end', '700'),
      b11q(150, 118, 361, 24, f11Q.orange, f11Q.orange, 4),
      t11qp(501, 134, '478.7 kJ mol⁻¹', 11.5, f11Q.white, 'end', '700'),
      t11q(142, 174, '300 nm — UV-B', 11.5, f11Q.ink, 'end', '700'),
      b11q(150, 162, 301, 24, f11Q.amber, f11Q.amber, 4),
      t11qp(441, 178, '399.2 kJ mol⁻¹', 11.5, f11Q.white, 'end', '700'),
      t11q(142, 218, '450 nm — blue', 11.5, f11Q.ink, 'end', '700'),
      b11q(150, 206, 200.4, 24, f11Q.mid, f11Q.mid, 4),
      t11qp(340.4, 222, '265.8 kJ mol⁻¹', 11.5, f11Q.white, 'end', '700'),
      t11q(142, 262, '700 nm — red', 11.5, f11Q.ink, 'end', '700'),
      b11q(150, 250, 128.7, 24, f11Q.teal, f11Q.teal, 4),
      t11qp(268.7, 266, '170.7 kJ mol⁻¹', 11.5, f11Q.white, 'end', '700'),
      t11q(150, 312, '0', 10.5, f11Q.ink, 'middle'), t11q(225.4, 312, '100', 10.5, f11Q.ink, 'middle'), t11q(300.8, 312, '200', 10.5, f11Q.ink, 'middle'), t11q(376.2, 312, '300', 10.5, f11Q.ink, 'middle'), t11q(451.5, 312, '400', 10.5, f11Q.ink, 'middle'), t11q(526.9, 312, '500', 10.5, f11Q.ink, 'middle'), t11q(602.3, 312, '600', 10.5, f11Q.ink, 'middle'),
      b11q(40, 330, 600, 62, f11Q.panel, f11Q.red, 8),
      t11q(340, 352, 'shorter wavelength, richer coin — 598 at 200 nm falls to 170.7 at 700 nm', 12.5, f11Q.ink, 'middle', '700'),
      t11q(340, 374, 'only the 200 and 250 nm coins cross the dashed mark — the 300 nm coin lands a hair short at 399.2', 11, f11Q.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Read the ladder from the top down. A 200 nm photon — harsh ultraviolet, the kind the ozone layer eats first — carries 9.93 × 10⁻¹⁹ J per coin, and a mole of those coins banks 598 kJ mol⁻¹. Move to 250 nm and the coin is still rich: one einstein there is worth 478.7 kJ mol⁻¹, and that number is about to star in the law’s own worked walk. At 300 nm — the sunburn wavelength — one einstein banks 399.2 kJ mol⁻¹, landing a hair short of the dashed mark. Down at 450 nm, in the honest blue, the price falls to 265.8 kJ mol⁻¹. At 700 nm, the deep red edge of sight, it falls to 170.7 kJ mol⁻¹. One law, five prices, one see-saw. Every time the wavelength grows, the coin shrinks, and the shrinking is not gentle — it is an exact inverse, the same E = hc/λ you already own.' },
    { kind: 'para', text: 'The dashed mark on the ladder deserves its own slow look. Near 400 kJ mol⁻¹ sits the rough scale at which typical chemical bonds start to unfasten when a photon pays for the breaking. The 200 nm einstein clears that mark with room to spare, and the 250 nm einstein clears it too. The 300 nm einstein stops at 399.2 — one deep breath short — which is a wonderfully honest thing for a figure to admit. A single 300 nm photon usually cannot snap a typical bond outright; it needs a molecule willing to do something cleverer with the coin, such as jumping an electron and letting the weakened bond follow. The blue and red coins stay far below the mark. They can wake electrons and set molecules humming, but they cannot buy broken bonds. Price the photon and you have already predicted the kind of chemistry it can afford.' },
    { kind: 'callout', tone: 'definition', title: 'The Stark-Einstein law, defined', text: 'The STARK-EINSTEIN LAW, the photochemical equivalence law, states that each photon absorbed by a system activates exactly one molecule in the primary photochemical act — the first step of the chemical change. Restated per mole: one einstein of absorbed light — one mole of photons, 6.022 × 10²³ coins — activates at most one mole of molecules in that primary act. Later secondary steps may multiply the output or squander it, but the primary exchange rate is fixed at one for one. In five-year-old words: the light machine is the fairest machine ever built. One coin buys exactly one ride, and it never gives two rides for one coin. It also never gives half a ride, even to a very small molecule. What you do with your ride — scream, laugh, or fall asleep — is your own business, not the machine’s.' },
    { kind: 'heading', text: 'The Pinned Walk: Pricing One Einstein at 300 nm' },
    { kind: 'para', text: 'Time to run the law’s arithmetic on one real coin, slowly, with every number showing. This walk is the heart of the seat, and every figure in it is pinned on the chapter’s engine. Take the sunburn wavelength, λ = 300 nm. The question has two parts. What does one einstein of this light bank? And what does the second law say that bank may buy? Three steps answer both, and each step uses one tool you already own from today or from chapter 10.' },
    { kind: 'para', text: 'Step one: price one coin. The grouped constant is hc = 1.986 × 10⁻²⁵ J m, and the wavelength is 300 × 10⁻⁹ m. Divide the first by the second: 1.986 × 10⁻²⁵ ÷ 300 × 10⁻⁹ lands near 6.62 × 10⁻¹⁹ J. So one 300 nm photon carries about 6.62 × 10⁻¹⁹ joules — an invisibly small coin, exactly as every single photon is. Keep the honest caveat in view. No balance ever weighed one photon, and no chemistry ever happened to one alone. The single coin matters only because the crowd of coins matters, and the crowd is the chemist’s home ground.' },
    { kind: 'para', text: 'Step two: bank the crowd. One einstein is 6.022 × 10²³ photons, so multiply the single-coin price by the crowd: 6.62 × 10⁻¹⁹ J × 6.022 × 10²³ per mole. The register reads 399.2 kJ mol⁻¹ for one einstein at 300 nm. Pause on the size of that number, because it is the whole point of the lesson. It is bond money. Typical bonds unfasten near the dashed mark of roughly 400 kJ mol⁻¹, and this einstein lands just beneath it. The 250 nm einstein, richer at 478.7 kJ mol⁻¹, crosses the mark outright — which is why deep ultraviolet is the bond-breaking region of the ladder, and why the ozone layer’s habit of drinking that light is a favor to every surface below it.' },
    { kind: 'para', text: 'Step three: read the law’s verdict. One einstein absorbed means, at most, one mole of molecules activated in the primary act — never more, whatever the lamp or the bottle promises. So the 300 nm einstein’s 399.2 kJ mol⁻¹ is the price of waking one mole, and no photon of that color can be talked into waking two. Flip the statement and it becomes a spending rule worth memorizing: in a primary photochemical act, the energy spent per mole reacted equals the einstein price at the absorbing wavelength. Run that rule at 250 nm and it reads 478.7 kJ mol⁻¹ per mole reacted — the law’s minimum price, quoted as a single honest number. The exercises will ask you to run the same walk on your own fingers.' },
    { kind: 'callout', tone: 'definition', title: 'The einstein, defined', text: 'One EINSTEIN of light is one mole of photons — 6.022 × 10²³ particles of light, all of one given wavelength. The energy carried by one einstein is the single-photon price multiplied by Avogadro’s number: at 300 nm one einstein banks 399.2 kJ mol⁻¹, at 250 nm it banks 478.7 kJ mol⁻¹, and at 700 nm it banks 170.7 kJ mol⁻¹. The Stark-Einstein law gives the unit its job: one einstein absorbed activates at most one mole of molecules in the primary act. In five-year-old words: a photon is one tiny coin, far too small to buy anything alone. An einstein is a whole piggy bank of coins — a mole of them, counted the way chemists count everything. And the piggy bank’s worth depends on the color of the coins inside: the blue-violet piggy banks hold a lot more than the red ones.' },
    { kind: 'heading', text: 'The Two Coins: Heat’s Small Change against Light’s Exact Coin' },
    { kind: 'para', text: 'Stand at a bonfire on a cold night. Everyone in the circle gets warm. Nobody in the circle can say which log was theirs, because the fire does not hand each person a private log — it scatters countless tiny heat coins over the whole crowd. Ordinary thermal chemistry works exactly this way. A flask warmed on a heater receives energy shared across all of its molecules at once: a drizzle of small coins, spread over everything, belonging to no one in particular. Now walk back to the gumball machine. One coin, one turn, one treat — addressed, exact, private. Photochemistry spends money the second way, and the contrast between the two ways is the deepest difference between the two chemistries. It also has a number attached, and the number is pinned.' },
    { kind: 'para', text: 'The thermal coin has a name and a value. At temperature T, the typical thermal energy available per molecule is kT, where k is the Boltzmann constant — the gas constant divided by Avogadro’s number, the same constant wearing per-molecule clothes. At the laboratory-friendly temperature of 300 K, this thermal coin reads kT = 2.49 kJ mol⁻¹. Per mole of molecules, that is the loose change the whole crowd shares: small, blurry, and spread over everything. Warm the room and the coin grows. Cool it and the coin shrinks. But at any ordinary temperature it stays tiny next to what a single photon of visible or ultraviolet light can carry — and that smallness is not an accident. It is the reason heat must sneak chemistry through the crowd, while light can hand one molecule a fortune.' },
    { kind: 'para', text: 'Now set the two coins side by side, both quoted at 300 K, both per mole. The thermal coin: 2.49 kJ mol⁻¹, shared by the crowd. The 300 nm photon coin: 399.2 kJ mol⁻¹ per einstein, delivered whole to whichever molecule drinks it. Divide the second by the first and the register pins the ratio: 399.2 ÷ 2.49 is about 160. One ultraviolet photon carries roughly one hundred and sixty times the energy of the thermal coin. That is why a sunburn is not a warming. Heat can only offer every molecule its blurry 2.49 share, and no molecule can collect enough shares to break a bond. The 300 nm photon offers one chosen molecule a 399.2 fortune in a single payment — enough to start unfastening the chemical world, if the molecule agrees to take the coin.' },
    { kind: 'figure', caption: 'the two coins side by side: the thermal crowd coin at 2.49 kJ mol⁻¹ against the 300 nm photon coin at 399.2 kJ mol⁻¹ — a 160× gap, drawn friendly rather than to scale.', svg: fphys11Q(680, 400, 'The two coins compared: a small thermal coin worth 2.49 kilojoules per mole ringed by a crowd of faint dots on the left, one large 300 nanometre photon coin worth 399.2 kilojoules per mole on the right, a red arrow between them labelled 160 times, and an amber verdict strip explaining that heat is many small coins shared by a crowd while light is one exact coin per molecule', [
      t11q(340, 24, 'the two coins — heat’s small change against light’s exact coin', 15, f11Q.ink, 'middle', '700'),
      t11q(190, 106, 'the thermal coin', 13, f11Q.amber, 'middle', '700'),
      t11q(190, 124, 'kT at 300 K', 11, f11Q.tealInk, 'middle'),
      c11q(190, 180, 34, f11Q.panel, f11Q.amber, 2.5),
      t11q(190, 176, '2.49', 13, f11Q.ink, 'middle', '700'),
      t11q(190, 193, 'kJ mol⁻¹', 10.5, f11Q.ink, 'middle'),
      c11q(120, 152, 3, f11Q.faint), c11q(112, 190, 3, f11Q.faint), c11q(124, 228, 3, f11Q.faint), c11q(150, 254, 3, f11Q.faint), c11q(200, 256, 3, f11Q.faint), c11q(238, 238, 3, f11Q.faint), c11q(252, 196, 3, f11Q.faint), c11q(244, 154, 3, f11Q.faint), c11q(96, 168, 3, f11Q.faint),
      t11q(490, 72, 'one 300 nm photon coin', 13, f11Q.orange, 'middle', '700'),
      t11q(490, 90, 'per mole of photons — one einstein', 11, f11Q.tealInk, 'middle'),
      c11q(490, 180, 78, f11Q.panel2, f11Q.orange, 3),
      t11q(490, 176, '399.2', 16, f11Q.ink, 'middle', '700'),
      t11q(490, 197, 'kJ mol⁻¹', 11, f11Q.ink, 'middle'),
      t11q(340, 200, '160×', 20, f11Q.red, 'middle', '700'),
      a11q(238, 214, 394, 214, f11Q.red, 2),
      b11q(40, 296, 600, 62, f11Q.panel, f11Q.amber, 8),
      t11q(340, 318, 'heat is many small coins shared by the whole crowd — light is one exact coin per molecule', 12.5, f11Q.ink, 'middle', '700'),
      t11q(340, 340, '2.49 against 399.2 kJ mol⁻¹ — the honest ratio is 160×, whatever the coin sizes suggest', 11, f11Q.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Read the two-coin panel slowly, because it explains photochemistry’s superpower. The small coin on the left is not a failure. It is the honest size of heat at 300 K, and it is shared by every molecule in the room — that is what makes heat so good at cooking things evenly and so bad at choosing. The big coin on the right is not heat at all. It is one photon’s price, and it belongs to a single molecule: the one that absorbed it. This is why photochemical reactions are selective in a way thermal ones can never be. A green flask sitting in sunlight stays green if its molecules refuse green light — the first law vetoes those photons at the door. Warm the same flask gently and nothing so choosy happens: heat enters every molecule that bumps the walls. Light picks its customers one by one, and the second law makes each purchase exact. Remember the honest caption, though — the coins are drawn friendly, not to scale. The truthful gap between them is the 160× the numbers carry.' },
    { kind: 'heading', text: 'The Two Laws, Carded' },
    { kind: 'para', text: 'Both laws now sit in your hand, and it pays to see them as two cards that work together. The first card is the gatekeeper. It stands at the door of every photochemical experiment and asks one question of each arriving photon: will this system absorb you? If the answer is no, the photon is turned away, however rich it is. If the answer is yes, it steps inside. The second card is the counter. Inside the door, it allows exactly one activation per admitted photon in the primary act — never more, never less. Gatekeeper, then counter. Veto, then exact change. Every photochemical experiment you will ever read about runs these two cards in this exact order, and most mistakes in this subject come from swapping them: counting photons that were never absorbed, or letting one absorbed photon pay for two molecules.' },
    { kind: 'figure', caption: 'the two laws as cards: Grotthuss-Draper from 1817 and 1842 gates which photons may act, and Stark-Einstein from 1908 to 1913 counts one activation per admitted photon.', svg: fphys11Q(680, 430, 'Two law cards side by side: the left card states the Grotthuss-Draper law that only absorbed light acts, with an 1817 and 1842 date pill and a flow of light in, absorbed, change; the right card states the Stark-Einstein law that one photon activates one molecule, with a 1908 to 1913 date pill and a flow of one photon to one molecule; a verdict strip reads the pair as gatekeeper plus counter', [
      t11q(340, 24, 'the two laws, carded — dates, statements, and what each one counts', 15, f11Q.ink, 'middle', '700'),
      b11q(40, 48, 295, 300, f11Q.white, f11Q.amber, 8),
      t11q(187, 76, 'LAW ONE — GROTHUSS-DRAPER', 13.5, f11Q.amber, 'middle', '700'),
      l11q(60, 90, 314, 90, f11Q.sep, 2),
      t11q(187, 116, 'only light ABSORBED by a system', 12.5, f11Q.ink, 'middle', '700'),
      t11q(187, 134, 'can bring about a photochemical change', 12.5, f11Q.ink, 'middle', '700'),
      b11q(97, 150, 180, 24, f11Q.panel2, f11Q.amber, 12),
      t11q(187, 166, 'Grotthuss 1817 · Draper 1842', 10.5, f11Q.ink, 'middle', '700'),
      b11q(58, 206, 76, 40, f11Q.panel, f11Q.sep, 6),
      t11q(96, 230, 'light in', 10.5, f11Q.ink, 'middle', '700'),
      a11q(138, 226, 158, 226, f11Q.ink, 1.8),
      b11q(162, 206, 76, 40, f11Q.panel2, f11Q.amber, 6),
      t11q(200, 230, 'absorbed?', 10.5, f11Q.ink, 'middle', '700'),
      a11q(242, 226, 262, 226, f11Q.ink, 1.8),
      b11q(266, 206, 52, 40, f11Q.panel, f11Q.teal, 6),
      t11q(292, 230, 'change', 10.5, f11Q.ink, 'middle', '700'),
      t11q(187, 276, 'no absorption — nothing happens', 10.5, f11Q.red, 'middle'),
      t11q(187, 300, 'the gatekeeper law — it vetoes photons', 11, f11Q.tealInk, 'middle'),
      b11q(345, 48, 295, 300, f11Q.white, f11Q.teal, 8),
      t11q(492, 76, 'LAW TWO — STARK-EINSTEIN', 13.5, f11Q.tealInk, 'middle', '700'),
      l11q(365, 90, 619, 90, f11Q.sep, 2),
      t11q(492, 116, 'every photon absorbed activates', 12.5, f11Q.ink, 'middle', '700'),
      t11q(492, 134, 'ONE molecule — the primary act', 12.5, f11Q.ink, 'middle', '700'),
      b11q(402, 150, 180, 24, f11Q.panel2, f11Q.teal, 12),
      t11q(492, 166, 'Stark & Einstein 1908–1913', 10.5, f11Q.ink, 'middle', '700'),
      b11q(363, 206, 76, 40, f11Q.panel, f11Q.sep, 6),
      t11q(401, 230, 'one photon', 10.5, f11Q.ink, 'middle', '700'),
      a11q(443, 226, 463, 226, f11Q.ink, 1.8),
      b11q(467, 206, 86, 40, f11Q.panel2, f11Q.teal, 6),
      t11q(510, 230, 'one molecule', 10.5, f11Q.ink, 'middle', '700'),
      t11q(492, 276, 'one einstein — at most one mole', 11, f11Q.tealInk, 'middle'),
      t11q(492, 300, 'the counter law — it counts one for one', 11, f11Q.tealInk, 'middle'),
      b11q(40, 366, 600, 56, f11Q.panel, f11Q.red, 8),
      t11q(340, 388, 'law one gates the light; law two counts it — together they price every photochemical act', 12.5, f11Q.ink, 'middle', '700'),
      t11q(340, 408, 'absorb first, then count one activation per photon — the register every later seat keeps', 11, f11Q.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Watch the cards at work on a real bench. A chemist fills a cell with a pale yellow solution and shines 450 nm blue light through it. The solution plainly loves blue — its yellow color proves it, because yellow is the light it refuses, and refusing is the color of what remains. The first card admits the blue photons; most are drunk, and only the drunk ones may act. The second card counts: each drunk photon wakes one molecule, so a whole einstein of drunk 450 nm light — banking 265.8 kJ mol⁻¹ — wakes at most one mole of molecules. Now swap the lamp for a red one at 700 nm. The yellow solution shrugs it off; nearly every photon passes through untouched. The first card vetoes the entire beam, and no reaction begins, though the lamp shines all day and the cell glows like a lantern. Two lamps, two verdicts, one pair of laws.' },
    { kind: 'para', text: 'One more scene, and the cards click for good. The same chemist leaves the pale cell in sunlight and returns an hour later to find the solution unchanged, even though sunlight contains plenty of 450 nm light. Why did nothing happen? The first card does not explain it — the blue was absorbed, after all. The answer lives in the second card’s quiet phrase "in the primary act." The absorbed photons woke their one molecule each, exactly as promised; the woken molecules simply chose to spill the coin as heat instead of reacting. The laws were never broken. The gatekeeper admitted the light, the counter paid one-for-one, and the molecules wasted their rides. Seat 11.2 exists to grade exactly that waste, and it will call the grade the quantum yield.' },
    { kind: 'terms', items: [
      { term: 'Grotthuss-Draper law', def: 'the first law of photochemistry — only light absorbed by a system can bring about a photochemical change; stated by Grotthuss in 1817 and Draper in 1842. Transmitted, reflected and scattered light are chemically idle.' },
      { term: 'Stark-Einstein law', def: 'the photochemical equivalence law — every photon absorbed activates exactly one molecule in the primary act, and one einstein activates at most one mole; stated by Stark and Einstein between 1908 and 1913.' },
      { term: 'einstein', def: 'one mole of photons of one wavelength — 6.022 × 10²³ coins of light; banks 399.2 kJ mol⁻¹ at 300 nm, 478.7 kJ mol⁻¹ at 250 nm and 170.7 kJ mol⁻¹ at 700 nm.' },
      { term: 'absorbed intensity (I_abs)', def: 'the part of the incident beam a sample drinks, I_abs = I₀(1 − 10⁻ᴬ) by the Beer-Lambert law; at A = 0.301 exactly half the beam is absorbed — and only that half may act.' },
      { term: 'absorbance (A)', def: 'the logarithmic scale of chapter 10’s Beer-Lambert law; the transmitted fraction is 10⁻ᴬ, so the absorbed fraction is 1 − 10⁻ᴬ — at A = 0.301 the two fractions are equal at 0.50.' },
      { term: 'primary act', def: 'the very first step of a photochemical change — one absorbed photon meeting one molecule; secondary steps may follow and multiply the product, but the one-for-one exchange is fixed here.' },
      { term: 'thermal coin (kT)', def: 'the typical thermal energy per molecule at temperature T, with k the Boltzmann constant; at 300 K it reads 2.49 kJ mol⁻¹ — the small change heat shares across the whole crowd.' },
      { term: 'photon price (E = hc/λ)', def: 'the energy of one photon, set by wavelength alone through hc = 1.986 × 10⁻²⁵ J m; shorter wavelength, richer coin — from 9.93 × 10⁻¹⁹ J at 200 nm down to 2.84 × 10⁻¹⁹ J at 700 nm.' },
    ] },
    { kind: 'table', caption: 'the photon price ladder — one coin and one einstein at five wavelengths (values pinned on the chapter engine; bond mark near 400 kJ mol⁻¹)', head: ['wavelength', 'one photon (J)', 'one einstein (kJ mol⁻¹)', 'what the coin can pay for'], rows: [
      ['200 nm — harsh UV', '9.93 × 10⁻¹⁹', '598', 'clears the ~400 bond mark easily — the ozone layer drinks this light first'],
      ['250 nm — deep UV', '7.95 × 10⁻¹⁹', '478.7', 'the Stark-Einstein walk: one einstein activates at most one mole'],
      ['300 nm — sunburn UV-B', '6.62 × 10⁻¹⁹', '399.2', 'a hair short of the bond mark — and 160× the thermal coin kT'],
      ['450 nm — blue', '4.41 × 10⁻¹⁹', '265.8', 'wakes electrons and drives selective photochemistry; too poor to break typical bonds'],
      ['700 nm — deep red', '2.84 × 10⁻¹⁹', '170.7', 'the cheapest visible coin — gentle jumps and warming only'],
    ] },
    { kind: 'para', text: 'Read the table as the lesson’s whole ledger in five rows. The middle column is the coin a single photon carries; the third column is the piggy bank a mole of those coins fills. Both fall together as the wavelength grows, because E = hc/λ ties them at the hip. The last column is the honest spending guide, and notice how it echoes the dashed mark of the ladder figure: the top two rows can afford broken bonds, the middle row lands at the mark’s doorstep, and the bottom two rows must content themselves with waking electrons. When an exam hands you a wavelength, train yourself to see the whole row at once — coin, bank, and purchasing power. That habit is worth more than any memorized list of colors.' },
    { kind: 'para', text: 'The register closes with a map, because the two laws are the floor the whole chapter stands on. Seat 11.2 takes the second law’s "at most" and grades it: the quantum yield counts what fraction of absorbed photons actually became product, from lossy reactions below one to chain reactions far above it. Seat 11.3 opens the woken molecule’s internal staircase — the Jablonski diagram — and times how fast an excited molecule spends its coin, from 10⁻¹⁵ s absorption to slow glows. Seats 11.4 and 11.5 spend the laws on the world: the ozone shield above your head and the retinal in your own eye. Every one of those seats will assume you own today’s arithmetic — the gate that admits only absorbed light, the counter that allows one photon one molecule, and the price ladder running from 598 down to 170.7 kilojoules per mole. Learn the two cards now, and the rest of the chapter is already yours.' },
    { kind: 'exercises', title: 'Work the register', sets: [
      { level: 'L2', questions: [
        { q: 'Deep ultraviolet light at λ = 250 nm enters a cell. Run the Stark-Einstein walk on it: price one photon in joules using hc = 1.986 × 10⁻²⁵ J m, bank one full einstein in kilojoules per mole, and state the most that einstein can activate in the primary act.',
          solution: 'Sol. Price one coin first: E = hc/λ = 1.986 × 10⁻²⁵ J m ÷ 250 × 10⁻⁹ m = 7.95 × 10⁻¹⁹ J per photon. Now, bank the crowd: one einstein is one mole of photons, so 7.95 × 10⁻¹⁹ J × 6.022 × 10²³ photons per mole lands on the register at 478.7 kJ mol⁻¹ per einstein. So, read the law: the Stark-Einstein law allows exactly one activation per absorbed photon, so one einstein — one mole of photons — activates at most one mole of molecules in the primary act. So, notice the honesty in the phrase "at most": later secondary steps may multiply the product, but the primary exchange rate can never exceed one for one. Hence, one 250 nm photon carries 7.95 × 10⁻¹⁹ J, one einstein banks 478.7 kJ mol⁻¹, and that einstein can activate at most one mole of molecules in the primary act.',
          answer: 'E = 7.95 × 10⁻¹⁹ J per photon; one einstein = 478.7 kJ mol⁻¹; at most one mole activated in the primary act',
          figures: [{ caption: 'the 250 nm walk as a ledger: 7.95 × 10⁻¹⁹ J per coin, then 478.7 kJ mol⁻¹ per einstein, then the Stark-Einstein verdict of at most one mole.', svg: fphys11Q(640, 310, 'The 250 nanometre einstein walk as a ledger: a box measuring lambda 250 nanometres, a box pricing one photon at 7.95 times 10 to the minus 19 joules, a box banking one einstein at 478.7 kilojoules per mole, and a teal verdict box stating the Stark-Einstein law allows at most one mole of activations', [
            t11q(320, 24, 'the 250 nm walk — pricing one einstein', 14.5, f11Q.ink, 'middle', '700'),
            b11q(40, 44, 560, 44, f11Q.white, f11Q.sep, 6),
            t11q(320, 64, 'measure the color: λ = 250 nm', 12.5, f11Q.ink, 'middle', '700'),
            t11q(320, 80, 'deep ultraviolet, on the ozone shield’s doorstep', 11, f11Q.tealInk, 'middle'),
            a11q(320, 90, 320, 104, f11Q.ink, 2),
            b11q(40, 106, 560, 44, f11Q.white, f11Q.sep, 6),
            t11q(320, 126, 'price one coin: E = hc/λ = 7.95 × 10⁻¹⁹ J', 12.5, f11Q.ink, 'middle', '700'),
            t11q(320, 142, '1.986 × 10⁻²⁵ J m ÷ 250 × 10⁻⁹ m — one deep-UV coin', 11, f11Q.tealInk, 'middle'),
            a11q(320, 152, 320, 166, f11Q.ink, 2),
            b11q(40, 168, 560, 44, f11Q.white, f11Q.sep, 6),
            t11q(320, 188, 'bank one einstein: 478.7 kJ mol⁻¹', 12.5, f11Q.ink, 'middle', '700'),
            t11q(320, 204, '7.95 × 10⁻¹⁹ J × 6.022 × 10²³ photons per mole', 11, f11Q.tealInk, 'middle'),
            a11q(320, 214, 320, 228, f11Q.ink, 2),
            b11q(40, 230, 560, 44, f11Q.panel, f11Q.teal, 6),
            t11q(320, 250, 'Stark-Einstein verdict: one einstein wakes at most one mole', 12.5, f11Q.ink, 'middle', '700'),
            t11q(320, 266, 'one photon, one molecule — the law’s minimum price per mole reacted', 11, f11Q.tealInk, 'middle'),
          ]) }] },
        { q: 'A solution reads absorbance A = 0.301 at the wavelength of the lamp. Using the ledger I_abs = I₀(1 − 10⁻ᴬ), find the fraction of the incident beam the solution absorbs. Then say what the Grotthuss-Draper law concludes about the light that passes through untouched.',
          solution: 'Sol. Write the ledger: the absorbed fraction is I_abs ÷ I₀ = 1 − 10⁻ᴬ, and the cell reads A = 0.301. Now, evaluate the power of ten: 10⁻⁰·³⁰¹ = 0.50, so one minus that leaves 1 − 0.50 = 0.50. So, exactly half of the incident beam is absorbed by the solution, and the other half passes through untouched. So, apply the first law: only the absorbed half can bring about a photochemical change — the transmitted half is chemically idle, however bright it looks on the bench. So, apply the second law to the same half: each photon in the absorbed half wakes at most one molecule, so the absorbed half-einstein can activate at most half a mole in the primary act. Hence, at A = 0.301 the solution absorbs 0.50 of the incident light — half the beam is chemistry money, and the other half can change nothing at all.',
          answer: 'I_abs = 0.50 I₀ — half the beam is absorbed and may act; the transmitted half can change nothing',
          figures: [{ caption: 'the absorbed fraction at A = 0.301: the incident bar above, the half-length absorbed bar below, and the Beer-Lambert arithmetic that hands half the beam to chemistry.', svg: fphys11Q(640, 310, 'The absorbed fraction bar pair at absorbance 0.301: a full-length bar for the incident beam, a half-length bar for the absorbed light, a dashed guide dropping between their ends, a box computing one minus ten to the minus 0.301 equals 0.50, and a teal verdict that only the absorbed half may act', [
            t11q(320, 24, 'the absorbed fraction at A = 0.301 — half the beam stays', 14.5, f11Q.ink, 'middle', '700'),
            t11q(142, 86, 'incident light I₀', 11.5, f11Q.ink, 'end', '700'),
            b11q(150, 70, 460, 26, f11Q.sep, f11Q.sep, 4),
            t11q(380, 87, 'I₀ — the whole incident beam', 11.5, f11Q.ink, 'middle', '700'),
            t11q(142, 150, 'absorbed light', 11.5, f11Q.ink, 'end', '700'),
            b11q(150, 134, 230, 26, f11Q.orange, f11Q.orange, 4),
            t11q(388, 150, 'absorbed = I₀(1 − 10⁻ᴬ) = 0.50 I₀', 11.5, f11Q.ink, 'start', '700'),
            l11q(380, 100, 380, 134, f11Q.ink, 1.2, '4 3'),
            b11q(40, 190, 560, 44, f11Q.panel, f11Q.amber, 6),
            t11q(320, 210, 'at A = 0.301: 10⁻ᴬ = 0.50, so 1 − 0.50 = 0.50', 12.5, f11Q.ink, 'middle', '700'),
            t11q(320, 226, 'the Beer-Lambert tie from chapter 10 — only this half may act', 11, f11Q.tealInk, 'middle'),
            b11q(40, 246, 560, 44, f11Q.panel, f11Q.teal, 6),
            t11q(320, 266, 'Grotthuss-Draper verdict: the absorbed half is the chemistry money', 12.5, f11Q.ink, 'middle', '700'),
            t11q(320, 282, 'the transmitted half shines on, changing nothing', 11, f11Q.tealInk, 'middle'),
          ]) }] },
        { q: 'The thermal coin at 300 K is kT = 2.49 kJ mol⁻¹, and one einstein of 300 nm light banks 399.2 kJ mol⁻¹. Compute the ratio between the two coins, and explain in two sentences why the photon coin can start bond chemistry that the thermal coin cannot.',
          solution: 'Sol. Set the two prices side by side: the photon einstein banks 399.2 kJ mol⁻¹ and the thermal coin reads 2.49 kJ mol⁻¹ at 300 K. Now, divide the richer by the poorer: 399.2 ÷ 2.49 lands near 160, the register’s pinned sunburn ratio. So, one 300 nm photon carries about one hundred and sixty times the energy of the thermal coin. So, read what each coin can buy: the dashed bond mark sits near 400 kJ mol⁻¹, and the photon einstein lands just under it — close enough to begin unfastening bonds when its energy is delivered whole to a single molecule. So, read the thermal side: heat shares its 2.49 kJ mol⁻¹ across the whole crowd, and no single molecule ever collects a bond-breaking fortune from it. Hence, the ratio is 160×, and the difference is delivery — light pays one molecule in full, while heat pays everyone in pennies.',
          answer: '399.2 ÷ 2.49 ≈ 160× — the photon coin is 160 times the thermal coin, and it is delivered whole to one molecule' },
      ] },
      { level: 'L4', questions: [
        { q: 'Rank the five ladder photons — 200, 250, 300, 450 and 700 nm — by the energy banked per einstein. Then compute the price ratio between the richest and the poorest coin, and state the wavelength rule the ranking demonstrates.',
          solution: 'Sol. Read the register first: 598 kJ mol⁻¹ at 200 nm, 478.7 at 250 nm, 399.2 at 300 nm, 265.8 at 450 nm and 170.7 at 700 nm. Now, rank them from richest to poorest: 598, then 478.7, then 399.2, then 265.8, then 170.7 — the richest coin sits at the shortest wavelength and the poorest at the longest. So, take the ratio of the two ends: 598 ÷ 170.7 is about 3.5, so the 200 nm einstein is roughly three and a half times the 700 nm einstein. So, check the rule underneath: the wavelength ratio runs 700 ÷ 200 = 3.5 as well, because E = hc/λ makes the price inversely proportional to the wavelength — the see-saw of chapter 10 doing its work on every rung. Hence, the ranking runs 598 > 478.7 > 399.2 > 265.8 > 170.7 kJ mol⁻¹, the end-to-end ratio is about 3.5×, and shorter wavelength always means the richer einstein.',
          answer: '598 > 478.7 > 399.2 > 265.8 > 170.7 kJ mol⁻¹; richest ÷ poorest ≈ 3.5× — the einstein price runs inversely with wavelength' },
        { q: 'One einstein of 300 nm light — banking 399.2 kJ mol⁻¹ — falls on a cell whose absorbance at that wavelength is A = 0.301. Work the two laws together: how much light is absorbed, how much energy does the absorbed part bank, and what is the most it can activate in the primary act?',
          solution: 'Sol. Apply the first law’s ledger: the absorbed fraction is 1 − 10⁻ᴬ = 1 − 10⁻⁰·³⁰¹ = 1 − 0.50 = 0.50, so half the einstein is drunk — 0.50 mol of photons. Now, bank the absorbed energy: 0.50 × 399.2 kJ mol⁻¹ = 199.6 kJ absorbed by the cell. So, apply the second law: each absorbed photon activates at most one molecule, so 0.50 mol of absorbed photons activates at most 0.50 mol of molecules in the primary act. So, check the honesty of the other half: the transmitted 0.50 einstein passes through untouched and can do nothing, however long the lamp shines — the first law vetoes it at the door. Hence, the cell absorbs 0.50 einstein of light, banking 199.6 kJ, and that absorbed light can activate at most 0.50 mol of molecules in the primary act.',
          answer: '0.50 einstein absorbed, banking 199.6 kJ; at most 0.50 mol of molecules activated in the primary act' },
        { q: 'A student claims that a very energetic photon could excite two molecules at once, splitting its energy between them. Use the Stark-Einstein law to settle the claim, and explain the difference between the primary act and the secondary steps that may follow it.',
          solution: 'Sol. State the law: every photon absorbed activates exactly one molecule in the primary act — the exchange rate at the door is one for one. Now, test the claim against it: a photon is one indivisible coin, so it cannot be split between two molecules, and no molecule can collect half a photon now and the other half later — the claim fails at the primary door. So, separate the two stages honestly: the primary act is the single photon-meets-molecule event the law governs, while secondary steps are everything the woken molecule does afterwards — reacting, glowing, passing energy to a neighbor, or starting a chain. So, see why the law says "at most" one mole per einstein: chains may grow the final product far beyond one mole, but that growth is secondary work, never a second activation bought by the same photon. Hence, the claim is false — one photon, one activation, always; any extra product comes from secondary steps, never from splitting the coin.',
          answer: 'The claim is false: one photon activates exactly one molecule in the primary act; extra product arises only from secondary steps, never from splitting one photon' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'A beam of light passes completely through a solution — every photon transmitted, none absorbed. What does the Grotthuss-Draper law say about photochemical change in that solution?',
        options: ['none at all — only absorbed light can act, and this beam was never absorbed', 'the transmitted photons still react, because light is energy', 'half the beam reacts, because transmission splits the energy in two', 'a reaction runs only if the beam is ultraviolet rather than visible', 'the reaction runs twice as fast, because no light was wasted'],
        answer: 0,
        explain: 'The Grotthuss-Draper law — Grotthuss 1817, Draper 1842 — states that only light absorbed by a system can bring about a photochemical change, so a fully transmitted beam causes nothing, option A. Option B ignores the veto: energy that is never absorbed never enters the chemistry. Option C invents a split the law forbids — transmission is not absorption, and the absorbed fraction here is exactly zero. Option D smuggles in a wavelength rule that belongs to no law: unabsorbed ultraviolet is exactly as idle as unabsorbed visible light. Option E rewards the beam for wasting everything — a fully transmitted beam has wasted every single one of its photons.' },
      { q: 'The Stark-Einstein law, restated for one mole, says that one einstein of absorbed light',
        options: ['activates exactly two moles, because each photon is shared by two molecules', 'activates as many moles as the lamp is bright', 'activates at most one mole of molecules — one photon, one molecule, in the primary act', 'is simply another name for the Grotthuss-Draper principle', 'activates nothing unless the light is visible'],
        answer: 2,
        explain: 'One einstein is one mole of photons — 6.022 × 10²³ coins of one wavelength — and the Stark-Einstein law, stated between 1908 and 1913, fixes the primary exchange rate at one photon per molecule, so one einstein activates at most one mole, option C. Option A breaks the one-for-one rule by sharing a single photon between two molecules. Option B confuses brightness with the exchange rate: a brighter lamp sends more photons, each still worth exactly one activation. Option D confuses the two laws — Grotthuss-Draper gates which photons may act, while Stark-Einstein counts them. Option E adds a visibility condition no law contains; the counting works at every wavelength the system absorbs.' },
      { q: 'One einstein of 300 nm light banks which energy — and what exactly is an einstein?',
        options: ['2.49 kJ per mole — the thermal coin at 300 K', '170.7 kJ mol⁻¹ — the price of a 700 nm photon', '399.2 kJ mol⁻¹ — one mole of 300 nm photons, one einstein', '598 kJ mol⁻¹ — the price of the 200 nm probe', '478.7 kJ mol⁻¹ — the price of the 250 nm photon'],
        answer: 2,
        explain: 'An einstein is one mole of photons — 6.022 × 10²³ coins of one wavelength — and at 300 nm that mole banks 399.2 kJ mol⁻¹, option C. Option A quotes the thermal coin kT at 300 K, which is heat, not light. Option B quotes the 700 nm einstein, the cheapest coin on the ladder. Option D quotes the 200 nm einstein from the top rung. Option E quotes the 250 nm einstein used in the Stark-Einstein walk. Only option C pairs the right wavelength with the right unit — a single 300 nm photon carries just 6.62 × 10⁻¹⁹ J, never kilojoules.' },
      { q: 'At 300 K the thermal coin is kT = 2.49 kJ mol⁻¹. How does the 300 nm photon einstein compare with it?',
        options: ['about equal — both are forms of heat', '160 times smaller', '2.49 times larger', 'about 160 times larger — 399.2 against 2.49 kJ mol⁻¹', 'exactly double'],
        answer: 3,
        explain: 'The register pins the sunburn ratio: 399.2 kJ mol⁻¹ for the 300 nm einstein against 2.49 kJ mol⁻¹ for the thermal coin, and 399.2 ÷ 2.49 is about 160, option D. Option A erases the whole contrast — a photon einstein is not heat and is never shared by the crowd. Option B inverts the division, making the richer coin the poorer one. Option C merely repeats the thermal coin’s own value as if it were a ratio. Option E invents a factor of two that no division of these numbers produces. The 160× gap is exactly why one photon can start bond chemistry while heat at 300 K cannot.' },
      { q: 'A solution reads A = 0.301 at the lamp’s wavelength. The absorbed fraction, I_abs = I₀(1 − 10⁻ᴬ), is',
        options: ['0.10 — one tenth of the beam', '0.90 — nine tenths of the beam', '0.30 — about one third of the beam', '0.75 — three quarters of the beam', '0.50 — half the beam is absorbed, and only that half may act'],
        answer: 4,
        explain: 'Evaluate the power of ten: 10⁻⁰·³⁰¹ = 0.50, so 1 − 0.50 = 0.50 — half the incident light is absorbed, option E. Option A would require an absorbance near 1.0, not 0.301. Option B confuses the absorbed fraction with the transmitted fraction of a much darker cell. Option C simply echoes the absorbance number without converting it — A is a logarithm, not a fraction. Option D matches no value the formula produces at this absorbance. And by the Grotthuss-Draper law, that absorbed half is the only part of the beam that can drive any chemistry at all.' },
    ] },
  ],
}

export const lessonFphys1102: Lesson = {
  id: 'pchem-quantum-yield-ledger',
  number: '11.2',
  title: 'Quantum Yield',
  concepts: [
    'the quantum yield Φ = molecules reacted ÷ photons absorbed — one division grades the whole experiment',
    'the three registers: Φ below 1 leaks, Φ at 1 breaks even, Φ above 1 announces a chain',
    'walk-a: 1.0 × 10⁻⁴ mol reacted ÷ 2.5 × 10⁻⁵ mol photons absorbed → Φ = 4.0, the chain register',
    'walk-c: 0.012 mol product ÷ 0.030 mol photons absorbed → Φ = 0.4, the lossy register',
    'the chain giant: H₂ + Cl₂ → 2 HCl runs up to 10⁶ HCl molecules per blue-light quantum absorbed',
    'the Beer tie-in: A = 0.301 → T = 0.50 → of 2.0 × 10¹⁶ photons s⁻¹ incident, 1.0 × 10¹⁶ s⁻¹ absorbed',
    'the fluorescence-yield census: tryptophan 0.13, quinine sulfate 0.60, rhodamine 6G 0.94, fluorescein 0.95',
    'the photon-efficiency restate: Φf = photons emitted ÷ photons absorbed, bounded by 0 and 1',
  ],
  objectives: [
    'Define the quantum yield Φ = molecules reacted ÷ photons absorbed and compute it from two mole counts, as walk-a turns 1.0 × 10⁻⁴ ÷ 2.5 × 10⁻⁵ into 4.0.',
    'Read the three registers from a score alone — lossy below 1, perfect primary at 1.0, chain above 1 — and place walk-c’s 0.4 and walk-a’s 4.0 in their homes.',
    'Run the Beer tie-in: convert A = 0.301 into T = 0.50, then halve the incident 2.0 × 10¹⁶ photons s⁻¹ into the 1.0 × 10¹⁶ photons s⁻¹ the cell actually absorbs.',
    'Rank the fluorescence census — tryptophan 0.13, quinine sulfate 0.60, rhodamine 6G 0.94, fluorescein 0.95 — and restate Φf = photons emitted ÷ photons absorbed with its 0 → 1 bound.',
    'Explain why the hydrogen-chlorine chain’s Φ up to 10⁶ does not break the one-photon-one-molecule law, because the chain, not the photon, carries the extra work.',
  ],
  prerequisites: ['pchem-two-photo-laws'],
  sources: ['wiki-quantum-yield', 'libretexts-ia-fluor', 'openstax-chemistry-2e'],
  blocks: [
    { kind: 'para', text: 'Find a candy machine. Put in one coin. Most days you get one candy. That is a fair trade, and you can predict it. Now imagine a stranger machine. Some days it swallows your coin and hands out nothing. Some days it hands you a whole bag from one coin. You would want a score for that machine. The score is easy. Count the candies that came out. Count the coins that went in. Divide. One number now describes the machine. Photochemistry runs exactly this machine with light. The coin is a photon. The candy is a molecule that reacted. Some systems hand out one molecule per photon. Some hand out almost nothing. One famous system hands out a million. This lesson teaches you to keep that ledger. The ledger has a name — the quantum yield — and it is the most useful single number in photochemistry. By the end you will compute it twice, read it three ways, and meet four glowing molecules that wear it proudly.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-11-2-counter.webp', alt: 'a small glass cuvette of bright glowing green liquid in a metal holder, facing a round black detector window on a dark optics bench with faint green light pooling on the black table', caption: 'a glowing cuvette facing its detector — the counter that keeps the photon ledger honest, one click at a time.' },
    { kind: 'para', text: 'Look at the photograph before the vocabulary arrives. A small glass cell sits in a metal holder. It holds a liquid that glows green — brightly, eagerly, as if lit from inside. The glow is real light, made by the molecules themselves. Facing the cell stands a round black window. That window is a detector, and its whole job is counting. It counts the photons that leave the cell, one by one, and turns them into numbers. Now hold two ideas at once. Light went into that cell. Light came back out. Between those two events the molecules made a choice — react, glow, or warm. This lesson is the bookkeeping of that choice. The cell in the photograph is a fluorescence machine, and its score is one of the four you will meet in the census ahead. Every number in this lesson comes from counting light the way this bench counts it.' },
    { kind: 'heading', text: 'The Yield Idea: One Fraction Grades the Light' },
    { kind: 'para', text: 'Start with the candy machine’s question, asked in the lab’s words. A lamp pours photons onto a sample. The sample is a cell full of molecules. Two counts describe the visit. The first count is the photons the sample absorbed — the coins it actually swallowed. The second count is the molecules that reacted — the candies that dropped. Divide the second count by the first. The answer is one bare number, and that number is the score. Chemists call the score the quantum yield. The name is heavier than the idea. ‘Quantum’ just means the photon — the indivisible coin of light you priced in the last chapter. ‘Yield’ just means what came out. So the quantum yield is the yield per quantum: what one absorbed photon managed to do.' },
    { kind: 'para', text: 'Why divide at all? Why not simply count the product? Because counting alone lies. A bright lamp drives more product than a dim lamp. A long experiment drives more than a short one. A wide cell drives more than a narrow one. Raw counts measure the lamp, the clock and the glassware as much as the chemistry. The ratio removes all of that. It asks a fairer question: for each photon the sample actually absorbed, how many molecules reacted? Bright or dim, long or short, the answer stays comparable. That is why one number can grade a reaction honestly. It is also why the denominator matters so much — and the Beer tie-in later in this lesson exists to keep that denominator honest.' },
    { kind: 'para', text: 'One law from the last lesson runs underneath everything here. You met it as the Stark-Einstein law: one photon absorbed activates one molecule. That is the primary act — the first thing the light does. But the primary act is only the opening move. The activated molecule then stands at a fork with three roads. Road one: it reacts, and a product appears. Road two: it emits a photon, and a glow appears. Road three: it hands its energy to the neighbourhood as heat, and nothing visible happens at all. What the molecule does with its activation decides the size of the score. The score, in other words, is not a property of the photon. It is a report on the molecule’s choice.' },
    { kind: 'figure', caption: 'the yield ledger as a flow: photons absorbed on the left, the molecule’s three roads in the middle, molecules reacted on the right — and one fraction naming the whole visit.', svg: fphys11R(680, 390, 'The quantum yield ledger as a flow: a left panel of orange photon dots labelled photons absorbed, a middle amber panel where the activated molecule may react, glow or warm, a right panel of green dots labelled molecules reacted, and a fraction strip reading Phi equals molecules reacted divided by photons absorbed', [
      t11r(340, 26, 'the yield ledger — one fraction grades the light', 15, f11R.ink, 'middle', '700'),
      b11r(22, 56, 200, 120, f11R.white, f11R.sep, 8),
      t11r(122, 80, 'light in', 13.5, f11R.ink, 'middle', '700'),
      d11r(68, 104), d11r(94, 116), d11r(120, 100), d11r(146, 114), d11r(172, 102),
      t11r(122, 148, 'photons absorbed — the coins in', 11, f11R.tealInk),
      a11r(228, 116, 262, 116, f11R.ink, 2),
      b11r(268, 56, 152, 120, f11R.panel, f11R.amber, 8),
      t11r(344, 80, 'the molecule chooses', 12.5, f11R.ink, 'middle', '700'),
      b11r(282, 94, 124, 20, f11R.white, f11R.sep, 10),
      t11r(344, 108, 'react — make product', 10.5, f11R.ink),
      b11r(282, 120, 124, 20, f11R.white, f11R.sep, 10),
      t11r(344, 134, 'glow — emit light', 10.5, f11R.ink),
      b11r(282, 146, 124, 20, f11R.white, f11R.sep, 10),
      t11r(344, 160, 'warm — dump heat', 10.5, f11R.ink),
      a11r(428, 116, 458, 116, f11R.ink, 2),
      b11r(464, 56, 194, 120, f11R.white, f11R.sep, 8),
      t11r(561, 80, 'chemistry out', 13.5, f11R.ink, 'middle', '700'),
      d11r(506, 104, f11R.green), d11r(532, 116, f11R.green), d11r(558, 100, f11R.green), d11r(584, 114, f11R.green), d11r(610, 102, f11R.green),
      t11r(561, 148, 'molecules reacted — the work', 11, f11R.tealInk),
      b11r(30, 196, 620, 84, f11R.panel, f11R.teal, 8),
      t11r(340, 224, 'Φ = molecules reacted ÷ photons absorbed', 15, f11R.ink, 'middle', '700'),
      t11r(340, 252, 'one division — count out over count in', 11.5, f11R.tealInk),
      b11r(30, 296, 620, 72, f11R.panel2, f11R.amber, 8),
      t11r(340, 320, 'a big score means a chain carried the work', 12.5, f11R.ink, 'middle', '700'),
      t11r(340, 344, 'a small score means the energy leaked away', 11.5, f11R.tealInk),
    ]) },
    { kind: 'para', text: 'Read the figure left to right, like a receipt. On the left, the coins: photons absorbed by the cell. In the middle, the fork: the activated molecule may react, glow, or warm. On the right, the work: molecules reacted. The fraction at the bottom ties the ends together. Count out, over count in. One division, and the whole experiment is graded. Notice what the middle panel does not show. It does not show the photon deciding anything. The photon only pays. The molecule chooses. Keep that division of labour in mind, because it explains the strangest number in this lesson — a score of a million.' },
    { kind: 'para', text: 'How would you measure the two counts on a real bench? The molecules are the easy half. Weigh the product, or read its concentration on an instrument, and the mole count follows. The photons are the harder half, and that is what the black window in the photograph is for. A detector turns light into a countable signal, tick by tick. Place it after the cell and it counts survivors. Place a twin before the cell and it counts arrivals. Subtract, and the absorbed count appears. Every quantum-yield experiment ever run is some version of that subtraction, and every one of them lives or dies by how honestly the subtraction is done.' },
    { kind: 'heading', text: 'The Three Registers: Leak, Break Even, Chain' },
    { kind: 'para', text: 'Now meet the three registers. The word ‘register’ means the neighbourhood where a score lives. Scores below one live in the lossy register. Scores at exactly one live at the break-even. Scores above one live in the chain register. Three neighbourhoods, one rule for moving between them: what the excited molecule did with its activation. The registers are not grades of good and bad. They are descriptions. A leaky cell is not a failure; it is a molecule that preferred the heat road. A chain is not a miracle; it is a molecule whose products kept the reaction going. Learn the neighbourhoods, and any score tells you its story at a glance.' },
    { kind: 'para', text: 'The lossy register is the common one. A photon arrives and activates a molecule. The molecule starts down the reaction road — and then stalls. Its energy drains into the surrounding liquid as small jostles of heat. Or it spits the energy back out as a photon of its own, a glow that does no chemistry. Either way the activation is spent, and no product appears. The score sinks below one. The pinned walk-c is the honest example. A cell absorbs 0.030 mol of photons. Only 0.012 mol of product forms. The division reads Φ = 0.4. Four photons in ten achieved chemistry. Six in ten paid for nothing the chemist wanted.' },
    { kind: 'para', text: 'The break-even sits at Φ = 1.0. Every absorbed photon causes exactly one molecular event, and no activation is wasted. This is the Stark-Einstein law’s own neighbourhood: one photon, one molecule, nothing leaked and nothing chained. A score of exactly 1.0 is rare and precious. It says the apparatus is clean, the chemistry is obedient, and the counting is honest. Most real systems hover near it from one side or the other. When a textbook says a photochemical reaction obeys the Einstein law, this is the number it means. One coin in, one candy out — the machine the candy-seller promised you.' },
    { kind: 'para', text: 'The chain register is the strange one, and it is where photochemistry becomes spectacular. A photon activates one molecule. That molecule reacts — and its product is reactive too. The reactive product attacks a neighbour, makes product, and regenerates a partner that can attack again. The loop repeats. One photon lit one fuse, and the fuse kept relighting itself. The hydrogen-chlorine reaction is the giant of this register. Under blue light, H₂ + Cl₂ → 2 HCl runs up to 10⁶ HCl molecules for every quantum absorbed. One coin, a million candies. The score Φ = 10⁶ is not an error and not a trick. It is a chain announcing itself, and the arithmetic ahead will show you why nobody’s law was broken on the way.' },
    { kind: 'para', text: 'You already own a feel for the three registers, so name them in ordinary machines. A fair vending machine is the break-even: one coin, one drink, every time. A broken machine is the lossy register: coins vanish, and nothing drops. A rumour is the chain register: one whisper in one ear, and by evening the whole town knows. Notice the rumour carefully, because it is the deepest of the three. The whisperer never got louder. The listeners did all the repeating. That is exactly how the hydrogen-chlorine flask behaves. The photon whispers once, and the molecules do every bit of the shouting that follows.' },
    { kind: 'figure', caption: 'the three registers on one logarithmic ladder: Φ = 0.4 for the lossy walk, Φ = 1.0 at the break-even, Φ = 10⁶ for the hydrogen-chlorine chain — each gridline a hundredfold step.', svg: fphys11R(680, 410, 'Three registers on a logarithmic ladder: a stubby bar at Phi 0.4 for the lossy register, a bar topping out exactly on the gridline labelled 10 to the 0 at Phi 1.0 for the perfect primary register, and a tall bar reaching the gridline labelled 10 to the 6 at Phi one million for the chain register, with gridlines at 10 to the 0, 10 to the 2, 10 to the 4 and 10 to the 6', [
      t11r(340, 26, 'the three registers — one ladder, six orders', 15, f11R.ink, 'middle', '700'),
      l11r(70, 260, 640, 260, f11R.faint, 1), l11r(70, 200, 640, 200, f11R.faint, 1), l11r(70, 140, 640, 140, f11R.faint, 1), l11r(70, 80, 640, 80, f11R.faint, 1),
      t11r(62, 264, '10⁰', 11, f11R.ink, 'end'), t11r(62, 204, '10²', 11, f11R.ink, 'end'), t11r(62, 144, '10⁴', 11, f11R.ink, 'end'), t11r(62, 84, '10⁶', 11, f11R.ink, 'end'),
      l11r(70, 290, 640, 290, f11R.ink, 1.8),
      b11r(130, 271.9, 100, 18.1, f11R.red, f11R.red, 4),
      b11r(290, 260, 100, 30, f11R.amber, f11R.amber, 4),
      b11r(450, 80, 100, 210, f11R.green, f11R.green, 4),
      t11rp(180, 284, 'Φ = 0.4', 11, f11R.white, 'middle', '700'),
      t11rp(340, 279, 'Φ = 1.0', 12, f11R.white, 'middle', '700'),
      t11rp(500, 100, 'Φ = 10⁶', 13, f11R.white, 'middle', '700'),
      t11r(180, 310, 'lossy register', 12, f11R.ink, 'middle', '700'),
      t11r(340, 310, 'perfect primary', 12, f11R.ink, 'middle', '700'),
      t11r(500, 310, 'chain register', 12, f11R.ink, 'middle', '700'),
      b11r(40, 344, 600, 56, f11R.panel, f11R.red, 8),
      t11r(340, 364, 'Φ = 0.4 leaks · Φ = 1.0 breaks even · Φ = 10⁶ chains', 12.5, f11R.ink, 'middle', '700'),
      t11r(340, 386, 'each rung multiplies by one hundred — the bars climb the same log ladder', 11, f11R.tealInk),
    ]) },
    { kind: 'para', text: 'Read the ladder slowly, because your eye will complain. The three bars do not share an ordinary ruler. Each gridline multiplies by one hundred: 10⁰, then 10², then 10⁴, then 10⁶. The lossy bar barely lifts off the floor. The break-even bar tops out exactly at the 10⁰ line — which is the whole point of the number one. The chain bar rockets six orders up to the 10⁶ line. On a ruler this steep, walk-a’s Φ = 4.0 would sit just a finger’s width above the break-even. The chain giant stands a quarter of a million times taller than that. Same fraction, same ledger, wildly different chemistry — and every step of the climb is paid for by loops, not by photons.' },
    { kind: 'callout', tone: 'definition', title: 'The quantum yield, defined', text: 'The QUANTUM YIELD Φ of a photochemical reaction is the ratio of the number of molecules reacted to the number of photons absorbed: Φ = molecules reacted ÷ photons absorbed. Each photon absorbed activates one molecule in the primary act; what that molecule then does with the activation — react, emit light, or warm its surroundings — decides where Φ lands, from the lossy register below 1, through the break-even at 1.0, up to the chain register above 1. In five-year-old words: Φ is the candy machine’s score. Count the candies that dropped out. Count the coins you fed in. Divide the first count by the second. A score near one means the machine is fair. A small score means the machine ate your coins. A huge score means the machine found a clever way to make many candies from a single coin — and that clever way has a name in chemistry: a chain.' },
    { kind: 'callout', tone: 'definition', title: 'The three registers, defined', text: 'The THREE REGISTERS of the quantum yield are: the LOSSY REGISTER, Φ below 1, where excited molecules leak their activation to heat or to light that does no chemistry — walk-c’s 0.4 lives here; the PERFECT PRIMARY REGISTER, Φ equal to 1.0, where every absorbed photon causes exactly one molecular event, the break-even demanded by the Stark-Einstein law; and the CHAIN REGISTER, Φ above 1, where one absorbed photon initiates a chain whose later loops do the extra work — the hydrogen-chlorine chain reaches up to 10⁶ HCl molecules per blue-light quantum. In five-year-old words: a score under one is a machine that drops candies on the floor. A score of exactly one is a machine that trades you fairly, coin for candy. A score over one is a machine whose candy makes more candy — you feed it one coin, and its candies keep producing new candies long after your coin is gone.' },
    { kind: 'heading', text: 'The Beer Tie-In: Count Only the Photons That Stay' },
    { kind: 'para', text: 'One trap ruins more quantum-yield calculations than any other, and it hides in the denominator. The fraction’s bottom line must count photons absorbed — never photons aimed. A lamp can pour a huge flux at a cell. Most of that light may pass straight through, reflected off the glass or scattered by the solvent. Those photons activate nothing. Let them into the denominator and the score shrinks, so an honest chain looks lazy and an honest leak looks even worse. The question becomes practical fast: how do you count the photons that actually stayed inside the cell? The answer is a law you already own, dressed in one new piece of arithmetic.' },
    { kind: 'para', text: 'The law is the Beer-Lambert law from the spectroscopy chapter. Shine the beam through the cell and read the absorbance A. The absorbance converts into a transmittance T — the fraction of the beam that passes through untouched. The pinned tie-in uses friendly numbers. At A = 0.301, the transmittance is T = 0.50. Half the beam comes out the far side. The other half never leaves: the cell drank it. So the absorbed fraction is one minus the transmittance, and here that is exactly 0.50. One quick check keeps the direction honest. A zero absorbance would mean a fully transparent cell — nothing absorbed, nothing to count. A huge absorbance would mean a black cell — everything absorbed.' },
    { kind: 'para', text: 'Now put a rate on it. Suppose the lamp delivers 2.0 × 10¹⁶ photons s⁻¹ to the cell. That flux is the incident beam — everything aimed at the window. The absorbed rate is the incident rate times the absorbed fraction. The arithmetic is one line: 2.0 × 10¹⁶ × 0.50 = 1.0 × 10¹⁶ photons s⁻¹. That smaller stream is the only one allowed under the fraction bar. This is the Grotthuss-Draper toll gate from the last lesson, wearing numbers: only absorbed light brings about change, so only absorbed light earns a place in the ledger. The photons that pass through the cell are tourists. The photons the cell drinks are the ones that work.' },
    { kind: 'para', text: 'One more piece of honesty belongs here, because examinations love it. The absorbed fraction is not a fixed property of a substance. It depends on the cell, the concentration, and the wavelength. The same dye that drinks half the beam in a shallow cuvette may drink nearly all of it in a deeper one. So a quantum yield is always reported with its conditions attached. A careful chemist re-measures the absorbance in the same cell, at the same wavelength, before trusting any denominator. The pinned tie-in keeps its conditions simple on purpose: A = 0.301, T = 0.50, half the beam absorbed. Learn the arithmetic on the simple case first, then carry the caution into the lab.' },
    { kind: 'figure', caption: 'the Beer tie-in in two panels: 2.0 × 10¹⁶ photons s⁻¹ aimed at the cell, and 1.0 × 10¹⁶ photons s⁻¹ absorbed once A = 0.301 transmits half the beam.', svg: fphys11R(680, 402, 'The Beer tie-in in two panels: the left panel shows an orange incident beam of 2.0 times 10 to the 16 photons per second, the right panel shows a green beam stopping in a small cell that absorbs 1.0 times 10 to the 16 photons per second, and a strip reads absorbance 0.301 giving transmittance 0.50', [
      t11r(340, 26, 'the Beer tie-in — count only the photons that stay', 15, f11R.ink, 'middle', '700'),
      b11r(40, 56, 280, 180, f11R.white, f11R.sep, 8),
      t11r(180, 80, 'incident beam', 13.5, f11R.ink, 'middle', '700'),
      t11r(180, 106, '2.0 × 10¹⁶ photons s⁻¹', 13, f11R.orange, 'middle', '700'),
      a11r(64, 150, 296, 150, f11R.orange, 2.5),
      d11r(100, 150), d11r(140, 150), d11r(180, 150), d11r(220, 150), d11r(260, 150),
      t11r(180, 182, 'all the light that falls on the cell', 11, f11R.tealInk),
      a11r(328, 146, 352, 146, f11R.ink, 2),
      b11r(360, 56, 280, 180, f11R.white, f11R.sep, 8),
      t11r(500, 80, 'absorbed in the cell', 13.5, f11R.ink, 'middle', '700'),
      t11r(500, 106, '1.0 × 10¹⁶ photons s⁻¹', 13, f11R.green, 'middle', '700'),
      a11r(384, 150, 470, 150, f11R.green, 2.5),
      b11r(470, 126, 46, 48, f11R.panel, f11R.teal, 4),
      d11r(484, 142, f11R.green, 3.5), d11r(500, 152, f11R.green, 3.5), d11r(486, 160, f11R.green, 3.5),
      t11r(500, 196, 'half the beam stays behind', 11, f11R.tealInk),
      b11r(40, 252, 600, 60, f11R.panel, f11R.teal, 8),
      t11r(340, 276, 'A = 0.301 → T = 0.50 — the cell drinks half the beam', 12.5, f11R.ink, 'middle', '700'),
      t11r(340, 298, 'absorbed = 2.0 × 10¹⁶ × (1 − 0.50) = 1.0 × 10¹⁶ photons s⁻¹', 11.5, f11R.tealInk),
      b11r(40, 328, 600, 56, f11R.panel2, f11R.amber, 8),
      t11r(340, 350, 'only the absorbed half may sit under the yield’s fraction bar', 12.5, f11R.ink, 'middle', '700'),
      t11r(340, 372, 'photons that pass through never activate a molecule', 11, f11R.tealInk),
    ]) },
    { kind: 'para', text: 'Read the two panels as one beam with two fates. The left panel shows the incident flux — every photon the lamp sent. The right panel shows what the cell kept. The strip between them does the arithmetic in one line: absorbed equals incident times one minus the transmittance. Fix this habit now, because examinations set the trap on purpose. A problem will hand you the incident flux, the absorbance and the product count in one breath. Your first move is to convert. Your second move is to divide. Skip the conversion and every downstream number is wrong — including, in the next section, the glow. The detector in the opening photograph measures the beam after the cell, which is exactly how the absorbed count is pinned down on a real bench.' },
    { kind: 'callout', tone: 'definition', title: 'The absorbed fraction, defined', text: 'Only ABSORBED photons can drive photochemistry, so the quantum yield’s denominator must count the ABSORBED PHOTON FLUX, never the incident flux. The Beer-Lambert law supplies the conversion: the transmittance T is the fraction of the beam that passes through, and the absorbed fraction is 1 − T. At A = 0.301 the transmittance reads T = 0.50, so an incident flux of 2.0 × 10¹⁶ photons s⁻¹ leaves 1.0 × 10¹⁶ photons s⁻¹ absorbed in the cell. In five-year-old words: you cannot score the candy machine by counting every coin that was ever waved at it. Some coins bounce off the glass and never go in. Count only the coins the machine truly swallowed. The Beer-Lambert law is the trick that tells you how many bounced — half of them, when the little window reads 0.301.' },
    { kind: 'heading', text: 'The Fluorescence Census: Four Glows, Four Scores' },
    { kind: 'para', text: 'Now spend the ledger on light itself. An excited molecule has a road the candy machine never had: it can shine. It can drop back to a lower state and hand its energy out as a fresh photon. That glow is fluorescence, and it too has a yield. The definition restates the same fraction with new counts. The fluorescence quantum yield, written Φf, is the photons emitted divided by the photons absorbed. Count the light that came out. Count the light that went in. Divide. Call this the photon-efficiency restate, because that is all it is: efficiency, written as a count of photons. The same ledger that graded a reaction now grades a lamp — and the molecule under study is the lamp.' },
    { kind: 'para', text: 'The census of real dyes makes the number vivid. Four owners carry pinned scores. Tryptophan — an amino acid hiding inside every protein — reads Φf = 0.13. Quinine sulfate, the bitter glow of tonic water, reads 0.60. Rhodamine 6G, a workhorse laser dye, reads 0.94. Fluorescein, the favourite of fluorescence benches everywhere, reads 0.95. Read those as coins per hundred. Tryptophan returns thirteen coins of glow per hundred photons absorbed. Quinine returns sixty. Rhodamine returns ninety-four. Fluorescein returns ninety-five. Same fraction, four personalities, one honest league table.' },
    { kind: 'para', text: 'Why can no dye score above one? Because emission costs photons, and the only supply is absorption. A molecule cannot emit more photons than it drank — every glow photon must be paid for by one absorbed photon. So the bound is bookkeeping, not opinion: Φf runs from 0 to 1 and never beyond. The space below 1 is where the leaks live. A molecule that races to heat before it can shine loses coins. A molecule that shines promptly keeps them. Tryptophan’s 0.13 says it almost always takes the heat road. Fluorescein’s 0.95 says it almost always shines. Between them sit quinine’s steady 0.60 and rhodamine’s brilliant 0.94 — four numbers, four tempers.' },
    { kind: 'para', text: 'Quinine sulfate deserves one picture, because it is the friendliest door into the census. Pour tonic water into a glass and hold it under an ultraviolet lamp in a dark room. The drink glows a pale, ghostly tint. That glow is quinine handing absorbed photons straight back out. It is not a strong glow by the standards of the table — sixty coins in every hundred come back — but it is visible, and it made quinine the classic classroom demonstration of fluorescence. The lesson is not that quinine is special. The lesson is that a yield is a personality. Some molecules keep their coins. Some spend them on heat. Some, like quinine, hand most of them back as light for you to see.' },
    { kind: 'figure', caption: 'the fluorescence-yield census: four bars for tryptophan at 0.13, quinine sulfate at 0.60, rhodamine 6G at 0.94 and fluorescein at 0.95 — glow scored per photon absorbed.', svg: fphys11R(680, 430, 'The fluorescence yield census as four horizontal bars on a zero to one scale: tryptophan at 0.13, quinine sulfate at 0.60, rhodamine 6G at 0.94 and fluorescein at 0.95, with owner names left of the axis, quarter gridlines at 0.25, 0.50, 0.75 and 1.00, and a verdict that fluorescein returns 95 photons per hundred absorbed', [
      t11r(340, 26, 'the fluorescence census — four glows, four scores', 15, f11R.ink, 'middle', '700'),
      l11r(270, 64, 270, 300, f11R.faint, 1), l11r(390, 64, 390, 300, f11R.faint, 1), l11r(510, 64, 510, 300, f11R.faint, 1), l11r(630, 64, 630, 300, f11R.faint, 1),
      l11r(150, 64, 150, 300, f11R.ink, 1.8),
      l11r(150, 300, 630, 300, f11R.ink, 1.8),
      b11r(150, 83, 62.4, 26, f11R.red, f11R.red, 4),
      t11r(142, 100, 'tryptophan', 11.5, f11R.ink, 'end', '700'),
      t11rp(181, 100, '0.13', 12, f11R.white, 'middle', '700'),
      b11r(150, 143, 288, 26, f11R.amber, f11R.amber, 4),
      t11r(142, 160, 'quinine sulfate', 11.5, f11R.ink, 'end', '700'),
      t11rp(400, 160, '0.60', 12, f11R.white, 'middle', '700'),
      b11r(150, 203, 451.2, 26, f11R.orange, f11R.orange, 4),
      t11r(142, 220, 'rhodamine 6G', 11.5, f11R.ink, 'end', '700'),
      t11rp(560, 220, '0.94', 12, f11R.white, 'middle', '700'),
      b11r(150, 263, 456, 26, f11R.green, f11R.green, 4),
      t11r(142, 280, 'fluorescein', 11.5, f11R.ink, 'end', '700'),
      t11rp(566, 280, '0.95', 12, f11R.white, 'middle', '700'),
      t11r(150, 322, '0', 10.5, f11R.ink), t11r(270, 322, '0.25', 10.5, f11R.ink), t11r(390, 322, '0.50', 10.5, f11R.ink), t11r(510, 322, '0.75', 10.5, f11R.ink), t11r(630, 322, '1.00', 10.5, f11R.ink),
      t11r(390, 348, 'Φf = photons emitted ÷ photons absorbed — bounded by 0 and 1', 11.5, f11R.tealInk),
      b11r(40, 366, 600, 44, f11R.panel, f11R.amber, 8),
      t11r(340, 388, 'fluorescein returns 95 coins in every hundred — tryptophan only 13', 12.5, f11R.ink, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'Read the census as a league table. The shortest bar belongs to tryptophan, and it is the great leaker: almost nine coins in ten never become light. Quinine sulfate’s amber bar returns three coins in five — respectable for a molecule that also loves to dump heat. The two long bars belong to the laser dyes, and their message is simple. Rhodamine 6G converts 94 photons in every hundred into new light. Fluorescein’s green bar tops the table at 95. This is why those two names appear on every serious fluorescence bench: they waste almost nothing. The photograph at the top of this lesson shows the green end of that league — a cell pouring back nearly everything it drank, with the black window counting each returning photon.' },
    { kind: 'heading', text: 'The Pinned Walk: Two Ledgers, One Fraction' },
    { kind: 'para', text: 'Time to run the pinned walks yourself. Walk-a begins with two counts. A cell absorbs 2.5 × 10⁻⁵ mol of photons. The product that forms measures 1.0 × 10⁻⁴ mol. Set the fraction first, so the units can watch themselves: Φ = 1.0 × 10⁻⁴ ÷ 2.5 × 10⁻⁵. Now divide the powers of ten before touching the decimals. 10⁻⁴ over 10⁻⁵ leaves 10¹, so the answer must land near one times 10¹. Then divide the decimals: 1.0 over 2.5 is 0.4. Multiply the pieces: 0.4 × 10¹ = 4.0. So Φ = 4.0. The product outnumbered the photons four to one — and no photon ever made four molecules by itself. Each photon started a short chain, and the chain finished the extra work. Walk-a lives in the chain register.' },
    { kind: 'para', text: 'Walk-c reads the other way, and it is just as instructive. A different cell absorbs 0.030 mol of photons. Only 0.012 mol of product appears. The fraction is shorter this time, because the powers already match: Φ = 0.012 ÷ 0.030 = 0.4. Four molecules in ten per photon absorbed — or, said plainly, six photons in ten bought nothing. Where did their activations go? The excited molecules took the heat road or the glow road, and neither road makes product. Walk-c lives in the lossy register, and its score is a map of the leaks. Notice how honest the number is. It does not say the chemistry failed. It says the chemistry succeeded four times in ten — and it points a finger straight at the six failures.' },
    { kind: 'para', text: 'Set the two walks side by side and the lesson’s whole shape appears. Same fraction. Same units — moles over moles, so the units cancel and a bare number remains. Wildly different meanings. Walk-a’s 4.0 reports a chain. Walk-c’s 0.4 reports a leak. The break-even at 1.0 reports a perfect primary act, and the chain giant at 10⁶ reports a fuse that never stops. A single division, and each quotient lands in its own register. The detector in the photograph counts both sides of that division — the photons that arrived and the photons that left — and that is why the bench looks so serious. It is doing arithmetic that changes its meaning with every decimal place.' },
    { kind: 'para', text: 'A quick habit will save you on every yield question you ever meet. Before you divide, guess the size of the answer you expect. Product count larger than the photon count? Expect a score above one, and start hunting for a chain. Product count smaller? Expect a score below one, and start hunting for leaks. The two counts nearly equal? Expect something near the break-even. The habit takes two seconds, and it catches most arithmetic slips before they happen. It also keeps the registers in your head as neighbourhoods rather than formulas — which is exactly how working chemists hold them.' },
    { kind: 'terms', items: [
      { term: 'quantum yield (Φ)', def: 'molecules reacted ÷ photons absorbed — one division grades the whole experiment; walk-a reads 4.0 and walk-c reads 0.4.' },
      { term: 'lossy register', def: 'the neighbourhood of scores below 1, where excited molecules leak their activation to heat or to light that does no chemistry; walk-c’s Φ = 0.4 lives here.' },
      { term: 'perfect primary register', def: 'the break-even at Φ = 1.0, where every absorbed photon causes exactly one molecular event — the Stark-Einstein law’s own address.' },
      { term: 'chain register', def: 'the neighbourhood of scores above 1, where one photon lights a fuse and later loops carry the work; the hydrogen-chlorine chain reaches up to 10⁶ HCl per quantum.' },
      { term: 'primary act', def: 'the first thing light does: one photon absorbed activates one molecule. Everything after the primary act — reaction, glow, heat — is the molecule’s choice.' },
      { term: 'absorbed fraction', def: 'the share of the incident beam the cell actually drinks, equal to 1 − T; at A = 0.301 the transmittance is 0.50, so half of 2.0 × 10¹⁶ photons s⁻¹ is absorbed: 1.0 × 10¹⁶ s⁻¹.' },
      { term: 'photon flux', def: 'photons arriving per second; the Beer tie-in’s incident flux reads 2.0 × 10¹⁶ photons s⁻¹, and only the absorbed 1.0 × 10¹⁶ s⁻¹ may enter the yield’s denominator.' },
      { term: 'fluorescence quantum yield (Φf)', def: 'photons emitted ÷ photons absorbed — the photon-efficiency restate, bounded by 0 and 1; fluorescein scores 0.95 and tryptophan only 0.13.' },
      { term: 'fluorescence-yield census', def: 'the four pinned glow scores: tryptophan 0.13, quinine sulfate 0.60, rhodamine 6G 0.94, fluorescein 0.95 — coins of light per hundred photons absorbed.' },
    ] },
    { kind: 'table', caption: 'the yield register — where a score lives, and what the number is telling you (all values pinned in the chapter engine).', head: ['register', 'Φ', 'the pinned walk', 'what the number says'], rows: [
      ['lossy register', '0.4', 'walk-c: 0.012 mol product ÷ 0.030 mol photons', 'activations leak to heat or light — six photons in ten achieve nothing'],
      ['perfect primary', '1.0', 'the Stark-Einstein break-even', 'one photon, one molecule — nothing wasted, nothing chained'],
      ['chain register', '4.0', 'walk-a: 1.0 × 10⁻⁴ mol ÷ 2.5 × 10⁻⁵ mol', 'four molecules per photon — a short chain carried the extra work'],
      ['chain giant', '10⁶', 'H₂ + Cl₂ → 2 HCl under blue light', 'up to a million HCl molecules for every quantum absorbed'],
    ] },
    { kind: 'table', caption: 'the fluorescence-yield census — four dyes scored by the photons they return (pinned values).', head: ['glow owner', 'Φf', 'photons out per 100 absorbed', 'the reading'], rows: [
      ['tryptophan', '0.13', '13', 'nine coins in ten leak away as heat'],
      ['quinine sulfate', '0.60', '60', 'six coins in ten come back as glow'],
      ['rhodamine 6G', '0.94', '94', 'almost every coin returns as light'],
      ['fluorescein', '0.95', '95', 'the census champion — five coins in a hundred lost'],
    ] },
    { kind: 'exercises', title: 'Work the ledger', sets: [
      { level: 'L2', questions: [
        { q: 'A photochemical cell drinks 2.5 × 10⁻⁵ mol of photons during an experiment. The product that forms measures 1.0 × 10⁻⁴ mol. Compute the quantum yield Φ, and say which register the answer sits in. The ledger diagram below lays the two counts out before you divide.',
          solution: 'Sol. Write the fraction with its meaning attached: Φ = molecules reacted ÷ photons absorbed, so 1.0 × 10⁻⁴ mol sits on top and 2.5 × 10⁻⁵ mol sits underneath. Now, divide the powers of ten before the decimals: 10⁻⁴ ÷ 10⁻⁵ = 10¹, so the answer must land near one times 10¹. So, finish the arithmetic on the decimals: 1.0 ÷ 2.5 = 0.4, and 0.4 × 10¹ = 4.0. So, read the register: the score sits above 1, and no single photon can make four molecules — a short chain must have carried the extra work. Hence, Φ = 1.0 × 10⁻⁴ ÷ 2.5 × 10⁻⁵ = 4.0 — four molecules per photon absorbed, seated in the chain register.',
          answer: 'Φ = 1.0 × 10⁻⁴ ÷ 2.5 × 10⁻⁵ = 4.0 — above 1, so walk-a belongs to the chain register',
          figures: [{ caption: 'the walk-a ledger: 1.0 × 10⁻⁴ mol of product over 2.5 × 10⁻⁵ mol of photons absorbed, dividing to Φ = 4.0 in the chain register.', svg: fphys11R(640, 310, 'The walk-a ledger: a box for 1.0 times 10 to the minus 4 moles of molecules reacted, a box for 2.5 times 10 to the minus 5 moles of photons absorbed, a division box landing on 4.0, and a teal verdict seating Phi equals 4.0 in the chain register', [
            t11r(320, 24, 'the walk-a ledger — one division, one verdict', 14.5, f11R.ink, 'middle', '700'),
            b11r(40, 42, 560, 56, f11R.white, f11R.sep, 6),
            t11r(320, 64, 'molecules reacted: 1.0 × 10⁻⁴ mol', 12.5, f11R.ink, 'middle', '700'),
            t11r(320, 86, 'the work the light finished', 11, f11R.tealInk),
            b11r(40, 106, 560, 56, f11R.white, f11R.sep, 6),
            t11r(320, 128, 'photons absorbed: 2.5 × 10⁻⁵ mol', 12.5, f11R.ink, 'middle', '700'),
            t11r(320, 150, 'the coins the cell actually drank', 11, f11R.tealInk),
            b11r(40, 170, 560, 56, f11R.white, f11R.sep, 6),
            t11r(320, 192, 'divide: 1.0 × 10⁻⁴ ÷ 2.5 × 10⁻⁵ = 4.0', 12.5, f11R.ink, 'middle', '700'),
            t11r(320, 214, 'the moles cancel — a bare number remains', 11, f11R.tealInk),
            b11r(40, 234, 560, 56, f11R.panel, f11R.teal, 6),
            t11r(320, 256, 'Φ = 4.0 — four molecules per photon: the chain register', 12.5, f11R.ink, 'middle', '700'),
            t11r(320, 278, 'above 1 — one photon lit more than one fuse', 11, f11R.tealInk),
          ]) }] },
        { q: 'Another cell tells a sadder story. It absorbs 0.030 mol of photons, but only 0.012 mol of product appears. Compute Φ, name the register, and say where the missing activations went.',
          solution: 'Sol. Set the fraction: Φ = 0.012 mol ÷ 0.030 mol. Now, divide: 0.012 ÷ 0.030 = 0.4, a score plainly below 1. So, read the register: a score under 1 is the lossy register, where activations never become product. So, account for the missing work: 0.030 − 0.012 = 0.018 mol of absorbed photons began activations that ended as heat or as glow, and neither road makes product. Hence, Φ = 0.4 — four molecules in ten per photon absorbed, a lossy-register score, with six photons in ten spent on leaks.',
          answer: 'Φ = 0.012 ÷ 0.030 = 0.4 — the lossy register; 0.018 mol of activations leaked to heat or light' },
        { q: 'The Beer tie-in. A cuvette in the beam reads an absorbance A = 0.301, and the lamp delivers 2.0 × 10¹⁶ photons s⁻¹. What fraction of the beam passes through? How many photons s⁻¹ does the cell absorb? And why must the denominator of Φ use the absorbed count rather than the incident count?',
          solution: 'Sol. Convert the absorbance into a transmittance: A = 0.301 corresponds to T = 0.50, so half the beam passes and half stays inside. Now, put a rate on the absorbed half: 2.0 × 10¹⁶ × 0.50 = 1.0 × 10¹⁶ photons s⁻¹ absorbed. So, defend the denominator: photons that pass through the cell never activate a molecule, so counting them would swell the bottom of the fraction and shrink an honest score — the Grotthuss-Draper toll gate in arithmetic. Hence, T = 0.50, the absorbed rate is 1.0 × 10¹⁶ photons s⁻¹, and only that absorbed stream may sit under the yield’s fraction bar.',
          answer: 'T = 0.50; absorbed rate = 1.0 × 10¹⁶ photons s⁻¹ — only absorbed photons may enter Φ' },
      ] },
      { level: 'L3', questions: [
        { q: 'The fluorescence census lists four owners: tryptophan at Φf = 0.13, quinine sulfate at 0.60, rhodamine 6G at 0.94 and fluorescein at 0.95. Rank them from leakiest to most brilliant. Then say, for every 100 photons each owner absorbs, how many come back out as light — and who wastes the most.',
          solution: 'Sol. Rank the scores as they stand: tryptophan 0.13, then quinine sulfate 0.60, then rhodamine 6G 0.94, then fluorescein 0.95 at the top. Now, convert each score into coins per hundred: 0.13 × 100 = 13, 0.60 × 100 = 60, 0.94 × 100 = 94, and 0.95 × 100 = 95. So, name the great waster: tryptophan returns only 13 photons per hundred absorbed, so it loses 87 in every hundred to heat and other roads. Hence, the order is tryptophan < quinine sulfate < rhodamine 6G < fluorescein, and tryptophan wastes the most — 87 of every 100 absorbed photons never become glow.',
          answer: 'tryptophan 13 < quinine sulfate 60 < rhodamine 6G 94 < fluorescein 95 photons per 100 absorbed; tryptophan wastes 87 in every hundred' },
        { q: 'The hydrogen-chlorine chain is the giant of the register. Under blue light, H₂ + Cl₂ → 2 HCl runs up to 10⁶ HCl molecules for every quantum absorbed. Compare that score with walk-a’s Φ = 4.0. How many times taller does the chain giant stand? Then explain why such a score does not break the one-photon-one-molecule law you met in the previous lesson. The cartoon below shows the fuse and the chain.',
          solution: 'Sol. Set the comparison as a division: 10⁶ ÷ 4.0 = 2.5 × 10⁵, so the chain giant stands a quarter of a million times taller than walk-a. Now, defend the law: the Stark-Einstein law governs only the primary act — one absorbed photon activates exactly one molecule — and that promise was never broken; the photon still did all it ever does. So, locate the extra work: the activated chlorine splits, the pieces attack hydrogen, and every loop of the chain regrows a reactive partner, so one lit fuse keeps lighting new fuses until about a million HCl molecules exist. Hence, the chain’s Φ = 10⁶ is 2.5 × 10⁵ times walk-a’s 4.0, and the law survives because the chain — not the photon — carries the work.',
          answer: '10⁶ ÷ 4.0 = 2.5 × 10⁵ times taller; the law holds because the primary act is still one photon for one molecule — the chain does the rest',
          figures: [{ caption: 'the chain fuse cartoon: one blue photon lights one fuse, the loop regrows the fuse while it makes HCl, and the products pile up toward 10⁶ per quantum.', svg: fphys11R(640, 320, 'The hydrogen-chlorine chain fuse: one blue photon lights one fuse by splitting a chlorine molecule, the chain loop regrows the fuse while making HCl, a shelf of HCl product boxes piles up, and a verdict strip reads up to 10 to the 6 HCl molecules per quantum absorbed', [
            t11r(320, 24, 'the chain fuse — one photon buys a million products', 14.5, f11R.ink, 'middle', '700'),
            b11r(36, 48, 150, 88, f11R.white, f11R.sep, 6),
            t11r(111, 72, 'one photon', 12.5, f11R.ink, 'middle', '700'),
            d11r(111, 96, f11R.orange, 6),
            t11r(111, 124, 'blue light arrives', 10.5, f11R.tealInk),
            a11r(194, 92, 226, 92, f11R.ink, 2),
            b11r(232, 48, 160, 88, f11R.panel, f11R.amber, 6),
            t11r(312, 72, 'one fuse lit', 12.5, f11R.ink, 'middle', '700'),
            t11r(312, 94, 'Cl₂ → 2 Cl·', 12.5, f11R.tealInk, 'middle', '700'),
            t11r(312, 124, 'one molecule splits in two', 10.5, f11R.tealInk),
            a11r(400, 92, 432, 92, f11R.ink, 2),
            b11r(438, 48, 166, 88, f11R.white, f11R.sep, 6),
            t11r(521, 72, 'the chain walks', 12.5, f11R.ink, 'middle', '700'),
            t11r(521, 94, 'H· + Cl₂ → HCl + Cl·', 11.5, f11R.tealInk, 'middle', '700'),
            t11r(521, 124, 'each loop regrows the fuse', 10.5, f11R.tealInk),
            a11r(521, 144, 521, 164, f11R.green, 1.8),
            t11r(320, 182, 'the products pile up — HCl, loop after loop', 11.5, f11R.ink, 'middle', '700'),
            b11r(60, 196, 54, 32, f11R.panel2, f11R.green, 4), t11r(87, 217, 'HCl', 12, f11R.tealInk, 'middle', '700'),
            b11r(130, 196, 54, 32, f11R.panel2, f11R.green, 4), t11r(157, 217, 'HCl', 12, f11R.tealInk, 'middle', '700'),
            b11r(200, 196, 54, 32, f11R.panel2, f11R.green, 4), t11r(227, 217, 'HCl', 12, f11R.tealInk, 'middle', '700'),
            b11r(270, 196, 54, 32, f11R.panel2, f11R.green, 4), t11r(297, 217, 'HCl', 12, f11R.tealInk, 'middle', '700'),
            b11r(340, 196, 54, 32, f11R.panel2, f11R.green, 4), t11r(367, 217, 'HCl', 12, f11R.tealInk, 'middle', '700'),
            b11r(410, 196, 54, 32, f11R.panel2, f11R.green, 4), t11r(437, 217, 'HCl', 12, f11R.tealInk, 'middle', '700'),
            b11r(480, 196, 54, 32, f11R.panel2, f11R.green, 4), t11r(507, 217, 'HCl', 12, f11R.tealInk, 'middle', '700'),
            c11r(548, 212, 3, f11R.green), c11r(560, 212, 3, f11R.green), c11r(572, 212, 3, f11R.green),
            b11r(36, 244, 568, 56, f11R.panel, f11R.red, 6),
            t11r(320, 266, 'up to 10⁶ HCl molecules per blue quantum absorbed', 13, f11R.ink, 'middle', '700'),
            t11r(320, 288, 'Φ = 10⁶ — the chain register’s signature', 11.5, f11R.tealInk),
          ]) }] },
        { q: 'Fluorescein drinks an absorbed beam of 1.0 × 10¹⁶ photons s⁻¹ — the rate the Beer tie-in delivers. With Φf = 0.95, how many photons s⁻¹ come back out as glow? Do the same for tryptophan at Φf = 0.13. Then explain, in one sentence, why no fluorescence yield can ever exceed 1.',
          solution: 'Sol. Apply the photon-efficiency restate: Φf = photons emitted ÷ photons absorbed, so the emitted rate equals Φf times the absorbed rate. Now, run fluorescein: 0.95 × 1.0 × 10¹⁶ = 9.5 × 10¹⁵ photons s⁻¹ of glow. So, run tryptophan on the same beam: 0.13 × 1.0 × 10¹⁶ = 1.3 × 10¹⁵ photons s⁻¹ — roughly seven times dimmer than fluorescein. So, defend the ceiling: every emitted photon must be paid for by one absorbed photon, and a molecule cannot emit more photons than it drank, so scores above 1 are impossible by bookkeeping alone. Hence, fluorescein returns 9.5 × 10¹⁵ photons s⁻¹ and tryptophan 1.3 × 10¹⁵ photons s⁻¹, and the bound Φf ≤ 1 is pure counting, not luck.',
          answer: 'fluorescein: 9.5 × 10¹⁵ photons s⁻¹ emitted; tryptophan: 1.3 × 10¹⁵ photons s⁻¹ — no dye can emit more photons than it absorbed' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'The quantum yield Φ of a photochemical reaction is defined as',
        options: ['molecules reacted ÷ photons absorbed — the ledger of the light', 'photons absorbed ÷ molecules reacted — the same two numbers flipped upside down', 'photons emitted ÷ photons incident — the detector’s raw score', 'molecules reacted ÷ photons incident — every photon aimed at the cell', 'photon energy ÷ thermal energy — a ratio of coins, not of counts'],
        answer: 0,
        explain: 'Φ counts what the light achieved per photon the cell actually drank: molecules reacted on top, photons absorbed underneath — so option A is the ledger. Option B flips the fraction, which would make a brilliant chain look tiny and a leaky cell look busy. Option C describes a detector reading, not a reaction score, and it counts photons that never met a molecule. Option D uses the incident beam, so photons that passed straight through the cell would swell the score’s denominator — the Beer tie-in exists to keep them out. Option E compares energies, and Φ never touches energy at all; it is a count of events, not a price.' },
      { q: 'A cell absorbs 2.5 × 10⁻⁵ mol of photons and 1.0 × 10⁻⁴ mol of product forms. The quantum yield reads',
        options: ['0.4 — the lossy register', '1.0 — the perfect primary register', '2.5 × 10⁻⁵ — the photon count itself', '10⁶ — the hydrogen-chlorine chain’s score', '4.0 — four molecules per photon, the chain register'],
        answer: 4,
        explain: 'Divide the top count by the bottom count: 1.0 × 10⁻⁴ ÷ 2.5 × 10⁻⁵ = 4.0, and any score above 1 announces a chain — option E. Option A belongs to walk-c, where 0.012 ÷ 0.030 gives 0.4; those are different numbers entirely. Option B would need product and photon counts in perfect balance, and here the product outnumbers the photons four to one. Option C is the denominator of the fraction, not the fraction itself. Option D is the chain giant’s score, and no honest division of these two small counts reaches a million.' },
      { q: 'A cuvette reads A = 0.301, so T = 0.50, and the lamp delivers 2.0 × 10¹⁶ photons s⁻¹. The rate at which the cell absorbs photons is',
        options: ['1.0 × 10¹⁶ s⁻¹ — half the beam stays behind', '2.0 × 10¹⁶ s⁻¹ — the whole incident beam counts', '4.0 × 10¹⁶ s⁻¹ — the cell doubles the beam', '0.30 × 10¹⁶ s⁻¹ — the absorbance multiplied by the flux', 'zero — a reading of A = 0.301 lets everything through'],
        answer: 0,
        explain: 'T = 0.50 means half the beam passes and half is absorbed, so 2.0 × 10¹⁶ × 0.50 = 1.0 × 10¹⁶ photons s⁻¹ stay behind — option A. Option B counts photons that sailed through the cell without activating anything, and the yield’s denominator must exclude them. Option C invents amplification; a cuvette absorbs light, it never multiplies a beam. Option D multiplies by the absorbance 0.301, but absorbance is a logarithmic reading, not a fraction of the beam. Option E contradicts the arithmetic: A = 0.301 transmits exactly half, not everything.' },
      { q: 'Which owner of the fluorescence census turns the largest share of absorbed photons into glow?',
        options: ['tryptophan, with Φf = 0.13', 'quinine sulfate, with Φf = 0.60', 'fluorescein, with Φf = 0.95', 'the lossy register, with Φ = 0.4', 'rhodamine 6G, with Φf = 0.94'],
        answer: 2,
        explain: 'Fluorescein tops the census at Φf = 0.95 — ninety-five photons of glow for every hundred absorbed — so option C wins. Option A names the census’s great leaker: tryptophan returns only 13 per hundred. Option B’s quinine sulfate sits respectably mid-table at 60 per hundred. Option E’s rhodamine 6G is a close runner-up at 94, one coin short of the champion. Option D does not belong to this census at all: 0.4 is walk-c’s reaction yield, a lossy score for making product, not a fluorescence score for making light.' },
      { q: 'The hydrogen-chlorine chain reports Φ up to 10⁶ without breaking any law. How is that possible?',
        options: ['each blue photon secretly contains a million smaller photons', 'the detector miscounts green light and inflates the product count', 'Φ above 1 is impossible, so the reported score must be wrong', 'one photon activates one molecule in the primary act — the chain then carries the rest of the work', 'the cell absorbs a million photons for every quantum of blue light'],
        answer: 3,
        explain: 'The Stark-Einstein law guards only the first step: one absorbed photon activates one molecule, and that promise holds — option D. The activated chlorine then starts a chain whose loops remake the reactive partner, so one lit fuse ends up producing about a million HCl molecules. Option A invents sub-photons; light arrives in whole coins or not at all. Option B blames the instrument, but the million-fold score is real chemistry. Option C denies the chain register this lesson computed twice. Option E confuses the photon count with the product count — the absorbed quanta are few and the products are many.' },
    ] },
  ],
}

export const lessonFphys1103: Lesson = {
  id: 'pchem-jablonski-read',
  number: '11.3',
  title: 'Jablonski Read',
  concepts: [
    'the energy staircase: S₀ the ground singlet, S₁ the first excited singlet, T₁ the triplet with spins flipped — the three landings a excited molecule can stand on',
    'absorption: the climb from S₀ to S₁ in about 10⁻¹⁵ s, the fastest event in the whole register',
    'fluorescence: the spin-allowed fast glow, canon lifetime 10⁻⁸ s — the glow that stops when the lamp stops',
    'intersystem crossing: the spin-flip door from S₁ to T₁, taking 10⁻⁸ to 10⁻³ s',
    'phosphorescence: the spin-forbidden slow glow from T₁, 10⁻⁴ to 10⁻¹ s — the glow-in-the-dark register',
    'the decay-count walk: one phosphorescence lifetime (10⁻¹ s) holds about 10⁷ fluorescent lifetimes (10⁻⁸ s)',
    'Kasha’s rule: emission always speaks from the lowest excited singlet S₁, because higher singlets relax by internal conversion first',
  ],
  objectives: [
    'Name the three landings of the Jablonski staircase — S₀, S₁ and T₁ — and say what makes the triplet different: its spins are flipped.',
    'Read every arrow of the Jablonski diagram with its timescale: absorption 10⁻¹⁵ s, vibrational relaxation 10⁻¹⁴ to 10⁻¹¹ s, fluorescence 10⁻⁸ s canon, ISC 10⁻⁸ to 10⁻³ s, phosphorescence 10⁻⁴ to 10⁻¹ s.',
    'Tell fluorescence and phosphorescence apart by speed and by spin: the fast spin-allowed glow against the slow spin-forbidden afterglow.',
    'Run the decay-count walk: divide one phosphorescence lifetime 10⁻¹ s by one fluorescent lifetime 10⁻⁸ s and land the 10⁷ ratio.',
    'State Kasha’s rule and use it to explain why a molecule that absorbed high still glows from S₁ — the lowest excited singlet speaks.',
  ],
  prerequisites: ['pchem-quantum-yield-ledger'],
  sources: ['libretexts-jablonski', 'libretexts-fluor-phos', 'libretexts-pc-relax'],
  blocks: [
    { kind: 'para', text: 'Wait for a truly dark night. Switch off the bedroom lamp. The ceiling does not go black at once. Little plastic stars stuck there keep shining, soft and green, long after the light that filled them is gone. Now drop a bouncy ball on the floor. It thuds, bounces once, and settles in a blink. Two events, two speeds. The ball is done almost before you see it start. The stars linger like slow candles. Molecules play the same two games with light, and this lesson teaches you to read their speeds off one famous diagram. The diagram has a name you will meet everywhere: the Jablonski diagram. Think of it as a staircase with landings, and every landing has a clock.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-11-3-glowstairs.webp', alt: 'plastic glow-in-the-dark stars and a crescent moon fixed to a child’s bedroom ceiling, glowing soft green in a dark room after the lamp was switched off', caption: 'glow stars on a bedroom ceiling — the slow afterglow that keeps shining after the lamp is gone, the everyday face of phosphorescence.' },
    { kind: 'para', text: 'The photograph holds the whole lesson in one frame. Those stars were charged by the room lamp. When you switched it off, the lamp’s light was gone in an instant. Yet the stars kept glowing. Something inside them stored the light and let it go slowly. A bouncing ball would never do that. It gives its energy back at once, in one thud. So the picture asks the question this lesson answers. Why do some glowing things stop the moment you switch them off, while others shine on in the dark? The answer lives on a staircase of energy, and the staircase has a name.' },
    { kind: 'heading', text: 'The Staircase of Light: Three Landings' },
    { kind: 'para', text: 'Imagine a staircase in a quiet house. The floor is where everyone usually stands. That is the molecule’s normal state, its resting state, the place it lives when no light is shining. Chemists call the resting state S₀, and the name is simpler than it looks. The S stands for singlet. A singlet is a state where the electrons’ spins are paired — two little magnets pointing opposite ways, cancelling each other neatly. The subscript zero just means the bottom step. So S₀ is the ground singlet: the floor of the staircase, the state with the least energy.' },
    { kind: 'para', text: 'Now shine light on the molecule. A photon arrives, and if the molecule drinks it, the molecule climbs. It jumps from the floor S₀ up to a higher landing called S₁ — the first excited singlet. Excited simply means it now carries extra energy, like a child who just ate a sweet and cannot sit still. The climb is astonishingly fast. Light lifts the molecule in about 10⁻¹⁵ seconds, a femtosecond, a thousandth of a trillionth of a second. Nothing in the molecule even has time to move during the jump. The electron simply arrives upstairs, and the atoms are still standing where they were.' },
    { kind: 'para', text: 'There is one more landing on our staircase, and it is the strange one. It sits between the floor and the first landing, a sort of mezzanine shelf. It is called T₁, the triplet. Here the two spins that were neatly paired have flipped: both point the same way now, like two magnets forced to agree. That flip changes everything, because the molecule can no longer simply fall back down the way it came. The door it came through has, in effect, locked behind it. To get home it must wait for a different, slower door. That wait is exactly why glow stars glow for so long.' },
    { kind: 'callout', tone: 'definition', title: 'The states and the staircase, defined', text: 'The JABLONSKI DIAGRAM is the energy-level map of a molecule that has absorbed light: the ground state S₀ (a singlet, spins paired), the first excited singlet S₁, and the triplet T₁ (spins flipped, both pointing the same way), with every possible move between them drawn as an arrow and labelled with its timescale. Absorption climbs from S₀ to S₁ in about 10⁻¹⁵ s. In five-year-old words: it is a picture of a staircase with three landings, and next to every stair it says how long that stair takes to climb or slide down.' },
    { kind: 'heading', text: 'The Fast Glow: Fluorescence' },
    { kind: 'para', text: 'Set the staircase moving. The molecule stands on S₁ with extra energy in its pockets. What can it do? The quickest honest exit is to breathe out a photon and drop straight back to the floor S₀. That breath of light is called fluorescence. Say it slowly: floor-ess-ence. The word means glowing because of light, and the glow is fast. A typical fluorescent molecule waits only about 10⁻⁸ seconds — ten nanoseconds — before it lets its photon go. That is the canon, the standard number the whole register uses. Ten nanoseconds is unbelievably quick. A single blink of your eye lasts about a third of a second, and that blink holds thirty million of these glows end to end.' },
    { kind: 'figure', caption: 'the Jablonski diagram: an energy staircase with the S₀ floor, the S₁ landing and the T₁ shelf between them, every arrow labelled with the time its move takes', svg: fphys11S(680, 440, 'The Jablonski diagram: an energy axis on the left, the S0 ground singlet as a low baseline, the S1 first excited singlet as a high plateau, the T1 triplet shelf between them, an upward arrow for absorption labelled 10 to the minus 15 seconds, a short squiggle for vibrational relaxation, a straight downward arrow for fluorescence labelled 10 to the minus 8 seconds, a downward arrow from S1 to T1 for intersystem crossing, and a lazy squiggle from T1 down to S0 for phosphorescence labelled 10 to the minus 4 to 10 to the minus 1 seconds', [
      t11s(340, 24, 'the Jablonski staircase — three landings, five timed moves', 15, f11S.ink, 'middle', '700'),
      l11s(70, 372, 70, 66, f11S.ink, 1.8),
      c11s(70, 66, 3.5, f11S.ink),
      t11s(70, 52, 'energy', 11.5, f11S.ink, 'middle'),
      l11s(100, 340, 430, 340, f11S.ink, 2.4),
      t11s(105, 362, 'S₀ — the ground singlet (the floor)', 12, f11S.ink, 'start', '700'),
      l11s(100, 150, 430, 150, f11S.ink, 2.4),
      t11s(105, 136, 'S₁ — the first excited singlet', 12, f11S.ink, 'start', '700'),
      l11s(140, 250, 430, 250, f11S.tealInk, 2.4),
      t11s(145, 234, 'T₁ — the triplet (spins flipped)', 12, f11S.tealInk, 'start', '700'),
      a11s(150, 340, 150, 152, f11S.amber, 2.2),
      t11s(158, 252, 'absorption', 11.5, f11S.amber, 'start', '700'),
      t11s(158, 268, '10⁻¹⁵ s', 11, f11S.amber, 'start'),
      `<path d="M 212 152 q 7 12 0 24 q -7 12 0 24 q 7 12 0 24" stroke="${f11S.orange}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
      t11s(226, 186, 'vibrational relaxation', 11, f11S.orange, 'start', '700'),
      t11s(226, 202, '10⁻¹⁴–10⁻¹¹ s', 10.5, f11S.orange, 'start'),
      a11s(290, 152, 290, 338, f11S.red, 2.2),
      t11s(298, 226, 'fluorescence', 11.5, f11S.red, 'start', '700'),
      t11s(298, 242, '10⁻⁸ s canon', 11, f11S.red, 'start'),
      a11s(360, 152, 360, 248, f11S.tealInk, 2.2),
      t11s(368, 196, 'ISC — the spin-flip door', 11, f11S.tealInk, 'start', '700'),
      t11s(368, 212, '10⁻⁸–10⁻³ s', 10.5, f11S.tealInk, 'start'),
      `<path d="M 396 252 q 8 11 0 22 q -8 11 0 22 q 8 11 0 22" stroke="${f11S.teal}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
      t11s(410, 286, 'phosphorescence', 11.5, f11S.teal, 'start', '700'),
      t11s(410, 302, '10⁻⁴–10⁻¹ s', 11, f11S.teal, 'start'),
      b11s(40, 388, 600, 42, f11S.panel, f11S.teal, 8),
      t11s(340, 406, 'read the clocks: the climb is instant, the fast glow waits 10⁻⁸ s, the slow glow waits up to 10⁻¹ s', 12, f11S.ink, 'middle', '700'),
      t11s(340, 424, 'every arrow on the staircase carries its own timescale — that is the whole diagram', 11, f11S.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Read the diagram slowly, because it is the lesson’s main map. Start at the bottom left. The floor line is S₀, the resting state. The high plateau is S₁, where the molecule arrives after the climb. The upward arrow on the left is absorption, and its label reads 10⁻¹⁵ s — the fastest event on the whole staircase. Now follow the right side. The straight red arrow dropping from S₁ back to S₀ is fluorescence, and its label reads 10⁻⁸ s canon. The teal arrow that slants from S₁ down to the middle shelf is intersystem crossing, the spin-flip door. And the lazy squiggle from that middle shelf down to the floor is phosphorescence, the slow glow. One diagram, five moves, five clocks. Once you can read those clocks, you can predict how any glowing thing will behave.' },
    { kind: 'para', text: 'One small squiggle deserves its own sentence. When the molecule lands on S₁, it usually arrives with a little extra shiver — its atoms are vibrating, as if the landing itself jolted them. Before anything else happens, that shiver leaks away into the surroundings as tiny amounts of heat. Chemists call this vibrational relaxation, and it takes 10⁻¹⁴ to 10⁻¹¹ seconds. Notice something lovely: even this leak is slower than the climb itself. The electron jumps in 10⁻¹⁵ s, then the atoms settle for a few trillionths of a second, and only then does the molecule decide what to do next. The order of events on the staircase is the order of their clocks.' },
    { kind: 'callout', tone: 'definition', title: 'Fluorescence, defined', text: 'FLUORESCENCE is the emission of light that occurs when an excited molecule returns from the first excited singlet S₁ to the ground state S₀, a spin-allowed transition with a typical lifetime of 10⁻⁹ to 10⁻⁷ seconds, canon 10⁻⁸ s. In five-year-old words: fluorescence is the quick glow — the light a molecule breathes out right after it drinks a photon, gone in ten tiny billionths of a second.' },
    { kind: 'para', text: 'You have met fluorescence in ordinary life whether you knew it or not. Squeeze a drop of laundry brightener under an ultraviolet lamp in a dark room and it flashes a startling blue-white — that is fluorescence, live. The brightener drinks the ultraviolet coins your eye cannot see and pays them back as visible ones, and the trick stops the instant the lamp leaves. The same quick glow hides in highlighter ink, in the security strip of some banknotes, and in the mysterious shine of tonic water under a blacklight. In every case the glow obeys the same rule: it lives only while the pump is on, because the waiting crowd on S₁ empties in ten nanoseconds.' },
    { kind: 'para', text: 'It helps to say what the diagram’s axes mean. Up is energy — higher landings are richer states. Sideways is nothing at all; the horizontal direction only separates the arrows so your eye can follow them. The diagram is therefore not a picture of space. It is a picture of possibilities, a map of where a molecule can stand and which staircases connect the landings. Once you read it that way, the strange shape stops being strange: S₀ is the floor because it is lowest, T₁ sits below S₁ because the triplet is lower in energy than the excited singlet, and every arrow is a legal move with its own honest clock.' },
    { kind: 'heading', text: 'The Spin Door: Intersystem Crossing' },
    { kind: 'para', text: 'But the molecule on S₁ has another choice, and it is the strange one. Instead of dropping straight back, it can flip its spins. Both electrons that were pointing opposite ways now point the same way. The molecule has stepped sideways off the singlet staircase onto the triplet shelf, T₁. This move is called intersystem crossing, shortened to ISC. Inter means between, system refers to the spin family, and crossing is exactly what it sounds like — the molecule crosses from one family to the other. The crossing is not instant and not slow. It takes somewhere between 10⁻⁸ and 10⁻³ seconds, which on our staircase is a medium walk.' },
    { kind: 'para', text: 'Why does the flip matter so much? Because of a rule nature never breaks. A transition between states of different spin — triplet down to singlet — is forbidden. Forbidden does not mean impossible. It means wildly unlikely, so unlikely that the molecule must wait a very long time for it. On the triplet shelf T₁, the molecule is stuck. It cannot take the fast elevator home. It must wait for the slow door, and the wait is enormous. The triplet lives about 10⁴ times longer than the singlet — ten thousand times longer. A singlet waits ten nanoseconds; a triplet can wait a tenth of a second. That waiting is not a flaw. It is exactly what makes glow-in-the-dark toys possible.' },
    { kind: 'callout', tone: 'warn', title: 'A slow glow is not a poor glow', text: 'Do not confuse the clock with the coin. The energy of an emitted photon is set by the gap between the two landings it jumps between, never by how long the molecule waited before jumping. A phosphorescent photon released after a patient 10⁻¹ s can be just as rich as a fluorescent photon released in 10⁻⁸ s — the wait changes the pace of the glow, not the price of each piece of light. When you hear that phosphorescence is slow, keep the two ideas apart in your head: the triplet’s clock runs slowly, but its coins are honest coins, priced by the same landing gap as any other jump.' },
    { kind: 'para', text: 'How would you measure such patience yourself? The method is beautifully simple. Give the sample a short, sharp pulse of light — a flash — and then watch what happens in the dark that follows. A fluorescent sample lights up and dies within nanoseconds, faster than any stopwatch could catch, so fast that to your eye it seems to glow only while the lamp is on. A phosphorescent sample lights up too, but then it keeps fading, second by second, and a slow camera can record the whole decline. Plot the brightness against time and you get a decay curve — a falling line whose steepness tells you the lifetime. Every lifetime in this lesson’s table was read off a curve of exactly that shape.' },
    { kind: 'figure', caption: 'the timescale ladder: five processes laid on a decade axis from 10⁻¹⁵ s to one second, each bar spanning its pinned range', svg: fphys11S(680, 400, 'The timescale log ladder: five horizontal process bars on a decade axis running from 10 to the minus 15 seconds to one second, absorption as a short bar at the far left labelled 10 to the minus 15 seconds, vibrational relaxation spanning 10 to the minus 14 to 10 to the minus 11 seconds, fluorescence spanning 10 to the minus 9 to 10 to the minus 7 seconds, intersystem crossing spanning 10 to the minus 8 to 10 to the minus 3 seconds, phosphorescence spanning 10 to the minus 4 to 10 to the minus 1 seconds, with decade tick labels below and a verdict strip carrying the 10 to the 7 decay-count ratio', [
      t11s(340, 26, 'the timescale ladder — five clocks on one ruler', 15, f11S.ink, 'middle', '700'),
      t11s(130, 84, 'absorption', 12, f11S.ink, 'end', '700'),
      b11s(140, 72, 14, 18, f11S.amber, f11S.amber, 4),
      t11s(162, 86, '10⁻¹⁵ s', 11, f11S.amber, 'start', '700'),
      t11s(130, 134, 'vibrational relaxation', 12, f11S.ink, 'end', '700'),
      b11s(171, 122, 92, 18, f11S.orange, f11S.orange, 4),
      t11s(271, 136, '10⁻¹⁴–10⁻¹¹ s', 11, f11S.orange, 'start', '700'),
      t11s(130, 184, 'fluorescence', 12, f11S.ink, 'end', '700'),
      b11s(325, 172, 61, 18, f11S.red, f11S.red, 4),
      t11s(394, 186, '10⁻⁹–10⁻⁷ s', 11, f11S.red, 'start', '700'),
      t11s(130, 234, 'intersystem crossing', 12, f11S.ink, 'end', '700'),
      b11s(355, 222, 154, 18, f11S.tealInk, f11S.tealInk, 4),
      t11s(517, 236, '10⁻⁸–10⁻³ s', 11, f11S.tealInk, 'start', '700'),
      t11s(130, 284, 'phosphorescence', 12, f11S.ink, 'end', '700'),
      b11s(478, 272, 93, 18, f11S.teal, f11S.teal, 4),
      t11s(579, 286, '10⁻⁴–10⁻¹ s', 11, f11S.teal, 'start', '700'),
      l11s(140, 306, 600, 306, f11S.ink, 1.4),
      t11s(140, 322, '10⁻¹⁵', 10.5, f11S.ink, 'middle'), t11s(232, 322, '10⁻¹²', 10.5, f11S.ink, 'middle'), t11s(325, 322, '10⁻⁹', 10.5, f11S.ink, 'middle'), t11s(417, 322, '10⁻⁶', 10.5, f11S.ink, 'middle'), t11s(509, 322, '10⁻³', 10.5, f11S.ink, 'middle'), t11s(600, 322, '10⁰', 10.5, f11S.ink, 'middle'),
      t11s(370, 336, 'seconds — each tick is a thousand times the one before', 10.5, f11S.mid, 'middle'),
      b11s(40, 348, 600, 42, f11S.panel, f11S.teal, 8),
      t11s(340, 366, 'the slow glow outlives the fast glow by ~10⁷× — one phosphorescence lifetime holds ten million fluorescent ones', 11.5, f11S.ink, 'middle', '700'),
      t11s(340, 384, 'the ladder is the whole chapter’s clock collection in one picture', 11, f11S.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The ladder turns the diagram’s clocks into a single picture. Each bar is a process, and each bar sits where its timescale lives on a ruler of seconds. Look at the far left: absorption is a stub, a single instant at 10⁻¹⁵ s. Next to it, vibrational relaxation is a short bar. Then fluorescence, then the long bar of intersystem crossing, and finally phosphorescence stretching toward the right-hand end. The ruler itself is a wonder: every tick is a thousand times the tick before it. That is why the picture is called a log ladder — it squeezes fifteen powers of ten into one line so your eyes can compare them. When a friend asks why glow stars outlast a fluorescent highlighter, you can point at this picture and give the whole answer without saying a word.' },
    { kind: 'heading', text: 'The Slow Glow: Phosphorescence' },
    { kind: 'para', text: 'Now the slow glow gets its name. When the triplet T₁ finally finds its forbidden door and drops back to the ground state S₀, the photon it releases is called phosphorescence. Say it with the stress on the second syllable: fos-fore-ess-ence. The word shares a family with phosphorus, the element that glows in the dark, though the glow of our plastic stars has nothing to do with that element — the name simply borrowed its fame. Phosphorescence is the afterglow. It is the light that keeps coming after the lamp is gone, because the molecules that make it are stuck on the triplet shelf, waiting for a door that almost never opens.' },
    { kind: 'para', text: 'And how long do they wait? The register says 10⁻⁴ to 10⁻¹ seconds — from a tenth of a thousandth of a second up to a full tenth of a second. Compare that with fluorescence at 10⁻⁸ s. The triplet’s wait is ten thousand to ten million times longer. That is why the two glows feel so different to your eyes. A fluorescent highlighter under a ultraviolet lamp glows only while the lamp is on. Switch the lamp off and the glow dies before your eye can finish blinking. The glow stars keep their green light for seconds, fading gently like a slow breath. Same physics of light, two utterly different clocks.' },
    { kind: 'para', text: 'Notice one more honesty about the afterglow: it fades. The glow star does not switch off sharply the way the lamp does. It dims gradually, second after second, because the waiting triplets do not all find their door at the same instant. Each molecule waits its own patient time, and the crowd of waiters thins out as the seconds pass. Watch a glow star closely and you are watching statistics happen — a population of excited molecules declining together, each member leaving on its own schedule. That smooth fade is the visible signature of a lifetime, and it is exactly what a decay curve records when the light is too dim for your eye to time.' },
    { kind: 'para', text: 'The fade also explains a small disappointment of childhood. Glow stars that shone brightly at bedtime look pale by morning, not because the plastic wore out, but because the triplet crowd has mostly gone home. Leave the lamp on longer before lights-out and the stars charge fuller; the same material simply starts the night with more waiters in the queue. Nothing magical, nothing mysterious — just the staircase doing its patient arithmetic, one forbidden jump at a time.' },
    { kind: 'callout', tone: 'definition', title: 'Phosphorescence, defined', text: 'PHOSPHORESCENCE is the emission of light that occurs when an excited molecule returns from the triplet state T₁ to the ground state S₀ — a spin-forbidden transition, so slow that its lifetime runs from 10⁻⁴ to 10⁻¹ seconds, roughly 10⁴ times longer than fluorescence. In five-year-old words: phosphorescence is the patient glow — the light that waits and waits and only then leaves, which is why glow stars keep shining after the lamp goes out.' },
    { kind: 'figure', caption: 'the sodium glow walk: 589 nm priced at 203 kJ mol⁻¹ per mole of photons, and the 10⁻⁸ s fluorescence canon it feeds', svg: fphys11S(680, 330, 'The sodium glow walk ledger: three stacked boxes reading 589 nanometres measured, the photon price 203 kilojoules per mole, and the fluorescence canon 10 to the minus 8 seconds, linked by arrows, ending in a teal verdict box', [
      t11s(340, 24, 'the sodium glow walk — one yellow photon, priced and timed', 14.5, f11S.ink, 'middle', '700'),
      b11s(40, 44, 600, 46, f11S.white, f11S.sep, 6),
      t11s(340, 64, 'the colour: λ = 589 nm — sodium’s stubborn yellow line', 12.5, f11S.ink, 'middle', '700'),
      t11s(340, 81, 'one wavelength, one colour, one coin', 11, f11S.tealInk, 'middle'),
      a11s(340, 92, 340, 106, f11S.amber, 2),
      b11s(40, 108, 600, 46, f11S.white, f11S.sep, 6),
      t11s(340, 128, 'the price: 203 kJ mol⁻¹ per mole of these photons', 12.5, f11S.ink, 'middle', '700'),
      t11s(340, 145, 'the streetlight anchor from chapter 10, revisited', 11, f11S.tealInk, 'middle'),
      a11s(340, 156, 340, 170, f11S.amber, 2),
      b11s(40, 172, 600, 46, f11S.white, f11S.sep, 6),
      t11s(340, 192, 'the clock: a fluorescent glow speaks after ~10⁻⁸ s', 12.5, f11S.ink, 'middle', '700'),
      t11s(340, 209, 'the canon lifetime of the fast register', 11, f11S.tealInk, 'middle'),
      a11s(340, 220, 340, 234, f11S.amber, 2),
      b11s(40, 236, 600, 48, f11S.panel, f11S.teal, 6),
      t11s(340, 256, 'verdict: priced at 203 kJ mol⁻¹, timed at 10⁻⁸ s — the fast glow', 12.5, f11S.ink, 'middle', '700'),
      t11s(340, 274, 'the same lamp that lit chapter 10 now sets the speed of chapter 11', 11, f11S.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The sodium walk ties this lesson back to the streetlight you already priced. A sodium photon has a wavelength of 589 nm, and a mole of those photons carries 203 kJ mol⁻¹. When sodium’s excited atoms give that light back, they do it in the fast register: about 10⁻⁸ seconds after absorbing. So the yellow lamp above your head is a fluorescence-class machine. It glows while the electricity feeds it, and it stops the instant the feed stops. There is no afterglow in a sodium lamp. The walk in the figure shows the two numbers side by side — the price and the clock — because a full description of any glow needs both. How rich is the coin, and how long does the molecule hold it before spending it?' },
    { kind: 'heading', text: 'Kasha’s Rule: The Lowest State Speaks' },
    { kind: 'para', text: 'One more law completes the staircase, and it is beautifully simple. Suppose a molecule absorbs a very rich photon and climbs higher than S₁ — to S₂ or S₃, landings above our diagram’s first floor. What happens next? You might guess it could glow straight down from that high landing, releasing a richer photon. Almost never. The molecule tumbles down the small steps between the higher singlets in a process called internal conversion, arriving at S₁ in a few trillionths of a second. Only then does it glow. The observation that emission always happens from the lowest excited singlet is called Kasha’s rule, named after the spectroscopist Michael Kasha.' },
    { kind: 'para', text: 'Kasha’s rule explains a quiet surprise. The colour of a molecule’s fluorescence does not depend on the colour of the light you shone on it. Shine rich ultraviolet on a dye, or gentler blue — either way the molecule slides down to S₁ first and speaks from there. The extra energy of the richer photon is simply lost as heat during the tumble. The rule is the reason fluorescent dyes have one dependable colour. It is also the reason the Jablonski diagram only needs to draw S₁ as the speaking landing: every higher floor funnels down to it before a single photon is emitted.' },
    { kind: 'callout', tone: 'insight', title: 'Why the rule buys the chemist simplicity', text: 'Kasha’s rule is a gift to anyone who uses glowing molecules as tools. Because emission always leaves from S₁, the glow colour is a fixed property of the molecule — the gap between S₁ and S₀ — and not a report on whatever lamp happened to excite it. A dye glows the same colour in a test tube, in a beaker, or inside a living cell, as long as its structure is unchanged. That constancy is what makes fluorescent dyes trustworthy labels: the colour you see identifies the molecule you attached them to, whatever the illumination.' },
    { kind: 'para', text: 'Pause on the fork for a moment, because it is the most practical idea on the whole staircase. A molecule standing on S₁ has two honest exits: the straight drop that fluoresces, and the sideways step through the ISC door that leads to the triplet’s patience. Which exit wins is not decided by luck alone. It depends on the molecule’s shape, on the atoms hanging off its frame, on the temperature, and on the company it keeps in solution. Two molecules that look almost identical can behave like different creatures — one flashes, one glows. That is why chemists who design glowing materials spend their effort exactly at this fork, nudging molecules toward the fast door or the slow one on purpose.' },
    { kind: 'figure', caption: 'the two registers side by side: the fast glow that stops with the lamp against the slow afterglow that keeps going', svg: fphys11S(680, 340, 'The two-register verdict: a left panel titled fluorescence the fast glow showing a lamp bar and a glow bar of the same length with the note that the glow stops when the lamp stops, and a right panel titled phosphorescence the slow afterglow showing a lamp bar and a long fading tail with the note that the glow outlives the lamp', [
      t11s(340, 24, 'two registers of glow — set them side by side', 14.5, f11S.ink, 'middle', '700'),
      b11s(40, 44, 295, 236, f11S.white, f11S.sep, 8),
      t11s(187, 68, 'fluorescence — the fast glow', 12.5, f11S.red, 'middle', '700'),
      t11s(187, 88, 'lamp on', 11, f11S.ink, 'start'),
      b11s(70, 96, 130, 16, f11S.panel2, f11S.amber, 4),
      t11s(187, 118, 'glow', 11, f11S.ink, 'start'),
      b11s(70, 126, 130, 16, f11S.panel, f11S.red, 4),
      t11s(187, 158, 'the glow bar matches the lamp bar —', 11, f11S.ink, 'middle'),
      t11s(187, 174, 'switch the lamp off and the glow is gone', 11, f11S.ink, 'middle'),
      b11s(60, 196, 255, 60, f11S.panel, f11S.red, 6),
      t11s(187, 218, 'verdict: a 10⁻⁸ s glow dies with its lamp', 11.5, f11S.ink, 'middle', '700'),
      t11s(187, 236, 'no afterglow, no patience, no glow stars', 10.5, f11S.tealInk, 'middle'),
      b11s(345, 44, 295, 236, f11S.white, f11S.sep, 8),
      t11s(492, 68, 'phosphorescence — the slow afterglow', 12.5, f11S.tealInk, 'middle', '700'),
      t11s(492, 88, 'lamp on', 11, f11S.ink, 'start'),
      b11s(375, 96, 130, 16, f11S.panel2, f11S.amber, 4),
      t11s(492, 118, 'glow', 11, f11S.ink, 'start'),
      b11s(375, 126, 130, 16, f11S.panel, f11S.teal, 4),
      b11s(505, 126, 60, 16, f11S.faint, f11S.teal, 4),
      b11s(565, 126, 60, 16, '#d1fae5', f11S.teal, 4),
      t11s(492, 158, 'the glow bar runs on after the lamp —', 11, f11S.ink, 'middle'),
      t11s(492, 174, 'a fading tail the eye can watch', 11, f11S.ink, 'middle'),
      b11s(365, 196, 255, 60, f11S.panel, f11S.teal, 6),
      t11s(492, 218, 'verdict: a 10⁻⁴–10⁻¹ s glow outlives its lamp', 11.5, f11S.ink, 'middle', '700'),
      t11s(492, 236, 'the patience of the triplet shelf at work', 10.5, f11S.tealInk, 'middle'),
      b11s(40, 292, 600, 42, f11S.panel, f11S.amber, 8),
      t11s(340, 310, 'one staircase, two exits: the spin-allowed door is fast, the spin-forbidden door is slow', 12, f11S.ink, 'middle', '700'),
      t11s(340, 328, 'every glow you will ever meet picks one of these two registers', 11, f11S.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The verdict figure is the takeaway you should carry out of this lesson. Two panels, two bars each. On the left, the fluorescent register: the lamp bar and the glow bar have exactly the same length, because the glow lives only while the pump is on. On the right, the phosphorescent register: the lamp bar is short, but the glow bar stretches past it in a fading tail, because the triplet shelf keeps handing out photons long after the energy supply has stopped. When you meet a glowing object anywhere — a highlighter, a glow star, a watch dial, a protein tag in a biology lab — your first question can now be a very good one. Which register is this? Does it die with the lamp, or does it outlive it?' },
    { kind: 'para', text: 'Take that question into the toy drawer. The glow stars on the ceiling are phosphors — materials built to trap energy in long-lived excited states and release it as visible light over seconds. The plastic around them is rigid, and that rigidity matters: a triplet that is held still cannot leak its energy through motion, so it must wait for the slow photon door. Warm the room or let the plastic soften, and the afterglow shortens. Nothing about the chemistry changes — the staircase stays the same — only the patience of the waiting crowd changes. You now know enough to predict which way a material will behave before you switch off the lamp.' },
    { kind: 'para', text: 'And take the question into the street too. The sodium lamp above the road is the opposite machine: a fast-register light source with no afterglow at all. When the power fails, the street goes dark in the same instant, because sodium’s excited atoms speak from a singlet landing with a canon wait of 10⁻⁸ seconds. A glow star and a streetlight therefore make a perfect contrasting pair for your memory. Both convert electricity or stored light into photons. Both obey the same Jablonski diagram. Yet one answers the question with a straight drop and the other with a patient detour through the triplet — and that single difference in path is everything you can see.' },
    { kind: 'heading', text: 'The Decay-Count Walk: Ten Million in One' },
    { kind: 'para', text: 'Time for the arithmetic that makes the ratio vivid. Take one phosphorescence lifetime at its longest, 10⁻¹ seconds — a tenth of a second, the patience of a glow star. Now take one fluorescent lifetime at the canon, 10⁻⁸ seconds. How many fluorescent lifetimes fit inside that single phosphorescent wait? Divide: 10⁻¹ ÷ 10⁻⁸ = 10⁷. Ten million. In the time one triplet molecule spends waiting for its forbidden door, a singlet molecule could absorb, glow, rest, and glow again ten million times. The two registers are not neighbours on the clock. They live in different countries.' },
    { kind: 'para', text: 'Let the walk sink in with a picture. Imagine a fluorescent molecule as a child on a swing, pushed once every ten nanoseconds — an impossibly fast rhythm, ten million swings to the triplet’s single slow step. Now imagine the triplet as the same child stuck at the top of the slide, waiting for a turn that comes once in a tenth of a second. The playground has two speeds, and both are honest. The next table gathers every clock the lesson has named, so you can see the whole register at once before you work the exercises.' },
    { kind: 'para', text: 'Count the playground out loud once, because the number deserves it. In one tenth of a second — a single tick of the triplet’s slow clock — a singlet molecule on its swing would have been pushed ten million times. If each swing were one second long instead, the singlet would need about four months to fit all ten million pushes into the triplet’s one tick. That is the size of the gap between the two registers. It is not a difference of degree, like walking versus jogging. It is a difference of kind, like a hummingbird’s wing beside a drifting cloud.' },
    { kind: 'para', text: 'Here is a three-question checklist you can carry to any glowing object. First, does the glow stop when the lamp stops? If yes, it is speaking from the fast register, and its molecules never reach the triplet. Second, if the glow lingers, how long? A fade over seconds means a triplet crowd is slowly emptying, and the material contains something that traps spins. Third, what colour is the glow compared with the lamp? If the glow is redder than the light that charged it, some energy was lost on the staircase before emission — exactly what the vibrational relaxation squiggle predicts. Three questions, one diagram, and the whole glowing world becomes readable.' },
    { kind: 'table', caption: 'the Jablonski register — every move on the staircase with its pinned timescale', head: ['move on the staircase', 'timescale', 'what the molecule is doing'], rows: [
      ['absorption', '10⁻¹⁵ s', 'climbing from S₀ to S₁ — the fastest event in the register'],
      ['vibrational relaxation', '10⁻¹⁴ to 10⁻¹¹ s', 'shedding the landing shiver as tiny heat'],
      ['fluorescence', '10⁻⁹ to 10⁻⁷ s (canon 10⁻⁸ s)', 'the spin-allowed fast glow, S₁ straight down to S₀'],
      ['intersystem crossing (ISC)', '10⁻⁸ to 10⁻³ s', 'the spin-flip door, stepping from S₁ across to T₁'],
      ['phosphorescence', '10⁻⁴ to 10⁻¹ s', 'the spin-forbidden slow glow, T₁ down to S₀ — the afterglow'],
    ] },
    { kind: 'para', text: 'Read the table as five sentences. The climb is instant. The settling shiver is quick. The fast glow waits ten nanoseconds. The door to the triplet is a medium walk. The slow glow can wait a tenth of a second. Notice the honest overlaps in the middle rows: intersystem crossing begins around the same time fluorescence would have spoken, which is exactly the fork in the molecule’s road. On S₁ the molecule stands at a fork. One path drops straight down in a fast glow. The other flips a spin and walks into patience. Which path wins depends on the molecule — its structure, its surroundings, its temperature — and that is what the exercises let you explore.' },
    { kind: 'para', text: 'Keep the five rows in your pocket as a tool, not a poem. When an exam question hands you a glowing substance and asks what kind of glow it is, you now have a full procedure. Ask when the glow stops. Ask what charged it. Ask how its colour compares with the charger. Then place the substance on the staircase: a straight dropper lives in the fast rows, a patient glower lives in the slow rows, and a substance that does both is simply a mixture of two crowds. The table is not there to be memorised. It is there to be used, question by question, glow by glow.' },
    { kind: 'terms', items: [
      { term: 'Jablonski diagram', def: 'the energy-level map of an excited molecule — S₀, S₁ and T₁ with every move drawn as an arrow labelled with its timescale.' },
      { term: 'singlet state (S₀, S₁)', def: 'a state with paired electron spins; S₀ is the ground floor, S₁ the first excited landing where absorption leaves the molecule.' },
      { term: 'triplet state (T₁)', def: 'a state with flipped spins, both pointing the same way; it sits between S₀ and S₁ and lives about 10⁴ times longer than the singlet.' },
      { term: 'fluorescence', def: 'the spin-allowed fast glow from S₁ to S₀, lifetime 10⁻⁹ to 10⁻⁷ s with the 10⁻⁸ s canon — the glow that stops when the lamp stops.' },
      { term: 'phosphorescence', def: 'the spin-forbidden slow glow from T₁ to S₀, lifetime 10⁻⁴ to 10⁻¹ s — the afterglow that keeps shining in the dark.' },
      { term: 'intersystem crossing (ISC)', def: 'the spin-flip move from S₁ to T₁ taking 10⁻⁸ to 10⁻³ s — the door into the triplet’s patience.' },
      { term: 'vibrational relaxation', def: 'the quick leak of the landing shiver into heat, 10⁻¹⁴ to 10⁻¹¹ s, before any glow speaks.' },
      { term: 'Kasha’s rule', def: 'the observation that emission always speaks from the lowest excited singlet S₁, because higher singlets tumble down by internal conversion first.' },
    ] },
    { kind: 'exercises', title: 'Climb the staircase', sets: [
      { level: 'L3', questions: [
        { q: 'A plastic glow star on a ceiling fades over about 10⁻¹ s — the phosphorescence register. A fluorescent dye in a highlighter glows for about 10⁻⁸ s after each photon arrives — the canon register. How many fluorescent lifetimes fit inside one phosphorescence lifetime? Show the division and say what the answer tells you about the two clocks.',
          solution: 'Sol. Write both clocks as powers of ten: the slow glow waits 10⁻¹ s and the fast glow waits 10⁻⁸ s. Now, divide the slow wait by the fast wait: 10⁻¹ ÷ 10⁻⁸ = 10⁻¹⁻⁽⁻⁸⁾ = 10⁷. So, read the ratio in plain words: ten million fast glows fit into one slow wait. Hence, in the time one triplet molecule waits for its forbidden door, a singlet molecule could glow ten million times — the registers are not neighbours on the clock.',
          answer: '10⁻¹ ÷ 10⁻⁸ = 10⁷ — one phosphorescence lifetime holds about ten million fluorescent lifetimes',
          figures: [{ caption: 'the decay-count walk: one phosphorescence lifetime divided by one fluorescent lifetime lands the 10⁷ ratio.', svg: fphys11S(640, 310, 'The decay-count walk ledger: a box for one phosphorescence lifetime 10 to the minus 1 seconds, a box for one fluorescent lifetime 10 to the minus 8 seconds, a division box reading 10 to the minus 1 divided by 10 to the minus 8 equals 10 to the 7, and a teal verdict that the slow register outlives the fast one ten million times over', [
            t11s(320, 24, 'the decay-count walk — two clocks, one ratio', 14.5, f11S.ink, 'middle', '700'),
            b11s(40, 44, 560, 44, f11S.white, f11S.sep, 6),
            t11s(320, 64, 'the slow clock: one phosphorescence lifetime = 10⁻¹ s', 12, f11S.ink, 'middle', '700'),
            t11s(320, 80, 'the patience of the triplet shelf', 11, f11S.tealInk, 'middle'),
            a11s(320, 90, 320, 104, f11S.amber, 2),
            b11s(40, 106, 560, 44, f11S.white, f11S.sep, 6),
            t11s(320, 126, 'the fast clock: one fluorescent lifetime = 10⁻⁸ s', 12, f11S.ink, 'middle', '700'),
            t11s(320, 142, 'the canon of the singlet register', 11, f11S.tealInk, 'middle'),
            a11s(320, 152, 320, 166, f11S.amber, 2),
            b11s(40, 168, 560, 44, f11S.white, f11S.sep, 6),
            t11s(320, 188, 'the division: 10⁻¹ ÷ 10⁻⁸ = 10⁷', 12, f11S.ink, 'middle', '700'),
            t11s(320, 204, 'subtract the exponents: −1 − (−8) = 7', 11, f11S.tealInk, 'middle'),
            a11s(320, 214, 320, 228, f11S.amber, 2),
            b11s(40, 230, 560, 48, f11S.panel, f11S.teal, 6),
            t11s(320, 250, 'verdict: ten million fast glows inside one slow wait', 12, f11S.ink, 'middle', '700'),
            t11s(320, 268, 'the registers live in different countries of the clock', 11, f11S.tealInk, 'middle'),
          ]) }] },
        { q: 'Order the five moves of the Jablonski staircase by when they start, fastest first: absorption, vibrational relaxation, fluorescence, intersystem crossing and phosphorescence. Use the timescales to justify your order, and name the one pair whose windows overlap.',
          solution: 'Sol. Set out the five windows: absorption 10⁻¹⁵ s, vibrational relaxation 10⁻¹⁴ to 10⁻¹¹ s, fluorescence 10⁻⁹ to 10⁻⁷ s, intersystem crossing 10⁻⁸ to 10⁻³ s, phosphorescence 10⁻⁴ to 10⁻¹ s. Now, order them by their opening times: absorption first at 10⁻¹⁵, then vibrational relaxation opening at 10⁻¹⁴, then fluorescence opening at 10⁻⁹, then intersystem crossing opening at 10⁻⁸, then phosphorescence opening at 10⁻⁴. So, spot the overlap: the ISC window (10⁻⁸ to 10⁻³) opens inside the fluorescence window (10⁻⁹ to 10⁻⁷) — the two processes compete for the same molecule at the same moment. Hence, the order is absorption, vibrational relaxation, fluorescence, ISC, phosphorescence, with fluorescence and ISC racing each other on S₁.',
          answer: 'absorption (10⁻¹⁵ s) → vibrational relaxation (10⁻¹⁴ s) → fluorescence (10⁻⁹ s) → ISC (10⁻⁸ s) → phosphorescence (10⁻⁴ s); the fluorescence and ISC windows overlap — the S₁ fork' },
        { q: 'The triplet state T₁ lives about 10⁴ times longer than the excited singlet S₁. A singlet waits about 10⁻⁸ s before it fluoresces. How long does a triplet wait before it phosphoresces, and where does that wait sit inside the phosphorescence band of 10⁻⁴ to 10⁻¹ s?',
          solution: 'Sol. Take the singlet’s wait as the base: 10⁻⁸ s. Now, apply the lifetime ratio: the triplet waits 10⁴ times longer, so 10⁻⁸ × 10⁴ = 10⁻⁴ s. So, place the answer on the band: the phosphorescence register runs from 10⁻⁴ to 10⁻¹ s, and 10⁻⁴ s is exactly its short edge — the fastest a phosphorescent glow can honestly speak. Hence, a triplet that waits the singlet’s 10⁻⁸ s stretched ten thousand times lands at the quick end of the afterglow band, about a tenth of a thousandth of a second.',
          answer: '10⁻⁸ × 10⁴ = 10⁻⁴ s — the short edge of the 10⁻⁴ to 10⁻¹ s phosphorescence band' },
      ] },
      { level: 'L4', questions: [
        { q: 'A dye molecule absorbs a photon and lands on a high singlet above S₁. Explain, using Kasha’s rule, why the colour it glows does not depend on how rich the absorbed photon was — and say what happens to the extra energy of a richer photon.',
          solution: 'Sol. State the rule first: Kasha’s rule says emission always speaks from the lowest excited singlet S₁, because higher singlets tumble down to S₁ by internal conversion before anything else can happen. Now, apply it to the rich photon: a molecule lifted to S₂ or S₃ does not glow from there; it slides down the small steps to S₁ in a few trillionths of a second. So, follow the energy: the extra energy of the richer photon — the gap between the high landing and S₁ — is shed as heat during the tumble. Hence, the glow colour is fixed by the S₁-to-S₀ gap no matter what lifted the molecule, which is why fluorescent dyes keep one dependable colour under any lamp.',
          answer: 'Kasha’s rule funnels every higher singlet down to S₁ before emission; the extra energy of a richer photon is lost as heat, so the glow colour is set by the S₁ → S₀ gap alone',
          figures: [{ caption: 'the triplet door: the S₁ shelf, the ISC spin-flip step down to T₁, and the slow forbidden squiggle home.', svg: fphys11S(640, 330, 'The triplet door diagram: the S1 first excited singlet shelf drawn as a high horizontal line, an arrow labelled intersystem crossing dropping to the T1 triplet shelf below it, a lazy squiggle arrow from T1 down to the S0 baseline labelled phosphorescence, with the door time 10 to the minus 8 to 10 to the minus 3 seconds and the glow time 10 to the minus 4 to 10 to the minus 1 seconds written beside their arrows', [
            t11s(320, 24, 'the triplet door — patience in three moves', 14, f11S.ink, 'middle', '700'),
            l11s(120, 90, 520, 90, f11S.ink, 2.4),
            t11s(126, 76, 'S₁ — the excited singlet', 12, f11S.ink, 'start', '700'),
            l11s(180, 190, 520, 190, f11S.tealInk, 2.4),
            t11s(186, 176, 'T₁ — the triplet shelf', 12, f11S.tealInk, 'start', '700'),
            l11s(120, 290, 520, 290, f11S.ink, 2.4),
            t11s(126, 276, 'S₀ — the ground floor', 12, f11S.ink, 'start', '700'),
            a11s(300, 94, 300, 186, f11S.tealInk, 2.2),
            t11s(310, 138, 'ISC — the spin-flip door', 11.5, f11S.tealInk, 'start', '700'),
            t11s(310, 154, '10⁻⁸–10⁻³ s', 11, f11S.tealInk, 'start'),
            `<path d="M 420 194 q 9 12 0 24 q -9 12 0 24 q 9 12 0 24 q -9 12 0 24" stroke="${f11S.teal}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
            t11s(436, 246, 'phosphorescence — the slow way home', 11.5, f11S.teal, 'start', '700'),
            t11s(436, 262, '10⁻⁴–10⁻¹ s', 11, f11S.teal, 'start'),
            b11s(40, 302, 560, 0.1, f11S.panel, f11S.panel, 0),
            t11s(320, 322, 'the door opens sideways, the glow leaves slowly — that is the whole triplet story', 11.5, f11S.tealInk, 'middle', '700'),
          ]) }] },
        { q: 'In one full second, how many times could one fluorescent molecule complete its absorb-and-glow cycle at the 10⁻⁸ s canon? How many phosphorescent cycles at 10⁻¹ s fit in the same second? Give both counts and the factor between them.',
          solution: 'Sol. Count the fast cycles first: one second holds 1 ÷ 10⁻⁸ = 10⁸ fluorescent cycles — a hundred million absorb-and-glow repeats. Now, count the slow ones: one second holds 1 ÷ 10⁻¹ = 10 phosphorescent cycles — ten patient repeats. So, take the factor between the counts: 10⁸ ÷ 10 = 10⁷, the same ten-million ratio the decay-count walk gave. Hence, in one second a singlet could glow a hundred million times while a triplet manages ten — the clock’s two countries, counted out loud.',
          answer: '10⁸ fluorescent cycles against 10 phosphorescent cycles in one second — a factor of 10⁷' },
        { q: 'The climb from S₀ to S₁ takes 10⁻¹⁵ s. The fluorescence canon glow speaks at 10⁻⁸ s. By what factor is the climb faster than the glow, and why does the molecule’s atoms-barely-move picture of absorption follow from that factor?',
          solution: 'Sol. Write both clocks: the climb 10⁻¹⁵ s and the glow 10⁻⁸ s. Now, divide the glow’s wait by the climb’s: 10⁻⁸ ÷ 10⁻¹⁵ = 10⁷. So, read the factor in plain words: the electron arrives upstairs ten million times sooner than the glow leaves. Hence, during the climb the atoms have no time to shift — the nucleus is a heavy thing that moves on the glow’s clock, not the electron’s — which is exactly why absorption is drawn as a pure vertical jump on the Jablonski diagram.',
          answer: '10⁻⁸ ÷ 10⁻¹⁵ = 10⁷ — the climb is ten million times faster than the glow, so the atoms stand still while the electron jumps' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'Which move on the Jablonski staircase is the fastest of all?',
        options: ['absorption, at about 10⁻¹⁵ s', 'fluorescence, at about 10⁻⁸ s', 'intersystem crossing, at about 10⁻⁸ to 10⁻³ s', 'vibrational relaxation, at about 10⁻¹⁴ to 10⁻¹¹ s', 'phosphorescence, at about 10⁻⁴ to 10⁻¹ s'],
        answer: 0,
        explain: 'The register pins absorption at 10⁻¹⁵ s — a femtosecond, the fastest event in the whole chapter, option A. Option B is the fluorescence canon, ten million times slower. Option C is the spin-flip door, a medium walk. Option D is the settling shiver, quick but still ten to a thousand times slower than the climb. Option E is the slow afterglow, the most patient move of all — the glow stars’ register, not the lift.' },
      { q: 'The canon lifetime of fluorescence — the number the whole register uses — is',
        options: ['10⁻¹⁵ s', '10⁻⁴ s', '10⁻⁸ s', '10⁻¹ s', '10⁻³ s'],
        answer: 2,
        explain: 'The canon is 10⁻⁸ s, ten nanoseconds, option C — the wait a singlet typically takes before breathing out its photon. Option A is the absorption climb, not a glow. Option B sits inside the phosphorescence band, the triplet’s patience. Option D is the slowest edge of the afterglow register. Option E is the top of the ISC window, the door’s timing rather than any glow’s.' },
      { q: 'Why is phosphorescence so much slower than fluorescence?',
        options: ['the triplet sits higher in energy than S₁, so the photon is richer', 'phosphorescence needs two photons to happen', 'the triplet has no energy to give away', 'the glow must travel through the plastic of the glow star', 'the T₁ → S₀ jump is spin-forbidden, so the molecule must wait for a rare door — 10⁻⁴ to 10⁻¹ s'],
        answer: 4,
        explain: 'The honest reason is option E: the triplet’s return to the singlet ground state flips a spin back, and spin-forbidden transitions are wildly unlikely — the molecule waits 10⁻⁴ to 10⁻¹ s for the rare door. Option A invents a higher landing; T₁ actually sits below S₁. Option B invents a two-photon law that belongs to no register here. Option C is backwards — the triplet carries plenty of energy, it simply cannot spend it quickly. Option D blames the toy’s plastic, but the patience lives in the molecule, not the material around it.' },
      { q: 'Kasha’s rule says that a molecule glowing from a high singlet will',
        options: ['emit a richer photon than the one it absorbed', 'glow in a colour that depends on the lamp used', 'never glow at all from a high singlet', 'first tumble down to S₁ by internal conversion, then glow from there', 'store the extra energy permanently as heat'],
        answer: 4,
        explain: 'Kasha’s rule is option D: higher singlets relax by internal conversion to S₁ within trillionths of a second, and every photon is emitted from that lowest excited singlet — the extra energy is shed as heat on the way down. Option A denies the rule outright. Option B contradicts the rule’s best-known consequence: the glow colour is fixed by the S₁ → S₀ gap whatever the lamp. Option C overstates the case — the molecule does glow, just never from the high landing. Option E says permanently, but the heat is simply lost to the surroundings, not stored.' },
      { q: 'In one phosphorescence lifetime (10⁻¹ s), how many fluorescent lifetimes (10⁻⁸ s) fit?',
        options: ['about one hundred', 'about one thousand', 'about ten thousand', 'about ten million', 'about one hundred billion'],
        answer: 3,
        explain: 'Divide the waits: 10⁻¹ ÷ 10⁻⁸ = 10⁷, ten million, option D — the decay-count walk of this lesson. Option A and option B underestimate the ratio by four and three powers of ten. Option C lands on the triplet-to-singlet lifetime ratio 10⁴, a different pinned number — that one compares the two states, not the two full lifetimes. Option E overshoots into the absorption-scale ratios; ten million is the honest count.' },
    ] },
  ],
}

export const lessonFphys1104: Lesson = {
  id: 'pchem-atmospheric-preview',
  number: '11.4',
  title: 'The Atmospheric Preview',
  concepts: [
    'the ozone shield: the layer of O₃ that drinks 97-99% of the Sun\u2019s 200-315 nm ultraviolet, absorbing hardest near 250 nm inside its 200-310 nm shield band',
    'the oxygen gate: only photons under 242 nm — priced at 494.4 kJ mol⁻¹ per mole — can split the O=O bond worth about 498 kJ mol⁻¹; at longer wavelengths the bond survives',
    'the Chapman cycle (Sydney Chapman, 1930): four steps — O₂ + hν → 2 O·; O· + O₂ + A → O₃ + A; O₃ + hν → O₂ + O·; O₃ + O· → 2 O₂ — a circle that builds and spends the shield forever',
    'the third body A: any molecule standing nearby that carries away the heat released when ozone forms, letting step 2 close its books',
    'the ultraviolet census: UV-C 100-280 nm (all blocked), UV-B 280-315 nm (mostly blocked), UV-A 315-400 nm (reaches the ground)',
    'the Dobson watch: the ozone-hole threshold reads 220 Dobson Units on NASA\u2019s Ozone Watch, and the sun-shield ratio prices a 300 nm photon at 2.0× a 600 nm photon',
    'the preview frame: photochemistry builds the shield — this lesson opens the door, and the environmental-chemistry book owns the full atmosphere register later',
  ],
  objectives: [
    'State the oxygen photolysis gate — light under 242 nm — and price the gate photon at 494.4 kJ mol⁻¹ per mole against the O=O bond\u2019s roughly 498 kJ mol⁻¹.',
    'Recite the four Chapman steps in order, name the third body A, and say which steps build ozone and which steps spend it.',
    'Read the ultraviolet census — UV-C 100-280 nm, UV-B 280-315 nm, UV-A 315-400 nm — and place each band against the shield band of 200-310 nm.',
    'Run the sun-shield ratio walk: 399.2 kJ mol⁻¹ at 300 nm against 199.6 kJ mol⁻¹ at 600 nm, landing the 2.0× verdict.',
    'Quote the ozone-hole threshold — 220 Dobson Units, NASA Ozone Watch — and frame this lesson honestly as a preview of the environmental-chemistry register.',
  ],
  prerequisites: ['pchem-jablonski-read'],
  sources: ['wiki-ozone-oxygen-cycle', 'libretexts-chem315-ozone', 'nasa-ozonewatch-hole'],
  blocks: [
    { kind: 'para', text: 'Go outside on a clear day and look up. The sky looks calm. It is not. A storm of light is falling on you right now, and part of that storm is ultraviolet — the rich, burning family of light you priced in chapter 10. Ultraviolet photons carry bond-breaking money. So why are you still standing there? Something above your head is drinking the worst of it before it touches you. That something is not a wall. It is not a force field. It is a molecule. The molecule is called ozone, and this lesson is its story. Better still: the shield over your head is built by the very light it stops. Sunlight makes the sunscreen. By the end of this lesson you will know how that impossible loop works, step by step, and you will hold every number on its ledger.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-11-4-sky.webp', alt: 'a vast clear sky above a snow-capped mountain range, the deep zenith fading to pale turquoise at the horizon with thin cirrus wisps drifting high', caption: 'the sky as a working instrument — the sunlight falling through it is busy building the shield that drinks the harshest of it.' },
    { kind: 'para', text: 'The photograph shows the shield doing its quiet work. The sky in it looks peaceful from the ground, but the camera is really photographing a filter. Above that snow line sits a layer of air that takes out photons fast enough to unfasten the molecules of your skin. Nothing in the picture announces the drama. That is how a good shield behaves. You only notice it when it fails — and the failure has a name and a number, which we will meet before the end.' },
    { kind: 'para', text: 'One honest word about the shape of this lesson before we start. This is a preview. The atmospheric chemists keep the full register — winds, seasons, the chemistry of an entire ocean of air — and the environmental-chemistry book in this library owns that register. What belongs to physical chemistry is the photochemistry: which photon splits which bond, at what price, and with what bookkeeping. That is the part you already own the tools for. You priced photons in chapter 10. You learned what absorption means in this chapter\u2019s first seat. Now we spend those coins in the sky, and the sky turns out to be the largest photochemistry laboratory on Earth.' },
    { kind: 'heading', text: 'A Sunscreen Made of Sunlight' },
    { kind: 'para', text: 'Think of the beach first. You smear on sunscreen, and the cream absorbs the burning light before your skin does. The planet wears sunscreen too. Ours is not a lotion. Ours is a gas. High above your head floats ozone — oxygen\u2019s restless cousin, three oxygen atoms holding hands instead of the usual two, written O₃. Do not confuse it with the oxygen you breathe, which is the two-atom pair, written O₂. Same element, different handshake, and the handshake changes everything. The pair is shy about light. The triplet is a greedy drinker, and its greed is what keeps you alive.' },
    { kind: 'para', text: 'Here is the register\u2019s headline. The ozone layer absorbs 97-99% of the Sun\u2019s 200-315 nm ultraviolet — nearly all of the harshest light that reaches the top of the sky. It drinks hardest near 250 nm, and its drinking window runs from 200 to 310 nm. Sit with that number a moment. Out of every hundred burning photons that arrive in that band, only one to three slip through. The other ninety-seven or so die in a molecule. A gas thinner than a city commute does that, all day, every day, for free. The next question is the interesting one: how does a gas drink light? And the answer is the word this whole chapter has been building toward.' },
    { kind: 'para', text: 'The word is photolysis — the splitting of a molecule by absorbed light. You met absorption in the Jablonski lesson: a photon arrives, a molecule takes its energy, and the molecule jumps to an excited state. Usually the molecule then relaxes, glows, or shivers the energy away as heat. But when the absorbed coin is rich enough, something bolder happens. The molecule does not relax at all. It comes apart. The bond between two atoms cannot hold the deposited energy, and the pieces fly free. That is photolysis, and it is the working stroke of every step in the shield\u2019s engine. A photon is spent. A bond is unfastened. Two fragments drift apart, carrying the photon\u2019s money between them.' },
    { kind: 'para', text: 'Now for the beautiful part — the loop that gives this lesson its title. The shield is made by sunlight itself. The same ultraviolet that ozone drinks is the light that builds ozone in the first place. Split an oxygen pair with a harsh photon, and the loose fragments latch onto other pairs to make ozone. The ozone then drinks the softer ultraviolet and splits again, and the pieces tidy themselves back into ordinary oxygen. Sunlight runs the whole circle. No plug, no pump, no factory — just light, air, and the price list you already learned to read. To see the loop clearly you need it drawn, and the drawing has a name and a date.' },
    { kind: 'callout', tone: 'definition', title: 'The ozone shield, defined', text: 'The OZONE LAYER is the band of the stratosphere where ozone, O₃, absorbs the Sun\u2019s harshest ultraviolet; it takes in 97-99% of the 200-315 nm light that reaches it, with maximum absorption near 250 nm inside a shield band running from 200 to 310 nm. In five-year-old words: the sky wears sunscreen. The sunscreen is a gas with three holding hands instead of two, and it gulps down the burning light so your skin does not have to. It gulps almost all of it — leave a hundred burning light-packets at the top of the sky, and only one to three get through. The rest are spent tearing that gas apart, which sounds violent, and is — but the gas puts itself back together, so the gulping never runs out.' },
    { kind: 'heading', text: 'The Chapman Circle: Four Steps That Never Stop' },
    { kind: 'para', text: 'In 1930 a scientist named Sydney Chapman wrote the loop down. His register is called the Chapman cycle, and it is not a tank — it is a fountain. Ozone is not a stored treasure that the sky guards. It is a flow, made as fast as it is spent, the way a fountain keeps its shape while its water never stops moving. Four steps, one circle, and every atom that leaves one species enters another. Learn the four steps and you can read every ozone headline ever printed, because they are all footnotes to this circle.' },
    { kind: 'para', text: 'Step one is the gate. An oxygen pair meets a photon of light under 242 nm and splits: O₂ + hν → 2 O·. The hν is the chemist\u2019s shorthand for one photon — the energy coin itself. The dot after the O marks a radical — an atom with an unpaired electron, desperate to bond with something, anything, soon. Why under 242 nm? Because that wavelength is the price gate, and we will price it honestly in a few paragraphs. For now, hold the fact: ordinary light cannot open the oxygen pair. Only the harsh short coins can.' },
    { kind: 'para', text: 'Step two is the build. A loose oxygen atom bumps into an ordinary pair and sticks: O· + O₂ + A → O₃ + A. Read that A carefully, because it is the step\u2019s quiet hero. The A stands for any third body — any molecule standing nearby, nitrogen, oxygen, anything. Its whole job is to carry away the heat. Making ozone releases energy, and a newborn ozone holding all that energy would shake itself apart in the very next instant. The third body takes the heat and walks away, slightly warmer, and the ozone survives. No helper, no shield. It is like needing a friend to hold your change while you close a deal — the deal cannot close while your hands are full.' },
    { kind: 'para', text: 'Step three is the drinking. Ozone meets light in the 240-310 nm band and splits again: O₃ + hν → O₂ + O·. This step is the shield at work. The light it drinks is exactly the light that would otherwise reach the ground and unfasten your molecules. Notice the asymmetry, because it is the whole trick: oxygen needs light under 242 nm to split, but ozone splits at softer light, from 240 up to 310 nm. The shield can drink photons that are too poor to break oxygen. That is why the shield gets built and spent at different counters of the same bank.' },
    { kind: 'para', text: 'Step four is the tidy-up. A leftover ozone molecule meets a loose oxygen atom and both become ordinary pairs: O₃ + O· → 2 O₂. Nothing is wasted and nothing accumulates. The wheel closes, and the circle begins again with the next harsh photon. Draw the four steps as stations on a wheel and the lesson\u2019s first figure appears — the circle that every later number in this seat hangs from.' },
    { kind: 'figure', caption: 'the Chapman cycle as a turning circle: four labelled stations joined by arrows — oxygen split by light under 242 nm, ozone built with a third body carrying the heat away, ozone split again by light of 240-310 nm, and the cleanup that re-makes oxygen.', svg: fphys11T(680, 520, 'The Chapman cycle drawn as a wheel of four labelled stations joined by clockwise arrows: step one splits oxygen with light under 242 nanometres, step two builds ozone while a third body carries the heat away, step three splits ozone again with light of 240 to 310 nanometres, and step four closes the loop by rebuilding ordinary oxygen — with a note that Sydney Chapman published the cycle in 1930', [
      t11t(340, 24, 'the Chapman cycle — four steps, one turning wheel', 15, f11T.ink, 'middle', '700'),
      b11t(165, 46, 350, 64, f11T.white, f11T.sep, 8),
      b11t(177, 60, 26, 26, f11T.panel, f11T.amber, 13),
      t11tp(190, 78, '1', 12.5, f11T.ink, 'middle', '700'),
      t11t(215, 72, 'O₂ + hν (under 242 nm) → 2 O·', 12.5, f11T.ink, 'start', '700'),
      t11t(215, 90, 'sunlight splits the oxygen pair', 10.5, f11T.tealInk, 'start'),
      c11t(340, 250, 100, 'none', f11T.faint, 2),
      `<path d="M 357 152 A 100 100 0 0 1 438 233" stroke="${f11T.teal}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
      c11t(438, 233, 4.5, f11T.teal),
      `<path d="M 438 267 A 100 100 0 0 1 357 348" stroke="${f11T.teal}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
      c11t(357, 348, 4.5, f11T.teal),
      `<path d="M 323 348 A 100 100 0 0 1 242 267" stroke="${f11T.teal}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
      c11t(242, 267, 4.5, f11T.teal),
      `<path d="M 242 233 A 100 100 0 0 1 323 152" stroke="${f11T.teal}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
      c11t(323, 152, 4.5, f11T.teal),
      t11t(340, 246, 'the cycle turns —', 11, f11T.ink, 'middle', '700'),
      t11t(340, 264, 'made as fast as spent', 11, f11T.tealInk, 'middle'),
      t11t(340, 284, 'Sydney Chapman · 1930', 10.5, f11T.amber, 'middle', '700'),
      b11t(452, 217, 216, 66, f11T.white, f11T.sep, 8),
      t11t(470, 239, 'step 2 — the build', 10.5, f11T.amber, 'start', '700'),
      t11t(470, 257, 'O· + O₂ + A → O₃ + A', 12.5, f11T.ink, 'start', '700'),
      t11t(470, 275, 'A carries the heat away', 10.5, f11T.tealInk, 'start'),
      b11t(12, 217, 216, 66, f11T.white, f11T.sep, 8),
      t11t(30, 239, 'step 4 — the close', 10.5, f11T.amber, 'start', '700'),
      t11t(30, 257, 'O₃ + O· → 2 O₂', 12.5, f11T.ink, 'start', '700'),
      t11t(30, 275, 'the cleanup step', 10.5, f11T.tealInk, 'start'),
      b11t(165, 380, 350, 68, f11T.white, f11T.sep, 8),
      t11t(215, 402, 'step 3 — the drinking', 10.5, f11T.amber, 'start', '700'),
      t11t(215, 422, 'O₃ + hν (240-310 nm) → O₂ + O·', 12.5, f11T.ink, 'start', '700'),
      t11t(215, 440, 'ozone drinks the ultraviolet', 10.5, f11T.tealInk, 'start'),
      b11t(40, 464, 600, 48, f11T.panel, f11T.teal, 8),
      t11t(340, 484, 'the shield is photochemistry — ozone is built by the same light it drinks', 12, f11T.ink, 'middle', '700'),
      t11t(340, 504, 'four steps trade the atoms around, and none of them is ever lost', 10.5, f11T.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Read the wheel clockwise from the top. Step one splits oxygen with the harshest light. Step two builds ozone, with the third body A carrying off the heat. Step three lets ozone drink the softer ultraviolet and split — this is the shield\u2019s actual working stroke. Step four tidies the pieces back into the oxygen you breathe. Then the wheel turns again. The hub note is the sentence to keep: the cycle makes ozone as fast as it spends it. Nothing is stored. Nothing runs out. The wheel turns for as long as the Sun sends light, and the atoms simply go around and around, wearing different handshakes each lap.' },
    { kind: 'callout', tone: 'definition', title: 'The Chapman cycle, defined', text: 'The CHAPMAN CYCLE, published by Sydney Chapman in 1930, is the four-step photochemical loop that continuously builds and destroys stratospheric ozone: (1) O₂ + hν (under 242 nm) → 2 O·; (2) O· + O₂ + A → O₃ + A, where A is any third body carrying away the released heat; (3) O₃ + hν (240-310 nm) → O₂ + O·; and (4) O₃ + O· → 2 O₂. In five-year-old words: the sky runs a fountain, not a water tank. The Sun\u2019s short light cuts open an oxygen pair. The loose pieces stick onto other pairs and make ozone — but a helper has to carry the extra heat away, or the brand-new ozone falls straight back apart. Then softer sunlight cuts the ozone open again, and the leftover pieces tidy themselves back into plain oxygen. Round and round, all day, every day. The fountain is the tank.' },
    { kind: 'heading', text: 'The Ultraviolet Census: Three Bands, One Shield' },
    { kind: 'para', text: 'Ultraviolet is not one thing. The register sorts it into three bands, and the sorting matters because the shield treats each band differently. UV-C runs from 100 to 280 nm — the shortest, richest, most violent coins. UV-B runs from 280 to 315 nm — still burning money, the band your skin complains about. UV-A runs from 315 to 400 nm — the gentlest of the three, the edge of the visible rainbow. Learn the three names now, because every sunburn headline, every sunscreen bottle, and every ozone story you will ever read is really a statement about which of these three bands got through.' },
    { kind: 'para', text: 'Now set the shield against the census. The ozone drinking window runs from 200 to 310 nm. Lay that window over the bands and the verdict writes itself. UV-C sits entirely inside the window — every photon of it dies in the shield, and nothing under 280 nm reaches the ground. UV-B straddles the window\u2019s edge — most of it is drunk, but the window ends at 310 nm while the band runs to 315, so a thin leak survives. UV-A sits entirely outside the window — ozone barely touches it, and it arrives at the ground almost whole. One window, three fates. The next figure draws the arrangement on one ruler so you can see the geometry instead of memorizing it.' },
    { kind: 'figure', caption: 'the ultraviolet census from 100 to 400 nm: three bands with the shield band of 200-310 nm shaded above them, where ozone drinks 97-99% of the light.', svg: fphys11T(680, 380, 'The ultraviolet census as a ladder from 100 to 400 nanometres: three band segments labelled UV-C from 100 to 280 nanometres, UV-B from 280 to 315 and UV-A from 315 to 400, a shaded shield bar from 200 to 310 nanometres above them noting that ozone drinks 97 to 99 percent of that light, a marker for maximum absorption near 250 nanometres, and a verdict strip on what reaches the ground', [
      t11t(340, 22, 'the ultraviolet census — three bands, one shield', 15, f11T.ink, 'middle', '700'),
      t11t(350, 56, 'max absorption near 250 nm', 11, f11T.amber, 'middle', '700'),
      l11t(350, 66, 350, 116, f11T.amber, 1.8, '5 4'),
      b11t(260, 120, 198, 40, f11T.panel, f11T.teal, 6),
      t11t(359, 146, 'ozone drinks 97-99% of it', 12.5, f11T.ink, 'middle', '700'),
      t11t(470, 146, 'the shield band · 200-310 nm', 11.5, f11T.tealInk, 'start', '700'),
      l11t(260, 162, 260, 186, f11T.teal, 1.2, '4 3'),
      l11t(458, 162, 458, 186, f11T.teal, 1.2, '4 3'),
      b11t(80, 190, 324, 46, f11T.red, f11T.red, 4),
      t11t(242, 210, 'UV-C', 12.5, f11T.white, 'middle', '700'),
      t11t(242, 228, '100-280 nm', 10.5, f11T.white, 'middle'),
      b11t(404, 190, 63, 46, f11T.orange, f11T.orange, 4),
      t11t(435.5, 210, 'UV-B', 10.5, f11T.white, 'middle', '700'),
      t11t(435.5, 228, '280-315', 10.5, f11T.white, 'middle'),
      b11t(467, 190, 153, 46, f11T.teal, f11T.teal, 4),
      t11t(543.5, 210, 'UV-A', 12.5, f11T.white, 'middle', '700'),
      t11t(543.5, 228, '315-400 nm', 10.5, f11T.white, 'middle'),
      l11t(80, 246, 620, 246, f11T.ink, 1.5),
      l11t(80, 246, 80, 252, f11T.ink, 1.5), l11t(260, 246, 260, 252, f11T.ink, 1.5), l11t(404, 246, 404, 252, f11T.ink, 1.5), l11t(467, 246, 467, 252, f11T.ink, 1.5), l11t(620, 246, 620, 252, f11T.ink, 1.5),
      t11t(80, 266, '100', 10.5, f11T.ink, 'middle'), t11t(260, 266, '200', 10.5, f11T.ink, 'middle'), t11t(404, 266, '280', 10.5, f11T.ink, 'middle'), t11t(467, 266, '315', 10.5, f11T.ink, 'middle'), t11t(620, 266, '400', 10.5, f11T.ink, 'middle'),
      t11t(350, 288, 'wavelength λ (nm) — the ruler the whole lesson reads', 11, f11T.ink, 'middle'),
      b11t(40, 300, 600, 64, f11T.panel, f11T.amber, 8),
      t11t(340, 322, 'the verdict: under 280 nm, nothing reaches the ground', 12.5, f11T.ink, 'middle', '700'),
      t11t(340, 344, 'UV-B leaks a little, UV-A arrives whole — the census the ground actually receives', 11, f11T.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Read the ladder left to right, the way light gets poorer. The red block is UV-C — every photon inside it lands in the shield\u2019s window and dies there. The orange sliver is UV-B — mostly inside the window, but its last few nanometres poke past the 310 nm edge, and that poking past is the leak your sunscreen worries about. The long teal block is UV-A — outside the window altogether, riding down to the ground nearly untouched. The shaded bar above the bands is the shield itself: 200 to 310 nm, drinking 97-99% of what enters it, with its deepest gulp near 250 nm. The dashed marker pins that maximum. Geometry, not memory: once you can see where the window sits, you can predict what lands.' },
    { kind: 'heading', text: 'Why 242 Nanometres? The Price of the Oxygen Bond' },
    { kind: 'para', text: 'Back to the gate. Step one needs light under 242 nm — that number is the oxygen photolysis threshold, the wavelength below which a photon can split the O₂ pair. LibreTexts Chem 315 rounds the same cut to a friendlier phrase: shorter than about 240 nm. Both statements point at one price. A mole of photons at 242 nm banks 494.4 kJ mol⁻¹. And the O=O bond — the handshake the photon must break — costs about 498 kJ mol⁻¹ to pull apart. Set those two numbers side by side and the gate explains itself. At 242 nm the coin lands level with the bond\u2019s price, within a hair. At any longer wavelength the coin shrinks below the price, and the bond keeps its money.' },
    { kind: 'para', text: 'This is the honesty check the whole register rests on. The gate is not a wall that light bounces off. The gate is a price that light must outbid. Photons richer than the bond\u2019s cost can buy the break. Photons poorer than it cannot, and the oxygen pair rides on unbroken no matter how long the light shines. That is why the sky\u2019s filter is selective in exactly the way it is: the harsh short coins get spent splitting oxygen, the middle coins get spent splitting ozone, and the gentle long coins pass through both without paying for anything. Three counters, one bank, and the price list decides everything.' },
    { kind: 'para', text: 'And here is the asymmetry that makes the shield clever. Ozone\u2019s own bonds are looser than oxygen\u2019s, so ozone splits at softer light — the 240-310 nm window. Do the pricing at the window\u2019s heart: a 300 nm photon banks 399.2 kJ mol⁻¹ per mole. That is far too poor for the O=O pair, but it is plenty for ozone. So the shield can be built by light at one counter and spent by light at a cheaper counter. Even the maximum-absorption photon near 250 nm — worth 478.7 kJ mol⁻¹ per mole — is still under the oxygen gate. The sky runs a business where the raw material costs more than the product can resell for, and sunlight pays both bills. The next figure draws the three prices as bars against the bond\u2019s line.' },
    { kind: 'figure', caption: 'the price gate: photon coins of 494.4 (242 nm), 399.2 (300 nm) and 199.6 kJ mol⁻¹ (600 nm) against the dashed oxygen-bond line near 498 — only the gate coin comes level with the bond.', svg: fphys11T(680, 376, 'Bond survival bars on a 0 to 600 kilojoule per mole scale: a long teal bar for the photon price at the 242 nanometre gate reading 494.4, an amber bar for the 300 nanometre photon at 399.2, a short orange bar for the 600 nanometre photon at 199.6, and a dashed red line at about 498 kilojoules per mole marking the oxygen-oxygen bond that the gate coin lands level with', [
      t11t(340, 22, 'the price gate — can the photon buy the break?', 15, f11T.ink, 'middle', '700'),
      t11t(550, 58, 'the O=O bond ≈ 498 kJ mol⁻¹', 11, f11T.red, 'end', '700'),
      l11t(557.6, 66, 557.6, 258, f11T.red, 1.8, '6 4'),
      l11t(231.8, 70, 231.8, 258, f11T.faint, 1), l11t(313.6, 70, 313.6, 258, f11T.faint, 1), l11t(395.5, 70, 395.5, 258, f11T.faint, 1), l11t(477.3, 70, 477.3, 258, f11T.faint, 1),
      l11t(150, 70, 150, 258, f11T.ink, 1.8),
      t11t(142, 107, '242 nm — the gate', 11.5, f11T.ink, 'end', '700'),
      b11t(150, 90, 404.5, 24, f11T.teal, f11T.teal, 4),
      t11tp(546, 107, '494.4 kJ mol⁻¹', 11.5, f11T.white, 'end', '700'),
      t11t(142, 167, '300 nm — UV-B coin', 11.5, f11T.ink, 'end', '700'),
      b11t(150, 150, 326.6, 24, f11T.amber, f11T.amber, 4),
      t11tp(468, 167, '399.2 kJ mol⁻¹', 11.5, f11T.white, 'end', '700'),
      t11t(142, 227, '600 nm — visible coin', 11.5, f11T.ink, 'end', '700'),
      b11t(150, 210, 163.3, 24, f11T.orange, f11T.orange, 4),
      t11tp(305, 227, '199.6 kJ mol⁻¹', 11.5, f11T.white, 'end', '700'),
      t11t(160, 132, 'the gate coin lands level with the bond — a hair under', 10.5, f11T.red, 'start', '700'),
      t11t(150, 278, '0', 10.5, f11T.ink, 'middle'), t11t(231.8, 278, '100', 10.5, f11T.ink, 'middle'), t11t(313.6, 278, '200', 10.5, f11T.ink, 'middle'), t11t(395.5, 278, '300', 10.5, f11T.ink, 'middle'), t11t(477.3, 278, '400', 10.5, f11T.ink, 'middle'), t11t(557.6, 278, '500', 10.5, f11T.ink, 'middle'), t11t(636, 278, 'kJ mol⁻¹', 10.5, f11T.ink, 'end'),
      b11t(40, 296, 600, 64, f11T.panel, f11T.red, 8),
      t11t(340, 318, 'only coins under 242 nm outbid the O=O bond — the gate is a price gate', 12.5, f11T.ink, 'middle', '700'),
      t11t(340, 340, 'at 300 nm and 600 nm the bond keeps its money — oxygen rides on unbroken', 11, f11T.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Read the bars as a ladder of affordability. The teal bar — the 242 nm gate coin — reaches 494.4 and stops a hair under the dashed bond line at 498. That hair is the whole threshold: light at exactly the gate is already too poor, and the real cut sits at slightly shorter wavelengths still. The amber bar, the 300 nm UV-B coin, stops at 399.2 — nearly a hundred kilojoules short, helpless against oxygen. The orange bar, the 600 nm coin, crawls to 199.6, a quarter of the way. Only the top of the ladder buys the break. And notice what the amber bar does buy: ozone, whose bonds are looser. The same chart that forbids oxygen explains the shield.' },
    { kind: 'callout', tone: 'definition', title: 'Photolysis and the oxygen gate, defined', text: 'PHOTOLYSIS is the splitting of a molecule by absorbed light: a photon is absorbed, its energy is banked in the molecule, and when that bank exceeds a bond\u2019s price the molecule comes apart. Oxygen\u2019s gate sits under 242 nm, where one mole of photons banks 494.4 kJ mol⁻¹ — level with the roughly 498 kJ mol⁻¹ price of the O=O bond — so at any longer wavelength the bond survives. In five-year-old words: light is a coin, and a bond is a piggy bank with a price tag. If your coin is big enough, you can buy the break. Oxygen\u2019s piggy bank costs almost exactly the 242 nm coin — so anything cheaper bounces off, and the piggy bank stays shut. That is why plain sunshine never rips the air apart, and why the sky\u2019s short harsh light does.' },
    { kind: 'heading', text: 'The Worked Walk: Half the Wavelength, Twice the Coin' },
    { kind: 'para', text: 'Time to run one walk on this register, the way this book always does. Two photons leave the Sun. One is ultraviolet at 300 nm. One is orange-ish visible light at 600 nm. The question is the chapter\u2019s oldest question: how do their energies compare? You already own the tool — the price law E = hc/λ — and the register has already done the arithmetic. A mole of 300 nm photons banks 399.2 kJ mol⁻¹. A mole of 600 nm photons banks 199.6 kJ mol⁻¹. Take the ratio and the walk lands on its pinned answer: 399.2 ÷ 199.6 = 2.0. The 300 nm photon carries 2.0× the energy of the 600 nm photon.' },
    { kind: 'para', text: 'Now check the answer against the law, because a walk you cannot check is a walk you cannot trust. E = hc/λ puts the wavelength in the denominator. Six hundred nanometres is exactly twice three hundred. So the 600 nm coin must be exactly half the 300 nm coin — no exceptions, anywhere on the ladder. The register\u2019s ratio, 2.0×, is the law wearing arithmetic. Say it in see-saw words: halve the wavelength and you double the coin. Say it in sky words: the Sun\u2019s short light is the rich light, and the shield must take the rich coins first, because rich coins are the ones that break bonds.' },
    { kind: 'para', text: 'One honest warning before the number goes in your notebook. The ratio compares coin prices, never coin counts. A cloudy sky sends fewer photons per second, not cheaper ones — brightness is a headcount, not a price tag, exactly as the two-laws seat taught. So when you read that a 300 nm photon outbids a 600 nm photon two to one, you are comparing single coins. The Sun may send more of one kind than the other, and the atmosphere filters both on the way down. The price is fixed by the wavelength alone. The count is weather.' },
    { kind: 'heading', text: 'The Ground\u2019s Budget, and the Hole Watch' },
    { kind: 'para', text: 'Put the whole lesson on the ground\u2019s ledger and read the budget. Under 280 nm — the whole of UV-C — the ground receives nothing at all; the shield drinks that band entire. Between 280 and 315 nm — UV-B — a thin leak gets through, and that leak is the band sunburn is made of. From 315 to 400 nm — UV-A — the light arrives nearly whole, because it sits outside ozone\u2019s drinking window. The budget writes itself: zero UV-C, a whiff of UV-B, all of UV-A. That is the sunlight you actually stand in. The next figure draws the three lanes and their verdicts so the budget is a picture, not a paragraph to memorize.' },
    { kind: 'figure', caption: 'the ground\u2019s ultraviolet budget in three lanes: UV-C stopped whole by the ozone wall, UV-B stopped to a thin leak, and UV-A arriving whole past a shield that barely touches it.', svg: fphys11T(680, 356, 'The ground ultraviolet budget in three lanes: ultraviolet C stopped whole by the ozone wall so nothing lands, ultraviolet B mostly stopped with one thin leak reaching the ground, and ultraviolet A riding past a thin shield strip to land whole — with an amber verdict strip on the final budget', [
      t11t(340, 22, 'the ground\u2019s ultraviolet budget — who gets through?', 15, f11T.ink, 'middle', '700'),
      b11t(60, 44, 180, 48, f11T.white, f11T.sep, 8),
      t11t(150, 64, 'UV-C', 12.5, f11T.ink, 'middle', '700'),
      t11t(150, 82, '100-280 nm', 10.5, f11T.tealInk, 'middle'),
      b11t(250, 44, 180, 48, f11T.white, f11T.sep, 8),
      t11t(340, 64, 'UV-B', 12.5, f11T.ink, 'middle', '700'),
      t11t(340, 82, '280-315 nm', 10.5, f11T.tealInk, 'middle'),
      b11t(440, 44, 180, 48, f11T.white, f11T.sep, 8),
      t11t(530, 64, 'UV-A', 12.5, f11T.ink, 'middle', '700'),
      t11t(530, 82, '315-400 nm', 10.5, f11T.tealInk, 'middle'),
      a11t(150, 98, 150, 114, f11T.ink, 1.8), a11t(340, 98, 340, 114, f11T.ink, 1.8), a11t(530, 98, 530, 114, f11T.ink, 1.8),
      b11t(60, 120, 180, 64, f11T.panel, f11T.teal, 8),
      t11t(150, 142, 'all of it stopped', 12, f11T.ink, 'middle', '700'),
      t11t(150, 160, 'the ozone wall', 10.5, f11T.tealInk, 'middle'),
      b11t(250, 120, 180, 64, f11T.panel, f11T.teal, 8),
      t11t(340, 142, 'mostly stopped', 12, f11T.ink, 'middle', '700'),
      t11t(340, 160, '97-99% drunk here', 10.5, f11T.tealInk, 'middle'),
      b11t(440, 120, 180, 64, f11T.panel, f11T.sep, 8),
      t11t(530, 142, 'no shield here', 12, f11T.ink, 'middle', '700'),
      t11t(530, 160, 'ozone lets it pass', 10.5, f11T.tealInk, 'middle'),
      a11t(150, 188, 150, 204, f11T.ink, 1.8), a11t(340, 188, 340, 204, f11T.ink, 1.8), a11t(530, 188, 530, 204, f11T.ink, 1.8),
      b11t(60, 212, 180, 56, f11T.panel2, f11T.orange, 8),
      t11t(150, 234, 'nothing lands', 12, f11T.ink, 'middle', '700'),
      t11t(150, 252, 'the ground never sees it', 10.5, f11T.tealInk, 'middle'),
      b11t(250, 212, 180, 56, f11T.panel2, f11T.orange, 8),
      t11t(340, 234, 'a thin leak', 12, f11T.ink, 'middle', '700'),
      t11t(340, 252, 'sunburn\u2019s share', 10.5, f11T.tealInk, 'middle'),
      b11t(440, 212, 180, 56, f11T.panel2, f11T.teal, 8),
      t11t(530, 234, 'all of it arrives', 12, f11T.ink, 'middle', '700'),
      t11t(530, 252, 'the skin still feels it', 10.5, f11T.tealInk, 'middle'),
      b11t(40, 282, 600, 58, f11T.panel, f11T.amber, 8),
      t11t(340, 304, 'the budget: zero UV-C, a whiff of UV-B, all of UV-A', 12.5, f11T.ink, 'middle', '700'),
      t11t(340, 324, 'the shield is a molecule, not a wall — and the leak is what sunscreen answers', 11, f11T.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Read the three lanes top to bottom. The left lane is a wall: every UV-C photon that enters the ozone strip dies there, and the verdict box below stays empty of arrivals. The middle lane is a sieve: the strip drinks 97-99% of what enters, but the band\u2019s edge pokes past the window and a thin leak survives — the sunburn lane, the reason sunscreen exists. The right lane is an open door: ozone barely notices UV-A, and the whole band lands on your skin. Notice that the lanes are not equally dangerous — they are equally truthful. The budget is what it is, and knowing which lane a photon travels in is most of the battle.' },
    { kind: 'para', text: 'Now the watch. NASA\u2019s Ozone Watch keeps a running measurement of the shield\u2019s thickness, and the unit it books in is the Dobson unit — the bookkeeping of the ozone column, counting how much ozone stands in the slice of air above a patch of ground. The register draws one famous line on every map: the ozone-hole threshold sits at 220 Dobson Units. A column reading below that line is counted as hole conditions — the shield over that patch has thinned until the 97-99% promise can no longer be honestly kept. Below a thin column, the UV-B leak widens, and the ground beneath takes more of the burning band than it should.' },
    { kind: 'para', text: 'And the hole, when it forms, is a photochemistry story too — never a weather story. The shield is built and spent by the Chapman steps, so a hole means the spending outran the building: ozone destroyed faster than step two can resupply it. That imbalance has its own chemistry, with catalysts and cold clouds and a polar winter of its own, and every bit of that register belongs to the environmental-chemistry book in this library. This seat hands you the key and points at the door. The full atmosphere ledger — the winds, the seasons, the treaties, the recovery — waits on the sibling shelf, and you now arrive there already speaking the language.' },
    { kind: 'para', text: 'Close the ledger the way this book always closes one, by reciting it. The oxygen gate: light under 242 nm, priced at 494.4 kJ mol⁻¹ per mole, level with the O=O bond\u2019s roughly 498. The circle: four Chapman steps, building and spending ozone forever, with the third body A carrying away the heat. The census: UV-C all blocked, UV-B mostly blocked, UV-A through. The shield band: 200 to 310 nm, drinking 97-99% of the Sun\u2019s 200-315 nm light, hardest near 250 nm. The watch: 220 Dobson Units, the hole\u2019s threshold. And the ratio to carry out the door: a 300 nm photon carries 2.0× the energy of a 600 nm photon, because halving the wavelength always doubles the coin. You came in asking why you can stand in the sun. You leave with the answer priced.' },
    { kind: 'terms', items: [
      { term: 'photolysis', def: 'the splitting of a molecule by absorbed light; for oxygen the threshold sits under 242 nm, where a mole of photons banks 494.4 kJ mol⁻¹ — level with the ~498 kJ mol⁻¹ O=O bond.' },
      { term: 'ozone layer (the shield)', def: 'the stratospheric band of O₃ that drinks 97-99% of the Sun\u2019s 200-315 nm ultraviolet, absorbing hardest near 250 nm across the 200-310 nm shield band.' },
      { term: 'shield band', def: 'ozone\u2019s drinking window, 200-310 nm wide; its photolysis band — where the drinking actually splits molecules — runs 240-310 nm.' },
      { term: 'Chapman cycle', def: 'Sydney Chapman\u2019s 1930 four-step loop: O₂ + hν (under 242 nm) → 2 O·; O· + O₂ + A → O₃ + A; O₃ + hν (240-310 nm) → O₂ + O·; O₃ + O· → 2 O₂ — building and spending the shield forever.' },
      { term: 'third body (A)', def: 'any molecule standing nearby that carries away the heat released when ozone forms; without A the newborn ozone would shake itself apart before the shield could use it.' },
      { term: 'ultraviolet census', def: 'the three-band register of ultraviolet light: UV-C 100-280 nm (all blocked by ozone), UV-B 280-315 nm (mostly blocked), UV-A 315-400 nm (reaches the ground).' },
      { term: 'Dobson unit (DU)', def: 'the column bookkeeping unit for overhead ozone — how much ozone stands in the air above a patch of sky; NASA\u2019s Ozone Watch draws the ozone-hole threshold at 220 DU.' },
      { term: 'sun-shield ratio', def: 'the pinned energy walk of this seat: a 300 nm photon banks 399.2 kJ mol⁻¹ per mole and a 600 nm photon 199.6, so the shorter coin carries 2.0× the energy.' },
    ] },
    { kind: 'table', caption: 'the ultraviolet census — what the shield drinks and what the ground receives (NASA and Wikipedia ozone-layer registers)', head: ['band', 'wavelength home', 'the shield\u2019s verdict', 'the ground\u2019s share'], rows: [
      ['UV-C', '100-280 nm', 'blocked entirely — the deepest cut of the 200-310 nm shield band', 'nothing at all'],
      ['UV-B', '280-315 nm', 'mostly blocked — the 97-99% band\u2019s burning edge ends at 310 nm', 'a thin leak — the sunburn band'],
      ['UV-A', '315-400 nm', 'barely touched — outside ozone\u2019s 240-310 nm drinking window', 'nearly all of it'],
    ] },
    { kind: 'table', caption: 'the Chapman ledger — four steps, two light counters, one third body', head: ['step', 'the reaction', 'its job in the cycle', 'the photon price'], rows: [
      ['step 1', 'O₂ + hν (under 242 nm) → 2 O·', 'splits the oxygen pair — the gate that feeds the wheel', '494.4 kJ mol⁻¹ at the 242 nm cut'],
      ['step 2', 'O· + O₂ + A → O₃ + A', 'builds ozone; A carries the released heat away', 'no photon spent — heat goes to A'],
      ['step 3', 'O₃ + hν (240-310 nm) → O₂ + O·', 'ozone drinks the ultraviolet — the shield\u2019s working stroke', '399.2 kJ mol⁻¹ at 300 nm inside the window'],
      ['step 4', 'O₃ + O· → 2 O₂', 'tidies the leftovers back into breathable oxygen', 'no photon spent — a dark step'],
    ] },
    { kind: 'exercises', title: 'Work the shield', sets: [
      { level: 'L2', questions: [
        { q: 'A photon arrives at exactly 242 nm, the oxygen gate. Price a mole of such photons — start from hc = 1.986 × 10⁻²⁵ J m and the Avogadro crowd — and set the answer against the O=O bond\u2019s roughly 498 kJ mol⁻¹. Then say what happens to an oxygen molecule that meets a 300 nm photon instead, priced at 399.2 kJ mol⁻¹.',
          solution: 'Sol. Write the price law in its per-mole clothes: one photon banks E = hc/λ, and a whole mole banks that times the Avogadro crowd, 6.022 × 10²³ per mole, divided by one thousand for kilojoules. Now, feed the gate: 1.986 × 10⁻²⁵ J m ÷ 242 × 10⁻⁹ m, all times 6.022 × 10²³ ÷ 1000, lands at 494.4 kJ mol⁻¹ — the register\u2019s gate price. So, set it against the bond: the O=O pair costs about 498 kJ mol⁻¹ to pull apart, and 494.4 sits at that mark within a hair — the gate is where the photon\u2019s coin meets the bond\u2019s price, and the real cut sits a touch shorter still. So, test the longer light: a 300 nm photon banks 399.2 kJ mol⁻¹, nearly a hundred kilojoules short, so the oxygen pair keeps its bond and the light passes on. Hence, the 242 nm gate prices at 494.4 kJ mol⁻¹ per mole — level with the ~498 kJ mol⁻¹ O=O bond — while the 300 nm coin at 399.2 leaves oxygen unbroken.',
          answer: '494.4 kJ mol⁻¹ at the 242 nm gate — level with the ~498 kJ mol⁻¹ O=O bond; the 300 nm coin (399.2 kJ mol⁻¹) cannot split oxygen' },
        { q: 'Two photons leave the Sun: one at 300 nm, one at 600 nm. Price a mole of each from the register, take the ratio, and explain in words a five-year-old would accept why halving the wavelength must double the coin.',
          solution: 'Sol. Start from the register\u2019s pinned prices: a mole of 300 nm photons banks 399.2 kJ mol⁻¹ and a mole of 600 nm photons banks 199.6 kJ mol⁻¹. Now, take the ratio: 399.2 ÷ 199.6 = 2.0 — the sun-shield ratio this seat pins. So, check it against the price law: E = hc/λ puts the wavelength in the denominator, and 600 nm is exactly twice 300 nm, so its coin must be exactly half — the arithmetic and the law agree to the digit. So, say it small: the 600 nm light wiggles half as fast, so each of its packets carries half the money; slow wiggle means small coin, and the packets never come in fractions. Hence, the 300 nm photon carries 2.0× the energy of the 600 nm photon — 399.2 against 199.6 kJ mol⁻¹ per mole — because the price always rides inverse to the wavelength.',
          answer: 'the ratio is 2.0× — 399.2 kJ mol⁻¹ at 300 nm against 199.6 kJ mol⁻¹ at 600 nm; halve the wavelength, double the coin',
          figures: [{ caption: 'the sun-shield ratio ledger: 399.2 kJ mol⁻¹ at 300 nm against 199.6 kJ mol⁻¹ at 600 nm, landing the pinned 2.0× verdict.', svg: fphys11T(640, 324, 'The 300 versus 600 nanometre energy ledger: a box pricing the 300 nanometre coin at 399.2 kilojoules per mole, a box pricing the 600 nanometre coin at 199.6, a ratio box reading 399.2 divided by 199.6 equals 2.0 times, and a teal verdict that halving the wavelength doubles the coin', [
            t11t(320, 24, 'the sun-shield ratio — 300 nm against 600 nm', 14.5, f11T.ink, 'middle', '700'),
            b11t(40, 44, 560, 56, f11T.white, f11T.sep, 6),
            t11t(320, 64, 'photon one: 300 nm → 399.2 kJ mol⁻¹ per mole', 12.5, f11T.ink, 'middle', '700'),
            t11t(320, 84, 'the UV-B coin — the band ozone drinks', 11, f11T.tealInk, 'middle'),
            a11t(320, 104, 320, 114, f11T.ink, 2),
            b11t(40, 116, 560, 56, f11T.white, f11T.sep, 6),
            t11t(320, 136, 'photon two: 600 nm → 199.6 kJ mol⁻¹ per mole', 12.5, f11T.ink, 'middle', '700'),
            t11t(320, 156, 'twice the wavelength — half the coin', 11, f11T.tealInk, 'middle'),
            a11t(320, 176, 320, 186, f11T.ink, 2),
            b11t(40, 188, 560, 56, f11T.white, f11T.sep, 6),
            t11t(320, 208, 'ratio: 399.2 ÷ 199.6 = 2.0×', 12.5, f11T.ink, 'middle', '700'),
            t11t(320, 228, 'E = hc/λ puts λ in the denominator — the law behind the number', 11, f11T.tealInk, 'middle'),
            a11t(320, 248, 320, 258, f11T.ink, 2),
            b11t(40, 260, 560, 56, f11T.panel, f11T.teal, 6),
            t11t(320, 280, 'verdict: a 300 nm photon carries 2.0× the 600 nm coin', 12.5, f11T.ink, 'middle', '700'),
            t11t(320, 300, 'halve the wavelength, double the price — the see-saw again', 11, f11T.tealInk, 'middle'),
          ]) }] },
        { q: 'Three photons arrive at the top of the atmosphere: one at 270 nm, one at 300 nm, one at 340 nm. Seat each in its band of the ultraviolet census, and say what the ground receives of each.',
          solution: 'Sol. Read the census bands first: UV-C runs 100-280 nm, UV-B runs 280-315 nm, and UV-A runs 315-400 nm. Now, seat the 270 nm photon: it sits inside UV-C, and the shield blocks that band entire — the ground receives nothing of it. So, seat the 300 nm photon: it sits inside UV-B, the band ozone mostly blocks, so a thin leak is all that lands. So, seat the 340 nm photon: it sits inside UV-A, beyond the shield\u2019s 200-310 nm drinking window, so it arrives nearly whole. Hence, 270 nm is UV-C and fully blocked, 300 nm is UV-B and mostly blocked, and 340 nm is UV-A and reaches the ground almost untouched.',
          answer: '270 nm — UV-C, fully blocked; 300 nm — UV-B, mostly blocked with a thin leak; 340 nm — UV-A, reaches the ground nearly whole' },
      ] },
      { level: 'L5', questions: [
        { q: 'The shield band runs 200-310 nm, and the full ultraviolet row runs 100-400 nm. Measure how wide the shield\u2019s drinking window is against the whole row, and then explain why the window\u2019s placement — not just its width — is what protects the ground.',
          solution: 'Sol. Measure the window: the shield band ends at 310 nm and begins at 200 nm, so its width is 310 − 200 = 110 nm. Now, measure the street it lives on: the ultraviolet census runs from 100 to 400 nm, a 300 nm row. So, set the widths side by side: 110 nm of 300 nm is a little over a third of the street — the shield is a window, not a wall. So, read the placement: the window sits over the dangerous end, swallowing the whole of UV-C\u2019s burning back and nearly all of UV-B, which is how the layer drinks 97-99% of the Sun\u2019s 200-315 nm light while letting the gentler UV-A through untouched. Hence, the shield\u2019s drinking window is 110 nm wide inside the 300 nm ultraviolet row — placed exactly where the burning photons live, which matters more than its size.',
          answer: '110 nm wide (200-310) inside the 300 nm ultraviolet row (100-400) — about a third of the street, set over the whole of UV-C and nearly all of UV-B, which is how 97-99% of the 200-315 nm light gets drunk',
          figures: [{ caption: 'the shield\u2019s drinking window measured: 110 nm wide, from 200 to 310 nm, inside the 300 nm ultraviolet row running 100 to 400 nm.', svg: fphys11T(640, 292, 'The shield bar measured: the full ultraviolet row from 100 to 400 nanometres split into UV-C, UV-B and UV-A segments, the shield strip from 200 to 310 nanometres riding above it, ruler ticks at 100, 200, 280, 315 and 400 nanometres, a marker for maximum absorption near 250 nanometres, and a verdict that the window is 110 nanometres of the 300 nanometre row', [
            t11t(320, 22, 'the shield\u2019s drinking window — measured', 14.5, f11T.ink, 'middle', '700'),
            t11t(320, 44, 'max absorption near 250 nm', 10.5, f11T.amber, 'middle', '700'),
            l11t(320, 50, 320, 70, f11T.amber, 1.8, '5 4'),
            t11t(70, 62, 'the full UV row: 100-400 nm', 10.5, f11T.ink, 'start', '700'),
            b11t(236.7, 74, 183.3, 40, f11T.panel, f11T.teal, 4),
            t11t(328, 98, 'the shield band 200-310 nm', 11, f11T.ink, 'middle', '700'),
            b11t(70, 120, 300, 44, f11T.red, f11T.red, 4),
            b11t(370, 120, 58.3, 44, f11T.orange, f11T.orange, 4),
            b11t(428.3, 120, 141.7, 44, f11T.teal, f11T.teal, 4),
            t11t(220, 146, 'UV-C', 11.5, f11T.white, 'middle', '700'),
            t11t(399, 146, 'UV-B', 10, f11T.white, 'middle', '700'),
            t11t(499, 146, 'UV-A', 11.5, f11T.white, 'middle', '700'),
            l11t(70, 168, 70, 174, f11T.ink, 1.5), l11t(236.7, 168, 236.7, 174, f11T.ink, 1.5), l11t(370, 168, 370, 174, f11T.ink, 1.5), l11t(428.3, 168, 428.3, 174, f11T.ink, 1.5), l11t(570, 168, 570, 174, f11T.ink, 1.5),
            t11t(70, 188, '100', 10.5, f11T.ink, 'middle'), t11t(236.7, 188, '200', 10.5, f11T.ink, 'middle'), t11t(370, 188, '280', 10.5, f11T.ink, 'middle'), t11t(428.3, 188, '315', 10.5, f11T.ink, 'middle'), t11t(570, 188, '400 nm', 10.5, f11T.ink, 'middle'),
            l11t(236.7, 196, 236.7, 202, f11T.amber, 1.5), l11t(420, 196, 420, 202, f11T.amber, 1.5), a11t(236.7, 200, 420, 200, f11T.amber, 1.5),
            t11t(328, 218, '110 nm wide', 10.5, f11T.amber, 'middle', '700'),
            b11t(40, 228, 560, 52, f11T.panel, f11T.teal, 6),
            t11t(320, 248, 'the window is 110 nm of the 300 nm row — set over the burning end', 11.5, f11T.ink, 'middle', '700'),
            t11t(320, 266, '97-99% of the Sun\u2019s 200-315 nm light dies inside it', 11, f11T.tealInk, 'middle'),
          ]) }] },
        { q: 'Write the four Chapman steps in order, name the step that needs a third body, and explain why the cycle is a circle rather than a one-way street. Then say which steps build ozone and which steps spend it.',
          solution: 'Sol. Write the circle: step 1 splits oxygen, O₂ + hν under 242 nm → 2 O·; step 2 builds ozone, O· + O₂ + A → O₃ + A; step 3 splits ozone again, O₃ + hν in the 240-310 nm window → O₂ + O·; step 4 tidies up, O₃ + O· → 2 O₂. Now, name the helper: step 2 alone needs the third body A — any molecule that carries away the heat the new ozone releases, so the newborn molecule survives its own birth. So, call the builders and the spenders: steps 1 and 2 build the shield, step 3 spends ozone to drink the ultraviolet, and step 4 spends the leftovers re-making oxygen. So, answer the shape: every atom that leaves one species enters another, and the same oxygen atoms go around forever — nothing accumulates and nothing runs out. Hence, the Chapman cycle is four steps around one circle: build at 1 and 2, drink at 3, tidy at 4, with A carrying step 2\u2019s heat.',
          answer: 'O₂ + hν (under 242 nm) → 2 O·; O· + O₂ + A → O₃ + A; O₃ + hν (240-310 nm) → O₂ + O·; O₃ + O· → 2 O₂ — steps 1 and 2 build the shield, step 3 spends it drinking, step 4 tidies, and A carries away step 2\u2019s heat' },
        { q: 'NASA\u2019s Ozone Watch draws the ozone-hole threshold at 220 Dobson Units. Explain what the number is watching, what it means when a column reads below it, and why the news matters for the UV-B leak in the ground\u2019s budget.',
          solution: 'Sol. Say what the unit watches: a Dobson unit is the bookkeeping of the ozone column — it counts how much ozone stands in the slice of air above a patch of sky, so a thin column reads a small number. Now, read the threshold: NASA\u2019s Ozone Watch pins the hole line at 220 Dobson Units, and a column reading below it is counted as hole conditions — the shield over that patch has thinned until the 97-99% drinking can no longer be honestly claimed. So, follow the budget: a thinner shield drinks less of the 200-315 nm band, so the UV-B leak widens and more of the burning band reaches the ground beneath the hole. So, name the story\u2019s home: ozone is built and spent by the Chapman steps, so a hole means the spending outran the building — a photochemistry imbalance, never a change of weather. Hence, the threshold is 220 Dobson Units; below it the column counts as a hole, and the ground underneath takes a larger UV-B leak.',
          answer: '220 Dobson Units is the overhead-ozone thinness line; below it the shield\u2019s 97-99% drinking fails, the UV-B leak widens, and the hole is a photochemistry imbalance — ozone spent faster than the Chapman circle rebuilds it' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'Oxygen molecules split only under light shorter than a cut. Where does the cut sit?',
        options: ['below 242 nm — the Chapman register\u2019s threshold', 'below 310 nm — anywhere in ozone\u2019s drinking window', 'below 400 nm — the whole ultraviolet census', 'below 315 nm — the edge of the UV-A band', 'at any wavelength — oxygen splits whenever light shines on it'],
        answer: 0,
        explain: 'The engine pins the oxygen photolysis threshold at under 242 nm, so option A is the register\u2019s own gate. Option B hands oxygen the drinking window that belongs to ozone, 240-310 nm — a different molecule with a looser bond. Option C hands oxygen the entire ultraviolet census, but photons between 242 and 400 nm carry less than the 494.4 kJ mol⁻¹ the O=O bond demands. Option D quotes the UV-A boundary, which belongs to the ground\u2019s budget and not to oxygen\u2019s gate. Option E ignores the price gate completely — shine 600 nm light on oxygen for a year and every bond survives, because that coin banks only 199.6 kJ mol⁻¹.' },
      { q: 'Which band of sunlight reaches the ground almost unopposed?',
        options: ['UV-C, 100-280 nm — the harshest coins of all', 'the shield band, 200-310 nm — ozone\u2019s drinking window', 'UV-B, 280-315 nm — the sunburn band', 'none of them — ozone stops every ultraviolet photon', 'UV-A, 315-400 nm — past the shield\u2019s reach'],
        answer: 4,
        explain: 'UV-A runs 315-400 nm, entirely outside ozone\u2019s 200-310 nm drinking window, so it lands nearly whole — option E is the honest census. Option A names UV-C, the band the shield stops entirely, so nothing under 280 nm arrives. Option B names the shield band itself, where 97-99% of the light dies — the opposite of a free ride. Option C names UV-B, which is mostly blocked and arrives only as the thin leak sunscreen answers. Option D flatters the shield into a wall; the budget honestly reads zero UV-C, a whiff of UV-B, and all of UV-A.' },
      { q: 'The mole price of a photon right at the 242 nm cut reads',
        options: ['399.2 kJ mol⁻¹ — the price of a 300 nm photon', '494.4 kJ mol⁻¹ — a hair under the O=O bond it must outbid', '199.6 kJ mol⁻¹ — the price of a 600 nm photon', '220 kJ mol⁻¹ — the Dobson threshold wearing kilojoules', '498 kJ mol⁻¹ — the price of the O=O bond itself'],
        answer: 1,
        explain: 'Walk the arithmetic: 1.986 × 10⁻²⁵ J m divided by 242 × 10⁻⁹ m, times 6.022 × 10²³ and over 1000, banks 494.4 kJ mol⁻¹ — option B is the register\u2019s gate price. Option A is the 300 nm UV-B coin, which splits ozone but never oxygen. Option C is the 600 nm visible coin, a quarter of the way to the bond. Option D dresses NASA\u2019s 220 Dobson Unit hole threshold in kilojoules it never wears. Option E quotes the O=O bond\u2019s own price, about 498 — the thing the gate coin must beat, not the coin itself.' },
      { q: 'Step 2 of the Chapman cycle reads O· + O₂ + A → O₃ + A. What is A, and why must it be there?',
        options: ['A is a second photon — ozone needs two light quanta to form at all', 'A is a catalyst wall — ozone only ever forms on dust surfaces', 'A is the loose oxygen atom being split apart by the light', 'A is any third body that carries away the heat released as ozone forms', 'A is optional decoration — the step runs exactly the same without it'],
        answer: 3,
        explain: 'The register\u2019s A is any third body — any molecule standing nearby that collides with the newborn ozone and carts off the heat of formation, option D; without it the fresh ozone holds too much energy and falls straight back apart. Option A invents a two-photon mechanism the cycle never uses. Option B moves the chemistry onto dust surfaces, but step 2 runs in the open air. Option C misreads A as the photolysis product, which is the O· written on the left. Option E would leave the ozone holding its birth heat, and the shield would collapse before it could drink anything.' },
      { q: 'NASA\u2019s Ozone Watch draws the ozone-hole line at what reading?',
        options: ['98 Dobson Units — borrowed from the 97-99% absorption figure', '220 Dobson Units — the published hole threshold', '242 Dobson Units — the oxygen gate re-dressed as a column', '310 Dobson Units — the shield band\u2019s upper edge', '400 Dobson Units — the end of the ultraviolet census'],
        answer: 1,
        explain: 'The register pins the hole threshold at 220 Dobson Units, option B — the line NASA\u2019s maps are drawn around, and a column below it counts as hole conditions. Option A borrows the 97-99% absorption percentage and puts it in Dobson\u2019s clothes — a percentage is not a column thickness. Option C welds the 242 nm photolysis gate onto the wrong unit entirely; nanometres are wavelengths, not amounts of ozone. Option D quotes the shield band\u2019s upper edge, 310 nm — again a wavelength. Option E quotes the census\u2019s end, which describes light, not the air it passes through.' },
    ] },
  ],
}

export const lessonFphys1105: Lesson = {
  id: 'pchem-vision-register',
  number: '11.5',
  title: 'Vision',
  concepts: [
    'rhodopsin: the rod cell’s light-drinking protein, with retinal seated inside it as the coin pocket that catches the photon',
    'the absorption peak: rhodopsin drinks most eagerly at λmax = 498 nm, the green-blue heart of daylight',
    'the visual photon priced: a 498 nm photon carries 3.99 × 10⁻¹⁹ J, and a mole of them banks 240.2 kJ mol⁻¹',
    'the photoisomerization: 11-cis-retinal snaps to all-trans-retinal in about 200 femtoseconds — the first step of seeing',
    'the speed race: 200 fs against the 10⁻⁸ s fluorescence canon is a 50,000× victory — the shape change outruns every competing decay',
    'the threshold: 5 to 14 rods, each absorbing one photon, are enough for the eye to report a flash — rods signal single photons',
    'the cone census: L-cones peak near 560 nm, M-cones near 530 nm, S-cones near 420 nm — the three-family colour register',
  ],
  objectives: [
    'Name rhodopsin and retinal and say where the photon is caught: retinal is the coin pocket inside the rod’s light-drinking protein.',
    'Price the visual photon two ways: a 498 nm photon carries 3.99 × 10⁻¹⁹ J, and one mole of them carries 240.2 kJ mol⁻¹.',
    'Tell the photoisomerization story: 11-cis-retinal bends to all-trans-retinal in about 200 fs, the shape change that starts vision.',
    'Run the speed contrast: the 200 fs shape change beats the 10⁻⁸ s fluorescence decay by 50,000×, and say why winning that race is the whole trick.',
    'State the eye’s threshold — 5 to 14 rods each absorbing one photon — and read the cone census peaks at 560, 530 and 420 nm.',
  ],
  prerequisites: ['pchem-atmospheric-preview'],
  sources: ['pubmed-schoenlein-1991', 'pubmed-nathans-1990', 'webvision-phototransduction'],
  blocks: [
    { kind: 'para', text: 'Imagine a door with a very strange lock. It does not open for a key. It does not open for a password. It opens for one exact knock — one tap, one sound, one time — and no other knock in the world will do. Your eye owns billions of such doors. Each one opens for a single particle of light, and when it opens, you see. Not a flood of light. Not a steady lamp. One photon, one door, one tiny electrical whisper that your brain turns into a point of seeing. This is the lesson where photochemistry stops being a story about flasks and lamps and becomes the story of you, reading this page, right now.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-11-5-eye.webp', alt: 'an extreme close-up of a human eye with a warm amber-brown iris and a tiny bright window of daylight reflected in the pupil', caption: 'the eye up close — a window of daylight reflected in the pupil, the organ that turns single photons into whole worlds of sight.' },
    { kind: 'para', text: 'The photograph shows the instrument this lesson is about. That dark circle in the middle is the pupil, a window that lets light into the eye. The coloured ring around it is the iris, a curtain that widens the window in dim rooms and narrows it in bright sun. And behind the window, out of sight, sits a screen of cells called the retina — the place where light becomes signal. The whole lesson happens on that screen, inside cells too small to see without a microscope. Everything you will meet here — the coin pocket, the shape change, the unimaginable speed — happens between one photon arriving and one whisper leaving.' },
    { kind: 'para', text: 'Follow one photon on its journey to that screen. It leaves this page, crosses the air, and slips through the transparent window at the front of your eye. It passes the pupil, the gap the iris controls, and travels through the clear jelly that fills the eyeball. At the very back it reaches the retina, and there its journey ends: it is caught by a molecule waiting in a rod cell. The whole trip takes a tiny fraction of a second, and the last step — the catch — is the only one that matters for seeing. Every earlier step is just the road. The retina is the destination, and rhodopsin is the door it knocks on.' },
    { kind: 'heading', text: 'The Coin Pocket: Rhodopsin and Retinal' },
    { kind: 'para', text: 'Meet the machine. In the rod cells of your retina — the cells that work in dim light — there is a protein called rhodopsin. Say it slowly: rho-dop-sin. A protein is a big molecule built from smaller beads, folded into a precise shape, and this one is built to do a single job: drink light. Rhodopsin sits in the rod cell’s membrane like a tiny satellite dish, waiting. Its name comes from the Greek for rose-coloured sight, because the protein is tinted the colour of a rose — and that tint is the first clue that it contains something that eats light.' },
    { kind: 'para', text: 'Inside the protein, tucked into a pocket in its middle, sits a much smaller molecule called retinal. Retinal is the coin pocket of the eye. It is a chain of carbon atoms with a peculiar talent: it can absorb a photon of the right colour and, in doing so, change its shape. Think of it as a small key that lives inside a big lock. When the right photon arrives, the key twists. The twist is the beginning of every thing you have ever seen. No twist, no vision. The protein around it amplifies the twist into an electrical signal the nerve can carry — but the twist itself is pure photochemistry, and it belongs to this chapter.' },
    { kind: 'para', text: 'Why does the protein need a helper at all? Because a plain protein, built from the usual amino-acid beads, is almost colourless to visible light — it lets the photons pass like a clear window. To catch light, the cell must bolt on a small molecule whose electrons are arranged in long, loose chains that can drink a visible coin. Such a light-catching helper is called a chromophore — literally the colour-bearer — and retinal is one of the most famous chromophores in nature. The division of labour is tidy: the protein holds the chromophore in exactly the right position, and the chromophore does the drinking. Neither works alone, and together they make a detector.' },
    { kind: 'callout', tone: 'definition', title: 'Rhodopsin, defined', text: 'RHODOPSIN is the light-sensitive protein of the rod cells in the retina, a chain of amino acids folded around a small molecule of RETINAL seated in its pocket; when retinal absorbs a photon, the protein responds and starts the visual signal. Its absorption peaks at λmax = 498 nm. In five-year-old words: rhodopsin is the eye’s light-drinking machine, and retinal is the little coin pocket inside it that catches each piece of light.' },
    { kind: 'heading', text: 'The Peak at 498: Pricing the Photon' },
    { kind: 'para', text: 'Here is a question a chemist asks about any light-drinker: which colour does it drink best? Rhodopsin’s answer is precise. Its absorption — how eagerly it swallows light — rises to a maximum at a wavelength of 498 nm. That number comes from careful measurement: the 1990 study by Jeremy Nathans and his colleagues, published in the journal Biochemistry, mapped the pigment’s taste. And 498 nm is a lovely colour to think about. It is the green-blue part of daylight, the colour of a cool swimming pool, the colour your eye is most tuned to notice when the light grows dim.' },
    { kind: 'figure', caption: 'the rhodopsin absorption bump: a smooth curve peaking exactly at 498 nm on a wavelength axis, the colour the eye’s rods drink most eagerly', svg: fphys11U(680, 360, 'The rhodopsin absorption bump: a smooth curve rising from a flat baseline to a peak marked at 498 nanometres on an axis running from 400 to 600 nanometres, with a dashed peak marker, a light-disc badge reading 498 nanometres, tick labels at 400, 450, 500, 550 and 600, and a verdict strip naming the green-blue heart of daylight', [
      t11u(340, 26, 'the rhodopsin peak — the eye’s favourite colour', 15, f11U.ink, 'middle', '700'),
      l11u(80, 300, 620, 300, f11U.ink, 2),
      `<path d="M 80 296 C 170 294, 235 140, 345 122 C 455 140, 520 294, 620 296" stroke="${f11U.teal}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
      l11u(345, 122, 345, 300, f11U.amber, 1.6, '5 4'),
      c11u(345, 122, 5, f11U.amber),
      b11u(309, 78, 72, 26, f11U.white, f11U.amber, 13),
      t11u(345, 96, '498 nm', 11.5, f11U.ink, 'middle', '700'),
      t11u(80, 316, '400', 10.5, f11U.ink, 'middle'), t11u(215, 316, '450', 10.5, f11U.ink, 'middle'), t11u(350, 316, '500', 10.5, f11U.ink, 'middle'), t11u(485, 316, '550', 10.5, f11U.ink, 'middle'), t11u(620, 316, '600', 10.5, f11U.ink, 'middle'),
      t11u(350, 334, 'wavelength (nm)', 11, f11U.mid, 'middle'),
      b11u(40, 336, 600, 0.1, f11U.panel, f11U.panel, 0),
      t11u(340, 350, 'the curve drinks most eagerly at 498 nm — the green-blue of daylight', 11.5, f11U.tealInk, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'Read the bump as a taste chart. Far left, at 400 nm, the curve hugs the floor — violet light barely interests rhodopsin. Climbing toward the middle, the curve rises, gently at first, then steeply. At exactly 498 nm it reaches its summit, marked by the dashed line and the small badge. Past the peak the curve falls away again, and by 600 nm, orange light, it is back near the floor. So the eye’s rods are connoisseurs with one favourite: green-blue. This is why the world looks grey-green in dim light, lit only by your rods. It is also why a navy-blue jacket nearly vanishes at dusk while a yellow one still shows — the yellow reflectance speaks to the cones, and the rods are waiting for their 498 nm.' },
    { kind: 'para', text: 'Notice what the peak is not saying. Rhodopsin does not refuse every other wavelength — it simply drinks them less eagerly, the curve dropping either side of the summit. A 450 nm photon still has a chance of being caught; a 550 nm photon still has a smaller one. The peak means maximum appetite, not a door bolted against all other colours. This is why dim-light vision is not tinted like a stained-glass window: the rods report a broad band of quiet arrivals, with the 498 nm coins arriving loudest of all. A detector with one favourite colour but many tolerated ones — that is a very sensible design for a cell that must work in whatever light the night offers.' },
    { kind: 'para', text: 'The rods and the cones divide the day between them. In bright light the cones rule, and their three families give you the whole coloured world. As the light fades, the cones go quiet and the rods take the shift. Rods cannot tell colours apart — they hold only the one rhodopsin tuning — but they are astonishingly sensitive, which is exactly what darkness demands. That is why the midnight garden looks like a photograph in shades of grey: your colour workers have gone to bed, and the monochrome watchers are on duty, waiting for green-blue coins that arrive one at a time.' },
    { kind: 'para', text: 'Why is the rod’s favourite set at 498 nm rather than somewhere else? The honest answer is that evolution tuned the detector to the light the world actually delivers. Recall lesson 10.6’s Rayleigh law: the sky scatters short wavelengths far more strongly than long ones, which is why the daytime sky is rich in exactly the green-blue region. A detector tuned near 498 nm drinks deeply from the light that surrounds it, and a detector that drinks deeply sees far in the dark. The tuning is not an accident of chemistry — it is a match between a pigment and a planet.' },
    { kind: 'para', text: 'Now price the coin. A single 498 nm photon carries energy E = hc/λ. Put in the constants — hc = 1.986 × 10⁻²⁵ J m — and divide by 498 × 10⁻⁹ m. The answer is 3.99 × 10⁻¹⁹ joules. That is almost nothing: a mosquito lifting a grain of sand does vastly more work. But chemistry never meets one photon at a time; it meets them by the mole. Multiply by Avogadro’s crowd, 6.022 × 10²³, and a mole of these visual coins banks 240.2 kJ mol⁻¹. That is real money — enough to twist a small molecule’s shape, which is exactly what the eye needs it to do. The photon is small, but its mole is mighty, and the retina works one coin at a time.' },
    { kind: 'para', text: 'Set the visual coin beside the thermal coin from lesson 11.1. There you met kT at body temperature’s neighbourhood — about 2.49 kJ mol⁻¹ of shared heat at 300 K, the energy a whole crowd of molecules jostles with. The visual einstein banks 240.2 kJ mol⁻¹, nearly a hundred times richer. That comparison is the whole difference between seeing and not seeing. Warmth cannot twist the retinal key — its coins are too small and too shared. Only a light coin carries the concentrated price. Vision is photochemistry precisely because the photon’s money arrives in one exact, twist-worthy packet.' },
    { kind: 'para', text: 'Say the comparison once more as a story, because numbers stick better with a scene. Imagine the pocket as a piggy bank that needs one large coin to click open. Thermal jostling is like a thousand bystanders each tossing a grain of sand at the bank — plenty of activity, no opening. The 498 nm photon is a single visitor dropping one coin worth a hundred grains at once. The bank clicks. Nothing about the piggy bank changed between the two attempts; only the packaging of the energy did. Concentration is the magic word, and light is nature’s way of concentrating energy into single, spendable coins.' },
    { kind: 'callout', tone: 'definition', title: 'The visual photon, defined', text: 'The VISUAL PHOTON at rhodopsin’s peak is a 498 nm photon carrying E = hc/λ = 3.99 × 10⁻¹⁹ J; one mole of such photons — one einstein at 498 nm — banks 240.2 kJ mol⁻¹. In five-year-old words: the piece of light your eye loves best is a tiny green-blue coin, worth almost nothing alone, worth a lot when the whole crowd arrives.' },
    { kind: 'heading', text: 'The Shape Change: Two Hundred Femtoseconds' },
    { kind: 'para', text: 'Here is the heart of the lesson. Retinal, the coin pocket, normally sits in a bent shape called 11-cis. The name is a chemist’s way of saying: at the eleventh bond along the chain, the chain kinks. The kink matters. It holds retinal in a strained, spring-loaded position inside the protein, like a bent branch waiting to snap back. When a 498 nm photon lands in the pocket, the chain straightens. The kink at the eleventh bond lets go, and the molecule becomes all-trans — a straight, relaxed chain. That snap from bent to straight is called a photoisomerization: a change of shape caused by light.' },
    { kind: 'figure', caption: 'the cis-to-trans snap: the bent 11-cis chain on the left, the straight all-trans chain on the right, and the 200 femtoseconds between them', svg: fphys11U(680, 340, 'The cis-to-trans two-panel: the left panel shows a bent bead chain labelled 11-cis retinal with its kink at the eleventh bond, the right panel shows a straight bead chain labelled all-trans retinal, and an arrow between the panels carries the note 200 femtoseconds', [
      t11u(340, 24, 'one photon, one snap — the shape change that starts vision', 14.5, f11U.ink, 'middle', '700'),
      b11u(40, 44, 295, 232, f11U.white, f11U.sep, 8),
      t11u(187, 68, '11-cis — the bent chain', 12.5, f11U.amber, 'middle', '700'),
      l11u(80, 180, 110, 148, f11U.ink, 2.2), l11u(110, 148, 140, 188, f11U.ink, 2.2), l11u(140, 188, 170, 148, f11U.ink, 2.2), l11u(170, 148, 200, 188, f11U.ink, 2.2), l11u(200, 188, 230, 148, f11U.ink, 2.2),
      c11u(80, 180, 7, f11U.amber), c11u(110, 148, 7, f11U.amber), c11u(140, 188, 7, f11U.amber), c11u(170, 148, 7, f11U.amber), c11u(200, 188, 7, f11U.amber), c11u(230, 148, 7, f11U.amber),
      t11u(187, 222, 'the kink at the 11th bond holds it spring-loaded', 11, f11U.ink, 'middle'),
      t11u(187, 244, 'bent, strained, waiting for its coin', 10.5, f11U.tealInk, 'middle'),
      a11u(322, 160, 358, 160, f11U.red, 2.2),
      t11u(340, 144, '200 fs', 11.5, f11U.red, 'middle', '700'),
      b11u(345, 44, 295, 232, f11U.white, f11U.sep, 8),
      t11u(492, 68, 'all-trans — the straight chain', 12.5, f11U.tealInk, 'middle', '700'),
      l11u(385, 168, 585, 168, f11U.ink, 2.2),
      c11u(385, 168, 7, f11U.teal), c11u(425, 168, 7, f11U.teal), c11u(465, 168, 7, f11U.teal), c11u(505, 168, 7, f11U.teal), c11u(545, 168, 7, f11U.teal), c11u(585, 168, 7, f11U.teal),
      t11u(492, 222, 'the kink is gone — the chain lies flat and relaxed', 11, f11U.ink, 'middle'),
      t11u(492, 244, 'straight, settled, its strain already spent', 10.5, f11U.tealInk, 'middle'),
      b11u(40, 292, 600, 42, f11U.panel, f11U.teal, 8),
      t11u(340, 310, 'the whole snap takes about 200 femtoseconds — while the protein is still deciding what happened', 11.5, f11U.ink, 'middle', '700'),
      t11u(340, 328, 'light becomes shape; shape becomes signal; signal becomes sight', 11, f11U.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Look at the two panels and let the snap become physical. On the left, the bent chain zigzags, each bead a carbon atom, the kink near the middle holding the whole thing under strain. On the right, the same beads lie in a straight, relaxed line. The arrow between them carries the astonishing number: 200 femtoseconds. A femtosecond is 10⁻¹⁵ seconds — a millionth of a billionth of a second. Light itself crosses only a few hundredths of a millimetre in that time. The measurement comes from a famous 1991 experiment: Schoenlein, Peteanu, Mathies and Shank fired a 35 fs pump pulse at 500 nm into retinal and watched the molecule straighten. Their paper, in the journal Science, timed the whole shape change at about 200 fs.' },
    { kind: 'para', text: 'Why is the speed such a big deal? Because the photon’s energy has other places it could go. An excited molecule can fluoresce, as you learned in the Jablonski lesson — it can breathe its energy back out as light in about 10⁻⁸ seconds. It can also leak the energy as heat. Every one of those exits takes time. The snap takes almost no time at all. So the shape change wins the race before any competitor has even laced its shoes. And a race won is a signal sent: the retinal is already straight and pressing on the protein while the energy exits are still at the starting line. That is the whole trick of vision, and the next figure prices it.' },
    { kind: 'para', text: 'What happens after the snap belongs mostly to the biology shelf, but the first step of it is worth naming here. The straightened retinal no longer fits the pocket it was folded into. Its new shape pushes against the protein around it, and the protein answers by changing its own shape — a shudder that runs through its folded chain. That shudder is the mechanical knock that starts the electrical whisper. So the order of events is a chain of shapes: light changes the little molecule, the little molecule changes the big one, and the big one changes the cell’s behaviour. Chemistry hands the baton to biology, and the handover happens in femtoseconds.' },
    { kind: 'para', text: 'How was the 200 femtoseconds measured? The trick is called pump and probe, and you can think of it as a camera with an impossibly fast shutter. A first flash — the pump — starts the snap. Then a second flash — the probe — arrives a known delay later and asks: is the retinal still bent, or already straight? Repeat the experiment at many delays, from a few femtoseconds up to long after the snap, and a picture builds up frame by frame. The Schoenlein team fired a 35 fs pump at 500 nm and read the answer at each delay: by about 200 fs, the molecule had already straightened. The measurement is a triumph of asking a very fast question very quickly.' },
    { kind: 'callout', tone: 'warn', title: 'The snap is not the moment you see', text: 'Do not confuse the first domino with the whole row falling. The 200 femtoseconds belong to the shape change alone — the very first photochemical step. The full act of seeing takes far longer: the protein must shudder, the cell must amplify the signal, the nerve must carry it, and the brain must interpret it. The lesson’s astonishing number is honest, but it is a starting gun, not a finish line. Say it carefully: the photoisomerization completes in about 200 fs; seeing itself is a slower story that begins there.' },
    { kind: 'callout', tone: 'definition', title: 'Photoisomerization, defined', text: 'PHOTOISOMERIZATION is a change of molecular shape caused by the absorption of light: in the eye, 11-cis-retinal straightens to all-trans-retinal in about 200 femtoseconds after absorbing a photon near 498 nm. In five-year-old words: light walks into the pocket, and the little key inside snaps from bent to straight — faster than anything else in the cell can even react.' },
    { kind: 'heading', text: 'The Speed Race: Fifty Thousand to One' },
    { kind: 'para', text: 'Put the two clocks side by side. The shape change: 200 fs, which is 2 × 10⁻¹³ s. The fluorescence canon from the Jablonski register: 10⁻⁸ s. Divide the slow by the fast: 10⁻⁸ ÷ (2 × 10⁻¹³) = 5 × 10⁴ — fifty thousand. The snap is fifty thousand times faster than the glow would be. Or say it the other way: in the time one excited molecule would need to breathe out a fluorescent photon, retinal could snap, relax, and snap again fifty thousand times. The comparison is not fair, and that unfairness is the point. Evolution built a detector whose first move outruns every way the energy could escape.' },
    { kind: 'figure', caption: 'the speed race: the 200 fs shape change against the 10⁻⁸ s fluorescence canon on one log ruler, fifty thousand to one', svg: fphys11U(680, 340, 'The speed contrast bars: two horizontal bars on a log time axis from 10 to the minus 15 seconds to 10 to the minus 6 seconds, a short bar for the 200 femtosecond shape change and a long bar for the 10 to the minus 8 second fluorescence canon, with a 50000 times ratio label between them', [
      t11u(340, 26, 'the speed race — the snap against the glow', 15, f11U.ink, 'middle', '700'),
      t11u(110, 96, 'the shape change', 12, f11U.ink, 'end', '700'),
      t11u(110, 114, '200 fs', 11, f11U.amber, 'end'),
      b11u(120, 84, 123, 20, f11U.amber, f11U.amber, 4),
      t11u(251, 99, '200 fs = 2 × 10⁻¹³ s', 11, f11U.amber, 'start', '700'),
      t11u(110, 176, 'the fluorescence canon', 12, f11U.ink, 'end', '700'),
      t11u(110, 194, 'the competing exit', 11, f11U.red, 'end'),
      b11u(120, 164, 373, 20, f11U.red, f11U.red, 4),
      t11u(501, 179, '10⁻⁸ s', 11, f11U.red, 'start', '700'),
      l11u(120, 216, 600, 216, f11U.ink, 1.4),
      t11u(120, 234, '10⁻¹⁵', 10.5, f11U.ink, 'middle'), t11u(280, 234, '10⁻¹²', 10.5, f11U.ink, 'middle'), t11u(440, 234, '10⁻⁹', 10.5, f11U.ink, 'middle'), t11u(600, 234, '10⁻⁶', 10.5, f11U.ink, 'middle'),
      t11u(360, 250, 'seconds — the log ruler squeezes nine powers of ten into one line', 10.5, f11U.mid, 'middle'),
      b11u(40, 262, 600, 42, f11U.panel, f11U.teal, 8),
      t11u(340, 280, 'the snap outruns the glow by 50,000× — the energy is spent on shape before light can leave', 11.5, f11U.ink, 'middle', '700'),
      t11u(340, 298, 'a race won is a signal sent — that is why vision works', 11, f11U.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The bars make the race visible. On a ruler where every tick is a thousand times the last, the shape change is a short stub near the left end, and the fluorescence canon stretches far to the right. Between them sits the ratio: fifty thousand to one. Think of what that means for the cell. A photon arrives, and the detector must decide what to do with its energy. If the molecule dithered — if it took the fluorescent route — the energy would leave as a useless glow and the cell would never know. Instead the snap happens first, every time, and the cell gets its message. Speed is not a luxury in photoreceptors. Speed is the mechanism.' },
    { kind: 'para', text: 'Run the thought experiment the other way. Suppose the snap were slow — suppose the shape change needed a full 10⁻⁸ s, the same as the fluorescent exit. Then the two paths would race neck and neck, and in many molecules the glow would win. Those photons would leave the eye as wasted light, and the dimmest scenes would simply fail to report themselves. Night vision would collapse first, because it lives on single coins that cannot afford to lose a race. The measured 50,000× margin is therefore not a decorative number. It is the safety margin that makes single-photon detection reliable rather than lucky.' },
    { kind: 'callout', tone: 'insight', title: 'Speed is the amplifier’s guarantee', text: 'Every detector needs its first step to be decisive. A camera pixel, a radio antenna, a rod cell — each must convert its arriving signal into something usable before the energy dribbles away. The retinal snap is nature’s version of a decisive first step: at 200 fs it is so much faster than every competing decay that essentially every absorbed photon becomes a signal. The 50,000× ratio is the size of that guarantee. When you meet any photochemical detector, physical or biological, ask the same question this lesson asked: how fast is the first step, and what does it beat?' },
    { kind: 'heading', text: 'The Threshold: Five to Fourteen Rods' },
    { kind: 'para', text: 'How dim a flash can you actually see? The answer was measured in 1942, in a famous experiment by Hecht, Schlaer and Pirenne, and it is one of the most beautiful results in biology. They flashed tiny bursts of light at volunteers in a dark room and lowered the intensity until the volunteers could no longer tell whether a flash had happened. The threshold landed at a startling place: between five and fourteen rods, each absorbing a single photon, are enough for the eye to report a flash. Not millions of photons. A handful. Each rod signals the absorption of one photon — one coin, one door, one whisper — and a small choir of those whispers is enough for the brain to say: light happened.' },
    { kind: 'para', text: 'Why a choir rather than a solo? Because any real detector is noisy. A single rod can occasionally signal without a photon — a random thermal jolt, a stray molecular event — and a brain that trusted one whisper would report flashes that never happened. Requiring several rods to agree at once filters that noise. Five to fourteen coincident whispers are vanishingly unlikely to be accidents, so the report is trustworthy. The threshold is therefore not a statement about the physics of one photon — one photon is always enough to twist one key — but a statement about the statistics of honest reporting.' },
    { kind: 'para', text: 'This threshold also explains a familiar experience: walking from bright sunshine into a dark cinema. For the first minute you see almost nothing. Then, slowly, the room reveals itself — seats, aisles, the glow of the exit sign. Your rods are not broken at the start; they are simply still reset from the bright light, their pockets empty of ready keys. As the minutes pass, more keys are re-bent, more pockets refill, and the choir grows. Patience in the dark is not a mood. It is retinal chemistry doing its slow maintenance while the fast snap waits for its next coin.' },
    { kind: 'figure', caption: 'the cone census: three stick heights at 420, 530 and 560 nm, the S, M and L families that share the daylight register', svg: fphys11U(680, 330, 'The cone census: three vertical sticks rising from a wavelength axis running from 400 to 600 nanometres, at 420 nanometres labelled S-cones, at 530 nanometres labelled M-cones, and at 560 nanometres labelled L-cones, with a verdict strip naming the three-family colour register', [
      t11u(340, 26, 'the cone census — three families, three peaks', 15, f11U.ink, 'middle', '700'),
      l11u(80, 290, 620, 290, f11U.ink, 2),
      b11u(127, 120, 14, 170, f11U.teal, f11U.teal, 5),
      t11u(134, 106, 'S ~420 nm', 11.5, f11U.tealInk, 'middle', '700'),
      b11u(424, 100, 14, 190, f11U.amber, f11U.amber, 5),
      t11u(431, 86, 'M ~530 nm', 11.5, f11U.amber, 'middle', '700'),
      b11u(505, 94, 14, 196, f11U.orange, f11U.orange, 5),
      t11u(512, 80, 'L ~560 nm', 11.5, f11U.orange, 'middle', '700'),
      t11u(134, 308, 'S-cones', 11, f11U.ink, 'middle', '700'), t11u(431, 308, 'M-cones', 11, f11U.ink, 'middle', '700'), t11u(512, 308, 'L-cones', 11, f11U.ink, 'middle', '700'),
      t11u(80, 292, '400', 10.5, f11U.ink, 'middle'), t11u(350, 292, '500', 10.5, f11U.ink, 'middle'), t11u(620, 292, '600', 10.5, f11U.ink, 'middle'),
      b11u(40, 318, 600, 0.1, f11U.panel, f11U.panel, 0),
    ]) },
    { kind: 'para', text: 'The rods own the night, but the day belongs to their cousins, the cones. The figure shows the census of human cones, and it is a census of three families. The S-cones peak near 420 nm, at the violet edge of sight. The M-cones peak near 530 nm, in the green. The L-cones peak near 560 nm, in the yellow-green. Each family is a different version of the same opsin protein, tuned to its own wavelength, and your brain compares the three families’ signals the way a cook compares three ingredients. From that comparison comes every colour you have ever named. The rods, with their 498 nm peak, sit apart — a fourth tuner built for dimness rather than for colour.' },
    { kind: 'para', text: 'Think about how three tuners make a whole rainbow of sensations. A pure 580 nm light arrives: it excites the L-family strongly, the M-family weakly, and the S-family barely at all. A pure 500 nm light arrives: now M and L answer more evenly. The brain never sees the wavelengths themselves — it sees only the three loudness readings, and from their pattern it manufactures the colour. That is why different spectral recipes can produce the same perceived colour: what matters is the triplet of responses, not the recipe of lights. The cone census is the palette; your brain is the painter.' },
    { kind: 'para', text: 'The three-family design also explains a limitation worth knowing. Because every colour you see is a triplet of three loudness readings, two different light recipes can land on the same triplet — and then they look identical, even though the lights themselves are different. A screen glowing with mixed red and green pixels can match a pure yellow lamp, though the physical spectra share almost nothing. Your eye is not a spectrometer. It is a comparing machine, and it compares exactly three signals. That is enough for every colour of daily life, and it is the honest reason colour displays can trick you with so little.' },
    { kind: 'para', text: 'One more piece of the mechanism deserves a bow before the chapter closes. The straightened all-trans retinal cannot simply snap back to its bent 11-cis shape on its own — the reverse reaction needs help. The cell carries out a slow chemical reset: it re-bends the key, recharges the pocket, and returns the rhodopsin to its waiting state. This is why a very bright flash leaves you briefly blind in that spot — the local rods have spent their keys and must reset before they can report again. The reset is chemistry too, and it reminds us that a detector is not just a catcher of light but a whole maintenance system around the catch.' },
    { kind: 'heading', text: 'Closing the Register' },
    { kind: 'para', text: 'Now the chapter’s whole register closes, and it closes on you. Light from this page enters your eye. A 498 nm photon — worth 3.99 × 10⁻¹⁹ J alone, 240.2 kJ mol⁻¹ by the mole — lands in a retinal pocket. The bent chain snaps straight in 200 fs, fifty thousand times faster than any glow could steal the energy. The protein feels the snap and starts an electrical whisper. The whisper becomes a nerve signal, the signal becomes a thought, and the thought is: I am reading a sentence. That is the photochemistry of vision — one photon, one door, one snap, one sight. The deep wiring of the brain belongs to the biology shelf, and the atmospheric light that delivers the photons belongs to the environmental book. What happens in between — the catch, the price, the snap — is chemistry, and now it is yours.' },
    { kind: 'table', caption: 'the vision register — the chapter’s pinned numbers gathered in one place', head: ['register entry', 'pinned value', 'what it means'], rows: [
      ['rhodopsin λmax', '498 nm', 'the green-blue wavelength the rods drink most eagerly'],
      ['the visual photon', '3.99 × 10⁻¹⁹ J', 'one coin at the peak — almost nothing alone'],
      ['the visual einstein', '240.2 kJ mol⁻¹', 'a mole of 498 nm coins — real, twist-worthy money'],
      ['the photoisomerization', '~200 fs', '11-cis snaps to all-trans — the first step of seeing'],
      ['the speed contrast', '50,000×', 'the snap outruns the 10⁻⁸ s fluorescence canon'],
      ['the seeing threshold', '5 to 14 rods', 'each absorbing one photon — the dimmest reportable flash'],
      ['the cone census', 'L ~560, M ~530, S ~420 nm', 'the three families behind every colour you name'],
    ] },
    { kind: 'para', text: 'Read the table as the chapter’s last will and testament. Every number in it was measured, not invented: the 498 nm peak by Nathans in 1990, the 200 fs snap by Schoenlein and his team in 1991, the five-to-fourteen rod threshold by Hecht, Schlaer and Pirenne in 1942, the cone peaks by the patient mapping summarized in Webvision. Together they say one thing in seven voices: seeing is a photochemical event, and it is astonishingly fast, astonishingly sensitive, and completely governed by the laws this chapter has taught. When you next stand under the night sky and notice a faint star, remember the choir of rods that made it possible — a handful of photons, a handful of snaps, one thought.' },
    { kind: 'para', text: 'Look back once over the whole chapter from this last landing. Lesson 11.1 gave the two laws that govern every photon’s arrival. Lesson 11.2 taught you to count what the light achieved per coin. Lesson 11.3 gave the staircase and its clocks. Lesson 11.4 showed the planet’s own photochemistry, the ozone shield that decides which coins ever reach the ground. And this lesson planted the same physics inside your own eye. Five lessons, one arc: light arrives, is priced, is counted, is timed, and finally is understood — by a molecule small enough to sit on the head of a pin, inside a cell small enough to hide behind a hair. The photochemistry of the flask and the photochemistry of the eye are one subject. That is the chapter’s real conclusion.' },
    { kind: 'terms', items: [
      { term: 'rhodopsin', def: 'the rod cell’s light-drinking protein, folded around retinal; its absorption peaks at λmax = 498 nm.' },
      { term: 'retinal', def: 'the small molecule seated in rhodopsin’s pocket — the eye’s coin pocket, which changes shape when it absorbs a photon.' },
      { term: '11-cis-retinal', def: 'the bent, spring-loaded shape of retinal before it meets light, kinked at the eleventh bond along its chain.' },
      { term: 'all-trans-retinal', def: 'the straight, relaxed shape retinal snaps into after absorbing a photon — the shape change that starts vision.' },
      { term: 'photoisomerization', def: 'a light-caused change of molecular shape; in the eye it completes in about 200 femtoseconds.' },
      { term: 'femtosecond (fs)', def: 'one 10⁻¹⁵ of a second — the timescale on which the retinal snap happens.' },
      { term: 'rod cells', def: 'the retina’s dim-light photoreceptors; 5 to 14 of them, each absorbing one photon, can report a flash.' },
      { term: 'cone cells (S, M, L)', def: 'the colour photoreceptors, peaking near 420, 530 and 560 nm respectively — the three-family colour register.' },
    ] },
    { kind: 'exercises', title: 'Watch the light work', sets: [
      { level: 'L3', questions: [
        { q: 'A 498 nm photon arrives in a retinal pocket. Price it two ways: the energy of the single photon in joules, and the bank of one mole of such photons in kJ mol⁻¹. Use hc = 1.986 × 10⁻²⁵ J m and Avogadro’s number 6.022 × 10²³ per mole.',
          solution: 'Sol. Price one coin with E = hc/λ: 1.986 × 10⁻²⁵ J m ÷ 498 × 10⁻⁹ m = 3.99 × 10⁻¹⁹ J. Now, bank the crowd: multiply by Avogadro’s number, 3.99 × 10⁻¹⁹ × 6.022 × 10²³ = 2.402 × 10⁵ J per mole. So, convert to kilojoules: 2.402 × 10⁵ J = 240.2 kJ mol⁻¹ — the visual einstein. Hence, one visual photon is worth 3.99 × 10⁻¹⁹ J alone and 240.2 kJ mol⁻¹ by the mole, the exact figures the chapter pins.',
          answer: 'E = 3.99 × 10⁻¹⁹ J per photon; one mole banks 240.2 kJ mol⁻¹',
          figures: [{ caption: 'the 498 nm price walk: 3.99 × 10⁻¹⁹ J per photon, banked to 240.2 kJ mol⁻¹ by the mole.', svg: fphys11U(640, 310, 'The 498 nanometre price walk ledger: a box for the measured wavelength 498 nanometres, a box for the single-photon price 3.99 times 10 to the minus 19 joules, a box for the mole bank 240.2 kilojoules per mole, and a teal verdict calling it the visual einstein', [
            t11u(320, 24, 'the visual photon — priced alone and by the mole', 14, f11U.ink, 'middle', '700'),
            b11u(40, 44, 560, 44, f11U.white, f11U.sep, 6),
            t11u(320, 64, 'the colour: λ = 498 nm — rhodopsin’s peak', 12, f11U.ink, 'middle', '700'),
            t11u(320, 80, 'the green-blue heart of daylight', 11, f11U.tealInk, 'middle'),
            a11u(320, 90, 320, 104, f11U.amber, 2),
            b11u(40, 106, 560, 44, f11U.white, f11U.sep, 6),
            t11u(320, 126, 'one coin: E = hc/λ = 3.99 × 10⁻¹⁹ J', 12, f11U.ink, 'middle', '700'),
            t11u(320, 142, '1.986 × 10⁻²⁵ ÷ 498 × 10⁻⁹ — almost nothing alone', 11, f11U.tealInk, 'middle'),
            a11u(320, 152, 320, 166, f11U.amber, 2),
            b11u(40, 168, 560, 44, f11U.white, f11U.sep, 6),
            t11u(320, 188, 'the crowd: 240.2 kJ mol⁻¹', 12, f11U.ink, 'middle', '700'),
            t11u(320, 204, '3.99 × 10⁻¹⁹ × 6.022 × 10²³ ÷ 1000 — the visual einstein', 11, f11U.tealInk, 'middle'),
            a11u(320, 214, 320, 228, f11U.amber, 2),
            b11u(40, 230, 560, 48, f11U.panel, f11U.teal, 6),
            t11u(320, 250, 'verdict: real money by the mole — enough to snap the pocket’s key', 12, f11U.ink, 'middle', '700'),
            t11u(320, 268, 'the same E = hc/λ law that priced every lamp in this chapter', 11, f11U.tealInk, 'middle'),
          ]) }] },
        { q: 'The retinal snap takes about 200 fs. The fluorescence canon from the Jablonski register is 10⁻⁸ s. By what factor does the snap outrun the glow? Show the division and say what winning that race does for the eye.',
          solution: 'Sol. Dress both clocks in seconds: the snap is 200 fs = 200 × 10⁻¹⁵ = 2 × 10⁻¹³ s, and the glow is 10⁻⁸ s. Now, divide the slow by the fast: 10⁻⁸ ÷ (2 × 10⁻¹³) = 0.5 × 10⁵ = 5 × 10⁴. So, read the factor in plain words: fifty thousand. Hence, the shape change spends the photon’s energy fifty thousand times sooner than any glow could steal it — the snap wins the race, the protein feels it, and the cell gets its signal instead of a useless breath of light.',
          answer: '10⁻⁸ ÷ (2 × 10⁻¹³) = 5 × 10⁴ — the snap outruns the glow by 50,000×, and that victory is the signal' },
        { q: 'Read the cone census: which family peaks nearest 420 nm, which nearest 530 nm, and which nearest 560 nm? Then say which family the rods resemble, given rhodopsin’s 498 nm peak sits between the M and L cone peaks.',
          solution: 'Sol. Match each peak to its owner: 420 nm belongs to the S-cones, 530 nm to the M-cones, and 560 nm to the L-cones. Now, place the rods on the same ruler: rhodopsin peaks at 498 nm, which sits between the M-cone’s 530 and nothing at all below it until the S-cone’s 420 — in fact 498 lies between S and M. So, say what the resemblance is: the rods are tuned near the middle of the daylight band, close kin to the M-family’s green, but they serve dimness while the cones serve colour. Hence, S owns 420, M owns 530, L owns 560, and the rods stand as a fourth tuner at 498 nm.',
          answer: 'S-cones ~420 nm, M-cones ~530 nm, L-cones ~560 nm; rhodopsin’s 498 nm sits between the S and M peaks — a fourth tuner built for dim light' },
      ] },
      { level: 'L5', questions: [
        { q: 'The Hecht–Schlaer–Pirenne threshold says 5 to 14 rods, each absorbing one photon, can report a flash. A dim flash delivers exactly 5 photons spread over 5 rods, and a dimmer one delivers 2 photons over 2 rods. Which flash can the eye honestly report, and why does the answer not violate the one-photon-per-rod law?',
          solution: 'Sol. Apply the threshold honestly: the eye needs between 5 and 14 rods each signaling one absorbed photon. Now, test the first flash: 5 photons over 5 rods is exactly 5 rods signaling — the bottom edge of the threshold, so the eye can report it, though barely. So, test the second: 2 photons over 2 rods gives only 2 signals, below the threshold of 5, so the flash goes unreported. Hence, the five-photon flash is seen and the two-photon flash is not — and no rod ever needs to absorb more than one photon, so the one-photon law stands untouched.',
          answer: 'the 5-photon flash (5 rods, one photon each) is reportable at the threshold’s edge; the 2-photon flash is not — the one-photon-per-rod law is never broken',
          figures: [{ caption: 'the photon-count walk: a row of rods each holding one photon, with the 5-to-14 threshold bracket and the one-thought verdict.', svg: fphys11U(640, 330, 'The photon-count walk diagram: a row of nine rod circles each holding one photon dot, a bracket beneath reading 5 to 14 rods, and a verdict bar reading one thought — the dimmest flash the eye can report', [
            t11u(320, 24, 'how few photons make a thought?', 14, f11U.ink, 'middle', '700'),
            c11u(120, 120, 16, f11U.panel, f11U.amber, 2), d11u(120, 120, f11U.amber, 5),
            c11u(180, 120, 16, f11U.panel, f11U.amber, 2), d11u(180, 120, f11U.amber, 5),
            c11u(240, 120, 16, f11U.panel, f11U.amber, 2), d11u(240, 120, f11U.amber, 5),
            c11u(300, 120, 16, f11U.panel, f11U.amber, 2), d11u(300, 120, f11U.amber, 5),
            c11u(360, 120, 16, f11U.panel, f11U.amber, 2), d11u(360, 120, f11U.amber, 5),
            c11u(420, 120, 16, f11U.panel, f11U.amber, 2), d11u(420, 120, f11U.amber, 5),
            c11u(480, 120, 16, f11U.panel, f11U.amber, 2), d11u(480, 120, f11U.amber, 5),
            c11u(540, 120, 16, f11U.panel, f11U.amber, 2), d11u(540, 120, f11U.amber, 5),
            c11u(600, 120, 16, f11U.panel, f11U.amber, 2), d11u(600, 120, f11U.amber, 5),
            t11u(360, 90, 'each rod drinks exactly one photon — one coin, one door', 11, f11U.tealInk, 'middle', '700'),
            l11u(104, 158, 104, 172, f11U.ink, 1.6), l11u(104, 172, 616, 172, f11U.ink, 1.6), l11u(616, 172, 616, 158, f11U.ink, 1.6),
            t11u(360, 192, 'the threshold: 5 to 14 rods signaling', 12, f11U.ink, 'middle', '700'),
            t11u(360, 212, 'below five whispers the brain reports nothing', 11, f11U.tealInk, 'middle'),
            b11u(40, 232, 560, 48, f11U.panel, f11U.teal, 6),
            t11u(320, 252, 'verdict: one thought from a handful of coins', 12, f11U.ink, 'middle', '700'),
            t11u(320, 270, 'the dimmest flash you can see is a choir, never a solo', 11, f11U.tealInk, 'middle'),
            b11u(40, 288, 560, 30, f11U.panel2, f11U.amber, 6),
            t11u(320, 308, 'Hecht, Schlaer and Pirenne measured this in 1942 — and it still astonishes', 11, f11U.ink, 'middle', '700'),
          ]) }] },
        { q: 'In one fluorescent lifetime of 10⁻⁸ s, how many 200 fs retinal snaps could happen one after another? Show the count and compare it with the chapter’s 50,000× speed ratio.',
          solution: 'Sol. Write the snap in seconds: 200 fs = 2 × 10⁻¹³ s. Now, divide the fluorescent wait by the snap time: 10⁻⁸ ÷ (2 × 10⁻¹³) = 5 × 10⁴ = 50,000 snaps. So, compare with the pinned ratio: the speed contrast of this lesson is exactly 50,000× — the same number seen from the other side. Hence, one fluorescent lifetime holds fifty thousand back-to-back snaps; the eye’s first move could complete fifty thousand times before a single glowing exit could finish once.',
          answer: '10⁻⁸ ÷ (2 × 10⁻¹³) = 50,000 snaps — the same 50,000× ratio counted out as events' },
        { q: 'The 300 nm einstein banks 399.2 kJ mol⁻¹ (lesson 11.1) and the visual 498 nm einstein banks 240.2 kJ mol⁻¹. Compute the ratio 240.2 ÷ 399.2, and explain in one sentence why the eye’s peak sits on the cheaper coin rather than the richer one.',
          solution: 'Sol. Take the ratio of the two banks: 240.2 ÷ 399.2 = 0.60 — the visual einstein is sixty percent of the 300 nm einstein. Now, recall lesson 11.4’s shield: ozone drinks the 200-310 nm band, so almost no 300 nm photons ever reach the ground where eyes live. So, weigh the two facts together: a 300 nm detector would wait for coins that the atmosphere confiscates, while 498 nm coins arrive in abundance whenever the sun is up. Hence, the eye tuned itself to the coin the sky actually delivers — sixty percent of the richer price, but reliably present — which is the honest photochemical answer.',
          answer: '240.2 ÷ 399.2 = 0.60 — the visual einstein is 60% of the 300 nm one, and the eye peaks there because ozone removes nearly all 300 nm photons before they reach the ground' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'Rhodopsin, the rod cell’s light-drinking protein, absorbs most eagerly at',
        options: ['498 nm', '400 nm', '530 nm', '560 nm', '600 nm'],
        answer: 0,
        explain: 'Nathans’ 1990 measurement pins rhodopsin’s λmax at 498 nm, option A — the green-blue heart of daylight. Option B is the violet edge where the curve hugs the floor. Option C is the M-cone’s peak, a different family. Option D is the L-cone’s peak. Option E is deep in the red-orange, where rhodopsin barely drinks at all.' },
      { q: 'A single 498 nm photon carries',
        options: ['240.2 kJ', '498 J', '6.022 × 10²³ J', '3.99 × 10⁻¹⁹ J', '2.49 kJ mol⁻¹'],
        answer: 3,
        explain: 'E = hc/λ at 498 nm gives 3.99 × 10⁻¹⁹ J, option D — the honest single-coin price. Option A is the mole bank 240.2 kJ mol⁻¹ dressed as a single photon’s worth. Option B is the bare wavelength number wearing joules it never earned. Option C is Avogadro’s count, not an energy. Option E is the thermal coin kT from lesson 11.1, a different register entirely.' },
      { q: 'The snap from 11-cis-retinal to all-trans-retinal takes about',
        options: ['10⁻⁸ s', '10⁻⁴ s', '200 femtoseconds', '10⁻¹⁵ s', 'one full second'],
        answer: 2,
        explain: 'The Schoenlein 1991 experiment timed the photoisomerization at about 200 fs, option C — the shape change that starts vision. Option A is the fluorescence canon the snap outruns. Option B sits in the phosphorescence band, the slowest glow of all. Option D is the absorption climb itself, even faster than the snap. Option E is a human timescale — on it, the snap happens ten trillion times over.' },
      { q: 'Why does the retinal snap beat every competing energy exit in the cell?',
        options: ['fluorescence needs two photons to happen', 'retinal is unable to fluoresce at all', 'the 498 nm photon is too weak to excite anything', 'the cell pumps retinal dry of energy first', 'the 200 fs isomerization outruns the 10⁻⁸ s decay by 50,000×'],
        answer: 4,
        explain: 'The honest mechanism is option E: the snap takes 200 fs while the fluorescent exit needs 10⁻⁸ s, a 50,000× victory — the energy is spent on shape before any glow can steal it. Option A invents a two-photon law for a one-photon process. Option B is false: retinal can decay by light, it simply loses the race. Option C contradicts the pinned 3.99 × 10⁻¹⁹ J coin. Option D describes no real mechanism — the pocket waits full, not empty.' },
      { q: 'The dimmest flash a human eye can honestly report is',
        options: ['about one million photons', 'a full einstein of photons', '5 to 14 rods each absorbing one photon', 'only ultraviolet photons', 'nothing at all — the eye needs a steady lamp'],
        answer: 2,
        explain: 'The Hecht–Schlaer–Pirenne threshold of 1942 lands at 5 to 14 rods each signaling one absorbed photon, option C — a choir, never a solo. Option A overstates the count by some five orders of magnitude. Option B welds the mole unit onto a handful of coins. Option D is backwards: the rods work at 498 nm, and UV never reaches the ground anyway. Option E denies the measured threshold outright.' },
    ] },
  ],
}


export const chapter11: Chapter = {
  number: 11,
  slug: 'photochemistry-taster',
  title: 'Photochemistry and the Photophysical Register',
  summary:
    'The light-driven register closed whole: the Grotthuss-Draper and Stark-Einstein laws with the photon priced per mole; quantum yield as the efficiency ledger from the lossy 0.4 to the 10⁶ chain; the Jablonski diagram read with every clock from the 10⁻¹⁵ s climb to the 10⁻¹ s afterglow; the atmospheric Chapman shield previewed for the environmental book; and the photochemistry of vision — one 498 nm photon, one 200 fs snap, one sight.',
  status: 'complete',
  lessons: [lessonFphys1101, lessonFphys1102, lessonFphys1103, lessonFphys1104, lessonFphys1105],
}
