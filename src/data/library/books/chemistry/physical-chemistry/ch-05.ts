import type { Chapter, Lesson } from '../../../types'

/**
 * Physical Chemistry — chapter 5 "Electrochemistry (the fold)"
 * (CLOSED COMPLETE by the CHEMISTRY LANE RUN 19, 2026-12-16 — the 23:35 IST
 * fire; the ground + three seats banked by RUN 18's open bank (2026-12-16),
 * seats 5.1/5.2 written this run orchestrator-side from the banked SPEC_CORE
 * after the agent waves died empty (the RUN 18 deferral ladder), every lesson
 * staged-written then engine-gated; helper families V/W/X/Y/Z disjoint).
 *
 * The five seats: 5.1 'The Cell Architecture' (6,193 words; the Daniell
 * anatomy — anode oxidation, cathode reduction, the salt bridge's neutrality
 * service, the wire's electron road; the SHE zero and the six-station
 * reduction-potential ladder Li −3.05 / Zn −0.76 / H 0.00 / Cu +0.34 /
 * F₂ +2.87; the derivation E°cell = cathode − anode from Gibbs additivity
 * with the 0.34 − (−0.76) = 1.10 V register; cell notation Zn(s)|Zn²⁺(1 M)||
 * Cu²⁺(1 M)|Cu(s) with the Pt(s)|H₂(g)|H⁺(aq) inert rider; the zinc-pot
 * verdict 1.10 V > 0; the galvanic-vs-electrolytic mirror; the Cu/Ag⁺ read
 * 0.80 − 0.34 = 0.46 V); 5.2 'The EMF Ledger' (6,013 words; ΔrG° = −nFE°cell
 * priced on F = 96487 with the −212.27 kJ mol⁻¹ Daniell register, the
 * spontaneity teller E° > 0 ⟺ ΔG° < 0 ⟺ K > 1, the converter
 * log Kc = nE°cell/0.059 at 298 K with the Daniell 37.288 → 2 × 10³⁷ and
 * Example 2.2's 15.6 → 3.92 × 10¹⁵, the same-n law on the Ni + 2Ag⁺ register
 * 1.05 V, the twin constants 96487/0.059 and 96485/0.0592 with the OpenStax
 * Fe + 2Ag⁺ −240.6 kJ mol⁻¹ / K 1.3 × 10⁴² and Sn + 2Cu²⁺ → Sn²⁺ + 2Cu⁺
 * −56.2 kJ mol⁻¹ / K 6.8 × 10⁹ registers, our Zn + 2Ag⁺ walk 1.56 V /
 * −301.04 kJ mol⁻¹ / log K 52.88); 5.3 'Nernst Applied' (6,439 words; the
 * Example 2.1 walk log Q 7.1139 → E 2.96 V, the decay line's floor at
 * Q = Kc, the concentration cell +0.021 V, the pH register −0.059 × pH);
 * 5.4 'Kohlrausch and Faraday' (6,730 words; the Λ°m census 271.6/266.0/
 * 390.5, the Ostwald reunion Ka 1.78 × 10⁻⁵, the Faraday ledger 900 C →
 * 0.2938 g Cu); 5.5 'Batteries, Fuel Cells and Corrosion' (7,090 words; the
 * mercury constancy register, the lead-storage loop, the fuel-cell ledger
 * −474.3 kJ per 2 mol H₂, corrosion's 1.67 V cathodic-anodic pairing).
 *
 * Rasters: 5 AI-generated scenes (instrument (b)) under
 * /figures/physical-chemistry/, all through the double NO-WATERMARK GATE
 * (native + corner composites + the vision strict sweep — the RUN 18 401
 * wall had deferred these five slots; the credential plane healed by RUN 19).
 *
 * Laws carried: KaTeX dollar law (all math in $...$, SVG text carries none),
 * the caret law (^ only inside $...$), the TeX-escape law (doubled backslashes),
 * amendment-16 SVG label law (labels >= 12px, badges >= 10.5 dark-on-light-disc,
 * crossed-circle chips BESIDE text, never through it), no-leak law (the folded
 * pool lines never named), the honesty law (every number pinned or trivially
 * derivable — pin_check_fphys5.py 87/87).
 */

// Seat 5.1 · 'The Cell Architecture' · helper family V (fpV / fpV2 / fphysV / pv*)
// — names disjoint from every sibling seat's helpers (W owns pw*, X owns px*,
//   Y owns py*, Z owns pz*; ch.4 used O-U: po/pp/pq/pr/ps/pt/pu), per the chapter contract.

const fpV = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5', zn: '#64748b', cu: '#d97706' }
const fpV2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphysV = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
const pvTxt = (x: number, y: number, s: string, size = 13, color = fpV.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fpV2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pvLine = (x1: number, y1: number, x2: number, y2: number, color = fpV.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pvBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pvCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pvArrow = (x1: number, y1: number, x2: number, y2: number, color = fpV.ink, w = 1.8, dash = ''): string =>
  pvLine(x1, y1, x2, y2, color, w, dash) + pvCircle(x2, y2, 3.5, color)
const pvDot = (cx: number, cy: number, fill = fpV.orange): string => pvCircle(cx, cy, 4.5, fill)

/* Figure 1 geometry — the Daniell anatomy: two beaker boxes joined by a salt-bridge
 * box and a top wire carrying a voltmeter disc; electrode strips descend from the
 * wire and END 2px above the liquid zones (no shape crossings); half-reactions and
 * stock notes live inside the liquid boxes; the 1.10 V read-out seats under the disc. */

/* Figure 2 geometry — the SHE-referenced ladder: a vertical potential axis with a
 * 42.2 px-per-volt scale from +3.0 down to −3.4, six station rungs at the pinned
 * values (+2.87, +0.80, +0.34, 0.00, −0.76, −3.05), each named on the right at its
 * own baseline; a dashed zero line carries the SHE seat. */

/* Figure 3 geometry — the galvanic-vs-electrolytic mirror: two side-by-side panels
 * with mirrored line censuses, no cross-panel arrows; a centre chip carries the
 * 'one anatomy' verdict below both. */

/* Figure 4 geometry — the notation strip: the cell's line of type in one wide box,
 * six read-out rows beneath (left half-cell, the double bar, the right half-cell,
 * the single bars, the order law, the inert rider), no leader lines. */

/* Solution figure S1 geometry — the zinc-pot verdict walk: three columns (pairing,
 * seat, verdict) over a ledger box; every number pinned (0.34, −0.76, 1.10). */

/* Solution figure S2 geometry — the Zn | Ag⁺ notation construction: two half boxes,
 * the assembled notation box, the E° read-out at 1.56 V. */


// Seat 5.2 · 'The EMF Ledger' · helper family W (fpW / fpW2 / fphysW / pw*)
// — names disjoint from every sibling seat's helpers (V owns pv*, X owns px*,
//   Y owns py*, Z owns pz*; ch.4 used O-U: po/pp/pq/pr/ps/pt/pu), per the chapter contract.

const fpW = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fpW2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphysW = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
const pwTxt = (x: number, y: number, s: string, size = 13, color = fpW.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fpW2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pwLine = (x1: number, y1: number, x2: number, y2: number, color = fpW.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pwBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pwCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pwArrow = (x1: number, y1: number, x2: number, y2: number, color = fpW.ink, w = 1.8, dash = ''): string =>
  pwLine(x1, y1, x2, y2, color, w, dash) + pwCircle(x2, y2, 3.5, color)
const pwDot = (cx: number, cy: number, fill = fpW.orange): string => pwCircle(cx, cy, 4.5, fill)

/* Figure 1 geometry — the sign-teller gauge: three lens panels (electrical, Gibbs,
 * equilibrium) with mirrored sign rows, over one wide verdict box carrying the
 * equivalence chain and the two conversions. No cross-panel arrows. */

/* Figure 2 geometry — the ΔG° = −nFE° anatomy strip: the conversion line in one
 * wide box, the Daniell numbers riding in a read-out box beneath (n = 2, F = 96487,
 * E° 1.10 → −212.27 kJ mol⁻¹), and a caption line seating the units story. */

/* Figure 3 geometry — the E° → K converter ladder: the converter line in a box,
 * two worked stations beneath (the Daniell at log Kc 37.288, the Cu | Ag⁺ register
 * at log Kc 15.6), each station a panel with its two-line read-out. */

/* Figure 4 geometry — the EMF arithmetic anatomy: the cathode chip and the anode
 * chip with their pinned rows, the minus disc between them, the 1.10 V read-out
 * box beneath, no leader lines. */

/* Solution figure S1 geometry — the 0.4596 → 0.46 rounding walk: three columns
 * (NCERT rows, OpenStax finer rows, the rounding verdict) over a ledger box. */

/* Solution figure S2 geometry — the Zn | Ag⁺ ledger construction: three lens boxes
 * (electrical 1.56 V, Gibbs −301.04, equilibrium log K 52.88) chained by arrows
 * over a summary box. */


// Seat 5.3 · 'Nernst Applied' · helper family X (fpX / fpX2 / fphysX / px*)
// — names disjoint from every sibling seat's helpers (V owns pv*, W owns pw*,
//   Y owns py*, Z owns pz*; ch.4 used O-U: po/pp/pq/pr/ps/pt/pu), per the chapter contract.

const fpX = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fpX2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphysX = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
const pxTxt = (x: number, y: number, s: string, size = 13, color = fpX.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fpX2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pxLine = (x1: number, y1: number, x2: number, y2: number, color = fpX.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pxBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pxCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pxArrow = (x1: number, y1: number, x2: number, y2: number, color = fpX.ink, w = 1.8, dash = ''): string =>
  pxLine(x1, y1, x2, y2, color, w, dash) + pxCircle(x2, y2, 3.5, color)
const pxDot = (cx: number, cy: number, fill = fpX.orange): string => pxCircle(cx, cy, 4.5, fill)

/* Figure 1 geometry — the Nernst anatomy strip: three term-boxes seated left to right
 * (E°cell · 0.059/n · log Q) over a wide read-out box carrying the Daniell form with
 * its pinned 1.10 V seat and the two endpoint behaviours (Q = 1 and Q = Kc). */

/* Figure 2 geometry — the E-vs-log Q decay line: straight-line fall in log Q space,
 * slope −0.0295 V per decade, endpoint dots at Q = 1 (E = 1.10 V) and Q = Kc (E = 0),
 * a mid dot at half the ledger (E = 0.55 V); no grid fabricated, endpoints pinned. */

/* Figure 3 geometry — the concentration-cell register: two zinc half-cells at 0.10 M
 * and 0.50 M, salt bridge between, wire above with electron-flow label, the voltmeter
 * disc reading +0.021 V, and the read-out box seating Q = 0.2, log Q = −0.699. */

/* Figure 4 geometry — the pH electrode strip: pH axis 0-14 with the E = −0.059 × pH
 * line falling across it, station dots at pH 1 / 7 / 13 carrying −0.059 / −0.414 /
 * −0.767 V, the SHE zero seated at pH 0. */

/* Solution figure S1 geometry — the Example 2.1 walk end-to-end: three columns
 * (census → log → verdict) over a ledger box seating n = 2 and E°cell = 3.17 V. */

/* Solution figure S2 geometry — the equilibrium ladder: three rungs of the concentration
 * cell (0.10||0.50 → 0.20||0.40 → 0.30||0.30) with the E read-outs +0.021 → +0.009 → 0. */

/* Solution figure S3 geometry — the Daniell decay ledger line: E vs log Q from the
 * standard 1.10 V seat to the dead cell at log Q = 37.288, slope chip seated below. */


// Seat 5.4 · 'Kohlrausch and Faraday' · helper family Y (fpY / fpY2 / fphysY / py*)
// — names disjoint from every sibling seat's helpers (V owns pv*, W owns pw*, X owns px*,
//   Z owns pz*), per the chapter contract.

const fpY = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fpY2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphysY = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
const pyTxt = (x: number, y: number, s: string, size = 13, color = fpY.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fpY2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pyLine = (x1: number, y1: number, x2: number, y2: number, color = fpY.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pyBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pyCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pyArrow = (x1: number, y1: number, x2: number, y2: number, color = fpY.ink, w = 1.8, dash = ''): string =>
  pyLine(x1, y1, x2, y2, color, w, dash) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`
const pyDot = (cx: number, cy: number, fill = fpY.orange): string => pyCircle(cx, cy, 4.5, fill)
const pyPoly = (points: string, stroke: string, w = 2.4, dash = ''): string =>
  `<polyline points="${points}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pyAxis = (x0: number, y0: number, x1: number, y1: number, labelX: string, labelY: string): string =>
  pyArrow(x0, y0, x1, y0, fpY.ink, 1.6) + pyArrow(x0, y0, x0, y1, fpY.ink, 1.6) +
  pyTxt(x1 + 30, y0 + 4, labelX, 13, fpY.ink, 'middle') +
  pyTxt(x0 - 34, y1 - 14, labelY, 13, fpY.ink, 'middle')
const pyChip = (cx: number, cy: number, color: string): string =>
  pyCircle(cx, cy, 10.5, fpY.white, color, 2.2) +
  pyLine(cx - 4.5, cy - 4.5, cx + 4.5, cy + 4.5, color, 2.2) +
  pyLine(cx - 4.5, cy + 4.5, cx + 4.5, cy - 4.5, color, 2.2)

/* Figure 1 geometry — the conductance pipeline: four stage boxes 470×70 at x=110, rows y 60/164/268/372;
 * chained by arrows at x=345 living only in the clear gaps, each arrow's move-label in the strip x 358→580;
 * numbered badges r=10.5 on light discs at x=86. */

/* Figure 2 geometry — the Λm–√c census: origin (90,345); x = 90 + 900·√c, y = 345 − 0.6875·Λm;
 * KCl line 198,249 → 540,272 (dashed continuation to the intercept dot at (90,241.9));
 * acetic curve steep below √c = 0.05 with the pinned 48.15 dot at (118.9,313.9);
 * the 390.5 seat dashed at y = 76.6, the no-extrapolation chip at (135,120) BESIDE its text. */

/* Figure 3 geometry — the additivity anatomy: left panel x 20→330 (direct ion chips, 90×38),
 * right panel x 350→660 (the indirect ledger rows 250×34 at x=395 with ± operator chips at x=360),
 * divider dashed at x=340; two witness boxes 310×140 at y=316. */

/* Figure 4 geometry — the Faraday ledger: four stage boxes 470×64 at x=110, rows y 58/152/246/340,
 * arrows at x=345 with gate-labels in the strip x 358→580; two bottom ledger lines at y 424/444. */

/* Solution figure S1 geometry — the NaOH column walk: five boxes 360×56 at x=140, y 40/116/192/268/344,
 * chained by arrows at x=320; numbered badges r=10.5 on light discs at x=118. */

/* Solution figure S2 geometry — the methanoic Ka register: five boxes 360×56 at x=140, y 40/116/192/268/344,
 * chained by arrows at x=320; numbered badges r=10.5 on light discs at x=118. */


// Seat 5.5 · 'Batteries, Fuel Cells and Corrosion' · helper family Z (fpZ / fpZ2 / fphysZ / pz*)
// — names disjoint from every sibling seat's helpers (V owns pv*, W owns pw*, X owns px*,
//   Y owns py*), per the chapter contract.

const fpZ = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fpZ2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphysZ = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
const pzTxt = (x: number, y: number, s: string, size = 13, color = fpZ.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fpZ2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pzLine = (x1: number, y1: number, x2: number, y2: number, color = fpZ.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pzBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pzCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pzArrow = (x1: number, y1: number, x2: number, y2: number, color = fpZ.ink, w = 1.8, dash = ''): string =>
  pzLine(x1, y1, x2, y2, color, w, dash) + pzCircle(x2, y2, 3.5, color)
const pzDot = (cx: number, cy: number, fill = fpZ.orange): string => pzCircle(cx, cy, 4.5, fill)
const pzPoly = (points: string, color = fpZ.ink, w = 2, fill = 'none'): string =>
  `<polyline points="${points}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"/>`
const pzRect = (x: number, y: number, w: number, h: number, fill: string, stroke = 'none', sw = 0, r = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}"${r ? ` rx="${r}"` : ''} fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`

/* Figure 1 geometry — the primary-vs-secondary battery map: two column headers at y 50-88
 * (PRIMARY x 60-310, SECONDARY x 340-590); four chemistry chips 250 wide × 64 tall at
 * y 108 and y 196; verdict chips at y 288; the one-way/reversible strip across the base. */

/* Figure 2 geometry — the lead-storage loop: overall-reaction box at top y 44-86; two plates
 * (Pb left x 90-170, PbO₂ right x 470-550) spanning y 150-300 in electrolyte y 120-320;
 * discharge arrows (red) run outward along the top, charge arrows (teal) return along the
 * bottom; PbSO₄ coats both plates; the hydrometer note sits across the base. */

/* Figure 3 geometry — the fuel-cell anatomy: H₂ inlet at top-left (x 60), O₂ inlet top-right
 * (x 330); porous electrodes y 130-170; NaOH electrolyte y 170-300; water outlet bottom-right;
 * half-reactions beside each electrode (12.5px); efficiency bars on the right half at x 470-600
 * with the 70% bar topping at py 200 and the 40% bar at py 280 on a py 380 baseline (3 px per %). */

/* Figure 4 geometry — the corrosion spot map: iron bar y 190-260 across x 40-600; the anodic
 * spot at x 170 (Fe → Fe²⁺, E° −0.44 V) shedding electrons rightward; the cathodic spot at
 * x 380 (O₂ + 4H⁺ + 4e⁻ → 2H₂O, E° +1.23 V); rust bloom Fe₂O₃·xH₂O above the anodic spot;
 * the sacrificial Mg block bolted at x 540 with its own oxidation label; the E°cell 1.67 V
 * verdict chip in the top-right corner. */

/* Solution figure S1 geometry — the mercury-cell constancy walk: three stacked reaction
 * strips (anode / cathode / overall) at y 90 / 150 / 210, each 480 wide; the verdict box
 * beneath at y 270 carrying the Q = 1 → E constant 1.35 V sentence. */

/* Solution figure S2 geometry — the corrosion ledger strip: two potential seats on one
 * horizontal axis (cathode +1.23 V at px 420, anode −0.44 V at px 160), the subtraction
 * arrow between them, and the 1.67 V verdict chip at the right end. */

export const lessonFphys501: Lesson = {
  id: 'pchem-cell-architecture',
  number: '5.1',
  title: 'The Cell Architecture',
  concepts: ['galvanic cell anatomy', 'the anode-cathode contract', 'the salt bridge and neutrality', 'the SHE zero and the potential ladder', 'E°cell = cathode − anode', 'cell notation left to right', 'the oxidant-reductant strength ladder', 'standard conditions (1 M, 1 bar, 298 K)'],
  objectives: [
    'Assemble a working galvanic cell from its parts — two half-cells, the anode where oxidation lives, the cathode where reduction lives, the salt bridge that keeps both stocks neutral — and trace the electrons and the counter-ions around the full circuit.',
    'Zero the potential scale on the standard hydrogen electrode and read the table of standard reduction potentials as a strength ladder: positive rows accept electrons eagerly, negative rows surrender them eagerly.',
    'Price any cell from the table with one subtraction — E°cell = E°cathode − E°anode, both reduction potentials — and land the Daniell register 0.34 − (−0.76) = 1.10 V without a sign slip.',
    'Write and read cell notation left to right (Zn(s)|Zn²⁺(1 M)||Cu²⁺(1 M)|Cu(s)), name every bar and boundary, and carry inert platinum riders for gas-and-ion couples such as Pt(s)|H₂(g)|H⁺(aq).',
    'Use the ladder as a verdict engine: predict which couple oxidizes which, explain the zinc-pot register (a zinc vessel holding copper sulfate corrodes because E° = 1.10 V > 0), and state the standard conditions every table row assumes — 1 M, 1 bar, 298 K.',
  ],
  prerequisites: ['pchem-the-gibbs-engine', 'pchem-constant-arithmetic'],
  sources: ['ncert-class12-chem-electrochemistry', 'openstax-chemistry-2e'],
  blocks: [
    { kind: 'heading', text: 'Two Beakers, One Running Engine' },
    { kind: 'para', text: 'The previous lessons priced what a redox run is worth — the Gibbs ledger, the equilibrium constant, the arithmetic of spontaneity. This lesson builds the machine that collects the price. A galvanic cell is a redox reaction persuaded to do its two halves in two different places, so that the electrons it trades must travel a wire on the way from partner to partner — and traveling a wire, they are an electric current. The classic demonstration is the Daniell cell, and its anatomy is the anatomy of every galvanic cell since: a zinc strip standing in zinc sulfate solution, a copper strip standing in copper sulfate solution, the two solutions joined by a salt bridge, the two metals joined by a wire through a voltmeter. In the left half-cell the metal gives electrons up — oxidation: Zn → Zn²⁺ + 2e⁻. In the right half-cell the ions take electrons on — reduction: Cu²⁺ + 2e⁻ → Cu. The wire carries the electrons from the dissolving strip to the plating strip; the bridge carries ions between the solutions so that neither half-cell accumulates net charge; and the voltmeter reads 1.10 V under standard conditions.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-5-1-cell.webp', alt: 'A photorealistic Daniell galvanic cell on a laboratory bench: two glass beakers joined by an inverted U-shaped salt bridge, a grey metal strip dipping into a pale solution on the left and a coppery strip into a blue-green solution on the right, connected by wires to a voltmeter', caption: 'the assembled cell: two half-cells, one bridge, one wire — the whole apparatus a single line of chemistry running in two places at once.' },
    { kind: 'para', text: 'The photograph is worth a slow look, because every labelled part of the schematic diagrams below answers to something real in it. The two beakers are the two half-cells — each a metal and a solution of its own ion, each the home of one half-reaction. The inverted U-tube bridging them is the salt bridge, the quiet diplomat of the whole arrangement: it does not carry the current the voltmeter measures, but without it the current stops within microseconds, because the first electrons to leave the zinc strip would strand the left beaker positively charged and the first arrivals would crowd the right beaker negative, and charge buildup kills the drive. The bridge lets ions shuffle — anions toward the anode, cations toward the cathode — so both stocks stay neutral while the run works. And the meter across the top is the whole point: it converts the chemistry into one honest number, 1.10 volts for this pair of metals, a number the rest of this lesson will derive from a table rather than trust to the meter.' },
    { kind: 'heading', text: 'The Half-Cell Contract: Anode and Cathode' },
    { kind: 'para', text: 'Two names organize everything, and the first discipline of the subject is to bind each name to a PROCESS, not to a polarity. The anode is the electrode where oxidation happens — always, in every electrochemical cell ever built. The cathode is where reduction happens — likewise always. In a galvanic cell running spontaneously, the metal that surrenders electrons is the anode (zinc here), and it wears the negative sign on its terminal because the electrons it releases pile up on it, waiting for the wire. The metal that receives electrons is the cathode (copper here), positive, hungry for arrivals. So for a working galvanic cell: anode negative, cathode positive, oxidation at the negative terminal, reduction at the positive terminal. Memorize the process definitions first and the signs follow as consequences — because, as the mirror section below shows, the signs swap in a driven cell while the process definitions never do.' },
    { kind: 'para', text: 'The salt bridge deserves its own paragraph, because it is the part students most often dismiss and most badly need. Suppose the two solutions are joined by nothing but the wire above. The run starts: one zinc atom dissolves as Zn²⁺, leaving two electrons that march away — and the left solution now carries one extra positive charge. On the right, one Cu²⁺ lands on the strip as copper, removing one positive charge from a solution that now reads one negative short. Two small imbalances, each of a single elementary charge, and the cell is already dying: the left solution repels the next Zn²⁺ trying to form, the right solution clutches its remaining Cu²⁺ too hard to release, and the potential collapses. The bridge is the repair: its own ions migrate out in both directions — anions into the growing-positive left stock, cations into the growing-negative right — and neutrality is maintained continuously. The run is not two half-reactions plus a wire; it is two half-reactions, a wire, AND an ion road, all three working at once.' },
    { kind: 'figure', caption: 'the Daniell cell anatomy: two half-cells with their electrode strips, the salt bridge joining the solutions, the wire carrying electrons from anode to cathode, and the voltmeter disc reading the standard 1.10 V.', svg: fphysV(680, 390, 'Daniell cell anatomy with zinc anode beaker, copper cathode beaker, salt bridge, wire and a voltmeter reading 1.10 volts', [
      pvTxt(340, 26, 'the Daniell cell: two half-cells, one circuit, 1.10 V', 15, fpV.ink, 'middle', '700'),
      pvLine(160, 58, 160, 110, fpV.ink, 1.8),
      pvLine(160, 58, 318, 58, fpV.ink, 1.8),
      pvCircle(340, 58, 20, fpV.white, fpV.ink, 2),
      pvTxt(340, 63, 'V', 13, fpV.ink, 'middle', '700'),
      pvLine(362, 58, 520, 58, fpV.ink, 1.8),
      pvLine(520, 58, 520, 110, fpV.ink, 1.8),
      pvArrow(200, 58, 245, 58, fpV.teal, 2.2),
      pvTxt(222, 46, 'e⁻', 12.5, fpV.tealInk, 'middle', '700'),
      pvArrow(435, 58, 480, 58, fpV.teal, 2.2),
      pvTxt(457, 46, 'e⁻', 12.5, fpV.tealInk, 'middle', '700'),
      pvTxt(340, 94, 'E°cell = 0.34 − (−0.76) = 1.10 V', 13, fpV.tealInk, 'middle', '700'),
      pvTxt(138, 104, 'Zn', 12, fpV.zn, 'end', '700'),
      pvTxt(542, 104, 'Cu', 12, fpV.cu, 'start', '700'),
      pvBox(70, 140, 190, 160, fpV.white, fpV.sep),
      pvBox(74, 180, 182, 116, fpV.panel, fpV.sep, 6),
      pvBox(148, 108, 24, 70, fpV.zn, fpV.ink, 3),
      pvTxt(165, 204, 'ZnSO₄(aq)', 12.5, fpV.ink, 'middle'),
      pvTxt(165, 232, 'ANODE: Zn → Zn²⁺ + 2e⁻', 12, fpV.tealInk, 'middle', '700'),
      pvTxt(165, 254, 'the Zn²⁺ stock rises', 12, fpV.amber, 'middle'),
      pvBox(420, 140, 190, 160, fpV.white, fpV.sep),
      pvBox(424, 180, 182, 116, fpV.faint, fpV.sep, 6),
      pvBox(508, 108, 24, 70, fpV.cu, fpV.ink, 3),
      pvTxt(535, 204, 'CuSO₄(aq)', 12.5, fpV.ink, 'middle'),
      pvTxt(535, 232, 'CATHODE: Cu²⁺ + 2e⁻ → Cu', 12, fpV.tealInk, 'middle', '700'),
      pvTxt(535, 254, 'the Cu²⁺ stock thins', 12, fpV.amber, 'middle'),
      pvBox(280, 140, 120, 28, fpV.white, fpV.sep, 6),
      pvTxt(340, 159, 'salt bridge', 12, fpV.ink, 'middle', '700'),
      pvTxt(340, 190, 'KCl keeps both stocks neutral', 12, fpV.ink, 'middle'),
      pvTxt(340, 122, 'electron flow: anode → cathode', 12.5, fpV.ink, 'middle', '700'),
      pvTxt(340, 330, 'standard conditions: every census 1 M, every gas 1 bar, the thermometer at 298 K', 12.5, fpV.ink, 'middle'),
      pvTxt(340, 356, 'the wire carries the electrons, the bridge carries the ions, the meter names the volts', 12.5, fpV.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Read the diagram as a machine with three loops running simultaneously. The electron loop is the visible one: zinc dissolves, electrons ride the wire, copper ions land. The ion loop inside each beaker is the invisible one the bridge services: as Zn²⁺ accumulates on the left, bridge anions migrate in; as Cu²⁺ is consumed on the right, bridge cations migrate in — the bridge is being spent from both ends, which is why real bridges are replenished or the run sags. The information loop is the meter: it reads the electrical pressure difference the two half-reactions establish, and that reading — not the dissolving, not the plating — is the quantity the whole chapter prices. The schematic shows all three at once, which is why the Daniell cell has survived every syllabus reform since 1836: it is the smallest machine that exercises every rule of the subject at the same time.' },
    { kind: 'callout', tone: 'insight', title: 'The anode is where oxidation lives — whatever the poles say', text: 'Students who memorize “anode negative” are memorizing a coincidence of the galvanic cell. The durable law is process-first: anode = oxidation, cathode = reduction, in batteries being discharged, in batteries being charged, in electrolysis tanks, in corrosion pits on a steel hull. The terminal signs are consequences of which direction the run is being pushed. Hold the process definitions and every cell type in this chapter reads correctly on sight; hold only the signs and the driven cells of the later lessons will quietly lie to you.' },
    { kind: 'para', text: 'A fair question deserves an answer before the ladder: why TWO solutions instead of one? Volta’s original pile dipped its plates into a single bath, and in a single bath the electron trade happens where the reactants meet — zinc surfaces quietly reduce copper ions directly, atom by atom, with every joule of the run’s energy released as heat at the metal surface and none of it available to a wire. The architecture of this lesson is the repair: the two partners are housed in separate solutions so the oxidized form and the reduced form NEVER meet, and the only road between them is the wire. Force the trade onto the wire and the energy arrives as an electric current instead of waste heat — the difference between a heat hand-warmer and a battery. The salt bridge then replaces the contact the single bath used to provide, completing the ionic circuit without letting the reactants touch. Every galvanic cell, from the Daniell to the lithium coin in a car key, is this one idea wearing different materials: separate the partners, let only the electrons travel.' },
    { kind: 'heading', text: 'The Zero Point: SHE and the Ladder of Potentials' },
    { kind: 'para', text: 'A voltmeter reads differences — it has two leads, not one. To quote a single number for one half-cell, the subject had to invent an arbitrary zero, and the zero chosen is the standard hydrogen electrode (SHE): a platinum strip bathed in hydrogen gas at 1 bar, dipping in a solution of H⁺ at 1 M, all at 298 K, assigned by convention the potential E° = 0.00 V. Platinum is the working surface because hydrogen adsorbs onto it readily and platinum itself is inert — it carries the electrons without entering the chemistry. Every table value in this chapter is a potential MEASURED against that zero: hook the couple up to the SHE, read the meter, and the reading is the couple’s standard reduction potential. The SHE’s own half-reaction, 2H⁺ + 2e⁻ → H₂, is the datum the whole ladder hangs from.' },
    { kind: 'para', text: 'The sign of a table row now means something precise. A positive reduction potential — copper’s +0.34 V, silver’s +0.80 V, fluorine’s +2.87 V — means the couple accepts electrons more readily than hydrogen ions do: each is a WEAKER reducing agent than H₂ on its reduced side, and its oxidized form is an oxidant strong enough to pull electrons off hydrogen. A negative row — zinc’s −0.76 V, magnesium’s −2.36 V, lithium’s −3.05 V — means the couple’s reduced form gives up electrons more eagerly than hydrogen gas: zinc metal dissolves in acid liberating H₂, lithium metal attacks water, and each reduced form is a STRONGER reducing agent than H₂. The table is therefore two verdicts in one column: read a row’s height as oxidant strength of the oxidized form, and read its depth as reductant strength of the reduced form — one ladder, two directions of hunger.' },
    { kind: 'figure', caption: 'the SHE-referenced ladder: six couples seated at their pinned standard reduction potentials on one vertical scale, fluorine at the top (+2.87 V), lithium at the bottom (−3.05 V), the arbitrary SHE zero dashed across the middle.', svg: fphysV(640, 400, 'Standard reduction potential ladder from plus 2.87 volts for fluorine down to minus 3.05 volts for lithium with the SHE zero marked', [
      pvTxt(320, 26, 'the ladder of standard reduction potentials (against the SHE)', 15, fpV.ink, 'middle', '700'),
      pvTxt(100, 56, 'E° (V)', 12.5, fpV.ink, 'middle', '700'),
      pvLine(100, 70, 100, 350, fpV.ink, 1.8),
      pvLine(94, 80, 106, 80, fpV.ink, 1.6),
      pvTxt(86, 84, '3', 11.5, fpV.ink, 'end'),
      pvLine(94, 207, 106, 207, fpV.ink, 1.6),
      pvTxt(86, 211, '0', 11.5, fpV.ink, 'end'),
      pvLine(94, 334, 106, 334, fpV.ink, 1.6),
      pvTxt(86, 338, '−3', 11.5, fpV.ink, 'end'),
      pvLine(60, 207, 610, 207, fpV.sep, 1.6, '6 4'),
      pvLine(100, 86, 240, 86, fpV.teal, 2.2),
      pvDot(100, 86, fpV.teal),
      pvTxt(248, 90, 'F₂/F⁻ · +2.87 V — the strongest common oxidant', 12.5, fpV.tealInk, 'start', '700'),
      pvLine(100, 173, 240, 173, fpV.ink, 2),
      pvDot(100, 173, fpV.amber),
      pvTxt(248, 177, 'Ag⁺/Ag · +0.80 V', 12.5, fpV.ink, 'start', '700'),
      pvLine(100, 192, 240, 192, fpV.ink, 2),
      pvDot(100, 192, fpV.teal),
      pvTxt(248, 196, 'Cu²⁺/Cu · +0.34 V — the Daniell cathode', 12.5, fpV.tealInk, 'start', '700'),
      pvDot(100, 207, fpV.red),
      pvTxt(248, 220, 'H⁺/H₂ · 0.00 V — the SHE zero, arbitrary but fixed', 12.5, fpV.red, 'start', '700'),
      pvLine(100, 239, 240, 239, fpV.ink, 2),
      pvDot(100, 239, fpV.amber),
      pvTxt(248, 243, 'Zn²⁺/Zn · −0.76 V — the Daniell anode', 12.5, fpV.amber, 'start', '700'),
      pvLine(100, 333, 240, 333, fpV.ink, 2),
      pvDot(100, 333, fpV.orange),
      pvTxt(248, 337, 'Li⁺/Li · −3.05 V — Li metal: the strongest reductant', 12.5, fpV.orange, 'start', '700'),
      pvTxt(320, 382, 'any couple above oxidizes any couple below — the ladder orders every electron trade', 12.5, fpV.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The extremes of the ladder earn their keep. Fluorine sits at +2.87 V because the fluoride ion is as stable as aqueous chemistry gets — F₂ will strip electrons from almost anything put in front of it. Lithium sits at −3.05 V because the lithium ion is small, densely hydrated, and deeply content — Li metal will hand electrons to nearly any acceptor, which is exactly why the most energetic batteries on the market are lithium batteries. Between those poles the whole battery economy of the modern world is arranged: cathode candidates from the top of the ladder, anode candidates from the bottom, and the cell voltage each pairing promises read off as the vertical gap between the two rows — the Daniell gap is 0.34 − (−0.76) = 1.10 V, the lithium-copper gap would be 0.34 − (−3.05) = 3.39 V. A table of sixty numbers and a subtraction: the entire catalogue of possible cells priced at a glance.' },
    { kind: 'heading', text: 'The Subtraction That Prices a Cell' },
    { kind: 'derivation', title: 'Why E°cell is cathode minus anode — and why no other order works', statement: 'Both half-cell rows are tabulated as REDUCTION potentials, but a cell runs one reduction and one oxidation. Reversing the anode half-reaction negates its Gibbs energy; dividing by −nF then turns the Gibbs bookkeeping into a potential subtraction.', steps: [
      { label: 'Write the run as cathode reduction + anode oxidation', explanation: 'The cell reaction is the sum of two half-reactions: the cathode couple reduced (its tabulated direction) and the anode couple oxidized (the reverse of its tabulated row). Gibbs energies of summed runs add.', formula: '\\Delta_r G^{\\circ}_{\\text{cell}} = \\Delta_r G^{\\circ}_{\\text{cathode, red}} + \\Delta_r G^{\\circ}_{\\text{anode, ox}}' },
      { label: 'Reverse a reaction, negate its Gibbs energy', explanation: 'The anode’s oxidation is its tabulated reduction run backward, so its contribution enters negated — this is the whole origin of the minus sign.', formula: '\\Delta_r G^{\\circ}_{\\text{anode, ox}} = -\\Delta_r G^{\\circ}_{\\text{anode, red}}' },
      { label: 'Translate every Gibbs energy into a potential', explanation: 'The Gibbs engine of the prerequisite lesson, worn electrically: a half-cell moving n electrons at its standard potential carries ΔrG° = −nFE°. The electron count n is the same on both sides — the same-n law — so it factors out of the subtraction.', formula: '-nFE^{\\circ}_{\\text{cell}} = -nFE^{\\circ}_{\\text{cathode}} - \\left(-nFE^{\\circ}_{\\text{anode}}\\right)' },
      { label: 'Divide by −nF', explanation: 'One division lands the working rule: subtract the anode’s REDUCTION potential from the cathode’s — never add, never take an absolute value, never use an oxidation potential on either side.', formula: 'E^{\\circ}_{\\text{cell}} = E^{\\circ}_{\\text{cathode}} - E^{\\circ}_{\\text{anode}}' },
      { label: 'Seat the Daniell register', explanation: 'Copper’s row above zinc’s: the cathode +0.34 V minus the anode −0.76 V gives the standard promise of the cell in the opening photograph.', formula: 'E^{\\circ}_{\\text{cell}} = 0.34 - (-0.76) = 1.10\\,\\text{V}' },
    ], result: 'E°cell = E°cathode − E°anode, both rows reduction potentials; the Daniell cell prices at 0.34 − (−0.76) = 1.10 V, and a negative result would simply mean the run as written goes the other way' },
    { kind: 'para', text: 'The subtraction needs its conditions stated, because every number in the table is a promise with fine print: standard conditions — every solute at 1 M, every gas at 1 bar, the thermometer at 298 K. Those are the conditions under which the copper half-cell contributes exactly +0.34 V and the zinc half-cell exactly −0.76 V, and under which the meter in the opening photograph would read exactly 1.10 V. Starve the copper solution or flood the zinc one and the reading drifts — that drift is the next lesson’s whole subject, the correction that carries the cell’s real census. The habit to build now is to say the conditions out loud whenever a table value is quoted: “+0.34 V at 1 M, 1 bar, 298 K” is the full sentence, and the examination’s version of the same discipline is writing the conditions beside the number in every worked answer.' },
    { kind: 'callout', tone: 'exam', title: 'The subtraction is not symmetric — the order IS the answer', text: 'E°cell = cathode − anode. Swap the rows and 0.34 − (−0.76) becomes −0.76 − 0.34 = −1.10 V, and the negative verdict is not an error but information: the run as written will not go; it runs backward with force 1.10 V. Markers award the sign specifically, so the safe habit is to name the cathode FIRST in writing — “cathode copper +0.34, anode zinc −0.76, so E°cell = 0.34 − (−0.76) = 1.10 V” — and then check the verdict against the ladder: the couple higher on the ladder must be the one being reduced, and if it is not, the subtraction was assembled backward. One line of self-checking catches the single most common sign slip in the whole subject.' },
    { kind: 'heading', text: 'Cell Notation: the Apparatus on One Line of Type' },
    { kind: 'para', text: 'A cell with its beakers, bridge and wire is clumsy to write inside a sentence, so the subject compresses the whole apparatus into one line of type with three punctuation rules. The cell is written Zn(s)|Zn²⁺(1 M)||Cu²⁺(1 M)|Cu(s). Single bars | mark phase boundaries — the surface where solid metal meets its solution. The double bar || marks the salt bridge, the junction between the two solutions. And the ORDER carries the meaning: the anode half-cell is written on the LEFT with the metal at the outer edge and its ion toward the bridge; the cathode half-cell on the RIGHT with its ion toward the bridge and the metal at the outer edge. Read left to right, the line is the run: zinc metal becomes zinc ions at the left boundary, the bridge carries the census between the solutions, copper ions become copper metal at the right boundary. Gases and ions that need no solid metal ride an inert electrode — the SHE itself is written Pt(s)|H₂(g)|H⁺(aq), platinum explicitly carried because the couple has no metal of its own to stand on.' },
    { kind: 'figure', caption: 'the notation strip: the Daniell cell’s line of type in one box, and six read-out rows naming every punctuation mark — the left half-cell, the double bar, the right half-cell, the single bars, the order law, and the inert platinum rider.', svg: fphysV(680, 300, 'Cell notation anatomy strip with the Daniell line of type and six annotation rows', [
      pvTxt(340, 26, 'the cell’s line of type, read left to right', 15, fpV.ink, 'middle', '700'),
      pvBox(60, 66, 560, 54, fpV.white, fpV.sep),
      pvTxt(340, 100, 'Zn(s) | Zn²⁺(1 M) || Cu²⁺(1 M) | Cu(s)', 16, fpV.tealInk, 'middle', '700'),
      pvTxt(70, 150, 'Zn(s)|Zn²⁺(1 M): the anode half-cell — metal outermost, its own ion at the bridge', 12.5, fpV.ink, 'start'),
      pvTxt(70, 174, 'the double bar ||: the salt bridge — the junction between the two solutions', 12.5, fpV.ink, 'start'),
      pvTxt(70, 198, 'Cu²⁺(1 M)|Cu(s): the cathode half-cell — ion at the bridge, metal outermost', 12.5, fpV.ink, 'start'),
      pvTxt(70, 222, 'single bars |: phase boundaries — where solid meets solution in each half-cell', 12.5, fpV.ink, 'start'),
      pvTxt(70, 246, 'order law: anode left, cathode right — the run reads as written, left to right', 12.5, fpV.ink, 'start'),
      pvTxt(70, 270, 'gas/ion couples ride an inert rider: Pt(s)|H₂(g)|H⁺(aq) — platinum carries the electrons', 12.5, fpV.ink, 'start'),
      pvTxt(340, 294, 'one line of type = the whole apparatus: two half-cells, the bridge, every census at standard', 12.5, fpV.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The notation is not decoration — it is an executable specification, and fluency in both directions is tested. Reading direction: given Zn(s)|Zn²⁺(1 M)||Cu²⁺(1 M)|Cu(s), a student should extract the anode metal (zinc, leftmost), the cathode metal (copper, rightmost), both censuses (1 M each — the line itself announces standard conditions), the electron direction (left to right through the external wire, anode to cathode), and the standard potential (1.10 V from the two table rows). Writing direction: given “a cell in which zinc reduces silver ions”, a student should produce Zn(s)|Zn²⁺(1 M)||Ag⁺(1 M)|Ag(s) unprompted — anode left because zinc is oxidized, silver right because Ag⁺ is reduced — and then the same subtraction prices it: 0.80 − (−0.76) = 1.56 V. Both directions appear in the exercises, and the convention never varies: anode left, cathode right, the double bar in the middle.' },
    { kind: 'example', title: 'Reading a copper-silver cell from its line of type', steps: [
      'The line: Cu(s)|Cu²⁺(1 M)||Ag⁺(1 M)|Ag(s). Anode on the left: copper metal oxidized — Cu → Cu²⁺ + 2e⁻. Cathode on the right: silver ions reduced — Ag⁺ + e⁻ → Ag.',
      'Balance the electron ledger: multiply the silver half by 2 so both halves move two electrons — the same-n law before any potential is computed.',
      'Seat the potentials from the table: cathode silver +0.80 V; anode copper +0.34 V. Both rows are REDUCTION potentials — no sign flips at this stage.',
      'Subtract: E°cell = 0.80 − 0.34 = 0.46 V.',
      'Verdict: positive and comfortably so — copper hands its electrons to silver ions willingly; the run proceeds with the meter reading 0.46 V under standard conditions, and the next lesson’s ledger will show this same register priced again in Gibbs energy and again as an equilibrium constant.',
    ], answer: 'anode Cu, cathode Ag, E°cell = 0.80 − 0.34 = 0.46 V — a positive verdict read straight off the line of type' },
    { kind: 'callout', tone: 'historical', title: 'Daniell, 1836', text: 'John Frederic Daniell, an English chemist working on the aurora and on gas lighting, built his cell in 1836 to fix the one great defect of Volta’s pile: polarization — hydrogen bubbles coating the positive plate and strangling the current within minutes. Daniell separated the two half-reactions into two solutions and let the copper half quietly consume what the zinc half produced; his cell delivered a steady current for hours and became the first dependable source of electricity for the new telegraph companies. The salt bridge of every modern teaching laboratory is the lineal descendant of his porous pot barrier, and the 1.10 V this lesson prices is, nearly unchanged, the number his cell displayed.' },
    { kind: 'heading', text: 'The Strength Ladder at Work' },
    { kind: 'para', text: 'The table of standard reduction potentials is usually met as a long list to be memorized; it is better met as a single ordered verdict machine. Every row is a reduction potential, so the ladder runs from the most eager electron-ACCEPTOR at the top to the most eager electron-DONOR (its reduced form) at the bottom, and one comparison rule answers every pairing question: any couple above oxidizes any couple below. Fluorine oxidizes everything on the page; lithium metal reduces everything on the page. For any two rows the spontaneous direction is always the one that pairs the upper couple’s OXIDIZED form with the lower couple’s REDUCED form, and the cell that harnesses that pairing prices at the gap between the rows. No sign convention to remember beyond the subtraction itself — the ladder’s order does the thinking.' },
    { kind: 'table', caption: 'the working slice of the standard reduction potential table (298 K, against the SHE) — the rows this chapter prices with, seated on the ladder of the figure above', head: ['couple (reduction)', 'E° (V)', 'the read'], rows: [
      ['F₂ + 2e⁻ → 2F⁻', '+2.87', 'the strongest common oxidant — strips electrons from nearly everything'],
      ['Cl₂ + 2e⁻ → 2Cl⁻', '+1.36', 'halogen tier: oxidizes every metal below the middle of the ladder'],
      ['O₂ + 4H⁺ + 4e⁻ → 2H₂O', '+1.23', 'the oxygen couple — corrosion’s cathodic partner in acid'],
      ['Br₂ + 2e⁻ → 2Br⁻', '+1.09', 'mid-halogen: still above every common metal'],
      ['Ag⁺ + e⁻ → Ag', '+0.80', 'precious-metal tier — oxidized by very little, reduced by almost anything'],
      ['Fe³⁺ + e⁻ → Fe²⁺', '+0.77', 'the iron(III) step — the ladder’s working oxidation register'],
      ['Cu²⁺ + 2e⁻ → Cu', '+0.34', 'the Daniell cathode — accepts electrons from zinc willingly'],
      ['2H⁺ + 2e⁻ → H₂', '0.00', 'the SHE zero — the arbitrary datum the whole scale hangs from'],
      ['Fe²⁺ + 2e⁻ → Fe', '−0.44', 'below hydrogen: iron metal dissolves in acid liberating H₂'],
      ['Zn²⁺ + 2e⁻ → Zn', '−0.76', 'the Daniell anode — the classic sacrificial electron donor'],
      ['Mg²⁺ + 2e⁻ → Mg', '−2.36', 'alkaline-earth tier — attacks steam and acid vigorously'],
      ['Li⁺ + e⁻ → Li', '−3.05', 'the strongest reductant in aqueous registers — the battery metal'],
    ] },
    { kind: 'para', text: 'One register from the source text shows the ladder making a practical verdict with no laboratory at all — the zinc pot. Store a copper sulfate solution in a vessel made of zinc and the storage decision is a cell decision: copper’s row (+0.34 V) sits above zinc’s (−0.76 V), so copper ions oxidize zinc metal spontaneously, E°cell = 0.34 − (−0.76) = 1.10 V. The pot plates itself with copper while dissolving from wherever the solution touches — the vessel IS the anode the moment the chemistry starts. The same arithmetic, run in reverse, is the technology of galvanizing: zinc coated on steel sits BELOW iron’s row (−0.76 below −0.44), so even a scratched zinc coat corrodes itself first and protects the steel underneath — the sacrificial anode is the ladder exploited on purpose. Storage, plating, protection: one table, one subtraction, three engineering answers.' },
    { kind: 'figure', caption: 'the galvanic-versus-electrolytic mirror: the same anode-cathode anatomy run in both directions — spontaneous on the left with chemical energy flowing out, driven on the right with electrical energy flowing in; the process identity holds while the pole signs swap.', svg: fphysV(680, 340, 'Galvanic versus electrolytic cell comparison with mirrored energy flow and pole signs', [
      pvTxt(340, 26, 'one anatomy, two directions of run', 15, fpV.ink, 'middle', '700'),
      pvBox(40, 60, 290, 210, fpV.white, fpV.sep),
      pvBox(350, 60, 290, 210, fpV.white, fpV.sep),
      pvTxt(185, 88, 'GALVANIC — runs itself', 13.5, fpV.tealInk, 'middle', '700'),
      pvTxt(185, 114, 'ΔG° < 0 · E° > 0', 13, fpV.ink, 'middle', '700'),
      pvTxt(185, 138, 'chemical energy → electrical energy', 12.5, fpV.ink, 'middle'),
      pvTxt(185, 162, 'electrons: anode → cathode by their own drive', 12.5, fpV.ink, 'middle'),
      pvTxt(185, 186, 'the anode is the negative pole', 12.5, fpV.ink, 'middle'),
      pvTxt(185, 210, 'the cathode is the positive pole', 12.5, fpV.ink, 'middle'),
      pvTxt(185, 236, 'the Daniell cell · E° = 1.10 V', 12.5, fpV.tealInk, 'middle', '700'),
      pvTxt(495, 88, 'ELECTROLYTIC — pushed by a source', 13.5, fpV.amber, 'middle', '700'),
      pvTxt(495, 114, 'ΔG° > 0 · E° < 0', 13, fpV.ink, 'middle', '700'),
      pvTxt(495, 138, 'electrical energy → chemical energy', 12.5, fpV.ink, 'middle'),
      pvTxt(495, 162, 'electrons still: anode → cathode', 12.5, fpV.ink, 'middle'),
      pvTxt(495, 186, 'the anode is now the positive pole', 12.5, fpV.ink, 'middle'),
      pvTxt(495, 210, 'the cathode is now the negative pole', 12.5, fpV.ink, 'middle'),
      pvTxt(495, 236, 'plating tanks and charging batteries', 12.5, fpV.amber, 'middle'),
      pvBox(295, 282, 90, 28, fpV.panel2, fpV.amber, 6),
      pvTxt(340, 301, 'one anatomy', 12.5, fpV.ink, 'middle', '700'),
      pvTxt(340, 332, 'the process identity never moves — only the pole signs and the energy direction do', 12.5, fpV.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The mirror earns its place early because corrosion — the chapter’s closing register — is a galvanic cell nobody asked to build, and electroplating is an electrolytic cell built on purpose; both reuse every rule this lesson set. The essential reading is the stability of the PROCESS definitions across the mirror: oxidation is at the anode and reduction at the cathode in BOTH panels, while the terminal signs flip and the energy arrow reverses. A student who has only “anode = negative” misreads the driven panel; a student with the process rule reads both panels correctly forever. The driven panel also explains the language of the battery industry: charging a secondary battery runs it electrolytically (its anode and cathode roles swap internally while the charger pushes electrons backward), and discharging returns it to the galvanic panel of the diagram.' },
    { kind: 'callout', tone: 'warn', title: 'The two classic slips of this lesson', text: 'Slip one: reading the table as oxidation potentials and subtracting blindly — every row is a REDUCTION potential; the oxidation half is handled by the subtraction itself, never by pre-flipping signs. Slip two: assembling the subtraction backward (anode − cathode), which returns −1.10 V for the Daniell cell and invites the wrong verdict. The repair for both is one habit: name the cathode aloud first (the couple being reduced — the upper row of the ladder), then subtract the anode row from it, then check that the result is positive for a run the ladder endorses. A negative result is information — the run runs backward — but only when it ARRIVES from a correctly assembled subtraction.' },
    { kind: 'para', text: 'The examination reads this lesson through four question shapes. Shape one: anatomy — name anode, cathode, bridge, electron direction and ion direction for a described cell; the process definitions plus the bridge paragraph answer it. Shape two: the subtraction — compute E°cell for a named pairing, with the sign carrying marks; the derivation’s five steps are the model write-up. Shape three: notation — write the line of type for a described cell or read a cell from its line; the order law plus the inert-rider rule cover every case at this level. Shape four: ladder verdicts — predict spontaneity and direction from two table rows, exactly the zinc-pot register. Across all four shapes the same three-line discipline closes every answer: name the half-reactions with the electron count balanced, subtract cathode − anode, and state the verdict with units and conditions. The chapter’s remaining lessons assume that discipline as their native language.' },
    { kind: 'para', text: 'The architecture lesson also fixes the vocabulary the whole shelf will use: half-cell, salt bridge, standard conditions, the SHE zero, reduction potential, cell notation. What it deliberately does NOT yet do is explain WHERE the numbers come from — why zinc’s row is −0.76 V rather than −0.7, and what the meter reading would become if the censuses left 1 M. The next lesson opens that ledger: the same subtraction wearing Gibbs-energy units, the equilibrium constant it implies, and the constant that connects the electrical and thermodynamic languages — the Faraday. Then the lesson after prices the drift when conditions depart from standard, and the conductance lessons that follow carry the current through the SOLUTION side of the photograph. Every one of those registers quotes this lesson’s architecture: two half-cells, one bridge, one subtraction — the machine on which the whole subject runs.' },
    { kind: 'para', text: 'One last note on the meter itself, because the photograph shows a real instrument and real instruments are part of the architecture. A voltmeter built for this work draws almost no current — its resistance is enormous — because any current it draws pushes the cell’s own run forward: zinc dissolves a little faster, copper plates a little faster, the censuses shift, and the reading sags below the value the table promises. The meter is designed to READ the pressure without SPENDING it, the electrical analogue of a thermometer that measures a bath without cooling it. That is why the standard potentials of this lesson are quoted as potentials at all: they are measurements of the run’s drive taken at the threshold of running, before the censuses move. The next lesson makes the census movement itself exact — the correction that carries a cell from its standard promise to its working delivery — and the meter’s honesty there becomes an equation. For now, carry the architectural fact: the reading is 1.10 V because the meter took nothing to get it.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'In any working electrochemical cell, oxidation always takes place at —',
        options: ['the anode, by definition — the name is bound to the process, whatever the cell type', 'the cathode, because reduction releases the electrons that oxidation needs', 'the electrode connected to the positive terminal of the meter', 'the salt bridge, where the two solutions trade electrons'],
        answer: 0,
        explain: 'The anode is DEFINED as the electrode where oxidation happens — in galvanic cells, electrolytic tanks, charging batteries and corroding surfaces alike. The terminal signs are consequences that flip with the direction of the run; the process identity never does. Option B describes the cathode (reduction), and option C confuses the polarity of a galvanic cell with the definition — in a driven cell the anode is the positive pole. Option D invents a job the bridge does not do: it carries ions, never electrons.' },
      { q: 'A couple’s standard reduction potential reads −0.76 V (Zn²⁺/Zn). Measured against the SHE (0.00 V), that negative sign means —',
        options: ['the measurement is unreliable — negative potentials cannot be measured', 'zinc ions are stronger oxidants than hydrogen ions', 'the SHE absorbs 0.76 V whenever it is coupled to zinc', 'zinc metal is a stronger reducing agent than hydrogen gas — it hands electrons to H⁺ spontaneously'],
        answer: 3,
        explain: 'A negative reduction potential says the couple’s REDUCED form gives up electrons more eagerly than H₂ does — zinc metal dissolves in acid liberating hydrogen, which is the everyday demonstration of the sign (option D). The zero is arbitrary (the SHE’s own convention), not unreliable, so option A is wrong; option B inverts the reading (a negative row means a WEAKER oxidant than H⁺); and option C garbles the comparison — the SHE is the datum, not a partner that absorbs anything.' },
      { q: 'The Daniell cell’s standard potential is computed as —',
        options: ['−0.76 − 0.34 = −1.10 V, the anode row minus the cathode row', '(0.34 + (−0.76))/2 = −0.21 V, the mean of the two rows', '0.34 + 0.76 = 1.10 V — potentials simply add', '0.34 − (−0.76) = 1.10 V — cathode minus anode, both reduction potentials'],
        answer: 3,
        explain: 'E°cell = E°cathode − E°anode with BOTH rows read as reduction potentials: 0.34 − (−0.76) = 1.10 V (option D). Option C lands the same digit by an illegal route — adding an oxidation potential hand-flipped from −0.76 — and fails the moment a student applies it to two positive rows. Option A assembles the subtraction backward and reports a spontaneous run running backward; option B averages rows, an operation no law supports. The correct route also self-checks: the couple higher on the ladder (Cu) must be the cathode.' },
      { q: 'In the notation Zn(s)|Zn²⁺(1 M)||Cu²⁺(1 M)|Cu(s), the double vertical bar stands for —',
        options: ['the wire that carries the electrons between the electrodes', 'the voltmeter connected across the cell', 'the salt bridge joining the two half-cells', 'the phase boundary where the solid metal meets its solution'],
        answer: 2,
        explain: 'The double bar || is the salt bridge — the junction between the two solutions that keeps both stocks neutral (option C). Single bars | mark phase boundaries (option D’s role); the wire and the meter never appear in the line of type at all — options A and B describe the external circuit, which the notation does not carry: it specifies the chemistry, not the hookup. Reading the line left to right — anode, bridge, cathode — reconstructs the whole apparatus, which is why the notation serves as the cell’s compressed specification.' },
      { q: 'A copper sulfate solution is stored in a vessel made of zinc. What does the ladder predict?',
        options: ['the vessel corrodes: copper’s row (+0.34 V) sits above zinc’s (−0.76 V), so E°cell = 0.34 − (−0.76) = 1.10 V > 0 — copper plates out while the zinc pot dissolves', 'nothing — copper ions cannot react with the metal that holds them', 'the copper ions revert to bound sulfate and precipitate harmlessly', 'the vessel plates itself with an extra protective zinc layer'],
        answer: 0,
        explain: 'Any couple above oxidizes any couple below: copper ions (upper row) oxidize zinc metal (lower row), and the gap prices the drive at 1.10 V — strongly spontaneous (option A). The zinc vessel is the anode of an unintended cell: it dissolves while copper plates onto it. This is the source text’s own storage register, the same arithmetic that makes zinc coatings on steel sacrificial (zinc sits below iron’s −0.44 V and corrodes first). Options B, C and D each contradict the ladder’s one comparison rule.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Assemble the Daniell cell on paper: name the anode half-reaction, the cathode half-reaction, the electron path, the ion path through the bridge, and compute E°cell from the table rows (+0.34 V for Cu²⁺/Cu, −0.76 V for Zn²⁺/Zn).',
          solution: ['Name the halves: oxidation at the anode — Zn → Zn²⁺ + 2e⁻; reduction at the cathode — Cu²⁺ + 2e⁻ → Cu. Both halves move two electrons, so the same-n law is satisfied with n = 2.', 'Trace the electron path: released at the zinc strip, carried by the wire (through the meter) to the copper strip — anode to cathode.', 'Trace the ion path: bridge anions migrate into the left stock as Zn²⁺ accumulates; bridge cations migrate into the right stock as Cu²⁺ is consumed — neutrality held in both beakers.', 'Price it: E°cell = E°cathode − E°anode = 0.34 − (−0.76) = 1.10 V, both rows reduction potentials at 1 M, 1 bar, 298 K.', 'State the verdict: positive with 1.10 V of drive — the run proceeds spontaneously in the direction written.'],
          answer: 'Zn → Zn²⁺ + 2e⁻ (anode), Cu²⁺ + 2e⁻ → Cu (cathode); electrons anode → cathode by wire, bridge ions keep both stocks neutral; E°cell = 0.34 − (−0.76) = 1.10 V' },
        { q: 'Fluorine’s couple reads +2.87 V and lithium’s reads −3.05 V. State which species is the strongest common oxidant and which metal is the strongest reductant, and explain how ONE table of reduction potentials serves both verdicts.',
          solution: ['Read the top of the ladder: F₂ at +2.87 V is the most eager electron acceptor tabulated — the strongest common oxidant; its reduced partner F⁻ is, by the same token, the feeblest reductant on the page.', 'Read the bottom: Li⁺/Li at −3.05 V means Li metal surrenders electrons more eagerly than any other tabulated metal — the strongest reductant; its partner Li⁺ is the feeblest oxidant.', 'One table, two readings: the column is ordered as REDUCTION potentials, so oxidant strength rises with E° (up the ladder) and reductant strength of the reduced form rises as E° falls (down the ladder).', 'Check the pairing rule: any couple above oxidizes any couple below — F₂ oxidizes Li (violently; in practice the two never meet in solution), and the same rule prices every quieter pairing in between.', 'Hence the verdicts and the ladder’s economy: two verdicts, one column, zero extra conventions.'],
          answer: 'F₂ the strongest oxidant (+2.87 V, top row); Li metal the strongest reductant (−3.05 V, bottom row) — one reduction-potential column serves both because the ladder runs oxidant-strong upward and reductant-strong downward' },
      ] },
      { level: 'L3', questions: [
        { q: 'The zinc-pot register: a copper sulfate solution is kept in a zinc vessel. Identify the unintended cell’s anode and cathode, write the overall reaction, compute E°cell, and state what happens to the vessel.',
          solution: ['Identify the pairing from the ladder: Cu²⁺ (+0.34 V) above Zn (−0.76 V) — the upper couple’s oxidized form meets the lower couple’s reduced form, and that pairing runs.', 'Assign the roles: zinc metal is oxidized — the vessel wall is the ANODE; copper ions are reduced — the plating surface is the CATHODE.', 'Write the run: Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s), with n = 2 electrons traded.', 'Price it: E°cell = 0.34 − (−0.76) = 1.10 V — strongly positive, so the storage decision is a running cell.', 'Verdict: the pot corrodes wherever solution touches it while copper plates onto it — the vessel is consumed by its own contents; store CuSO₄ in glass or plastic, never in zinc (or iron, at −0.44 V — also below copper).'],
          answer: 'anode the zinc vessel (Zn → Zn²⁺ + 2e⁻), cathode the plating copper surface; Zn + Cu²⁺ → Zn²⁺ + Cu; E°cell = 0.34 − (−0.76) = 1.10 V — the pot dissolves as copper plates out',
          figures: [{ caption: 'the zinc-pot verdict walk: the pairing read off the ladder, the seat priced at 1.10 V, and the verdict — the vessel is the anode of its own undoing.', svg: fphysV(640, 340, 'Zinc pot verdict walk in three columns from pairing to seat to verdict at 1.10 volts', [
            pvTxt(320, 26, 'the zinc-pot verdict: a vessel as an anode', 15, fpV.ink, 'middle', '700'),
            pvBox(40, 60, 180, 112, fpV.panel, fpV.teal),
            pvTxt(130, 86, 'the pairing', 13, fpV.tealInk, 'middle', '700'),
            pvTxt(130, 110, 'Cu²⁺ + 2e⁻ → Cu', 12, fpV.ink, 'middle'),
            pvTxt(130, 130, 'cathode row +0.34 V', 12, fpV.ink, 'middle'),
            pvTxt(130, 152, 'Zn → Zn²⁺ + 2e⁻', 12, fpV.ink, 'middle'),
            pvTxt(130, 166, 'anode row −0.76 V', 12, fpV.ink, 'middle'),
            pvArrow(228, 116, 252, 116, fpV.mid, 2),
            pvBox(256, 60, 148, 112, fpV.panel2, fpV.amber),
            pvTxt(330, 86, 'the seat', 13, fpV.amber, 'middle', '700'),
            pvTxt(330, 114, 'E°cell = 0.34 − (−0.76)', 12.5, fpV.ink, 'middle', '700'),
            pvTxt(330, 140, '= 1.10 V', 15, fpV.tealInk, 'middle', '700'),
            pvTxt(330, 162, 'cathode − anode', 12, fpV.ink, 'middle'),
            pvArrow(412, 116, 436, 116, fpV.mid, 2),
            pvBox(440, 60, 160, 112, fpV.white, fpV.sep),
            pvTxt(520, 86, 'the verdict', 13, fpV.tealInk, 'middle', '700'),
            pvTxt(520, 110, 'E° > 0: spontaneous', 12.5, fpV.ink, 'middle', '700'),
            pvTxt(520, 132, 'copper plates out', 12, fpV.ink, 'middle'),
            pvTxt(520, 152, 'the pot dissolves', 12, fpV.red, 'middle', '700'),
            pvBox(40, 196, 560, 66, fpV.white, fpV.sep),
            pvTxt(320, 222, 'the vessel becomes the anode the moment copper ions touch it', 12.5, fpV.ink, 'middle'),
            pvTxt(320, 246, 'E° = 1.10 V > 0 — chemistry, not defect: store CuSO₄ in glass, never zinc', 12.5, fpV.tealInk, 'middle', '700'),
            pvTxt(320, 300, 'the same subtraction that priced the Daniell cell now audits a storage decision', 12.5, fpV.tealInk, 'middle'),
          ]) }] },
        { q: 'A cell is built in which zinc reduces silver ions. Write both half-reactions with the electron ledger balanced, write the cell notation, and compute E°cell from the table rows (+0.80 V for Ag⁺/Ag, −0.76 V for Zn²⁺/Zn).',
          solution: ['Write the halves: oxidation Zn → Zn²⁺ + 2e⁻ (anode, left); reduction Ag⁺ + e⁻ → Ag (cathode, right).', 'Balance the ledger: multiply the silver half by 2 — 2Ag⁺ + 2e⁻ → 2Ag — so both halves carry two electrons (the same-n law).', 'Assemble the notation with the order law: Zn(s)|Zn²⁺(1 M)||Ag⁺(1 M)|Ag(s).', 'Price it: E°cell = E°cathode − E°anode = 0.80 − (−0.76) = 1.56 V.', 'Verdict: 1.56 V of drive — stronger than the Daniell cell itself, which is why silver is so easily displaced from its salts by base metals; the next lesson prices this same register in Gibbs energy (−301 kJ mol⁻¹).'],
          answer: 'Zn → Zn²⁺ + 2e⁻ and 2Ag⁺ + 2e⁻ → 2Ag; Zn(s)|Zn²⁺(1 M)||Ag⁺(1 M)|Ag(s); E°cell = 0.80 − (−0.76) = 1.56 V',
          figures: [{ caption: 'the Zn | Ag⁺ construction: two half-boxes with the electron ledger balanced, the notation assembled in order, and the read-out at 1.56 V.', svg: fphysV(680, 320, 'Zinc silver cell notation construction with balanced halves and a 1.56 volt read out', [
            pvTxt(340, 26, 'building the Zn | Ag⁺ cell from the table rows', 15, fpV.ink, 'middle', '700'),
            pvBox(50, 60, 280, 88, fpV.panel, fpV.teal),
            pvTxt(190, 86, 'half 1 — oxidation (anode, left)', 12.5, fpV.tealInk, 'middle', '700'),
            pvTxt(190, 112, 'Zn → Zn²⁺ + 2e⁻', 13, fpV.ink, 'middle', '700'),
            pvTxt(190, 134, 'anode row: −0.76 V', 12, fpV.ink, 'middle'),
            pvBox(350, 60, 280, 88, fpV.panel2, fpV.amber),
            pvTxt(490, 86, 'half 2 — reduction (cathode, right)', 12.5, fpV.amber, 'middle', '700'),
            pvTxt(490, 112, '2Ag⁺ + 2e⁻ → 2Ag', 13, fpV.ink, 'middle', '700'),
            pvTxt(490, 134, 'cathode row: +0.80 V', 12, fpV.ink, 'middle'),
            pvBox(50, 172, 580, 50, fpV.white, fpV.sep),
            pvTxt(340, 203, 'Zn(s) | Zn²⁺(1 M) || Ag⁺(1 M) | Ag(s)', 15, fpV.tealInk, 'middle', '700'),
            pvBox(50, 236, 580, 50, fpV.white, fpV.sep),
            pvTxt(340, 267, 'E°cell = 0.80 − (−0.76) = 1.56 V · n = 2 · the run runs as written', 13, fpV.ink, 'middle', '700'),
            pvTxt(340, 310, 'the same construction the exercises ask for — halves, ledger, line of type, subtraction', 12.5, fpV.tealInk, 'middle'),
          ]) }] },
      ] },
      { level: 'L5', questions: [
        { q: 'Construct and price the cell that pairs Fe³⁺ + e⁻ → Fe²⁺ (+0.77 V) with I₂ + 2e⁻ → 2I⁻ (+0.54 V): identify which couple is reduced, balance the overall run, write the notation, compute E°cell, and justify the direction from the ladder.',
          solution: ['Order the rows: Fe³⁺/Fe²⁺ (+0.77 V) sits ABOVE I₂/I⁻ (+0.54 V), so the upper couple’s oxidized form (Fe³⁺) oxidizes the lower couple’s reduced form (I⁻) — Fe³⁺ is reduced, iodide is oxidized.', 'Write the halves in their run directions: cathode reduction Fe³⁺ + e⁻ → Fe²⁺; anode oxidation 2I⁻ → I₂ + 2e⁻.', 'Balance the ledger: multiply the iron half by 2 — 2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂, n = 2.', 'Write the notation with the inert-rider rule — iodine/iodide has no metal to stand on, so platinum carries it, anode left: Pt(s)|I₂(1 M)|I⁻(1 M)||Fe³⁺(1 M)|Fe²⁺(1 M)|Pt(s).', 'Price it: E°cell = E°cathode − E°anode = 0.77 − 0.54 = 0.23 V — positive, but modest: a real, workable drive, far below the Daniell’s 1.10 V, and a reminder that most ladder pairings are close contests, not blowouts.', 'Sanity-check the direction: the verdict positive AND the upper row reduced — both point the same way; the construction is honest.'],
          answer: 'Fe³⁺ reduced at the cathode, I⁻ oxidized at a Pt anode; 2Fe³⁺ + 2I⁻ → 2Fe²⁺ + I₂ (n = 2); Pt|I₂|I⁻||Fe³⁺|Fe²⁺|Pt; E°cell = 0.77 − 0.54 = 0.23 V' },
        { q: 'The magnesium-silver cell: Mg(s) + 2Ag⁺(aq) → Mg²⁺(aq) + 2Ag(s). Price E°cell twice — once with the exercise’s given row E°(Mg²⁺/Mg) = −2.37 V and once with the table’s carried row −2.36 V — write the notation, and state the honesty note that reconciles the two answers.',
          solution: ['Write the halves: oxidation Mg → Mg²⁺ + 2e⁻ (anode); reduction 2Ag⁺ + 2e⁻ → 2Ag (cathode) — the ledger balanced at n = 2.', 'Notation: Mg(s)|Mg²⁺(1 M)||Ag⁺(1 M)|Ag(s).', 'First pricing, with the given −2.37 V: E°cell = 0.80 − (−2.37) = 3.17 V.', 'Second pricing, with the table row −2.36 V: E°cell = 0.80 − (−2.36) = 3.16 V.', 'The honesty note: the two answers differ by 0.01 V — one hundredth of a volt — because the two source registers carry magnesium’s row to different digits; neither is wrong. Name the row you used, quote your verdict to two decimals, and the discrepancy is a provenance question, not a chemistry question.', 'Chemistry verdict either way: a drive above three volts — the magnesium-silver pairing is one of the strongest the ladder offers, and the Nernst lesson ahead walks this very cell under nonstandard dilution.'],
          answer: 'E°cell = 3.17 V with the given −2.37 V row; 3.16 V with the table’s −2.36 V row — both carried; Mg(s)|Mg²⁺(1 M)||Ag⁺(1 M)|Ag(s)' },
      ] },
    ] },
  ],
}

export const lessonFphys502: Lesson = {
  id: 'pchem-emf-ledger',
  number: '5.2',
  title: 'The EMF Ledger',
  concepts: ['ΔrG° = −nFE°cell', 'the Faraday as an exchange rate', 'the spontaneity teller in three lenses', 'log Kc = nE°cell/0.059 at 298 K', 'the same-n law', 'the twin constants 96487/0.059 and 96485/0.0592', 'the ledger run three ways'],
  objectives: [
    'Convert a standard potential into a Gibbs energy with ΔrG° = −nFE°cell — the Daniell register −2 × 96487 × 1.10 = −212.27 kJ mol⁻¹ — and explain every factor: the electron count, the Faraday constant, the sign that spontaneity stamps.',
    'Read spontaneity through three interchangeable lenses — E°cell > 0, ΔG° < 0, K > 1 — and convert between any two of them without hesitation.',
    'Derive and use the equilibrium converter log Kc = nE°cell/0.059 at 298 K: the Daniell cell lands at log Kc = 37.288 (Kc = 2 × 10³⁷) and the copper-silver cell at log Kc = 15.6 (Kc = 3.92 × 10¹⁵).',
    'Enforce the same-n law — both half-reactions scaled to one shared electron count before any subtraction or conversion — and carry the twin constants honestly (NCERT’s F = 96487 C mol⁻¹ with 0.059; OpenStax’s F = 96485 C mol⁻¹ with 0.0592).',
    'Run one cell through the whole ledger three ways — the Zn + 2Ag⁺ register at 1.56 V, −301.04 kJ mol⁻¹ and log K = 52.88 — and price the OpenStax registers (Fe + 2Ag⁺: −240.6 kJ mol⁻¹, K = 1.3 × 10⁴²; Sn + 2Cu²⁺: −56.2 kJ mol⁻¹, K = 6.8 × 10⁹) with the same three moves.',
  ],
  prerequisites: ['pchem-cell-architecture', 'pchem-the-gibbs-engine'],
  sources: ['ncert-class12-chem-electrochemistry', 'openstax-chemistry-2e'],
  blocks: [
    { kind: 'heading', text: 'From Volts to Joules: the Ledger Opens' },
    { kind: 'para', text: 'The architecture lesson built the machine and taught it to report one number: 1.10 V for the Daniell cell under standard conditions. A voltage, however, is a promise stated in the wrong currency for chemistry. Reactions are booked per mole — kilojoules per mole of run — and equilibrium constants are booked as pure ratios. This lesson is the exchange office between those three currencies: the electrical (volts), the thermodynamic (kilojoules per mole), and the equilibrium (a dimensionless constant). The conversion in each direction is one multiplication or one division, and every conversion passes through one constant — the Faraday, F = 96487 C mol⁻¹, the charge carried by one mole of electrons. By the end of the lesson a single standard potential will have been priced three ways for three different cells, and the sign census that connects them — positive potential, negative Gibbs energy, equilibrium buried in products — will read as one verdict spoken in three languages.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-5-2-emf.webp', alt: 'A classic analog voltmeter with a round dial and two wire leads ending in alligator clips resting on a laboratory bench beside a row of shiny metal electrode strips', caption: 'the dial reads volts; the ledger behind the needle books kilojoules per mole and an equilibrium constant — three currencies, one instrument.' },
    { kind: 'para', text: 'The photograph carries the lesson’s premise in one object. An analog voltmeter moves a needle across a scale printed in volts — but the deflection of that needle is torque from a coil carrying current, and the current came from the cell’s own chemical energy being spent. The dial is the visible top layer of a ledger whose deeper pages no instrument prints: how many kilojoules per mole the run can deliver, and how far toward products the run will ultimately drive. Those pages are what this lesson turns. The conversions are not approximations or laboratory tricks — they are identities, exact consequences of the Gibbs engine the prerequisite lesson built, and once they are owned, every table of standard potentials becomes three tables at once: a table of voltages, a table of Gibbs energies, and a table of equilibrium constants.' },
    { kind: 'heading', text: 'The Conversion: ΔrG° = −nFE°cell' },
    { kind: 'para', text: 'The master conversion prices a cell in Gibbs energy, and every symbol earns its place. The charge delivered by one mole of a cell’s run is nF coulombs — n is the electron count of the balanced run (the same-n law of the previous lesson: both halves scaled to a common electron count) and F = 96487 C mol⁻¹ is the Faraday constant, the charge of a mole of electrons. Push that charge through a potential difference of E°cell volts and the electrical work available is charge × potential: nF × E°cell joules. The minus sign is the ledger’s signature of spontaneity: a spontaneous run DELIVERS work to the surroundings, so its Gibbs energy change must be negative — the run gives energy up as it goes. NCERT’s register carries F = 96487 C mol⁻¹; OpenStax’s carries F = 96485 C mol⁻¹, a fifth-digit difference the two books inherit from different measurements of the same charge. This lesson carries both honestly, exactly as the previous lesson carried the twin magnesium rows, and every worked number below says which Faraday it used.' },
    { kind: 'derivation', title: 'The conversion, built from the Gibbs engine', statement: 'ΔrG° = −nFE°cell is the Gibbs engine’s own definition of available work, worn in electrical units: the maximum electrical work a cell can deliver equals the Gibbs energy it gives up.', steps: [
      { label: 'Price the charge the run moves', explanation: 'One mole of run moves n moles of electrons; each mole of electrons carries F = 96487 coulombs. Moving that charge through the cell’s potential difference E°cell yields the electrical work the run can deliver.', formula: 'w_{\\text{elec, max}} = nFE^{\\circ}_{\\text{cell}}' },
      { label: 'Invoke the Gibbs engine’s definition', explanation: 'The Gibbs energy change of a run IS the maximum non-expansion work the run can deliver at reversible conditions — the prerequisite lesson’s engine, quoted verbatim. Work delivered by the run is work the system gives up, so it enters with a minus sign.', formula: '\\Delta_r G^{\\circ} = -w_{\\text{elec, max}}' },
      { label: 'Assemble the conversion', explanation: 'Substitute the electrical work into the Gibbs identity: the standard Gibbs energy of the run is minus n times F times the standard cell potential. The minus sign is spontaneity’s signature, not a convention to memorize.', formula: '\\Delta_r G^{\\circ} = -nFE^{\\circ}_{\\text{cell}}' },
      { label: 'Seat the Daniell register', explanation: 'n = 2 (both halves carry two electrons), F = 96487 C mol⁻¹, E°cell = 1.10 V — and the volt is a joule per coulomb, so the product lands directly in kilojoules per mole of run. NCERT’s own line, priced exactly.', formula: '\\Delta_r G^{\\circ} = -2 \\times 96487 \\times 1.10 = -212.27\\,\\text{kJ mol}^{-1}' },
    ], result: 'ΔrG° = −nFE°cell: one multiplication prices any cell in Gibbs energy; the Daniell register reads −212.27 kJ mol⁻¹, and a positive potential can only produce a negative Gibbs change — the spontaneity teller in its two electrical and thermodynamic coats' },
    { kind: 'para', text: 'Read the Daniell register slowly, because it repays the attention. Two hundred and twelve kilojoules per mole of run: for every mole of zinc dissolved (65 grams), two moles of copper ions plated, the world receives 212.27 kJ of work — enough to lift a one-kilogram mass more than twenty kilometres, if the delivery were perfect. The per-mole bookkeeping is the point: chemistry books prices per mole, and the n factor is what makes the price intensive — double the size of the cell and you double the total charge and total work, but the kilojoules-per-mole figure never moves. That is why a D-cell and a coin cell can both claim zinc-copper chemistry at the same voltage: the potential is intensive, the ledger is per-mole, and only the total energy stored scales with size. The Faraday is the exchange rate that keeps the books honest between the coulomb-world the meter sees and the mole-world the chemist writes.' },
    { kind: 'figure', caption: 'the conversion anatomy: ΔrG° = −nFE°cell in one wide box with the Daniell numbers riding beneath — n = 2, F = 96487 C mol⁻¹, E°cell = 1.10 V — landing at −212.27 kJ mol⁻¹.', svg: fphysW(680, 280, 'Conversion anatomy of Delta G naught equals minus n F E naught with the Daniell numbers riding to minus 212.27 kilojoules per mole', [
      pwTxt(340, 26, 'the conversion: Gibbs energy from a standard potential', 15, fpW.ink, 'middle', '700'),
      pwBox(60, 60, 560, 60, fpW.white, fpW.sep),
      pwTxt(340, 97, 'ΔrG° = −nFE°cell', 17, fpW.tealInk, 'middle', '700'),
      pwBox(60, 144, 560, 72, fpW.panel, fpW.teal),
      pwTxt(340, 170, 'Daniell: −2 × 96487 C mol⁻¹ × 1.10 V = −212.27 kJ mol⁻¹', 14, fpW.ink, 'middle', '700'),
      pwTxt(340, 196, 'n = 2 (the same-n law) · F = 96487 C mol⁻¹ · E°cell = 1.10 V', 12.5, fpW.ink, 'middle'),
      pwTxt(340, 246, 'the volt is a joule per coulomb — the units assemble themselves into kJ per mole of run', 12.5, fpW.tealInk, 'middle'),
      pwTxt(340, 270, 'the Faraday is the exchange rate between the mole-world and the coulomb-world', 12.5, fpW.amber, 'middle'),
    ]) },
    { kind: 'para', text: 'One reading habit makes the conversion safe at examination speed: check the units, every time, because the units are the derivation. Coulombs (from nF) times volts (from E°cell) — and a volt is defined as one joule per coulomb — so coulombs cancel and the product is joules, per mole because F was per mole. The habit catches the two classic slips before they cost anything: forgetting n (which halves the price for a two-electron run — the register would read −106.14 kJ mol⁻¹, a different reaction’s ledger), and dropping the minus sign (which books a spontaneous run as an energy consumer). A third slip lives in the calculator, not the ledger: quoting the result in joules instead of kilojoules. Write the units beside the arithmetic and none of the three survives the first line.' },
    { kind: 'para', text: 'The minus sign deserves a slow look of its own, because students often file it as a convention and miss the physics it carries. The Gibbs energy measures what a run CAN DELIVER: a spontaneous run hands work to the surroundings — turning a motor, lifting a weight, charging a phone — and anything delivered leaves the system, which is why delivered work enters the ledger with a minus. A positive E°cell describes electrons falling downhill through the cell’s potential, and falling charge delivers work exactly as falling water delivers work to a mill wheel. Write the conversion without the minus and you have described a run that CONSUMES work to go forward — which is precisely what a non-spontaneous run, E°cell < 0, would need from an outside source. The sign is not bookkeeping taste; it is the difference between the battery and the electrolysis tank, between the mill and the pump. Every other sign in this lesson’s census inherits from this one, and the gauge of the next section is this paragraph drawn in three panels.' },
    { kind: 'para', text: 'The Faraday constant also deserves a paragraph of its own, because it is the one new constant this lesson introduces and the one the whole electrical side of the subject leans on. It is not an independent number to memorize but a product of two constants the shelf already carries: one Avogadro’s number of electrons, each bearing the elementary charge — roughly 6.02 × 10²³ mol⁻¹ multiplied by 1.6021 × 10⁻¹⁹ C — landing on 96487 C mol⁻¹ in NCERT’s register and 96485 C mol⁻¹ in the modern measurement OpenStax quotes. The Faraday is the exchange rate between the mole-world, where chemistry books its reactions, and the coulomb-world, where wires and meters book their charge. Every conversion in this lesson crosses that exchange exactly once: the Gibbs conversion multiplies by nF to turn volts into kilojoules per mole; the equilibrium converter divides the same product out to turn volts into decades. Later in the chapter the Faraday returns as the electrolysis ledger’s unit — the charge it takes to deposit a mole of metal — and every battery capacity figure quoted in ampere-hours converts to Faradays in one division. One constant, minted from two older ones, running the whole subject’s electrical side.' },
    { kind: 'callout', tone: 'insight', title: 'One verdict, three languages', text: 'E°cell, ΔrG° and K are not three facts about a run — they are one fact written three ways. The conversions between them are exact and cheap: one multiplication (ΔrG° = −nFE°cell) and one logarithm (log Kc = nE°cell/0.059 at 298 K). This is why examiners can hide the same question in three costumes: “is this run spontaneous?”, “what is ΔrG°?”, “is K greater or less than one?” are the same mark. Own the two conversions and the sign census, and every costume reads through on sight — the verdict travels with the run, and the lenses only change the units.' },
    { kind: 'heading', text: 'The Sign Census: the Spontaneity Teller' },
    { kind: 'para', text: 'The sign of each currency tells the same story, and the census that connects them is short enough to own outright. A run written as a cell is spontaneous exactly when E°cell > 0; exactly when ΔrG° < 0 (the conversion’s minus sign guarantees it); and exactly when K > 1 (the equilibrium converter below guarantees it). The three conditions are equivalent — any one implies the other two — because they are the same Gibbs verdict wearing three coats. A negative potential means the run as written goes backward (and the backward run, with its positive potential, is the spontaneous one); a positive Gibbs change means the run must be driven; an equilibrium constant below one means reactants dominate at equilibrium. The gauge below seats the whole census in one figure, and the examination tests it constantly — usually by handing you one lens and asking for the other two.' },
    { kind: 'figure', caption: 'the spontaneity teller: three lens panels with mirrored sign rows — electrical, Gibbs, equilibrium — over one verdict box seating the equivalence chain and the two conversions that connect them.', svg: fphysW(680, 360, 'Spontaneity gauge with three lens panels electrical Gibbs and equilibrium and the equivalence chain beneath', [
      pwTxt(340, 26, 'the spontaneity teller: one verdict, three lenses', 15, fpW.ink, 'middle', '700'),
      pwBox(40, 58, 190, 152, fpW.panel, fpW.teal),
      pwTxt(135, 84, 'the electrical lens', 13, fpW.tealInk, 'middle', '700'),
      pwTxt(135, 112, 'E°cell > 0 → runs', 12.5, fpW.ink, 'middle', '700'),
      pwTxt(135, 138, 'E°cell < 0 → runs backward', 12, fpW.ink, 'middle'),
      pwTxt(135, 164, 'E°cell = 0 → equilibrium', 12, fpW.ink, 'middle'),
      pwTxt(135, 192, 'the meter’s verdict', 12, fpW.tealInk, 'middle'),
      pwBox(250, 58, 190, 152, fpW.panel2, fpW.amber),
      pwTxt(345, 84, 'the Gibbs lens', 13, fpW.amber, 'middle', '700'),
      pwTxt(345, 112, 'ΔG° < 0 → runs', 12.5, fpW.ink, 'middle', '700'),
      pwTxt(345, 138, 'ΔG° > 0 → must be driven', 12, fpW.ink, 'middle'),
      pwTxt(345, 164, 'ΔG° = 0 → equilibrium', 12, fpW.ink, 'middle'),
      pwTxt(345, 192, 'the thermodynamic verdict', 12, fpW.tealInk, 'middle'),
      pwBox(460, 58, 190, 152, fpW.white, fpW.sep),
      pwTxt(555, 84, 'the equilibrium lens', 13, fpW.ink, 'middle', '700'),
      pwTxt(555, 112, 'K > 1 → runs', 12.5, fpW.ink, 'middle', '700'),
      pwTxt(555, 138, 'K < 1 → runs backward', 12, fpW.ink, 'middle'),
      pwTxt(555, 164, 'K = 1 → equilibrium', 12, fpW.ink, 'middle'),
      pwTxt(555, 192, 'the quotient’s verdict', 12, fpW.tealInk, 'middle'),
      pwBox(40, 234, 610, 62, fpW.white, fpW.sep),
      pwTxt(345, 258, 'E°cell > 0 ⟺ ΔG° < 0 ⟺ K > 1 — the same spontaneous run, three ways', 13, fpW.ink, 'middle', '700'),
      pwTxt(345, 282, 'the conversions: ΔG° = −nFE°cell · log Kc = nE°cell/0.059 at 298 K', 12.5, fpW.ink, 'middle'),
      pwTxt(340, 330, 'hand the examiner one lens, return the other two — the census is the whole trick', 12.5, fpW.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The gauge also prices the boundary case honestly. E°cell = 0 means ΔG° = 0 means K = 1: the run as written and its reverse are equally matched — the standard state IS the equilibrium state, and the cell delivers nothing. That boundary is rarer than the syllabus implies (it would need two couples with identical table rows), but it anchors the scale: every real cell sits on one side or the other, and the distance from the boundary is the drive. The previous lesson’s subtraction already hands over the electrical verdict; the conversions in this lesson translate it to the other two lenses whenever the question asks in their units. No new chemistry is involved anywhere in the translation — the run’s verdict is fixed at the table; only the currency moves.' },
    { kind: 'heading', text: 'The Equilibrium Converter: log Kc = nE°cell/0.059' },
    { kind: 'para', text: 'The second conversion connects the electrical lens to the equilibrium lens, and it is worth deriving once because the derivation reuses everything already owned. The Gibbs engine says a run’s standard Gibbs energy fixes its equilibrium constant: ΔrG° = −RT ln K. The electrical conversion says the same Gibbs energy is −nFE°cell. Set the two expressions equal — they describe one run — and the minus signs cancel: RT ln K = nFE°cell. Divide by RT, convert natural log to base-10 by dividing by 2.303, and evaluate 2.303RT/F at 298 K: the same handshake of constants that built the Nernst slope, landing on 0.059 volts. The result is the converter this chapter will use again and again: log Kc = nE°cell/0.059, with the twin 0.0592 from OpenStax’s finer Faraday. One division converts any standard potential into the depth of its equilibrium.' },
    { kind: 'derivation', title: 'From the Gibbs engine to the equilibrium converter', statement: 'Setting the Gibbs reading of a run equal to its electrical reading turns the standard potential into an equilibrium constant through one division by 0.059.', steps: [
      { label: 'The Gibbs engine at equilibrium', explanation: 'A run whose standard Gibbs change is ΔrG° settles at equilibrium with constant K fixed by that change — the quotient-teller’s register, quoted from the prerequisite lesson.', formula: '\\Delta_r G^{\\circ} = -RT\\,\\ln K' },
      { label: 'The electrical reading of the same run', explanation: 'Substitute the conversion just derived; the two runs are one run, so the two expressions describe the same quantity and may be set equal. The minus signs sit on both sides and cancel.', formula: '-RT\\,\\ln K = -nFE^{\\circ}_{\\text{cell}}' },
      { label: 'Convert to base-10 at 298 K', explanation: 'Divide by RT, then by 2.303 (natural log to base-10), and evaluate 2.303RT/F at 298 K — the gas constant 8.314 J mol⁻¹ K⁻¹ against the Faraday 96487 C mol⁻¹ — to land the 0.059 V slope (OpenStax’s F = 96485 gives the twin 0.0592).', formula: '\\log K = \\frac{nE^{\\circ}_{\\text{cell}}}{0.059} \\quad (298\\,\\text{K})' },
      { label: 'Seat the Daniell register', explanation: 'Two electrons, 1.10 volts: the division lands at 37.288 decades — the Daniell cell’s equilibrium sits thirty-seven decades toward products, Kc = 2 × 10³⁷, as close to complete as aqueous chemistry gets.', formula: '\\log K_{c} = \\frac{2 \\times 1.10}{0.059} = 37.288' },
    ], result: 'log Kc = nE°cell/0.059 at 298 K — one division converts any standard potential into its equilibrium depth; the Daniell register reads 37.288 decades, Kc = 2 × 10³⁷' },
    { kind: 'figure', caption: 'the E° → K converter ladder: the converter line in one box and two worked stations beneath — the Daniell register at log Kc = 37.288 and the copper-silver register at log Kc = 15.6 — each landing decades deep in products.', svg: fphysW(640, 360, 'Converter ladder with the log K formula box and two worked stations at 37.288 and 15.6 decades', [
      pwTxt(320, 26, 'the converter: from volts to equilibrium decades', 15, fpW.ink, 'middle', '700'),
      pwBox(60, 60, 520, 52, fpW.white, fpW.sep),
      pwTxt(320, 92, 'log Kc = nE°cell / 0.059   (298 K, base-10)', 14.5, fpW.tealInk, 'middle', '700'),
      pwBox(60, 132, 520, 84, fpW.panel, fpW.teal),
      pwTxt(320, 158, 'the Daniell station: log Kc = 2 × 1.10 / 0.059 = 37.288', 13, fpW.ink, 'middle', '700'),
      pwTxt(320, 182, 'Kc = 2 × 10³⁷ — thirty-seven decades into products', 12.5, fpW.ink, 'middle'),
      pwTxt(320, 204, 'zinc reduces copper ions essentially completely', 12, fpW.tealInk, 'middle'),
      pwBox(60, 232, 520, 84, fpW.panel2, fpW.amber),
      pwTxt(320, 258, 'the Cu | Ag⁺ station: log Kc = 2 × 0.46 / 0.059 = 15.6', 13, fpW.ink, 'middle', '700'),
      pwTxt(320, 282, 'Kc = 3.92 × 10¹⁵ — fifteen and a half decades deep', 12.5, fpW.ink, 'middle'),
      pwTxt(320, 304, 'copper displaces silver from its salts, for good', 12, fpW.amber, 'middle'),
      pwTxt(320, 344, 'one division per run — the meter’s promise priced in equilibrium depth', 12.5, fpW.tealInk, 'middle'),
    ]) },
    { kind: 'example', title: 'NCERT Example 2.2 — the copper-silver ledger run end to end', steps: [
      'Name the run: Cu(s) + 2Ag⁺(aq) → Cu²⁺(aq) + 2Ag(s). Anode copper (oxidized), cathode silver ions (reduced); the notation reads Cu(s)|Cu²⁺(1 M)||Ag⁺(1 M)|Ag(s).',
      'Balance the electron ledger first: the silver half carries one electron, so double it — 2Ag⁺ + 2e⁻ → 2Ag — and the whole run moves n = 2 electrons on both sides (the same-n law).',
      'Price the standard seat: E°cell = 0.80 − 0.34 = 0.46 V from NCERT’s rows. OpenStax’s finer rows give 0.7996 − 0.3400 = 0.4596, which rounds to the same 0.46 — the register’s carried figure.',
      'Run the converter: log Kc = nE°cell/0.059 = 2 × 0.46/0.059 = 15.6 — fifteen and a half decades toward products.',
      'Read the constant: Kc = 3.92 × 10¹⁵ (NCERT’s own carry) — copper strips silver ions from solution essentially completely; the reverse run holds almost nothing.',
      'Complete the ledger with the Gibbs lens: ΔrG° = −nFE°cell = −2 × 96487 × 0.46 = −88.77 kJ mol⁻¹ — the same verdict in joules; three lenses, one run, all three priced from one subtraction and two conversions.',
    ], answer: 'E°cell = 0.46 V → log Kc = 15.6 → Kc = 3.92 × 10¹⁵ (and ΔrG° = −88.77 kJ mol⁻¹) — the copper-silver ledger run three ways' },
    { kind: 'para', text: 'A constant like Kc = 3.92 × 10¹⁵ is easy to quote and easy to misunderstand, so this paragraph fixes its meaning once. The constant is a RATIO with the quotient’s census built in: at equilibrium the product side outweighs the reactant side by fifteen and a half orders of magnitude. The reverse run — silver displacing copper — would carry Kc = 1/3.92 × 10¹⁵ ≈ 2.6 × 10⁻¹⁶: sixteen negative decades, a run that happens a handful of ions at a time and then undoes itself. That asymmetry is what “essentially complete” means quantitatively: not that the forward run is fast — the constant says nothing about speed, which is a different ledger entirely, the rate ledger of a later chapter — but that when the run stops moving, almost nothing is left unreduced. Equilibrium depth and reaction pace are different books, and the examination’s deepest trap is quoting a huge K as a fast reaction. The Gibbs lens and the equilibrium lens price extent; only kinetics prices pace.' },
    { kind: 'callout', tone: 'exam', title: 'The n in the numerator is where marks live', text: 'The converter’s commonest slip is forgetting that n multiplies: log Kc = nE°/0.059, with n the SHARED electron count of the balanced run. For the copper-silver cell the raw division (0.46/0.059 = 7.8) is the n = 1 answer — wrong by a factor of two, because the silver half was doubled. The same slip in the Gibbs conversion books −88.77 instead of −177.5 kJ mol⁻¹ for the doubled run, or halves the Daniell’s −212.27 to −106.14. The repair is sequencing, not vigilance: balance the halves FIRST, write n above the ledger, and only then subtract and convert. Every worked register in this lesson names its n before its arithmetic — copy that discipline and the slip has nowhere to land.' },
    { kind: 'heading', text: 'The Same-n Law and the Twin Constants' },
    { kind: 'para', text: 'The same-n law deserves its own census, because it binds every conversion in this lesson. Both half-reactions must be scaled to a common electron count BEFORE the potentials are subtracted and BEFORE n enters either conversion — not because the potentials change (they are intensive; scaling a half-reaction never moves its table row), but because n must be the number of electrons the WHOLE run moves. The source text’s register is nickel displacing silver: Ni → Ni²⁺ + 2e⁻ against 2Ag⁺ + 2e⁻ → 2Ag — the ledger already balanced at two — giving E°cell = 0.80 − (−0.25) = 1.05 V. Had the nickel half been written as one electron, the subtraction would still have returned 1.05 V (intensive rows), but the conversions would have run with n = 1 and booked half the Gibbs energy and half the equilibrium depth — a different run’s ledger. Balance first, subtract second, convert third: the order is the law.' },
    { kind: 'para', text: 'The twin constants carry the same honesty this chapter has practiced since its first table. NCERT’s register: F = 96487 C mol⁻¹, the 0.059 slope. OpenStax’s register: F = 96485 C mol⁻¹, the 0.0592 slope — two measurements of one charge, agreeing to the fifth digit. On every register this lesson prices, the two books agree to the quoted decimals: the Daniell Gibbs register reads −212.27 kJ mol⁻¹ on NCERT’s Faraday and −212.27 kJ mol⁻¹ on OpenStax’s (−2 × 96485 × 1.10 = −212.27 to two decimals), and the copper-silver equilibrium depth reads 15.6 on both slopes. The OpenStax registers worth carrying for their own sake: iron displacing silver, E°cell = +1.247 V, gives ΔrG° = −2 × 96485 × 1.247 = −240.6 kJ mol⁻¹ and log K = 2 × 1.247/0.0592 = 42.128, K = 1.3 × 10⁴²; tin reducing copper(II) to copper(I) — Sn(s) + 2Cu²⁺(aq) → Sn²⁺(aq) + 2Cu⁺(aq) — E°cell = +0.291 V, gives ΔrG° = −56.2 kJ mol⁻¹ and log K = 9.831, K = 6.8 × 10⁹. Name the register, walk it through, round once.' },
    { kind: 'table', caption: 'the lesson’s five registers priced three ways — one subtraction and two conversions each, the sign census holding across every row', head: ['the run (balanced, n named)', 'E°cell (V)', 'ΔrG° (kJ mol⁻¹)', 'the equilibrium depth'], rows: [
      ['Zn + Cu²⁺ → Zn²⁺ + Cu · the Daniell · n = 2', '+1.10', '−212.27', 'log Kc = 37.288 — Kc = 2 × 10³⁷'],
      ['Cu + 2Ag⁺ → Cu²⁺ + 2Ag · Example 2.2 · n = 2', '+0.46', '−88.77', 'log Kc = 15.6 — Kc = 3.92 × 10¹⁵'],
      ['Zn + 2Ag⁺ → Zn²⁺ + 2Ag · our register · n = 2', '+1.56', '−301.04', 'log K = 52.88 — fifty-three decades'],
      ['Fe + 2Ag⁺ → Fe²⁺ + 2Ag · OpenStax rows · n = 2', '+1.247', '−240.6', 'log K = 42.128 — K = 1.3 × 10⁴²'],
      ['Sn + 2Cu²⁺ → Sn²⁺ + 2Cu⁺ · OpenStax rows · n = 2', '+0.291', '−56.2', 'log K = 9.831 — K = 6.8 × 10⁹'],
    ] },
    { kind: 'figure', caption: 'the EMF arithmetic anatomy: the cathode chip and the anode chip with their pinned rows, the minus disc between, and the read-out box seating 0.34 − (−0.76) = 1.10 V — the double negation marked as the method’s one sign flip.', svg: fphysW(680, 300, 'EMF arithmetic anatomy with cathode chip plus anode chip and the 1.10 volt read out', [
      pwTxt(340, 26, 'the EMF arithmetic: one subtraction, two table rows', 15, fpW.ink, 'middle', '700'),
      pwBox(60, 66, 270, 110, fpW.panel, fpW.teal),
      pwTxt(195, 92, 'the CATHODE row', 13, fpW.tealInk, 'middle', '700'),
      pwTxt(195, 118, 'reduction, +0.34 V (Cu²⁺/Cu)', 12.5, fpW.ink, 'middle', '700'),
      pwTxt(195, 142, 'the couple being reduced', 12, fpW.ink, 'middle'),
      pwTxt(195, 164, 'enters as written', 12, fpW.ink, 'middle'),
      pwCircle(350, 121, 16, fpW.white, fpW.ink, 2),
      pwTxt(350, 126, '−', 15, fpW.ink, 'middle', '700'),
      pwBox(390, 66, 230, 110, fpW.panel2, fpW.amber),
      pwTxt(505, 92, 'the ANODE row', 13, fpW.amber, 'middle', '700'),
      pwTxt(505, 118, 'reduction, −0.76 V (Zn²⁺/Zn)', 12.5, fpW.ink, 'middle', '700'),
      pwTxt(505, 142, 'negated by the subtraction', 12, fpW.ink, 'middle'),
      pwTxt(505, 164, 'the one sign flip in the method', 12, fpW.amber, 'middle'),
      pwBox(60, 196, 560, 58, fpW.white, fpW.sep),
      pwTxt(340, 222, 'E°cell = 0.34 − (−0.76) = 1.10 V', 15, fpW.tealInk, 'middle', '700'),
      pwTxt(340, 244, 'the double negation is where the marks are won and lost', 12, fpW.ink, 'middle'),
      pwTxt(340, 282, 'two rows, one minus sign, one verdict — the anatomy every exercise prices', 12.5, fpW.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Now run one cell through the whole ledger three ways, because the three-lens fluency is the lesson’s real deliverable. The register: zinc displacing silver, Zn(s) + 2Ag⁺(aq) → Zn²⁺(aq) + 2Ag(s), the ledger balanced at n = 2. Electrical lens: E°cell = 0.80 − (−0.76) = 1.56 V. Gibbs lens: ΔrG° = −nFE°cell = −2 × 96487 × 1.56 = −301.04 kJ mol⁻¹ — forty percent dearer than the Daniell’s run, because silver sits higher on the ladder than copper. Equilibrium lens: log K = nE°cell/0.059 = 2 × 1.56/0.059 = 52.88 — the equilibrium constant sits fifty-three decades toward products, a run that does not stop until the silver ions are essentially gone. Three numbers, one verdict, two conversions: the examination’s favourite multi-part question is exactly this walk, and it is three lines long.' },
    { kind: 'callout', tone: 'warn', title: 'The three slips of the ledger', text: 'Slip one: unbalanced n — the converter and the Gibbs conversion both multiply by n, and an unbalanced ledger halves or doubles the answer silently. Slip two: the natural-log trap — the converter lands in BASE-10 decades (log K), and mixing in ln without the 2.303 (or quoting ln K as if it were log K) inflates every register by a factor of 2.303. Slip three: sign bookkeeping — a positive potential must produce a negative Gibbs change and a K above one; if your three lenses disagree in sign, stop, because the arithmetic is wrong somewhere, and the disagreement itself tells you where. The census is also the error-checker: three lenses that agree cannot all be wrong.' },
    { kind: 'para', text: 'The examination reads this lesson through four shapes, and every shape is one of the lesson’s own moves. Shape one: the Gibbs conversion — price ΔrG° for a named cell, units and sign carrying the marks. Shape two: the converter — turn E°cell into log Kc and then into Kc, with the n from a balanced ledger. Shape three: the reverse read — given K or ΔG°, return to the potential (log Kc × 0.059/n upward), which is the same division run backward. Shape four: the three-lens walk — one cell, all three currencies, the sign census as the closing check. The discipline that survives every shape: balance the ledger, name the register (NCERT or OpenStax), carry the arithmetic through, round once, and let the three lenses sign each other’s work. Nothing in the shapes needs memory beyond two formulas and one constant pair — the structure does the holding.' },
    { kind: 'para', text: 'Two reverse reads belong in every student’s toolkit, because the examination runs the converter backward as often as forward. Reverse read one: given K, return the potential — rearranged, E°cell = 0.059 log K/n, so a run whose constant sits twenty decades deep with two electrons traded has E°cell = 0.059 × 20/2 = 0.59 V. Reverse read two: given ΔrG°, return the potential — E°cell = −ΔrG°/(nF), so the Zn + 2Ag⁺ register’s −301.04 kJ mol⁻¹ divides back to 1.56 V. Both are the lesson’s two conversions worn backward, and both inherit the same-n law: divide by the run’s OWN electron count, never by habit. The reverse reads also close the loop with the quotient-teller: a potential measured away from standard census reports the quotient (the next lesson’s register), the quotient reports how far the run sits from equilibrium, and the standard converter prices where equilibrium lies. The meter, the quotient and the constant form one connected instrument set — this lesson has built its standard-state third.' },
    { kind: 'para', text: 'The ledger also sets the chapter’s next move. Everything this lesson priced sat at standard conditions — the meter reading the promise at 1 M, 1 bar, 298 K. Real cells run with their censuses moving, and the next lesson opens the account under load: the Nernst correction, which prices the drift of E away from E° as the quotient Q climbs. After that the conductance lessons carry the current through the solution side — Kohlrausch’s independent migration and Faraday’s electrolysis ledgers — and the chapter closes with the engineered devices, batteries and fuel cells, that manage their quotients to stay near the top of their own decay lines. Every one of those registers quotes this lesson’s conversions; the ledger opened here is the one the whole subject keeps, and the student who owns these two conversions owns the exchange office it runs on.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'A run written as a cell has E°cell > 0. What do the other two lenses read?',
        options: ['ΔG° < 0 and K > 1 — the three lenses are equivalent statements of one spontaneous verdict', 'ΔG° < 0 and K < 1 — the run is fast but incomplete', 'ΔG° > 0 and K > 1 — the run needs only a catalyst', 'ΔG° = 0 and K = 1 — the run is at equilibrium'],
        answer: 0,
        explain: 'The sign census is an equivalence: E°cell > 0 ⟺ ΔG° < 0 ⟺ K > 1, because the two conversions (ΔrG° = −nFE°cell and log Kc = nE°cell/0.059) are exact identities — the first flips the sign, the second maps a positive voltage to a positive (hence K > 1) decade count. Option B contradicts the converter (a positive decade count cannot give K < 1), option C contradicts the Gibbs conversion (a driven run has E°cell < 0), and option D is the boundary case E°cell = 0, not the given.' },
      { q: 'The Daniell cell’s ΔrG° is computed as —',
        options: ['−1 × 96487 × 1.10 = −106.14 kJ mol⁻¹, taking n = 1', '+2 × 96487 × 1.10 = +212.27 kJ mol⁻¹, since the run builds products', '−2 × 96487 × 0.34 = −65.61 kJ mol⁻¹, using the cathode row alone', '−2 × 96487 × 1.10 = −212.27 kJ mol⁻¹ — n = 2 electrons, the full cell potential, the minus sign stamped by spontaneity'],
        answer: 3,
        explain: 'ΔrG° = −nFE°cell with n = 2 (both halves carry two electrons after balancing), F = 96487 C mol⁻¹ and E°cell = 1.10 V: the product is −212.27 kJ mol⁻¹, NCERT’s own line. Option A drops the balancing (the zinc half moves TWO electrons), option B flips the sign — a spontaneous run delivers work and must book a negative Gibbs change — and option C prices the cathode’s half alone as if it were the whole run. Units check: coulombs × volts = joules, per mole because F is per mole.' },
      { q: 'For the copper-silver cell (E°cell = 0.46 V, run Cu + 2Ag⁺ → Cu²⁺ + 2Ag), the converter returns —',
        options: ['log Kc = 7.8, Kc = 6.3 × 10⁷ — reading n = 1 off the copper half', 'log Kc = 15.6, Kc = 3.92 × 10¹⁵ — n = 2, the silver half doubled by the same-n law', 'log Kc = 31.2, Kc = 1.6 × 10³¹ — doubling n again for safety', 'log Kc = 0.46, Kc ≈ 2.9 — quoting the potential as the decade count'],
        answer: 1,
        explain: 'log Kc = nE°cell/0.059 with n = 2: 2 × 0.46/0.059 = 15.6, and ten raised to that power lands at Kc = 3.92 × 10¹⁵ — NCERT’s own carry. Option A is the unbalanced-ledger slip (the silver half was doubled to match copper’s two electrons); option C invents an n = 4 that no balancing produces; option D confuses the potential with its decade count. The register is the worked Example 2.2 of the lesson, and the n in the numerator is exactly where its marks live.' },
      { q: 'Why must both half-reactions be scaled to the same electron count before the potentials are subtracted?',
        options: ['because electrode potentials depend on how much metal is dipped in the solution', 'because the table lists only integer electron counts', 'because E° is intensive — scaling never moves the table rows — so n must be the WHOLE run’s electron count for the conversions to price the right run', 'because the salt bridge cannot carry unbalanced charges'],
        answer: 2,
        explain: 'The table rows are intensive: doubling a half-reaction never changes its potential, so the subtraction works regardless — but n enters BOTH conversions, and it must be the electron count of the balanced whole run. Get n wrong and the Gibbs energy and the equilibrium depth are silently halved or doubled: the potential reads the same, the ledger books a different run. Option A is the extensive/intensive confusion itself, option D invents a bridge law, and option B is true but irrelevant — the balancing exists for the conversions, not the table.' },
      { q: 'A cell’s ledger reads E°cell = −0.14 V. What does the sign census conclude?',
        options: ['the run proceeds, slowly — negative potentials mean sluggish but real progress', 'K is huge — the equilibrium sits far toward products', 'the run as written is non-spontaneous: K < 1, and the REVERSE run is the spontaneous one', 'the cell delivers steady work until its reactants are spent'],
        answer: 2,
        explain: 'E°cell < 0 ⟺ ΔG° > 0 ⟺ K < 1: the run as written climbs uphill, and the spontaneous direction is the reverse — which carries E°cell = +0.14 V. This is the OpenStax register from the lesson (the Co/Fe²⁺-adjacent negative verdicts are priced exactly this way). Option A mistakes sluggishness for direction — a negative potential is not a slow positive one; option B inverts the converter (a negative potential maps to NEGATIVE decades); and option D describes a working cell, which a negative verdict forbids.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Price the Daniell cell in Gibbs energy: state n, the register used, and compute ΔrG° for Zn + Cu²⁺ → Zn²⁺ + Cu with E°cell = 1.10 V. Then state the verdict in the Gibbs lens.',
          solution: ['Balance the ledger: Zn → Zn²⁺ + 2e⁻ and Cu²⁺ + 2e⁻ → Cu — both halves carry two electrons, so n = 2.', 'Name the register: NCERT’s F = 96487 C mol⁻¹ (OpenStax’s 96485 lands on the same two decimals here).', 'Compute: ΔrG° = −nFE°cell = −2 × 96487 × 1.10 = −212.27 kJ mol⁻¹.', 'Check the units: coulombs per mole times volts (joules per coulomb) — the coulombs cancel, leaving kilojoules per mole of run.', 'Verdict in the Gibbs lens: strongly negative — the run delivers over 200 kJ per mole of zinc dissolved; the electrical lens’s 1.10 V and the equilibrium lens’s 37-decade constant say the same thing in their own currencies.'],
          answer: 'ΔrG° = −2 × 96487 × 1.10 = −212.27 kJ mol⁻¹ — a spontaneous run that delivers 212 kJ per mole of zinc dissolved' },
        { q: 'Run the converter on the Daniell cell: compute log Kc from E°cell = 1.10 V (n = 2), then write Kc, and state what the constant says about the run’s completeness.',
          solution: ['Write the converter: log Kc = nE°cell/0.059 at 298 K (NCERT’s slope; OpenStax’s 0.0592 gives 37.16 — the same verdict to two significant figures).', 'Substitute: log Kc = 2 × 1.10/0.059 = 2.20/0.059 = 37.288.', 'Read the constant: Kc = 2 × 10³⁷ — a two followed by thirty-seven zeros.', 'Interpret: at equilibrium the product census outweighs the reactant census by thirty-seven decades — for the Daniell run, essentially every copper ion that can be reduced has been.', 'Carry the twin-slope honesty: 2.20/0.0592 = 37.16 on OpenStax’s register — the fifth-digit difference between the books, no difference in the verdict.'],
          answer: 'log Kc = 37.288, Kc = 2 × 10³⁷ — the Daniell run is essentially complete at equilibrium (37.16 on the 0.0592 slope)' },
      ] },
      { level: 'L3', questions: [
        { q: 'Walk NCERT’s Example 2.2 cell (Cu + 2Ag⁺ → Cu²⁺ + 2Ag) through the full ledger: E°cell, log Kc, and Kc — with the rounding note that reconciles NCERT’s 0.46 V with OpenStax’s finer rows.',
          solution: ['Balance the ledger: Cu → Cu²⁺ + 2e⁻ and 2Ag⁺ + 2e⁻ → 2Ag — n = 2 on both sides.', 'Price the seat: NCERT rows give 0.80 − 0.34 = 0.46 V; OpenStax’s finer rows give 0.7996 − 0.3400 = 0.4596, which rounds to 0.46 — the register’s carried figure.', 'Run the converter: log Kc = 2 × 0.46/0.059 = 15.6.', 'Read the constant: Kc = 3.92 × 10¹⁵ — fifteen and a half decades toward products.', 'Honesty note: the two books’ rows differ in the fourth decimal (0.80 vs 0.7996); the rounding walk 0.4596 → 0.46 shows why both arrive at one register — name your rows, round once at the end.'],
          answer: 'E°cell = 0.46 V, log Kc = 15.6, Kc = 3.92 × 10¹⁵ (OpenStax’s finer rows give 0.4596 → 0.46 — the same register)',
          figures: [{ caption: 'the rounding walk: NCERT’s rows, OpenStax’s finer rows, and the two-decimal verdict they share.', svg: fphysW(640, 320, 'Rounding walk in three columns from the two books rows to the shared 0.46 volt register', [
            pwTxt(320, 26, 'the rounding walk: two registers, one verdict', 15, fpW.ink, 'middle', '700'),
            pwBox(40, 60, 180, 122, fpW.panel, fpW.teal),
            pwTxt(130, 88, 'NCERT rows', 13, fpW.tealInk, 'middle', '700'),
            pwTxt(130, 116, '0.80 − 0.34', 12.5, fpW.ink, 'middle', '700'),
            pwTxt(130, 142, '= 0.46 V exactly', 12.5, fpW.ink, 'middle'),
            pwTxt(130, 168, 'the carried figure', 12, fpW.tealInk, 'middle'),
            pwArrow(228, 121, 252, 121, fpW.mid, 2),
            pwBox(256, 60, 180, 122, fpW.panel2, fpW.amber),
            pwTxt(346, 88, 'OpenStax finer rows', 12.5, fpW.amber, 'middle', '700'),
            pwTxt(346, 116, '0.7996 − 0.3400', 12.5, fpW.ink, 'middle', '700'),
            pwTxt(346, 142, '= 0.4596 V', 12.5, fpW.ink, 'middle'),
            pwTxt(346, 168, 'the fifth digit speaks', 12, fpW.amber, 'middle'),
            pwArrow(444, 121, 468, 121, fpW.mid, 2),
            pwBox(472, 60, 128, 122, fpW.white, fpW.sep),
            pwTxt(536, 88, 'the rounding', 12.5, fpW.ink, 'middle', '700'),
            pwTxt(536, 116, '0.4596 → 0.46', 12, fpW.tealInk, 'middle', '700'),
            pwTxt(536, 142, 'two decimals', 12, fpW.ink, 'middle'),
            pwTxt(536, 168, 'carry the day', 12, fpW.ink, 'middle'),
            pwBox(40, 206, 560, 58, fpW.white, fpW.sep),
            pwTxt(320, 232, 'log Kc = 2 × 0.46/0.059 = 15.6 → Kc = 3.92 × 10¹⁵', 13, fpW.ink, 'middle', '700'),
            pwTxt(320, 254, 'name your rows, walk them through, round once at the end', 12.5, fpW.tealInk, 'middle'),
            pwTxt(320, 300, 'the fifth digit never survives a two-decimal verdict — and never needs to', 12.5, fpW.tealInk, 'middle'),
          ]) }] },
        { q: 'Run the Zn + 2Ag⁺ register through all three lenses: compute E°cell, ΔrG° (NCERT register), and log K for Zn(s) + 2Ag⁺(aq) → Zn²⁺(aq) + 2Ag(s), and sign-check the three verdicts against each other.',
          solution: ['Balance the ledger: Zn → Zn²⁺ + 2e⁻ and 2Ag⁺ + 2e⁻ → 2Ag — n = 2.', 'Electrical lens: E°cell = 0.80 − (−0.76) = 1.56 V.', 'Gibbs lens: ΔrG° = −nFE°cell = −2 × 96487 × 1.56 = −301.04 kJ mol⁻¹ (NCERT’s Faraday).', 'Equilibrium lens: log K = nE°cell/0.059 = 2 × 1.56/0.059 = 52.88 — fifty-three decades into products.', 'Sign check: potential positive, Gibbs negative, decades positive-and-huge — the three lenses agree, and the census certifies the arithmetic.'],
          answer: 'E°cell = 1.56 V; ΔrG° = −301.04 kJ mol⁻¹; log K = 52.88 — three lenses, one strongly spontaneous verdict',
          figures: [{ caption: 'the Zn | Ag⁺ ledger construction: the run priced in volts, kilojoules per mole, and equilibrium decades, chained left to right.', svg: fphysW(680, 320, 'Zinc silver ledger construction with three lens boxes chained from volts to kilojoules to decades', [
            pwTxt(340, 26, 'one run, three currencies: the Zn + 2Ag⁺ ledger', 15, fpW.ink, 'middle', '700'),
            pwBox(40, 60, 190, 130, fpW.panel, fpW.teal),
            pwTxt(135, 86, 'the electrical lens', 12.5, fpW.tealInk, 'middle', '700'),
            pwTxt(135, 116, 'E°cell = 1.56 V', 13, fpW.ink, 'middle', '700'),
            pwTxt(135, 142, '0.80 − (−0.76)', 12, fpW.ink, 'middle'),
            pwTxt(135, 166, 'n = 2 traded', 12, fpW.ink, 'middle'),
            pwArrow(238, 125, 262, 125, fpW.mid, 2),
            pwBox(266, 60, 190, 130, fpW.panel2, fpW.amber),
            pwTxt(361, 86, 'the Gibbs lens', 12.5, fpW.amber, 'middle', '700'),
            pwTxt(361, 116, '−301.04 kJ mol⁻¹', 13, fpW.ink, 'middle', '700'),
            pwTxt(361, 142, '−2 × 96487 × 1.56 / 1000', 11.5, fpW.ink, 'middle'),
            pwTxt(361, 166, 'work delivered', 12, fpW.ink, 'middle'),
            pwArrow(464, 125, 488, 125, fpW.mid, 2),
            pwBox(492, 60, 148, 130, fpW.white, fpW.sep),
            pwTxt(566, 86, 'the equilibrium lens', 12, fpW.ink, 'middle', '700'),
            pwTxt(566, 116, 'log K = 52.88', 13, fpW.ink, 'middle', '700'),
            pwTxt(566, 142, '2 × 1.56 / 0.059', 11.5, fpW.ink, 'middle'),
            pwTxt(566, 166, 'fifty-three decades', 12, fpW.ink, 'middle'),
            pwBox(40, 214, 600, 58, fpW.white, fpW.sep),
            pwTxt(340, 240, 'E° > 0 ⟺ ΔG° < 0 ⟺ K > 1 — the census signs the ledger three times', 12.5, fpW.ink, 'middle', '700'),
            pwTxt(340, 262, 'silver ions are stripped essentially completely — the reverse run holds almost nothing', 12.5, fpW.tealInk, 'middle'),
            pwTxt(340, 306, 'the examination’s favourite multi-part walk, three lines long', 12.5, fpW.tealInk, 'middle'),
          ]) }] },
      ] },
      { level: 'L5', questions: [
        { q: 'The OpenStax register: iron displacing silver, Fe(s) + 2Ag⁺(aq) → Fe²⁺(aq) + 2Ag(s), with E°cell = +1.247 V quoted from OpenStax’s finer table rows. Compute ΔrG° (their F = 96485 C mol⁻¹) and K (their 0.0592 slope), and state both verdicts.',
          solution: ['Name the register honestly: E°cell = 1.247 V is OpenStax’s carry from its finer rows (Ag⁺ at +0.7996, Fe²⁺ at −0.447 — the fifth-digit twins of NCERT’s 0.80 and −0.44); the ledger balances at n = 2 (2Ag⁺ + 2e⁻ → 2Ag against Fe → Fe²⁺ + 2e⁻).', 'Gibbs lens with THEIR Faraday: ΔrG° = −nFE°cell = −2 × 96485 × 1.247 = −240.6 kJ mol⁻¹.', 'Equilibrium lens with THEIR slope: log K = nE°cell/0.0592 = 2 × 1.247/0.0592 = 42.128.', 'Read the constant: K = 1.3 × 10⁴² — forty-two decades into products; the silver displacement is as complete as chemistry writes.', 'Register honesty: on NCERT’s coarser rows the seat reads 0.80 − (−0.44) = 1.24 V and the verdicts move only in the third digit — the run’s character is identical either way; name the register, carry it through, round once.'],
          answer: 'ΔrG° = −240.6 kJ mol⁻¹; log K = 42.128, K = 1.3 × 10⁴² — iron strips silver ions essentially completely (OpenStax register, n = 2)' },
        { q: 'The second OpenStax register: tin reducing copper(II) to copper(I), Sn(s) + 2Cu²⁺(aq) → Sn²⁺(aq) + 2Cu⁺(aq), with E°cell = +0.291 V quoted from OpenStax’s rows. Balance the halves, compute ΔrG° and K on the OpenStax constants (F = 96485, slope 0.0592), and compare the drive with the iron-silver register of the previous exercise.',
          solution: ['Balance the halves: tin is oxidized — Sn → Sn²⁺ + 2e⁻ (anode); copper(II) is reduced to copper(I) — Cu²⁺ + e⁻ → Cu⁺, doubled to 2Cu²⁺ + 2e⁻ → 2Cu⁺ so both halves carry two electrons; n = 2.', 'Gibbs lens: ΔrG° = −nFE°cell = −2 × 96485 × 0.291 = −56.2 kJ mol⁻¹.', 'Equilibrium lens: log K = nE°cell/0.0592 = 2 × 0.291/0.0592 = 9.831, K = 6.8 × 10⁹ — ten decades into products.', 'Compare drives: the iron-silver register delivered −240.6 kJ mol⁻¹ and forty-two decades; this one delivers −56.2 kJ mol⁻¹ and ten decades — both spontaneous, one over four times dearer in Gibbs energy and thirty-two decades shallower.', 'Reading the comparison: the ladder’s gaps are the ledger’s differences — the conversions only translate them; the two registers are the same arithmetic worn by two different pairings.'],
          answer: 'ΔrG° = −56.2 kJ mol⁻¹; log K = 9.831, K = 6.8 × 10⁹ — spontaneous and ten decades deep, far below the iron-silver register’s −240.6 kJ mol⁻¹ and 1.3 × 10⁴²' },
      ] },
    ] },
  ],
}

export const lessonFphys503: Lesson = {
  id: 'pchem-nernst-applied',
  number: '5.3',
  title: 'Nernst Applied',
  concepts: ['the Nernst equation at 298 K', 'E° as the Q = 1 moment', 'the quotient census under load', 'the decay to E = 0 at Q = Kc', 'concentration cells', 'the electrode Nernst and the pH register', 'the two-constants honesty (0.059 and 0.0592)'],
  objectives: [
    'Write the Nernst equation at 298 K in both cell and electrode forms, name every piece (E°, n, the 0.059 V slope, log Q), and explain why the standard state is exactly the Q = 1 case of the same equation.',
    'Run the Example 2.1 walk end-to-end — Mg|Ag⁺ with E°cell 3.17 V, log Q = 7.1139, the 0.21 V correction, E = 2.96 V — and carry the 0.059 / 0.0592 twin constants honestly.',
    'Read the decay line: slope −0.0295 V per decade for n = 2, the endpoint E = 0 ⟺ Q = Kc, and the bridge back to the previous lesson\u2019s equilibrium ledger (Daniell log Kc 37.288, Kc = 2 × 10³⁷).',
    'Price a concentration cell from dilution alone — Zn|Zn²⁺(0.10 M)||Zn²⁺(0.50 M)|Zn → +0.021 V — identify anode and cathode, and trace both stocks to their common 0.30 M endpoint.',
    'Derive and use the pH register E = −0.059 × pH: pH 1 → −0.059 V, pH 7 → −0.414 V, pH 13 → −0.767 V — the cell as an acid gauge, one slope, three stations.',
  ],
  prerequisites: ['pchem-emf-ledger', 'pchem-quotient-teller'],
  sources: ['openstax-chemistry-2e', 'ncert-class12-chem-electrochemistry'],
  blocks: [
    { kind: 'heading', text: 'The Voltmeter Under Real Conditions' },
    { kind: 'para', text: 'Every potential this chapter has quoted so far carried a hidden footnote: standard conditions — every aqueous census at 1 M, every gas at 1 bar, the thermometer parked at 298 K. The previous lesson\u2019s ledger (E°, ΔG°, Kc) is the ledger of that one special moment. But a real cell never lives there. The moment current begins to flow, the anode\u2019s product stock climbs, the cathode\u2019s reactant stock thins, and the quotient Q — the quotient-teller\u2019s census from the prerequisite lesson — leaves the number 1 behind. The voltmeter follows it down. The equation that prices the follow is the Nernst equation, and at 298 K it reads: $E = E^{\\circ} - \\frac{0.059}{n}\\log Q$ — three pieces, one subtraction, and the whole difference between the promise and the delivery. This lesson wears the equation on four registers: the anatomy of its pieces, the Example 2.1 walk (magnesium against silver ions under a seven-decade product load), the decay of a working cell to zero at equilibrium, and two special coats — the concentration cell, which manufactures potential from dilution alone, and the pH register, which turns the equation into an acid gauge. By the end, E° will have taken its rightful place: not the answer, but the opening line.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-5-3-nernst.webp', alt: 'A digital multimeter probed across a working galvanic cell with two metal electrodes standing in beakers joined by a salt bridge, the display showing a live voltage below the standard value', caption: 'a live cell mid-run: the meter reads E, not E° — the Nernst correction is already at work in the display.' },
    { kind: 'para', text: 'The photograph holds the lesson\u2019s whole argument in one read-out. A meter clipped across a working cell does not display E° — it displays E, the potential of the cell as it actually is, with its stocks wherever the run has left them. The standard value belongs to an instant the working cell never occupies: before the first electron has moved, while the census still sits at 1 M and 1 bar. From the moment the circuit closes, the anode\u2019s product stock grows, the cathode\u2019s reactant stock thins, Q climbs away from 1, and every decade it climbs subtracts its tithe from the display. What the meter shows is E° minus the load — and the load is exactly what the Nernst equation computes. The previous lesson built the promise (E° and the ledger it opens); this lesson prices the delivery, down to the decimal the meter is showing. The two numbers are not rivals; they are the same equation met at two different moments of one run, and the voltmeter always reports the later one.' },
    { kind: 'heading', text: 'Anatomy of the Correction' },
    { kind: 'para', text: 'The equation repays a slow read, piece by piece, because each piece carries a law learned earlier. The E° seat is the previous lesson\u2019s ledger value — the cathode\u2019s table potential minus the anode\u2019s, both reduction potentials, both standard. The n is the electron count of the BALANCED overall reaction — the same-n law of the EMF lesson, which insists both half-reactions be scaled to one shared electron count before the cell equation is written; for the Daniell run n = 2, for a silver-ion-magnesium run n = 2, for a hydrogen-electrode read n = 2 again. The 0.059 is not a mystery constant: it is $\\frac{2.303\\,RT}{F}$ evaluated at 298 K — the gas constant and the Faraday constant shaking hands through a temperature — and it carries units of volts. OpenStax\u2019s register carries the same handshake to a fifth digit more: 0.0592 V, from F = 96485 C mol⁻¹ where NCERT\u2019s carries 0.059 from F = 96487 C mol⁻¹; this lesson carries BOTH honestly, exactly as the previous lesson carried the twin Faradays, and every worked number below says which constant it used.' },
    { kind: 'figure', caption: 'the Nernst anatomy strip: three term-boxes — the standard seat E°, the 0.059/n slope, and log Q — assembled over the Daniell form with its pinned 1.10 V seat and both endpoint behaviours seated beneath.', svg: fphysX(680, 300, 'Nernst equation anatomy strip with three term boxes and the Daniell read out', [
      pxTxt(340, 26, 'the Nernst anatomy at 298 K: E = E°cell − (0.059/n) log Q', 15, fpX.ink, 'middle', '700'),
      pxBox(40, 66, 176, 92, fpX.panel, fpX.teal),
      pxTxt(128, 96, 'E°cell', 17, fpX.tealInk, 'middle', '700'),
      pxTxt(128, 120, 'the standard seat:', 12, fpX.ink),
      pxTxt(128, 140, 'cathode − anode, Q = 1', 12, fpX.ink),
      pxTxt(232, 118, '−', 22, fpX.ink, 'middle', '700'),
      pxBox(250, 66, 196, 92, fpX.panel2, fpX.amber),
      pxTxt(348, 96, '0.059 / n (V)', 15, fpX.amber, 'middle', '700'),
      pxTxt(348, 120, 'the slope per decade:', 12, fpX.ink),
      pxTxt(348, 140, 'n = 2 → 0.0295 V', 12, fpX.ink),
      pxBox(484, 66, 156, 92, fpX.panel, fpX.mid),
      pxTxt(562, 96, 'log Q', 15, fpX.mid, 'middle', '700'),
      pxTxt(562, 120, 'products over reactants,', 12, fpX.ink),
      pxTxt(562, 140, 'stoichiometric powers in', 12, fpX.ink),
      pxBox(40, 182, 600, 64, fpX.white, fpX.sep),
      pxTxt(340, 208, 'Daniell form: E = 1.10 − 0.0295 log([Zn²⁺]/[Cu²⁺])', 14.5, fpX.tealInk, 'middle', '700'),
      pxTxt(340, 232, 'Q = 1 → E = 1.10 V (standard) · Q = Kc → E = 0 (equilibrium)', 12.5, fpX.ink, 'middle'),
      pxTxt(340, 272, 'the same equation every cell obeys; the seats change, the slope does not', 12.5, fpX.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Reading the strip left to right gives the working method. The E° seat is looked up from the two table rows — no arithmetic beyond one subtraction. The slope seat is one division: 0.059 divided by the cell\u2019s n. The quotient seat is the only place care can be lost: Q is the census of the OVERALL cell reaction, products over reactants, each concentration raised to its balanced coefficient, solids and pure liquids entering as 1. Get those three seated and the answer is one multiplication and one subtraction away. The sign logic falls out of the same read: when products are scarce Q sits below 1, log Q is negative, and the correction SUBTRACTS a negative — the potential rises above standard. When products are rich Q sits above 1, the log is positive, and the potential pays its discount. The equation is a one-way ratchet: the cell can be pushed above its standard reading only by starving its products, and every decade of product excess costs it 0.059/n volts.' },
    { kind: 'para', text: 'Why a logarithm, of all functions? Because cells sense ratios, not amounts. Doubling every concentration in a flask does not double the correction — it adds one fixed tithe (0.059/n volts), because the log of the quotient moved by one decade. That is the deep design of the equation: the potential reads the ORDER of the census, its position on the decade ladder, not its absolute size. A tenfold change and a hundredfold change differ by exactly one more tithe — the same step every time — which is why the decay line of the section below is STRAIGHT in log Q space, and why the whole chapter\u2019s registers (pH, pKa, log Kc) speak logarithms. It is also why the Nernst correction is forgiving at the top of its range and brutal at the bottom: in the first decades away from standard the potential barely moves; after many decades each step costs the same fixed volt-fraction and the meter\u2019s fall accelerates toward the floor. The examination exploits exactly this: \u201cdoes the reading rise or fall when the flask is diluted tenfold?\u201d is a sign question about log Q, answerable in one line, worth more than an hour of unplugged arithmetic.' },
    { kind: 'para', text: 'One boundary note keeps the register honest at its edges. The census the Nernst form reads is, strictly, the ACTIVITY — the concentration wearing its non-ideal coat — and at the dilutions this lesson works (a ten-thousandth molar silver census, a thousandth molar magnesium), the coat is thin enough that concentration and activity agree to the digits the register quotes. The worked cells of the source texts sit in exactly this honest range, which is why their answers come out in two decimals without ceremony. Push a census toward concentrated brine and the coat thickens: ion-ion crowding makes the effective census drift from the bottle label, and the potential follows the activity, not the label. The lesson\u2019s discipline is therefore a scope, not a limitation: within the dilute register the equation is exact enough to be checked on a meter, and the exercises stay inside that scope on purpose. Know where the coat matters, and quote activities rather than bottle labels when the flask stops being dilute.' },
    { kind: 'callout', tone: 'insight', title: 'The standard state is one point on the line', text: 'E° is not a rival potential — it is E evaluated at the one moment Q = 1. The Nernst form is the whole line; E° is where the line crosses log Q = 0. That is why every decay curve in this lesson passes through the standard seat, and why \u201cstandard potential\u201d should always be read as \u201cpotential at the standard instant\u201d: a moment, not a property of the run. Cells live off that crossing point; batteries are engineered to keep their Q small and their E near E° for as long as the census allows.' },
    { kind: 'para', text: 'The equation also wears an electrode-level coat, and NCERT\u2019s Eq. 2.8 states it: for the couple Mⁿ⁺ + ne⁻ → M, $E(\\mathrm{M^{n+}/M}) = E^{\\circ} - \\frac{RT}{nF}\\,\\ln\\frac{1}{[\\mathrm{M^{n+}}]}$ — the single-electrode potential against the SHE, priced from the ion\u2019s own concentration. At 298 K in base-10 the coat reads: richer solution, higher electrode potential — $E = E^{\\circ} + \\frac{0.059}{n}\\log[\\mathrm{M^{n+}}]$, since the 1/[Mⁿ⁺] of Eq. 2.8 flips sign into the base-10 form. A copper electrode in 1 M Cu²⁺ sits at its table value +0.34 V; in a thinner copper census it sits lower; in a richer one higher. The cell equation is just this coat worn twice — once per electrode — with the two readings subtracted; the full form above is the subtraction already carried out. Keeping the two coats separate in the head prevents the commonest bookkeeping slip: n in the cell form belongs to the OVERALL balanced run, n in the electrode coat to that half-reaction alone.' },
    { kind: 'heading', text: 'The Example Walk: Magnesium Meets Silver Ions' },
    { kind: 'para', text: 'Now the register the source text pins, walked end to end. The cell is magnesium against silver ions, and the silver census is thin to the point of whisper: Mg(s) + 2Ag⁺(0.0001 M) → Mg²⁺(0.130 M) + 2Ag(s). The standard line prices from the table rows: silver\u2019s +0.80 V minus magnesium\u2019s −2.37 V gives E°cell = 3.17 V — a huge standard promise. But the flask is far from standard: the product magnesium census sits at 0.130 M while the reactant silver census is a ten-thousandth of a molar. The quotient will be enormous, the correction large, and the voltmeter\u2019s true reading will sit well below 3.17 V. How far below is exactly what the Nernst walk computes — and the walk is the examination\u2019s favourite three-move chain, so it is worth watching each move land.' },
    { kind: 'example', title: 'NCERT Example 2.1 — the magnesium-silver cell under real dilution', steps: [
      'Name the run: Mg(s) + 2Ag⁺(aq) → Mg²⁺(aq) + 2Ag(s), n = 2 (two electrons balance both halves); anode magnesium, cathode silver; cell notation Mg(s)|Mg²⁺(0.130 M)||Ag⁺(0.0001 M)|Ag(s).',
      'Price the standard seat from the ledger: $E^{\\circ} = 0.80 - (-2.37) = 3.17$ V — silver\u2019s row minus magnesium\u2019s.',
      'Tell the quotient: products over reactants with the powers in — $Q = \\frac{[\\mathrm{Mg^{2+}}]}{[\\mathrm{Ag^+}]^2} = \\frac{0.130}{(0.0001)^2} = 1.3 \\times 10^{7}$; the solid metals enter as 1.',
      'Take the log: $\\log Q = 7.1139$ — a seven-decade product load sitting on the cell.',
      'Price the correction: $\\frac{0.059}{2} \\times 7.1139 = 0.0295 \\times 7.1139 = 0.21$ V — the discount the real flask pays against the standard promise.',
      'Read the voltmeter: $E = 3.17 - 0.21 = 2.96$ V — far under standard, yet still strongly positive; the run proceeds with force to spare.',
    ], figures: [{ caption: 'the Mg|Ag⁺ walk end-to-end: census, logarithm, verdict — three columns over the ledger seat (n = 2, E° 3.17 V) and the final read-out 2.96 V.', svg: fphysX(680, 360, 'Example 2.1 magnesium silver cell walk in three columns ending at 2.96 volts', [
      pxTxt(340, 26, 'the Mg|Ag⁺ walk end-to-end: three moves to the voltmeter', 15, fpX.ink, 'middle', '700'),
      pxBox(40, 56, 190, 122, fpX.panel, fpX.teal),
      pxTxt(135, 82, 'the census', 13.5, fpX.tealInk, 'middle', '700'),
      pxTxt(135, 106, 'Mg + 2Ag⁺ → Mg²⁺ + 2Ag', 12, fpX.ink),
      pxTxt(135, 130, 'Q = 0.130 / (0.0001)²', 12.5, fpX.ink, 'middle', '700'),
      pxTxt(135, 154, '= 1.3 × 10⁷', 13, fpX.tealInk, 'middle', '700'),
      pxArrow(238, 117, 268, 117, fpX.mid, 2),
      pxBox(250, 56, 190, 122, fpX.panel2, fpX.amber),
      pxTxt(345, 82, 'the logarithm', 13.5, fpX.amber, 'middle', '700'),
      pxTxt(345, 106, 'log Q = 7.1139', 13, fpX.ink, 'middle', '700'),
      pxTxt(345, 130, 'correction:', 12, fpX.ink),
      pxTxt(345, 154, '0.0295 × 7.1139 = 0.21 V', 12, fpX.ink),
      pxArrow(448, 117, 478, 117, fpX.mid, 2),
      pxBox(460, 56, 190, 122, fpX.panel, fpX.teal),
      pxTxt(555, 82, 'the verdict', 13.5, fpX.tealInk, 'middle', '700'),
      pxTxt(555, 106, 'E = 3.17 − 0.21', 13, fpX.ink, 'middle', '700'),
      pxTxt(555, 132, '= 2.96 V', 15, fpX.tealInk, 'middle', '700'),
      pxTxt(555, 156, 'the run proceeds', 12, fpX.ink),
      pxBox(40, 206, 610, 84, fpX.white, fpX.sep),
      pxTxt(345, 232, 'the ledger seat: n = 2 · E°cell = 0.80 − (−2.37) = 3.17 V', 13, fpX.tealInk, 'middle', '700'),
      pxTxt(345, 256, 'E = 3.17 − 0.0295 × 7.1139 = 2.96 V — the 0.21 V discount the real flask pays', 13, fpX.ink, 'middle'),
      pxTxt(345, 280, 'standard 3.17 V belongs to the Q = 1 neverland; the flask lives at 2.96 V', 12.5, fpX.amber, 'middle'),
      pxTxt(340, 330, 'one quotient, one multiplication, one subtraction — the whole mark scheme in three moves', 12.5, fpX.tealInk, 'middle'),
    ]) }], answer: 'E = 2.96 V (E° 3.17 V, log Q 7.1139, correction 0.21 V) — the Nernst walk in three moves' },
    { kind: 'callout', tone: 'exam', title: 'The 0.21 V step is the whole mark scheme', text: 'Examiners mark the walk, not the final digit. Move one: log Q computed with the stoichiometric SQUARE on [Ag⁺] — forgetting the square gives log Q near 1.9 and a wrong order of magnitude. Move two: one multiplication by 0.0295 (n = 2 divided in — using 0.059 directly is the classic n-slip). Move three: one subtraction, 3.17 − 0.21. Quote log Q to four decimals (7.1139), round only at the end, and state the verdict with units: E = 2.96 V. Three moves, each one line, each one mark.' },
    { kind: 'para', text: 'One honesty note belongs beside the walk, because the two source books price the slope differently and the difference is teachable. NCERT\u2019s register carries 0.059 V (from F = 96487 C mol⁻¹); OpenStax\u2019s carries 0.0592 V (from F = 96485 C mol⁻¹). On the seven-decade load of Example 2.1 the two slopes differ by about a millivolt — 0.2099 against 0.2110 — far beneath the two-decimal answer the register quotes, which is why both books\u2019 worked results agree at 2.96 V. The habit to carry: say which constant you used, carry it through the walk, and round once at the end. The fifth-digit honesty of the previous lesson\u2019s twin Faradays recurs here as fifth-digit honesty in the slope; nothing in the chemistry changes, and nothing in the answer does either.' },
    { kind: 'para', text: 'The walk\u2019s quotient move also hides a piece of decimal craft worth naming, because it is how the register reaches log Q = 7.1139 without calculator drama. The reactant census (0.0001)² is 10⁻⁸ — squaring a ten-thousandth lands four decades down. The quotient is then 0.130/10⁻⁸, which is 0.130 × 10⁸ = 1.3 × 10⁷ — the divisor\u2019s minus-eight decades flipping to plus-eight in the numerator. Taking the log splits cleanly: log 1.3 = 0.1139 (the mantissa, read off the standard log register) and log 10⁷ = 7 (the characteristic, counted on the fingers), total 7.1139. The same split prices ANY decade-heavy quotient: characteristic first, mantissa second, sum third. The examination\u2019s version of this craft is the one-line justify — \u201cQ = 1.3 × 10⁷, so log Q = 7.1139\u201d — and the marker looks for exactly that fluency: no intermediate drift, no lost decade, the seventh decade owned rather than hoped for.' },
    { kind: 'heading', text: 'The Decay to Zero: What the Voltmeter Does While the Cell Runs' },
    { kind: 'para', text: 'The equation is not only a snapshot tool; it is a movie of the whole run. Watch the Daniell cell work: the anode dissolves zinc, so the [Zn²⁺] stock rises; the cathode plates out copper, so the [Cu²⁺] stock falls. The quotient [Zn²⁺]/[Cu²⁺] therefore grows decade by decade, and the Nernst form charges for every decade: E = 1.10 − 0.0295 log([Zn²⁺]/[Cu²⁺]) slides down its own straight line. The voltmeter clipped across the cell is reading that slide in real time — a slow decay, 0.0295 V per decade of quotient, from the standard 1.10 V downward. And the slide has a floor the previous lesson already priced: the run stops when the cell reaches equilibrium, where Q = Kc. Set the Nernst form to zero and solve: $0 = E^{\\circ} - \\frac{0.059}{n}\\log Q$ says $\\log Q = \\frac{nE^{\\circ}}{0.059}$ — which is precisely the previous lesson\u2019s converter, log Kc = nE°/0.059. E = 0 ⟺ Q = Kc: the two lessons meet in one line of algebra, the dead cell and the equilibrium ledger being the same state seen by two instruments.' },
    { kind: 'figure', caption: 'the E-vs-log Q decay line for the Daniell cell: straight-line fall in log Q space, slope −0.0295 V per decade, from the standard seat 1.10 V at Q = 1 down to the floor E = 0 at Q = Kc.', svg: fphysX(640, 400, 'Decay line of cell potential against log Q from 1.10 volts to zero at equilibrium', [
      pxTxt(320, 26, 'the Daniell decay: E falls as log Q rises', 15, fpX.ink, 'middle', '700'),
      pxArrow(90, 330, 580, 330, fpX.ink, 1.6),
      pxArrow(90, 330, 90, 60, fpX.ink, 1.6),
      pxTxt(600, 334, 'log Q', 13, fpX.ink, 'middle'),
      pxTxt(66, 66, 'E (V)', 13, fpX.ink, 'middle'),
      pxLine(90, 106, 560, 330, fpX.teal, 2.4),
      pxDot(90, 106, fpX.teal),
      pxTxt(112, 92, 'Q = 1: E = 1.10 V (standard)', 12.5, fpX.tealInk, 'start', '700'),
      pxDot(324, 218, fpX.amber),
      pxTxt(336, 206, 'mid-ledger: E = 0.55 V', 12, fpX.amber, 'start'),
      pxLine(560, 330, 560, 238, fpX.sep, 2),
      pxDot(560, 330, fpX.red),
      pxTxt(548, 296, 'E = 0: Q = Kc', 12.5, fpX.red, 'end', '700'),
      pxTxt(548, 280, '(log Kc = 37.3 — the previous lesson\u2019s ledger)', 12, fpX.red, 'end'),
      pxTxt(150, 304, 'slope: −0.0295 V per decade of Q', 12.5, fpX.ink, 'start', '700'),
      pxTxt(320, 372, 'the dead cell is not an empty cell — it is the census arriving at Kc', 12.5, fpX.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Reading the decay line gives the battery its working window. A cell is useful while its potential sits well above zero — the flat top of the line, where decades of quotient cost only fractions of a volt. As the run approaches the floor, each further decade is paid in full: the meter sags faster in the last stretch, and the \u201cdying battery\u201d of daily life is the cell\u2019s census sliding into the steep bottom of its own decay line. Nothing runs out in the sense of atoms vanishing; the reactant stocks thin, the product stocks thicken, and the line does what lines do. The endpoint is arithmetic\u2019s own: for the Daniell cell, log Kc = 37.288 (nE°/0.059 = 2 × 1.10/0.059 from the previous lesson\u2019s register), Kc = 2 × 10³⁷ — an equilibrium so far toward products that the cell runs essentially to completion before the meter touches zero. The decay line is the equilibrium ledger of the previous lesson, drawn sideways.' },
    { kind: 'para', text: 'Run the decay line backward and the voltmeter becomes a census instrument. The equation solves for the quotient as readily as for the potential: rearranged, $\\log Q = \\frac{n(E^{\\circ} - E)}{0.059}$ — the meter\u2019s sag, divided by the slope, is the quotient\u2019s decade count. The half-ledger mark shows the trick at work: a Daniell cell reading 0.55 V has sagged 0.55 V from its seat, and 0.55/0.0295 ≈ 18.6 decades — the census has moved eighteen decades from its standard position, exactly the log Q 18.644 the figure seats. This is how the bench reads invisible censuses: dip the electrode, read the meter, convert the sag to a quotient the flask itself could never display. The whole family of potentiometric determinations descends from this rearrangement — concentrations backed out of potentials, one logarithm at a time — and the pH meter of the section below is the same rearrangement wearing a dial. The potential is never merely a verdict on spontaneity; it is a window into the quotient, and the quotient is the census. One meter, one slope, one subtraction — and the invisible becomes a decimal.' },
    { kind: 'callout', tone: 'historical', title: 'Nernst, 1889', text: 'Walther Nernst proposed the equation in 1889, in his twenties, as part of the great electrochemical wave that followed Arrhenius\u2019s ionization theory: electrode potentials were being measured all over Europe, and Nernst fused the measurements with thermodynamics, showing that the electrical reading of a cell must slide with the logarithm of its concentrations because the Gibbs energy does. The form this lesson uses — the 0.059 slope at 298 K — is Nernst\u2019s equation after two decades of constants settled. He later won the 1920 Nobel Prize in Chemistry for an entirely different register, the thermochemistry that became the third law; the equation that every electrochemist quotes daily was the young man\u2019s opening move.' },
    { kind: 'heading', text: 'Concentration Cells: Potential From Dilution Alone' },
    { kind: 'para', text: 'Strip the anatomy to its strangest case: a cell whose two halves hold the SAME electrode and the SAME ion, differing only in how concentrated the solutions are. There is no redox couple to look up — both electrodes are zinc, both table rows the same −0.76 V — so E°cell = 0.000 V by identity. And yet the cell runs. The drive is the dilution itself: the dilute half dissolves its electrode to raise its stock, the concentrated half plates ion onto electrode to lower its own, and the quotient census [Zn²⁺]dilute/[Zn²⁺]concentrated does all the work the standard term usually does. The pinned register: Zn|Zn²⁺(0.10 M)||Zn²⁺(0.50 M)|Zn gives Q = 0.10/0.50 = 0.2, log Q = −0.699, and E = −(0.0592/2) × (−0.699) = +0.021 V — twenty-one millivolts manufactured from nothing but a concentration gradient. The anode is the DILUTE side (dissolution raises the thin stock toward the rich one); the cathode is the concentrated side.' },
    { kind: 'figure', caption: 'the concentration-cell register: identical zinc electrodes at 0.10 M and 0.50 M, the salt bridge between, electron flow anode-to-cathode, and the read-out box seating Q = 0.2, log Q = −0.699, E = +0.021 V from E° = 0.000 V.', svg: fphysX(680, 340, 'Concentration cell with two zinc half cells at 0.10 and 0.50 molar reading 0.021 volts', [
      pxTxt(340, 26, 'the concentration cell: potential from dilution alone', 15, fpX.ink, 'middle', '700'),
      pxLine(165, 80, 165, 56, fpX.ink, 1.8),
      pxLine(165, 56, 515, 56, fpX.ink, 1.8),
      pxLine(515, 56, 515, 80, fpX.ink, 1.8),
      pxTxt(230, 46, 'e⁻ flow: anode → cathode', 12.5, fpX.ink, 'middle', '700'),
      pxCircle(340, 56, 21, fpX.white, fpX.ink, 2),
      pxTxt(340, 61, 'V', 13, fpX.ink, 'middle', '700'),
      pxBox(70, 80, 190, 132, fpX.panel, fpX.teal),
      pxTxt(165, 104, 'Zn | Zn²⁺(0.10 M)', 13.5, fpX.tealInk, 'middle', '700'),
      pxTxt(165, 128, 'the dilute half', 12, fpX.ink),
      pxTxt(165, 152, 'ANODE: Zn → Zn²⁺ + 2e⁻', 12, fpX.ink),
      pxTxt(165, 178, 'the thin stock RISES', 12, fpX.amber, 'middle', '700'),
      pxBox(292, 118, 96, 26, fpX.white, fpX.sep),
      pxTxt(340, 135, 'salt bridge', 12, fpX.ink, 'middle'),
      pxTxt(340, 166, 'E = +0.021 V', 13.5, fpX.tealInk, 'middle', '700'),
      pxBox(420, 80, 190, 132, fpX.panel2, fpX.amber),
      pxTxt(515, 104, 'Zn²⁺(0.50 M) | Zn', 13.5, fpX.amber, 'middle', '700'),
      pxTxt(515, 128, 'the concentrated half', 12, fpX.ink),
      pxTxt(515, 152, 'CATHODE: Zn²⁺ + 2e⁻ → Zn', 12, fpX.ink),
      pxTxt(515, 178, 'the rich stock FALLS', 12, fpX.amber, 'middle', '700'),
      pxBox(70, 228, 540, 64, fpX.white, fpX.sep),
      pxTxt(340, 252, 'E° = 0.000 V (identical electrodes) · Q = 0.10/0.50 = 0.2 · log Q = −0.699', 13, fpX.ink, 'middle'),
      pxTxt(340, 276, 'E = −(0.0592/2) × (−0.699) = +0.021 V — twenty-one millivolts from a gradient', 13, fpX.tealInk, 'middle', '700'),
      pxTxt(340, 318, 'both stocks walk toward 0.30 M (equal volumes); E decays to 0 there', 12.5, fpX.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The concentration cell is the Nernst equation with nothing left to hide behind. With the standard term zero, the whole potential is the quotient\u2019s logarithm times the slope — every decade of concentration ratio is worth 0.0296 V (n = 2), no more, no less. That clean proportionality made concentration cells the classical instrument for measuring things ordinary cells cannot: dissolve a salt to a whisper-thin census, put it in one half of a concentration cell against a known standard, and the millivolt reading converts straight to a concentration through the log. The run\u2019s endpoint is as clean as its start: with equal volumes, every zinc ion dissolved on the dilute side is matched by one plated out on the concentrated side, so the two stocks walk toward each other and meet at the average — 0.30 M here — where Q = 1, log Q = 0, and E = 0. The gradient built the potential; the run consumed the gradient; equilibrium is the flat puddle both sides end in. The exercises trace this ladder rung by rung.' },
    { kind: 'para', text: 'The concentration cell also earns its keep as the purest demonstration that the potential\u2019s source is the GRADIENT, not the metals. Zinc against zinc is, statically, nothing: same metal, same ion, no table row to mine. All the drive the meter displays is the census wanting to mix — the thin half pulling zinc ions into being, the rich half pushing them back onto the electrode — while the salt bridge quietly shuffles the counter-charges that keep both halves neutral. When the stocks meet, the mixing is done and the meter reads zero, exactly as a connected pair of water columns stops flowing when their levels level. The lesson generalizes: any two half-cells built from the same couple at different censuses will show this dilution potential, and the anode is always the half that dissolves — the side whose stock sits below the meeting point. Read the meter\u2019s sign and you have read which way the census wants to move; the concentration cell is the Nernst equation doing plumbing.' },
    { kind: 'callout', tone: 'warn', title: 'The two classic slips', text: 'Slip one: forgetting n. The correction divides 0.059 by the electron count of the balanced run — for every cell in this lesson n = 2, and using 0.059 un-divided doubles the correction (the Example 2.1 discount would read 0.42 V, not 0.21 V). Slip two: inverting the quotient. Writing Q as reactants over products — or, in a concentration cell, putting the concentrated side on top — flips the sign of log Q and predicts the cell runs the wrong way, electrons flowing uphill. Check both slips with one question: does my E say the run goes the direction the chemistry says? A positive E for a run the table calls spontaneous; a dilute-side anode for a concentration cell.' },
    { kind: 'heading', text: 'The pH Register: The Cell as an Acid Gauge' },
    { kind: 'para', text: 'The hydrogen electrode — platinum bathed in hydrogen gas at 1 bar over a solution of hydrogen ions — is the couple the whole potential scale is zeroed on, and its Nernst coat collapses into something beautiful. For 2H⁺ + 2e⁻ → H₂: $E = 0 - \\frac{0.059}{2}\\log\\frac{1}{[\\mathrm{H^+}]^2} = 0.059\\,\\log[\\mathrm{H^+}] = -0.059 \\times \\mathrm{pH}$, using log[H⁺] = −pH. Every unit of acidity is one unit of potential: pH 1 reads E = −0.059 × 1 = −0.059 V; pH 7 reads −0.059 × 7 ≈ −0.413 V on the 0.059 slope, and −0.414 V on OpenStax\u2019s 0.0592 slope (0.0592 × 7 = 0.4144) — the register\u2019s carried figure; pH 13 reads −0.059 × 13 = −0.767 V. The SHE itself is this register\u2019s pH 0 station, the one moment the hydrogen couple sits standard. Neutral water therefore sits 0.414 V below the scale\u2019s zero — the arbitrary zero of the architecture lesson is itself a pH reading in disguise.' },
    { kind: 'figure', caption: 'the pH electrode strip: the E = −0.059 × pH line falling across the pH axis 0-14, station dots at pH 1, 7 and 13 carrying −0.059, −0.414 and −0.767 V, the SHE zero seated at pH 0.', svg: fphysX(680, 320, 'Hydrogen electrode potential line falling with pH from 0.00 to minus 0.767 volts', [
      pxTxt(340, 26, 'the hydrogen electrode as a pH meter: E = −0.059 × pH', 15, fpX.ink, 'middle', '700'),
      pxTxt(250, 68, 'SHE zero at pH 0: E = 0.00 V', 12.5, fpX.ink, 'start', '700'),
      pxLine(70, 100, 610, 208, fpX.teal, 2.4),
      pxDot(70, 100, fpX.teal),
      pxDot(109, 108, fpX.amber),
      pxTxt(126, 88, 'pH 1 → −0.059 V', 12.5, fpX.amber, 'middle', '700'),
      pxDot(340, 154, fpX.amber),
      pxTxt(340, 134, 'pH 7 → −0.414 V', 13, fpX.amber, 'middle', '700'),
      pxDot(571, 200, fpX.amber),
      pxTxt(571, 180, 'pH 13 → −0.767 V', 12.5, fpX.amber, 'middle', '700'),
      pxLine(70, 230, 620, 230, fpX.ink, 1.6),
      pxTxt(70, 252, '0', 12, fpX.ink, 'middle'),
      pxTxt(109, 252, '1', 12, fpX.ink, 'middle'),
      pxTxt(340, 252, '7', 12, fpX.ink, 'middle'),
      pxTxt(571, 252, '13', 12, fpX.ink, 'middle'),
      pxTxt(610, 252, '14', 12, fpX.ink, 'middle'),
      pxTxt(648, 252, 'pH →', 12.5, fpX.ink, 'middle', '700'),
      pxLine(70, 230, 70, 84, fpX.ink, 1.6),
      pxTxt(70, 74, 'E (V)', 12.5, fpX.ink, 'middle', '700'),
      pxTxt(340, 296, 'every unit of pH costs 0.059 V — the calibration line every pH meter lives on', 12.5, fpX.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Turn the register around and the cell becomes an instrument. A solution of unknown pH touches the hydrogen couple; the couple reports a potential; the potential converts to pH by one division by 0.059. That is the whole idea of the pH meter, and the modern glass electrode is its descendants\u2019 engineering — the hydrogen gas replaced by a thin glass membrane whose own potential slides with the same 0.059 V-per-unit slope, the meter\u2019s dial reading pH directly where the voltmeter read millivolts. Every calibration the bench runs — the buffer packets at known pH — is the register seating its two known stations and trusting the line between them, because the line IS straight: log-census in, linear volts out. The strip above is that calibration drawn at full scale: pH 1 to pH 13 spans −0.059 to −0.767 V, a 0.708 V sweep across twelve decades of hydrogen-ion census — the widest dynamic range any everyday measurement enjoys.' },
    { kind: 'table', caption: 'the pH register of the hydrogen electrode at 298 K — one slope, three stations and the zero', head: ['solution met', 'pH', 'E vs SHE', 'the reading'], rows: [
      ['the standard acid (1 M H⁺)', '0', '0.00 V', 'the SHE zero itself — the Q = 1 moment of the couple'],
      ['strong acid, pH 1', '1', '−0.059 V', 'one unit down the scale, one 0.059 V step below zero'],
      ['neutral water', '7', '−0.414 V', '0.0592 × 7 = 0.4144 — the register\u2019s carried figure'],
      ['mild alkali, pH 13', '13', '−0.767 V', '0.059 × 13 = 0.767 — the slope\u2019s full reach drawn above'],
    ] },
    { kind: 'para', text: 'One more register belongs to this lesson before the bookkeeping closes: an exercise cell in the source text\u2019s own set, which works both the quotient census and the honesty habit at once. The cell Mg|Mg²⁺(0.001 M)||Cu²⁺(0.0001 M)|Cu prices with the same three moves as Example 2.1 — standard seat 2.71 V from 0.34 − (−2.37), quotient 10⁵, correction 0.1475 — and lands at E = 2.56 V. But the table carries magnesium\u2019s row as −2.36 as well as the exercise\u2019s given −2.37, and the honest layer reports BOTH: with −2.36 the standard seat is 2.70 V and the reading 2.55 V. The difference between 2.56 and 2.55 is one hundredth of one volt — and it is entirely a provenance question, not a chemistry question. The exercises below carry the walk twice, and the lesson\u2019s standing advice repeats: name your constant, walk it through, round once at the end, and let the register say which answer it owns.' },
    { kind: 'para', text: 'The examination reads this lesson through three question shapes, and each shape uses the equation in a different direction. Shape one: census given, potential asked — the Example 2.1 walk, quotient first, correction second, subtraction third. Shape two: potential given, census asked — the backward read of the decay section, the sag converted to decades and the decades to a quotient. Shape three: neither given, the run\u2019s history asked — why a working cell\u2019s reading falls, where the floor sits, and what E = 0 means for the ledger (Q = Kc, the bridge to the equilibrium register). The habit chain that survives all three shapes is short enough to memorize as a sequence: write the balanced run and its n; write Q with the powers in; name the slope (0.059 or 0.0592); compute the correction; subtract; then SANITY-CHECK the sign against the chemistry — a product-rich flask must read below standard, a product-starved flask above. The sign check catches the inverted-quotient slip before it costs the mark; the whole method is four lines long.' },
    { kind: 'derivation', title: 'From the Gibbs engine to the 0.059 V slope', statement: 'The Nernst equation is not a new law — it is the previous lesson\u2019s Gibbs ledger (ΔrG = ΔrG° + RT ln Q) wearing electrical units, and the 0.059 V constant is the conversion factor between the two languages at 298 K.', steps: [
      { label: 'Start from the Gibbs engine under load', explanation: 'The previous lesson\u2019s base law, extended to nonstandard censuses: the Gibbs energy of a run slides with the logarithm of the quotient — the thermodynamic heart of everything this lesson prices.', formula: '\\Delta_r G = \\Delta_r G^{\\circ} + RT\\,\\ln Q' },
      { label: 'Swap every Gibbs unit for electrical units', explanation: 'The electrical translations of the ledger: a cell\u2019s Gibbs energy is −nFE at its own potential and −nFE° at the standard one. Substitute both and the equation speaks volts.', formula: '-nFE = -nFE^{\\circ} + RT\\,\\ln Q' },
      { label: 'Divide through by −nF', explanation: 'One division isolates the potential: the RT/nF slope is the natural-log price of one e-fold of quotient, in volts per electron moved.', formula: 'E = E^{\\circ} - \\frac{RT}{nF}\\,\\ln Q' },
      { label: 'Convert to base-10 at 298 K', explanation: 'Base-10 logs are the chemist\u2019s dialect (pH, pKa, log K): multiply ln by 2.303 and evaluate 2.303RT/F at 298 K — the gas constant 8.314 J mol⁻¹ K⁻¹, the Faraday 96487 C mol⁻¹ — and the slope lands on 0.059 V, OpenStax\u2019s F = 96485 giving the twin 0.0592.', formula: 'E = E^{\\circ} - \\frac{0.059}{n}\\,\\log Q \\quad (298\\,\\mathrm{K})' },
    ], result: 'E = E°cell − (0.059/n) log Q — the voltmeter\u2019s law, derived from the Gibbs engine; the slope 0.059 (0.0592) V is 2.303RT/F at 298 K, and n is the balanced run\u2019s shared electron count' },
    { kind: 'para', text: 'The chapter\u2019s arc now has its middle span. The architecture lesson built the cell\u2019s body — half-cells, salt bridge, the potential ladder zeroed on hydrogen. The EMF ledger lesson opened the account — E°, ΔG°, and the equilibrium constant the standard potential implies. This lesson put the cell under load: the census moves, the quotient tells, the potential follows the logarithm down the line to zero at Q = Kc, where the ledger and the voltmeter agree. What remains is the rest of electrochemistry\u2019s bench: how ions carry current through solution (the conductance registers of the next lesson, Kohlrausch and Faraday), and how the decay line is engineered AWAY from its floor in the batteries and fuel cells that close the chapter. Every one of those devices quotes this lesson\u2019s equation — a battery is an E° seat whose quotient is managed, a corroding surface is a cell nobody asked to run. The voltmeter\u2019s law, once owned, reads them all.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'A working cell\u2019s voltmeter reads exactly 0.00 V. What state has the cell reached?',
        options: ['the reactants are exhausted — no ions remain in either half-cell', 'the quotient Q has fallen to zero', 'the salt bridge has stopped carrying ions', 'equilibrium — Q = Kc, the forward and reverse drives balance'],
        answer: 3,
        explain: 'E = 0 is the Nernst form\u2019s own verdict: 0 = E° − (0.059/n) log Q holds exactly when log Q = nE°/0.059 = log Kc. The cell is not empty — its census has ARRIVED at Kc, where the previous lesson\u2019s ledger says ΔG = 0 and no further net work can be taken. Options A, B and C confuse running out with balancing: ions remain on both sides at equilibrium, and the bridge keeps carrying ions to the very end.' },
      { q: 'The 0.059 V constant in the 298 K Nernst form is —',
        options: ['2.303RT/F evaluated at 298 K — the base-10 coat on RT/F', 'the Faraday constant divided by the gas constant', 'n times the standard potential', 'a universal cell constant, independent of temperature'],
        answer: 0,
        explain: 'E = E° − (RT/nF) ln Q converts to base-10 logs by multiplying by 2.303: (2.303 × 8.314 × 298)/96487 = 0.059 V (OpenStax\u2019s F = 96485 gives the twin 0.0592). The slope is temperature-bound — at another temperature the constant changes — and n sits OUTSIDE it, in the denominator. Options B and D are dimensionally or conceptually wrong, and option C confuses the slope with the whole equation.' },
      { q: 'For Mg(s) + 2Ag⁺(aq) → Mg²⁺(aq) + 2Ag(s) at [Ag⁺] = 0.0001 M and [Mg²⁺] = 0.130 M, the quotient log Q = 7.1139 comes from —',
        options: ['multiplying the concentrations: 0.130 × (0.0001)²', 'products over reactants with the powers in: 0.130/(0.0001)² = 1.3 × 10⁷', 'reactants over products: (0.0001)²/0.130', 'ignoring the stoichiometric powers because silver is a solid'],
        answer: 1,
        explain: 'Q is the quotient-teller\u2019s census: each product concentration to its balanced coefficient over each reactant concentration to its coefficient, solids entering as 1. That gives Q = 0.130/(0.0001)² = 1.3 × 10⁷ and log Q = 7.1139. Option C inverts Q — which would predict the run goes backward — and option A builds an impossible census smaller than either of its factors; option D drops the square that produces the seventh decade.' },
      { q: 'Why does the concentration cell Zn|Zn²⁺(0.10 M)||Zn²⁺(0.50 M)|Zn deliver +0.021 V when E°cell = 0.000 V?',
        options: ['because the salt bridge adds its own potential to the circuit', 'because the two halves differ only in concentration, so Q = 0.10/0.50 = 0.2 makes the correction −0.0296 × (−0.699) positive while E° is zero by identity', 'because the 0.50 M side is the anode', 'because zinc\u2019s table potential −0.76 V doubles across the two half-cells'],
        answer: 1,
        explain: 'With identical electrodes the standard terms cancel exactly — E° = 0 by definition — and the whole potential is the Nernst correction: Q = 0.10/0.50 = 0.2, log Q = −0.699, so E = 0 − 0.0296 × (−0.699) = +0.021 V. The dilute side is the anode (it dissolves, raising its stock toward the rich one), the concentrated side the cathode. Options A, C and D each invent a term the anatomy does not carry — the bridge only completes the circuit, and the table potential cancels, not doubles.' },
      { q: 'A hydrogen electrode dipped in a solution of pH 7 (against the SHE, hydrogen at 1 bar) reads —',
        options: ['0.00 V — the SHE is always zero', '+0.414 V — neutral water boosts the potential above standard', '+0.059 V — one unit of pH, one unit of potential', '−0.414 V — E = −0.059 × pH, so neutral water sits 0.414 V below the SHE'],
        answer: 3,
        explain: 'For 2H⁺ + 2e⁻ → H₂ the Nernst coat collapses to E = −0.059 × pH at 298 K: pH 7 gives −0.059 × 7 ≈ −0.413 V on the 0.059 slope and −0.414 V on the 0.0592 slope (0.0592 × 7 = 0.4144) — the register\u2019s carried figure. The SHE is zero only at pH 0, the standard moment. This slope — 0.059 V per pH unit — is the calibration line every pH meter lives on, and option A mistakes the pH 0 station for all stations.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Write the Nernst form for the Daniell cell at 298 K and evaluate E when [Zn²⁺] = [Cu²⁺]. Then explain, in one sentence, why the standard potential E° is exactly the Q = 1 case of the same equation.',
          solution: ['Write the form: $E = 1.10 - \\frac{0.059}{2}\\,\\log\\frac{[\\mathrm{Zn^{2+}}]}{[\\mathrm{Cu^{2+}}]}$ — the Daniell ledger wearing its load term.', 'Substitute the equal census: Q = 1, so log Q = 0 and the correction vanishes: $E = 1.10 - 0.0295 \\times 0 = 1.10$ V.', 'Say why: standard conditions force every aqueous census to 1 M and every gas to 1 bar, so the quotient collapses to 1 by construction and the Nernst correction has nothing to correct.', 'Hence the reading: E° is not a separate law — it is the one equation met at the standard instant, where the line crosses log Q = 0.'],
          answer: 'E = 1.10 V at Q = 1; E° is the Nernst equation at the standard instant, not a rival law' },
        { q: 'The hydrogen electrode meets solutions of pH 1 and pH 7. Price its potential against the SHE in each case, using both the 0.059 and the 0.0592 constants honestly.',
          solution: ['Write the register: $E = -0.059 \\times \\mathrm{pH}$ — the hydrogen couple\u2019s pH coat at 298 K (derived from the Nernst form with n = 2 and the [H⁺]² census).', 'pH 1: $E = -0.059 \\times 1 = -0.059$ V; the 0.0592 slope agrees to the third digit (−0.0592 V).', 'pH 7: the 0.059 slope gives $E = -0.059 \\times 7 = -0.413$ V; the 0.0592 slope gives $-0.0592 \\times 7 = -0.414$ V — the register carries −0.414 V.', 'Hence the reading: neutral water sits 0.414 V below the scale\u2019s zero, and every pH unit costs 0.059 V — the straight-line calibration of every pH meter.'],
          answer: 'pH 1 → −0.059 V; pH 7 → −0.414 V (0.0592 × 7; the 0.059 slope reads −0.413)' },
      ] },
      { level: 'L3', questions: [
        { q: 'OpenStax\u2019s register: Co(s) + Fe²⁺(1.94 M) → Co²⁺(0.15 M) + Fe(s) with E°cell = −0.17 V. Compute Q and E (n = 2), and explain why the correction term moves the negative standard potential toward −0.14 V — and why it cannot rescue the run.',
          solution: ['Tell the quotient: products over reactants, $Q = \\frac{[\\mathrm{Co^{2+}}]}{[\\mathrm{Fe^{2+}}]} = \\frac{0.15}{1.94} = 0.077$ — products scarce, reactants rich.', 'Take the log: log(0.077) = −1.11 — a two-decade product deficit.', 'Apply the form with n = 2 and the 0.0592 slope: $E = -0.17 - 0.0296 \\times (-1.11) = -0.17 + 0.033 = -0.14$ V.', 'Explain the move: log Q negative SUBTRACTS a negative — the correction adds 0.033 V, lifting the reading; a product-starved flask pushes a cell toward spontaneity, here softening a bad ledger by a fifth of its depth.', 'Verdict: E = −0.14 V is still negative — the run will not go on its own; the correction softened the verdict, it did not reverse it (only a quotient pushing log Q past −5.7 could do that, and 0.077 is not close).'],
          answer: 'Q = 0.077; E = −0.14 V (E° −0.17 V lifted +0.033 V by the product-starved census — still not spontaneous)' },
        { q: 'The source text\u2019s exercise cell: Mg|Mg²⁺(0.001 M)||Cu²⁺(0.0001 M)|Cu. Price E once with E°(Mg²⁺/Mg) = −2.37 V and once with the table row −2.36 V, and state both answers with the honesty note.',
          solution: ['Standard seat (cathode copper, anode magnesium, n = 2): with −2.37, $E^{\\circ} = 0.34 - (-2.37) = 2.71$ V.', 'Tell the quotient: $Q = \\frac{0.001}{(0.0001)^2} = \\frac{10^{-3}}{10^{-8}} = 10^{5}$, so log Q = 5 — a five-decade product load.', 'Correct: $E = 2.71 - 0.0295 \\times 5 = 2.71 - 0.1475 = 2.56$ V.', 'Honesty pass: with the table row −2.36 the seat is 2.70 V and $E = 2.70 - 0.1475 = 2.55$ V — both answers live, and the whole difference is which table row the walker stood on.', 'Both readings agree on the chemistry: a magnesium-copper cell under this dilution still delivers over two and a half volts.'],
          answer: 'E = 2.56 V with E°(Mg) = −2.37 V; E = 2.55 V with the −2.36 V table row — both carried' },
      ] },
      { level: 'L5', questions: [
        { q: 'The concentration cell Zn|Zn²⁺(0.10 M)||Zn²⁺(0.50 M)|Zn runs with equal volumes of solution. (a) Identify anode and cathode. (b) Compute E at the start. (c) Trace the run to its endpoint: the common concentration both stocks land on, and the final E.',
          solution: ['Anode: the DILUTE side — Zn → Zn²⁺ + 2e⁻ raises the 0.10 M stock; cathode: the concentrated side — Zn²⁺ + 2e⁻ → Zn drains the 0.50 M stock. Both electrodes are zinc, so E° = 0.000 V by identity.', 'Quotient at the start: $Q = \\frac{0.10}{0.50} = 0.2$, log Q = −0.699.', 'Potential: $E = 0.000 - \\frac{0.0592}{2} \\times (-0.699) = +0.021$ V — potential manufactured from dilution alone.', 'Endpoint by mass balance: every zinc ion dissolved on the dilute side is matched by one plated out on the concentrated side, so with equal volumes the stocks meet when each has moved 0.20 M — both land at $\\frac{0.10 + 0.50}{2} = 0.30$ M.', 'Final state: Q = 0.30/0.30 = 1, log Q = 0, E = 0 — the ladder\u2019s last rung; the cell has consumed its own gradient.', 'Check at the mid-rung: 0.20 M || 0.40 M gives $E = -0.0296 \\times \\log(0.5) = +0.009$ V — the decay toward zero visible rung by rung.'],
          answer: 'anode dilute (0.10 M), cathode concentrated (0.50 M); E starts +0.021 V; both stocks meet at 0.30 M and E → 0',
          figures: [{ caption: 'the equilibrium ladder: three rungs of the concentration cell — the stocks trading 0.20 M across until both land at 0.30 M and the meter reads zero.', svg: fphysX(640, 360, 'Equilibrium ladder of the concentration cell with three rungs ending at zero volts', [
            pxTxt(320, 26, 'the equilibrium ladder: the stocks walk toward each other', 15, fpX.ink, 'middle', '700'),
            pxBox(70, 56, 500, 44, fpX.panel, fpX.teal),
            pxTxt(320, 84, 'rung 1 · 0.10 M || 0.50 M — E = +0.021 V', 13, fpX.tealInk, 'middle', '700'),
            pxArrow(320, 104, 320, 128, fpX.mid, 2),
            pxBox(70, 132, 500, 44, fpX.panel2, fpX.amber),
            pxTxt(320, 160, 'rung 2 · 0.20 M || 0.40 M — E = +0.009 V', 13, fpX.amber, 'middle', '700'),
            pxArrow(320, 180, 320, 204, fpX.mid, 2),
            pxBox(70, 208, 500, 44, fpX.white, fpX.sep),
            pxTxt(320, 236, 'rung 3 · 0.30 M || 0.30 M — E = 0 V · Q = 1 · the run is done', 13, fpX.ink, 'middle', '700'),
            pxTxt(320, 286, 'equal volumes: every ion dissolved left is plated right; the stocks trade 0.20 M across', 12.5, fpX.ink, 'middle'),
            pxTxt(320, 310, 'and meet at the average — the gradient built the potential, the run consumed it', 12.5, fpX.tealInk, 'middle'),
          ]) }] },
        { q: 'The Daniell decay line: using E = 1.10 − 0.0295 log([Zn²⁺]/[Cu²⁺]), trace the potential from the standard moment to the dead cell. Compute (a) E at Q = 1, (b) the slope per decade, (c) the reading half-way through the ledger (log Q = 18.644), and (d) the quotient at which the meter touches zero, using log Kc = 37.288 from the previous lesson\u2019s register.',
          solution: ['Standard moment: Q = 1, log Q = 0, so $E = 1.10$ V — the meter\u2019s opening read.', 'Slope: each decade of Q costs $\\frac{0.059}{2} = 0.0295$ V — a straight line in log Q space, falling left to right.', 'Half-way: at log Q = 18.644, $E = 1.10 - 0.0295 \\times 18.644 = 0.55$ V — half the standard promise spent at half the ledger.', 'Dead cell: equilibrium at $Q = K_c = 2 \\times 10^{37}$ (log Kc = 37.288 = 2 × 1.10/0.059, the previous lesson\u2019s converter); there $E = 1.10 - 0.0295 \\times 37.288 = 0.00$ V — the arithmetic closes itself.', 'Read the line: the cell does not die by running out of atoms — it dies by arriving; every volt between 1.10 and 0 was work delivered on the road from Q = 1 to Q = Kc.'],
          answer: 'E = 1.10 V at Q = 1; slope −0.0295 V per decade; E = 0.55 V at log Q 18.644; E = 0 at Q = Kc = 2 × 10³⁷',
          figures: [{ caption: 'the Daniell decay ledger line: E against log Q from the standard seat to the dead cell, the slope chip seated below the line, endpoints pinned (1.10 V at Q = 1; 0 V at log Q = 37.288).', svg: fphysX(640, 360, 'Daniell decay line against log Q with slope chip and pinned endpoints', [
            pxTxt(320, 26, 'the Daniell decay ledger line', 15, fpX.ink, 'middle', '700'),
            pxArrow(80, 310, 580, 310, fpX.ink, 1.6),
            pxArrow(80, 310, 80, 70, fpX.ink, 1.6),
            pxTxt(596, 314, 'log Q', 13, fpX.ink, 'middle'),
            pxTxt(80, 62, 'E (V)', 13, fpX.ink, 'middle'),
            pxLine(80, 93, 552, 310, fpX.teal, 2.4),
            pxDot(80, 93, fpX.teal),
            pxTxt(94, 86, 'E° = 1.10 V (Q = 1)', 12.5, fpX.tealInk, 'start', '700'),
            pxDot(316, 202, fpX.amber),
            pxTxt(328, 196, 'E = 0.55 V (log Q 18.644)', 12.5, fpX.amber, 'start'),
            pxDot(552, 310, fpX.red),
            pxTxt(540, 288, 'E = 0 at log Q = 37.288', 12.5, fpX.red, 'end', '700'),
            pxTxt(540, 272, 'Kc = 2 × 10³⁷', 12.5, fpX.red, 'end', '700'),
            pxBox(100, 238, 224, 32, fpX.panel2, fpX.amber),
            pxTxt(212, 258, 'slope: −0.0295 V per decade', 12, fpX.ink, 'middle', '700'),
            pxTxt(320, 338, 'a straight line in log Q space — the ledger of equilibrium, drawn sideways', 12.5, fpX.tealInk, 'middle'),
          ]) }] },
      ] },
    ] },
  ],
}

export const lessonFphys504: Lesson = {
  id: 'pchem-kohlrausch-faraday',
  number: '5.4',
  title: 'Kohlrausch and Faraday',
  concepts: ['conductance G = 1/R', 'cell constant G* = l/A', 'conductivity κ', 'molar conductivity Λm = 1000κ/c', 'Λm–√c behaviour of strong and weak electrolytes', "Kohlrausch's law of independent migration", 'degree of dissociation α = Λm/Λ°m', 'Ka from conductance measurements', "Faraday's laws of electrolysis", 'products of electrolysis and overpotential'],
  objectives: [
    'Run the conductance pipeline — R → G → κ → Λm — across both unit lanes, converting Example 2.4\u2019s 520 Ω and 129 m⁻¹ into κ = 0.248 S m⁻¹ and Λm = 124 S cm² mol⁻¹.',
    'Handle cell geometry honestly: price a 50 cm × 1 cm column at A = 0.785 cm² and G* = 63.66 cm⁻¹, and carry Example 2.5 to κ = 0.01147 S cm⁻¹ and Λm(NaOH) = 229.4 S cm² mol⁻¹.',
    'Read Λm–√c plots as species evidence: the strong line Λm = 150.0 − 87.46√c extrapolates cleanly to its intercept, the weak curve rises too steeply for any straight-line extrapolation.',
    'Build Λ°m from ionic shares by Kohlrausch\u2019s law — directly (CaCl₂ 271.6, MgSO₄ 266.0) and indirectly (CH₃COOH 390.5 = 425.9 + 91.0 − 126.4) — and test independence with the 23.4 and 1.8 steps.',
    'Convert conductance into equilibrium: α = Λm/Λ°m and Ka = cΛm²/(Λ°m(Λ°m − Λm)), landing Example 2.9 on Ka = 1.78×10⁻⁵ and the methanoic register on 3.67×10⁻⁴.',
    'Run Faraday\u2019s charge ledger — Q = It, moles = Q/(nF) with F = 96487 C mol⁻¹ — from 900 C → 0.2938 g of copper through 6F = 578922 C for dichromate, and predict electrolysis products against overpotential.',
  ],
  prerequisites: ['pchem-nernst-applied', 'pchem-ostwald-dilution'],
  sources: ['ncert-class12-chem-electrochemistry', 'openstax-chemistry-2e'],
  blocks: [
    { kind: 'heading', text: 'Two Meters, One Chapter' },
    { kind: 'para', text: 'Every idea in this lesson rests on the humblest instrument in the laboratory: an ohmmeter. Clip its leads to two platinum plates dipped in a solution and it reports a resistance — just a number of ohms, the same kind of reading it would give across a length of wire. Yet that one number, walked through a short pipeline of conversions, tells you how many ions the solution holds, how much charge each ion carries, how completely a weak acid has dissociated, and even what the acid\u2019s equilibrium constant is. The pipeline has no new physics in it; it is bookkeeping from the first ohm to the last S cm² mol⁻¹, and the first half of this lesson is that bookkeeping, practised until it is automatic.' },
    { kind: 'para', text: 'The second half runs a different meter. Pass a known current through the solution for a known time and the same ions that carried current in the first experiment begin to be consumed and deposited at the electrodes: copper plates out, hydrogen bubbles up, chlorine fumes off. The amount of chemistry is again pure bookkeeping — coulombs in, moles out, at a fixed exchange rate that Michael Faraday pinned down in 1833, decades before anyone knew what an electron was. Conductance tells you what the ions are doing as they drift; electrolysis tells you what they do when they arrive. Between the two meters, this lesson prices the ionic world end to end.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-5-4-kohlrausch.webp', alt: 'Physical chemistry laboratory bench with a conductivity cell holding platinum electrodes in a clear solution, connected by leads to a resistance bridge whose digital display reads the cell resistance in ohms', caption: 'A conductivity bench: the platinum-electrode cell and the resistance read-out that feed the whole conductance pipeline of this lesson.' },
    { kind: 'para', text: 'The photograph above shows the physical truth behind every register that follows. The two platinum plates are the experiment: their spacing and their area fix a number called the cell constant, their immersion in the solution closes the circuit, and the meter across them reports the resistance the ions present to the drifting current. Nothing else in the frame matters — not the beaker\u2019s shape above the plates, not the wire length — because the geometry that counts is sealed between the two electrode faces. Hold that image through the whole lesson: every molar conductivity, every α, every Ka in these pages is the resistance between two fixed platinum faces, multiplied and divided by bookkeeping factors until it becomes chemistry.' },
    { kind: 'para', text: 'One habit from the prerequisite lessons carries over unchanged and worth naming now: every number gets a unit check before it gets believed. Conductivity and molar conductivity come in two parallel unit systems — the SI lane in S m⁻¹ and S m² mol⁻¹, and the laboratory lane in S cm⁻¹ and S cm² mol⁻¹ — and the two lanes are joined by exactly one conversion, the factor of 1000 in Λm = 1000κ/c. Nearly every wrong answer in this topic is a lane confusion, and the registers below run both lanes side by side precisely so the confusion can be caught on sight.' },
    { kind: 'callout', tone: 'insight', title: 'Resistance is a proxy, conductance is the message', text: 'The meter reads resistance, but resistance is the wrong-way quantity: more ions, less resistance. Invert once and the reading becomes conductance, which grows with the ion census — and every later step (κ, Λm, α, Ka) is a refinement of that one inversion, normalising first by the cell\u2019s geometry, then by the solution\u2019s concentration. The whole first half of the lesson is: undo the reciprocal, then divide out everything that is not the ions.' },
    { kind: 'heading', text: 'From Resistance to Molar Conductivity: the Pipeline' },
    { kind: 'para', text: 'The pipeline has four stages, and each stage divides out one thing that is not the ions. First the inversion: conductance $G = 1/R$, measured in siemens, turns the ohmmeter\u2019s backwards number into a forwards one — more dissolved ions, more conductance. Second the geometry: the same solution measured between plates twice as far apart shows half the conductance, so the meter\u2019s reading is scaled by the cell constant $G^* = l/A$, the plate spacing divided by the plate area, giving the conductivity $\\kappa = G \\times G^*$ — a property of the solution alone, independent of whatever cell held it. Third the concentration: a more concentrated solution carries more current simply because it holds more ions, so dividing $\\kappa$ by the molar concentration $c$ gives the molar conductivity $\\Lambda_m = \\kappa/c$, the current-carrying power per mole of electrolyte — the quantity in which the comparisons of this lesson are all made.' },
    { kind: 'figure', caption: 'the conductance pipeline: four stages from the raw ohmmeter reading to molar conductivity, with Example 2.4\u2019s numbers riding every arrow — 520 Ω in, 124 S cm² mol⁻¹ out.', svg: fphysY(700, 462, 'Four stage pipeline converting resistance to molar conductivity with the Example 2.4 numbers riding each arrow', [
      pyTxt(350, 26, 'the conductance pipeline: R → G → κ → Λm, Example 2.4 riding every arrow', 15, fpY.ink, 'middle', '700'),
      pyCircle(86, 95, 10.5, fpY.white, fpY.teal, 2.5),
      pyTxt(86, 99, '1', 12, fpY.teal, 'middle', '700'),
      pyBox(110, 60, 470, 70, fpY.white, fpY.teal),
      pyTxt(345, 88, 'stage 1 — the raw reading: resistance R', 13.5, fpY.ink, 'middle', '700'),
      pyTxt(345, 112, 'the ohmmeter reads R = 520 Ω on the 0.02 M KCl fill', 12.5, fpY.ink, 'middle'),
      pyArrow(345, 130, 345, 164, fpY.mid, 2),
      pyTxt(358, 151, 'invert: divide by 520 Ω', 12, fpY.tealInk, 'start'),
      pyCircle(86, 199, 10.5, fpY.white, fpY.mid, 2.5),
      pyTxt(86, 203, '2', 12, fpY.mid, 'middle', '700'),
      pyBox(110, 164, 470, 70, fpY.panel, fpY.mid),
      pyTxt(345, 192, 'stage 2 — conductance: G = 1/R', 13.5, fpY.ink, 'middle', '700'),
      pyTxt(345, 216, 'G = 1/520 = 1.923×10⁻³ S — siemens, the reciprocal ohm', 12.5, fpY.ink, 'middle'),
      pyArrow(345, 234, 345, 268, fpY.mid, 2),
      pyTxt(358, 255, 'scale by G* = 129 m⁻¹', 12, fpY.tealInk, 'start'),
      pyCircle(86, 303, 10.5, fpY.white, fpY.amber, 2.5),
      pyTxt(86, 307, '3', 12, fpY.amber, 'middle', '700'),
      pyBox(110, 268, 470, 70, fpY.panel2, fpY.amber),
      pyTxt(345, 296, 'stage 3 — conductivity: κ = G × G*', 13.5, fpY.ink, 'middle', '700'),
      pyTxt(345, 320, 'cell constant G* = l/A = 129 m⁻¹ → κ = 129/520 = 0.248 S m⁻¹', 12.5, fpY.ink, 'middle'),
      pyArrow(345, 338, 345, 372, fpY.mid, 2),
      pyTxt(358, 359, 'normalize by c = 20 mol m⁻³', 12, fpY.tealInk, 'start'),
      pyCircle(86, 407, 10.5, fpY.white, fpY.green, 2.5),
      pyTxt(86, 411, '4', 12, fpY.green, 'middle', '700'),
      pyBox(110, 372, 470, 70, fpY.white, fpY.green),
      pyTxt(345, 400, 'stage 4 — molar conductivity: Λm = κ/c', 13.5, fpY.ink, 'middle', '700'),
      pyTxt(345, 424, 'c = 0.02 M = 20 mol m⁻³ → Λm = 0.0124 S m² mol⁻¹ = 124 S cm² mol⁻¹', 12.5, fpY.ink, 'middle'),
      pyTxt(350, 456, 'the laboratory lane runs the same four moves with G* in cm⁻¹ and Λm = 1000κ/c — see Example 2.5 below', 12, fpY.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Read the figure as one continuous division problem. The ohmmeter\u2019s 520 Ω enters at the top; the reciprocal puts 1.923×10⁻³ S on the books; the cell constant 129 m⁻¹ scales it to κ = 129/520 = 0.248 S m⁻¹; and the concentration, rewritten in SI as 20 mol m⁻³, normalizes it to Λm = 0.0124 S m² mol⁻¹ — which is 124 S cm² mol⁻¹ the moment the units change lane. Notice where the cell constant comes from: not from the plates\u2019 nominal dimensions alone, but from certification — the cell is filled with a solution whose conductivity is already tabulated, the resistance is read, and $G^* = \\kappa \\times R = 0.248 \\times 520 = 129\\ \\mathrm{m^{-1}}$ is recorded for all future use. The cell constant is a property of the hardware, measured once and trusted after.' },
    { kind: 'para', text: 'The two unit lanes deserve a paragraph of their own, because this is where the topic\u2019s marks are lost. In the SI lane κ carries S m⁻¹ and c carries mol m⁻³, so Λm = κ/c lands directly in S m² mol⁻¹. In the laboratory lane κ carries S cm⁻¹ and c carries mol L⁻¹, and the litre-to-cubic-centimetre mismatch inserts exactly one factor of 1000: $\\Lambda_m = 1000\\kappa/c$ in S cm² mol⁻¹. Example 2.5 below runs the laboratory lane end to end — and it begins with honest geometry, because a column 1 cm across has area $A = \\pi \\times 0.5^2 = 0.785\\ \\mathrm{cm^2}$, not 1 cm², and every number downstream inherits that 0.785.' },
    { kind: 'example', title: 'Two cells through the pipeline: Examples 2.4 and 2.5', steps: [
      'Example 2.4, the SI lane: the cell\u2019s constant is certified as $G^* = 129\\ \\mathrm{m^{-1}}$ and the 0.02 M KCl it holds reads $R = 520\\ \\Omega$ on the meter.',
      'Invert and scale: $\\kappa = G^*/R = 129/520 = 0.248\\ \\mathrm{S\\ m^{-1}}$ — the geometry factor has divided the ohms out.',
      'Normalize: $c = 0.02$ mol L⁻¹ = 20 mol m⁻³, so $\\Lambda_m = \\kappa/c = 0.248/20 = 0.0124\\ \\mathrm{S\\ m^2\\ mol^{-1}}$, which is $124 \\times 10^{-4}\\ \\mathrm{S\\ m^2\\ mol^{-1}} = 124\\ \\mathrm{S\\ cm^2\\ mol^{-1}}$ after the lane change.',
      'Example 2.5, the laboratory lane: a 50 cm column of 0.05 M NaOH, 1 cm across, reads $R = 5.55 \\times 10^3\\ \\Omega$.',
      'Geometry first: $A = \\pi \\times 0.5^2 = 0.785\\ \\mathrm{cm^2}$, so the cell constant is $G^* = l/A = 50/0.785 = 63.66\\ \\mathrm{cm^{-1}}$.',
      'Conductivity next: $\\kappa = G^*/R = 63.66/5550 = 0.01147\\ \\mathrm{S\\ cm^{-1}}$.',
      'Molar conductivity: $\\Lambda_m = 1000\\kappa/c = 1000 \\times 0.01147/0.05 = 229.4\\ \\mathrm{S\\ cm^2\\ mol^{-1}}$ — the factor of 1000 is the whole lane-change from mol L⁻¹ to mol cm⁻³, and nothing else corrects for it.',
    ] },
    { kind: 'para', text: 'The two results are worth comparing because the solutions are so different in character. The KCl register lands at Λm = 124 S cm² mol⁻¹ for a strong, fully dissociated salt; the NaOH register lands at Λm = 229.4 S cm² mol⁻¹ for a strong base — and the difference is not an accident of concentration but a sum of ionic personalities, because the hydroxide ion is a far better current-carrier than the chloride it replaces. What each ion contributes, and how those contributions can be separated and added, is exactly the business of Kohlrausch\u2019s law — the middle third of this lesson. Before the law, though, the Λm–√c plot earns its keep: it is the graph that decides, on sight, whether the electrolyte in the cell is strong or weak.' },
    { kind: 'heading', text: 'The Shape of Dilution: Strong and Weak on One Plot' },
    { kind: 'para', text: 'Measure Λm not once but at several dilutions, and plot it against the square root of the concentration — and the electrolyte announces its character by the shape it draws. A strong electrolyte, already fully dissociated at every concentration, loses molar conductivity only slowly as it is concentrated: the ions crowd nearer, their electric atmospheres drag on one another a little harder, and Λm slips down a gentle, almost straight line. Friedrich Kohlrausch measured this fall across hundreds of salts in the 1870s and 1880s and found it so regular that it could be written as an equation: $\\Lambda_m = \\Lambda_m^\\circ - A\\sqrt{c}$, a line whose slope $A$ is nearly the same for all strong electrolytes of a given charge type and whose intercept — read at $\\sqrt{c} = 0$, the zero-concentration end of the plot — is the limiting molar conductivity $\\Lambda_m^\\circ$.' },
    { kind: 'figure', caption: 'Λm against √c for a strong and a weak electrolyte: the KCl line extrapolates honestly to Λ°m = 150.0, while the acetic acid curve climbs too steeply for any straight line to find its 390.5 seat.', svg: fphysY(660, 430, 'Plot of molar conductivity against square root of concentration showing the KCl strong line extrapolating to 150.0 and the acetic acid weak curve rising steeply', [
      pyTxt(330, 26, 'two shapes of dilution: Λm against √c', 15, fpY.ink, 'middle', '700'),
      pyAxis(90, 345, 610, 60, '√c', 'Λm (S cm² mol⁻¹)'),
      pyTxt(180, 363, '0.1', 12, fpY.ink, 'middle'), pyTxt(270, 363, '0.2', 12, fpY.ink, 'middle'), pyTxt(360, 363, '0.3', 12, fpY.ink, 'middle'), pyTxt(450, 363, '0.4', 12, fpY.ink, 'middle'), pyTxt(540, 363, '0.5', 12, fpY.ink, 'middle'),
      pyTxt(84, 280, '100', 12, fpY.ink, 'end'), pyTxt(84, 211, '200', 12, fpY.ink, 'end'), pyTxt(84, 143, '300', 12, fpY.ink, 'end'), pyTxt(84, 74, '400', 12, fpY.ink, 'end'),
      pyPoly('540,340.9 405,338.8 291.6,336.8 180,327.8 135,322.4 118.9,313.9 108,288.3 100.8,250.8 97.2,228 94.5,193.8 92.7,152.5 91.6,125', fpY.orange, 2.4),
      pyLine(91.6, 125, 90.6, 100, fpY.orange, 2.2, '4 4'),
      pyDot(118.9, 313.9, fpY.orange),
      pyTxt(140, 310, '48.15 at c = 0.001028 M (Example 2.9)', 12, fpY.orange, 'start'),
      pyLine(90, 76.6, 610, 76.6, fpY.orange, 1.6, '5 5'),
      pyTxt(350, 94, 'Λ°m(CH₃COOH) = 390.5 — the seat dilution approaches but never reaches', 12.5, fpY.orange, 'middle'),
      pyPoly('198,249.2 270,253.9 360,259.9 450,265.9 540,271.9', fpY.teal, 2.4),
      pyLine(198, 249.2, 90, 241.9, fpY.teal, 1.8, '5 5'),
      pyDot(90, 241.9, fpY.teal),
      pyTxt(98, 232, 'Λ°m(KCl) = 150.0', 12.5, fpY.tealInk, 'start'),
      pyTxt(400, 224, 'KCl — strong: gentle fall, slope A = 87.46', 12.5, fpY.teal, 'middle'),
      pyTxt(400, 246, 'Λm = 150.0 − 87.46√c', 12.5, fpY.tealInk, 'middle'),
      pyChip(135, 120, fpY.red),
      pyTxt(155, 124, 'a straight line cannot reach 390.5 — the rise is too steep', 12, fpY.red, 'start'),
      pyTxt(330, 396, 'the strong line barely falls; the weak curve climbs by orders of magnitude as √c → 0', 12.5, fpY.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The intercept is the whole point of the plot. As $c \\rightarrow 0$ the ions drift infinitely far apart, the interionic drag vanishes, and each electrolyte settles at its limiting molar conductivity $\\Lambda_m^\\circ$ — the current-carrying power of one mole of electrolyte under ideal, drag-free conditions. For KCl the pinned line is $\\Lambda_m = 150.0 - 87.46\\sqrt{c}$ (S cm² mol⁻¹, $c$ in mol L⁻¹), so KCl\u2019s line extrapolates honestly to Λ°m = 150.0 S cm² mol⁻¹: extend the straight run leftward, land on the axis, done. That intercept is a real, usable constant — it feeds the Kohlrausch constructions and the α readings of the coming sections.' },
    { kind: 'para', text: 'Acetic acid draws the other shape, and the difference is dramatic. At moderate concentrations its Λm is tiny — 48.15 S cm² mol⁻¹ at 0.001028 M, far below the KCl line at the same abscissa — because the acid is mostly undissociated and only the dissociated sliver carries current. Dilute it and the dissociation advances (the Ostwald dilution law from the prerequisites), the ion census grows faster than the solution shrinks, and Λm swings upward steeply — not along a line at all, but along a curve that bends ever upward toward the Λ°m(CH₃COOH) = 390.5 S cm² mol⁻¹ it would show if every molecule let go of its protons. The dashed seat at 390.5 in the figure is real; the straight path to it is not. No amount of honest extrapolation of the weak curve reaches the intercept, because near $c = 0$ the curve\u2019s climb accelerates without limit.' },
    { kind: 'callout', tone: 'exam', title: 'The extrapolation trap, named and closed', text: 'The classic examination demand is Λ°m of a weak electrolyte, and the classic wrong answer is a straight-line extrapolation of its Λm–√c plot — which silently imports the strong-electrolyte equation into a solution that does not obey it. The rule to carry: extrapolation finds Λ°m only for strong electrolytes, whose Onsager lines run straight to the axis. For weak electrolytes the intercept must be reached indirectly, by Kohlrausch\u2019s law of independent migration — which is precisely the route Example 2.8 takes, building 390.5 out of 425.9, 91.0 and 126.4.' },
    { kind: 'heading', text: 'Kohlrausch\u2019s Law of Independent Migration' },
    { kind: 'para', text: 'Here is the law that turns the Λ°m intercept into a set of ionic building blocks. At infinite dilution, Kohlrausch argued, the ions are so far apart that they cannot influence one another at all: each ion drifts at its own characteristic speed under the field, dragging no counter-ion atmosphere, hindered by nothing but water. The limiting molar conductivity of an electrolyte must therefore be a simple sum — each ion contributes its own limiting ionic conductivity λ°, multiplied by the number of that ion the formula unit releases: $\\Lambda_m^\\circ = \\nu_+\\,\\lambda^\\circ_+ + \\nu_-\\,\\lambda^\\circ_-$. The law of independent migration says, in effect, that an ion does not know which electrolyte it came from: λ°(Cl⁻) is the same ionic share whether the partner was Na⁺, K⁺, Ca²⁺ or H⁺. That claim sounds audacious — and it is testable, because it predicts that certain differences must come out the same across unrelated salts, a test the table below passes.' },
    { kind: 'table', caption: 'The limiting ionic conductivity census (λ° in S cm² mol⁻¹ at 298 K): ten pinned shares from which every Λ°m in this lesson is built', head: ['Ion', 'λ° (S cm² mol⁻¹)', 'Ionic personality'], rows: [['H⁺', '349.6', 'the great outlier — a proton hops along the water wire'], ['OH⁻', '199.1', 'second outlier — the same hopping, run by hydroxide'], ['Ca²⁺', '119.0', 'doubly charged, a hefty cationic share'], ['Mg²⁺', '106.0', 'doubly charged, a shade below calcium'], ['K⁺', '73.5', 'the steady large cation'], ['Na⁺', '50.1', 'smaller than K⁺ by exactly 23.4'], ['Br⁻', '78.1', 'a hair above chloride'], ['Cl⁻', '76.3', 'the reference anion of the census'], ['CH₃COO⁻', '40.9', 'the acetate share — the smallest in the table'], ['SO₄²⁻', '160.0', 'doubly charged, the largest anionic share']] },
    { kind: 'para', text: 'Read the census for its two stories. First story: the outliers. Hydrogen at 349.6 and hydroxide at 199.1 stand absurdly far above every other ion — a bare Na⁺ carries barely a seventh of what H⁺ carries — because protons and hydroxides do not migrate by bodily drift at all. They relay charge along chains of hydrogen-bonded water, each hop passing the baton to the next molecule, so the charge moves while the mass barely does. Every other ion in the table trundles through the water hauling its hydration shell; H⁺ and OH⁻ pass the current along like a bucket line. Second story: the regularities. Subtract Na⁺ from K⁺ and the answer is 23.4 — and the beauty is that the same 23.4 step shows up whichever anion stands opposite: the difference between the potassium and sodium salts of chloride, of bromide, of acetate all reproduce it, because by the law of independence the anion\u2019s share cancels in the subtraction. The mirror test works on the anion side too: λ°(Br⁻) − λ°(Cl⁻) = 78.1 − 76.3 = 1.8, the same hair-thin step for a sodium partner or a potassium one. Differences that survive changes of partner are the law made visible.' },
    { kind: 'figure', caption: 'the additivity anatomy: direct ionic-chip constructions for CaCl₂ (271.6) and MgSO₄ (266.0), the indirect cancellation ledger that reaches Λ°m(CH₃COOH) = 390.5, and the two difference-witnesses 23.4 and 1.8 that keep the law honest.', svg: fphysY(680, 480, 'Anatomy of Kohlrausch additivity with direct ion chip constructions for calcium chloride at 271.6 and magnesium sulphate at 266.0, the indirect acetic acid ledger to 390.5, and the 23.4 and 1.8 witnesses', [
      pyTxt(340, 26, 'Kohlrausch\u2019s ledger: build Λ°m from independent ionic shares', 15, fpY.ink, 'middle', '700'),
      pyTxt(175, 56, 'direct sums — count the ions first', 13, fpY.ink, 'middle', '700'),
      pyBox(24, 76, 84, 38, fpY.panel, fpY.teal, 6), pyTxt(66, 94, 'Ca²⁺', 12.5, fpY.ink, 'middle', '700'), pyTxt(66, 110, '119.0', 12, fpY.ink, 'middle'),
      pyTxt(116, 99, '+', 13, fpY.ink, 'middle', '700'),
      pyBox(124, 76, 84, 38, fpY.white, fpY.teal, 6), pyTxt(166, 94, 'Cl⁻', 12.5, fpY.ink, 'middle', '700'), pyTxt(166, 110, '76.3', 12, fpY.ink, 'middle'),
      pyTxt(216, 99, '+', 13, fpY.ink, 'middle', '700'),
      pyBox(224, 76, 84, 38, fpY.white, fpY.teal, 6), pyTxt(266, 94, 'Cl⁻', 12.5, fpY.ink, 'middle', '700'), pyTxt(266, 110, '76.3', 12, fpY.ink, 'middle'),
      pyTxt(175, 138, 'CaCl₂: 119.0 + 2×76.3 = 271.6 S cm² mol⁻¹', 12.5, fpY.ink, 'middle', '700'),
      pyBox(24, 166, 84, 38, fpY.panel, fpY.mid, 6), pyTxt(66, 184, 'Mg²⁺', 12.5, fpY.ink, 'middle', '700'), pyTxt(66, 200, '106.0', 12, fpY.ink, 'middle'),
      pyTxt(116, 189, '+', 13, fpY.ink, 'middle', '700'),
      pyBox(124, 166, 84, 38, fpY.white, fpY.mid, 6), pyTxt(166, 184, 'SO₄²⁻', 12.5, fpY.ink, 'middle', '700'), pyTxt(166, 200, '160.0', 12, fpY.ink, 'middle'),
      pyTxt(175, 228, 'MgSO₄: 106.0 + 160.0 = 266.0 S cm² mol⁻¹', 12.5, fpY.ink, 'middle', '700'),
      pyTxt(175, 262, 'the coefficients ν₊, ν₋ come from the formula', 12, fpY.tealInk, 'middle'),
      pyLine(340, 48, 340, 286, fpY.sep, 1.6, '4 4'),
      pyTxt(505, 56, 'the indirect route to a weak acid', 13, fpY.ink, 'middle', '700'),
      pyBox(352, 78, 24, 24, fpY.panel, fpY.mid, 6), pyTxt(364, 95, '+', 13, fpY.mid, 'middle', '700'),
      pyBox(382, 72, 260, 36, fpY.white, fpY.mid, 6), pyTxt(512, 95, 'Λ°m(HCl) = 425.9', 12.5, fpY.ink, 'middle', '700'),
      pyBox(352, 122, 24, 24, fpY.panel, fpY.mid, 6), pyTxt(364, 139, '+', 13, fpY.mid, 'middle', '700'),
      pyBox(382, 116, 260, 36, fpY.white, fpY.mid, 6), pyTxt(512, 139, 'Λ°m(CH₃COONa) = 91.0', 12.5, fpY.ink, 'middle', '700'),
      pyBox(352, 166, 24, 24, fpY.panel2, fpY.red, 6), pyTxt(364, 183, '−', 13, fpY.red, 'middle', '700'),
      pyBox(382, 160, 260, 36, fpY.white, fpY.red, 6), pyTxt(512, 183, 'Λ°m(NaCl) = 126.4', 12.5, fpY.ink, 'middle', '700'),
      pyArrow(512, 196, 512, 216, fpY.green, 2),
      pyBox(382, 216, 260, 40, fpY.panel, fpY.green, 8), pyTxt(512, 240, 'Λ°m(CH₃COOH) = 390.5 S cm² mol⁻¹', 13, fpY.ink, 'middle', '700'),
      pyTxt(512, 276, 'the shared Na⁺ cancels between rows 2 and 3,', 12, fpY.tealInk, 'middle'),
      pyTxt(512, 292, 'the shared Cl⁻ cancels between rows 1 and 3 —', 12, fpY.tealInk, 'middle'),
      pyTxt(512, 308, 'what survives is the acid\u2019s own H⁺ + CH₃COO⁻', 12, fpY.tealInk, 'middle'),
      pyBox(20, 316, 310, 140, fpY.white, fpY.teal),
      pyTxt(175, 342, 'witness 1 — the 23.4 step', 13, fpY.tealInk, 'middle', '700'),
      pyTxt(175, 368, 'λ°(K⁺) − λ°(Na⁺) = 73.5 − 50.1', 12.5, fpY.ink, 'middle'),
      pyTxt(175, 388, '= 23.4 — and the step repeats', 12.5, fpY.ink, 'middle'),
      pyTxt(175, 408, 'whatever the partner anion:', 12.5, fpY.ink, 'middle'),
      pyTxt(175, 426, 'Cl⁻, Br⁻, CH₃COO⁻ all agree', 12.5, fpY.ink, 'middle'),
      pyBox(350, 316, 310, 140, fpY.white, fpY.amber),
      pyTxt(505, 342, 'witness 2 — the 1.8 step', 13, fpY.amber, 'middle', '700'),
      pyTxt(505, 368, 'λ°(Br⁻) − λ°(Cl⁻) = 78.1 − 76.3', 12.5, fpY.ink, 'middle'),
      pyTxt(505, 388, '= 1.8 — the same small step', 12.5, fpY.ink, 'middle'),
      pyTxt(505, 408, 'whether the partner is', 12.5, fpY.ink, 'middle'),
      pyTxt(505, 426, 'Na⁺ or K⁺', 12.5, fpY.ink, 'middle'),
    ]) },
    { kind: 'para', text: 'The direct constructions in the figure\u2019s left panel are one-line applications of the sum. Calcium chloride releases one Ca²⁺ and two Cl⁻ per formula unit, so Λ°m(CaCl₂) = 119.0 + 2×76.3 = 271.6 S cm² mol⁻¹ — the coefficient ν₋ = 2 entering as a multiplier, not an exponent, because two independent chlorides carry current in parallel, not in sequence. Magnesium sulphate releases one of each, so Λ°m(MgSO₄) = 106.0 + 160.0 = 266.0 S cm² mol⁻¹. The census habit from the solubility registers returns here unchanged: read the formula unit, count the ions it releases, weight each share, add. The only difference is that nothing is squared — ionic shares are linear contributions, which is what makes them additive in the first place.' },
    { kind: 'para', text: 'The right panel is where the law earns its keep. A weak acid\u2019s Λ°m cannot be extrapolated from its own plot — the last section closed that door — but it can be built from strong electrolytes whose intercepts are honest. The recipe: write the weak acid\u2019s ions as the sum of two strong electrolytes minus a third that cancels the common pair. Λ°m(CH₃COOH) = Λ°m(HCl) + Λ°m(CH₃COONa) − Λ°m(NaCl) = 425.9 + 91.0 − 126.4 = 390.5 S cm² mol⁻¹. Watch the cancellation in ionic language: HCl contributes H⁺ + Cl⁻, sodium acetate contributes Na⁺ + CH₃COO⁻, and subtracting NaCl removes Na⁺ + Cl⁻ — leaving exactly H⁺ + CH₃COO⁻, the dissociation products of acetic acid, assembled without ever measuring acetic acid directly. The subtraction is legal precisely because the shares are independent: the same λ° appears in every electrolyte, so like terms cancel like numbers.' },
    { kind: 'callout', tone: 'historical', title: 'Forty years of voltmeters before the electron', text: 'Friedrich Kohlrausch spent the 1870s to the 1900s measuring conductances of hundreds of solutions with cells of certified constants, and the law of independent migration was his synthesis — proposed before the electron itself was discovered, when nobody could say what the charge carriers were. The table\u2019s regularities were his evidence: differences that stayed constant when the partner ion changed could only mean each ion carried a private, portable share. The Grotthuss hopping that explains the H⁺ outlier came later still; the arithmetic saw the anomaly long before the mechanism could name it.' },
    { kind: 'heading', text: 'Conductance Meets Equilibrium: Reading α and Ka' },
    { kind: 'para', text: 'Now the two halves of the chapter shake hands. For a strong electrolyte, Λm is essentially the full ion census carrying current, minus a little interionic drag. For a weak electrolyte, Λm is smaller for a deeper reason: most of the electrolyte is not dissociated at all, and undissociated molecules carry no current through the cell. The measured Λm therefore counts only the dissociated fraction — and if each dissociated ion pair contributes its full independent share (a good approximation at the dilutions used, and the working assumption the textbooks make explicit), then the ratio of the measured value to the fully-dissociated ceiling is exactly the degree of dissociation: $\\alpha = \\Lambda_m/\\Lambda_m^\\circ$. This is the mirror of the dilution law\u2019s α, read not from a pH meter or a titration but from an ohmmeter. Feed that mirror into the Ostwald dilution law and the equilibrium constant falls out — and the derivation is four short lines.' },
    { kind: 'derivation', title: 'From resistance to equilibrium: the compressed Ka formula', statement: 'The conductance mirror α = Λm/Λ°m and the Ostwald dilution law combine into one working formula — Ka = cΛm²/(Λ°m(Λ°m − Λm)) — that lands a resistance reading directly on the acid\u2019s equilibrium constant.', steps: [
      { label: 'Start at the conductance mirror', formula: '\\alpha = \\frac{\\Lambda_m}{\\Lambda_m^\\circ}', explanation: 'A weak electrolyte\u2019s molar conductivity counts only its dissociated fraction, because each dissociated ion pair contributes its independent share while the undissociated remainder carries nothing. Dividing the measured Λm by the fully-dissociated ceiling Λ°m therefore reads the degree of dissociation straight off the meter.' },
      { label: 'Feed the dilution law', formula: 'K_a = \\frac{c\\,\\alpha^2}{1-\\alpha}', explanation: 'The Ostwald dilution law prices the constant for HA ⇌ H⁺ + A⁻, where dissociation at degree α gives [H⁺] = [A⁻] = cα and the surviving [HA] = c(1 − α). The (1 − α) in the denominator is the honest bookkeeping for the molecules that did not let go.' },
      { label: 'Substitute the mirror into the law', formula: 'K_a = \\frac{c\\left(\\Lambda_m/\\Lambda_m^\\circ\\right)^2}{1 - \\Lambda_m/\\Lambda_m^\\circ}', explanation: 'Every α becomes its conductance reading; the concentration c stays outside as the experimenter\u2019s own number, set by the flask, not by the meter.' },
      { label: 'Clear the compound fraction', formula: 'K_a = \\frac{c\\,\\Lambda_m^2}{\\Lambda_m^\\circ\\left(\\Lambda_m^\\circ - \\Lambda_m\\right)}', explanation: 'Multiply numerator and denominator by Λ°m²: the numerator collects Λm², the denominator\u2019s 1 − Λm/Λ°m becomes (Λ°m − Λm)/Λ°m, and one power of Λ°m cancels. What survives is the compressed form — no α visible anywhere, just the two conductivities and the concentration.' },
    ], result: 'Ka = cΛm² ÷ (Λ°m(Λ°m − Λm)) — one formula from an ohmmeter reading to an equilibrium constant' },
    { kind: 'para', text: 'Run the compressed formula on the acetic register of Example 2.9. A 0.001028 M solution shows κ = 4.95×10⁻⁵ S cm⁻¹, so $\\Lambda_m = 1000\\kappa/c = 1000 \\times 4.95 \\times 10^{-5}/0.001028 = 48.15\\ \\mathrm{S\\ cm^2\\ mol^{-1}}$ — the small number that seated the weak curve on the Λm–√c plot. Against Λ°m = 390.5 (built in Example 2.8 by the cancellation ledger), the mirror gives α = 48.15/390.5 = 0.1233: about twelve molecules in a hundred have let go of a proton. The Ostwald route then prices the constant: Ka = cα²/(1 − α) = 0.001028 × 0.1233²/0.8767 = 1.78×10⁻⁵. The compressed route lands on the same number — cΛm²/(Λ°m(Λ°m − Λm)) = 0.001028 × 48.15²/(390.5 × 342.35) = 1.78×10⁻⁵ — and the agreement between the two roads is the audit that both are honest.' },
    { kind: 'para', text: 'The methanoic register (Intext 2.9) repeats the walk with a different acid and shows the census doing its work. A 0.025 M solution of methanoic acid shows Λm = 46.1 S cm² mol⁻¹. Its ceiling cannot be extrapolated, so Kohlrausch builds it: Λ°m = λ°(H⁺) + λ°(HCOO⁻) = 349.6 + 54.6 = 404.2 S cm² mol⁻¹. The mirror reads α = 46.1/404.2 = 0.114, and the Ostwald route prices Ka = cα²/(1 − α) = 0.025 × 0.114²/0.886 = 3.67×10⁻⁴. Notice what the comparison with acetic acid teaches: methanoic shows a smaller α (0.114 against 0.1233) yet is the stronger acid — its Ka is twenty times larger — because its α was measured at twenty-five times the concentration. Degrees of dissociation compare only within one register, at one concentration; constants compare across all of them. That is exactly the discipline the dilution-law lesson drilled, now fed by conductance numbers.' },
    { kind: 'para', text: 'Stand back and admire what the bridge has bought. One resistance reading — no titration, no pH meter, no indicator — plus the λ° table, and an entire equilibrium constant is priced. Everything the earlier acid-base machinery can do with Ka becomes available from conductance: pH estimates, buffer ratios, the dilution law itself. The traffic runs the other way too, because a known Ka predicts what the ohmmeter will read at any concentration, which is how conductivity cells are used as dissociation monitors for reactions too fast or too fragile to titrate. The ohmmeter, it turns out, was an equilibrium meter all along; the pipeline was just the road there.' },
    { kind: 'callout', tone: 'warn', title: 'Three traps in the equilibrium bridge', text: 'First trap: dropping the (1 − α). At α = 0.114 the shortcut Ka ≈ cα² gives 3.25×10⁻⁴ against the honest 3.67×10⁻⁴ — eleven percent lost by pretending the denominator is 1. Second trap: lane confusion — κ in S cm⁻¹ with c in mol L⁻¹ needs the 1000 in Λm = 1000κ/c; forgetting it shifts every α by three decades. Third trap: extrapolating Λ°m of the weak acid itself — the ceiling must come from Kohlrausch\u2019s cancellation ledger, or every α computed against it inherits the error.' },
    { kind: 'heading', text: 'Faraday\u2019s Laws: The Charge Ledger' },
    { kind: 'para', text: 'Turn the meter from voltmeter to ammeter and the same ions that drifted through the conductance measurements now arrive somewhere: copper plates onto the cathode, gas bubbles off the anode, metal dissolves into the bath. Faraday\u2019s first law prices the arrival: the mass of a substance deposited or liberated at an electrode is proportional to the charge that has passed, $Q = I \\times t$. His second law adds the bookkeeping between substances: the same charge passed through different electrolytes liberates masses proportional to their equivalent weights — molar mass divided by the number of electrons the half-reaction demands. Both laws are two faces of one counting rule: moles of substance = Q/(nF), where n is the electron count of the half-reaction and F is the exchange rate between coulombs and moles of electrons.' },
    { kind: 'para', text: 'That exchange rate is the faraday. One mole of electrons carries $F = N_A \\times e = 6.02 \\times 10^{23} \\times 1.6021 \\times 10^{-19}\\ \\mathrm{C} = 96487\\ \\mathrm{C\\ mol^{-1}}$ — the product of Avogadro\u2019s census and the electron\u2019s own charge, which is why the number carries both of them inside it. For estimates the books round it to 96500 C; for ledger work the full 96487 stands. The faraday is where the microscopic and macroscopic worlds quote a fixed rate to each other: every 96487 coulombs that pass through any cell anywhere move exactly one mole of electrons across the electrode surface, whatever the electrolyte, whatever the electrode, whatever the century.' },
    { kind: 'figure', caption: 'the Faraday ledger walked for Example 2.10: 1.5 A for 600 s makes 900 C, the half-reaction\u2019s two-electron gate halves the mole count, and 0.2938 g of copper leaves the solution — with the faraday\u2019s own composition riding underneath.', svg: fphysY(700, 470, 'Faraday ledger walk from 900 coulombs to 0.2938 grams of copper through the two electron gate with the faraday constant breakdown', [
      pyTxt(350, 26, 'the Faraday ledger: 900 C of charge weighed out as copper (Example 2.10)', 15, fpY.ink, 'middle', '700'),
      pyCircle(86, 90, 10.5, fpY.white, fpY.teal, 2.5),
      pyTxt(86, 94, '1', 12, fpY.teal, 'middle', '700'),
      pyBox(110, 58, 470, 64, fpY.white, fpY.teal),
      pyTxt(345, 83, 'stage 1 — charge from the meter: Q = I × t', 13.5, fpY.ink, 'middle', '700'),
      pyTxt(345, 106, '1.5 A × 600 s = 900 C — coulombs are ampere-seconds', 12.5, fpY.ink, 'middle'),
      pyArrow(345, 122, 345, 152, fpY.mid, 2),
      pyTxt(358, 141, 'F = 96487 C mol⁻¹', 12, fpY.tealInk, 'start'),
      pyCircle(86, 184, 10.5, fpY.white, fpY.mid, 2.5),
      pyTxt(86, 188, '2', 12, fpY.mid, 'middle', '700'),
      pyBox(110, 152, 470, 64, fpY.panel, fpY.mid),
      pyTxt(345, 177, 'stage 2 — charge to moles of electrons: n = Q ÷ F', 13.5, fpY.ink, 'middle', '700'),
      pyTxt(345, 200, '900 ÷ 96487 = 9.328×10⁻³ mol of electrons', 12.5, fpY.ink, 'middle'),
      pyArrow(345, 216, 345, 246, fpY.mid, 2),
      pyTxt(358, 235, 'n = 2 from the half-reaction', 12, fpY.tealInk, 'start'),
      pyCircle(86, 278, 10.5, fpY.white, fpY.amber, 2.5),
      pyTxt(86, 282, '3', 12, fpY.amber, 'middle', '700'),
      pyBox(110, 246, 470, 64, fpY.panel2, fpY.amber),
      pyTxt(345, 271, 'stage 3 — the half-reaction gates the count: Cu²⁺ + 2e⁻ → Cu', 13.5, fpY.ink, 'middle', '700'),
      pyTxt(345, 294, 'two electrons per copper ion: n(Cu) = 4.664×10⁻³ mol', 12.5, fpY.ink, 'middle'),
      pyArrow(345, 310, 345, 340, fpY.mid, 2),
      pyTxt(358, 329, 'M(Cu) = 63 g mol⁻¹', 12, fpY.tealInk, 'start'),
      pyCircle(86, 372, 10.5, fpY.white, fpY.green, 2.5),
      pyTxt(86, 376, '4', 12, fpY.green, 'middle', '700'),
      pyBox(110, 340, 470, 64, fpY.white, fpY.green),
      pyTxt(345, 365, 'stage 4 — moles to grams: m = n × M', 13.5, fpY.ink, 'middle', '700'),
      pyTxt(345, 388, '4.664×10⁻³ × 63 = 0.2938 g of copper plated out', 12.5, fpY.ink, 'middle'),
      pyTxt(350, 424, 'one faraday: F = 96487 C mol⁻¹ = 6.02×10²³ electrons × 1.6021×10⁻¹⁹ C — call it 96500 C for estimates', 12, fpY.tealInk, 'middle'),
      pyTxt(350, 444, 'the Z form: m = ZQ, Z = 63/(2×96487) = 3.265×10⁻⁴ g per coulomb — same ledger, priced per coulomb', 12, fpY.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Walk the ledger for Example 2.10. A current of 1.5 A runs for 600 s, so Q = 900 C. The charge converts to electrons at the fixed rate: 900/96487 = 9.328×10⁻³ mol of electrons. Then the half-reaction — Cu²⁺ + 2e⁻ → Cu — applies its gate: each copper ion demands two electrons, so the copper haul is half the electron count, 4.664×10⁻³ mol. Weighing closes the books: 4.664×10⁻³ × 63 = 0.2938 g of copper. The NCERT form m = ZQ with Z = M/(nF) = 63/(2 × 96487) = 3.265×10⁻⁴ g per coulomb is the same ledger with the rate pre-multiplied — one faraday-equivalent per gram, so every coulomb knows in advance what it deposits. The gate, n = 2, is the only place chemistry enters the arithmetic; everything else is fixed rates.' },
    { kind: 'para', text: 'The same ledger counts electrons directly, and the exercise register does exactly that. Pass 0.5 A for 7200 s: Q = 3600 C. In moles, 3600/96487 = 0.0373 mol of electrons; in individuals, 0.0373 × 6.02×10²³ = 2.246×10²² electrons — a countable number of discrete charges, even if no one would stand at the electrode tallying them. The two outputs of one measurement — a mole figure and an individual figure — are worth keeping side by side, because chemistry consumes moles and physics counts individuals, and the faraday is the fixed exchange desk between the two currencies. Note also how small the currents of ordinary laboratory work are against the faraday: 3600 C is less than four hundredths of one mole of electrons.' },
    { kind: 'para', text: 'Scale the gate up and the ledger prices industrial chemistry. Reduce one mole of dichromate — Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O, chromium falling from +6 to +3 — and six electrons are consumed per formula unit: the cell must deliver 6F = 578922 C before that single mole has finished its reduction. An industrial cell pushing 50,000 A is delivering 50000/96487 = 0.518 faradays every second — half a mole of electrons per second, every second, all shift long; what that buys in kilograms depends only on the half-reactions\u2019 gates. This is why electrochemical industries live next to power stations: the ledger\u2019s exchange rate is fixed by nature, so the only variable left to negotiate is how many coulombs per second the plant can afford to push.' },
    { kind: 'heading', text: 'What Collects at the Electrodes: Products and Their Politics' },
    { kind: 'para', text: 'Faraday\u2019s ledger says how much collects; it does not say what. The what comes from a competition census: at every electrode the electrolyte offers several reducible or oxidizable species, each with its potential from the standard table, and the winners are the ones that satisfy the driving voltage most easily. At the cathode the species with the higher reduction potential wins — it is reduced first. At the anode the species that oxidizes most easily wins. In a molten salt the census is short: molten NaCl offers only Na⁺ and Cl⁻, so the cathode deposits sodium metal and the anode bubbles chlorine — the Downs cell\u2019s whole design is keeping the census short by keeping water out.' },
    { kind: 'para', text: 'Melt into an aqueous solution and the census grows, because water itself is a candidate at both electrodes. Electrolyse aqueous NaCl and the cathode must choose between Na⁺ + e⁻ → Na (E° = −2.71 V) and water\u2019s own reduction to hydrogen (E° = −0.83 V): hydrogen wins by more than a volt, so the gas at the cathode is H₂ and the sodium never appears. The anode\u2019s choice is subtler: chlorine evolves at E° = 1.36 V, oxygen\u2019s water couple sits at 1.23 V — on paper oxygen should win — yet chlorine is what collects in the brine cell. The leftover ions, Na⁺ and OH⁻, stay dissolved as NaOH: the chlor-alkali process, delivering caustic soda, hydrogen and chlorine from salt and water, is this census running in a factory.' },
    { kind: 'para', text: 'The anode\u2019s upset has a name: overpotential. A gas-forming half-reaction must nucleate bubbles on a real electrode surface, and that kinetics taxes the thermodynamic voltage — the oxygen couple\u2019s 1.23 V is the paper price, but at many anode surfaces the effective demand runs appreciably higher, high enough that Cl⁻ at 1.36 V becomes the easier oxidation in brine. Overpotential is honest kinetics, not broken thermodynamics; it depends on the electrode material and surface state, which is why the same solution can give different products on different electrodes. The same tax explains the sulphuric acid register: in dilute H₂SO₄, water oxidises to O₂ at its preferred 1.23 V; in concentrated H₂SO₄ the oxygen overpotential grows so punishing that the persulphate route — S₂O₈²⁻ at 1.96 V, two sulphates joined by a peroxide bond — becomes the anode\u2019s product instead. The product line of an electrolytic plant is set by thermodynamics, kinetics and concentration voting together.' },
    { kind: 'callout', tone: 'insight', title: 'Products are a census verdict, not a property', text: 'Students meet electrolysis products as facts to memorize — brine gives hydrogen, chlorine and caustic soda — but every such fact is a census verdict with three voters: the standard potentials of every candidate couple, their concentrations, and the overpotential taxes of the electrode surface. Change any voter and the verdict can flip, which is why the same salt can plate metal in one cell and make gas in another. The half-reaction equations are the minutes of that meeting, not the meeting itself.' },
    { kind: 'heading', text: 'The Ledger, Read Back' },
    { kind: 'para', text: 'Read the lesson back and it compresses into five moves, each with its pinned register. The pipeline: R → G → κ → Λm, from 520 Ω to κ = 0.248 S m⁻¹ to Λm = 124 S cm² mol⁻¹, with the laboratory lane adding the 1000 factor and honest geometry (0.785 cm², 63.66 cm⁻¹, κ 0.01147, Λm 229.4). The shape: strong electrolytes draw the straight line Λm = 150.0 − 87.46√c that extrapolates to its intercept; weak electrolytes draw the steep curve that does not. The law: independent migration builds Λ°m from λ° shares — 271.6 for CaCl₂ and 266.0 for MgSO₄ directly, 390.5 for acetic acid by the cancellation ledger, audited by the 23.4 and 1.8 steps. The bridge: α = Λm/Λ°m feeds the Ostwald law — 48.15, 0.1233 and 1.78×10⁻⁵ for acetic; 404.2, 0.114 and 3.67×10⁻⁴ for methanoic. The charge ledger: Q = It and moles = Q/(nF) with F = 96487 C mol⁻¹ — 900 C weighs out 0.2938 g of copper, 3600 C counts 2.246×10²² electrons, dichromate demands 578922 C per mole, and a 50,000 A plant moves 0.518 F per second.' },
    { kind: 'para', text: 'The two meters of the opening now close on each other. The ohmmeter read the ions as they drifted; the ammeter-and-clock watched them arrive; and both meters priced their registers from the same ionic properties — the drift speeds that made H⁺ the champion carrier are the same speeds that make hydrogen evolve briskly at a cathode. The Nernst register of the previous lesson read potentials from concentrations; this lesson reads concentrations from potentials\u2019 cousins, the ionic shares. Electrochemistry is one subject, not two, and the census habits — count the ions, check the units, replay the constant — are the same habits the batteries and fuel cells ahead will demand once more.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'A conductivity cell whose constant is certified as G* = 129 m⁻¹ holds a solution that reads R = 520 Ω. The conductivity κ of the solution is —',
        options: [
          '4.03 S m⁻¹ — R divided by G*, the inverted reading',
          '0.248 S m⁻¹ — κ = G* ÷ R = 129 ÷ 520',
          '67080 S m⁻¹ — G* multiplied by R instead of divided',
          '0.248 S cm⁻¹ — the number reads the same in either unit lane',
        ],
        answer: 1,
        explain: 'Conductivity is conductance scaled by geometry: κ = G × G* with G = 1/R, so κ = G*/R = 129/520 = 0.248 S m⁻¹. Dividing the other way mistakes the resistance for the conductance, multiplying returns a meaningless product, and the unit lane matters — this register lives in S m⁻¹, and the S cm⁻¹ lane is entered only through the 1000κ/c form.' },
      { q: 'Λ°m of acetic acid cannot be found by extrapolating its Λm–√c plot to √c = 0 because —',
        options: [
          'the curve rises too steeply as c → 0 for any straight line to find the intercept — the linear form holds only for strong electrolytes',
          'acetic acid is covalent and contributes no ions at any dilution',
          'Λm of a weak electrolyte is constant, so the plot has no slope to extrapolate',
          'the extrapolation would return Λ°m of the ions rather than of the acid',
        ],
        answer: 0,
        explain: 'A weak electrolyte\u2019s Λm climbs along a curve whose slope steepens without limit near zero concentration, because dilution advances dissociation faster than the concentration term can pull it back — no straight segment reaches the axis. Extrapolation is licensed only for strong electrolytes such as KCl; for weak ones the intercept must be built indirectly, by Kohlrausch\u2019s cancellation route (425.9 + 91.0 − 126.4 = 390.5).' },
      { q: 'Using Λ°m(HCl) = 425.9, Λ°m(CH₃COONa) = 91.0 and Λ°m(NaCl) = 126.4 (all S cm² mol⁻¹), Kohlrausch\u2019s law gives Λ°m(CH₃COOH) = —',
        options: [
          '334.9 — subtracting sodium acetate\u2019s share from hydrochloric acid\u2019s',
          '516.9 — adding the acid and the sodium acetate but forgetting to remove NaCl',
          '390.5 — 425.9 + 91.0 − 126.4, the Na⁺ and Cl⁻ shares cancelling',
          '643.3 — adding all three constants together',
        ],
        answer: 2,
        explain: 'The cancellation ledger adds two strong electrolytes whose sum carries the weak acid\u2019s two ions plus one extra Na⁺ and Cl⁻, then subtracts NaCl to remove exactly that extra pair: H⁺ + Cl⁻ + Na⁺ + CH₃COO⁻ − Na⁺ − Cl⁻ = H⁺ + CH₃COO⁻. Numerically 425.9 + 91.0 − 126.4 = 390.5 S cm² mol⁻¹; the distractors drop the acetate share, forget the subtraction, or add the very pair that must cancel.' },
      { q: 'A current of 1.5 A flows for 600 s through a CuSO₄ solution. The mass of copper deposited (M = 63 g mol⁻¹, F = 96487 C mol⁻¹) is —',
        options: [
          '0.2938 g — m = 63 × 900 ÷ (2 × 96487), the two-electron gate respected',
          '0.5876 g — the same walk with the factor of 2 forgotten',
          '0.1469 g — the factor of 2 applied twice',
          '0.009328 g — the moles of electrons reported as grams',
        ],
        answer: 0,
        explain: 'Q = 1.5 × 600 = 900 C, and the half-reaction Cu²⁺ + 2e⁻ → Cu gates the count at n = 2, so m = MQ/(nF) = 63 × 900/(2 × 96487) = 0.2938 g. Forgetting the gate doubles the mass, applying it twice halves it again, and quoting the electron moles as grams confuses the two currencies the faraday exists to exchange.' },
      { q: 'Brine (aqueous NaCl) is electrolysed with inert electrodes. What collects at the anode, and why?',
        options: [
          'Oxygen — water oxidises at 1.23 V, below chlorine\u2019s 1.36 V, so paper thermodynamics alone decides',
          'Chlorine — the oxygen overpotential at the anode lifts water\u2019s effective demand past Cl⁻, so chloride wins despite its higher E°',
          'Sodium — Na⁺ migrates to the anode and is oxidised to metal there',
          'Nothing — the anode potential sits below every candidate couple\u2019s demand',
        ],
        answer: 1,
        explain: 'On paper the water couple at 1.23 V should oxidise before Cl⁻ at 1.36 V, but gas evolution carries an overpotential tax that lifts oxygen\u2019s effective demand above chlorine\u2019s, so Cl₂ collects — the brine (chlor-alkali) verdict. Option 0 stops at the paper price; the sodium option sends Na⁺ to the wrong electrode and ignores that water reduces there first; and a driven anode always finds some candidate that clears the bar.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'A conductivity cell filled with 0.02 M KCl at 298 K reads R = 520 Ω, and its cell constant is 129 m⁻¹. Walk the pipeline: compute κ, then Λm, and report Λm in S cm² mol⁻¹.',
          solution: [
            'Invert: G = 1/520 = 1.923×10⁻³ S — the ohmmeter\u2019s backwards number made forwards.',
            'Scale by the certified geometry: κ = G* ÷ R = 129 ÷ 520 = 0.248 S m⁻¹.',
            'Rewrite the concentration in SI: c = 0.02 mol L⁻¹ = 20 mol m⁻³.',
            'Normalize: Λm = κ/c = 0.248/20 = 0.0124 S m² mol⁻¹ = 124 S cm² mol⁻¹.',
            'Replay in the laboratory lane: with κ in S cm⁻¹ the same fill runs Λm = 1000κ/c — the factor of 1000 is the whole lane change, and it lands on the same 124.',
          ],
          answer: 'κ = 0.248 S m⁻¹; Λm = 124 S cm² mol⁻¹' },
        { q: 'From the λ° census, construct Λ°m of CaCl₂ and of MgSO₄ by Kohlrausch\u2019s law of independent migration.',
          solution: [
            'Census: CaCl₂ releases one Ca²⁺ and two Cl⁻ per formula unit, so Λ°m = λ°(Ca²⁺) + 2λ°(Cl⁻).',
            'Feed the table: 119.0 + 2 × 76.3 = 271.6 S cm² mol⁻¹.',
            'Census: MgSO₄ releases one Mg²⁺ and one SO₄²⁻, so Λ°m = λ°(Mg²⁺) + λ°(SO₄²⁻).',
            'Feed the table: 106.0 + 160.0 = 266.0 S cm² mol⁻¹.',
            'Note the shape of the law: the coefficients enter as multipliers on linear shares — nothing is squared by charge, only counted.',
          ],
          answer: 'Λ°m(CaCl₂) = 271.6 S cm² mol⁻¹; Λ°m(MgSO₄) = 266.0 S cm² mol⁻¹' },
      ] },
      { level: 'L3', questions: [
        { q: 'Example 2.5 rebuilt: a conductivity cell is a 50 cm column of 0.05 M NaOH, 1 cm across, and reads R = 5.55×10³ Ω. Walk the geometry — area, cell constant, conductivity — and report Λm in S cm² mol⁻¹, then check it against Λ°m(NaOH) built from the λ° census.',
          solution: [
            'Geometry: the column\u2019s cross-section is a disc of diameter 1 cm, so A = π × 0.5² = 0.785 cm² — the radius, not the diameter, enters πr².',
            'Cell constant: G* = l ÷ A = 50 ÷ 0.785 = 63.66 cm⁻¹.',
            'Conductivity: κ = G* ÷ R = 63.66 ÷ 5550 = 0.01147 S cm⁻¹.',
            'Molar conductivity: Λm = 1000κ/c = 1000 × 0.01147 ÷ 0.05 = 229.4 S cm² mol⁻¹.',
            'Ceiling check: Λ°m(NaOH) = λ°(Na⁺) + λ°(OH⁻) = 50.1 + 199.1 = 249.2 — the measured 229.4 sits just under it, exactly where a strong, fully dissociated base should land.',
          ],
          answer: 'A = 0.785 cm²; G* = 63.66 cm⁻¹; κ = 0.01147 S cm⁻¹; Λm = 229.4 S cm² mol⁻¹ (Λ°m 249.2)',
          figures: [{ caption: 'The NaOH column walk: geometry to 0.785 cm², cell constant to 63.66 cm⁻¹, conductivity to 0.01147 S cm⁻¹, molar conductivity to 229.4 S cm² mol⁻¹ — five honest moves with the ceiling check closing.', svg: fphysY(640, 410, 'Five step walk from the sodium hydroxide column geometry to its molar conductivity of 229.4', [
            pyTxt(320, 24, 'the NaOH column geometry walk: 0.785 cm² → 63.66 cm⁻¹ → 0.01147 → 229.4', 14, fpY.ink, 'middle', '700'),
            pyCircle(118, 68, 10.5, fpY.white, fpY.teal, 2.5),
            pyTxt(118, 72, '1', 12, fpY.teal, 'middle', '700'),
            pyBox(140, 40, 360, 56, fpY.white, fpY.teal),
            pyTxt(320, 62, 'geometry: diameter 1 cm → radius 0.5 cm', 13, fpY.ink, 'middle', '700'),
            pyTxt(320, 82, 'A = π × 0.5² = 0.785 cm²', 12.5, fpY.ink, 'middle'),
            pyArrow(320, 96, 320, 116, fpY.mid, 2),
            pyCircle(118, 144, 10.5, fpY.white, fpY.mid, 2.5),
            pyTxt(118, 148, '2', 12, fpY.mid, 'middle', '700'),
            pyBox(140, 116, 360, 56, fpY.panel, fpY.mid),
            pyTxt(320, 138, 'cell constant: G* = l ÷ A = 50 ÷ 0.785', 13, fpY.ink, 'middle', '700'),
            pyTxt(320, 158, 'G* = 63.66 cm⁻¹', 12.5, fpY.ink, 'middle'),
            pyArrow(320, 172, 320, 192, fpY.mid, 2),
            pyCircle(118, 220, 10.5, fpY.white, fpY.amber, 2.5),
            pyTxt(118, 224, '3', 12, fpY.amber, 'middle', '700'),
            pyBox(140, 192, 360, 56, fpY.panel2, fpY.amber),
            pyTxt(320, 214, 'conductivity: κ = G* ÷ R = 63.66 ÷ 5550', 13, fpY.ink, 'middle', '700'),
            pyTxt(320, 234, 'κ = 0.01147 S cm⁻¹', 12.5, fpY.ink, 'middle'),
            pyArrow(320, 248, 320, 268, fpY.mid, 2),
            pyCircle(118, 296, 10.5, fpY.white, fpY.orange, 2.5),
            pyTxt(118, 300, '4', 12, fpY.orange, 'middle', '700'),
            pyBox(140, 268, 360, 56, fpY.white, fpY.orange),
            pyTxt(320, 290, 'molar conductivity: Λm = 1000 × κ ÷ c', 13, fpY.ink, 'middle', '700'),
            pyTxt(320, 310, '1000 × 0.01147 ÷ 0.05 = 229.4 S cm² mol⁻¹', 12.5, fpY.ink, 'middle'),
            pyArrow(320, 324, 320, 344, fpY.mid, 2),
            pyCircle(118, 372, 10.5, fpY.white, fpY.green, 2.5),
            pyTxt(118, 376, '5', 12, fpY.green, 'middle', '700'),
            pyBox(140, 344, 360, 56, fpY.white, fpY.green),
            pyTxt(320, 366, 'ceiling: Λ°m(NaOH) = 50.1 + 199.1 = 249.2', 13, fpY.ink, 'middle', '700'),
            pyTxt(320, 386, '229.4 sits just under — a strong base, as expected', 12.5, fpY.ink, 'middle'),
          ]) }] },
        { q: 'A 0.001028 M acetic acid solution shows κ = 4.95×10⁻⁵ S cm⁻¹. Compute Λm, read α against Λ°m = 390.5, and price Ka by the Ostwald route — then confirm with the compressed conductance formula.',
          solution: [
            'Molar conductivity: Λm = 1000κ/c = 1000 × 4.95×10⁻⁵ ÷ 0.001028 = 48.15 S cm² mol⁻¹.',
            'The mirror: α = Λm ÷ Λ°m = 48.15 ÷ 390.5 = 0.1233.',
            'Ostwald: Ka = cα² ÷ (1 − α) = 0.001028 × 0.1233² ÷ 0.8767 = 1.78×10⁻⁵.',
            'Compressed form: Ka = cΛm² ÷ (Λ°m(Λ°m − Λm)) = 0.001028 × 48.15² ÷ (390.5 × 342.35) = 1.78×10⁻⁵ — the two roads agree.',
            'Reading: about twelve molecules in every hundred are dissociated, and the constant lands on the acid\u2019s known Ka — one resistance reading has delivered an equilibrium constant.',
          ],
          answer: 'Λm = 48.15 S cm² mol⁻¹; α = 0.1233; Ka = 1.78×10⁻⁵' },
      ] },
      { level: 'L5', questions: [
        { q: 'The methanoic register end to end: a 0.025 M methanoic acid solution shows Λm = 46.1 S cm² mol⁻¹. Build Λ°m from the λ° census (H⁺ 349.6, HCOO⁻ 54.6), read α, price Ka by both routes, and show — with the (1 − α) arithmetic — why dropping the denominator\u2019s correction is dishonest at this α.',
          solution: [
            'Ceiling: Λ°m = λ°(H⁺) + λ°(HCOO⁻) = 349.6 + 54.6 = 404.2 S cm² mol⁻¹ — by Kohlrausch, because the acid\u2019s own curve cannot be extrapolated.',
            'The mirror: α = 46.1 ÷ 404.2 = 0.114.',
            'Ostwald: Ka = cα² ÷ (1 − α) = 0.025 × 0.114² ÷ 0.886 = 3.67×10⁻⁴.',
            'Compressed: Ka = cΛm² ÷ (Λ°m(Λ°m − Λm)) = 0.025 × 46.1² ÷ (404.2 × 358.1) = 3.67×10⁻⁴ — the agreement audit passes.',
            'The size check: dropping (1 − α) leaves Ka ≈ cα² = 3.25×10⁻⁴, eleven percent low — at α = 0.114 the correction is not negligible, so the honest denominator stands.',
            'Interpretation: Ka = 3.67×10⁻⁴ makes methanoic about twenty times the stronger acid beside acetic\u2019s 1.78×10⁻⁵ — constants compare across registers; the α values, taken at different concentrations, never do.',
          ],
          answer: 'Λ°m = 404.2 S cm² mol⁻¹; α = 0.114; Ka = 3.67×10⁻⁴ by both routes — the (1 − α) correction is worth eleven percent here',
          figures: [{ caption: 'The methanoic register: Λm 46.1 against the Kohlrausch ceiling 404.2, the mirror α 0.114, and the Ostwald pricing landing on Ka 3.67×10⁻⁴.', svg: fphysY(640, 410, 'Five step walk from the methanoic acid molar conductivity to its acid dissociation constant of 3.67 times ten to the minus four', [
            pyTxt(320, 24, 'the methanoic register: 46.1 → 404.2 → α 0.114 → Ka 3.67×10⁻⁴', 14, fpY.ink, 'middle', '700'),
            pyCircle(118, 68, 10.5, fpY.white, fpY.teal, 2.5),
            pyTxt(118, 72, '1', 12, fpY.teal, 'middle', '700'),
            pyBox(140, 40, 360, 56, fpY.white, fpY.teal),
            pyTxt(320, 62, 'given: Λm = 46.1 S cm² mol⁻¹ at c = 0.025 M', 13, fpY.ink, 'middle', '700'),
            pyTxt(320, 82, 'the meter\u2019s own reading on methanoic acid', 12.5, fpY.ink, 'middle'),
            pyArrow(320, 96, 320, 116, fpY.mid, 2),
            pyCircle(118, 144, 10.5, fpY.white, fpY.mid, 2.5),
            pyTxt(118, 148, '2', 12, fpY.mid, 'middle', '700'),
            pyBox(140, 116, 360, 56, fpY.panel, fpY.mid),
            pyTxt(320, 138, 'ceiling by Kohlrausch: 349.6 + 54.6', 13, fpY.ink, 'middle', '700'),
            pyTxt(320, 158, 'Λ°m(HCOOH) = 404.2 S cm² mol⁻¹', 12.5, fpY.ink, 'middle'),
            pyArrow(320, 172, 320, 192, fpY.mid, 2),
            pyCircle(118, 220, 10.5, fpY.white, fpY.amber, 2.5),
            pyTxt(118, 224, '3', 12, fpY.amber, 'middle', '700'),
            pyBox(140, 192, 360, 56, fpY.panel2, fpY.amber),
            pyTxt(320, 214, 'the mirror: α = 46.1 ÷ 404.2', 13, fpY.ink, 'middle', '700'),
            pyTxt(320, 234, 'α = 0.114 — eleven in a hundred dissociated', 12.5, fpY.ink, 'middle'),
            pyArrow(320, 248, 320, 268, fpY.mid, 2),
            pyCircle(118, 296, 10.5, fpY.white, fpY.orange, 2.5),
            pyTxt(118, 300, '4', 12, fpY.orange, 'middle', '700'),
            pyBox(140, 268, 360, 56, fpY.white, fpY.orange),
            pyTxt(320, 290, 'Ostwald: Ka = cα² ÷ (1 − α)', 13, fpY.ink, 'middle', '700'),
            pyTxt(320, 310, '= 0.025 × 0.114² ÷ 0.886', 12.5, fpY.ink, 'middle'),
            pyArrow(320, 324, 320, 344, fpY.mid, 2),
            pyCircle(118, 372, 10.5, fpY.white, fpY.green, 2.5),
            pyTxt(118, 376, '5', 12, fpY.green, 'middle', '700'),
            pyBox(140, 344, 360, 56, fpY.white, fpY.green),
            pyTxt(320, 366, 'Ka = 3.67×10⁻⁴', 13, fpY.ink, 'middle', '700'),
            pyTxt(320, 386, 'an equilibrium constant from one resistance reading', 12.5, fpY.ink, 'middle'),
          ]) }] },
        { q: 'The charge ledger at scale: (a) a 0.5 A current runs for 7200 s — compute the charge, the moles of electrons and the count of individual electrons; (b) how much charge must a cell deliver to reduce one mole of Cr₂O₇²⁻ to Cr³⁺?; (c) an industrial cell delivers 50,000 A — express its throughput in faradays per second.',
          solution: [
            '(a) Charge: Q = I × t = 0.5 × 7200 = 3600 C.',
            '(a) Moles of electrons: 3600 ÷ 96487 = 0.0373 mol.',
            '(a) Individuals: 0.0373 × 6.02×10²³ = 2.246×10²² electrons.',
            '(b) Read the half-reaction: Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O — chromium falls from +6 to +3, six electrons per formula unit.',
            '(b) Charge: Q = 6F = 6 × 96487 = 578922 C — close to a megacoulomb per mole of dichromate.',
            '(c) Throughput: 50000 ÷ 96487 = 0.518 F per second — half a mole of electrons every second, the faraday\u2019s fixed exchange rate doing the accounting.',
          ],
          answer: '(a) 3600 C; 0.0373 mol e⁻ = 2.246×10²² electrons; (b) 6F = 578922 C; (c) 0.518 F per second' },
      ] },
    ] },
  ],
}

export const lessonFphys505: Lesson = {
  id: 'pchem-batteries-fuel-corrosion',
  number: '5.5',
  title: 'Batteries, Fuel Cells and Corrosion',
  concepts: ['primary battery', 'dry cell (Leclanché)', 'mercury cell constancy', 'lead storage battery', 'Ni-Cd secondary cell', 'hydrogen–oxygen fuel cell', 'efficiency ledger ΔrG° = −nFE°', 'electrochemical corrosion and sacrificial protection'],
  objectives: [
    'Classify batteries into primary (throwaway: dry cell, mercury cell) and secondary (rechargeable: lead storage, Ni-Cd) and justify the classification from the chemistry of each.',
    'Write the electrode reactions of the dry cell (Zn → Zn²⁺ + 2e⁻; MnO₂ + NH₄⁺ + e⁻ → MnO(OH) + NH₃), the mercury cell (Zn(Hg) + HgO → ZnO + Hg), and the lead storage battery (Pb + PbO₂ + 2H₂SO₄ ⇌ 2PbSO₄ + 2H₂O).',
    'Explain why the mercury cell holds ~1.35 V constant (no solution-phase ion changes, so Q stays 1) while the dry cell sags from ~1.5 V as it works.',
    'Combine the fuel-cell half-reactions in alkaline medium into 2H₂ + O₂ → 2H₂O and price its ledger through $\\Delta_r G^{\\circ} = -nFE^{\\circ} \\approx -474.3\\ \\mathrm{kJ}$ per 2 mol H₂ at E° = 1.23 V.',
    'Reconstruct corrosion as an electrochemical short circuit: anodic Fe → Fe²⁺ + 2e⁻ (E° = −0.44 V), cathodic O₂ + 4H⁺ + 4e⁻ → 2H₂O (E° = +1.23 V), E°cell = 1.67 V, and judge the prevention ladder from paint to sacrificial Mg/Zn.',
  ],
  prerequisites: ['pchem-kohlrausch-faraday', 'pchem-emf-ledger'],
  sources: ['ncert-class12-chem-electrochemistry', 'openstax-chemistry-2e'],
  blocks: [
    { kind: 'heading', text: 'Chemistry That Carries Its Own Circuit' },
    { kind: 'para', text: 'Everything this chapter has built — half-reactions, the EMF ledger, the Nernst walk — has treated the cell as an instrument: something you assemble on a bench, read a voltage from, and dismantle. This lesson turns the cell around and asks the practical question: which spontaneous redox reactions are worth packaging? A battery is a galvanic cell that has been engineered into a portable object — the salt bridge replaced by a porous barrier, the solutions thickened into pastes, the electrodes shaped into containers and grids — all so that a chemical reaction with a positive E° can push electrons through a torch bulb, a hearing aid, a starter motor or a spacecraft. The three families this lesson surveys are chosen by exactly the criterion the previous lessons established: a large positive cell potential, reactants that can be stored safely inside the casing, and products that do not quickly choke the reaction they came from.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-5-5-battery.webp', alt: 'A collection of household batteries standing on a workshop bench beside a folded circuit diagram, soft window light falling across the metal casings', caption: 'The everyday face of electrochemistry: sealed galvanic cells, each one a packaged reaction with its own E°cell, anode and cathode hidden behind the casing.' },
    { kind: 'para', text: 'The photograph makes the point better than any definition: every cylinder and button on that bench is a complete electrochemical system — an anode, a cathode, an electrolyte, and a sealed casing that doubles as one of the electrodes. Nothing about the outside tells you the chemistry inside; a torch cell and a watch cell differ in voltage, lifetime and constancy in ways the eye cannot see. Those differences are exactly what the half-reaction ledger can read. The dry cell in a torch sags from its ~1.5 V as it works because its reaction products pile up at the electrodes; the mercury button cell holds ~1.35 V almost perfectly steady because nothing in its electrolyte changes concentration; the lead-acid battery under a car bonnet is the only one on the bench that runs backwards on command, because every species in its overall reaction is a condensed phase that can be regenerated by forcing current the other way. The lesson’s first job is to make that classification systematic.' },
    { kind: 'para', text: 'The classification turns on one question: can the cell reaction be reversed by pushing current through it? A PRIMARY battery is built around a reaction that runs once — the reactants are consumed, the products accumulate harmlessly, and the cell is discarded. Its chemistry is chosen so the products do not damage the casing (that is a design constraint, not a thermodynamic one): the dry cell’s zinc container dissolves slowly from the inside, and when it thins through, the cell leaks. A SECONDARY battery, by contrast, is built so that every species in the overall reaction is a solid or a liquid that stays put: pass current the other way and the discharge products are converted back into the original reactants, cycle after cycle. The lead storage battery re-forms its Pb and PbO₂ plates; the Ni-Cd cell re-forms its Cd and Ni(OH)₃. Reversibility is not a property of spontaneity — every galvanic reaction is spontaneous in one direction only — it is a property of WHERE the reactants and products live: gases that escape, or ions that wander into solution, cannot be summoned back by an ordinary charger, but solids bolted to the plates can.' },
    { kind: 'callout', tone: 'insight', title: 'Reversibility is about geography, not spontaneity', text: 'Every battery reaction is spontaneous in one direction only — ΔG° < 0 cannot be argued with. What separates a secondary battery from a primary one is where the reactants and products sit. The lead storage battery’s overall reaction Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O moves only solids and the acid itself: the products (PbSO₄) stay bolted to the plates, so forcing current backward simply undoes the bookkeeping. The dry cell’s products — Zn²⁺ wandering off, NH₃ gas, water — leave the electrode neighbourhood forever, so no charger can call them home. When you classify a battery, ask first where each species lives; the voltage and the lifetime follow from that answer.' },
    { kind: 'heading', text: 'The Dry Cell: Chemistry in a Paste' },
    { kind: 'para', text: 'The dry cell — the Leclanché cell in its modern sealed form — is the oldest primary battery still in mass production, and its anatomy is worth walking once because every design idea in the lesson appears in it. The negative terminal is the container itself: a zinc can that serves as both casing and anode, oxidizing to Zn²⁺ and releasing electrons: Zn(s) → Zn²⁺(aq) + 2e⁻. Down the centre runs a carbon (graphite) rod, the positive terminal, surrounded by a black paste of manganese dioxide mixed with ammonium chloride and zinc chloride — the electrolyte, held moist rather than liquid so the cell can be shipped and tipped in any orientation (the “dry” in dry cell). At the carbon–paste interface the cathode reaction is a reduction of manganese: MnO₂(s) + NH₄⁺(aq) + e⁻ → MnO(OH)(s) + NH₃(aq). Notice the bookkeeping carefully: manganese drops from the +4 state in MnO₂ to the +3 state in MnO(OH), one electron per manganese, and the ammonium ion is dismantled into ammonia in the same stroke.' },
    { kind: 'para', text: 'The two half-reactions do not share a species that stays dissolved, so adding them for an overall reaction is less clean than the Daniell cell was — the cathode step consumes NH₄⁺ and releases NH₃, and the ammonia is partly taken up by the Zn²⁺ in a complex, partly escapes as gas through vents. What the ledger can pin down is the working voltage: the dry cell delivers about 1.5 V when fresh, and — this is the primary-battery signature — that voltage SAGS as the cell works. The reason is the Nernst walk of the previous lessons: the reaction products (Zn²⁺, NH₃, MnO(OH)) accumulate in the paste around the electrodes, the reaction quotient Q drifts away from its fresh value, and E = E° − (0.059/n) log Q decays in response. Rest the cell overnight and the voltage partially recovers as the products diffuse away from the interface — the familiar “tired torch” phenomenon, which is concentration polarization made visible. The cell dies for good when the zinc can has thinned through and the paste escapes: a primary battery is consumed twice over, once at the anode and once at the casing.' },
    { kind: 'figure', caption: 'the battery census on one map: the two primary chemistries (dry cell ~1.5 V, mercury cell ~1.35 V constant) against the two secondary ones (lead storage with 38% H₂SO₄, Ni-Cd) — the classification turns on whether the products can be rebuilt by a charger.', svg: fphysZ(640, 420, 'Battery census map with primary dry cell 1.5 volt and mercury cell 1.35 volt on the left and secondary lead storage Pb PbO2 and Ni-Cd on the right with recharge verdict chips', [
      pzTxt(320, 26, 'the battery census: four chemistries, one classification', 15, fpZ.ink, 'middle', '700'),
      pzBox(60, 44, 250, 34, fpZ.panel, fpZ.sep),
      pzTxt(185, 66, 'PRIMARY — one discharge, then discard', 13, fpZ.ink, 'middle', '700'),
      pzBox(340, 44, 250, 34, fpZ.panel2, fpZ.sep),
      pzTxt(465, 66, 'SECONDARY — rechargeable many times', 13, fpZ.orange, 'middle', '700'),
      pzBox(60, 96, 250, 64, fpZ.white, fpZ.tealInk),
      pzTxt(185, 116, 'dry cell (Leclanché) — ~1.5 V', 13, fpZ.tealInk, 'middle', '700'),
      pzTxt(185, 134, 'Zn case anode · MnO₂ + NH₄⁺ cathode', 12, fpZ.ink),
      pzTxt(185, 150, 'NH₄Cl + ZnCl₂ paste — products pile up', 12, fpZ.ink),
      pzBox(60, 184, 250, 64, fpZ.white, fpZ.tealInk),
      pzTxt(185, 204, 'mercury cell — ~1.35 V constant', 13, fpZ.tealInk, 'middle', '700'),
      pzTxt(185, 222, 'Zn(Hg) + HgO → ZnO + Hg', 12, fpZ.ink),
      pzTxt(185, 238, 'no solution ion changes — Q stays 1', 12, fpZ.ink),
      pzBox(340, 96, 250, 64, fpZ.white, fpZ.orange),
      pzTxt(465, 116, 'lead storage — 38% H₂SO₄', 13, fpZ.orange, 'middle', '700'),
      pzTxt(465, 134, 'Pb + PbO₂ + 2H₂SO₄ ⇌ 2PbSO₄ + 2H₂O', 12, fpZ.ink),
      pzTxt(465, 150, 'every product stays on the plates', 12, fpZ.ink),
      pzBox(340, 184, 250, 64, fpZ.white, fpZ.orange),
      pzTxt(465, 204, 'Ni-Cd — Cd + 2Ni(OH)₃', 13, fpZ.orange, 'middle', '700'),
      pzTxt(465, 222, '→ CdO + 2Ni(OH)₂ + H₂O', 12, fpZ.ink),
      pzTxt(465, 238, 'jelly-roll geometry · long cycle life', 12, fpZ.ink),
      pzBox(60, 272, 250, 38, fpZ.panel, fpZ.tealInk),
      pzTxt(185, 296, 'runs once — the products accumulate', 12, fpZ.tealInk, 'middle', '700'),
      pzBox(340, 272, 250, 38, fpZ.panel2, fpZ.orange),
      pzTxt(465, 296, 'recharge runs the reaction backward', 12, fpZ.orange, 'middle', '700'),
      pzTxt(320, 340, 'the classification is a question about WHERE the reactants live:', 12.5, fpZ.ink, 'middle', '700'),
      pzTxt(320, 362, 'gases escape and ions wander — but solids bolted to the plates', 12.5, fpZ.ink),
      pzTxt(320, 382, 'can be rebuilt by forcing current the other way', 12.5, fpZ.ink),
      pzArrow(70, 400, 290, 400, fpZ.red, 2),
      pzTxt(180, 414, 'discharge →', 12, fpZ.red, 'middle', '700'),
      pzArrow(350, 400, 570, 400, fpZ.teal, 2),
      pzTxt(460, 414, '← recharge', 12, fpZ.teal, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'Figure 1 lays the four chemistries side by side, and the map rewards a slow read. Down the left column, both primary cells share a zinc-based anode — the metal sits at −0.76 V against the standard hydrogen electrode, comfortably negative, so it hands over electrons to almost anything — and both are sealed once and for all. The difference between them is not the voltage (1.5 against 1.35) but the SLOPE of the decay curve, and that difference is pure thermodynamic bookkeeping, as the mercury section below will show. Down the right column, both secondary cells keep their products in place: the lead storage battery holds its PbSO₄ on the plates and its water in the acid, and the Ni-Cd cell holds its oxides and hydroxides inside sealed pockets. The verdict chips at the bottom are the exam-ready summary: a primary battery runs its reaction once because its products leave; a secondary battery can run it backward because its products stay. One question, four answers, one map.' },
    { kind: 'heading', text: 'The Mercury Cell: A Voltage That Will Not Drift' },
    { kind: 'para', text: 'The mercury cell is a button-sized primary battery built for instruments — watches, cameras, hearing aids — where a sagging voltage is not an inconvenience but an error. Its anode is not pure zinc but zinc amalgam, Zn(Hg): zinc dissolved in liquid mercury, which keeps the metal surface smooth and uniform as it is consumed. The cathode is a paste of mercuric oxide (HgO) mixed with carbon for conductivity, and the electrolyte is a paste of potassium hydroxide (KOH) containing dissolved zinc oxide (ZnO). The half-reactions run in the alkaline medium: at the anode, Zn(Hg) + 2OH⁻ → ZnO + H₂O + 2e⁻; at the cathode, HgO + H₂O + 2e⁻ → Hg + 2OH⁻. Add them and everything soluble cancels — the OH⁻ consumed at one electrode is exactly the OH⁻ released at the other, and the water cancels in the same way — leaving the beautifully compact overall reaction: Zn(Hg) + HgO → ZnO + Hg.' },
    { kind: 'para', text: 'That overall reaction is the entire engineering genius of the cell, and it deserves to be read as a ledger rather than a recipe. Count what the electrolyte does in it: NOTHING. Every solution-phase species — OH⁻, H₂O — cancels between the two half-reactions, so the concentrations of the ions in the KOH/ZnO paste never change as the cell discharges. Now invoke the Nernst equation in the form the previous lessons established: E = E° − (0.059/n) log Q. If no ion concentration changes, the reaction quotient Q is built entirely from activities of pure solids and liquids — Zn(Hg), ZnO, HgO, Hg — and every one of those has activity 1 by definition. So Q = 1 for the whole working life of the cell, log Q = 0, and E = E° = 1.35 V, constant to the last microvolt the electrolyte can deliver. This is the constancy register: the mercury cell does not merely hold its voltage well, it holds it EXACTLY, because its reaction was designed so that the Nernst correction has nothing to correct.' },
    { kind: 'callout', tone: 'exam', title: 'The constancy question, answered properly', text: '“Why does the mercury cell give a constant voltage?” is a favourite examination question, and the full-credit answer has three sentences, not one. First: the overall reaction Zn(Hg) + HgO → ZnO + Hg involves no solution-phase species whose concentration changes. Second: therefore the reaction quotient Q is a product of unit activities of pure solids and liquids, so Q = 1 throughout discharge. Third: with log Q = 0 the Nernst correction vanishes and E = E° ≈ 1.35 V for the whole working life. The one-line answer (“no ions change”) earns half marks; the three-sentence answer quotes the Nernst mechanism and earns all of them.' },
    { kind: 'heading', text: 'The Lead Storage Battery: A Reaction You Can Run Backward' },
    { kind: 'para', text: 'The lead storage battery is the secondary workhorse of the whole electrochemical shelf — the battery under every car bonnet — and its chemistry is a single reaction wearing two directions. During discharge the anode is metallic lead (Pb) and the cathode is lead dioxide (PbO₂) supported on a grid; the electrolyte is sulfuric acid at about 38% by mass, dense enough that its density can double as a fuel gauge. The half-reactions in acid medium are: at the anode, Pb(s) + SO₄²⁻(aq) → PbSO₄(s) + 2e⁻; at the cathode, PbO₂(s) + SO₄²⁻(aq) + 4H⁺(aq) + 2e⁻ → PbSO₄(s) + 2H₂O(l). Both electrodes consume a sulfate ion and both deposit PbSO₄ — the same insoluble salt — so during discharge BOTH plates slowly turn into the same white compound. Add the halves and the electrons cancel: Pb(s) + PbO₂(s) + 2H₂SO₄(aq) → 2PbSO₄(s) + 2H₂O(l). This is the discharge direction, spontaneous, E°cell well positive.' },
    { kind: 'para', text: 'Now run the film backward. Pass an external current the opposite way — the alternator in a car, or a bench charger — and the half-reactions reverse: the PbSO₄ on the left plate is forced back to Pb, the PbSO₄ on the right back to PbO₂, and the water is re-converted to H₂SO₄. Every reactant and product is a solid bolted to a plate or the acid itself; nothing escaped, nothing wandered off, so the reaction is genuinely reversible in the industrial sense — hundreds of cycles deep. And the reversibility hands you a measurement for free: the discharge consumes 2 mol of H₂SO₄ per cycle of the overall reaction and produces 2 mol of water, so the acid gets THINNER as the battery discharges. The hydrometer — a little float that reads the density of the electrolyte — is therefore a state-of-charge meter: full charge reads the dense 38% acid, a discharged battery reads watery acid. That hydrometer honesty is the electrochemistry of the ledger made visible in a garage instrument.' },
    { kind: 'figure', caption: 'the lead storage loop drawn honestly: discharge consumes 2 H₂SO₄ and coats both plates in PbSO₄ while electrons flow Pb → PbO₂ through the external circuit; recharge forces the same reaction backward and rebuilds Pb and PbO₂ — which is why the hydrometer reading falls and rises with the state of charge.', svg: fphysZ(640, 452, 'Lead storage battery loop with Pb and PbO2 plates in 38 percent H2SO4 electrolyte, discharge electron flow Pb PbO2, sulfate arrows to both plates forming PbSO4, and recharge reverse arrow', [
      pzTxt(320, 24, 'the lead storage battery: one reaction, two directions', 15, fpZ.ink, 'middle', '700'),
      pzBox(70, 38, 500, 36, fpZ.panel, fpZ.sep),
      pzTxt(320, 61, 'Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O   (discharge)', 14, fpZ.ink, 'middle', '700'),
      pzRect(50, 132, 540, 190, fpZ.panel, fpZ.sep, 2, 10),
      pzTxt(325, 216, '38% H₂SO₄ electrolyte', 12.5, fpZ.tealInk, 'middle', '700'),
      pzRect(70, 148, 64, 160, fpZ.faint, fpZ.tealInk, 2, 6),
      pzRect(506, 148, 64, 160, fpZ.panel2, fpZ.orange, 2, 6),
      pzTxt(102, 340, 'Pb plate', 13, fpZ.tealInk, 'middle', '700'),
      pzTxt(102, 356, 'anode on discharge', 12, fpZ.tealInk),
      pzTxt(538, 340, 'PbO₂ plate', 13, fpZ.orange, 'middle', '700'),
      pzTxt(538, 356, 'cathode on discharge', 12, fpZ.orange),
      pzTxt(325, 158, 'discharge: e⁻ flow Pb → PbO₂ through the lamp', 12.5, fpZ.red, 'middle', '700'),
      pzArrow(150, 172, 500, 172, fpZ.red, 2.2),
      pzArrow(300, 248, 185, 248, fpZ.amber, 2),
      pzArrow(350, 248, 465, 248, fpZ.amber, 2),
      pzTxt(325, 268, 'SO₄²⁻ drifts to BOTH plates — PbSO₄ forms on each', 12, fpZ.amber, 'middle', '700'),
      pzArrow(500, 300, 150, 300, fpZ.teal, 2.2, '7 5'),
      pzTxt(325, 322, 'charge: the current forced backward rebuilds Pb and PbO₂', 12.5, fpZ.teal, 'middle', '700'),
      pzTxt(190, 384, 'Pb + SO₄²⁻ → PbSO₄ + 2e⁻', 12.5, fpZ.tealInk, 'middle', '700'),
      pzTxt(470, 384, 'PbO₂ + SO₄²⁻ + 4H⁺ + 2e⁻ → PbSO₄ + 2H₂O', 12.5, fpZ.orange, 'middle', '700'),
      pzBox(60, 402, 520, 42, fpZ.white, fpZ.sep, 8),
      pzTxt(320, 419, '2 H₂SO₄ consumed per discharge → the acid thins → the hydrometer reading falls', 12, fpZ.ink),
      pzTxt(320, 435, 'recharge regenerates the acid — the same float climbs back up', 12, fpZ.ink),
    ]) },
    { kind: 'para', text: 'Figure 2 is the lesson’s picture of reversibility, and its two arrows deserve opposite readings. The solid red arrow at the top is the discharge: electrons leave the Pb plate (the anode; the Pb²⁺/Pb couple itself reads −0.13 V, pinned on the potential table) and arrive at the PbO₂ plate (the cathode, whose Pb⁴⁺ dioxide is a strong oxidant in acid), and the amber arrows show the sulfate ions drifting to BOTH plates because both half-reactions need SO₄²⁻. The dashed teal arrow at the bottom is the recharge: the same wire, the same plates, the current forced the other way. Look at what the loop does to the electrolyte: the discharge line consumes 2 mol of H₂SO₄ and makes 2 mol of water, so the acid thins and the hydrometer sinks; the recharge line regenerates the acid and the float climbs. A driver who has ever watched a “battery warning” light knows the loop’s outer signs; the figure shows that those signs are the stoichiometry of Pb + PbO₂ + 2H₂SO₄ ⇌ 2PbSO₄ + 2H₂O read through a float.' },
    { kind: 'heading', text: 'The Ni-Cd Cell: Reversibility in a Sealed Roll' },
    { kind: 'para', text: 'The nickel–cadmium cell is the second secondary battery in the census, and its overall reaction is the shortest in the lesson: Cd(s) + 2Ni(OH)₃(s) → CdO(s) + 2Ni(OH)₂(s) + H₂O(l). On discharge, cadmium metal is oxidized to cadmium oxide at the anode while nickel(III) hydroxide is reduced to nickel(II) hydroxide at the cathode; the electrolyte is a KOH solution whose OH⁻ concentration does not appear in the overall reaction at all — the net reaction consumes none of it. The cell’s geometry is its signature: the electrodes are rolled together with a separator into a compact spiral — the “jelly roll” — which packs a large plate area into a small can and lets the cell deliver high currents without warping. Compared with the lead storage battery it holds two honest advantages and one honest bill: it has a LONGER life (hundreds of deep cycles without sulfation, the failure mode that ages lead plates), it is sealed and maintenance-free, and it is MORE EXPENSIVE, because cadmium and nickel are costlier metals than lead and the sealed construction is precision work.' },
    { kind: 'callout', tone: 'warn', title: 'Do not confuse the two secondary verdicts', text: 'Two wrong answers turn up every year when secondary batteries are examined. First: “the electrolyte is used up as the Ni-Cd discharges” — false; read the overall reaction Cd + 2Ni(OH)₃ → CdO + 2Ni(OH)₂ + H₂O and notice that KOH does not appear in it at all (it is the LEAD battery whose acid is consumed, 2 H₂SO₄ per discharge). Second: “recharging creates new energy” — false; the charger pays the full ΔG bill to push the reaction uphill, and the battery merely stores the paid work as chemistry. Reversibility means the same species return; it does not mean anything is free.' },
    { kind: 'heading', text: 'Fuel Cells: Electricity Without the Flame' },
    { kind: 'para', text: 'Every battery so far carries its reactants inside the casing, and dies when they run out. A fuel cell removes that ceiling: the reactants are fed in from outside as long as the supply lasts, and the products are removed as they form. The hydrogen–oxygen fuel cell — the most important of the family — runs exactly the reaction a hydrogen flame would run, 2H₂ + O₂ → 2H₂O, but it never lights the flame. A conventional thermal power plant burns the fuel, uses the heat to boil steam, drives a turbine, and only then makes electricity: chemical energy → heat → mechanical → electrical, three conversions, each taxed, and the heat step capped by the Carnot limit that no engineering can repeal. The result is a plant that delivers roughly 40% of the fuel’s energy as electricity at best. The fuel cell skips the heat entirely: it is a galvanic cell, the reaction runs at two porous electrodes, the electrons take the external route, and the conversion is direct — chemical energy → electrical, with an efficiency of the order of 70%. The difference between 70% and 40% is the entire industrial argument for the technology.' },
    { kind: 'figure', caption: 'the hydrogen–oxygen fuel cell, opened up: H₂ and O₂ fed to porous Pt/Pd-coated carbon electrodes on either side of a concentrated NaOH electrolyte, OH⁻ shuttling from the cathode to the anode while the product water drains away — and on the right, the 70%-versus-40% efficiency bars that justify the whole apparatus.', svg: fphysZ(640, 460, 'Hydrogen oxygen fuel cell anatomy with H2 and O2 inlets, porous electrodes with Pt Pd catalyst, NaOH electrolyte, OH shuttle, water outlet, and efficiency bars 70 percent fuel cell versus 40 percent thermal plant', [
      pzTxt(320, 24, 'the hydrogen–oxygen fuel cell: burning without the flame', 15, fpZ.ink, 'middle', '700'),
      pzRect(30, 96, 370, 254, fpZ.panel, fpZ.sep, 2, 10),
      pzTxt(95, 54, 'H₂ gas in', 12.5, fpZ.tealInk, 'middle', '700'),
      pzArrow(95, 60, 95, 128, fpZ.tealInk, 1.8),
      pzTxt(325, 54, 'O₂ gas in', 12.5, fpZ.orange, 'middle', '700'),
      pzArrow(325, 60, 325, 128, fpZ.orange, 1.8),
      pzRect(45, 130, 150, 42, fpZ.faint, fpZ.tealInk, 1.6, 6),
      pzTxt(120, 156, 'porous C · Pt/Pd', 12, fpZ.tealInk, 'middle', '700'),
      pzRect(215, 130, 150, 42, fpZ.panel2, fpZ.orange, 1.6, 6),
      pzTxt(290, 156, 'porous C · Pt/Pd', 12, fpZ.orange, 'middle', '700'),
      pzTxt(120, 198, '2H₂ + 4OH⁻ → 4H₂O + 4e⁻', 12.5, fpZ.tealInk, 'middle', '700'),
      pzTxt(290, 198, 'O₂ + 2H₂O + 4e⁻ → 4OH⁻', 12.5, fpZ.orange, 'middle', '700'),
      pzArrow(230, 226, 150, 226, fpZ.amber, 2),
      pzTxt(190, 244, 'OH⁻ migrates cathode → anode', 12, fpZ.amber, 'middle', '700'),
      pzTxt(210, 284, 'concentrated NaOH electrolyte', 12.5, fpZ.tealInk, 'middle', '700'),
      pzBox(45, 302, 180, 40, fpZ.white, fpZ.tealInk, 8),
      pzTxt(135, 318, 'overall:', 12, fpZ.ink),
      pzTxt(135, 336, '2H₂ + O₂ → 2H₂O', 12.5, fpZ.ink, 'middle', '700'),
      pzBox(240, 302, 150, 40, fpZ.white, fpZ.sep, 8),
      pzTxt(315, 318, 'Apollo register:', 12, fpZ.ink, 'middle', '700'),
      pzTxt(315, 336, 'crew drank the water', 12, fpZ.ink, 'middle', '700'),
      pzArrow(300, 352, 300, 372, fpZ.teal, 1.8),
      pzTxt(300, 388, 'product water drains out', 12.5, fpZ.ink),
      pzTxt(520, 118, 'conversion efficiency', 13.5, fpZ.ink, 'middle', '700'),
      pzRect(440, 190, 70, 190, fpZ.faint, fpZ.tealInk, 2, 4),
      pzTxt(475, 180, 'fuel cell ~70%', 12.5, fpZ.tealInk, 'middle', '700'),
      pzRect(540, 272, 70, 108, fpZ.panel2, fpZ.orange, 2, 4),
      pzTxt(575, 262, 'thermal ~40%', 12.5, fpZ.orange, 'middle', '700'),
      pzLine(430, 380, 620, 380, fpZ.ink, 1.6),
      pzTxt(520, 404, 'chemical energy → electricity directly', 12, fpZ.ink),
      pzTxt(520, 424, 'no flame, no heat engine, no Carnot cap', 12, fpZ.ink),
      pzTxt(520, 444, 'the 30-point gap is the whole argument', 12, fpZ.tealInk, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'Figure 3 walks the anatomy, and every part of it is the alkaline half-reactions wearing hardware. Hydrogen gas is fed to the left porous electrode and oxygen to the right; both electrodes are porous carbon loaded with finely divided platinum or palladium, catalysts whose job is to split the gas molecules at the surface so the electrode reaction can run at a useful rate. The electrolyte between them is a concentrated solution of NaOH. At the anode the hydrogen reacts with the hydroxide ions of the electrolyte: 2H₂ + 4OH⁻ → 4H₂O + 4e⁻ — the electrons leave through the external circuit and the water they help form drains out as the product. At the cathode the oxygen is reduced: O₂ + 2H₂O + 4e⁻ → 4OH⁻ — the oxygen consumes the electrons arriving through the circuit and hands hydroxide back to the electrolyte. The amber arrow in the middle is the cell’s quiet secret: OH⁻ is made at the cathode and consumed at the anode, so the hydroxide migrates from right to left and closes the ionic circuit. Add the halves, cancel the 4OH⁻ and the 4H₂O, and the overall reaction is the innocent-looking 2H₂ + O₂ → 2H₂O — plain water out, roughly 70% of the fuel’s energy delivered as electricity.' },
    { kind: 'para', text: 'The ledger beneath the anatomy deserves its own derivation, because it is the EMF ledger of the previous lessons doing industrial work. The cell potential is read from the O₂/H₂O couple: E° = 1.23 V, the same value Table 2.1 lists for O₂ + 4H⁺ + 4e⁻ → 2H₂O — the alkaline half-reactions above are that couple written in OH⁻, and the cell potential is a property of the couple, not of the notation. With n = 4 electrons per overall reaction, the ledger ΔrG° = −nFE°cell prices the fuel’s free energy, and the derivation below carries the multiplication through to the number this lesson owns: ΔrG° ≈ −474.3 kJ per 2 mol of hydrogen. That number is the denominator of the efficiency fraction — the most work the reaction can ever deliver — and the 70% register says the real cell gets most of the way to it.' },
    { kind: 'derivation', title: 'The fuel-cell ledger: pricing 2H₂ + O₂ → 2H₂O at the electrode level', statement: 'The O₂/H₂O couple reads E° = +1.23 V on the potential table (the O₂ + 4H⁺ + 4e⁻ → 2H₂O line); run in alkaline solution it is the same couple written in OH⁻. Price the maximum electrical work of the hydrogen fuel cell per 2 mol of H₂ consumed.', steps: [
      { label: 'Count the electrons', explanation: 'The alkaline cathode takes 4 electrons per O₂ (O₂ + 2H₂O + 4e⁻ → 4OH⁻) and the anode releases exactly 4 per 2 H₂ (2H₂ + 4OH⁻ → 4H₂O + 4e⁻); the electrons balance, so the overall reaction 2H₂ + O₂ → 2H₂O transfers n = 4 electrons per run.', formula: 'n = 4' },
      { label: 'Apply the EMF ledger', explanation: 'The ledger ΔrG° = −nFE°cell from the previous lesson prices the maximum electrical work; with F = 96487 C mol⁻¹ and the couple’s E° = 1.23 V, the per-run bill is:', formula: '\\Delta_r G^{\\circ} = -nFE^{\\circ}_{cell} = -4 \\times 96487 \\times 1.23' },
      { label: 'Multiply', explanation: '4 × 96487 = 385,948 C of charge per 2 mol H₂; carried through 1.23 V the product is 474,316 J, quoted to the register’s four figures:', formula: '\\Delta_r G^{\\circ} = -385{,}948 \\times 1.23\\ \\mathrm{J} \\approx -474.3\\ \\mathrm{kJ}' },
      { label: 'Read the verdict', explanation: 'About −474 kJ of free energy is available per 2 mol of hydrogen — and because the galvanic route bypasses the heat engine, the cell can deliver roughly 70% of the fuel’s energy as electricity, against about 40% for the best thermal plant. The 30-point gap is the Carnot toll the fuel cell never pays.', formula: '' },
    ], result: 'ΔrG° ≈ −474.3 kJ per 2 mol H₂ — the ledger behind the fuel cell’s ~70% efficiency against ~40% for combustion plants.' },
    { kind: 'callout', tone: 'historical', title: 'The Apollo register', text: 'The hydrogen–oxygen fuel cell earned its keep in the most demanding electrical system ever flown: the Apollo spacecraft. Banks of fuel cells supplied the command and service module’s power through the lunar missions, and their exhaust — pure water, condensed from the 2H₂ + O₂ → 2H₂O reaction — was collected and drunk by the crew. The register is worth remembering because it makes the chemistry tangible: a power plant so clean that its waste product was on the drinking roster. The same reaction, run the cheap way in a thermal plant, would have delivered barely half the work per kilogram of reactant and needed a cooling tower to dump the difference.' },
    { kind: 'heading', text: 'Corrosion: The Battery a Metal Builds Against Itself' },
    { kind: 'para', text: 'Rusting looks like slow chemistry — iron quietly oxidizing in damp air — but the electrochemical reading of it is sharper and far more useful: rusting is a battery that a piece of metal builds against itself. On a moist iron surface there are always slightly anodic regions and slightly cathodic regions, set by stress, impurities, grain boundaries or salt. At the anodic spot iron oxidizes exactly as it would in a battery anode: Fe(s) → Fe²⁺(aq) + 2e⁻, with the couple’s potential E°(Fe²⁺/Fe) = −0.44 V. At the cathodic spot, on the same metal a few millimetres away, dissolved oxygen is reduced in the acidic film of moisture: O₂ + 4H⁺ + 4e⁻ → 2H₂O, E° = +1.23 V. The metal itself conducts the electrons from anode to cathode, the moisture film conducts the ions — the two half-cells are short-circuited through the very object they live on. No wire, no salt bridge, no separation: the whole apparatus of a galvanic cell, collapsed onto one rusty surface.' },
    { kind: 'figure', caption: 'the corrosion spot map: an anodic spot (Fe → Fe²⁺, E° = −0.44 V) and a cathodic spot (O₂ + 4H⁺ + 4e⁻ → 2H₂O, E° = +1.23 V) share one iron surface for a short-circuited cell of E°cell = 1.67 V — the Fe²⁺ oxidizes on to rust (Fe₂O₃·xH₂O), and a sacrificial Mg block bolted to the right end offers itself as the cheaper anode.', svg: fphysZ(640, 440, 'Corrosion spot map on one iron surface with anodic Fe to Fe2plus spot at minus 0.44 volt, cathodic oxygen reduction spot at plus 1.23 volt, electron flow, rust Fe2O3 xH2O bloom, Ecell 1.67 volt verdict chip and sacrificial Mg block', [
      pzTxt(320, 24, 'corrosion: a battery the metal builds against itself', 15, fpZ.ink, 'middle', '700'),
      pzBox(420, 40, 200, 52, fpZ.panel, fpZ.sep, 8),
      pzTxt(520, 60, 'E°cell = 1.23 − (−0.44)', 12, fpZ.ink, 'middle', '700'),
      pzTxt(520, 80, '= 1.67 V — rusting is spontaneous', 12, fpZ.red, 'middle', '700'),
      pzTxt(170, 120, 'rust bloom', 12.5, fpZ.red, 'middle', '700'),
      pzTxt(170, 138, 'Fe₂O₃·xH₂O', 12.5, fpZ.red, 'middle', '700'),
      pzCircle(170, 162, 18, fpZ.panel2, fpZ.red, 2),
      pzArrow(170, 196, 170, 184, fpZ.red, 1.6),
      pzTxt(380, 120, 'O₂ + H₂O from the air', 12.5, fpZ.tealInk, 'middle', '700'),
      pzArrow(380, 130, 380, 197, fpZ.tealInk, 1.6),
      pzRect(40, 190, 560, 70, fpZ.white, fpZ.ink, 2),
      pzCircle(170, 225, 26, fpZ.panel2, fpZ.orange, 2.5),
      pzCircle(380, 225, 26, fpZ.panel, fpZ.tealInk, 2.5),
      pzTxt(275, 214, 'e⁻ flow through the metal', 12, fpZ.red, 'middle', '700'),
      pzArrow(202, 228, 348, 228, fpZ.red, 2.2),
      pzRect(545, 196, 52, 58, fpZ.panel2, fpZ.orange, 2.5, 4),
      pzTxt(571, 230, 'Mg', 14, fpZ.orange, 'middle', '700'),
      pzTxt(140, 286, 'anodic spot', 13, fpZ.orange, 'middle', '700'),
      pzTxt(140, 304, 'Fe → Fe²⁺ + 2e⁻  (E° = −0.44 V)', 12.5, fpZ.orange, 'middle', '700'),
      pzTxt(380, 286, 'cathodic spot', 13, fpZ.tealInk, 'middle', '700'),
      pzTxt(380, 304, 'O₂ + 4H⁺ + 4e⁻ → 2H₂O  (E° = +1.23 V)', 12.5, fpZ.tealInk, 'middle', '700'),
      pzTxt(570, 286, 'sacrificial Mg block', 12.5, fpZ.orange, 'middle', '700'),
      pzTxt(570, 302, 'Mg → Mg²⁺ + 2e⁻', 12, fpZ.orange, 'middle', '700'),
      pzTxt(632, 320, 'E° = −2.36 V — more active than Fe', 12, fpZ.orange, 'end'),
      pzTxt(632, 336, 'Fe is protected — Mg corrodes instead', 12, fpZ.ink, 'end'),
      pzTxt(320, 386, 'the couple runs at E°cell 1.67 V with no separation at all — anode and cathode', 12.5, fpZ.ink),
      pzTxt(320, 406, 'sit on ONE surface, and the iron itself closes the circuit', 12.5, fpZ.ink),
      pzTxt(320, 426, 'prevention: paint, Sn/Zn plating, or a sacrificial Mg/Zn block bolted on', 12, fpZ.tealInk),
    ]) },
    { kind: 'para', text: 'Figure 4 assembles the short-circuited cell, and its verdict chip carries the number that explains why prevention is a whole industry: E°cell = 1.23 − (−0.44) = 1.67 V. That is a larger cell potential than the Daniell cell’s 1.10 V — rusting is not marginal chemistry, it is a powerfully spontaneous reaction with a couple as favourable as many designed batteries. The Fe²⁺ released at the anodic spot does not stay divalent for long: dissolved oxygen oxidizes it further to Fe³⁺, and the ferric ions hydrolyze and precipitate as hydrated ferric oxide, Fe₂O₃·xH₂O — the familiar brown scale that blooms above the anodic spot in the figure. The x in the formula is the honest confession that the hydrate’s water content varies with the weather; the Fe₂O₃ core is the constant. Note where the rust forms relative to where the iron dissolves: the anode is eaten, but the rust can deposit near the cathode, which is why pitting — deep holes at anodic spots — can hollow a pipe under rust that looks like a healthy crust.' },
    { kind: 'example', title: 'Price the rusting couple: E°cell = 1.67 V', steps: ['Identify the two spots: anodic Fe → Fe²⁺ + 2e⁻ with E°(Fe²⁺/Fe) = −0.44 V; cathodic O₂ + 4H⁺ + 4e⁻ → 2H₂O with E° = +1.23 V (the Table 2.1 line).', 'Apply the ledger rule E°cell = E°cathode − E°anode, both as reduction potentials: E°cell = 1.23 − (−0.44).', 'Add: 1.23 + 0.44 = 1.67 V.', 'Verdict: with ΔG° = −nFE° this strongly negative, rusting needs no assistance — every moist patch of iron is a running cell, and only interrupting the circuit (coating, plating, sacrificial anode) can stop it.'], answer: 'E°cell = 1.67 V — the rusting couple is more spontaneous than most batteries we build on purpose.' },
    { kind: 'para', text: 'The prevention ladder is the same electrochemistry, climbed in the opposite direction, and each rung interrupts the short circuit at a different point. The lowest rung is a physical barrier: paint, grease, or polymer coatings (bisphenol-type epoxy lacquers are the modern choice) seal the surface away from the moisture film, so no electrolyte, no cell. One rung up is plating: cover the iron with a thin layer of another metal — tin for food cans, zinc for galvanized steel — and the coating either stands between iron and electrolyte or, better, participates. Zinc plating is the clever one: zinc’s couple (Zn²⁺/Zn = −0.76 V) is BELOW iron’s (−0.44 V), so if the coating is scratched, the zinc becomes the anode of the small local cell and corrodes while the exposed iron is forced to be the cathode. Tin plating has the opposite polarity (Sn²⁺/Sn ≈ −0.14 V, above iron): intact tin protects, but a scratch makes iron the anode and the can rusts faster at the scratch than bare steel would — the reason dented tin cans rust in rings.' },
    { kind: 'para', text: 'The top rung is the most elegant: do not coat the iron — hang a more active metal on it and let THAT be the anode. A block of magnesium (E°(Mg²⁺/Mg) = −2.36 V) or zinc bolted to an underground pipeline or a ship’s hull becomes the anode of every local couple on the structure: it oxidizes preferentially, Mg → Mg²⁺ + 2e⁻, floods the metal with electrons, and holds the iron below its oxidation potential so the iron’s own anodic spots go silent. The sacrificial anode corrodes instead of the object — the name is the mechanism — and it is renewed on a schedule, which is vastly cheaper than renewing the pipeline. Figure 4’s right-hand block is that bargain drawn in miniature: the Mg at −2.36 V is more active than the Fe at −0.44 V, so the couple that once rusted the iron now rusts the block, and the pipe survives. The same principle, run with an impressed external current instead of a sacrificial metal, is the basis of the anodic-protection systems that guard long pipelines; the chemistry is identical — keep the iron cathodic and it cannot corrode.' },
    { kind: 'callout', tone: 'insight', title: 'One couple, two careers', text: 'Stand back and notice what the lesson has really built: the SAME couple — O₂ + 4H⁺ + 4e⁻ → 2H₂O at +1.23 V against H₂ at 0.00 V — runs the fuel cell’s cathode AND the rust spot’s cathode. In the fuel cell we court the couple: porous catalysts, pure gases, an engineered electrolyte, 70% of the free energy harvested. In corrosion we flee it: coatings, plating, sacrificial anodes, all to stop the same 1.67 V couple from running. Electrochemistry is indifferent to our intentions — E°cell = 1.23 − (−0.44) is 1.67 V whether the electrons earn money in a spacecraft or eat a fence post — and mastery of this chapter is largely the ability to see which side of that indifference a given piece of hardware sits on.' },
    { kind: 'table', caption: 'The lesson’s five electrochemical devices in one ledger — type, electrodes, electrolyte, and the verdict that classifies each', head: ['Device', 'Type', 'Anode (−) on discharge', 'Cathode (+) on discharge', 'Electrolyte', 'Voltage & verdict'], rows: [['Dry cell (Leclanché)', 'primary', 'Zn can: Zn → Zn²⁺ + 2e⁻', 'C rod + MnO₂: MnO₂ + NH₄⁺ + e⁻ → MnO(OH) + NH₃', 'NH₄Cl + ZnCl₂ moist paste', '~1.5 V; sags as products pile up at the electrodes'], ['Mercury cell', 'primary', 'Zn(Hg): Zn(Hg) + 2OH⁻ → ZnO + H₂O + 2e⁻', 'HgO + C: HgO + H₂O + 2e⁻ → Hg + 2OH⁻', 'KOH + ZnO paste', '~1.35 V CONSTANT — no solution ion changes, Q = 1'], ['Lead storage', 'secondary', 'Pb: Pb + SO₄²⁻ → PbSO₄ + 2e⁻', 'PbO₂: PbO₂ + SO₄²⁻ + 4H⁺ + 2e⁻ → PbSO₄ + 2H₂O', '38% H₂SO₄', 'rechargeable; hydrometer reads the acid density'], ['Ni-Cd', 'secondary', 'Cd: Cd + 2OH⁻ → CdO + H₂O + 2e⁻', '2Ni(OH)₃ + 2e⁻ → 2Ni(OH)₂ + 2OH⁻', 'KOH solution', 'Cd + 2Ni(OH)₃ → CdO + 2Ni(OH)₂ + H₂O; long life, costlier'], ['H₂–O₂ fuel cell', 'flow cell (fuel fed in)', 'H₂ electrode: 2H₂ + 4OH⁻ → 4H₂O + 4e⁻', 'O₂ electrode: O₂ + 2H₂O + 4e⁻ → 4OH⁻', 'concentrated NaOH', 'E° = 1.23 V; ~70% efficient, water the only product']] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'A watch needs a cell whose voltage stays essentially constant over its whole working life. Which chemistry delivers that, and why?',
        options: ['the dry cell — its MnO₂ cathode buffers the potential as the cell discharges', 'the lead storage cell — the hydrometer keeps the acid density automatically adjusted', 'the mercury cell — its overall reaction Zn(Hg) + HgO → ZnO + Hg leaves no solution-phase concentration to change, so Q = 1 and E = E° ≈ 1.35 V throughout', 'the Ni-Cd cell — the KOH electrolyte is circulated so the OH⁻ concentration stays uniform'],
        answer: 2,
        explain: 'Constancy is a Nernst statement: the mercury cell’s overall reaction involves only the amalgam liquid and pure solids, so the reaction quotient Q is a product of unit activities, log Q = 0, and E = E° ≈ 1.35 V for the whole working life. The dry cell’s products accumulate in the paste (its voltage sags from ~1.5 V), the lead storage cell’s acid thins and thickens through every cycle, and the Ni-Cd makes no constancy claim at all.' },
      { q: 'During DISCHARGE of a lead storage battery, what happens to the electrolyte, and what does the garage hydrometer read?',
        options: ['H₂SO₄ is regenerated and the density rises — discharge recharges the acid', 'nothing measurable — H₂SO₄ acts only as a catalyst for the plate reactions', '2 mol of H₂SO₄ are consumed per cycle of Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O, so the acid thins and the hydrometer float sinks', 'water is consumed while the acid concentrates — the float climbs toward the 38% reading'],
        answer: 2,
        explain: 'Both half-reactions consume SO₄²⁻, and the overall discharge converts 2 H₂SO₄ into 2 H₂O: the dense acid literally dilutes as the battery discharges, so the hydrometer — a density float — sinks with the state of charge. Charging reverses the arithmetic and the float climbs back. The other options invert the stoichiometry or misread H₂SO₄ as a catalyst when it is a reactant.' },
      { q: 'In the alkaline hydrogen–oxygen fuel cell, which reaction runs at the CATHODE?',
        options: ['2H₂ + 4OH⁻ → 4H₂O + 4e⁻ — hydrogen oxidized at the porous Pt/Pd surface', 'Zn(Hg) + 2OH⁻ → ZnO + H₂O + 2e⁻', 'Fe → Fe²⁺ + 2e⁻', 'O₂ + 2H₂O + 4e⁻ → 4OH⁻ — oxygen reduced, hydroxide handed back to the electrolyte'],
        answer: 3,
        explain: 'The cathode is where reduction happens, and in the alkaline fuel cell the reduction is of oxygen: O₂ + 2H₂O + 4e⁻ → 4OH⁻, four electrons per O₂. The hydrogen oxidation in the first option runs at the ANODE, and the other two reactions belong to other devices entirely — the mercury cell’s anode and iron’s corrosion anode. This n = 4 cathode is what fixes the fuel-cell ledger at ΔrG° = −4F × 1.23 ≈ −474.3 kJ per 2 mol H₂.' },
      { q: 'Price the rusting couple: anodic Fe → Fe²⁺ + 2e⁻ (E° = −0.44 V) against cathodic O₂ + 4H⁺ + 4e⁻ → 2H₂O (E° = +1.23 V). What is E°cell?',
        options: ['1.67 V — 1.23 − (−0.44); rusting is strongly spontaneous', '0.79 V — the potentials subtracted with the sign of the anode mishandled', '−1.23 V — the cathode potential taken alone with a sign error', '2.36 V — the magnesium couple quoted in place of iron’s'],
        answer: 0,
        explain: 'E°cell = E°cathode − E°anode = 1.23 − (−0.44) = 1.67 V: subtracting a negative reduction potential means adding the magnitudes. The 1.67 V verdict says every moist patch of iron runs a short-circuited battery more favourable than the Daniell cell’s 1.10 V — which is why rusting needs prevention, not persuasion. Option 2 forgets that the anode enters the ledger as −0.44, and option 4 imports a metal that belongs to sacrificial protection, not to the iron couple.' },
      { q: 'A buried steel pipeline needs protection by a sacrificial anode. Which metal fits the job, and what happens to it?',
        options: ['copper (E° = +0.34 V) — it plates onto the steel and coats it against the soil', 'magnesium (E° = −2.36 V) — it becomes the anode of the couple and corrodes itself, holding the steel cathodic', 'tin (E° = −0.14 V) — it sits above iron and plates out harmlessly', 'silver (E° = +0.80 V) — too noble to corrode, so it protects the pipe indefinitely'],
        answer: 1,
        explain: 'A sacrificial anode must be MORE easily oxidized than iron, so its reduction potential must sit below −0.44 V: magnesium at −2.36 V (or zinc at −0.76 V) qualifies, oxidizes in the iron’s place, and floods the structure with electrons that silence the iron’s own anodic spots. Copper and silver sit ABOVE iron — attached, they would make the iron the anode and accelerate the rusting. Tin, also above iron, is why scratched tin cans rust in rings.' },
    ] },
    { kind: 'para', text: 'Two habits carry this lesson out of the device census and back into the examination hall. First: every voltage quoted here is a ledger reading — E°cell from a couple, E = E° − (0.059/n) log Q from its drift, ΔG° = −nFE° from its price — and the devices are just the couples wearing hardware. When a question hands you a battery you have never met, do not hunt for a memorized answer; identify the anode, identify the cathode, subtract the potentials, and ask where the products live. That four-step reflex classified every cell in this lesson and will classify any cell the paper invents. Second: the constancy question — why does one cell hold its voltage and another sag — is ALWAYS a question about Q. If the overall reaction leaves the solution untouched, the voltage is constant (mercury, 1.35 V); if products accumulate or reactants thin, the voltage walks (dry cell from 1.5 V, lead storage through its hydrometer cycle). Quote the Nernst mechanism whenever you quote the verdict, and the answer is complete.' },
    { kind: 'para', text: 'A closing word of honesty about the devices themselves, because the chemistry that makes them useful also makes some of them hazardous. The mercury cell’s immaculate constancy rides on metallic mercury and mercuric oxide — poisons — and the button cells in modern instruments have largely migrated to other chemistries for exactly that reason; the lesson keeps the mercury register because its Q = 1 argument is the cleanest teaching of the Nernst correction in the whole chapter. The Ni-Cd cell’s cadmium is a regulated heavy metal, which is why spent Ni-Cd packs are collected rather than binned. And the sacrificial anode, the most elegant trick in the prevention ladder, is not a fix but a transaction: the Mg block IS being consumed while it protects, on a schedule set by the chemistry of its own −2.36 V couple. Every device in this lesson obeys the same law the chapter opened with — you may choose which half of a redox couple runs where, but the electron arithmetic always balances, and somebody always pays it.' },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Write the electrode reactions of the dry cell and state why its voltage falls from ~1.5 V as the cell works.',
          solution: ['Anode (the zinc can): Zn(s) → Zn²⁺(aq) + 2e⁻.', 'Cathode (carbon rod in the MnO₂ paste): MnO₂(s) + NH₄⁺(aq) + e⁻ → MnO(OH)(s) + NH₃ — manganese drops from +4 to +3, one electron per Mn.', 'The cell is primary: Zn²⁺, NH₃ and MnO(OH) accumulate in the paste, so the reaction quotient Q drifts away from its fresh value as discharge proceeds.', 'Nernst: E = E° − (0.059/n) log Q — as Q grows, the subtracted term grows, and E sags below the fresh ~1.5 V; resting the cell lets products diffuse away from the interfaces and the voltage partially recovers.'],
          answer: 'Zn → Zn²⁺ + 2e⁻ and MnO₂ + NH₄⁺ + e⁻ → MnO(OH) + NH₃; the ~1.5 V sags because Q rises as the products accumulate.' },
        { q: 'Write the overall discharge reaction of the lead storage battery and state exactly what the charger does.',
          solution: ['Anode: Pb(s) + SO₄²⁻(aq) → PbSO₄(s) + 2e⁻; cathode: PbO₂(s) + SO₄²⁻(aq) + 4H⁺(aq) + 2e⁻ → PbSO₄(s) + 2H₂O(l).', 'Add with n = 2: Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O — both plates turn into PbSO₄ and 2 mol of acid are consumed per cycle.', 'The charger forces current backward: the PbSO₄ on one plate is re-reduced to Pb, the PbSO₄ on the other is re-oxidized to PbO₂, and 2 H₂O re-combine with SO₃ to restore the H₂SO₄.', 'Because every species is a solid bolted to a plate or the acid itself, nothing escapes and the cycle repeats — the definition of a secondary battery.'],
          answer: 'Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O on discharge; the charger reverses it, rebuilding Pb, PbO₂ and the acid.' },
      ] },
      { level: 'L3', questions: [
        { q: 'From the overall reaction of the lead storage battery, how many moles of H₂SO₄ are consumed per mole of Pb oxidized at the anode, and why does the hydrometer reading fall during discharge? Show the accounting.',
          solution: ['The overall reaction Pb + PbO₂ + 2H₂SO₄ → 2PbSO₄ + 2H₂O pairs 1 mol of Pb at the anode with 1 mol of PbO₂ at the cathode and consumes 2 mol of H₂SO₄ per run.', 'Split the 2: the anode half Pb + SO₄²⁻ → PbSO₄ + 2e⁻ takes one sulfate (one H₂SO₄), and the cathode half PbO₂ + SO₄²⁻ + 4H⁺ + 2e⁻ → PbSO₄ + 2H₂O takes the second sulfate plus the 4 H⁺ that the two acid molecules supplied.', 'Each consumed H₂SO₄ ends its journey as insoluble PbSO₄ bolted to a plate; the reaction also makes 2 mol of H₂O, which dilutes the remaining acid.', 'The electrolyte therefore loses dense H₂SO₄ and gains light H₂O as discharge proceeds, so its density falls and the hydrometer float sinks — the garage’s direct read-out of the state of charge.'],
          answer: '2 mol of H₂SO₄ per mol of Pb (one at each electrode); the acid thins, so the hydrometer float sinks.' },
        { q: 'Show from the half-reactions that the mercury cell’s electrolyte is a spectator, and state what the Nernst equation therefore says about its voltage through the whole discharge.',
          solution: ['Anode: Zn(Hg) + 2OH⁻ → ZnO + H₂O + 2e⁻; cathode: HgO + H₂O + 2e⁻ → Hg + 2OH⁻.', 'Add the halves: the 2 OH⁻ released at the cathode cancel the 2 OH⁻ consumed at the anode, and the H₂O made at the anode cancels the H₂O consumed at the cathode.', 'Overall: Zn(Hg) + HgO → ZnO + Hg — only pure solids and the amalgam liquid remain; no solution-phase species survives the addition.', 'Nernst: E = E° − (0.059/n) log Q, and here Q is built from unit activities alone (pure condensed phases), so Q = 1, log Q = 0, and E = E° ≈ 1.35 V for the whole working life — the constancy register.'],
          answer: 'Zn(Hg) + HgO → ZnO + Hg; Q = 1 throughout, so E = E° ≈ 1.35 V — constant.',
          figures: [{ caption: 'the mercury-cell constancy walk: the OH⁻ and H₂O cancel exactly in the overall reaction, leaving Q = 1 and E = E° ≈ 1.35 V.', svg: fphysZ(640, 344, 'Mercury cell constancy walk with anode and cathode strips cancelling OH and H2O, overall reaction Zn Hg plus HgO to ZnO plus Hg, and the Q equals 1 verdict box with constant 1.35 volt', [
            pzTxt(320, 24, 'the mercury-cell constancy walk', 15, fpZ.ink, 'middle', '700'),
            pzBox(60, 48, 520, 56, fpZ.white, fpZ.tealInk),
            pzTxt(320, 72, 'anode:  Zn(Hg) + 2OH⁻ → ZnO + H₂O + 2e⁻', 13, fpZ.tealInk, 'middle', '700'),
            pzTxt(320, 92, 'consumes 2 OH⁻, makes 1 H₂O', 12, fpZ.ink),
            pzBox(60, 116, 520, 56, fpZ.white, fpZ.orange),
            pzTxt(320, 140, 'cathode:  HgO + H₂O + 2e⁻ → Hg + 2OH⁻', 13, fpZ.orange, 'middle', '700'),
            pzTxt(320, 160, 'consumes 1 H₂O, makes 2 OH⁻', 12, fpZ.ink),
            pzBox(60, 184, 520, 52, fpZ.panel, fpZ.sep),
            pzTxt(320, 208, 'overall:  Zn(Hg) + HgO → ZnO + Hg', 13.5, fpZ.ink, 'middle', '700'),
            pzTxt(320, 226, 'only solids + the amalgam — the electrolyte cancels completely', 12, fpZ.ink),
            pzBox(60, 250, 520, 72, fpZ.white, fpZ.green),
            pzTxt(320, 274, 'Q = a(ZnO)·a(Hg) / (a(Zn(Hg))·a(HgO)) = 1  →  log Q = 0', 12.5, fpZ.ink, 'middle', '700'),
            pzTxt(320, 300, 'E = E° − (0.059/n)·0 = E° ≈ 1.35 V — constant for life', 12.5, fpZ.tealInk, 'middle', '700'),
          ]) }] },
      ] },
      { level: 'L5', questions: [
        { q: 'A scratch in a galvanized (zinc-plated) steel sheet exposes iron metal beside zinc metal under a film of moist, aerated water. Build the corrosion cell that forms, compute its E°cell, and decide what corrodes.',
          solution: ['Collect the couples: Zn²⁺/Zn = −0.76 V; Fe²⁺/Fe = −0.44 V; the aerated cathode reaction O₂ + 4H⁺ + 4e⁻ → 2H₂O at +1.23 V.', 'The more negative metal is the anode: zinc (−0.76 V) sits below iron (−0.44 V), so zinc oxidizes, Zn → Zn²⁺ + 2e⁻, and the exposed iron is forced to be the cathode.', 'Price the iron-side verdict if zinc were absent: the iron spot against the oxygen cathode runs E°cell = 1.23 − (−0.44) = 1.67 V — rusting, strongly spontaneous.', 'With zinc present the local couple Zn|Fe reads E°cell = −0.44 − (−0.76) = 0.32 V: modest but positive, and it consumes ZINC, not iron — every electron the zinc releases holds the iron cathodic.', 'Conclusion: the scratch rusts nothing; the zinc around it corrodes sacrificially until it is consumed — the mechanism of galvanization.'],
          answer: 'Zn is the anode (−0.76 V below Fe’s −0.44 V); Zn|Fe runs at 0.32 V and the oxygen couple at 1.67 V — zinc corrodes, the iron is protected.',
          figures: [{ caption: 'the corrosion ledger strip: the two reduction potentials seated on one axis, subtracted by the ledger rule into the 1.67 V verdict.', svg: fphysZ(640, 320, 'Corrosion ledger strip with cathode oxygen couple at plus 1.23 volt and anode iron couple at minus 0.44 volt on one axis, subtraction arrow and verdict chip 1.67 volt rusting spontaneous', [
            pzTxt(320, 24, 'the corrosion ledger: 1.67 V straight off the potential table', 15, fpZ.ink, 'middle', '700'),
            pzTxt(420, 130, 'cathode', 13, fpZ.tealInk, 'middle', '700'),
            pzTxt(420, 150, 'O₂ + 4H⁺ + 4e⁻ → 2H₂O', 12, fpZ.tealInk),
            pzCircle(420, 172, 9, fpZ.panel, fpZ.tealInk, 2),
            pzTxt(420, 196, '+1.23 V', 12.5, fpZ.tealInk, 'middle', '700'),
            pzTxt(160, 130, 'anode', 13, fpZ.orange, 'middle', '700'),
            pzTxt(160, 150, 'Fe → Fe²⁺ + 2e⁻', 12, fpZ.orange),
            pzCircle(160, 172, 9, fpZ.panel2, fpZ.orange, 2),
            pzTxt(160, 196, '−0.44 V', 12.5, fpZ.orange, 'middle', '700'),
            pzLine(100, 172, 540, 172, fpZ.ink, 1.6),
            pzArrow(408, 222, 184, 222, fpZ.red, 2),
            pzTxt(296, 244, 'E°cell = E°cathode − E°anode', 12.5, fpZ.red, 'middle', '700'),
            pzBox(150, 258, 340, 50, fpZ.panel, fpZ.sep),
            pzTxt(320, 280, 'E°cell = 1.23 − (−0.44)', 13, fpZ.ink, 'middle', '700'),
            pzTxt(320, 298, '= 1.67 V — rusting is spontaneous', 12.5, fpZ.red, 'middle', '700'),
          ]) }] },
        { q: 'The full fuel-cell ledger, end to end. (a) Count n for the alkaline hydrogen–oxygen cell. (b) Compute ΔrG° per 2 mol of H₂ at E° = 1.23 V with F = 96487 C mol⁻¹. (c) Compute the electrical work the cell actually delivers at ~70% efficiency, and state in one sentence why the thermal route cannot be judged on ΔG alone.',
          solution: ['(a) Cathode O₂ + 2H₂O + 4e⁻ → 4OH⁻; anode 2H₂ + 4OH⁻ → 4H₂O + 4e⁻; add and cancel to 2H₂ + O₂ → 2H₂O — the run transfers n = 4 electrons.', '(b) Ledger: ΔrG° = −nFE° = −4 × 96487 × 1.23 J; 4 × 96487 = 385,948 C, and 385,948 × 1.23 = 474,316 J.', '(b) continued: ΔrG° ≈ −474.3 kJ per 2 mol H₂ — the free energy the couple offers as electrical work.', '(c) At ~70% efficiency the deliverable work is 0.70 × 474.3 ≈ 332 kJ per 2 mol H₂ — the direct galvanic route, no flame anywhere.', '(d) The thermal route must burn the fuel to heat and pass through a heat engine, so its ceiling is set by the Carnot limit (about 40% in practice), not by ΔG — it can never be compared cell-to-cell without paying that toll first.'],
          answer: 'n = 4; ΔrG° ≈ −474.3 kJ per 2 mol H₂; at ~70% the cell delivers ≈ 332 kJ as electricity — the thermal route is Carnot-capped near 40% of the fuel’s energy.' },
      ] },
    ] },
  ],
}



export const chapter5: Chapter = {
  number: 5,
  slug: 'electrochemistry',
  title: 'Electrochemistry (the fold)',
  summary:
    'Electrochemistry in full — the galvanic cell’s architecture with the SHE ladder; the EMF ledger priced three ways (volts, Gibbs energy, equilibrium decades); the Nernst equation applied across the registers; conductance with Kohlrausch’s law and Faraday’s electrolysis ledgers; and the batteries, fuel cells and corrosion that close the fold.',
  status: 'complete',
  lessons: [lessonFphys501, lessonFphys502, lessonFphys503, lessonFphys504, lessonFphys505],
}
