import type { Chapter, Lesson } from '../../../types'

/**
 * Physical Chemistry — chapter 6 "Chemical Kinetics (the fold)"
 * (CLOSED COMPLETE by the CHEMISTRY LANE RUN 22, 2026-12-18 — the 05:35 IST
 * fire; the ground + seat 6.1 banked by RUN 20's open bank (2026-12-17),
 * seats 6.2/6.5/6.6 landed through the agent waves and seats 6.3/6.4/6.7
 * written orchestrator-side from the banked SPEC_CORE by RUN 21 after the
 * empty-death wall (the deferral ladder), every lesson staged-written then
 * engine-gated; assembly + book swap + the full gate battery this run.
 * Helper families A–G disjoint; pin_check_fphys6.py 64/64 pre-prose.)
 *
 * The seven seats: 6.1 'The Rate-Law Census' (6,342 words; the initial-rates
 * method — the OpenStax Ex 12.4 k = 2.20e7 register, the ratio method m = 2,
 * n = 1 with k = 3.0, the rate-constant units census by overall order, the
 * isolation method); 6.2 'Integrated Equations' (6,183 words; the
 * zero/first/second integrated laws with the half-life census t1/2 = 0.693/k
 * first-order, the 14C dating register t1/2 = 5730 y, the strong/weak shape
 * reading of the decay plots); 6.3 'Zeroth, First and the Reverse Problems'
 * (6,022 words; the zero-order NH3-on-tungsten 1.3e-6 register with the 17.95
 * and 34.6 min ladder, the 14C 1844-y identity, the 0.0614 slope and the
 * 0.1353 M half-reads, the reverse-problem toolkit); 6.4 'Pseudo-First Order:
 * Inverting Cane Sugar' (6,045 words; the polarimeter register k' = 0.231
 * h^-1 from t1/2 = 3.00 h, the 0.1575 reading at 8 h, the -19.85 degrees
 * full-inversion fold from (52.7 - 92.4)/2, the ester window 4.667e-3 and the
 * unfold k = k'/[H2O] = 4.16e-3); 6.5 'Arrhenius's Activation' (6,147 words; the Arrhenius parameters from two-temperature
 * ladders, the Ea/RT slope census, the collision-theory steric factor, the
 * catalysis lift 17.9x at 500 K and 123x at 300 K from Ea 12000/88000
 * contrasts); 6.6 'The Steady-State Approximation and Chain Reactions'
 * (6,861 words; the d[I]/dt = 0 engine, the H2 + Br2 register, the Rice-
 * Herzfeld ladder, the explosion limits read from the steady-state walls);
 * 6.7 'Catalysis: Homogeneous, Heterogeneous and Enzymatic' (6,162 words;
 * Ea 26 -> 14 kJ from plateau 6 / peaks 32 / 20, the NO-ozone cycle with
 * Montreal 1987 + Nobel 1995, the adsorption -> activation -> reaction ->
 * desorption register, the MnO2/Haber-Fe/V2O5/Pt census, the enzyme
 * lock-and-key preview cross-referenced to the biochemistry book).
 *
 * Rasters: 7 AI-generated scenes (instrument (b)) under
 * /figures/physical-chemistry/, all through the double NO-WATERMARK GATE
 * (native + corner composites + the vision strict sweep, the RUN 20/21
 * provenance in SOURCE_LOG.md).
 *
 * Laws carried: KaTeX dollar law (all math in $...$, SVG text carries none),
 * the caret law (^ only inside $...$), the TeX-escape law (doubled backslashes),
 * amendment-16 SVG label law (labels >= 12px, badges >= 10.5 dark-on-light-disc,
 * crossed-circle chips BESIDE text, never through it), no-leak law (the folded
 * pool lines never named), the honesty law (every number pinned or trivially
 * derivable — pin_check_fphys6.py 64/64).
 */


// Seat 6.1 · 'The Rate-Law Census' · helper family A (fpA / fpA2 / fphysA / pa*)
// — names disjoint from every sibling seat's helpers (B owns pb*, C owns pc*,
//   D–G own pd–pg*; ch.4 used O–U, ch.5 used V–Z), per the chapter contract.

const fpA = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fpA2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphysA = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
const paTxt = (x: number, y: number, s: string, size = 13, color = fpA.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fpA2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const paLine = (x1: number, y1: number, x2: number, y2: number, color = fpA.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const paBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const paCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const paArrow = (x1: number, y1: number, x2: number, y2: number, color = fpA.ink, w = 1.8, dash = ''): string =>
  paLine(x1, y1, x2, y2, color, w, dash) + paCircle(x2, y2, 3.5, color)
const paDot = (cx: number, cy: number, fill = fpA.orange): string => paCircle(cx, cy, 4.5, fill)

/* Figure 1 geometry — the rate-census anatomy: a [C₄H₉Cl] decay curve over 800 s
 * (nine NCERT Table 3.1 stations), two amber average-rate chords (0–50 s at
 * 1.90×10⁻⁴ and 700–800 s at 0.4×10⁻⁴) and one dashed teal tangent at 600 s
 * reading 5.12×10⁻⁵; labels sit above the high end, below the tangent, and
 * below the final chord — no line passes through any label box. */

/* Figure 2 geometry — the order ladder: one vertical axis rising from n = 0
 * (y = 320) to n = 3 (y = 110), four rungs each carrying the units of k on the
 * right at its own baseline plus a small amber example row 22 px below; the
 * NCERT Ex 3.4 backwards read seats in a bordered box clear of the ladder. */

/* Figure 3 geometry — the NO+O₃ initial-rates data map: two boxed panels over a
 * shared 2.6×10⁵ px-per-rate scale; left panel sweeps [O₃] at fixed [NO] (bars
 * 17/34/51 px), right panel sweeps [NO] at fixed [O₃] (bars 51/103/154 px);
 * ×2/×3 arrows live in the gaps between bars, captions under the baselines,
 * one shared verdict box under both panels. */

/* Figure 4 geometry — the order-vs-molecularity mirror: two equal panels with
 * six census rows each (order left, molecularity right), a centre 'the bridge'
 * chip fed by two short arrows, and the rate-determining-step verdict below. */

/* Solution figure S1 geometry — the k-census computation walk: two ledger boxes
 * (trial 1 and trial 5 divisions with their denominators worked out) feeding a
 * teal verdict box at k = 2.20×10⁷ L mol⁻¹s⁻¹, one trust note underneath. */

/* Solution figure S2 geometry — the ratio-method decision walk: a data strip on
 * top (three trials verbatim), two sweep boxes (Cl₂ ratio 1.5 = 1.5¹, NO ratio
 * 2.25 = 1.5²), then the assembled law and k = 3.0 mol⁻²L²s⁻¹ in one box. */


// Seat 6.2 · 'Integrated Equations' · helper family B (fpB / fpB2 / fphysB / pb*)
// — names disjoint from every sibling seat's helpers (A owns pa*, C–G own pc–pg*;
//   ch.4 used O–U, ch.5 used V–Z), per the chapter contract.

const fpB = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fpB2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphysB = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
const pbTxt = (x: number, y: number, s: string, size = 13, color = fpB.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fpB2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pbLine = (x1: number, y1: number, x2: number, y2: number, color = fpB.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pbBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pbCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pbArrow = (x1: number, y1: number, x2: number, y2: number, color = fpB.ink, w = 1.8, dash = ''): string =>
  pbLine(x1, y1, x2, y2, color, w, dash) + pbCircle(x2, y2, 3.5, color)
const pbDot = (cx: number, cy: number, fill = fpB.orange): string => pbCircle(cx, cy, 4.5, fill)

/* Figure 1 geometry — the first-order decay curve with t½ rungs: the N₂O₅
 * register at 318 K, [R]₀ = 1.24×10⁻² falling on the exponential
 * [R] = [R]₀ exp(−kt) with k = 0.0304 min⁻¹ (t½ = 22.8 min). Five rung
 * stations (1.24 → 0.62 → 0.31 → 0.155 → 0.0775) sit on dotted guides to the
 * time axis; the 60-min teal station at 0.20×10⁻² is NOT a rung (2.63
 * half-lives) and is labelled clear of the curve; the legend box lives in the
 * empty upper-right quadrant. No line passes through any label. */

/* Figure 2 geometry — the three integrated-law panels: three boxed frames
 * (200 px wide) on one baseline row, each with mini axes: [A] vs t curving
 * down (no verdict alone), ln[A] vs t a falling straight line (slope −k →
 * first order), 1/[A] vs t a rising straight line (slope +k → second order);
 * verdict rows sit under each box, one shared rule line at the bottom. */

/* Figure 3 geometry — the half-life ladder: one vertical axis with four rungs
 * from 75.3 s (cyclobutane) through 60 min (SO₂Cl₂) and 6 h (H₂O₂) to
 * 1.26×10¹³ s (Ex 3.7); each rung carries its t½ value above the line and its
 * register with k below it; the 0.693/k verdict box sits under the axis foot. */

/* Figure 4 geometry — the 99.9% staircase: percent decomposed against
 * half-lives 0–10 on one axis, amber steps at 50/75/87.5/93.8/96.9/98.4/99.2/
 * 99.6/99.8/99.9, labels above the early steps and the final teal 10-t½ label
 * clear of the flattening tail; the 6.909/k ÷ 0.693/k verdict runs underneath. */

/* Solution figure S1 geometry — the Example 3.5 computation walk: one data
 * ledger box (ratio 1.24/0.20 = 6.2, log 0.7924, 2.303/60 = 0.03838 min⁻¹),
 * one multiplication box landing k = 0.0304 min⁻¹, one teal verdict box with
 * the s⁻¹ costume and t½ = 22.8 min, one method note underneath. */

/* Solution figure S2 geometry — the butadiene 1/[A] construction: one frame
 * box (reciprocal law, 1/0.200 = 5.00, accumulation 0.576), one sum box
 * (5.576 ≈ 5.58 → invert), one teal verdict box ([A]t = 0.179, t½ = 86.8 min
 * and the doubling warning), one signature note underneath. */


// Seat 6.3 · 'Zeroth, First and the Reverse Problems' · helper family C (fpC / fpC2 / fphysC / pc*)
// — names disjoint from every sibling seat's helpers (A/B own pa*/pb*, D–G own pd–pg*;
//   ch.4 used O–U, ch.5 used V–Z), per the chapter contract.

const fpC = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fpC2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphysC = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
const pcTxt = (x: number, y: number, s: string, size = 13, color = fpC.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fpC2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pcLine = (x1: number, y1: number, x2: number, y2: number, color = fpC.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pcBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pcCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pcArrow = (x1: number, y1: number, x2: number, y2: number, color = fpC.ink, w = 1.8, dash = ''): string =>
  pcLine(x1, y1, x2, y2, color, w, dash) + pcCircle(x2, y2, 3.5, color)
const pcDot = (cx: number, cy: number, fill = fpC.orange): string => pcCircle(cx, cy, 4.5, fill)

/* Figure 1 geometry — the zero-order NH₃-on-tungsten line: [NH₃] falls from
 * 0.0028 M at a constant slope of 1.3×10⁻⁶ mol L⁻¹s⁻¹, so the plot is one
 * straight line hitting zero at t = 2154 s. Axes: t 0→2400 s maps to x 90→650
 * (0.2333 px per s); [NH₃] 0→0.0030 M maps to y 340→60 (93,333 px per M).
 * Points: (0, 0.0028) → (x 90, y 78.7); (1000, 0.0015) → (x 323, y 200);
 * (2154, 0) → (x 593, y 340); the t½ rung 17.95 min = 1077 s → x 341, and the
 * 34.6 min mark = 2077 s → x 575 at [NH₃] = 0.0001 M (y 329). Labels above the
 * line start, below the t½ rung, and right of the zero crossing — no line
 * passes through any label box. */

/* Figure 2 geometry — the first-versus-second mirror: two equal panels. Left
 * panel plots ln([A]/M) against t for a first-order register (k = 2.0×10⁻² s⁻¹,
 * the line from (0, 0) to (100, −2), drawn as the straight falling teal line);
 * right panel plots 1/[A] against t for the second-order HI register (100 →
 * 481 L mol⁻¹ over 6200 s, straight rising amber line, slope 0.0614 L mol⁻¹s⁻¹).
 * Each panel carries its own verdict chip: 'straight → this order'. */

/* Figure 3 geometry — the reverse-problem decision tree: a data-table box on
 * top feeds two test boxes (ln[A] plot, 1/[A] plot), each with a straight/not
 * fork, converging on an order-verdict box, then a k box, then a predict box.
 * Vertical spine at x 340; boxes 250-320 px wide; arrows 22-26 px; all labels
 * inside their boxes with 14 px clearance. */

/* Figure 4 geometry — the radiocarbon walk: a horizontal time ruler 0→6000 y
 * (x 80→640, 0.0933 px per y) with the 5730 y half-life tick, an amber bracket
 * from 0 to 1844 y (the sample's age, x 80→252) carrying the 80% census note,
 * and a falling curve inset (fraction 1.0 → 0.8 over the bracket, computed
 * from 0.8 = e^(−0.693·1844/5730)); labels above the ruler, below the bracket. */

/* Solution figure S1 geometry — the NH₃/W computation walk: a data strip
 * (0.0028 → 0.0015 M over 1000 s), a k box ((0.0028−0.0015)÷1000 = 1.3×10⁻⁶),
 * a t½ box ([A]₀÷2k = 0.0014÷1.3×10⁻⁶ = 1077 s = 17.95 min) and a teal verdict
 * strip, stacked 54-62 px apart with arrows between. */

/* Solution figure S2 geometry — the Ex 3.19 walk: box 1 the register (30%
 * decomposed in 40 min), box 2 the k computation (2.303÷40 × log(1/0.70) =
 * 0.008922 min⁻¹), box 3 the t½ (0.693÷0.008922 = 77.7 min), verdict strip. */


// Seat 6.4 · 'Pseudo-First Order: Inverting Cane Sugar' · helper family D (fpD / fpD2 / fphysD / pd*)
// — names disjoint from every sibling seat's helpers (A-C own pa*-pc*, E-G own pe*-pg*;
//   ch.4 used O–U, ch.5 used V–Z), per the chapter contract.

const fpD = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fpD2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphysD = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
const pdTxt = (x: number, y: number, s: string, size = 13, color = fpD.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fpD2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pdLine = (x1: number, y1: number, x2: number, y2: number, color = fpD.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pdBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pdCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pdArrow = (x1: number, y1: number, x2: number, y2: number, color = fpD.ink, w = 1.8, dash = ''): string =>
  pdLine(x1, y1, x2, y2, color, w, dash) + pdCircle(x2, y2, 3.5, color)
const pdDot = (cx: number, cy: number, fill = fpD.orange): string => pdCircle(cx, cy, 4.5, fill)

/* Figure 1 geometry — the polarimetry register: rotation falls from +66.5 deg
 * (pure sucrose) toward the full-inversion plateau -19.85 deg. Rotation(t) =
 * -19.85 + 86.35 × exp(−0.231 t). Points (t h, rot deg): (0, 66.5), (1, 48.7),
 * (2, 34.5), (3, 23.3 = the t½ station), (4, 14.4), (5, 7.4), (6, 1.7),
 * (8, -6.25 = the 0.1575 census station), (10, -11.3), (12, -14.4). Axes:
 * t 0→12 h maps to x 90→630 (45 px per h); rotation -20→+70 deg maps to
 * y 340→80 (3.714 px per deg, zero line at y = 233.4). The zero crossing sits
 * at t = 6.07 h; labels above the start, below the plateau, right of the
 * 8 h station — no curve passes through any label box. */

/* Figure 2 geometry — the water-shadow diagram: two equal panels. Left panel
 * ('the true law'): rate = k[sucrose][H₂O] with BOTH census arrows moving — a
 * 2-D field drawn as two crossing sliders. Right panel ('the pseudo law'):
 * [H₂O] pinned at 55.5 M by a heavy amber clamp icon, only the sucrose slider
 * moves, and the folded constant k′ = k[H₂O] sits in a bordered verdict box.
 * A centre arrow carries the fold note. */

/* Figure 3 geometry — the half-life decay walk: census fraction (of the
 * starting sucrose) against t with the first-order rungs at 3.00 h (0.5),
 * 6.00 h (0.25), 9.00 h (0.125) and the 8 h census station at 0.1575 marked
 * between the second and third rungs. Axes: t 0→12 h maps to x 90→630;
 * fraction 0→1 maps to y 340→80. Points: (0, 1.0), (3, 0.5), (6, 0.25),
 * (8, 0.1575), (9, 0.125), (12, 0.0625). */

/* Figure 4 geometry — the ester hydrolysis ledger: a titration ledger strip on
 * top (three 30-second stations 0.55 / 0.31 / 0.17 mol L⁻¹ with halving
 * arrows), a window-rate box under the middle window ((0.31 − 0.17) ÷ 30 =
 * 4.667×10⁻³ mol L⁻¹s⁻¹), and a verdict strip: roughly halving census per
 * window → the pseudo-first-order fingerprint. */

/* Solution figure S1 geometry — the inversion fraction walk: box 1 the law
 * (fraction = exp(−k′t)), box 2 the exponent (0.231 × 8 = 1.848), box 3 the
 * census (exp(−1.848) = 0.1575), box 4 the rotation read (−19.85 + 86.35 ×
 * 0.1575 = −6.25 deg), teal verdict strip. */

/* Solution figure S2 geometry — the ester-k construction: box 1 the pseudo
 * constant (k′ = 0.231 h⁻¹), box 2 the pinned water census ([H₂O] = 55.5 mol
 * L⁻¹), box 3 the unfold division (k = k′/[H₂O] = 0.231/55.5 = 4.16×10⁻³ L
 * mol⁻¹h⁻¹), teal verdict strip. */


// Seat 6.5 · 'Arrhenius's Activation' · helper family E (fpE / fpE2 / fphysE / pe*)
// — names disjoint from every sibling seat's helpers (A owns pa*, B owns pb*,
//   C owns pc*, D owns pd*, F owns pf*, G owns pg*; ch.4 used O–U, ch.5 used V–Z),
//   per the chapter contract.

const fpE = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fpE2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphysE = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
const peTxt = (x: number, y: number, s: string, size = 13, color = fpE.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fpE2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const peLine = (x1: number, y1: number, x2: number, y2: number, color = fpE.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const peBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const peCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const peArrow = (x1: number, y1: number, x2: number, y2: number, color = fpE.ink, w = 1.8, dash = ''): string =>
  peLine(x1, y1, x2, y2, color, w, dash) + peCircle(x2, y2, 3.5, color)
const peDot = (cx: number, cy: number, fill = fpE.orange): string => peCircle(cx, cy, 4.5, fill)

/* Figure 1 geometry — the ln k vs 1/T line for the Ex 3.9 register: x axis runs
 * 1.2→2.2 ×10⁻³ K⁻¹ (90→630 px), y axis ln k from −4.6 to +0.5 (320→60 px);
 * the two NCERT points (2.000, −3.912) and (1.429, −2.659) sit at (522, 285)
 * and (213, 221); the line through them is drawn 90→630, the slope triangle
 * spans 1.6→2.0 ×10⁻³ (Δln k = −0.877, Δ(1/T) = 4.0×10⁻⁴), and the slope and
 * intercept read-out boxes sit in the clear top band — no element crosses a box. */

/* Figure 2 geometry — the Arrhenius anatomy: one equation strip on top, four
 * annotation panels in a 2×2 grid (A and the exponential on the top row, Ea and
 * T on the bottom row), short arrows strip→top-row and top-row→bottom-row at
 * x = 186 and x = 494; every panel carries its own register line. */

/* Figure 3 geometry — the Boltzmann fraction walk: three log-scale bars on one
 * baseline (heights 272/164/23 px for 0.012, 6.2×10⁻¹⁰, 1.471×10⁻¹⁹), station
 * captions and one-in-N sublabels beneath each bar, a teal takeaway line at the
 * foot. */

/* Figure 4 geometry — the temperature-coefficient map: two register panels on
 * top (doubling 298→308, quadrupling 293→313), a shared verdict strip between
 * them and the ladder, and the NCERT N₂O₅ patience ladder beneath (10 days →
 * 5 h → 12 min) as three boxes joined by arrows. */

/* Solution figure S1 geometry — the Ex 3.9 computation walk: three ledger boxes
 * (ratio/geometry, barrier, e-term/A) feeding a teal verdict box, one trust
 * note underneath. */

/* Solution figure S2 geometry — the Ex 3.10 prediction walk: three ledger boxes
 * (known station, barrier+geometry, increment) feeding a teal verdict box, one
 * direction note underneath. */


// Seat 6.6 · 'The Steady-State Approximation and Chain Reactions' · helper family F
// (fpF / fpF2 / fphysF / pf*) — names disjoint from every sibling seat's helpers
// (A owns pa*, B owns pb*, C owns pc*, D–G own pd–pg*; ch.4 used O–U, ch.5 used V–Z),
// per the chapter contract.

const fpF = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fpF2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphysF = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
const pfTxt = (x: number, y: number, s: string, size = 13, color = fpF.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fpF2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pfLine = (x1: number, y1: number, x2: number, y2: number, color = fpF.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pfBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pfCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pfArrow = (x1: number, y1: number, x2: number, y2: number, color = fpF.ink, w = 1.8, dash = ''): string =>
  pfLine(x1, y1, x2, y2, color, w, dash) + pfCircle(x2, y2, 3.5, color)
const pfDot = (cx: number, cy: number, fill = fpF.orange): string => pfCircle(cx, cy, 4.5, fill)

/* Figure 1 geometry — the mechanism swap: two equal panels flanking a dashed red
 * temperature wall at x = 340 carrying a '225 °C' chip; left panel (below the
 * wall) lists the two-step NO₃ route with the slow tollbooch tagged amber and
 * lands rate = k[NO₂]² in a teal verdict box; right panel (above the wall) lists
 * the single bimolecular collision and lands rate = k[NO₂][CO] in an orange
 * verdict box; one takeaway strip under both panels — no line crosses a label. */

/* Figure 2 geometry — the H₂ + Br₂ chain cycle: two carrier pools (Br· teal
 * circle at 190,240; H· orange circle at 490,240), the two propagation legs as
 * solid arrows circling between them (top leg Br· + H₂, bottom leg H· + Br₂)
 * with a '2 HBr / turn' chip inside the loop, initiation entering from the top
 * left with a solid amber arrow, termination leaving to the top right and
 * inhibition to the bottom right on dashed arrows — four boxed station classes
 * at the corners, one takeaway strip at the bottom left. */

/* Figure 3 geometry — the steady-state ledger: formation box (credits) on the
 * left with three inflow lines (IO⁻, NOCl₂, Br· pool), consumption box (debits)
 * on the right with three outflow lines, a 'balance ≈ 0' chip bridging them,
 * and the elimination move — solve for [I], substitute into the slow step — in
 * a teal strip underneath, one honesty note at the foot. */

/* Figure 4 geometry — the H₂O₂/I⁻ intermediate walk: three stations left to
 * right (slow tollbooth → IO⁻ hovering chip → fast return step) joined by two
 * arrows, a dashed green return loop carrying I⁻ from the far station back to
 * the first, the solved SSA balance and the substituted law in a teal strip,
 * and a white note box on the intermediate's invisibility. */

/* Solution figure S1 geometry — the chain-cycle walk: five boxed steps stacked
 * with tiny connecting arrows, one station class per box (initiation, the two
 * propagation legs, inhibition, termination) in class-coded colors, and a chain
 * length note at the foot. */

/* Solution figure S2 geometry — the pre-equilibrium construction: a mechanism
 * data strip on top, three construction boxes (balance the fast pair, write the
 * slow step, substitute and absorb), and a teal verdict box landing
 * rate = (k₂k₁/k₋₁)[NO]²[Cl₂] = k[NO]²[Cl₂] against the measured register. */


// Seat 6.7 · 'Catalysis: Homogeneous, Heterogeneous and Enzymatic' · helper family G
// (fpG / fpG2 / fphysG / pg*) — names disjoint from every sibling seat's helpers
// (A–F own pa*–pf*; ch.4 used O–U, ch.5 used V–Z), per the chapter contract.

const fpG = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fpG2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphysG = (w: number, h: number, aria: string, inner: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${Array.isArray(inner) ? inner.join('') : inner}</svg>`
const pgTxt = (x: number, y: number, s: string, size = 13, color = fpG.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fpG2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pgLine = (x1: number, y1: number, x2: number, y2: number, color = fpG.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pgBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pgCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pgArrow = (x1: number, y1: number, x2: number, y2: number, color = fpG.ink, w = 1.8, dash = ''): string =>
  pgLine(x1, y1, x2, y2, color, w, dash) + pgCircle(x2, y2, 3.5, color)
const pgDot = (cx: number, cy: number, fill = fpG.orange): string => pgCircle(cx, cy, 4.5, fill)

/* Figure 1 geometry — the Ea-lowering diagram: an energy axis (kJ) on the left,
 * a common reactant plateau at 6 kJ and product plateau at 2 kJ below it, the
 * uncatalyzed pathway peaking at 32 kJ (barrier 32 − 6 = 26 kJ, tall red
 * hump), the catalyzed pathway peaking at 20 kJ (barrier 20 − 6 = 14 kJ, low
 * teal hump), and a dashed ΔH bracket between the two plateaus — identical
 * with and without the catalyst. Axes: energy 0→40 kJ maps to y 340→60
 * (7 px per kJ); the two humps are drawn as smooth curves through their peaks
 * at x 300 and x 480. Labels sit above each peak and beside each plateau. */

/* Figure 2 geometry — the homogeneous NO-ozone cycle: two boxed reaction
 * stations on a loop (left: NO + O₃ → NO₂ + O₂; right: NO₂ + O → NO + O₂),
 * arrows carrying 'NO regenerated' around the loop, a centre chip reading
 * 'net: O₃ + O → 2 O₂', and the Montreal/Nobel note strip underneath. */

/* Figure 3 geometry — the heterogeneous four-step surface register: a surface
 * strip along the bottom with four stations left to right (adsorption, activation,
 * reaction, desorption), gas-phase molecules above, arrows hopping station to
 * station, and a small 'Pt' chip on the surface strip. */

/* Figure 4 geometry — the enzyme lock-and-key anatomy: a substrate block with
 * a protruding key-tab approaching an enzyme pocket drawn to receive it, an
 * 'ES complex' chip where they meet, arrow to a 'products + enzyme released'
 * box — the enzyme drawn unchanged before and after, the specificity note
 * underneath. */

/* Solution figure S1 geometry — the Boltzmann-lift walk: box 1 the two barriers
 * (26 kJ and 14 kJ), box 2 the fraction ratio (exp(−14000/RT) ÷ exp(−26000/RT)),
 * box 3 the exponent merge (exp(12000/RT) at 500 K → exp(2.89)), box 4 the lift
 * ×17.9, teal verdict strip. */

/* Solution figure S2 geometry — the catalytic-converter walk: a converter box
 * labeled Pt/Pd/Rh, two reaction lanes through it (lane 1: 2 CO + 2 NO →
 * 2 CO₂ + N₂ on Rh; lane 2: hydrocarbons + O₂ → CO₂ + H₂O on Pt/Pd), and a
 * tail note: the same exhaust, the cleaner census — and both lanes run on the same four-step surface dance, one box of precious metal doing two jobs at once. */

export const lessonFphys601: Lesson = {
  id: 'pchem-rate-law-census',
  number: '6.1',
  title: 'The Rate-Law Census',
  concepts: ['average and instantaneous rate', 'stoichiometric averaging of rates', 'the rate law and its orders', 'the method of initial rates', 'the ratio and log method', 'units of the rate constant', 'order versus molecularity', 'the rate-determining step'],
  objectives: [
    'Define the rate of a reaction three ways — average over an interval, instantaneous at an instant, and stoichiometrically averaged over the species — and convert the N₂O₅ register between minute, hour and second units without a slip.',
    'Write the rate law rate = k[A]x[B]y, explain why the exponents are measured and never inferred from stoichiometry, and assemble overall orders including zero and fractional ones such as the 2.5-order census.',
    'Work the method of initial rates end to end: sweep one census at a time, form rate ratios, land the orders by inspection or by the ratio/log method, and price k from any trial — the Ex 12.4 walk to k = 2.20×10⁷ L mol⁻¹s⁻¹ is the model.',
    'Read the units of k backwards as an order detector — s⁻¹ means first order, L mol⁻¹s⁻¹ means second — by deriving the general units law Lⁿ⁻¹ mol¹⁻ⁿ s⁻¹ from k = rate ÷ concentrationⁿ.',
    'Keep order and molecularity in two separate columns: order experimental, zero and fractional allowed; molecularity theoretical, never zero, never fractional — and connect them only through the rate-determining step.',
  ],
  prerequisites: ['pchem-le-chatelier-priced', 'pchem-constant-arithmetic'],
  sources: ['ncert-class12-chem-kinetics', 'openstax-chemistry-2e'],
  blocks: [
    { kind: 'heading', text: 'One Reaction, Many Rates' },
    { kind: 'para', text: 'The prerequisite lessons settled what a reaction is worth — the equilibrium constant priced by the Gibbs ledger, the census shifts that Le Chatelier’s principle predicts when a stock is taxed. All of that is the thermodynamics of the finish line. This chapter opens the fold on a different question entirely: the race itself. Thermodynamics says the hydrogen-oxygen mixture will become water; it says nothing about the fact that the mixture waits patiently for a spark. Kinetics is the science of that waiting — of how fast the census turns over, and of what decides the speed. The chapter’s first job is the census itself: before any theory of speed can be built, the subject had to agree on how speed is even MEASURED, and the agreement is more subtle than it looks. A reaction consumes reactants and forms products, so the natural first draft of a rate is a concentration change per time — Δ[R]/Δt for a reactant R, with the minus sign restoring a positive number, or +Δ[P]/Δt for a product P, with the sign already honest. The units are concentration per time: mol L⁻¹s⁻¹, or mol L⁻¹min⁻¹ when the run is slow.' },
    { kind: 'para', text: 'The subtlety arrives the moment the measurement is actually made, and the NCERT’s opening register shows it plainly. Hydrolysis of butyl chloride, C₄H₉Cl + H₂O → C₄H₉OH + HCl, is followed by titration over 800 seconds; the ester-side census falls from 0.100 to 0.017 mol L⁻¹. The average rate over the FIRST interval, 0–50 s, comes out at 1.90×10⁻⁴ mol L⁻¹s⁻¹. Over the interval 50–100 s it is 1.70×10⁻⁴; over 100–150 s, 1.58×10⁻⁴; over 150–200 s, 1.40×10⁻⁴; the fall continues interval by interval — 1.22×10⁻⁴, 1.10×10⁻⁴, 1.04×10⁻⁴ — until the final tabulated interval, 700–800 s, delivers just 0.4×10⁻⁴ mol L⁻¹s⁻¹. One reaction, and eight different average rates. The rate is not a constant of the reaction; it tracks the census. As the butyl chloride drains, the run slows, because the speed of a molecular race depends on how many runners are still on the track. That single table is the whole motivation for everything this lesson builds: a rate worth quoting must say WHICH interval it averages, or better, abandon intervals altogether.' },
    { kind: 'figure', caption: 'the rate-census anatomy for the butyl-chloride register: nine NCERT Table 3.1 stations on one decay curve, two average-rate chords (1.90×10⁻⁴ over 0–50 s, 0.4×10⁻⁴ over 700–800 s) and the instantaneous tangent at 600 s reading 5.12×10⁻⁵ mol L⁻¹s⁻¹.', svg: fphysA(680, 400, 'Butyl chloride decay curve with two average rate chords and an instantaneous tangent at 600 seconds', [
      paTxt(340, 24, 'the rate-census anatomy — average chords and the instantaneous tangent', 15, fpA.ink, 'middle', '700'),
      paTxt(96, 44, '[C₄H₉Cl] (mol L⁻¹)', 12.5, fpA.ink, 'start', '700'),
      paArrow(90, 300, 90, 62, fpA.ink, 1.8),
      paArrow(84, 290, 640, 290, fpA.ink, 1.8),
      paLine(90, 290, 90, 296, fpA.ink, 1.6),
      paTxt(84, 294, '0', 11.5, fpA.ink, 'end'),
      paLine(90, 190, 96, 190, fpA.ink, 1.6),
      paTxt(84, 194, '0.050', 11.5, fpA.ink, 'end'),
      paLine(90, 90, 96, 90, fpA.ink, 1.6),
      paTxt(84, 94, '0.100', 11.5, fpA.ink, 'end'),
      paLine(90, 290, 90, 296, fpA.ink, 1.6),
      paLine(223, 290, 223, 296, fpA.ink, 1.6),
      paTxt(223, 308, '200', 11.5, fpA.ink, 'middle'),
      paLine(355, 290, 355, 296, fpA.ink, 1.6),
      paTxt(355, 308, '400', 11.5, fpA.ink, 'middle'),
      paLine(488, 290, 488, 296, fpA.ink, 1.6),
      paTxt(488, 308, '600', 11.5, fpA.ink, 'middle'),
      paLine(620, 290, 620, 296, fpA.ink, 1.6),
      paTxt(620, 308, '800', 11.5, fpA.ink, 'middle'),
      paTxt(645, 308, 't (s)', 12, fpA.ink, 'start', '700'),
      paLine(90, 90, 123, 109, fpA.ink, 2),
      paLine(123, 109, 156, 126, fpA.ink, 2),
      paLine(156, 126, 189, 142, fpA.ink, 2),
      paLine(189, 142, 223, 156, fpA.ink, 2),
      paLine(223, 156, 289, 180, fpA.ink, 2),
      paLine(289, 180, 355, 202, fpA.ink, 2),
      paLine(355, 202, 554, 248, fpA.ink, 2),
      paLine(554, 248, 620, 256, fpA.ink, 2),
      paLine(90, 90, 123, 109, fpA.amber, 3),
      paLine(554, 248, 620, 256, fpA.amber, 3),
      paLine(358, 246, 618, 220, fpA.teal, 2, '7 5'),
      paDot(488, 233, fpA.teal),
      paDot(90, 90), paDot(123, 109), paDot(156, 126), paDot(189, 142), paDot(223, 156), paDot(289, 180), paDot(355, 202), paDot(554, 248), paDot(620, 256),
      paTxt(150, 66, '0–50 s chord: 1.90×10⁻⁴', 12, fpA.amber, 'start', '700'),
      paTxt(656, 66, '700–800 s chord: 0.4×10⁻⁴', 12, fpA.amber, 'end', '700'),
      paTxt(330, 262, 'tangent at 600 s', 12, fpA.tealInk, 'start', '700'),
      paTxt(330, 280, 'instantaneous rate: 5.12×10⁻⁵ mol L⁻¹s⁻¹', 12, fpA.tealInk, 'start', '700'),
      paTxt(340, 375, 'the chord averages an interval; the tangent reads an instant — the run slows as the stock drains', 12.5, fpA.ink, 'middle'),
    ]) },
    { kind: 'para', text: 'The two amber chords in the figure are average rates — total change divided by total time over an interval — and they flatten as the census drains, which is exactly the Table 3.1 story. The teal dashed line is the refinement the subject actually quotes: the INSTANTANEOUS rate, the slope of the tangent to the concentration-time curve at one instant, written in calculus shorthand as −d[R]/dt for a reactant. The NCERT companion register gives the tangent readings for this very curve: at t = 250 s the instantaneous rate is 1.22×10⁻⁴ mol L⁻¹s⁻¹, at 350 s it is 1.0×10⁻⁴, at 450 s it is 6.4×10⁻⁵, and at 600 s it is 5.12×10⁻⁵ mol L⁻¹s⁻¹ — each tangent steeper than every chord that comes after it, because the curve steepens backward into the past. The instantaneous rate is THE rate of kinetics: when a textbook says “the rate is 5.12×10⁻⁵ mol L⁻¹s⁻¹” without qualification, it means a tangent, at a stated instant, with the census at that instant attached. The special case worth naming is the INITIAL rate — the instantaneous rate extrapolated back to t = 0, before the censuses have drifted at all — because the method of initial rates, later in this lesson, is built entirely on it.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-6-1-race.webp', alt: 'Sprinters bursting from a starting line on a running track, bodies leaned forward in mid-stride at the gun, the lanes stretching ahead — a metaphor for reaction speed and the rate race', caption: 'the race metaphor: kinetics measures how fast the census turns over — and the field thins as the runners drain, which is why no single number pins the speed without saying when.' },
    { kind: 'para', text: 'One more agreement is needed before the census is complete: WHICH species’ rate is the reaction’s rate? In the butyl-chloride hydrolysis the answer was easy — one reactant drains, two products fill, all at one molecule per event. But most reactions trade unevenly. The NCERT’s canonical register is the decomposition of dinitrogen pentoxide in carbon tetrachloride at 318 K, 2N₂O₅ → 4NO₂ + O₂: the stock falls from 2.33 to 2.08 mol L⁻¹ in 184 minutes, so the raw disappearance pace of N₂O₅ is 0.25 ÷ 184 = 1.36×10⁻³ mol L⁻¹min⁻¹. But every two N₂O₅ lost makes four NO₂ and one O₂, so NO₂ piles up four times as fast as the stock drains and oxygen four times as SLOWLY. The subject’s convention divides each species’ raw pace by its stoichiometric coefficient: rate = −½Δ[N₂O₅]/Δt = ¼Δ[NO₂]/Δt = Δ[O₂]/Δt — one reaction, ONE rate. For this register that single agreed number is 6.79×10⁻⁴ mol L⁻¹min⁻¹, equivalent to 4.07×10⁻² mol L⁻¹h⁻¹ or 1.13×10⁻⁵ mol L⁻¹s⁻¹; the NO₂ formation pace alone would read 4 × 6.79×10⁻⁴ = 2.72×10⁻³ mol L⁻¹min⁻¹. Quote the averaged number, name the reaction it belongs to, and every species’ raw pace is recoverable.' },
    { kind: 'callout', tone: 'insight', title: 'One reaction, one rate — the stoichiometric average is the treaty', text: 'Every species has its own raw pace, and the coefficients are the exchange rates between them. Dividing each raw pace by its coefficient is not bookkeeping decoration: it is the convention that lets a single number be THE rate of the reaction, so that a statement like “the rate is 6.79×10⁻⁴ mol L⁻¹min⁻¹” is unambiguous even for a run as lopsided as 2N₂O₅ → 4NO₂ + O₂. The same treaty powers the OpenStax register for ammonia oxidation, 4NH₃ + 5O₂ → 4NO + 6H₂O, where the averaged rate is read off any species by sliding the coefficient across: −¼Δ[NH₃]/Δt = −⅕Δ[O₂]/Δt = ¼Δ[NO]/Δt = ⅙Δ[H₂O]/Δt. Lose the treaty and every pair of students quoting “the rate” of the same run would disagree by a factor of two, four or six.' },
    { kind: 'heading', text: 'The Rate Law: k and the Orders' },
    { kind: 'para', text: 'With speed defined, the census asks its real question: what does the speed DEPEND on? Everyday chemistry answers with a list — temperature, catalysts, surface area, and above all the concentrations of the reactants themselves. The rate law isolates the concentration dependence in one clean instrument: for a reaction built from reactants A and B, the rate is proportional to some power of each census, Rate ∝ [A]x[B]y, and introducing the constant of proportionality k turns the proportionality into an equation — Rate = k[A]x[B]y. The constant k is the rate constant: numerically it is the rate the reaction would run at if every census it depends on were unity, and it is fixed for a given reaction at a given temperature — it does NOT change as the censuses drain, which is precisely why the observed rate does. The exponents x and y are the partial orders: x is the order with respect to A, y the order with respect to B, and their sum x + y is the overall order. None of these three numbers — x, y, or k — can be written down from the equation for the reaction; all three are experimental quantities, extracted from measurements by the methods this lesson walks.' },
    { kind: 'para', text: 'The orders deserve their census sheet filled in carefully, because they are stranger animals than the coefficients of a balanced equation. An order can be ZERO: the ester hydrolysis register CH₃COOC₂H₅ + H₂O → CH₃COOH + C₂H₅OH runs at Rate = k[CH₃COOC₂H₅][H₂O]⁰ — the water sits in the equation but not in the law, because it is present in such overwhelming excess that its census barely moves. An order can be FRACTIONAL: the chloroform chlorination CHCl₃ + Cl₂ → CCl₄ + HCl runs at Rate = k[CHCl₃][Cl₂]½, a half order in chlorine that no balanced equation would ever suggest. The NCERT’s worked fractional register, Example 3.3, asks for the overall order of Rate = k[A]½[B]² — add the exponents: ½ + 2 = 2.5, and the answer sheet records precisely that, 2.5. Orders can even be negative in exotic cases. The overall order of a reaction is therefore a measured property with a census of allowed values — zero, integers, fractions — and the examination’s favorite trap is assuming it must equal the sum of the stoichiometric coefficients.' },
    { kind: 'derivation', title: 'Deriving the units law from k = rate ÷ concentrationⁿ', statement: 'Every measured k arrives wearing units, and the units are not decoration — they encode the overall order. The derivation runs the definition of k through a units audit: rearrange the rate law, carry the units of rate, carry the units of the concentration power, and divide.', steps: [
      { label: 'Isolate k from the rate law', explanation: 'Rearrange Rate = k[A]x[B]y so the constant stands alone on one side; everything on the right is now a quantity with units to audit.', formula: '\\text{Rate} = k\\,[\\text{A}]^{x}[\\text{B}]^{y} \\quad\\Longrightarrow\\quad k = \\frac{\\text{Rate}}{[\\text{A}]^{x}[\\text{B}]^{y}}' },
      { label: 'Carry the units of rate', explanation: 'A rate is a concentration change per time, whatever the stoichiometric averaging — the treaty of the opening section fixes the units.', formula: '[\\text{Rate}] = \\text{mol L}^{-1}\\,\\text{s}^{-1}' },
      { label: 'Carry the units of the census power', explanation: 'The denominator is concentration raised to the overall order n = x + y; each factor of concentration carries mol per litre.', formula: '[\\text{A}]^{x}[\\text{B}]^{y} \\sim (\\text{mol L}^{-1})^{n}, \\qquad n = x + y' },
      { label: 'Divide and cancel', explanation: 'Divide the rate units by the concentration units raised to n: the mol exponent falls to 1 − n and the litre exponent rises to n − 1.', formula: '[k] = \\frac{\\text{mol L}^{-1}\\text{s}^{-1}}{(\\text{mol L}^{-1})^{n}} = \\text{L}^{\\,n-1}\\text{mol}^{\\,1-n}\\,\\text{s}^{-1}' },
      { label: 'Seat the census', explanation: 'Run n = 0, 1, 2, 3 through the law and the four standard rows of the units table fall out in a single pass — the whole table from one division.', formula: '[k] = \\text{mol L}^{-1}\\text{s}^{-1},\\;\\; \\text{s}^{-1},\\;\\; \\text{L mol}^{-1}\\text{s}^{-1},\\;\\; \\text{L}^{2}\\text{mol}^{-2}\\text{s}^{-1}' },
    ], result: 'units of k = Lⁿ⁻¹ mol¹⁻ⁿ s⁻¹ — order 0: mol L⁻¹s⁻¹; order 1: s⁻¹; order 2: L mol⁻¹s⁻¹; order 3: L²mol⁻²s⁻¹. The units are the order’s fingerprint, readable in either direction.' },
    { kind: 'para', text: 'The fingerprint reads in both directions, and the NCERT makes the backwards reading an official worked register, Example 3.4: a rate constant measured as k = 2.3×10⁻⁵ L mol⁻¹s⁻¹ carries ONE leftover litre per mole, so one power of concentration failed to cancel — the reaction is second order. A rate constant measured as k = 3×10⁻⁴ s⁻¹ carries no concentration unit at all — pure per-time — so exactly one power cancelled, and the reaction is first order. No concentration measurement, no initial-rate table: the units alone give the order. This is the discipline the census teaches — every quoted k must travel with its units, because the units are not an afterthought of the arithmetic but a second copy of the order, written in the language of litres and moles. The figure below seats the whole ladder in one view; learn to climb it and to read it downwards, and the units census becomes free marks on any examination paper.' },
    { kind: 'figure', caption: 'the order ladder: the units of k seated by overall order, from order 0 (mol L⁻¹s⁻¹, the rate itself) up to order 3 (L²mol⁻²s⁻¹), with the NCERT Ex 3.4 backwards read — k = 2.3×10⁻⁵ L mol⁻¹s⁻¹ means second order, k = 3×10⁻⁴ s⁻¹ means first.', svg: fphysA(680, 410, 'Order ladder seating the units of the rate constant for orders zero through three with a backwards reading example', [
      paTxt(340, 24, 'the order ladder — the units of k by overall order', 15, fpA.ink, 'middle', '700'),
      paTxt(340, 46, 'units of k = conc¹⁻ⁿ per unit time → Lⁿ⁻¹ mol¹⁻ⁿ s⁻¹', 12.5, fpA.tealInk, 'middle', '700'),
      paTxt(112, 62, 'overall order n', 11.5, fpA.ink, 'end', '700'),
      paArrow(130, 350, 130, 72, fpA.ink, 1.8),
      paLine(130, 320, 300, 320, fpA.ink, 2),
      paDot(130, 320, fpA.amber),
      paTxt(118, 324, 'n = 0', 11.5, fpA.ink, 'end', '700'),
      paTxt(312, 324, 'order 0 · mol L⁻¹s⁻¹ — the rate itself', 12.5, fpA.ink, 'start', '700'),
      paTxt(312, 342, 'NH₃ on hot platinum · some enzyme runs', 11.5, fpA.amber, 'start'),
      paLine(130, 250, 300, 250, fpA.ink, 2),
      paDot(130, 250, fpA.amber),
      paTxt(118, 254, 'n = 1', 11.5, fpA.ink, 'end', '700'),
      paTxt(312, 254, 'order 1 · s⁻¹ — one power cancelled', 12.5, fpA.ink, 'start', '700'),
      paTxt(312, 272, 'radioactive decay · N₂O₅ decomposition', 11.5, fpA.amber, 'start'),
      paLine(130, 180, 300, 180, fpA.ink, 2),
      paDot(130, 180, fpA.amber),
      paTxt(118, 184, 'n = 2', 11.5, fpA.ink, 'end', '700'),
      paTxt(312, 184, 'order 2 · L mol⁻¹s⁻¹ — one conc-power left', 12.5, fpA.ink, 'start', '700'),
      paTxt(312, 202, 'NO + O₃ (this lesson) · CH₃CHO pyrolysis', 11.5, fpA.amber, 'start'),
      paLine(130, 110, 300, 110, fpA.ink, 2),
      paDot(130, 110, fpA.amber),
      paTxt(118, 114, 'n = 3', 11.5, fpA.ink, 'end', '700'),
      paTxt(312, 114, 'order 3 · L²mol⁻²s⁻¹ — two left over', 12.5, fpA.ink, 'start', '700'),
      paTxt(312, 132, '2NO + O₂ — the rare termolecular census', 11.5, fpA.amber, 'start'),
      paBox(40, 360, 600, 44, fpA.panel, fpA.teal, 6),
      paTxt(340, 378, 'read it backwards (NCERT Ex 3.4): k = 2.3×10⁻⁵ L mol⁻¹s⁻¹ → second order', 12.5, fpA.ink, 'middle'),
      paTxt(340, 396, 'k = 3×10⁻⁴ s⁻¹ → first order — the units are the order’s fingerprint', 12.5, fpA.ink, 'middle'),
    ]) },
    { kind: 'callout', tone: 'warn', title: 'The two classic units slips of this lesson', text: 'Slip one: quoting k bare — “k = 2.20×10⁷” with no units. The number is meaningless without its units, and the units are where the examiner checks the order; an answer that states an order AND writes incompatible units contradicts itself on sight. Slip two: reciting the ladder instead of deriving it. Students who memorize “second order means L mol⁻¹s⁻¹” under exam pressure often invert it; students who run the one-line derivation — divide mol L⁻¹s⁻¹ by (mol L⁻¹)², keep the leftover litre per mole — regenerate the row in ten seconds and cannot invert it. The ladder is the summary; the division k = rate ÷ censusⁿ is the machine. Derive, then quote.' },
    { kind: 'heading', text: 'The Method of Initial Rates' },
    { kind: 'para', text: 'How are x, y and k actually measured? The workhorse is the method of initial rates, and its logic is a controlled sweep. Measure the INITIAL rate — the tangent at t = 0, before the censuses have drifted — for several trial runs in which the starting concentrations are varied deliberately: hold every census fixed except one, multiply that one by a clean factor (double it, triple it), and watch how the initial rate answers. If the rate doubles when the census doubles, the order with respect to that reactant is 1; if the rate quadruples, the order is 2; if the rate does not care at all, the order is 0. Each sweep pins one exponent, and once the orders are known, ANY single trial prices the constant: divide the measured rate by the census powers, and what is left over is k. The OpenStax register for nitrogen monoxide reacting with ozone, NO + O₃ → NO₂ + O₂ at 25 °C, is the canonical five-trial table — small concentrations (ten-millionths of a mol per litre) and brisk rates, every row a controlled experiment. Read the table as two sweeps: trials 1→2→3 hold [NO] fixed and sweep the ozone; trials 3→4→5 hold the ozone fixed and sweep the monoxide.' },
    { kind: 'table', caption: 'the five-trial initial-rate census for NO + O₃ → NO₂ + O₂ at 25 °C — OpenStax Example 12.4 verbatim (the subscript zero marks each starting census before any drift)', head: ['trial', '[NO]₀ (mol L⁻¹)', '[O₃]₀ (mol L⁻¹)', 'initial rate (mol L⁻¹s⁻¹)'], rows: [
      ['1', '1.00×10⁻⁶', '3.00×10⁻⁶', '6.60×10⁻⁵'],
      ['2', '1.00×10⁻⁶', '6.00×10⁻⁶', '1.32×10⁻⁴'],
      ['3', '1.00×10⁻⁶', '9.00×10⁻⁶', '1.98×10⁻⁴'],
      ['4', '2.00×10⁻⁶', '9.00×10⁻⁶', '3.96×10⁻⁴'],
      ['5', '3.00×10⁻⁶', '9.00×10⁻⁶', '5.94×10⁻⁴'],
    ] },
    { kind: 'example', title: 'Pricing k from the five-trial census — the Ex 12.4 walk', steps: [
      'Sweep the ozone (trials 1→2): [NO] fixed at 1.00×10⁻⁶ while [O₃] doubles from 3.00×10⁻⁶ to 6.00×10⁻⁶, and the rate doubles from 6.60×10⁻⁵ to 1.32×10⁻⁴ mol L⁻¹s⁻¹ — doubling the census doubled the pace, so the order with respect to O₃ is 1.',
      'Confirm with trials 1→3: [O₃] triples to 9.00×10⁻⁶ and the rate triples to 1.98×10⁻⁴ mol L⁻¹s⁻¹ — a clean ×3 on a ×3 census confirms first order in O₃.',
      'Sweep the monoxide (trials 3→4): [O₃] fixed at 9.00×10⁻⁶ while [NO] doubles from 1.00×10⁻⁶ to 2.00×10⁻⁶, and the rate doubles from 1.98×10⁻⁴ to 3.96×10⁻⁴ mol L⁻¹s⁻¹ — first order in NO; trial 5 closes the sweep, tripling [NO] and tripling the rate to 5.94×10⁻⁴.',
      'Assemble the law: first order in each reactant — rate = k[NO][O₃], overall order 2.',
      'Price k from trial 1: k = 6.60×10⁻⁵ ÷ (1.00×10⁻⁶ × 3.00×10⁻⁶) = 6.60×10⁻⁵ ÷ 3.00×10⁻¹² = 2.20×10⁷ L mol⁻¹s⁻¹ at 25 °C — and trial 5 returns the same 2.20×10⁷, the constant proving itself constant.',
    ], answer: 'rate = k[NO][O₃] with k = 2.20×10⁷ L mol⁻¹s⁻¹ at 25 °C — second order overall, second-order units on the constant' },
    { kind: 'figure', caption: 'the NO+O₃ initial-rates data map: the five trials drawn as two rate-bar sweeps on one scale — ozone swept at fixed monoxide on the left, monoxide swept at fixed ozone on the right, each sweep doubling then tripling the rate.', svg: fphysA(680, 370, 'Initial rates data map with two panels of rate bars sweeping ozone and monoxide concentrations', [
      paTxt(340, 24, 'the initial-rates data map — NO + O₃ → NO₂ + O₂ (25 °C)', 15, fpA.ink, 'middle', '700'),
      paBox(36, 60, 296, 230, fpA.white, fpA.sep),
      paBox(348, 60, 296, 230, fpA.white, fpA.sep),
      paTxt(184, 84, '[NO] fixed at 1.00×10⁻⁶ · sweep [O₃]', 12.5, fpA.tealInk, 'middle', '700'),
      paTxt(496, 84, '[O₃] fixed at 9.00×10⁻⁶ · sweep [NO]', 12.5, fpA.tealInk, 'middle', '700'),
      paBox(84, 245, 40, 17, fpA.mid, fpA.tealInk, 3),
      paBox(164, 228, 40, 34, fpA.mid, fpA.tealInk, 3),
      paBox(244, 211, 40, 51, fpA.mid, fpA.tealInk, 3),
      paTxt(104, 237, '6.60×10⁻⁵', 11, fpA.ink, 'middle', '700'),
      paTxt(184, 220, '1.32×10⁻⁴', 11, fpA.ink, 'middle', '700'),
      paTxt(264, 203, '1.98×10⁻⁴', 11, fpA.ink, 'middle', '700'),
      paLine(78, 262, 292, 262, fpA.ink, 1.8),
      paArrow(128, 252, 160, 252, fpA.amber, 2),
      paTxt(144, 246, '×2', 11.5, fpA.amber, 'middle', '700'),
      paArrow(208, 240, 240, 240, fpA.amber, 2),
      paTxt(224, 234, '×3', 11.5, fpA.amber, 'middle', '700'),
      paTxt(184, 278, '[O₃] = 3.00, 6.00, 9.00 ×10⁻⁶ mol L⁻¹', 11.5, fpA.ink, 'middle'),
      paBox(388, 211, 40, 51, fpA.amber, fpA.orange, 3),
      paBox(468, 159, 40, 103, fpA.amber, fpA.orange, 3),
      paBox(548, 108, 40, 154, fpA.amber, fpA.orange, 3),
      paTxt(408, 203, '1.98×10⁻⁴', 11, fpA.ink, 'middle', '700'),
      paTxt(488, 151, '3.96×10⁻⁴', 11, fpA.ink, 'middle', '700'),
      paTxt(568, 100, '5.94×10⁻⁴', 11, fpA.ink, 'middle', '700'),
      paLine(382, 262, 592, 262, fpA.ink, 1.8),
      paArrow(432, 190, 464, 190, fpA.amber, 2),
      paTxt(448, 184, '×2', 11.5, fpA.amber, 'middle', '700'),
      paArrow(512, 140, 544, 140, fpA.amber, 2),
      paTxt(528, 134, '×3', 11.5, fpA.amber, 'middle', '700'),
      paTxt(496, 278, '[NO] = 1.00, 2.00, 3.00 ×10⁻⁶ mol L⁻¹', 11.5, fpA.ink, 'middle'),
      paTxt(184, 306, 'doubles, then triples → order 1 in O₃', 12, fpA.tealInk, 'middle', '700'),
      paTxt(496, 306, 'doubles, then triples → order 1 in NO', 12, fpA.tealInk, 'middle', '700'),
      paBox(60, 318, 560, 38, fpA.panel, fpA.teal, 6),
      paTxt(340, 342, 'both sweeps agree: rate = k[NO][O₃] — k = 2.20×10⁷ L mol⁻¹s⁻¹, priced in the walk above', 12.5, fpA.ink, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'When the census multipliers are not clean — a census changing by 1.5 instead of 2 — the sweep arithmetic survives, wearing its logarithm costume. The OpenStax register for nitrosyl chloride formation, 2NO + Cl₂ → 2NOCl, is the canonical case: trial 1 runs at [NO] = 0.10, [Cl₂] = 0.10 with initial rate 0.00300 mol L⁻¹s⁻¹; trial 2 raises the chlorine to 0.15 and the rate answers 0.00450; trial 3 restores the chlorine and raises the monoxide to 0.15, rate 0.00675. Sweep the chlorine (trials 1→2): the census ratio is 1.5 and the rate ratio is 1.5 — so 1.5 = 1.5¹ and the order in Cl₂ is 1. Sweep the monoxide (trials 1→3): the census ratio is again 1.5 but the rate ratio is now 0.00675 ÷ 0.00300 = 2.25, and 2.25 = 1.5² — the order in NO is 2. The general instrument is exactly this: rate ratio = (census ratio)ᵒʳᵈᵉʳ, solved by inspection when the powers are friendly, or by taking logs — log of the rate ratio = order × log of the census ratio — when they are not. Assemble rate = k[NO]²[Cl₂] and price from trial 1: k = 0.00300 ÷ (0.10 × 0.10 × 0.10) = 3.0 mol⁻²L²s⁻¹, third-order units as the ladder demands.' },
    { kind: 'para', text: 'The literature’s census fills fast once the method is in hand, and four more registers belong in this lesson’s ledger. The NCERT’s own Table 3.2 census, four experiments on 2NO + O₂ → 2NO₂, opens at 0.096 mol L⁻¹s⁻¹ for [NO] = [O₂] = 0.30; doubling the monoxide at fixed oxygen lifts the rate to 0.384 — fourfold, so order 2 in NO; doubling the oxygen at fixed monoxide lifts it to 0.192 — twofold, so order 1 in O₂. The assembled law rate = k[NO]²[O₂] prices at k = 0.096 ÷ (0.30 × 0.30 × 0.30) = 3.56 mol⁻²L²s⁻¹, and trial 4’s 0.768 returns the same 3.56 — a rare case where the exponents coincide with the coefficients, by coincidence only. OpenStax’s check-your-learning register for acetaldehyde pyrolysis, CH₃CHO → CH₄ + CO, doubles and quadruples the census and sees the rate answer ×4 and ×9 — order 2, k = 6.73×10⁻⁶ L mol⁻¹s⁻¹. And the hypochlorite-iodide register, OCl⁻ + I⁻ → OI⁻ + Cl⁻, measures k = 5.75×10⁴ mol⁻²L²s⁻¹ for the law rate = k[OCl⁻]²[I⁻]. Five registers, one method — the census scales.' },
    { kind: 'callout', tone: 'exam', title: 'The ratio method’s three-line write-up earns the marks', text: 'Examiners award the SWEEP, not just the orders. The safe write-up names the trials compared, forms both ratios explicitly — “census ratio 1.5, rate ratio 2.25” — states the power that fits (2.25 = 1.5², so order 2), and only then assembles the law and prices k with units. Skipping the ratio lines and announcing “order 2” costs method marks even when the number is right; the same discipline catches arithmetic slips, because a rate ratio that is not a clean power of the census ratio is a signal to re-check the trial pair. One more habit: price k from the trial with the simplest numbers, then verify with a second trial — a constant that refuses to stay constant is a misread order announcing itself.' },
    { kind: 'heading', text: 'Order versus Molecularity: the Mirror' },
    { kind: 'para', text: 'Every rate law quotes orders, and a neighboring word — molecularity — is waiting to be confused with them. The two live on opposite sides of a mirror, and the first discipline is to keep them separate. ORDER is a property of the whole reaction as measured: the sum of the exponents in the experimentally determined rate law. It is read off initial-rate data, it belongs to the overall equation whatever its mechanism, and its allowed values are the measured census — zero (the water in the ester hydrolysis register), integers, and fractions (the ½ in the chloroform register, the 2.5 of the k[A]½[B]² register). Nothing about order is knowable from the balanced equation alone; it is bookkeeping done by the laboratory. MOLECULARITY is a property of a single ELEMENTARY step — one collision event in the mechanism: unimolecular if one species breaks on its own, bimolecular if two species collide, termolecular if three meet in one event. It is counted off the step’s own equation, it is always a positive whole number — never zero, never a fraction — and termolecular steps are vanishingly rare because three-body collisions with the right energy and orientation are improbable to the tune of roughly a thousandfold against any two-body encounter.' },
    { kind: 'para', text: 'The mirror’s bridge is the rate-determining step, and it is where the confusion earns its keep. Most reactions are COMPLEX: not one collision event but a sequence of elementary steps passing through intermediates that never appear in the overall equation. In such a sequence the steps run at different speeds, and the overall pace is governed by the slowest one — the rate-determining step, the tollbooth of the mechanism. Because the whole run can go no faster than its slowest step, the experimentally measured order of a complex reaction equals the molecularity of the rate-determining step: the tollbooth’s census writes the law. The NCERT’s worked register is the iodide-catalysed decomposition of hydrogen peroxide: the slow step H₂O₂ + I⁻ → H₂O + IO⁻ is bimolecular, and the measured law is rate = k[H₂O₂][I⁻] — first order in each, second order overall, the tollbooth’s two species exactly. The iodate-formed intermediate IO⁻ is consumed fast by a second step and never appears in the law. A later lesson in this chapter builds the full steady-state machinery for such chains; here the census needs only the verdict — the measured order is evidence ABOUT the mechanism, delivered through the slowest step.' },
    { kind: 'figure', caption: 'the order-versus-molecularity mirror: order (experimental, of the whole reaction, zero and fractional allowed) on the left; molecularity (theoretical, of one elementary step, never zero, never fractional) on the right; the bridge through the rate-determining step beneath.', svg: fphysA(680, 350, 'Order versus molecularity mirror with two panels of census rows and a rate determining step bridge', [
      paTxt(340, 24, 'order versus molecularity — the mirror', 15, fpA.ink, 'middle', '700'),
      paBox(36, 50, 300, 210, fpA.white, fpA.teal),
      paBox(344, 50, 300, 210, fpA.white, fpA.amber),
      paTxt(186, 74, 'ORDER', 13.5, fpA.tealInk, 'middle', '700'),
      paTxt(186, 92, 'of the whole reaction — experimental', 11.5, fpA.ink, 'middle'),
      paTxt(52, 116, 'the sum of the exponents, x + y', 12, fpA.ink, 'start'),
      paTxt(52, 140, 'measured from initial-rate data', 12, fpA.ink, 'start'),
      paTxt(52, 164, 'zero allowed — the rate may ignore it', 12, fpA.ink, 'start'),
      paTxt(52, 188, 'fractional allowed — ½, 1.5, 2.5', 12, fpA.ink, 'start'),
      paTxt(52, 212, 'the units of k carry its fingerprint', 12, fpA.ink, 'start'),
      paTxt(52, 236, 'meaningful for every reaction', 12, fpA.ink, 'start'),
      paTxt(494, 74, 'MOLECULARITY', 13.5, fpA.amber, 'middle', '700'),
      paTxt(494, 92, 'of one elementary step — theoretical', 11.5, fpA.ink, 'middle'),
      paTxt(360, 116, 'the count of species in that one step', 12, fpA.ink, 'start'),
      paTxt(360, 140, 'read off the mechanism, not measured', 12, fpA.ink, 'start'),
      paTxt(360, 164, 'never zero — a step needs its species', 12, fpA.ink, 'start'),
      paTxt(360, 188, 'never fractional — whole molecules collide', 12, fpA.ink, 'start'),
      paTxt(360, 212, 'above 3 is vanishingly rare', 12, fpA.ink, 'start'),
      paTxt(360, 236, 'meaningful only for elementary steps', 12, fpA.ink, 'start'),
      paArrow(200, 264, 294, 278, fpA.mid, 2),
      paArrow(480, 264, 386, 278, fpA.mid, 2),
      paBox(296, 272, 88, 30, fpA.panel2, fpA.amber, 6),
      paTxt(340, 291, 'the bridge', 12, fpA.ink, 'middle', '700'),
      paTxt(340, 322, 'complex reaction: the order = the molecularity of the slowest (rate-determining) step', 12.5, fpA.tealInk, 'middle', '700'),
      paTxt(340, 340, 'same reaction, two censuses — never confuse the columns', 12, fpA.ink, 'middle'),
    ]) },
    { kind: 'heading', text: 'Rate Laws Cannot Be Predicted from Stoichiometry' },
    { kind: 'para', text: 'The mirror settles the deepest trap in the subject, and the NCERT states it as a conclusion in its own voice: order is experimental, and for a complex reaction it is the molecularity of the slowest step — therefore the rate law CANNOT in general be predicted from the balanced equation. The OpenStax supplies the canonical counter-register: dinitrogen tetroxide formation, 2NO₂ + F₂ → 2NO₂F. The stoichiometry puts two NO₂ in the equation, but the measured law is rate = k[NO₂][F₂] — first order in each, NOT second order in the tetroxide-forming species. Had the law been guessed from coefficients it would be wrong by one whole power of a census. The chloroform register cuts the other way: CHCl₃ + Cl₂ → CCl₄ + HCl carries a HALF order, k[CHCl₃][Cl₂]½, that no coefficient arithmetic could ever manufacture — fractions come from mechanisms, not from balancing. And the ester register quietly drops a reactant the equation displays, water, to zero order by drowning it in excess. Every one of these is a mechanism announcing itself through the data: the slow step of the fluorine register is the single bimolecular collision NO₂ + F₂ → NO₂F + F, one of each — which is exactly what the measured law says, and what the coefficients never could.' },
    { kind: 'callout', tone: 'historical', title: 'Guldberg and Waage, 1864 — the census begins', text: 'The first rate laws were written by Peter Waage and Cato Maximilian Guldberg, two Norwegian chemists who in 1864 framed the law of mass action: the driving pace of a reaction is proportional to the “masses” — the concentrations — of the reacting species, raised to powers. Their formulation seeded both halves of this chapter: the kinetic half, where the powers are measured orders and the proportionality is the rate constant, and the equilibrium half the prerequisite lessons priced, where the same balancing act frozen in time becomes the equilibrium constant. Jacobus van’t Hoff then carried the census forward, systematizing orders, temperature dependence and osmotic pressure in work that helped earn the first Nobel Prize in Chemistry in 1901. The vocabulary of this lesson — orders, the constant k, the concentration census — is their machine, still running after a century and a half.' },
    { kind: 'heading', text: 'The Census Sealed' },
    { kind: 'para', text: 'Seal the census with the two habits that make it a working instrument rather than a chapter of definitions. Habit one: read the units of k on sight. A constant quoted as 2.3×10⁻⁵ L mol⁻¹s⁻¹ is a second-order reaction announcing itself; one quoted as 3×10⁻⁴ s⁻¹ is first order; one quoted in mol L⁻¹s⁻¹ is zero order, the rate wearing its own units. The ladder derives from a single division, so reproduce the division whenever doubt strikes — k = rate ÷ censusⁿ — and the correct row regenerates itself. Habit two: quote a rate with its instant and its census. “The rate is 5.12×10⁻⁵ mol L⁻¹s⁻¹” is an unfinished sentence; “the instantaneous rate at 600 s, when the butyl chloride stands at 0.029 mol L⁻¹, is 5.12×10⁻⁵ mol L⁻¹s⁻¹” is a datum. The unfinished version is how marks leak on examination papers — and, more to the point, how experimental registers in the literature become irreproducible: a rate without its census is a tangent drawn on an unspecified curve.' },
    { kind: 'para', text: 'The census also closes its own loop, and the loop is worth walking once end to end. Data in: a table of initial rates at chosen censuses, five trials like the ozone register or four like the NCERT’s monoxide-oxygen register. Orders out: two controlled sweeps, one exponent each — first order in NO, first in O₃; or second in NO, first in O₂ at k = 3.56. The law assembled: rate = k[NO][O₃] or rate = k[NO]²[O₂]. The constant priced from any trial and verified on another: 2.20×10⁷, or 3.56, or 6.73×10⁻⁶, or 5.75×10⁴ — each with the units the order dictates. And then the payoff, the direction students forget the census has: PREDICTION. Given the law and the constant, the rate under any new census is one multiplication away — triple the monoxide in a second-order register and the pace rises ninefold (the NCERT’s intext register 3.4 answers exactly this: [X] tripled in a second-order run, rate ×9); halve the ozone in a first-order sweep and the pace halves. The census is an engine, not an archive: measure, assemble, price, predict.' },
    { kind: 'para', text: 'What the differential census deliberately does NOT yet deliver is the time trail. The rate law says how fast the census turns over NOW; it does not directly say what the concentration WILL BE after a minute, an hour, or a half-life — for that the law must be integrated, and integration is precisely the next lesson’s whole cargo: the zero-order line [R] = [R]₀ − kt, the first-order exponential decay, the second-order reciprocal climb, and the half-life census that falls out of each. The two lessons are one machine seen from two sides: this lesson builds the differential instrument (rate as a function of census), the next integrates it (census as a function of time), and every integrated law in the next lesson assumes a rate law from this one as its input. The examination tests the seam explicitly — a table of initial rates here, a decay curve there, and the student who cannot pass between the two sides is stranded at the border.' },
    { kind: 'para', text: 'The census also hangs its hooks backward and forward through the chapter. Backward: the prerequisite lessons priced equilibria, and equilibrium is this lesson’s census with the reverse race running at matching pace — the same concentrations, the same proportionalities, frozen at the balance point; Le Chatelier’s shifts are the census moving under a tax, and kinetics is the census moving in time. Forward: the temperature dependence the census deliberately set aside — why the butyl-chloride run slows as it drains but a warmed run of the same census runs faster — is Arrhenius’s activation lesson, where k itself finally gets its own equation and the rate constant stops being a measured constant and becomes a computable one. The catalyst lesson after that rebuilds the mechanism the orders hint at, and the chain-reaction lesson turns the rate-determining step into full steady-state machinery. Every one of them quotes this lesson’s instrument: orders measured, not guessed; constants priced with units; the law written by experiment.' },
    { kind: 'para', text: 'One closing note on why the census is worth its ceremony. The rate law is the cheapest experimental window into the invisible: no spectrometer sees a transition state, no microscope photographs a collision, but a table of five initial rates — the kind of table this lesson walked three times — pins down the molecularity of a step no eye will ever watch. The five-trial ozone register is not an exercise in arithmetic; it is a rudimentary photograph of the mechanism, the slow bimolecular tollbooth developed in the numbers. That is the deep habit this lesson plants: when a mechanism is proposed, the first question is always “what rate law does it predict?” — and when a rate law is measured, the first question is always “what mechanism could have written it?” The census, sealed this way, stops being a chapter of definitions and becomes the subject’s lie detector: equations may be balanced any which way, but the rates come out only one way, and they always tell the truth about the slowest step.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'A reaction is first order overall. The units of its rate constant k are —',
        options: ['s⁻¹ — exactly one power of concentration cancels against the rate’s mol L⁻¹s⁻¹', 'mol L⁻¹s⁻¹ — the units of the rate itself', 'L mol⁻¹s⁻¹ — one litre per mole left over', 'L²mol⁻²s⁻¹ — two powers left over'],
        answer: 0,
        explain: 'Units of k = rate ÷ censusⁿ: mol L⁻¹s⁻¹ ÷ (mol L⁻¹)¹ leaves s⁻¹ — pure per-time (option A). Option B is the zero-order row, where NO power cancels; option C is the second-order row, one power left over; option D is third order. The units law Lⁿ⁻¹ mol¹⁻ⁿ s⁻¹ regenerates every row in one division, which is why NCERT Example 3.4 reads orders straight off quoted units.' },
      { q: 'The rate law r = k[A]½[B]² (half order in A, second order in B) has overall order —',
        options: ['1', '2', '2.5 — the exponents add: ½ + 2', '4 — the exponents multiply'],
        answer: 2,
        explain: 'Overall order is the SUM of the exponents: ½ + 2 = 2.5, exactly the NCERT Example 3.3 register (option C). Option A counts only the fractional part; option B rounds the half away; option D invents a multiplication rule no law supports. Fractional overall orders are perfectly legal measured results — which is one of the two big divergences from molecularity, which can never be fractional.' },
      { q: 'In a reaction with rate = k[X]², tripling the census of X multiplies the rate by —',
        options: ['3', '9', '6', '27'],
        answer: 1,
        explain: 'The rate scales as the census raised to the order: ×3 census → 3² = 9× rate (option B). Option A is the first-order answer; option C adds instead of squaring; option D cubes, the third-order answer. The NCERT intext register 3.4 poses exactly this: for a second-order X → Y run with [X] tripled, the rate rises ninefold. Rate ratios go as (census ratios)ᵒʳᵈᵉʳ — the method of initial rates run in reverse.' },
      { q: 'The molecularity of an elementary step can never be —',
        options: ['1', 'zero or a non-integer such as ½', '2', '3'],
        answer: 1,
        explain: 'Molecularity counts actual species colliding in one elementary event: one (unimolecular), two (bimolecular), rarely three (termolecular). A step with zero reacting species is no step at all, and fractions of a molecule cannot collide — so zero and non-integer molecularities are meaningless (option B). Orders, by contrast, are measured and CAN be zero or fractional — that asymmetry is the mirror’s whole point. Options A, C and D are all legal molecularities.' },
      { q: 'The measured rate law for 2NO₂ + F₂ → 2NO₂F is rate = k[NO₂][F₂]. What does this established register demonstrate?',
        options: ['the balanced equation must be wrong, since the coefficients disagree with the orders', 'the reaction proceeds by a single termolecular step', 'k must carry the units s⁻¹', 'the slow step consumes one NO₂ and one F₂ — and in general a rate law cannot be predicted from stoichiometry'],
        answer: 3,
        explain: 'The stoichiometry puts two NO₂ in the equation, but the law is first order in each reactant — direct evidence that the rate-determining step is the bimolecular collision NO₂ + F₂ (option D). Option A is backwards: the equation is correct; the ORDERS simply do not read off it, which is precisely the lesson’s ruling. Option B contradicts the measured law (termolecular would give [NO₂]²[F₂]). Option C misses the units: first order in each of two reactants is overall second order, so k carries L mol⁻¹s⁻¹.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'For the reaction R → P, the census of R falls from 0.03 mol L⁻¹ to 0.02 mol L⁻¹ in 25 minutes. Compute the average rate of the reaction in mol L⁻¹min⁻¹ and in mol L⁻¹s⁻¹.',
          solution: ['Split the drop: Δ[R] = 0.02 − 0.03 = −0.01 mol L⁻¹ over Δt = 25 min.', 'Take the disappearance pace: −Δ[R]/Δt = 0.01 ÷ 25 = 4.0×10⁻⁴ mol L⁻¹min⁻¹.', 'Check the stoichiometry: R → P trades one for one, so no coefficient averaging is needed — the raw pace IS the reaction rate.', 'Convert to seconds: divide by 60 — 4.0×10⁻⁴ ÷ 60 = 6.66×10⁻⁶ mol L⁻¹s⁻¹.', 'State the verdict with the averaging interval attached: average rate over 0–25 min = 4.0×10⁻⁴ mol L⁻¹min⁻¹ = 6.66×10⁻⁶ mol L⁻¹s⁻¹.'],
          answer: '4.0×10⁻⁴ mol L⁻¹min⁻¹ = 6.66×10⁻⁶ mol L⁻¹s⁻¹, averaged over the first 25 min' },
        { q: 'For 2A → products, the census of A falls from 0.5 to 0.4 mol L⁻¹ in 10 minutes. Compute the average rate of the REACTION (stoichiometrically averaged), and the rate of formation of the products in the same interval.',
          solution: ['Split the drop: Δ[A] = 0.4 − 0.5 = −0.1 mol L⁻¹ over Δt = 10 min.', 'Raw disappearance pace: −Δ[A]/Δt = 0.1 ÷ 10 = 0.01 mol L⁻¹min⁻¹.', 'Apply the treaty: the coefficient of A is 2, so rate = −½Δ[A]/Δt = 0.01 ÷ 2 = 5.0×10⁻³ mol L⁻¹min⁻¹.', 'Recover the product side: each event consumes 2 A and makes 1 product unit, so the product pace is 5.0×10⁻³ mol L⁻¹min⁻¹ as well — the same averaged number, as it must be.', 'Check against the raw number: quoting 0.01 mol L⁻¹min⁻¹ as “the rate” would double-count the coefficient — the averaged census is 0.005 mol L⁻¹min⁻¹.'],
          answer: 'rate = −½Δ[A]/Δt = 0.005 mol L⁻¹min⁻¹; the products form at the same averaged rate of 0.005 mol L⁻¹min⁻¹' },
      ] },
      { level: 'L3', questions: [
        { q: 'The pyrolysis of acetaldehyde, CH₃CHO → CH₄ + CO, was swept by the method of initial rates: trials at [CH₃CHO] = 1.75, 3.50 and 7.00 (all ×10⁻³ mol L⁻¹) gave initial rates 2.06×10⁻¹¹, 8.24×10⁻¹¹ and 3.30×10⁻¹⁰ mol L⁻¹s⁻¹. Determine the rate law and the value of k with units.',
          solution: ['Sweep trials 1→2: the census doubles (1.75 → 3.50 ×10⁻³) and the rate rises 2.06×10⁻¹¹ → 8.24×10⁻¹¹ — a factor of exactly 4.', 'Fit the power: ×2 census giving ×4 rate means 4 = 2², so the order with respect to CH₃CHO is 2.', 'Confirm on trials 1→3: census ×4 (1.75 → 7.00) and rate ×16 (2.06×10⁻¹¹ → 3.30×10⁻¹⁰ ≈ 16 × 2.06×10⁻¹¹) — 16 = 4², second order confirmed.', 'Assemble: rate = k[CH₃CHO]², overall order 2 — expect L mol⁻¹s⁻¹ on the constant.', 'Price k from trial 1: k = 2.06×10⁻¹¹ ÷ (1.75×10⁻³)² = 2.06×10⁻¹¹ ÷ 3.0625×10⁻⁶ = 6.73×10⁻⁶ L mol⁻¹s⁻¹; trial 2 returns the same 6.73×10⁻⁶.'],
          answer: 'rate = k[CH₃CHO]² with k = 6.73×10⁻⁶ L mol⁻¹s⁻¹ — second order overall',
          figures: [{ caption: 'the k-census computation walk: the trial-1 and trial-2 divisions worked through their denominators to the same 6.73×10⁻⁶ verdict — the constant proving itself constant.', svg: fphysA(640, 330, 'Rate constant computation walk with two trial divisions arriving at the same verdict of 6.73 times ten to the minus sixth', [
            paTxt(320, 24, 'the k-census computation walk (CH₃CHO register)', 15, fpA.ink, 'middle', '700'),
            paBox(40, 56, 560, 78, fpA.white, fpA.sep),
            paTxt(320, 80, 'trial 1: k = 2.06×10⁻¹¹ ÷ (1.75×10⁻³)²', 13, fpA.ink, 'middle', '700'),
            paTxt(320, 102, 'denominator: (1.75×10⁻³)² = 3.06×10⁻⁶', 12.5, fpA.ink, 'middle'),
            paTxt(320, 122, 'k = 2.06×10⁻¹¹ ÷ 3.06×10⁻⁶ = 6.73×10⁻⁶', 12.5, fpA.tealInk, 'middle', '700'),
            paBox(40, 148, 560, 78, fpA.white, fpA.sep),
            paTxt(320, 172, 'trial 2: k = 8.24×10⁻¹¹ ÷ (3.50×10⁻³)²', 13, fpA.ink, 'middle', '700'),
            paTxt(320, 194, 'denominator: (3.50×10⁻³)² = 1.225×10⁻⁵', 12.5, fpA.ink, 'middle'),
            paTxt(320, 214, 'k = 8.24×10⁻¹¹ ÷ 1.225×10⁻⁵ = 6.73×10⁻⁶ — same verdict', 12.5, fpA.tealInk, 'middle', '700'),
            paBox(40, 240, 560, 44, fpA.panel, fpA.teal, 6),
            paTxt(320, 260, 'rate = k[CH₃CHO]² · k = 6.73×10⁻⁶ L mol⁻¹s⁻¹', 13.5, fpA.ink, 'middle', '700'),
            paTxt(320, 276, 'units L mol⁻¹s⁻¹ — the second-order fingerprint', 11.5, fpA.tealInk, 'middle'),
            paTxt(320, 308, 'two trials, one constant — a census that repeats itself is a census you can trust', 12.5, fpA.tealInk, 'middle'),
          ]) }] },
        { q: 'The NCERT Table 3.2 census for 2NO + O₂ → 2NO₂ reports four experiments: ([NO]₀, [O₂]₀, initial rate) = (0.30, 0.30, 0.096), (0.60, 0.30, 0.384), (0.30, 0.60, 0.192), (0.60, 0.60, 0.768), all in mol L⁻¹ and mol L⁻¹s⁻¹. Determine the rate law and k with units, and state why the exponents must still be called experimental.',
          solution: ['Sweep the monoxide (experiments 1→2): [O₂] fixed at 0.30 while [NO] doubles 0.30 → 0.60, and the rate rises 0.096 → 0.384 — exactly ×4.', 'Fit the power: ×2 census giving ×4 rate means order 2 in NO (4 = 2²).', 'Sweep the oxygen (experiments 1→3): [NO] fixed at 0.30 while [O₂] doubles, rate 0.096 → 0.192 — ×2, so order 1 in O₂.', 'Assemble and price: rate = k[NO]²[O₂]; k = 0.096 ÷ (0.30 × 0.30 × 0.30) = 0.096 ÷ 0.027 = 3.56 mol⁻²L²s⁻¹ — and experiment 4 returns 0.768 ÷ 0.216 = 3.56.', 'Name the honesty note: here the exponents (2 and 1) happen to match the coefficients of 2NO + O₂, but that agreement is a coincidence of this mechanism — the orders were read from the sweeps, not from the equation, and most mechanisms (the fluorine register is the standing counter-example) refuse to cooperate.'],
          answer: 'rate = k[NO]²[O₂] with k = 3.56 mol⁻²L²s⁻¹ — third order overall; the coefficient match is coincidence, the sweeps are the evidence' },
      ] },
      { level: 'L5', questions: [
        { q: 'Nitrosyl chloride forms by 2NO + Cl₂ → 2NOCl. Initial-rate trials: ([NO], [Cl₂], rate) = (0.10, 0.10, 0.00300), (0.10, 0.15, 0.00450), (0.15, 0.10, 0.00675), in mol L⁻¹ and mol L⁻¹s⁻¹. Using the ratio method, determine both orders, write the rate law, and price k with units.',
          solution: ['Sweep the chlorine (trials 1→2): [NO] fixed; census ratio [Cl₂]₂/[Cl₂]₁ = 0.15/0.10 = 1.5; rate ratio = 0.00450/0.00300 = 1.5.', 'Fit the exponent: 1.5 = 1.5¹, so order in Cl₂ = 1.', 'Sweep the monoxide (trials 1→3): [Cl₂] fixed; census ratio = 0.15/0.10 = 1.5; rate ratio = 0.00675/0.00300 = 2.25 — and 2.25 = 1.5², so order in NO = 2 (the log route gives the same: log 2.25 ÷ log 1.5 = 2).', 'Assemble: rate = k[NO]²[Cl₂], overall order 3 — expect L²mol⁻²s⁻¹ on the constant.', 'Price k from trial 1: k = 0.00300 ÷ (0.10 × 0.10 × 0.10) = 0.00300 ÷ 0.0010 = 3.0 mol⁻²L²s⁻¹; verify on trial 3: 0.00675 ÷ (0.15 × 0.15 × 0.10) = 3.0.'],
          answer: 'order 2 in NO, order 1 in Cl₂; rate = k[NO]²[Cl₂]; k = 3.0 mol⁻²L²s⁻¹',
          figures: [{ caption: 'the ratio-method decision walk: the three trials verbatim, two sweeps fitting 1.5 = 1.5¹ and 2.25 = 1.5², and the assembled law priced at k = 3.0 mol⁻²L²s⁻¹.', svg: fphysA(680, 350, 'Ratio method decision walk with data strip, two sweep boxes and the priced rate law', [
            paTxt(340, 24, 'the ratio-method decision walk (Ex 12.5 register)', 15, fpA.ink, 'middle', '700'),
            paBox(40, 52, 600, 54, fpA.panel, fpA.sep),
            paTxt(340, 74, '2NO + Cl₂ → 2NOCl — initial-rate data ([NO] / [Cl₂] / rate)', 12.5, fpA.ink, 'middle', '700'),
            paTxt(340, 94, 't1: 0.10 / 0.10 / 0.00300 · t2: 0.10 / 0.15 / 0.00450 · t3: 0.15 / 0.10 / 0.00675', 12, fpA.ink, 'middle'),
            paArrow(220, 110, 185, 120, fpA.mid, 2),
            paArrow(460, 110, 495, 120, fpA.mid, 2),
            paBox(40, 122, 290, 92, fpA.white, fpA.sep),
            paTxt(185, 144, 'sweep [Cl₂] (t1→t2)', 12.5, fpA.amber, 'middle', '700'),
            paTxt(185, 166, '1.5 = 0.15/0.10 · 1.5 = 0.00450/0.00300', 11.5, fpA.ink, 'middle'),
            paTxt(185, 188, '1.5 = 1.5¹ → order in Cl₂ = 1', 12, fpA.tealInk, 'middle', '700'),
            paBox(350, 122, 290, 92, fpA.white, fpA.sep),
            paTxt(495, 144, 'sweep [NO] (t1→t3)', 12.5, fpA.amber, 'middle', '700'),
            paTxt(495, 166, '1.5 = 0.15/0.10 · 2.25 = 0.00675/0.00300', 11.5, fpA.ink, 'middle'),
            paTxt(495, 188, '2.25 = 1.5² → order in NO = 2', 12, fpA.tealInk, 'middle', '700'),
            paBox(40, 230, 600, 62, fpA.white, fpA.sep),
            paTxt(340, 254, 'rate = k[NO]²[Cl₂] — assemble and price', 13, fpA.ink, 'middle', '700'),
            paTxt(340, 276, 'k = 0.00300 ÷ (0.10 × 0.10 × 0.10) = 3.0 mol⁻²L²s⁻¹', 12.5, fpA.tealInk, 'middle', '700'),
            paTxt(340, 318, 'the ratio method: one exponent per sweep — logs when the ratios are messy', 12.5, fpA.tealInk, 'middle'),
          ]) }] },
        { q: 'The hypochlorite-iodide register: OCl⁻ + I⁻ → OI⁻ + Cl⁻. Initial-rate trials: ([OCl⁻], [I⁻], rate) = (0.0040, 0.0020, 0.00184), (0.0020, 0.0040, 0.00092), (0.0020, 0.0020, 0.00046), in mol L⁻¹ and mol L⁻¹s⁻¹. Determine both orders, write the rate law, price k with units, and verify it on a second trial.',
          solution: ['Sweep the hypochlorite (trials 1→3): [I⁻] fixed at 0.0020 while [OCl⁻] HALVES 0.0040 → 0.0020, and the rate falls 0.00184 → 0.00046 — a factor of 4.', 'Fit the exponent: halving the census quartering the rate means 4 = 2² with the ratio inverted — order 2 in OCl⁻.', 'Sweep the iodide (trials 2→3): [OCl⁻] fixed at 0.0020 while [I⁻] halves 0.0040 → 0.0020, and the rate halves 0.00092 → 0.00046 — order 1 in I⁻.', 'Assemble and price: rate = k[OCl⁻]²[I⁻]; k = 0.00184 ÷ (0.0040 × 0.0040 × 0.0020) = 0.00184 ÷ 3.2×10⁻⁸ = 5.75×10⁴ mol⁻²L²s⁻¹.', 'Verify on trial 2: k = 0.00092 ÷ (0.0020 × 0.0020 × 0.0040) = 0.00092 ÷ 1.6×10⁻⁸ = 5.75×10⁴ — the constant holds, and the third-order units seal the law.'],
          answer: 'rate = k[OCl⁻]²[I⁻] with k = 5.75×10⁴ mol⁻²L²s⁻¹ — third order overall, verified on trial 2' },
      ] },
    ] },
  ],
}

export const lessonFphys602: Lesson = {
  id: 'pchem-integrated-equations',
  number: '6.2',
  title: 'Integrated Equations',
  concepts: ['the integrated rate laws', 'the three linear tests', 'first-order exponential decay', 'the half-life of a reaction', 'the half-life ladder', 'the 10-half-life completion rule', 'the second-order reciprocal form', 'scale-invariance of the first order'],
  objectives: [
    'Integrate the zero-, first- and second-order differential laws into their census-vs-time forms — [R] = [R]₀ − kt, [R] = [R]₀ exp(−kt), 1/[A] = kt + 1/[A]₀ — and move fluently between the ln costume, the common-log computing costume with its 2.303 bridge, and the exponential costume.',
    'Run the flagship NCERT Example 3.5 walk end to end: form the census ratio 1.24/0.20, take the common logarithm, multiply by 2.303/60, and land k = 0.0304 min⁻¹ with a units audit that confirms the first-order fingerprint.',
    'Apply the three linear tests as an order detector — [A] vs t, ln[A] vs t, 1/[A] vs t — and price k from whichever plot straightens, as in the H₂O₂ register (k = 0.116 h⁻¹) and the butadiene dimerization register (k = 5.76×10⁻² L mol⁻¹min⁻¹).',
    'Climb and descend the half-life ladder: t½ = 0.693/k for first order (census-independent), [R]₀/2k for zero order, 1/k[A]₀ for second order (self-slowing, 86.8 min for the butadiene register), and convert completion targets — 80% via ln 5/k, 99.9% via 9.97 ≈ 10 half-lives — into times.',
    'Read every register in both directions: from constants to predicted censuses and from measured drops, half-lives or masses back to constants, honoring scale-invariance (5 g → 3 g costs the same arithmetic as molar censuses).',
  ],
  prerequisites: ['pchem-rate-law-census', 'pchem-the-gibbs-engine'],
  sources: ['ncert-class12-chem-kinetics', 'openstax-chemistry-2e'],
  blocks: [
    { kind: 'heading', text: 'From Differential to Integrated: the Time Trail' },
    { kind: 'para', text: 'Lesson 6.1 built the differential instrument: rate = k[A]x[B]y with measured orders — a statement about how fast the census turns over NOW, at one instant, with the censuses attached. But no engineer and no examiner asks only about the instant; the questions that matter are temporal. How much stock remains after an hour? How long before the flask is effectively empty? When does a sample decay to a safe level? To answer those, the differential law must be integrated — turned from a statement about a slope into a statement about the whole curve. This lesson integrates the three orders that dominate the laboratory: zero, first and second. The payoff is a pair of working instruments. First, the integrated equations themselves — [R] = [R]₀ − kt for zero order, [R] = [R]₀ exp(−kt) for first, 1/[A] = kt + 1/[A]₀ for second — each predicting the census at ANY time from a single constant k. Second, the linear tests: every integrated law is a straight line on its own axes, so the order of any run is read off by finding which plot straightens. The half-life ladder and the 10-half-life completion rule are corollaries, walked below.' },
    { kind: 'para', text: 'The flagship register is NCERT Example 3.5: the gas-phase decomposition of dinitrogen pentoxide, N₂O₅(g) → 2NO₂(g) + ½O₂(g), a clean first-order run at 318 K. The census starts at [R]₀ = 1.24×10⁻² mol L⁻¹; after 60 minutes it stands at [R] = 0.20×10⁻² mol L⁻¹. The integrated law’s computing form reads k = (2.303/t)·log([R]₀/[R]) — one division, one logarithm, one multiplication. Feed the register in: the ratio 1.24/0.20 is 6.2, its common logarithm is 0.7924, and 2.303/60 = 0.03838 per minute; multiplying gives k = 0.03838 × 0.7924 = 0.0304 min⁻¹. Every mark of the walk is checkable: the ratio is dimensionless, the logarithm is dimensionless, and the only units that survive are min⁻¹ on the constant — the first-order fingerprint from lesson 6.1’s units ladder, now confirmed from the time side. The same walk reads backwards: with k = 0.0304 min⁻¹ in hand, the census at any future minute is one exponential away, and the half-life is 0.693/0.0304 = 22.8 min — the rung spacing the first figure below draws.' },
    { kind: 'figure', caption: 'the first-order decay curve with half-life rungs: N₂O₅ at 318 K falls from 1.24×10⁻² to 0.20×10⁻² mol L⁻¹ in 60 min — k = 0.0304 min⁻¹, t½ = 22.8 min, and each equal time step halves the census once more.', svg: fphysB(680, 400, 'First order decay curve of dinitrogen pentoxide with half life rungs and the 60 minute station marked', [
      pbTxt(340, 24, 'the first-order decay curve — N₂O₅ at 318 K, k = 0.0304 min⁻¹', 15, fpB.ink, 'middle', '700'),
      pbTxt(84, 50, '[R] (×10⁻² mol L⁻¹)', 12.5, fpB.ink, 'start', '700'),
      pbArrow(90, 300, 90, 62, fpB.ink, 1.8),
      pbArrow(84, 290, 640, 290, fpB.ink, 1.8),
      pbLine(84, 90, 90, 90, fpB.ink, 1.6),
      pbTxt(80, 94, '1.24', 11.5, fpB.ink, 'end'),
      pbLine(84, 190, 90, 190, fpB.ink, 1.6),
      pbTxt(80, 194, '0.62', 11.5, fpB.ink, 'end'),
      pbLine(84, 240, 90, 240, fpB.ink, 1.6),
      pbTxt(80, 244, '0.31', 11.5, fpB.ink, 'end'),
      pbTxt(80, 294, '0', 11.5, fpB.ink, 'end'),
      pbLine(170, 290, 170, 296, fpB.ink, 1.6),
      pbTxt(170, 310, '20', 11.5, fpB.ink, 'middle'),
      pbLine(260, 290, 260, 296, fpB.ink, 1.6),
      pbTxt(260, 310, '40', 11.5, fpB.ink, 'middle'),
      pbLine(350, 290, 350, 296, fpB.ink, 1.6),
      pbTxt(350, 310, '60', 11.5, fpB.ink, 'middle'),
      pbLine(440, 290, 440, 296, fpB.ink, 1.6),
      pbTxt(440, 310, '80', 11.5, fpB.ink, 'middle'),
      pbLine(530, 290, 530, 296, fpB.ink, 1.6),
      pbTxt(530, 310, '100', 11.5, fpB.ink, 'middle'),
      pbLine(620, 290, 620, 296, fpB.ink, 1.6),
      pbTxt(620, 310, '120', 11.5, fpB.ink, 'middle'),
      pbTxt(676, 310, 't (min)', 12, fpB.ink, 'end', '700'),
      pbLine(84, 190, 183, 190, fpB.mid, 1.4, '3 4'),
      pbLine(183, 190, 183, 290, fpB.mid, 1.4, '3 4'),
      pbLine(84, 240, 285, 240, fpB.mid, 1.4, '3 4'),
      pbLine(285, 240, 285, 290, fpB.mid, 1.4, '3 4'),
      pbLine(84, 265, 388, 265, fpB.mid, 1.4, '3 4'),
      pbLine(388, 265, 388, 290, fpB.mid, 1.4, '3 4'),
      pbLine(350, 258, 350, 290, fpB.teal, 1.8, '6 4'),
      pbDot(94, 90), pbDot(183, 190), pbDot(285, 240), pbDot(388, 265), pbDot(490, 278), pbDot(593, 284),
      pbDot(350, 258, fpB.teal),
      pbTxt(330, 232, '60 min: [R] = 0.20×10⁻²', 12, fpB.tealInk, 'middle', '700'),
      pbBox(398, 60, 244, 92, fpB.white, fpB.sep, 6),
      pbTxt(520, 82, 't½ rungs: 22.8 min apart', 12, fpB.ink, 'middle', '700'),
      pbTxt(520, 104, '1.24 → 0.62 → 0.31 → 0.155', 12, fpB.amber, 'middle', '700'),
      pbTxt(520, 126, 'equal time steps · equal ratio steps', 11.5, fpB.tealInk, 'middle'),
      pbTxt(340, 342, 'rungs halve the census on schedule — the exponential connects distant rungs exactly', 12.5, fpB.ink, 'middle'),
      pbTxt(340, 372, 'the curve never touches the axis: first-order decay has a tail, priced in half-lives', 12, fpB.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The figure’s rungs carry the deepest property of first-order decay: equal TIME steps produce equal RATIO steps. Each 22.8-minute rung — one half-life — cuts whatever census sits above it exactly in half: 1.24 falls to 0.62, the 0.62 to 0.31, the 0.31 to 0.155, and so on down a staircase that never quite touches the time axis. That is why the curve is called exponential and why “99% decomposed” still leaves a measurable tail: the tail is the same curve, self-similar at every scale. The 60-minute station sits where the arithmetic above landed — 0.20×10⁻² mol L⁻¹ — and it is deliberately NOT a rung: 60 minutes is 2.63 half-lives, which is why the census there is not a clean power-of-two fraction of 1.24 but the value the exponential formula delivers. Where the differential lesson said “the rate now is k times the census now”, the integrated law says the same thing accumulated: drop fast while the stock is high, drop slowly as it drains, halve on schedule forever.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-6-2-clock.webp', alt: 'An hourglass standing beside a row of laboratory flasks whose colored liquid fades gradually from left to right — decay over time, the visual register of an integrated rate law', caption: 'the lesson’s clock: an hourglass beside flasks fading in color — decay over time, lawful and measurable, once the equations are integrated.' },
    { kind: 'para', text: 'Why a logarithm on the computing form? Because integrating d[R]/[R] — the census divided by itself — is the one move that makes the falling rate tractable, and the antilogarithm returns the census itself. The logarithm also explains the lesson’s most practical labor-saving trick: for a first-order run, ANY proportional measure of the census can stand in for concentration — total pressure for a gas decomposing in a sealed vessel, absorbance in a spectrometer cell, even the raw mass of solid reactant — because every such measure divides out of the ratio [R]₀/[R]. A run with k = 1.15×10⁻³ s⁻¹ that starts with 5 grams of reactant and ends with 3 grams needs only the ratio 5/3 in the same formula that handled 1.24 and 0.20 — the absolute scale never enters, and that insensitivity is scale-invariance, the first order’s signature. The units tell the same story: s⁻¹, pure per-time, no census unit left, so the census can be anything that halves on schedule. Later lessons hang radiocarbon dating and isotope clocks on exactly this hook.' },
    { kind: 'callout', tone: 'insight', title: 'One law, three costumes — and the 2.303 bridge between them', text: 'The first-order law is one statement wearing three coats: the ln costume, ln([R]₀/[R]) = kt, the mathematician’s native tongue; the common-log costume, k = (2.303/t)·log([R]₀/[R]), sized for a slide rule or an exam table of two-digit logs; and the exponential costume, [R] = [R]₀ exp(−kt), the form that makes the curve’s shape visible. The 2.303 is not physics — it is ln 10, the conversion toll between natural and common logarithms, and it appears in EVERY first-order computing formula for exactly that reason. Fluency matters more than preference: the ln form prices slopes from plots, the log form computes k from endpoints, the exponential form predicts censuses. A student who can translate between the three on sight can answer the same question three ways and catch a slip in any one of them.' },
    { kind: 'heading', text: 'The First-Order Law, Derived' },
    { kind: 'para', text: 'The derivation deserves its full walk, because every later register — the plots, the half-lives, the 10-half-life rule — is a corollary of these few moves. The input is the differential law from lesson 6.1, specialized to a single reactant A consumed in a first-order run: the instantaneous rate −d[A]/dt equals k[A]. The output wanted is [A] as a function of t — the whole time trail, not just the slope at one instant. The bridge between them is the calculus of separation: rearrange so that everything census-like sits on one side and everything time-like on the other, integrate each side over its own variable between the starting state (census [A]₀ at time zero) and the state asked about (census [A] at time t), and the logarithm appears on the census side exactly as the flagship register promised. No physics enters beyond the rate law itself — which is why the same integration serves the radioactive decay of nuclei, the drainage of N₂O₅, and the isomerization of cyclobutane alike.' },
    { kind: 'derivation', title: 'Deriving the first-order integrated law from −d[A]/dt = k[A]', statement: 'The differential law is a slope; the integrated law is a curve. Four moves — separate, integrate, exponentiate, and take common logs — carry one into the other, and the half-life falls out as a corollary with no census left in it.', steps: [
      { label: 'Start from the differential law', explanation: 'Lesson 6.1’s measured order 1 in A turns the general rate law into this single line: the census falls at a pace proportional to the census itself.', formula: '-\\frac{d[\\text{A}]}{dt} = k\\,[\\text{A}]' },
      { label: 'Separate the variables', explanation: 'Divide both sides by [A] so the census sits alone with its differential on the left and time with its differential on the right — the equation is now ready to integrate term by term.', formula: '\\frac{d[\\text{A}]}{[\\text{A}]} = -k\\,dt' },
      { label: 'Integrate between the limits', explanation: 'Integrate the left side from [A]₀ (at t = 0) to [A] (at t), and the right side from 0 to t; the census integral is the natural logarithm, and the time integral is k times t.', formula: '\\int_{[\\text{A}]_0}^{[\\text{A}]} \\frac{d[\\text{A}]}{[\\text{A}]} = -k\\int_0^{t} dt \\;\\Longrightarrow\\; \\ln\\frac{[\\text{A}]}{[\\text{A}]_0} = -kt' },
      { label: 'The ln costume', explanation: 'Multiply through by −1 and absorb the logs into one ratio: the difference of logs is the log of the quotient — the straight-line form a plot of ln[A] against t will trace.', formula: '\\ln\\frac{[\\text{A}]_0}{[\\text{A}]} = kt \\quad\\Longleftrightarrow\\quad \\ln[\\text{A}] = -kt + \\ln[\\text{A}]_0' },
      { label: 'The exponential costume', explanation: 'Exponentiate both sides to return the census itself: the starting stock multiplied by the survival fraction — the curve the first figure drew, rung by rung.', formula: '[\\text{A}] = [\\text{A}]_0\\,e^{-kt}' },
      { label: 'The common-log computing costume', explanation: 'Divide the ln form by ln 10 = 2.303 to move to common logs — the two-digit-log form every hand computation and the flagship register actually uses.', formula: 'k = \\frac{2.303}{t}\\,\\log\\frac{[\\text{A}]_0}{[\\text{A}]}' },
      { label: 'The half-life corollary', explanation: 'Set [A] = [A]₀/2: the ratio becomes 2, its ln is ln 2 = 0.693, and the census cancels entirely — every first-order rung takes equally long, whatever the stock.', formula: 't_{1/2} = \\frac{\\ln 2}{k} = \\frac{0.693}{k}' },
    ], result: 'ln([A]₀/[A]) = kt — equivalently [A] = [A]₀ exp(−kt) or k = (2.303/t)·log([A]₀/[A]) — with half-life t½ = 0.693/k, independent of the starting census. Three costumes, one law, and a clock that runs the same at every depth.' },
    { kind: 'para', text: 'The ln costume turns order-determination into a ruler test, and the OpenStax Example 12.7 register is its cleanest demonstration. Hydrogen peroxide decomposes at 40 °C, 2H₂O₂ → 2H₂O + O₂, with censuses measured every six hours: 1.000, 0.500, 0.250, 0.125 and 0.0625 mol L⁻¹ at t = 0, 6, 12, 18 and 24 h. Read the data before plotting: the census HALVES at every step — a built-in announcement of first-order behavior, since equal halving times are the first order’s signature. The ln register confirms: ln 1.000 = 0, ln 0.500 = −0.693, ln 0.250 = −1.386, ln 0.125 = −2.079, ln 0.0625 = −2.772 — five points on one straight line with slope −0.116 h⁻¹, and the slope IS −k, so k = 0.116 h⁻¹. The data route and the halving route agree perfectly: t½ = 6 h and k = 0.693/6 = 0.116 h⁻¹. One register, two independent readings of the same constant — the kind of cross-check that converts a curve fit into a measured fact.' },
    { kind: 'figure', caption: 'the three integrated-law panels: the same decay data fitted as [A] vs t (curved, no verdict alone), ln[A] vs t (a falling straight line, slope −k — first order) and 1/[A] vs t (a rising straight line, slope +k — second order).', svg: fphysB(680, 340, 'Three linear test panels plotting concentration, natural log and reciprocal concentration against time', [
      pbTxt(340, 24, 'the three linear tests — one dataset, three frames', 15, fpB.ink, 'middle', '700'),
      pbBox(36, 66, 196, 200, fpB.white, fpB.sep),
      pbBox(242, 66, 196, 200, fpB.white, fpB.sep),
      pbBox(448, 66, 196, 200, fpB.white, fpB.sep),
      pbTxt(134, 88, '[A] vs t', 12.5, fpB.tealInk, 'middle', '700'),
      pbTxt(340, 88, 'ln[A] vs t', 12.5, fpB.tealInk, 'middle', '700'),
      pbTxt(546, 88, '1/[A] vs t', 12.5, fpB.tealInk, 'middle', '700'),
      pbArrow(60, 240, 60, 110, fpB.ink, 1.6),
      pbArrow(56, 240, 214, 240, fpB.ink, 1.6),
      pbLine(60, 130, 100, 190, fpB.ink, 2),
      pbLine(100, 190, 140, 220, fpB.ink, 2),
      pbLine(140, 220, 176, 232, fpB.ink, 2),
      pbLine(176, 232, 210, 238, fpB.ink, 2),
      pbArrow(266, 240, 266, 110, fpB.ink, 1.6),
      pbArrow(262, 240, 420, 240, fpB.ink, 1.6),
      pbLine(266, 130, 416, 225, fpB.amber, 2.6),
      pbArrow(472, 240, 472, 110, fpB.ink, 1.6),
      pbArrow(468, 240, 626, 240, fpB.ink, 1.6),
      pbLine(472, 225, 622, 130, fpB.amber, 2.6),
      pbTxt(134, 292, 'curved — no verdict alone', 12, fpB.ink, 'middle', '700'),
      pbTxt(134, 310, 'if it straightened instead: zero order', 11.5, fpB.tealInk, 'middle'),
      pbTxt(340, 292, 'straight, falling · slope −k', 12, fpB.ink, 'middle', '700'),
      pbTxt(340, 310, '→ first order', 12, fpB.amber, 'middle', '700'),
      pbTxt(546, 292, 'straight, rising · slope +k', 12, fpB.ink, 'middle', '700'),
      pbTxt(546, 310, '→ second order', 12, fpB.amber, 'middle', '700'),
      pbTxt(340, 330, 'one decay dataset, three fits — keep the frame that stays straight and price k from its slope', 12.5, fpB.ink, 'middle'),
    ]) },
    { kind: 'heading', text: 'The Three Linear Tests' },
    { kind: 'para', text: 'The three integrated laws line up as a census of straight lines, and the detective’s rule is simple: the plot that straightens names the order. Zero order integrates to [R] = [R]₀ − kt — a straight line on [R] vs t itself, falling with slope −k; the census actually reaches zero at the finite time [R]₀/k, the only order that truly empties the flask. First order gives the ln line, falling with slope −k, the exponential tail that never quite lands. Second order integrates to 1/[A] = kt + 1/[A]₀ — a straight line RISING on the reciprocal axes with slope +k. Every one of these frames can be fitted to the same decay data, so honesty demands trying all three and keeping the one that stays straight. The OpenStax Example 12.8 register is the second-order showcase: the dimerization of butadiene, 2C₄H₆ → C₈H₁₂, with k = 5.76×10⁻² L mol⁻¹min⁻¹ and starting census [A]₀ = 0.200 mol L⁻¹ — the reciprocal form is the tool the next paragraph puts to work.' },
    { kind: 'table', caption: 'the integrated-law census: differential law, integrated law, straight-line test, half-life and units of k for orders zero, one and two — the table every integrated-law question is answered from', head: ['order', 'differential law', 'integrated law', 'straight-line plot · slope', 'half-life', 'units of k'], rows: [
      ['0', 'rate = k', '[R] = [R]₀ − kt', '[R] vs t · slope −k', '[R]₀/2k — grows with the stock', 'mol L⁻¹s⁻¹'],
      ['1', 'rate = k[R]', '[R] = [R]₀ exp(−kt); ln([R]₀/[R]) = kt', 'ln[R] vs t · slope −k', '0.693/k — census-independent', 's⁻¹'],
      ['2', 'rate = k[A]²', '1/[A] = kt + 1/[A]₀', '1/[A] vs t · slope +k', '1/k[A]₀ — doubles as it drains', 'L mol⁻¹s⁻¹'],
    ] },
    { kind: 'para', text: 'The butadiene walk shows the reciprocal form earning its keep as a predictor. Ask the register’s question: with k = 5.76×10⁻² L mol⁻¹min⁻¹ and [A]₀ = 0.200 mol L⁻¹, what census of monomer survives 10.0 minutes of dimerization? The integrated second-order law rearranges to 1/[A]t = kt + 1/[A]₀. The starting reciprocal is 1/0.200 = 5.00 L mol⁻¹; the accumulation term is 5.76×10⁻² × 10.0 = 0.576 L mol⁻¹; the sum is 5.576, quoted as 5.58 L mol⁻¹ in the book. One final inversion returns the census: [A]t = 1/5.58 = 0.179 mol L⁻¹ — roughly nine-tenths of the stock still free as monomer after ten minutes. Notice the arithmetic discipline: the units ride through every term, L mol⁻¹ on the reciprocals and L mol⁻¹min⁻¹ × min on the accumulation, so the answer cannot be mis-scaled. A zero-order or first-order frame would have predicted a different census — the reciprocal test on the real data is what licensed this form in the first place.' },
    { kind: 'callout', tone: 'warn', title: 'The second-order half-life is not a constant', text: 'Apply t½ = 0.693/k to a second-order run and every downstream number is wrong. The second-order half-life is t½ = 1/k[A]₀, and it carries the census in it: for the butadiene register at [A]₀ = 0.200 mol L⁻¹ it is 1/(5.76×10⁻² × 0.200) = 86.8 min — but as the monomer drains, each subsequent halving takes LONGER, doubling with every rung: 86.8 min for the first halving, about 173.6 min for the next, 347.2 min for the one after. The units of k already sounded the alarm — L mol⁻¹min⁻¹ cannot feed the census-free 0.693/k formula, which demands pure per-time. Zero order fails the same formula from the other side: its half-life [R]₀/2k SHRINKS as the stock drains. Only first order owns a constant half-life; check the order before quoting any t½.' },
    { kind: 'heading', text: 'The Half-Life Ladder' },
    { kind: 'para', text: 'Half-life is the ladder by which decay is climbed and quoted, and for the first order it is the cleanest constant in kinetics: t½ = 0.693/k, carrying no census at all. Set [A] = [A]₀/2 in the integrated law and the concentration cancels entirely. The ladder the world’s registers climb is astonishingly wide. NCERT intext 3.6’s sulfuryl chloride, SO₂Cl₂ → SO₂ + Cl₂, halves in 60 minutes; from t½ = 0.693/k, k = 0.693/3600 s = 1.925×10⁻⁴ s⁻¹ — a rate constant priced from a half-life, with no concentration data ever taken. The H₂O₂ register above sits at 6 hours per rung. And at the far end, NCERT Example 3.7 quotes k = 5.5×10⁻¹⁴ s⁻¹ for a run whose half-life is 0.693/5.5×10⁻¹⁴ = 1.26×10¹³ s — about four hundred thousand years, a geologic pace at which “waiting” is literal. One formula spans twenty orders of magnitude of time: the ladder is the exponential made quotable.' },
    { kind: 'figure', caption: 'the half-life ladder: four first-order stations from 75.3 s (cyclobutane at 500 °C) through 60 min (SO₂Cl₂) and 6 h (H₂O₂ at 40 °C) up to 1.26×10¹³ s (Ex 3.7) — every rung priced by the same division t½ = 0.693/k.', svg: fphysB(680, 400, 'Half life ladder with four stations from 75 seconds to 1.26 times ten to the thirteenth seconds', [
      pbTxt(340, 24, 'the half-life ladder — one division climbs every rung', 15, fpB.ink, 'middle', '700'),
      pbTxt(340, 44, 't½ = 0.693/k for every first-order run — the census cancels', 12.5, fpB.tealInk, 'middle', '700'),
      pbArrow(150, 340, 150, 70, fpB.ink, 1.8),
      pbTxt(142, 66, 't½', 12.5, fpB.ink, 'end', '700'),
      pbLine(150, 315, 620, 315, fpB.sep, 2.2),
      pbDot(150, 315, fpB.amber),
      pbTxt(162, 308, 't½ = 75.3 s', 12.5, fpB.ink, 'start', '700'),
      pbTxt(162, 330, 'cyclobutane → 2C₂H₄ at 500 °C · k = 9.2×10⁻³ s⁻¹', 12, fpB.ink, 'start'),
      pbLine(150, 245, 620, 245, fpB.sep, 2.2),
      pbDot(150, 245, fpB.amber),
      pbTxt(162, 238, 't½ = 60 min = 3.6×10³ s', 12.5, fpB.ink, 'start', '700'),
      pbTxt(162, 260, 'SO₂Cl₂ → SO₂ + Cl₂ · k = 1.925×10⁻⁴ s⁻¹ (intext 3.6)', 12, fpB.ink, 'start'),
      pbLine(150, 175, 620, 175, fpB.sep, 2.2),
      pbDot(150, 175, fpB.amber),
      pbTxt(162, 168, 't½ = 6 h = 2.16×10⁴ s', 12.5, fpB.ink, 'start', '700'),
      pbTxt(162, 190, 'H₂O₂ at 40 °C · k = 0.116 h⁻¹ = 3.21×10⁻⁵ s⁻¹', 12, fpB.ink, 'start'),
      pbLine(150, 105, 620, 105, fpB.sep, 2.2),
      pbDot(150, 105, fpB.amber),
      pbTxt(162, 98, 't½ = 1.26×10¹³ s ≈ 4×10⁵ years', 12.5, fpB.ink, 'start', '700'),
      pbTxt(162, 120, 'the geologic run · k = 5.5×10⁻¹⁴ s⁻¹ (Ex 3.7)', 12, fpB.ink, 'start'),
      pbBox(60, 354, 560, 34, fpB.panel, fpB.teal, 6),
      pbTxt(340, 376, 'set [R] = [R]₀/2 in ln([R]₀/[R]) = kt → t½ = 0.693/k — twenty orders of magnitude, one formula', 12.5, fpB.ink, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'The ladder reads both directions, and OpenStax Example 12.11 climbs it backwards: given a measured half-life, price the constant. The same H₂O₂ decomposition at 40 °C shows a half-life of 2.16×10⁴ s — which is exactly 6 hours, the register above wearing seconds — so k = 0.693/2.16×10⁴ = 3.21×10⁻⁵ s⁻¹. Now audit the units across costumes: 3.21×10⁻⁵ s⁻¹ multiplied by 3600 s per hour gives 0.116 h⁻¹ — the same constant the ln-plot delivered. Two independent routes, two unit costumes, one physical fact: that is what a sealed register looks like. The cyclobutane register, cyclobutane → 2C₂H₄ at 500 °C with k = 9.2×10⁻³ s⁻¹, adds the fractional-lives trick: an 80.0% decomposition leaves 20% standing, so [R]₀/[R] = 5 and t = ln 5/k = 1.609/9.2×10⁻³ ≈ 175 s — any completion fraction is one logarithm away, because ln([R]₀/[R]) is the only thing the first-order formula ever asks for. The same ratio logic prices any target: 90% decomposition would need log 10 and t = 2.303/k ≈ 250 s — every completion percentage is one logarithm away from the constant.' },
    { kind: 'para', text: 'The scale-invariance flagged in the opening deserves its own walk, because it makes first-order arithmetic forgiving in examinations and far-reaching in practice. NCERT intext 3.5 poses it with masses instead of molarities: a first-order run with k = 1.15×10⁻³ s⁻¹, asked how long 5 g of reactant takes to fall to 3 g. Grams are not mol L⁻¹ — and for a first-order run it does not matter: the integrated law consumes only the ratio 5/3. The computing form gives t = (2.303/1.15×10⁻³) × log(5/3): the prefactor 2.303/1.15×10⁻³ is 2.0×10³ s (the check 1.15×10⁻³ × 2000 = 2.3 is exact), log 1.667 = 0.2218, and the product is 2.0×10³ × 0.2218 ≈ 444 s — about seven and a half minutes. The same k would deliver the same time for 5 tonnes falling to 3 tonnes. That insensitivity to absolute size is the operational meaning of “s⁻¹”: the constant times the census, in ANY census units whatsoever, reproduces the pace.' },
    { kind: 'callout', tone: 'exam', title: 'Read the plot first, then the number', text: 'Integrated-law questions reward a fixed order of operations. Step one: identify the order BEFORE computing — from the units of k (s⁻¹ first; L mol⁻¹s⁻¹ second; mol L⁻¹s⁻¹ zero), from which plot straightens, or from a constant half-life versus a growing one. Step two: write the matching integrated form; using the 0.693/k ladder on a second-order register is the classic disqualifier. Step three: carry units through every term of the computation, exactly as the butadiene walk did. Step four: sanity-check against the ladder — a “99.9% time” smaller than the half-life, or a k whose units disagree with its order, is a slip announcing itself before the examiner finds it. And when a completion target like 80% or 99% appears, go straight to the ratio: ln([R]₀/[R]) is the whole question.' },
    { kind: 'heading', text: 'Completion Times and the 10-Half-Life Rule' },
    { kind: 'para', text: 'Completion times expose the exponential’s peculiar honesty: a first-order run never mathematically ends. NCERT Example 3.8 asks the practical version — how long to reach 99.9% completion, the point at which the tail has stopped mattering? The remaining census is 0.1% of the stock, so [R]₀/[R] = 1000 and t = (2.303/k)·log 1000 = 6.909/k. The half-life, as always, is 0.693/k, and the ratio is 6.909/0.693 = 9.97 ≈ 10 — ten half-lives, a number worth memorizing because it converts any t½ into a practical end-of-run: the H₂O₂ register at 6 hours per half-life is “done” in about 60 hours; the sulfuryl chloride run in about 10 hours. NCERT Exercise 3.18 runs the same logic one notch down: 99% completion needs log 100, so t₉₉ = 4.606/k — exactly twice the 90% time of 2.303/k, since doubling the logarithm of the ratio doubles the time. Each extra “nine” costs roughly one more rung of the staircase the figure below climbs.' },
    { kind: 'example', title: 'The 99.9% completion walk — NCERT Example 3.8', steps: [
      'Set the target: 99.9% completion leaves 0.1% of the census standing, so the ratio the logarithm consumes is [R]₀/[R] = 1000.',
      'Write the computing form with the ratio in place: t = (2.303/k) × log 1000, and log 1000 = 3 exactly.',
      'Multiply through: t = 2.303 × 3 ÷ k = 6.909/k — the completion time expressed purely in terms of the rate constant.',
      'Compare with the half-life: t½ = 0.693/k, so the ratio t/t½ = 6.909/0.693 = 9.97 ≈ 10 — the completion costs about ten rungs.',
      'Carry the meaning: whatever the run, 99.9% costs about 10 half-lives — for t½ = 6 h (H₂O₂ at 40 °C) that is ≈ 60 h, and for t½ = 75.3 s (cyclobutane) about 750 s. The 10-t½ rule is the practical definition of “done” for first-order decay.',
    ], answer: 't(99.9%) = 6.909/k = 9.97 t½ ≈ 10 t½ — first-order runs end, for practical purposes, after ten half-lives' },
    { kind: 'figure', caption: 'the 99.9% staircase: percent decomposed against half-lives — 50% at one rung, 75% at two, 87.5% at three, then the flattening tail to 99.9% at 9.97 ≈ 10 half-lives; each extra nine of purity costs another rung.', svg: fphysB(680, 360, 'Staircase of percent decomposed against half lives reaching 99.9 percent at ten half lives', [
      pbTxt(340, 24, 'the 99.9% staircase — 9.97 ≈ 10 half-lives', 15, fpB.ink, 'middle', '700'),
      pbTxt(100, 84, '% decomposed', 12, fpB.ink, 'start', '700'),
      pbArrow(90, 310, 90, 70, fpB.ink, 1.8),
      pbArrow(86, 310, 630, 310, fpB.ink, 1.8),
      pbLine(90, 310, 143, 310, fpB.amber, 2.4),
      pbLine(143, 310, 143, 200, fpB.amber, 2.4),
      pbLine(143, 200, 196, 200, fpB.amber, 2.4),
      pbLine(196, 200, 196, 145, fpB.amber, 2.4),
      pbLine(196, 145, 249, 145, fpB.amber, 2.4),
      pbLine(249, 145, 249, 117, fpB.amber, 2.4),
      pbLine(249, 117, 302, 117, fpB.amber, 2.4),
      pbLine(302, 117, 302, 104, fpB.amber, 2.4),
      pbLine(302, 104, 355, 104, fpB.amber, 2.4),
      pbLine(355, 104, 355, 97, fpB.amber, 2.4),
      pbLine(355, 97, 408, 97, fpB.amber, 2.4),
      pbLine(408, 97, 408, 93, fpB.amber, 2.4),
      pbLine(408, 93, 461, 93, fpB.amber, 2.4),
      pbLine(461, 93, 461, 92, fpB.amber, 2.4),
      pbLine(461, 92, 514, 92, fpB.amber, 2.4),
      pbLine(514, 92, 514, 91, fpB.amber, 2.4),
      pbLine(514, 91, 567, 91, fpB.amber, 2.4),
      pbLine(567, 91, 567, 90, fpB.amber, 2.4),
      pbLine(567, 90, 620, 90, fpB.amber, 2.4),
      pbDot(620, 90, fpB.teal),
      pbTxt(139, 192, '50% · 1', 11.5, fpB.ink, 'end', '700'),
      pbTxt(192, 137, '75% · 2', 11.5, fpB.ink, 'end', '700'),
      pbTxt(245, 109, '87.5% · 3', 11.5, fpB.ink, 'end', '700'),
      pbTxt(298, 96, '93.8% · 4', 11.5, fpB.ink, 'end', '700'),
      pbTxt(351, 89, '96.9% · 5', 11.5, fpB.ink, 'end', '700'),
      pbTxt(457, 84, '99.2% · 7', 11.5, fpB.ink, 'end', '700'),
      pbTxt(616, 78, '99.9% · 10 t½', 12.5, fpB.tealInk, 'end', '700'),
      pbTxt(90, 328, '0', 10.5, fpB.ink, 'middle'),
      pbTxt(143, 328, '1', 10.5, fpB.ink, 'middle'),
      pbTxt(196, 328, '2', 10.5, fpB.ink, 'middle'),
      pbTxt(249, 328, '3', 10.5, fpB.ink, 'middle'),
      pbTxt(302, 328, '4', 10.5, fpB.ink, 'middle'),
      pbTxt(355, 328, '5', 10.5, fpB.ink, 'middle'),
      pbTxt(408, 328, '6', 10.5, fpB.ink, 'middle'),
      pbTxt(461, 328, '7', 10.5, fpB.ink, 'middle'),
      pbTxt(514, 328, '8', 10.5, fpB.ink, 'middle'),
      pbTxt(567, 328, '9', 10.5, fpB.ink, 'middle'),
      pbTxt(620, 328, '10', 10.5, fpB.ink, 'middle'),
      pbTxt(636, 314, 't½ units', 11.5, fpB.ink, 'start', '700'),
      pbTxt(340, 350, 't(99.9%) = 6.909/k and t½ = 0.693/k → ratio 9.97 ≈ 10 — below 0.1% remaining after ten rungs', 12.5, fpB.tealInk, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'The ladder has a sibling rule for the two orders that lack a census-independent half-life, and the contrast teaches as much as the formulas do. Zero order consumes census at a CONSTANT pace — [R] = [R]₀ − kt — so its half-life is [R]₀/2k: a more concentrated stock takes longer to halve, because the drain ignores how much is there. Second order inverts the pattern: t½ = 1/k[A]₀ grows as the census falls, each halving costing twice the last, the 86.8-minute rung of the butadiene register stretching as the monomer drains. Only the first order threads the needle — its pace falls in exact proportion to its census, so every halving takes exactly as long as the last. Zero order alone reaches census zero at the finite time [R]₀/k; first and second order approach the axis asymptotically, which is why the 10-half-life rule, not a zero-census moment, marks their practical ends. Know which order owns which behavior and every half-life question becomes a one-line lookup.' },
    { kind: 'callout', tone: 'historical', title: 'Wilhelmy, 1850 — the first integrated equation', text: 'The integrated law predates the word “kinetics”. In 1850 Ludwig Wilhelmy studied the acid-catalysed inversion of cane sugar, measured the reaction’s progress by polarimetry, and wrote down — in logarithmic form — exactly the first-order integrated law this lesson derived: the logarithm of the falling census is proportional to the elapsed time. Wilhelm Ostwald later systematized such measurements and coined the “order” vocabulary, and in 1884 Jacobus van’t Hoff’s Études de dynamique chimique put the differential and integrated laws, temperature dependence and equilibrium into one framework — work honored with the first Nobel Prize in Chemistry in 1901. The sugar register returns in a later lesson of this chapter as pseudo-first-order behavior; the machinery integrating it is the one built here, running for over a century and a half.' },
    { kind: 'heading', text: 'The Equations Sealed' },
    { kind: 'para', text: 'Seal the equations with the habits that make them a working clock rather than a page of formulas. Habit one: match the frame to the order before computing — s⁻¹ on the constant says first order and the ln/log form; L mol⁻¹s⁻¹ says second and the reciprocal form; mol L⁻¹s⁻¹ says zero and the straight drain. Habit two: carry units through every term of the integrated law; the butadiene walk worked because L mol⁻¹ rode each reciprocal and min cancelled on the accumulation term. Habit three: quote any long run in half-lives — 9.97 ≈ 10 for 99.9%, one more rung for each additional nine of purity — the exponential’s tail is priced in t½. Habit four: verify constants across costumes, as the H₂O₂ register’s 0.116 h⁻¹ and 3.21×10⁻⁵ s⁻¹ agree, and a cross-costume audit that disagrees is a misread order announcing itself before any examiner can. The habits cost nothing to carry and save minutes on every paper, because they convert each question from a choice among formulas into a lookup in one table.' },
    { kind: 'para', text: 'Every integrated law reads backwards as well as forwards, and the backwards reading is next lesson’s whole cargo: the reverse problems. Forward, this lesson predicted censuses from constants — 0.179 mol L⁻¹ of monomer after ten minutes, 0.20×10⁻² after sixty. Backward, the same equations turn data into constants: a measured half-life prices k (1.925×10⁻⁴ s⁻¹ from 60 minutes; 3.21×10⁻⁵ s⁻¹ from 2.16×10⁴ s); a measured drop prices k (0.0304 min⁻¹ from the 1.24 → 0.20 register); a measured completion time prices k (the 77.7-minute walk waiting in the exercises). Once k is priced, prediction is mechanical. The famous application — radiocarbon dating — is exactly this loop: the ¹⁴C half-life is known, the artifact’s remaining census is measured, and the age falls out of ln([R]₀/[R]) = kt. Master both directions of one equation and the subject’s whole time machinery is yours. The habit to plant now is the two-column read: what the data GAVE — census, time — on one side, what the equation RETURNS — k, or the next census — on the other; the same four moves wearing either direction.' },
    { kind: 'para', text: 'The equations also connect back to the prerequisite lesson’s thermodynamics, and the seam is worth walking once. The Gibbs engine prices the finish line: the equilibrium constant K says which census the run is headed for, and Le Chatelier’s principle says how that target shifts when the stock is taxed. But K is silent about the journey’s duration — a mixture can be immeasurably far from equilibrium in rate terms yet take centuries to get there, which is why diamonds persist against graphite’s thermodynamic verdict. The integrated equations are the journey’s timetable: they say WHEN the census passes each station on the route K has set. The subtlety worth carrying forward: near equilibrium the net pace is the difference of forward and reverse rates, and a first-order approach to an equilibrium census — [A] drifting exponentially toward its K-mandated value — is the same mathematics this lesson derived, with the finish line displaced from zero to the balance point. Thermodynamics draws the track; the integrated equations draw the timetable.' },
    { kind: 'para', text: 'The examination map of this lesson is a circuit of eight registers, and each tests a different muscle. Example 3.5’s N₂O₅ walk tests the computing form (0.0304 min⁻¹ from 1.24, 0.20 and 60). Example 12.7’s peroxide table tests plot-choice and slope-reading (0.116 h⁻¹). Example 12.8’s dimerization tests the reciprocal frame (5.58 → 0.179 mol L⁻¹). Example 12.11 tests the half-life route backwards (3.21×10⁻⁵ s⁻¹). Intext 3.6 tests t½ → k (1.925×10⁻⁴ s⁻¹); intext 3.5 tests the mass register (444 s); Example 12.12 tests the second-order half-life (86.8 min). Example 3.19’s walk — 30% decomposed in 40 minutes, so [R]₀/[R] = 1/0.70, k = 0.00892 min⁻¹ and t½ = 77.7 min — is the classic composite: integrated law first, half-life second. And Example 3.7’s 1.26×10¹³ s hangs the ladder’s far end. Every one is the same four moves — ratio, log, multiply, unit-audit — wearing different numbers. The circuits repeat year after year precisely because each register is small enough to verify by hand and rich enough to punish a misread order — exactly the balance a sealed examination question needs.' },
    { kind: 'para', text: 'Close with the clock the raster above shows: an hourglass beside flasks fading in color — one image of the same fact the equations encode, decay over time, measurable and lawful. Lesson 6.1 gave kinetics its speedometer; this lesson gives it the odometer and the clock. What was integrated is permanent: three linear tests that sort every simple run into zero, first or second order; three half-life laws — [R]₀/2k, 0.693/k, 1/k[A]₀ — each announcing its order on sight; the 10-half-life completion rule; and the computing form k = (2.303/t)·log([R]₀/[R]) that turns any two censuses and the time between them into a rate constant. The next lesson runs the machinery on real data and reverse problems — zero-order ammonia on tungsten, radiocarbon ages, data tables asking “which order?” — and the lesson after that folds in temperature, when k itself finally stops being constant. What remains for the reader is the drill: rerun each walk until the four moves are reflex, and the chapter’s later machinery — temperature, chains, catalysis — will land on prepared ground. The clock, meanwhile, is already ticking.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'For a first-order reaction, the half-life t½ equals —',
        options: ['0.693/k, independent of the starting census — the first order owns a census-independent half-life', '[R]₀/2k, growing as the starting stock grows', '1/k[R]₀, doubling as the census drains', '2.303/k, the same value for every order'],
        answer: 0,
        explain: 'Setting [A] = [A]₀/2 in ln([A]₀/[A]) = kt gives t½ = ln 2/k = 0.693/k with no census left in the formula (option A). Option B is the zero-order half-life, whose rungs shrink as the stock drains; option C is the second-order half-life, whose rungs stretch; option D confuses the 2.303 log-conversion factor with a half-life — 6.909/k is the 99.9% completion time, ten half-lives, not one.' },
      { q: 'A decay dataset is fitted three ways: [A] vs t curves downward, ln[A] vs t is a straight line, 1/[A] vs t curves upward. The reaction is —',
        options: ['zero order, because [A] falls', 'second order, because the 1/[A] frame was tried', 'fractional order, since two of the plots curve', 'first order — the ln[A] plot is the one that straightens, with slope −k'],
        answer: 3,
        explain: 'The linear test names the order: the integrated law that straightens on its own axes is the one that applies. A ln[A] vs t line with slope −k is the first-order fingerprint (option D). Option A mistakes decline for order — every order declines; option B tries the reciprocal frame without checking whether it stays straight; option C misreads curved fits as fractional orders — the rule is keep the plot that stays straight and discard the ones that bend.' },
      { q: 'For the butadiene dimerization, k = 5.76×10⁻² L mol⁻¹min⁻¹ and [A]₀ = 0.200 mol L⁻¹. The half-life of this run is —',
        options: ['0.693/k = 12.0 min', '86.8 min, and it stays 86.8 min for the whole run', '86.8 min at the start — and each later halving takes twice as long', '22.8 min, the same spacing as the N₂O₅ register'],
        answer: 2,
        explain: 'Second order: t½ = 1/k[A]₀ = 1/(5.76×10⁻² × 0.200) = 86.8 min (option C) — but it is NOT a constant: as the census halves, the next halving costs twice as long (173.6 min, then 347.2 min). Option A runs the first-order formula with wrong algebra; option B quotes the right number and denies the growth, the classic trap; option D imports another register’s constant. The units L mol⁻¹min⁻¹ had already announced second order.' },
      { q: 'A first-order run has k = 1.15×10⁻³ s⁻¹. The time for 5 g of reactant to fall to 3 g is —',
        options: ['impossible to compute without the molar mass and the volume', '(2.303/k) × log(5/3) ≈ 444 s — grams may stand in for mol L⁻¹ because only the ratio enters', '(2.303/k) × log(5 − 3) ≈ 663 s', 'exactly one half-life: 0.693/k ≈ 603 s'],
        answer: 1,
        explain: 'First-order integration consumes the ratio [R]₀/[R]; any proportional census measure — mass, pressure, absorbance — cancels identically, so t = (2.303/1.15×10⁻³) × log(5/3) = 2.0×10³ × 0.2218 ≈ 444 s (option B). Option A forgets scale-invariance; option C logs a difference instead of a ratio, a dimensional sin; option D mislabels the half-life as the answer when the ratio 5/3 = 1.667 is below 2 — the drop is less than one halving, so the time must come in UNDER t½, and 444 s does.' },
      { q: 'The time to 99.9% completion of a first-order run, compared with its half-life, is —',
        options: ['2 t½ — the tail collapses quickly', '5 t½, since 50% + 25% + 12.5% + 6.25% + 3.1% covers almost everything', '9.97 ≈ 10 t½ — the tail needs ten rungs to fall below 0.1% remaining', '100 t½, because 99.9 has three digits'],
        answer: 2,
        explain: '99.9% completion leaves 0.1% standing: [R]₀/[R] = 1000, so t = (2.303/k)·log 1000 = 6.909/k, and 6.909/0.693 = 9.97 ≈ 10 half-lives (option C). Option B’s five rungs reach only 96.9% decomposed; option A is roughly the 75% mark; option D counts digits instead of halvings. The 10-t½ rule converts any first-order half-life into a practical end-of-run — H₂O₂ at 6 h per rung is done in about 60 h.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'The first-order decomposition of sulfuryl chloride, SO₂Cl₂ → SO₂ + Cl₂, has a half-life of 60 minutes (NCERT intext 3.6). Compute k in min⁻¹ and in s⁻¹, then estimate the time to 99.9% completion.',
          solution: ['Split the knowns: the run is first order and t½ = 60 min, so the half-life law t½ = 0.693/k applies directly.', 'Price k in per-minute units: k = 0.693/60 = 1.155×10⁻² min⁻¹.', 'Convert to seconds: k = 0.693/3600 s = 1.925×10⁻⁴ s⁻¹ — the same constant wearing the second as its time unit.', 'Audit the units: min⁻¹ and s⁻¹ are pure per-time, the first-order fingerprint — no census unit may appear, and none does.', 'Extend to completion: 99.9% costs 9.97 ≈ 10 half-lives, so about 10 × 60 = 600 min — the 10-t½ rule turning one measured number into the whole timetable.'],
          answer: 'k = 1.155×10⁻² min⁻¹ = 1.925×10⁻⁴ s⁻¹; 99.9% completion in ≈ 10 t½ ≈ 600 min' },
        { q: 'A first-order reaction has k = 1.15×10⁻³ s⁻¹ (NCERT intext 3.5). How long will 5 g of this reactant take to reduce to 3 g? Justify why the answer needs neither the molar mass nor the volume.',
          solution: ['Frame the register: first order consumes the RATIO [R]₀/[R], so grams may replace mol L⁻¹ — the ratio 5/3 is all the formula needs.', 'Write the computing form: t = (2.303/k) × log([R]₀/[R]) = (2.303/1.15×10⁻³) × log(5/3).', 'Work the pieces: 2.303/1.15×10⁻³ = 2.0×10³ s (the check 1.15×10⁻³ × 2000 = 2.3 is exact) and log 1.667 = 0.2218.', 'Multiply: t = 2.0×10³ × 0.2218 ≈ 444 s — about seven and a half minutes.', 'Justify the scale claim: k carries pure s⁻¹ and the law contains only the census ratio, so any proportional measure of the census — mass, pressure, absorbance — cancels identically; 5 tonnes falling to 3 tonnes takes the same 444 s.'],
          answer: 't = (2.303/1.15×10⁻³) × log(5/3) ≈ 444 s — scale-invariance makes the absolute size irrelevant' },
      ] },
      { level: 'L3', questions: [
        { q: 'During the first-order thermal decomposition N₂O₅(g) → 2NO₂(g) + ½O₂(g) at 318 K (NCERT Example 3.5), the census falls from [R]₀ = 1.24×10⁻² to [R] = 0.20×10⁻² mol L⁻¹ in 60 minutes. Compute k in min⁻¹ and s⁻¹, and the half-life of the run.',
          solution: ['Ratio the census: [R]₀/[R] = 1.24/0.20 = 6.2 — dimensionless, exactly what the logarithm requires.', 'Take the common logarithm: log 6.2 = 0.7924.', 'Assemble the computing form: k = (2.303/t) × log([R]₀/[R]) = (2.303/60) × 0.7924 = 0.03838 × 0.7924 = 0.0304 min⁻¹.', 'Convert and audit: 0.0304 min⁻¹ ÷ 60 = 5.07×10⁻⁴ s⁻¹; both costumes are pure per-time — the first-order fingerprint confirmed from the units alone.', 'Price the rung spacing from the constant: t½ = 0.693/k = 0.693/0.0304 = 22.8 min — the equal rungs of the decay curve.'],
          answer: 'k = 0.0304 min⁻¹ = 5.07×10⁻⁴ s⁻¹; t½ = 0.693/k = 22.8 min',
          figures: [{ caption: 'the Example 3.5 computation walk: ratio, logarithm and prefactor in one ledger, the multiplication landing k = 0.0304 min⁻¹, and the verdict box with the s⁻¹ costume and the 22.8-min rung.', svg: fphysB(640, 330, 'Computation walk deriving the rate constant 0.0304 per minute from the dinitrogen pentoxide register', [
            pbTxt(320, 24, 'the Example 3.5 computation walk (N₂O₅ at 318 K)', 15, fpB.ink, 'middle', '700'),
            pbBox(40, 50, 560, 92, fpB.white, fpB.sep),
            pbTxt(320, 74, 'census ratio: 1.24 / 0.20 = 6.2 — dimensionless', 13, fpB.ink, 'middle', '700'),
            pbTxt(320, 96, 'log₁₀ 6.2 = 0.7924', 12.5, fpB.ink, 'middle'),
            pbTxt(320, 122, 'prefactor: 2.303 / 60 min = 0.03838 min⁻¹', 12.5, fpB.ink, 'middle'),
            pbBox(40, 158, 560, 56, fpB.white, fpB.sep),
            pbTxt(320, 182, 'k = 0.03838 × 0.7924 = 0.0304 min⁻¹', 13, fpB.tealInk, 'middle', '700'),
            pbTxt(320, 204, 'units audit: min⁻¹ — pure per-time, first-order fingerprint', 12, fpB.ink, 'middle'),
            pbBox(40, 230, 560, 56, fpB.panel, fpB.teal, 6),
            pbTxt(320, 252, 'k = 0.0304 min⁻¹ = 5.07×10⁻⁴ s⁻¹ · t½ = 0.693/k = 22.8 min', 13, fpB.ink, 'middle', '700'),
            pbTxt(320, 274, 'one register, two unit costumes, one constant', 11.5, fpB.tealInk, 'middle'),
            pbTxt(320, 312, 'ratio → log → multiply → unit-audit: the four moves of every integrated-law walk', 12.5, fpB.ink, 'middle'),
          ]) }] },
        { q: 'A first-order reaction is 30% decomposed in 40 minutes (NCERT Example 3.19). Compute the rate constant and the half-life, then predict the time for 70% decomposition.',
          solution: ['Convert the completion datum into a census ratio: 30% decomposed leaves 70% standing, so [R]₀/[R] = 1/0.70 = 1.429.', 'Take the logarithm: log 1.429 = 0.1549.', 'Price k from the computing form: k = (2.303/40) × 0.1549 = 0.05758 × 0.1549 = 0.00892 min⁻¹.', 'Turn the constant into the rung: t½ = 0.693/0.00892 = 77.7 min — the run’s own clock, with no more data needed.', 'Predict the 70% time: [R]₀/[R] = 1/0.30 = 3.333, log 3.333 = 0.5229, so t = (2.303/0.00892) × 0.5229 ≈ 135 min — any completion fraction is now one logarithm away.'],
          answer: 'k = 0.00892 min⁻¹; t½ = 77.7 min; 70% decomposition in ≈ 135 min' },
      ] },
      { level: 'L5', questions: [
        { q: 'The dimerization of butadiene, 2C₄H₆ → C₈H₁₂, is second order with k = 5.76×10⁻² L mol⁻¹min⁻¹ and [A]₀ = 0.200 mol L⁻¹ (OpenStax Example 12.8). Compute the monomer census after 10.0 min and after 20.0 min, the half-life at [A]₀, and explain why the half-life is not a constant.',
          solution: ['Assemble the reciprocal frame: 1/[A]t = kt + 1/[A]₀; the starting reciprocal is 1/0.200 = 5.00 L mol⁻¹.', 'Accumulate ten minutes: 5.76×10⁻² × 10.0 = 0.576 L mol⁻¹, so the sum is 5.00 + 0.576 = 5.58 L mol⁻¹ (exact sum 5.576).', 'Invert for the census: [A]t = 1/5.58 = 0.179 mol L⁻¹ at 10.0 min.', 'Repeat at 20.0 min: 5.00 + 5.76×10⁻² × 20 = 6.152 L mol⁻¹, so [A] = 0.163 mol L⁻¹ — the second ten minutes removed only 0.016 mol L⁻¹ where the first removed 0.021: the drain is self-slowing.', 'Price the rung and its growth: t½ = 1/k[A]₀ = 1/(5.76×10⁻² × 0.200) = 86.8 min at the start; halve the census and the next half-life doubles to 173.6 min — second-order decay, unlike the first order’s equal rungs, stretches as it drains.'],
          answer: '[A]t = 0.179 mol L⁻¹ at 10.0 min and 0.163 mol L⁻¹ at 20.0 min; t½ = 86.8 min at [A]₀, doubling with each later halving',
          figures: [{ caption: 'the butadiene reciprocal construction: the reciprocal frame with its 5.00 starting value and 0.576 accumulation, the 5.58 sum inverted to 0.179 mol L⁻¹, and the 86.8-min rung with its doubling warning.', svg: fphysB(640, 330, 'Butadiene reciprocal construction computing 0.179 molar after ten minutes with an 86.8 minute half life', [
            pbTxt(320, 24, 'the butadiene 1/[A] construction (Ex 12.8)', 15, fpB.ink, 'middle', '700'),
            pbBox(40, 50, 560, 92, fpB.white, fpB.sep),
            pbTxt(320, 74, 'reciprocal frame: 1/[A]t = kt + 1/[A]₀', 13, fpB.ink, 'middle', '700'),
            pbTxt(320, 96, 'starting reciprocal: 1/0.200 = 5.00 L mol⁻¹', 12.5, fpB.ink, 'middle'),
            pbTxt(320, 122, 'accumulation: 5.76×10⁻² × 10.0 = 0.576 L mol⁻¹', 12.5, fpB.ink, 'middle'),
            pbBox(40, 158, 560, 56, fpB.white, fpB.sep),
            pbTxt(320, 182, 'sum: 5.00 + 0.576 = 5.58 L mol⁻¹ (exact 5.576)', 12.5, fpB.ink, 'middle', '700'),
            pbTxt(320, 204, 'invert: [A]t = 1/5.58 = 0.179 mol L⁻¹', 12.5, fpB.tealInk, 'middle', '700'),
            pbBox(40, 230, 560, 56, fpB.panel, fpB.teal, 6),
            pbTxt(320, 252, '[A]t = 0.179 mol L⁻¹ · t½ = 1/(k[A]₀) = 86.8 min', 13, fpB.ink, 'middle', '700'),
            pbTxt(320, 274, 'the next halving costs 173.6 min — second-order decay is self-slowing', 11.5, fpB.tealInk, 'middle'),
            pbTxt(320, 312, 'the reciprocal climbs in a straight line while the census falls — the second-order signature', 12.5, fpB.ink, 'middle'),
          ]) }] },
        { q: 'Cyclobutane isomerizes to ethylene, cyclobutane → 2C₂H₄, first order with k = 9.2×10⁻³ s⁻¹ at 500 °C (OpenStax Example 12.6). Compute (a) the half-life, (b) the time for 80.0% decomposition, and (c) the fraction remaining after 10 half-lives — then state the practical meaning of (c).',
          solution: ['Price the rung: t½ = 0.693/k = 0.693/9.2×10⁻³ = 75.3 s — the equal rung spacing of this first-order run.', 'Frame the 80% datum: 80% decomposed leaves 20% standing, so [R]₀/[R] = 5 and t = ln 5/k.', 'Compute: ln 5 = 1.609, so t = 1.609/9.2×10⁻³ = 175 s — just over two rungs, as 20% remaining sits below the 25% left after two halvings.', 'Run ten rungs: after 10 t½ the fraction remaining is (1/2)¹⁰ = 9.77×10⁻⁴ ≈ 0.1% — that is, 99.9% decomposed.', 'Land the meaning: 10 t½ = 753 s ≈ 12.6 min marks the practical end of the run — the 9.97 ≈ 10 half-lives of the completion rule, computed from this register’s own ladder.'],
          answer: 't½ = 75.3 s; t(80%) = ln 5/k = 175 s; after 10 t½ only ≈ 0.1% remains — the run is practically over' },
      ] },
    ] },
  ],
}

export const lessonFphys603: Lesson = {
  id: 'pchem-order-detective',
  number: '6.3',
  title: 'Zeroth, First and the Reverse Problems',
  concepts: ['zero-order kinetics', 'catalytic surface saturation', 'first-order half-life constancy', 'second-order doubling half-life', 'the three linear tests', 'reverse problems', 'radiocarbon dating', 'the decision tree'],
  objectives: [
    'Read zero-order kinetics honestly: rate = k with the census irrelevant, the straight falling line of [A] against t, the half-life [A]₀/2k that shrinks as the register drains, and the NH₃-on-tungsten register priced at k = 1.3×10⁻⁶ mol L⁻¹s⁻¹.',
    'Run the first-order census backwards and forwards: constant t½ = 0.693/k regardless of census, the NCERT Ex 3.13 trio (3.465×10⁻³ s, 0.3465 min, 0.17325 y), and the 1/16-remaining = four half-lives folding law.',
    'Date a sample by radiocarbon: from 80% of living ¹⁴C with t½ = 5730 y to age = (5730/0.693) × ln(1/0.80) = 1844 y, the archetype first-order clock.',
    'Detect order from integrated data — which plot straightens, what its slope means — and price k from that slope (0.0614 L mol⁻¹s⁻¹ for the second-order register), then predict forward: [A] = 0.1353 M after 100 s at k = 2.0×10⁻² s⁻¹.',
    'Walk the reverse problems end to end: NCERT Ex 3.19 (30% in 40 min → k = 0.008922 min⁻¹ → t½ = 77.7 min) as the model write-up.',
  ],
  prerequisites: ['pchem-integrated-equations', 'pchem-ostwald-dilution'],
  sources: ['openstax-chemistry-2e', 'ncert-class12-chem-kinetics'],
  blocks: [
    { kind: 'heading', text: 'The Census That Will Not Budge: Zero Order' },
    { kind: 'para', text: 'The integrated laws of lesson 6.2 all share one hidden assumption: the rate cares about the census. First order ties the pace to [A], second order squares it, and every plot straightens or curls accordingly. But there is a fourth register the data keeps insisting on, and it looks almost like disobedience: the ZERO-order census, rate = k, a reaction that runs at full speed while the stock drains and does not even slow down as the shelf empties. Zero order does not mean no reaction — it means the rate is independent of concentration, and the slope of [A] against t is a constant −k from the first reading to the last. The integrated law follows in one step: d[A]/dt = −k integrates to [A] = [A]₀ − kt, so the census falls in a perfect straight line until it hits zero at t = [A]₀/k — and the 6.2 half-life ladder needs rewriting for this register, because [A]₀/2 falling by kt now takes t½ = [A]₀/2k, proportional to the starting stock rather than independent of it.' },
    { kind: 'para', text: 'Where does such lawlessness come from? Almost always from a surface. When a reaction runs ON a catalyst — ammonia decomposing on hot tungsten is the classic register — the catalyst holds a fixed number of sites, and if every site is occupied the reaction is already running flat out. Extra ammonia molecules queue up with nothing to do; the gas-phase census grows, but the working census — the adsorbed layer — never changes. The rate is set by the site turnover, not by the stock above it. OpenStax registers the tungsten census in its Example 12.10: NH₃ falls from 0.0028 mol L⁻¹ to 0.0015 mol L⁻¹ in 1000 s, and the drop of 0.0013 mol L⁻¹ over 1000 s prices the zero-order constant at k = 1.3×10⁻⁶ mol L⁻¹s⁻¹ — a rate that will still be quoted when the census has fallen another factor of two, because the surface never noticed the change.' },
    { kind: 'figure', caption: 'the zero-order line for NH₃ on tungsten: [NH₃] falling from 0.0028 M at a constant slope of 1.3×10⁻⁶ mol L⁻¹s⁻¹, the 1000 s register mark at 0.0015 M, the half-life rung at 17.95 min (about 18 minutes of drain), and the 34.6 min station where the census has thinned to 1.0×10⁻⁴ M — one straight line, slope −k, hitting zero at t = [A]₀/k.', svg: fphysC(680, 400, 'Zero-order decay line for ammonia on tungsten with register marks and half-life rung', [
      pcBox(20, 20, 640, 360, fpC.paper, fpC.sep),
      pcLine(90, 340, 650, 340, fpC.ink, 2), pcLine(90, 340, 90, 60, fpC.ink, 2),
      pcTxt(370, 375, 'time t (seconds)', 13, fpC.ink), pcTxt(58, 200, '[NH₃] (M)', 13, fpC.ink),
      pcLine(90, 78, 593, 340, fpC.teal, 2.6),
      pcDot(90, 78, fpC.orange), pcTxt(128, 68, '0.0028 M at t = 0', 12, fpC.ink, 'start'),
      pcDot(323, 200, fpC.orange), pcTxt(360, 214, '1000 s register: 0.0015 M', 12, fpC.ink, 'start'),
      pcLine(341, 340, 341, 170, fpC.amber, 1.6, '6 4'),
      pcTxt(341, 158, 't½ = 1077 s = 17.95 min ≈ 18 min', 12, fpC.amber),
      pcDot(575, 329, fpC.red), pcTxt(560, 315, '34.6 min: 1.0×10⁻⁴ M', 12, fpC.red, 'start'),
      pcTxt(600, 356, '2154 s', 12, fpC.ink),
      pcTxt(370, 40, 'zero order: [NH₃] = [NH₃]₀ − kt, slope −k = −1.3×10⁻⁶ mol L⁻¹s⁻¹', 13, fpC.tealInk, 'middle', '700'),
      pcTxt(370, 392, 'the drain runs at full speed until the shelf is empty — the surface never notices', 12, fpC.tealInk),
    ]) },
    { kind: 'para', text: 'The tungsten line earns its keep twice over. Forward, it predicts: from k = 1.3×10⁻⁶ mol L⁻¹s⁻¹ and [A]₀ = 0.0028 mol L⁻¹, the time to thin the census to 1.0×10⁻⁴ mol L⁻¹ is t = (0.0028 − 0.0001)/1.3×10⁻⁶ = 2077 s — 34.6 minutes — and the time to empty the shelf entirely is t = 0.0028/1.3×10⁻⁶ = 2154 s. Backward, it dates the register itself: the half-life is t½ = [A]₀/2k = 0.0014/1.3×10⁻⁶ = 1077 s, which is 17.95 minutes — call it 18 — and because the zero-order half-life carries the starting census inside it, the NEXT half-life is shorter: the second half drains from 0.0014 to 0.0007 in 538 s. That shrinking ladder is the zero-order fingerprint, exactly inverted from the first-order constancy this lesson meets next. Nothing about the chemistry changed between the rungs; only the bookkeeping of who sets the pace. The saturation story generalizes far beyond tungsten: every catalytic surface, every photochemical register of fixed intensity, and every enzyme running with its active sites full produces the same falling line, which is why the zero-order census keeps reappearing across the whole kinetic zoo rather than remaining a tungsten curiosity.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-6-3-tungsten.webp', alt: 'A heated metal filament glowing orange-white inside a dark laboratory tube, the bright wire the only lit object in the frame', caption: 'a glowing filament in a dark tube is the zero-order picture in one view: the reaction lives on the wire, a fixed number of surface sites turning over at their own pace, while the gas-phase census above it can swell or thin without moving the rate at all.' },
    { kind: 'para', text: 'Keep the zero-order physics and its bookkeeping in separate pockets, because examiners price both. Physics pocket: zero order is a symptom of saturation — a catalyst working at capacity, light of fixed intensity driving a photochemical step, or an enzyme with every active site filled. Bookkeeping pocket: rate = k with units mol L⁻¹s⁻¹ (order zero is the only order whose constant wears the rate\u2019s own units), [A] = [A]₀ − kt as the falling line, t½ = [A]₀/2k shrinking with the stock, and the whole shelf draining at t = [A]₀/k. The two pockets meet in the exam question that quotes a linear [A]-vs-t plot and asks for k: the answer is the slope, read directly off the line, no logarithms anywhere. That absence of logs is itself diagnostic — the moment a plot of [A] against time is straight, zero order is proven and every higher-order instrument goes back in the drawer. The pockets also fix this register\u2019s units once and for all: k\u2019s mol L\u207b\u00b9s\u207b\u00b9 is the rate\u2019s own unit because dividing rate by concentration to the power zero divides by one \u2014 the 6.1 units law with n = 0 seated, the first row of this lesson\u2019s closing table.' },
    { kind: 'derivation', title: 'Deriving the zero-order integrated law from rate = k', statement: 'The zero-order register carries the easiest integrated law in the chapter, and deriving it cleanly sets the pattern the higher orders follow: state the rate law, separate the census from the clock, integrate, and read the working forms off the result. Four moves, no logarithms, and everything else in this section falls out of the final line.', steps: [
      { label: 'State the rate law', explanation: 'Zero order prices the rate as a bare constant — the census does not appear on the right side at all, which is the whole personality of the register.', formula: 'rate = k' },
      { label: 'Separate and integrate', explanation: 'Move the census term to the left with its sign flipped, and integrate both sides from the starting census to a later one while the clock runs from zero to t — both sides are elementary, so no logarithm ever enters.', formula: '[A]_0 − [A] = k t' },
      { label: 'Evaluate both sides', explanation: 'The left side is a plain difference; the right side is a constant times elapsed time. This is why the census plot stays straight while every higher-order plot curls.', formula: '[A] = [A]_0 − k t' },
      { label: 'Read the working form', explanation: 'Rearranged, the law is the falling line: the census at any time is the starting census minus k lots of elapsed seconds — the exact line the tungsten figure drew.', formula: '[A](t) = [A]_0 − k t' },
      { label: 'Fold out the half-life', explanation: 'Set the census to half its start and solve for the time — the zero-order half-life carries the starting census in its numerator, so it shrinks as the register drains.', formula: 't½ = [A]_0 / (2k)' },
    ], result: '[A] = [A]₀ − kt with t½ = [A]₀/2k: a straight falling line whose slope is −k, a half-life proportional to the starting stock, and a shelf that empties at t = [A]₀/k — the whole zero-order bookkeeping from one integration.' },
    
    { kind: 'callout', tone: 'warn', title: 'Zero order is a range, not a religion', text: 'The tungsten register is zero order only while every site is occupied. Thin the ammonia census far enough — below the point where sites stand vacant between turnovers — and the reaction reverts to ordinary concentration-dependent kinetics. Quoting zero order without its census range is how marks are lost: the honest statement is "zero order over this measured window", never "zero order forever".' },
    { kind: 'heading', text: 'First Order\u2019s Constant Heartbeat' },
    { kind: 'para', text: 'First order earned its integrated law in 6.2, but its most exam-priced property deserves its own census here: the half-life is a CONSTANT. t½ = 0.693/k — no [A]₀ anywhere in the formula — so a first-order register halves every t½ no matter how thin the stock has become. The NCERT turns that property into a quick-fire census in its Example 3.13, asking for the half-lives of three registers running at k = 200 s⁻¹, k = 2.0 min⁻¹ and k = 4.0 y⁻¹: one division each returns 0.693/200 = 3.465×10⁻³ s, 0.693/2.0 = 0.3465 min and 0.693/4.0 = 0.17325 y. Three registers, three units, one law — and the census is also a units drill in disguise, because the half-life always comes out in the reciprocal of whatever time unit the constant wore. Notice what the trio teaches: half-life size says nothing about rate worth — 3.465×10⁻³ s is a violent register, 0.17325 y a slow one, and both are priced by the same 0.693. The trio also previews the folding ladder of the next paragraph: whatever half-life comes out, the register halves in that time \u2014 and then halves again in the SAME time, the property no other order in this chapter can claim.' },
    { kind: 'para', text: 'The constant heartbeat folds census after census in a fixed rhythm, and the rhythm is worth memorizing as a ladder: after one t½ a register holds 1/2 of its stock, after two 1/4, after three 1/8, after four 1/16 — each rung a factor of (1/2)ⁿ. The folding law runs both ways, and the backward direction is the examiner\u2019s favorite: a register left holding 1/16 of its starting census has survived exactly four half-lives, because 1/16 = (1/2)⁴, and if the register\u2019s t½ is known the elapsed time falls out as 4 × t½ with no logarithms at all. Forward it predicts with equal ease: ten half-lives leave roughly a thousandth (2¹⁰ = 1024), twenty leave a millionth. This is why first-order decay — and only first-order decay — makes a trustworthy clock: the ticking never slows, so the count of ticks dates the sample. The ladder\u2019s fastest exam shape is the whole-number case: 1/2, 1/4, 1/8, 1/16 and 1/32 are the first five rungs, and a question handing you any of them wants the rung count read off directly \u2014 four half-lives for 1/16, five for 1/32 \u2014 with the elapsed time multiplied out only if the constant is given.' },
    { kind: 'para', text: 'The most famous first-order clock is radiocarbon dating, and the NCERT walks it in Example 3.14. Living tissue holds a fixed ¹⁴C census, refreshed constantly by the atmosphere; at death the refresh stops and the ¹⁴C decays with t½ = 5730 y, so k = 0.693/5730 per year. A wooden artifact whose ¹⁴C census has fallen to 80% of the living level satisfies $0.80 = e^{-kt}$, and the age is t = (5730/0.693) × ln(1/0.80) = 8268 × 0.2231 = 1844 years. The logarithm does real work here: the surviving fraction 0.80 sits only a third of a half-life down the decay curve, and the exponential-to-linear conversion is what turns that small ratio into an honest calendar age. The walk is worth memorizing in three beats — surviving fraction, logarithm, multiply by 1/k — because every dating question in the examination season repeats those beats with a different fraction in the first slot. The walk is the reverse problem in cultural clothing: measure the surviving fraction, take the logarithm, multiply by the mean lifetime 1/k. Every radiocarbon date in every museum is one first-order integrated law, read backwards through a logarithm, priced off a 5730-year ruler.' },
    { kind: 'figure', caption: 'the radiocarbon walk: the 5730 y half-life ruler along the bottom, the amber bracket from death (fraction 1.0) to the sample\u2019s 0.80 census at age 1844 y, and the falling decay curve traced by $0.80 = e^{-kt}$ out to the 1844 y mark — one logarithm turns a museum measurement into a date.', svg: fphysC(680, 380, 'Radiocarbon dating walk with half-life ruler and 1844-year age bracket', [
      pcBox(20, 20, 640, 340, fpC.paper, fpC.sep),
      pcLine(80, 300, 640, 300, fpC.ink, 2),
      pcTxt(360, 330, 'time since death (years) — the 5730 y half-life ruler', 13, fpC.ink),
      pcLine(80, 300, 80, 288, fpC.ink, 2), pcTxt(80, 312, '0', 12, fpC.ink),
      pcLine(252, 300, 252, 288, fpC.amber, 2), pcTxt(252, 312, '1844', 12, fpC.amber, 'middle', '700'),
      pcLine(421, 300, 421, 288, fpC.ink, 2), pcTxt(421, 312, '2865 (t½)', 12, fpC.ink),
      pcLine(593, 300, 593, 288, fpC.ink, 2), pcTxt(593, 312, '5730 (t½)', 12, fpC.ink),
      pcLine(80, 130, 252, 154, fpC.teal, 2.6),
      pcDot(80, 130, fpC.green), pcTxt(110, 118, 'death: census 1.0', 12, fpC.ink, 'start'),
      pcDot(252, 154, fpC.orange), pcTxt(252, 182, 'sample today: 0.80 of living ¹⁴C', 12, fpC.ink, 'start'),
      pcBox(330, 60, 300, 108, fpC.white, fpC.sep),
      pcTxt(480, 86, 'the dating law', 12.5, fpC.tealInk, 'middle', '700'),
      pcTxt(480, 110, 'k = 0.693/5730 = 1.209×10⁻⁴ y⁻¹', 12, fpC.ink),
      pcTxt(480, 134, 't = (1/k) × ln(1/0.80)', 12, fpC.ink),
      pcTxt(480, 156, 't = 8268 × 0.2231 = 1844 y', 12.5, fpC.tealInk, 'middle', '700'),
      pcTxt(360, 44, 'radiocarbon dating: one first-order clock, read backwards', 13, fpC.tealInk, 'middle', '700'),
      pcTxt(360, 360, 'the tick never slows — that is why the count of ticks dates the wood', 12, fpC.tealInk),
    ]) },
    { kind: 'callout', tone: 'historical', title: 'Willard Libby, 1946-1949 — the clock that won a Nobel', text: 'Willard Libby developed radiocarbon dating at the University of Chicago in the years after 1945, recognizing that the ¹⁴C constantly produced by cosmic rays gives every living thing a first-order clock that starts at death. He dated known-age Egyptian artifacts to prove the method, received the 1960 Nobel Prize in Chemistry, and turned kinetics — a half-life and a logarithm — into archaeology\u2019s standard yardstick.' },
    { kind: 'para', text: 'One more first-order number deserves its seat before the lesson climbs to second order: the mean lifetime, 1/k. Where the half-life answers how long to half, the mean lifetime answers how long, on average, a surviving molecule waits — and for first order the two are proportional companions, t½ = 0.693/k against 1/k, with 0.693 = ln 2 the exchange rate between them. The radiocarbon walk used the mean lifetime without naming it: the 8268-year factor multiplying the logarithm is exactly 1/k for the carbon register. Mean lifetimes matter most where the census is continuous — a drug\u2019s dosing interval, a radioactive source\u2019s activity budget, a fumigant\u2019s ventilation schedule — because the average wait, not the halving time, is what the ledger balances on. For the tungsten register no such pairing exists: the zero-order bookkeeping has no mean-lifetime line, one more entry in the fingerprint table\u2019s hidden column, and one more reason the three orders are personalities rather than dress codes.' },
    
    { kind: 'heading', text: 'Second Order and the Doubling Half-Life' },
    { kind: 'para', text: 'Second order closes the trio with the opposite personality: its census plot curls, its reciprocal straightens, and its half-life GROWS as the register drains. The integrated law 1/[A] = 1/[A]₀ + kt makes 1/[A] against t a straight line of slope k — and that plot is the second-order detector, the mirror twin of first order\u2019s ln[A] line. OpenStax registers a clean example in its Example 12.9: a second-order census whose 1/[A] readings rise from 100 L mol⁻¹ to 481 L mol⁻¹ over 6200 s, so the slope — the rate constant — prices out as (481 − 100)/6200 = 0.0614 L mol⁻¹s⁻¹. Every number in that division is data; the only chemistry is knowing WHICH plot to draw. The half-life formula t½ = 1/(k[A]₀) carries the doubling personality: halve the starting census and the first half-life doubles, because with fewer molecules around, finding a partner takes longer. Drain to a quarter of the stock and the half-life quadruples — a register that decelerates the harder it works. The doubling ladder deserves one numerical seat before the table banks it: from [A]\u2080 = 0.0200 mol L\u207b\u00b9 with k = 0.0614 L mol\u207b\u00b9s\u207b\u00b9, the first half-life is 1/(0.0614 \u00d7 0.0200) = 814 s, the second 1628 s, the third 3256 s \u2014 each halving twice as long as the one before, the exact mirror image of the zero-order ladder\u2019s shrinking rungs.' },
    { kind: 'para', text: 'The three orders now stand as a matched set of fingerprints, and the table this lesson banks shortly is worth memorizing against the exam\u2019s favorite framing: given a data table, WHICH plot straightens? Zero order straightens [A] against t with slope −k; first order straightens ln[A] against t with slope −k; second order straightens 1/[A] against t with slope +k. The slopes even carry opposite signs in a way that helps memory: zero and first order both spend their constants on the falling side (−k), second order earns a rising line (+k). Units complete the fingerprint: mol L⁻¹s⁻¹, s⁻¹, L mol⁻¹s⁻¹ — the 6.1 units law Lⁿ⁻¹ mol¹⁻ⁿ s⁻¹ seating one row per order. A single plot drawn correctly answers order, constant and units in one glance; a plot drawn wrongly answers nothing, which is why the decision tree later in this lesson insists on drawing the TEST, not the guess. The sign convention also guards against the commonest transcription slip: a student who reads the second-order slope as negative has drawn ln[A] by mistake, and one who reads the first-order slope as rising has plotted 1/[A] \u2014 the wrongness of the sign is itself a detector for the wrong plot, which is why the table\u2019s slope column carries its minus signs so prominently.' },
    { kind: 'figure', caption: 'the first-versus-second mirror: the left panel\u2019s ln[A] against t falls as a straight line for a first-order register running at k = 2.0×10⁻² s⁻¹, while the right panel\u2019s 1/[A] against t rises straight for the second-order register whose slope prices k = 0.0614 L mol⁻¹s⁻¹ — whichever panel straightens names the order.', svg: fphysC(680, 400, 'First versus second order mirror panels with ln plot and reciprocal plot', [
      pcBox(20, 20, 640, 360, fpC.paper, fpC.sep),
      pcBox(50, 60, 270, 260, fpC.white, fpC.sep),
      pcTxt(185, 84, 'first order: ln[A] vs t', 12.5, fpC.tealInk, 'middle', '700'),
      pcLine(85, 270, 285, 270, fpC.ink, 1.6), pcLine(85, 270, 85, 110, fpC.ink, 1.6),
      pcLine(85, 120, 285, 250, fpC.teal, 2.6),
      pcTxt(185, 300, 'straight, falling, slope −k', 12, fpC.tealInk),
      pcTxt(185, 334, 'k = 2.0×10⁻² s⁻¹ register', 12, fpC.ink),
      pcTxt(105, 140, 'ln[A]', 12, fpC.ink), pcTxt(270, 288, 't', 12, fpC.ink),
      pcBox(350, 60, 270, 260, fpC.white, fpC.sep),
      pcLine(355, 270, 595, 270, fpC.ink, 1.6), pcLine(355, 270, 355, 110, fpC.ink, 1.6),
      pcLine(355, 250, 595, 128, fpC.amber, 2.6),
      pcTxt(455, 84, 'second order: 1/[A] vs t', 12.5, fpC.amber, 'middle', '700'),
      pcTxt(475, 300, 'straight, rising, slope +k', 12, fpC.amber),
      pcTxt(475, 334, 'slope (481−100)/6200 = 0.0614', 12, fpC.ink),
      pcTxt(375, 140, '1/[A]', 12, fpC.ink), pcTxt(580, 288, 't', 12, fpC.ink),
      pcTxt(360, 44, 'the mirror test: whichever transform straightens, that is the order', 13, fpC.tealInk, 'middle', '700'),
      pcTxt(360, 396, 'zero order would have straightened the untransformed [A] plot instead', 12, fpC.tealInk),
    ]) },
    { kind: 'callout', tone: 'insight', title: 'The doubling half-life is a crowd census', text: 'Second-order decay needs two molecules to meet, so thinning the crowd makes every meeting rarer — the half-life t½ = 1/(k[A]₀) doubles when the stock halves. First order needs no partner (each molecule decides alone), so its t½ never changes. Zero order\u2019s pace is set by a saturated surface, so its t½ SHRINKS as the queue shortens. Three orders, three crowd stories — and all three readable off the half-life ladder alone.' },
    { kind: 'heading', text: 'The Reverse Problems: Reading Data Backwards' },
    { kind: 'para', text: 'The integrated laws run in two directions, and the examinations price the backward direction hardest. The FORWARD problem is prediction: order and k known, find [A] at time t or the time to reach a census. The REVERSE problem is detection: raw data in, order and k out — then prediction rides on top. The NCERT\u2019s Example 3.24 is the forward problem in its purest form, and it is worth walking because its shape repeats everywhere: a first-order register runs at k = 2.0×10⁻² s⁻¹, and the question asks the census after 100 s starting from [A]₀ = 1.0 mol L⁻¹. One substitution — $[A] = [A]_0 e^{-kt} = 1.0 × e^{-2} = 0.1353$ mol L⁻¹ — returns the answer 0.1353 mol L⁻¹. Exponent first, multiply second, done: the forward problem is a single exponential evaluation, and its 13.5% survival says the register has lived through slightly more than two half-lives (2 × 34.65 s = 69.3 s; the extra 30.7 s drains it from 25% to 13.5%). The full walk is banked as the worked example below, where each beat of the substitution gets its own line \u2014 the shape the examination model answer wants.' },
    { kind: 'example', title: 'The Ex 3.24 walk: a forward prediction at k = 2.0×10\u207b\u00b2 s\u207b\u00b9', steps: [
      'Read the register: first order stated, k = 2.0×10\u207b\u00b2 s\u207b\u00b9, [A]\u2080 = 1.0 mol L\u207b\u00b9, the question asks the census at t = 100 s \u2014 a forward problem, so the integrated law points at the answer directly.',
      'Form the exponent: kt = 2.0×10\u207b\u00b2 \u00d7 100 = 2.0 \u2014 dimensionless, as every exponent must be, and already large enough to promise a thin census.',
      'Evaluate the exponential: e\u207b\u00b2 = 0.1353 \u2014 the register has kept 13.53% of its stock.',
      'Multiply by the starting census: [A] = 1.0 \u00d7 0.1353 = 0.1353 mol L\u207b\u00b9.',
      'Sanity-read the answer against the heartbeat: 100 s is 2.89 half-lives (t\u00bd = 34.65 s), and the folding ladder at 2.89 rungs sits between 1/4 (two rungs) and 1/8 (three rungs) \u2014 0.135 lands just past 1/8, exactly where 2.89 rungs should.',
    ], answer: '[A] = 0.1353 mol L\u207b\u00b9 after 100 s \u2014 one exponential evaluation, cross-checked against the half-life ladder' },
    { kind: 'para', text: 'The backward direction needs a ROUTE, not a formula, and the route is the decision tree this lesson banks as its working instrument. Step one: plot the data three ways — [A] against t, ln[A] against t, 1/[A] against t. Step two: whichever plot is straight names the order (zero, first, second respectively). Step three: read k off that plot\u2019s slope, with the sign convention −k for the falling zero and first-order lines, +k for the rising second-order line. Step four: with order and k seated, the integrated law predicts anything else the question asks — a future census, a time, a half-life. The NCERT\u2019s Example 3.19 rides exactly this route and is this chapter\u2019s model reverse walk: a first-order register decomposes 30% in 40 minutes, and the tree asks for the half-life. The data fits no transformation battle — first order is STATED — so k = (2.303/40) × log(1/0.70) = 0.008922 min⁻¹ directly, and t½ = 0.693/0.008922 = 77.7 min. Thirty percent in forty minutes looks fast; the half-life says the register is actually slow — the illusion comes from reading 30% as if it were 50%. Notice too what the walk did NOT need: no plot, no transformation battle, no decision tree at all \u2014 when the order is STATED, the integrated law alone prices the answer, and the tree is reserved for registers whose order must be detected from raw data.' },
    { kind: 'figure', caption: 'the reverse-problem decision tree: a data table feeds the three test plots, the straight one names the order, the slope hands over k, and the integrated law predicts forward — the four-station route every data-table question wants walked, in order, with the test drawn before the verdict spoken.', svg: fphysC(680, 430, 'Reverse problem decision tree from data table to prediction', [
      pcBox(20, 20, 640, 390, fpC.paper, fpC.sep),
      pcBox(190, 44, 300, 52, fpC.white, fpC.sep),
      pcTxt(340, 76, 'data table: [A] readings vs time', 12.5, fpC.ink, 'middle', '700'),
      pcArrow(340, 96, 340, 118, fpC.mid),
      pcBox(60, 120, 170, 66, fpC.white, fpC.sep),
      pcTxt(145, 146, 'plot [A] vs t', 12, fpC.ink), pcTxt(145, 168, 'straight? → zero', 12, fpC.amber),
      pcBox(255, 120, 170, 66, fpC.white, fpC.sep),
      pcTxt(340, 146, 'plot ln[A] vs t', 12, fpC.ink), pcTxt(340, 168, 'straight? → first', 12, fpC.amber),
      pcBox(450, 120, 170, 66, fpC.white, fpC.sep),
      pcTxt(535, 146, 'plot 1/[A] vs t', 12, fpC.ink), pcTxt(535, 168, 'straight? → second', 12, fpC.amber),
      pcArrow(145, 186, 300, 216, fpC.mid), pcArrow(340, 186, 340, 216, fpC.mid), pcArrow(535, 186, 380, 216, fpC.mid),
      pcBox(220, 218, 240, 54, fpC.panel, fpC.sep),
      pcTxt(340, 250, 'order named — read slope = k', 12.5, fpC.tealInk, 'middle', '700'),
      pcArrow(340, 272, 340, 294, fpC.mid),
      pcBox(220, 296, 240, 54, fpC.white, fpC.sep),
      pcTxt(340, 328, 'integrated law seated', 12.5, fpC.ink, 'middle', '700'),
      pcArrow(340, 350, 340, 368, fpC.mid),
      pcBox(170, 370, 340, 32, fpC.panel2, fpC.sep),
      pcTxt(340, 391, 'predict: [A] at t, t to a census, t½, the works', 12.5, fpC.tealInk, 'middle', '700'),
      pcTxt(340, 40, 'draw the test before speaking the verdict', 12, fpC.tealInk),
    ]) },
    { kind: 'callout', tone: 'exam', title: 'The 30%-in-40-minutes trap and its cure', text: 'Quoting k for a 30%-in-40-minutes register as if 30% were a half-life is the classic slip. The cure is mechanical: convert FIRST (70% remains), take the log of the surviving fraction (log 0.70 = −0.1549), multiply by 2.303/t, and only then divide 0.693 by the result. Walked honestly: k = 0.008922 min⁻¹ and t½ = 77.7 min — nearly double the 40 minutes the slip would have guessed. Write the conversion line; the marks live in it.' },
    { kind: 'para', text: 'A worked contrast seals the forward-versus-reverse distinction. Suppose the examination hands you BOTH formats in one question — an initial-rate table (the 6.1 format) AND a time series (this lesson\u2019s format) for the same register — and asks for the order twice over. The sweep ratios land order 2; the straightened 1/[A] plot lands order 2; the formats agree because the register\u2019s order is one fact wearing two costumes. When they disagree, the honest answer is that the register\u2019s order shifted between the early window (initial rates) and the long window (time series) — a real phenomenon in surface registers as saturation sets in, and exactly the boundary the zero-order opening of this lesson warned about. The examiner\u2019s deeper lesson: name the window your verdict describes, because a bare order without its window is half a verdict, and half a verdict is what the marking scheme is built to catch.' },
    
    { kind: 'heading', text: 'The Census Table Seals the Fingerprints' },
    { kind: 'table', caption: 'the three-order fingerprint census: rate law, straightening plot, slope meaning, half-life behavior and units of k, one row per order — the single most quoted table of the chapter\u2019s examination season', head: ['order', 'rate law', 'plot that straightens', 'slope', 'half-life', 'units of k'], rows: [
      ['0', 'rate = k', '[A] vs t', '−k (falling)', '[A]₀/2k — shrinks as stock drains', 'mol L⁻¹s⁻¹'],
      ['1', 'rate = k[A]', 'ln[A] vs t', '−k (falling)', '0.693/k — constant, census-free', 's⁻¹'],
      ['2', 'rate = k[A]²', '1/[A] vs t', '+k (rising)', '1/(k[A]₀) — doubles as stock halves', 'L mol⁻¹s⁻¹'],
    ] },
    { kind: 'para', text: 'The table rewards a second reading, because its columns talk to each other. The slope column carries signs — falling for zero and first, rising for second — so a student who knows only the SIGN of the slope on a straightened plot already knows whether the order is 0/1 or 2, and the plot\u2019s identity finishes the job. The half-life column encodes the three crowd stories: shrinking (a saturated surface draining its queue), constant (lone molecules deciding alone), doubling (pairs hunting each other through a thinning crowd). And the units column is the 6.1 units law seated row by row, the same fingerprint readable backwards — mol L⁻¹s⁻¹ in an answer means zero order was assumed, L mol⁻¹s⁻¹ means second. One table, five fingerprints, zero exceptions in this chapter\u2019s registers.' },
    { kind: 'para', text: 'Real registers rarely announce their order, which is why the tree\u2019s discipline matters more than the table\u2019s memory. The working habit: TRANSFORM, don\u2019t eyeball. A decay that LOOKS smooth could be first order over one window and second over another; the eyeball cannot tell ln-curves from reciprocal-curves when the data spans a single half-life. Three windows of data (start, middle, end) drawn on all three candidate plots settle it — exactly one will straighten, and the other two will curl in opposite directions. This is also the honest answer to \u201ccan a register be order 1.5?\u201d: measured overall orders can indeed be fractional (6.1\u2019s 2.5-order census), but then NONE of the three plots straightens perfectly, and the fractional register is handled by the initial-rates method of 6.1 rather than the integrated tree — a boundary the examiner probes to see whether the tree\u2019s jurisdiction is understood.' },
    { kind: 'callout', tone: 'warn', title: 'Concentration-time data is a luxury — initial rates are not', text: 'The integrated tree needs [A] measured at several TIMES. When the experiment only delivers INITIAL rates at several STARTING concentrations (the 6.1 format), the tree does not apply — sweep ratios, not plots, are the instrument. Reading the question\u2019s data format before choosing the instrument is worth more than any memorized formula: a time series routes to this lesson\u2019s tree, an initial-rate table routes back to 6.1\u2019s sweep.' },
    { kind: 'heading', text: 'The Detective Sealed' },
    { kind: 'para', text: 'Seal the lesson with the two habits that turn these fingerprints into an instrument. Habit one: name the register\u2019s personality from its half-life ladder before touching any plot — constant t½ says first order (and hands you 0.693/k for free), shrinking says zero, doubling says second — because the ladder is data the question often gives directly. Habit two: when the tree is walked, DRAW the test plots even if only one needs computing; the drawn straight line is the evidence, the spoken order is the verdict, and examiners award the evidence line separately from the verdict. Between them the habits cover every reverse-problem shape the chapter\u2019s examination season has registered: the data-table detection walk, the stated-order forward walk, the radiocarbon dating walk, and the half-life quick-fire census. Both habits cost seconds and buy marks: the ladder read takes one look, and the drawn test takes one plot \u2014 together they turn the chapter\u2019s densest examination family into a routine.' },
    { kind: 'para', text: 'The lesson\u2019s registers also hang hooks backward and forward through the chapter. Backward: everything here rides 6.2\u2019s integrated laws — this lesson is those laws turned into detection instruments, with the three straight plots as the three fingerprints. Forward: the pseudo-first-order trick of 6.4 is the detective\u2019s next trick — forcing a HIGHER-order register to behave first-order by freezing one reagent\u2019s census in excess, so the first-order clock of this lesson can time reactions that are not truly first order at all. And the tungsten surface points past the chapter entirely: saturation is the doorway to catalysis (6.7) and to the mechanism-level view (6.6) where orders are EXPLAINED rather than merely measured. The fingerprints stay; the explanation is coming. And the \u00b9\u2074C clock points past chemistry altogether \u2014 geology\u2019s uranium registers and medicine\u2019s technetium tracers run the same first-order law on different rulers, so the tree built here is the tree those disciplines use too.' },
    { kind: 'para', text: 'One closing register to price the lesson\u2019s stakes. The reverse problems are the reason kinetic data is worth collecting at all: a pharmaceutical\u2019s shelf life, a fruit-ripening schedule, a radioactive waste storage plan and an archaeological date are all integrated laws read backwards through the same four-station tree. The ¹⁴C register priced a wooden tool at 1844 years; the Ex 3.19 register priced a decomposition\u2019s half-life at 77.7 minutes from one 30%-in-40-minutes reading; the tungsten register priced a catalyst\u2019s turnover at 1.3×10⁻⁶ mol L⁻¹s⁻¹ from two readings 1000 s apart. None of those numbers came from watching the whole reaction run — the whole point of the integrated laws is that a few well-chosen readings, transformed honestly, price the entire register. That is the detective\u2019s economy, and it is why this lesson\u2019s tree outlives every formula in it. Price the economy once more: two tungsten readings bought a constant, a half-life and a drain time; one surviving fraction bought a calendar date for a wooden tool; one 30%-in-40-minutes reading bought a half-life. Few measurements, honest transforms, whole registers \u2014 the detective\u2019s trade in one sentence.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'A zero-order register runs at k = 1.3×10⁻⁶ mol L⁻¹s⁻¹ with [A]₀ = 0.0028 mol L⁻¹. Its half-life is closest to:', options: ['8.9 min, from t½ = 0.693/k', '17.95 min, from t½ = [A]₀/2k', '1/(k[A]₀) = 4.6 min', 'infinite — a zero-order reaction never reaches half'], answer: 1, explain: 'Zero order\u2019s half-life carries the starting census: t½ = [A]₀/2k = 0.0028/(2 × 1.3×10⁻⁶) = 1077 s = 17.95 min. The 0.693/k formula belongs to first order, and 1/(k[A]₀) belongs to second.' },
      { q: 'A decomposition\u2019s 1/[A] against t plot is a straight line rising with slope 0.0614 L mol⁻¹s⁻¹. The order and the constant are:', options: ['first order, k = 0.0614 s⁻¹', 'second order, k = 0.0614 L mol⁻¹s⁻¹', 'zero order, k = 0.0614 mol L⁻¹s⁻¹', 'second order, k = 1/0.0614 s'], answer: 1, explain: '1/[A] vs t straightening names second order, and the slope of that plot IS k with second-order units L mol⁻¹s⁻¹. First order straightens ln[A] instead, and its slope would carry s⁻¹.' },
      { q: 'A wooden sample holds 80% of the ¹⁴C census of living wood (t½ = 5730 y). Its age is:', options: ['about 1844 years', 'about 2865 years', 'about 5730 years', 'about 4102 years'], answer: 0, explain: 'Age = (5730/0.693) × ln(1/0.80) = 8268 × 0.2231 = 1844 y. Half of 5730 y would need the census at 50%, and 0.80 is a much earlier station on the decay curve.' },
      { q: 'A first-order register runs at k = 2.0 min⁻¹. Its half-life is:', options: ['1.386 min', '2.0 min', '0.693 s', '0.3465 min'], answer: 3, explain: 't½ = 0.693/k = 0.693/2.0 = 0.3465 min, and the unit is the reciprocal of the constant\u2019s minute. The 1.386 figure is ln 2/k with the reciprocal misapplied — 1.386 min would need k = 0.5 min⁻¹.' },
      { q: 'A first-order register is left holding exactly 1/16 of its starting census. How many half-lives have elapsed?', options: ['two', 'three', 'four', 'five'], answer: 2, explain: '1/16 = (1/2)⁴ — the register halved four times (1/2, 1/4, 1/8, 1/16). Elapsed time is 4 × t½, no logarithm needed, which is why the folding ladder is the fastest instrument for whole-number questions.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'The ammonia-on-tungsten register of Example 12.10: [NH₃] falls from 0.0028 mol L⁻¹ to 0.0015 mol L⁻¹ in 1000 s. Confirm the register is zero order by the line\u2019s straightness assumption, price k with units, compute the half-life, and state the time for the census to thin to 1.0×10⁻⁴ mol L⁻¹.',
          solution: ['The zero-order working assumption: [NH₃] falls linearly, so the average drop over the window IS the rate — no logarithm, no ratio test, the line is the law.', 'Price k: the census fell 0.0028 − 0.0015 = 0.0013 mol L⁻¹ in 1000 s, so k = 0.0013/1000 = 1.3×10⁻⁶ mol L⁻¹s⁻¹ — zero-order units, the rate\u2019s own units.', 'Half-life: t½ = [A]₀/2k = 0.0028/(2 × 1.3×10⁻⁶) = 1077 s = 17.95 min — about 18 minutes for the first halving, and the next halving takes half as long.', 'Thin to 1.0×10⁻⁴ mol L⁻¹: t = ([A]₀ − [A])/k = (0.0028 − 0.0001)/1.3×10⁻⁶ = 2077 s = 34.6 min — one division, the zero-order reward for a straight-line register.'],
          answer: 'k = 1.3×10⁻⁶ mol L⁻¹s⁻¹; t½ = 17.95 min; the 1.0×10⁻⁴ M station arrives at 34.6 min',
          figures: [{ caption: 'the NH₃/W computation walk: the two-census data strip, the k division landing 1.3×10⁻⁶ mol L⁻¹s⁻¹, the half-life division landing 17.95 min, and the thinning station at 34.6 min — one strip, three verdicts.', svg: fphysC(680, 360, 'Ammonia on tungsten computation walk with data strip and three verdict boxes', [
            pcTxt(340, 24, 'the NH₃-on-tungsten walk (Ex 12.10 register)', 15, fpC.ink, 'middle', '700'),
            pcBox(40, 44, 600, 50, fpC.panel, fpC.sep),
            pcTxt(340, 66, 'census strip: [NH₃] 0.0028 M at t = 0 → 0.0015 M at t = 1000 s', 12.5, fpC.ink, 'middle', '700'),
            pcArrow(340, 94, 340, 112, fpC.mid),
            pcBox(40, 114, 290, 78, fpC.white, fpC.sep),
            pcTxt(185, 140, 'price the slope', 12.5, fpC.amber, 'middle', '700'),
            pcTxt(185, 162, 'k = (0.0028 − 0.0015) ÷ 1000', 12, fpC.ink),
            pcTxt(185, 184, 'k = 1.3×10⁻⁶ mol L⁻¹s⁻¹', 12.5, fpC.tealInk, 'middle', '700'),
            pcBox(350, 114, 290, 78, fpC.white, fpC.sep),
            pcTxt(495, 140, 'halve the stock', 12.5, fpC.amber, 'middle', '700'),
            pcTxt(495, 162, 't½ = 0.0028 ÷ (2 × 1.3×10⁻⁶) = 1077 s', 12, fpC.ink),
            pcTxt(495, 184, 't½ = 17.95 min ≈ 18 min', 12.5, fpC.tealInk, 'middle', '700'),
            pcArrow(185, 192, 185, 214, fpC.mid), pcArrow(495, 192, 495, 214, fpC.mid),
            pcBox(40, 216, 600, 56, fpC.white, fpC.sep),
            pcTxt(340, 240, 'thin to 1.0×10⁻⁴ M: t = (0.0028 − 0.0001) ÷ 1.3×10⁻⁶ = 2077 s', 12, fpC.ink),
            pcTxt(340, 262, 't = 34.6 min — the shelf drains at full speed to the last station', 12.5, fpC.tealInk, 'middle', '700'),
            pcTxt(340, 318, 'zero-order bookkeeping: straight line, slope −k, t½ = [A]₀/2k, drain time [A]₀/k', 12.5, fpC.tealInk),
          ]) }] },
        { q: 'The NCERT half-life quick-fire census (Ex 3.13): compute the half-life of a first-order register running at k = 200 s⁻¹, then for k = 2.0 min⁻¹, then for k = 4.0 y⁻¹, quoting each half-life in its own time unit, and state what the trio teaches about half-life size and rate worth.',
          solution: ['Each register needs one division of 0.693 by its constant — the first-order half-life carries no census.', 'k = 200 s⁻¹: t½ = 0.693/200 = 3.465×10⁻³ s — a violent register, halving in three thousandths of a second.', 'k = 2.0 min⁻¹: t½ = 0.693/2.0 = 0.3465 min (about 20.8 s) — a brisk laboratory register.', 'k = 4.0 y⁻¹: t½ = 0.693/4.0 = 0.17325 y (about 63 days) — a slow register by the year, brisk by the day.', 'The trio\u2019s lesson: half-life size and the time unit travel together (each t½ comes out in the reciprocal of the constant\u2019s unit), and size alone says nothing about rate WORTH — 0.693 is the only number doing the work.'],
          answer: '3.465×10⁻³ s, 0.3465 min, 0.17325 y — one law (0.693/k), three units, no census dependence' },
      ] },
      { level: 'L3', questions: [
        { q: 'A second-order register\u2019s 1/[A] readings rise from 100 L mol⁻¹ to 481 L mol⁻¹ over 6200 s (Example 12.9\u2019s data). Price k with units, write the integrated law for this register, and compute how long the census takes to fall from 0.0100 mol L⁻¹ to 0.0025 mol L⁻¹.',
          solution: ['The rising straight line on the 1/[A] plot names second order, and the slope is the constant: k = (481 − 100)/6200 = 381/6200 = 0.0614 L mol⁻¹s⁻¹.', 'Integrated law: 1/[A] = 1/[A]₀ + 0.0614 t — every future census is one addition and one reciprocal away.', 'Census 0.0100 → 0.0025 mol L⁻¹: 1/0.0025 − 1/0.0100 = 400 − 100 = 300 L mol⁻¹ of rise needed.', 'Time: t = 300/0.0614 = 4886 s — about 81.4 minutes for the register to shed three-quarters of its stock.', 'Check the doubling personality: the first half (0.0100 → 0.0050) takes 1/(0.0614 × 0.0100) = 1629 s, the next half (0.0050 → 0.0025) takes 3258 s — doubled, exactly as the t½ = 1/(k[A]₀) law demands.'],
          answer: 'k = 0.0614 L mol⁻¹s⁻¹; the 0.0100 → 0.0025 M drain takes 4886 s, with the second half-life twice the first' },
        { q: 'NCERT Exercise 3.19: a first-order reaction is 30% complete in 40 minutes. Compute its rate constant, then its half-life, and explain why the half-life is so much longer than the 40 minutes the register needed for its first 30%.',
          solution: ['Convert first: 30% complete means 70% remains — the surviving fraction is 0.70, not 0.30, and this conversion is where the marks live.', 'First-order law: k = (2.303/t) × log([A]₀/[A]) = (2.303/40) × log(1/0.70).', 'Price it: log(1/0.70) = 0.1549, so k = 0.05758 × 0.1549 = 0.008922 min⁻¹.', 'Half-life: t½ = 0.693/0.008922 = 77.7 min.', 'The long half-life is no paradox: the first 30% rides the register\u2019s FASTEST census (the stock is thickest), while the half-life marks 50% — deeper into the drain, where every 30% window takes longer. 40 minutes bought 30%; the NEXT 30% would take about 57 minutes, and the 50% station waits 77.7.'],
          answer: 'k = 0.008922 min⁻¹ and t½ = 77.7 min — the register\u2019s first 30% rode its thickest census, the 50% station is nearly twice as far',
          figures: [{ caption: 'the Ex 3.19 walk: the register box (30% in 40 min, so 0.70 survives), the k computation (2.303/40 × log(1/0.70) = 0.008922 min⁻¹) and the half-life station (0.693/0.008922 = 77.7 min) — the conversion line first, the division second, the verdict third.', svg: fphysC(680, 330, 'NCERT exercise 3.19 computation walk to 77.7 minutes half-life', [
            pcTxt(340, 24, 'the Ex 3.19 walk (30% in 40 min → t½)', 15, fpC.ink, 'middle', '700'),
            pcBox(40, 44, 600, 50, fpC.panel, fpC.sep),
            pcTxt(340, 66, 'register: first order, 30% complete in 40 min → surviving fraction 0.70', 12.5, fpC.ink, 'middle', '700'),
            pcArrow(340, 94, 340, 112, fpC.mid),
            pcBox(40, 114, 290, 78, fpC.white, fpC.sep),
            pcTxt(185, 140, 'price k', 12.5, fpC.amber, 'middle', '700'),
            pcTxt(185, 162, 'k = (2.303/40) × log(1/0.70)', 12, fpC.ink),
            pcTxt(185, 184, 'k = 0.008922 min⁻¹', 12.5, fpC.tealInk, 'middle', '700'),
            pcBox(350, 114, 290, 78, fpC.white, fpC.sep),
            pcTxt(495, 140, 'read the heartbeat', 12.5, fpC.amber, 'middle', '700'),
            pcTxt(495, 162, 't½ = 0.693 ÷ 0.008922', 12, fpC.ink),
            pcTxt(495, 184, 't½ = 77.7 min', 12.5, fpC.tealInk, 'middle', '700'),
            pcBox(40, 216, 600, 56, fpC.panel2, fpC.sep),
            pcTxt(340, 240, 'why 77.7 > 40: 30% rode the thickest census;', 12, fpC.ink),
            pcTxt(340, 260, 'the 50% station sits deeper in the drain, where every window costs more', 12, fpC.ink),
            pcTxt(340, 312, 'the conversion (0.70, not 0.30) is the walk\u2019s load-bearing line', 12.5, fpC.tealInk),
          ]) }] },
      ] },
      { level: 'L5', questions: [
        { q: 'A wooden artifact holds 80% of the ¹⁴C census of living wood. With t½ = 5730 y, price the decay constant per year, compute the artifact\u2019s age, and state how many half-lives the census has survived — then predict the ¹⁴C fraction after a further 5730 years.',
          solution: ['Price the clock: k = 0.693/5730 = 1.209×10⁻⁴ y⁻¹, the first-order constant of the carbon register.', 'Dating law: t = (1/k) × ln([A]₀/[A]) = (5730/0.693) × ln(1/0.80).', 'Compute: ln(1/0.80) = 0.22314, so t = 8268 × 0.22314 = 1844 years — the artifact died in roughly the era this fraction measures.', 'Half-life count: 0.80 surviving is between one halving (0.50) and none — closer to none; precisely ln(1/0.80)/ln 2 = 0.322 half-lives, so the census has survived about a third of a half-life.', 'Forward: after one further 5730 y the fraction halves from 0.80 to 0.40 of the living census — and the clock\u2019s tick is unchanged, which is the whole first-order promise.'],
          answer: 'k = 1.209×10⁻⁴ y⁻¹; age = 1844 y; the census has lived 0.32 of a half-life; one more 5730 y takes it to 0.40' },
        { q: 'A first-order register runs at k = 2.0×10⁻² s⁻¹ starting from [A]₀ = 1.0 mol L⁻¹ (the Ex 3.24 shape). Compute [A] after 100 s, the time for the census to fall to 0.050 mol L⁻¹, and the half-life — then state which of the three answers the constant heartbeat of first order makes trivial.',
          solution: ['Forward census: the first-order law gives $[A] = [A]_0 e^{-kt} = 1.0 × e^{-2} = 0.1353$ mol L⁻¹ after 100 s — the exponent −0.02 × 100 = −2 does the whole job.', 'Reverse time: t = (1/k) × ln([A]₀/[A]) = 50 × ln(1/0.050) = 50 × 2.9957 = 149.8 s to thin to 0.050 mol L⁻¹.', 'Half-life: t½ = 0.693/0.02 = 34.65 s — independent of the census, wherever it stands.', 'The trivial one: the half-life. The heartbeat needs no census and no target — one division of 0.693 by k — while the other two need the exponential machinery.', 'Consistency check: 100 s is 100/34.65 = 2.89 half-lives, and half raised to the power 2.89 returns 0.135 — the census prediction and the heartbeat agree, as they always must.'],
          answer: '[A] = 0.1353 M at 100 s; t = 149.8 s to 0.050 M; t½ = 34.65 s — the heartbeat answer is the half-life, census-free by law' },
      ] },
    ] },
  ],
}

export const lessonFphys604: Lesson = {
  id: 'pchem-inversion-cane-sugar',
  number: '6.4',
  title: 'Pseudo-First Order: Inverting Cane Sugar',
  concepts: ['pseudo-first-order kinetics', 'excess-reagent freezing', 'cane-sugar inversion', 'polarimetry', 'the rotation census', 'ester hydrolysis', 'the folded constant', 'order-probing by design'],
  objectives: [
    'Explain why a truly higher-order register can RUN first order: a reagent pinned in vast excess folds its factor into the constant, rate = k′[A] with k′ = k[B] — the pseudo-first-order trick that powers this whole lesson.',
    'Walk the cane-sugar inversion register end to end: C₁₂H₂₂O₁₁ + H₂O → glucose + fructose under H⁺ catalysis, tracked by polarimeter, with the rotation census +66.5° → −19.85° priced from (52.7 − 92.4)/2.',
    'Price the inversion kinetics: t½ = 3.00 h gives k′ = 0.231 h⁻¹, and the 8-hour census exp(−1.848) = 0.1575 says 84.25% of the sucrose has inverted.',
    'Run the second classic register — ester hydrolysis by back-titration — reading the halving-per-window fingerprint and pricing the window rate (0.31 − 0.17)/30 = 4.667×10⁻³ mol L⁻¹s⁻¹.',
    'Unfold the pseudo constant back to the true one: k = k′/[H₂O] = 0.231/55.5 = 4.16×10⁻³ L mol⁻¹h⁻¹, and design pseudo-order probes that isolate one reagent at a time.',
  ],
  prerequisites: ['pchem-order-detective', 'pchem-ph-families'],
  sources: ['ncert-class12-chem-kinetics', 'openstax-chemistry-2e'],
  blocks: [
    { kind: 'heading', text: 'The Excess That Flattens an Order' },
    { kind: 'para', text: 'Lesson 6.3 left the three orders standing as measured fingerprints, and one question was deliberately left hanging: what if a register IS higher order in its stoichiometry but refuses to behave like it in the data? The answer is the most useful trick in the kinetics toolkit, and the sugar bowl supplies its most famous example. Cane sugar — sucrose, C₁₂H₂₂O₁₁ — hydrolyzes into glucose and fructose in the presence of acid: C₁₂H₂₂O₁₁ + H₂O → glucose + fructose. Stoichiometry says TWO reactants: the sugar and a water molecule. A naive reading predicts second-order kinetics, rate = k[sucrose][H₂O]. But the reaction runs IN WATER — the water is not a reagent measured in bottles, it is the solvent itself, present at a colossal 55.5 mol L⁻¹ while the sugar sits at a few hundredths. As the sugar drains, the water census barely moves: 55.5 minus a few thousandths is still 55.5 for any instrument the laboratory owns. The excess does not merely outnumber — it OUTLASTS: even at full conversion the sugar has consumed less than a thousandth of the solvent census, so the pin survives the whole register and the fold never has to renegotiate mid-run. That permanence is what separates a solvent pin from an ordinary large excess, where the reagent can eventually thin enough to matter.' },
    { kind: 'para', text: 'That immobility flattens the order. If [H₂O] is effectively constant, the true rate law k[sucrose][H₂O] behaves exactly like k′[sucrose] with the folded constant k′ = k[H₂O] — first order in appearance, second order in truth. The register is called PSEUDO-first order: the order is real but borrowed, worn for as long as the excess holds. The NCERT names the trick directly and this chapter leans on it twice: once for the sugar, once for the ester. The general law is worth stating in full because it governs every designed experiment in kinetics — pin one reagent in vast excess and its census factor folds into the constant, leaving the remaining order naked and measurable. The folding runs in the direction of simplicity: a third-order register with two excess reagents would masquerade as first order; the water-shadow diagram below draws the fold for the sugar register. The vocabulary matters in the write-up too: the register is FIRST order in the measurement, PSEUDO in the label, and SECOND in the truth — three words for one register, and the examination prices the student who keeps all three straight.' },
    { kind: 'derivation', title: 'Deriving the pseudo-first-order fold from the true rate law', statement: 'The fold is one substitution long, but writing it cleanly fixes the vocabulary every pseudo-order question uses: the TRUE law, the PINNED census, the FOLDED constant, and the honest boundary where the pseudo law stops pretending. Five steps take rate = k[sucrose][H₂O] to the working first-order form.', steps: [
      { label: 'Write the true law', explanation: 'Stoichiometry consumes one water per sugar, so the honest second-order rate law carries both censuses — this is the law the bottle labels suggest.', formula: 'rate = k [C₁₂H₂₂O₁₁] [H₂O]' },
      { label: 'Pin the solvent census', explanation: 'Water is the medium: 55.5 mol L⁻¹ at room temperature, while the sugar starts two to three orders of magnitude thinner. Draining the sugar moves the water census by fractions of a percent — below every measurement.', formula: '[H₂O] = 55.5 mol L⁻¹ ≈ constant' },
      { label: 'Fold the constant', explanation: 'Multiply the pinned census into the rate constant: the product is a NEW constant with first-order units, because one concentration factor has left the law for the coefficient.', formula: "k' = k [H₂O] = k × 55.5" },
      { label: 'Read the pseudo law', explanation: 'What survives is first order in sucrose alone — the 6.3 toolkit applies whole: straight ln-plot, constant t½ = 0.693/k′, the folding half-life ladder.', formula: "rate = k' [C₁₂H₂₂O₁₁]" },
      { label: 'Name the boundary', explanation: 'The fold holds while the excess holds. Concentrated syrup conditions, where water itself becomes scarce, break the pin — and the register reverts to its true second-order personality.', formula: "valid while [H₂O] >> [C₁₂H₂₂O₁₁]" },
    ], result: 'rate = k[sucrose][H₂O] with [H₂O] pinned becomes rate = k′[sucrose], k′ = k[H₂O]: a second-order register wearing first-order clothes — measurable with the 6.3 instruments, and undressed again by dividing the pinned census back out.' },
    { kind: 'para', text: 'The historical weight of this register deserves its own sentence: sucrose inversion is not merely A example among many — it is the register where quantitative kinetics was BORN. In 1850 the German chemist Ludwig Wilhelmy studied the acid-catalyzed inversion of cane sugar with a polarimeter and wrote down its logarithmic rate law — the first quantitative rate law in the history of chemistry, decades before Arrhenius, decades before the order concept had a name. The register this lesson walks is therefore also a monument: the same sugar, the same acid, the same instrument, and the same mathematics that opened the entire subject. Every first-order clock since — radiocarbon, pharmaceuticals, radioactive tracers — is Wilhelmy\u2019s register wearing new clothes. Wilhelmy\u2019s original write-up even contains the half-life idea in prose form — he noted that the rotation fell by equal fractions in equal times — a full generation before the integrated laws gave the observation its algebra.' },
    { kind: 'heading', text: 'The Polarimetry Register: Reading Rotation' },
    { kind: 'para', text: 'How do you time a reaction between invisible molecules? Wilhelmy\u2019s answer was the polarimeter, and it works because the three players in the inversion rotate polarized light by wildly different amounts. Plane-polarized light passed through a sugar solution comes out twisted; the angle of twist is proportional to the concentration of the twisting species and to its specific rotation. Sucrose (the reactant) rotates light clockwise: +66.5° in the standard register. The products pull opposite ways: glucose rotates +52.7°, clockwise like the sugar but weaker, while fructose rotates −92.4°, strongly counterclockwise. So as the reaction runs, the solution\u2019s net rotation FALLS — the strong clockwise sugar drains away and is replaced by a product mixture whose net pull is counterclockwise. One number, read off an eyepiece scale, tracks the whole census. The instrument\u2019s genius is its selectivity: the solvent does not rotate light, the acid barely does, and the sampling never touches the reaction mixture — the reading is pure census, and the register can be timed without disturbing it.' },
    { kind: 'para', text: 'The full-inversion arithmetic is the register\u2019s priced landmark, and the NCERT walks it in its own voice. When EVERY sucrose molecule has split, the solution holds one mole of glucose and one mole of fructose per mole of sugar consumed — the two products sit in a strict 1:1 census. Their net rotation is therefore the average of their specific contributions: (52.7 − 92.4)/2 = −19.85°. The mixture has turned from +66.5° (pure sucrose) to −19.85° (the fully inverted syrup) — the sign of the twist has actually REVERSED, which is the physical meaning of the word inversion. The zero crossing sits partway through the run: a polarimeter reading of exactly 0° means the surviving sucrose still pulls clockwise exactly as hard as the accumulated product mixture pulls counterclockwise. Table 1 banks the whole rotation census, and Figure 1 walks the falling rotation curve for the kinetics priced in the next section. The plateau\u2019s value also cross-checks the stoichiometry: because the products sit in a strict 1:1 census, the mixture rotation is exactly the average of the two product rotations — any deviation from −19.85° in a real run reports either incomplete inversion or a side reaction, and the polarimeter catches both.' },
    { kind: 'table', caption: 'the rotation census of the inversion register: specific rotations of the three players and the derived full-inversion reading — the polarimeter\u2019s whole vocabulary in one table', head: ['species / station', 'specific rotation (deg)', 'role in the register', 'note'], rows: [
      ['sucrose C₁₂H₂₂O₁₁', '+66.5', 'the reactant — strong clockwise pull', 'starts the register at +66.5'],
      ['glucose (product)', '+52.7', 'clockwise pull, weaker than sucrose', 'one mole per mole inverted'],
      ['fructose (product)', '−92.4', 'strong counterclockwise pull', 'one mole per mole inverted'],
      ['full-inversion mixture', '(52.7 − 92.4)/2 = −19.85', 'equal-mole product blend', 'the plateau the curve approaches'],
    ] },
    { kind: 'figure', caption: 'the polarimetry register: rotation falling from +66.5° (pure sucrose) toward the −19.85° full-inversion plateau along the k′ = 0.231 h⁻¹ decay curve, with the t½ station at +23.3° (3.00 h), the zero crossing near 6.1 h, and the 8-hour census station at −6.25° — one instrument, one falling line, the whole reaction timed.', svg: fphysD(680, 420, 'Polarimetry rotation curve falling from 66.5 to minus 19.85 degrees over twelve hours', [
      pdBox(20, 20, 640, 380, fpD.paper, fpD.sep),
      pdLine(90, 340, 650, 340, fpD.ink, 2), pdLine(90, 340, 90, 80, fpD.ink, 2),
      pdLine(90, 233, 650, 233, fpD.faint, 1.2, '4 4'),
      pdTxt(660, 237, '0°', 11, fpD.ink, 'start'),
      pdTxt(360, 375, 'time t (hours) — the inversion curve at k\u2032 = 0.231 h⁻¹', 13, fpD.ink),
      pdTxt(60, 200, 'rotation', 12, fpD.ink),
      pdLine(90, 80, 630, 296, fpD.teal, 2.8),
      pdDot(90, 80, fpD.orange), pdTxt(128, 76, '+66.5° pure sucrose', 12, fpD.ink, 'start'),
      pdDot(225, 154, fpD.orange), pdTxt(240, 146, '3.00 h: +23.3° (t½)', 12, fpD.amber, 'start'),
      pdDot(315, 229, fpD.green), pdTxt(330, 221, '≈ 6.1 h: zero crossing', 12, fpD.green, 'start'),
      pdDot(450, 277, fpD.red), pdTxt(466, 269, '8.00 h: −6.25° (0.1575 left)', 12, fpD.red, 'start'),
      pdLine(630, 296, 650, 296, fpD.amber, 1.6, '6 4'),
      pdTxt(632, 316, '−19.85° plateau', 12, fpD.amber, 'end'),
      pdTxt(360, 40, 'the twist reverses its sign mid-run — that reversal IS the inversion', 13, fpD.tealInk, 'middle', '700'),
      pdTxt(360, 414, 'rotation(t) = −19.85 + 86.35 × decay — every reading prices the surviving sucrose', 12, fpD.tealInk),
    ]) },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-6-4-sugar.webp', alt: 'A glass mug of amber tea on a white saucer beside a small bowl of white sugar cubes and a silver spoon, on a rustic wooden table in warm morning light', caption: 'a spoon beside its sugar and tea is the register in its kitchen costume: every dissolved cube hydrolyzes toward glucose and fructose under the water\u2019s vast excess — the same pseudo-first-order drain, running unmeasured in a teacup.' },
    { kind: 'para', text: 'The polarimeter\u2019s readings convert to concentrations through a proportionality worth writing once: the net rotation at any moment is the concentration-weighted sum of the players\u2019 rotations, so rotation(t) = rotation at full inversion + (rotation at zero time − rotation at full inversion) × surviving fraction. For this register that reads rotation(t) = −19.85 + 86.35 × fraction — one linear map from eyepiece degrees to census fraction, no calibration curve needed beyond the two endpoints. At the half-life the reading sits at −19.85 + 86.35/2 = +23.3°; at 84.25% inverted it sits at −6.25°. The proportionality is why polarimetry remained the standard kinetic instrument for decades: the reading IS the census, linearly, with nothing to calibrate but the endpoints that stoichiometry hands over for free. The map also makes the register\u2019s zero crossing quantitative: setting the mapped rotation to zero returns fraction 0.23 — the exact census at which the eyepiece crosses its null point, a station the examination season asks for by name.' },
    { kind: 'callout', tone: 'insight', title: 'One instrument, three duties', text: 'The polarimeter simultaneously CONFIRMS the reaction is running (the reading moves), PRICES the census (linear map from rotation to surviving fraction), and DATES the order (the falling curve\u2019s shape feeds the 6.3 decision tree). Few kinetic registers hand all three duties to one dial — which is why the sugar register became the subject\u2019s founding experiment.' },
    { kind: 'callout', tone: 'historical', title: 'Ludwig Wilhelmy, 1850 — the first rate law', text: 'Working in Heidelberg with a polarimeter and acid-inverted sucrose, Ludwig Wilhelmy wrote the first quantitative rate law in chemistry: a logarithmic decay of rotation with time — exactly the first-order clock this chapter prices. His paper sank into obscurity for decades, but the register he chose still opens the kinetics chapter in classrooms worldwide, and the NCERT\u2019s inversion register is his experiment, instrument intact.' },
    { kind: 'heading', text: 'The Water-Shadow Diagram: Where the Order Went' },
    { kind: 'para', text: 'The fold deserves a picture, because students who memorize k′ = k[H₂O] without the picture tend to misquote it backward. Figure 2 draws the two worlds side by side. In the TRUE law\u2019s world (left panel), both censuses are alive: thin the sugar and the rate falls; thin the water and the rate falls too — a two-slider field, second order, with the constant k in its honest second-order units L mol⁻¹ (time)⁻¹. In the REGISTER\u2019s world (right panel), the water slider is clamped: 55.5 mol L⁻¹ is pinned by the fact that water is the solvent, so only the sugar slider moves. The clamp\u2019s price is the fold — the pinned factor multiplies into the constant, and the register behaves first order with k′ = k[H₂O]. The order did not vanish; it moved into the coefficient. That is the sentence to carry into every pseudo-order question: excess does not delete an order, it HIDES it inside k′. The diagram\u2019s clamp is the register\u2019s contract: hold the clamp, keep the first-order clock; break the clamp, and the order steps out of the constant and back into the law where it belongs.' },
    { kind: 'figure', caption: 'the water-shadow diagram: the true two-census law on the left (both sliders alive, second order), the pseudo world on the right (the water slider clamped at 55.5 mol L⁻¹ by its solvent role, only sucrose moving), and the fold k′ = k[H₂O] carried between the panels — the order hides in the constant, it does not vanish.', svg: fphysD(680, 400, 'Water shadow diagram with true second-order panel and pseudo first-order panel', [
      pdBox(20, 20, 640, 360, fpD.paper, fpD.sep),
      pdBox(50, 60, 260, 250, fpD.white, fpD.sep),
      pdTxt(180, 86, 'the TRUE law (second order)', 12.5, fpD.tealInk, 'middle', '700'),
      pdTxt(180, 118, 'rate = k[sucrose][H₂O]', 12.5, fpD.ink),
      pdLine(110, 150, 250, 150, fpD.mid, 3), pdTxt(180, 140, 'sucrose slider — alive', 11.5, fpD.ink),
      pdLine(110, 200, 250, 200, fpD.mid, 3), pdTxt(180, 190, 'water slider — alive', 11.5, fpD.ink),
      pdTxt(180, 240, 'both censuses move the rate', 12, fpD.amber),
      pdTxt(180, 270, 'k in L mol⁻¹h⁻¹ (second-order units)', 11.5, fpD.ink),
      pdBox(370, 60, 260, 250, fpD.white, fpD.sep),
      pdTxt(500, 86, 'the REGISTER (pseudo-first)', 12.5, fpD.amber, 'middle', '700'),
      pdTxt(500, 118, "rate = k'[sucrose]", 12.5, fpD.ink),
      pdLine(430, 150, 570, 150, fpD.mid, 3), pdTxt(500, 140, 'sucrose slider — alive', 11.5, fpD.ink),
      pdBox(430, 176, 140, 30, fpD.panel, fpD.sep),
      pdTxt(500, 196, 'H₂O clamped: 55.5 M', 11.5, fpD.amber, 'middle', '700'),
      pdTxt(500, 240, 'one census pinned, one alive', 12, fpD.amber),
      pdTxt(500, 270, "k' = k[H₂O], first-order units h⁻¹", 11.5, fpD.ink),
      pdArrow(310, 185, 370, 185, fpD.tealInk, 2.4),
      pdTxt(360, 170, 'the fold', 11.5, fpD.tealInk),
      pdTxt(360, 48, 'excess does not delete an order — it hides it inside the constant', 13, fpD.tealInk, 'middle', '700'),
      pdTxt(360, 392, 'unpin the water (syrup conditions) and the true second order steps out of the shadow', 12, fpD.tealInk),
    ]) },
    { kind: 'para', text: 'The picture also prices the units handshake between the two constants, which is a reliable exam check. k′ wears first-order units (h⁻¹ in this register) and k wears second-order units (L mol⁻¹h⁻¹); dividing k′ by the pinned census in mol L⁻¹ converts one into the other — exactly the unfold performed in the final exercise of this lesson. The same handshake runs for every pseudo register: ester hydrolysis in water folds the water order; solvolysis in alcohol folds the alcohol order; an acid-catalyzed register with a huge buffer folds the acid order. Each fold obeys the same law — pinned factor in, first-order clothing out — and each unfold is one division by the pinned census, honest and reversible as long as the pin held during the measurement. The handshake also explains why pseudo constants from DIFFERENT laboratories are not comparable until the pin is quoted: k\u2032 measured in 55.5 M water and k\u2032 measured in a 40 M co-solvent mix describe the same sugar at different clamps, and only the unfolded k — divided out with each run\u2019s own pin — compares honestly.' },
    { kind: 'callout', tone: 'warn', title: 'The folded constant is conditional', text: 'k′ = k[H₂O] is true ONLY while [H₂O] holds its pin. Report k′ with the condition attached — \u201ck′ = 0.231 h⁻¹ in aqueous solution at this temperature\u201d — and never let it masquerade as a property of the sugar alone. Change the solvent mix, dilute wildly, or run the syrup concentrated, and the pin breaks: the constant changes, the order creeps back, and the first-order clock drifts. The condition is part of the number.' },
    { kind: 'heading', text: 'Pricing the Inversion: k′ = 0.231 h⁻¹' },
    { kind: 'para', text: 'With the pseudo law seated, the register\u2019s numbers fall out the 6.3 way. The NCERT\u2019s worked register hands the half-life first: the inversion clock ticks with t½ = 3.00 h, so the pseudo constant is k′ = 0.693/3.00 = 0.231 h⁻¹ — one division, first-order units, no census anywhere in the formula. The constant\u2019s personality is the 6.3 heartbeat: every 3.00 hours the surviving sucrose halves, regardless of how thin the stock has become, and the folding ladder runs 1 → 1/2 (3.00 h) → 1/4 (6.00 h) → 1/8 (9.00 h) without drifting. That ladder is the FIRST-order fingerprint in full daylight — the water\u2019s shadow has flattened the register\u2019s true second-order half-life doubling into constant rungs, which is precisely why the trick is worth its name. The pricing line is also the register\u2019s examination signature: half-life in, constant out, units attached — three lines that earn their marks in every inversion question the season has registered.' },
    { kind: 'example', title: 'The 8-hour census: fraction remaining and the rotation read', steps: [
      'Set the law: surviving fraction = exp(−k′t) with k′ = 0.231 h⁻¹ and t = 8.00 h — the exponential form of the 6.2 integrated law, with the folded constant in place.',
      'Form the exponent: k′t = 0.231 × 8.00 = 1.848 — dimensionless, as every exponent must be.',
      'Evaluate the exponential: exp(−1.848) = 0.1575 — the register has kept 15.75% of its sucrose after 8 hours.',
      'Convert to the inversion percentage: 1 − 0.1575 = 0.8425 — 84.25% of the cane sugar has split into glucose and fructose.',
      'Read the polarimeter: rotation = −19.85 + 86.35 × 0.1575 = −19.85 + 13.60 = −6.25° — the eyepiece has crossed zero and sits counterclockwise, 13.6 degrees above its plateau.',
    
          'Sanity-check against the ladder: 8.00 h sits between the 6.00 h rung (fraction 0.25) and the 9.00 h rung (0.125), and 0.1575 sits between them — the exponential and the ladder agree.',
          'Transfer note: the same walk serves any pseudo register — one constant swap moves it from sugar to ester to solvolysis, the exponential machinery identical.'], answer: 'after 8.00 h the census holds 0.1575 of its sucrose (84.25% inverted) and the polarimeter reads −6.25°' },
    { kind: 'para', text: 'The example\u2019s walk generalizes into the lesson\u2019s working rhythm, and Figure 3 banks it as the decay ladder. Read any station off the ladder: 3.00 h at fraction 0.5 (rotation +23.3°), 6.00 h at 0.25 (+1.74°), 8.00 h at 0.1575 (−6.25°), 9.00 h at 0.125 (−9.06°). Two habits make the rhythm examination-proof. First, keep the fraction and the inversion percentage in separate pockets — fraction 0.1575 REMAINS, so 0.8425 INVERTED; the classic slip quotes 15.75% inverted, exactly backwards. Second, run the rotation map only after the census is seated: the linear map needs the fraction as its input, and feeding it the inverted percentage instead flips the reading to the wrong side of zero. Figure 3\u2019s rungs carry both pockets — fraction on the curve, rotation at the stations — so the two habits can be practiced against the same picture. One more station completes the set: at 12.00 hours the ladder\u2019s fourth rung reads fraction 0.0625 and the rotation map lands at −14.45° — four rungs, four readings, one linear map, the register fully timed from a single constant.' },
    { kind: 'figure', caption: 'the half-life decay walk: the surviving-sucrose fraction against time with the first-order rungs at 3.00/6.00/9.00 h (0.5/0.25/0.125) and the 8-hour census station at 0.1575 marked between the second and third rungs — the 6.3 heartbeat drawn for the sugar register, every rung priced and labeled.', svg: fphysD(680, 400, 'Half-life decay walk for sucrose fraction with rungs and 8 hour station', [
      pdBox(20, 20, 640, 360, fpD.paper, fpD.sep),
      pdLine(90, 340, 650, 340, fpD.ink, 2), pdLine(90, 340, 90, 80, fpD.ink, 2),
      pdTxt(370, 375, 'time t (hours) — the folding ladder at t½ = 3.00 h', 13, fpD.ink),
      pdTxt(60, 210, 'fraction', 12, fpD.ink),
      pdLine(90, 80, 540, 320, fpD.teal, 2.8),
      pdDot(90, 80, fpD.orange), pdTxt(120, 76, '1.00 start', 12, fpD.ink, 'start'),
      pdLine(225, 340, 225, 210, fpD.amber, 1.4, '5 4'), pdTxt(225, 200, '3.00 h → 0.5', 12, fpD.amber),
      pdLine(360, 340, 360, 296, fpD.amber, 1.4, '5 4'), pdTxt(360, 265, '6.00 h → 0.25', 12, fpD.amber),
      pdLine(495, 340, 495, 302, fpD.amber, 1.4, '5 4'), pdTxt(440, 292, '9.00 h → 0.125', 12, fpD.amber, 'end'),
      pdDot(450, 291, fpD.red), pdTxt(408, 320, '8 h → 0.1575', 12, fpD.red),
      pdTxt(360, 40, 'constant rungs — the first-order fingerprint the water\u2019s shadow produced', 13, fpD.tealInk, 'middle', '700'),
      pdTxt(360, 396, 'fraction 0.1575 REMAINS; 0.8425 has inverted — keep the two pockets separate', 12, fpD.tealInk),
    ]) },
    { kind: 'callout', tone: 'exam', title: 'The two-pocket rule for inversion percentages', text: 'The examiner\u2019s favorite inversion slip is the pocket swap: fraction remaining 0.1575 quoted as \u201c15.75% inverted\u201d. Fix it mechanically — the exponential returns what SURVIVES; the INVERTED share is 1 minus that, always. Write the pocket label (remains/inverted) on every line, and the swap becomes impossible. The rotation map amplifies the error if it lands: −6.25° and −26° sit on opposite sides of the plateau, and only one is the honest 8-hour reading.' },
    { kind: 'heading', text: 'The Ester Register: Same Trick, Different Instrument' },
    { kind: 'para', text: 'The second classic pseudo-first-order register is the acid-catalyzed hydrolysis of an ester, and it swaps the polarimeter for a burette. The ester drains in water exactly as the sugar does — the water census pinned in solvent excess — so the register runs first order in ester with k′ = k[H₂O]. The analytical handle is titration: the hydrolysis produces an organic acid, so aliquots drawn at timed stations and back-titrated with standard alkali report the amount of ester CONSUMED. Each aliquot\u2019s titre grows as the register runs, and the ester census at each station follows by subtraction from the infinite-time titre. The NCERT\u2019s worked register samples such a hydrolysis every 30 seconds, and its census reads 0.55, 0.31, 0.17 mol L⁻¹ at the 0/30/60 s stations — the census ROUGHLY HALVES every window, which is the first-order fingerprint announcing itself through a burette instead of an eyepiece.' },
    { kind: 'para', text: 'The window arithmetic prices the register\u2019s pace. Over the middle 30-second window the ester census falls from 0.31 to 0.17 mol L⁻¹, so the average rate there is (0.31 − 0.17)/30 = 4.667×10⁻³ mol L⁻¹s⁻¹ — 4.67×10⁻³ to three significant figures — the NCERT\u2019s priced answer, and a number worth reading twice: it is an AVERAGE over a window, not the instantaneous rate at a station. The halving pattern plus the window rate together make the register\u2019s case: order 1 (pseudo), the 6.3 toolkit applies, and any station\u2019s census follows from k′t in one exponential. Figure 4 banks the ledger — three titration stations, the halving arrows between them, and the window-rate box under the middle window — in the exact shape the examination\u2019s ester questions expect. The same ledger format serves every titration-tracked register in the course, which is why the examiner keeps returning to it: change the ester, change the stations, and the arithmetic — window rate, halving verdict, exponential prediction — walks identically.' },
    { kind: 'figure', caption: 'the ester hydrolysis ledger: three 30-second titration stations (0.55, 0.31, 0.17 mol L⁻¹) with halving arrows between them, the window-rate box pricing (0.31 − 0.17)/30 = 4.667×10⁻³ mol L⁻¹s⁻¹ over the middle window, and the verdict strip — roughly halving census per window, the pseudo-first-order fingerprint through a burette.', svg: fphysD(680, 380, 'Ester hydrolysis ledger with titration stations and window rate box', [
      pdBox(20, 20, 640, 340, fpD.paper, fpD.sep),
      pdTxt(360, 44, 'the ester ledger (aliquots every 30 s, back-titrated)', 13, fpD.ink, 'middle', '700'),
      pdBox(60, 70, 170, 70, fpD.white, fpD.sep),
      pdTxt(145, 100, 't = 0 s', 12, fpD.ink, 'middle', '700'),
      pdTxt(145, 124, 'ester 0.55 M', 12.5, fpD.ink),
      pdBox(255, 70, 170, 70, fpD.white, fpD.sep),
      pdTxt(340, 100, 't = 30 s', 12, fpD.ink, 'middle', '700'),
      pdTxt(340, 124, 'ester 0.31 M', 12.5, fpD.ink),
      pdBox(450, 70, 170, 70, fpD.white, fpD.sep),
      pdTxt(535, 100, 't = 60 s', 12, fpD.ink, 'middle', '700'),
      pdTxt(535, 124, 'ester 0.17 M', 12.5, fpD.ink),
      pdArrow(230, 105, 255, 105, fpD.mid, 2.2), pdArrow(425, 105, 450, 105, fpD.mid, 2.2),
      pdTxt(242, 90, '≈ half', 11, fpD.amber), pdTxt(437, 90, '≈ half', 11, fpD.amber),
      pdArrow(340, 140, 340, 168, fpD.mid),
      pdBox(160, 170, 360, 62, fpD.panel, fpD.sep),
      pdTxt(340, 196, 'window rate (30 → 60 s)', 12, fpD.amber, 'middle', '700'),
      pdTxt(340, 220, '(0.31 − 0.17) ÷ 30 = 4.667×10⁻³ mol L⁻¹s⁻¹', 12.5, fpD.ink, 'middle', '700'),
      pdArrow(340, 232, 340, 258, fpD.mid),
      pdBox(100, 260, 480, 46, fpD.panel2, fpD.sep),
      pdTxt(340, 288, 'verdict: census roughly halves each window → order 1 (pseudo)', 12.5, fpD.tealInk, 'middle', '700'),
      pdTxt(360, 340, 'the burette reads the acid made; subtraction from the infinite-time titre returns the ester census', 12, fpD.tealInk),
    ]) },
    { kind: 'para', text: 'The ester register also carries the lesson\u2019s honest-method note. Titration aliquots are DISCRETE — the census is sampled at stations, not streamed — so the raw data is a table, and the 6.3 decision tree (not the eyeball) routes it: try the ln plot for the stated first-order form, confirm the halving pattern, price k′ from any station pair. The back-titration also adds its own blank: the alkali consumed by the acid catalyst itself must be subtracted, which is why the worked registers always run a control titration. Neither refinement changes the kinetics — the pseudo law sits underneath the analytical noise — but both belong in the method marks, and the examination\u2019s ester questions routinely price them alongside the window arithmetic. The blank correction is worth one worked number: if a 10 mL aliquot consumes 4.0 mL of alkali for the acid produced and 1.0 mL for the catalyst\u2019s standing acid, the honest ester figure rides on 3.0 mL — the control titration is not decoration, it is the subtraction that keeps the census honest.' },
    { kind: 'callout', tone: 'warn', title: 'Average over a window, instantaneous at a station', text: 'The 4.667×10⁻³ mol L⁻¹s⁻¹ price belongs to the 30→60 s WINDOW — a chord, not a tangent. Quoting it as \u201cthe rate at 45 s\u201d blurs the distinction the first section of this chapter drew (6.1\u2019s average-versus-instantaneous census). Instantaneous rates come from tangents or from the integrated law; window figures are labeled as window figures. The ester ledger\u2019s honesty lives in that label.' },
    { kind: 'heading', text: 'Probing Orders by Design' },
    { kind: 'para', text: 'The pseudo trick is not only an accident of solvents — it is a designed instrument for isolating orders one at a time, and the acid register shows the design in action. In the inversion register the acid is the CATALYST: it appears in the mechanism (6.6\u2019s steady-state view would call it an intermediate returned at the end) but not in the stoichiometry. Experimentally its census folds into the measured constant too: run the inversion at doubled [H⁺] and the clock speeds up — k′ roughly doubles — revealing order 1 in H⁺ hiding inside the fold. Run it at a third acid strength and the proportionality confirms. Each probe isolates one reagent\u2019s order while the others stay pinned, and the full rate law assembles from the probes: rate = k[sucrose][H⁺] with the water folded away — a three-party true law read through a series of deliberately impoverished experiments. The word impoverished is doing real work: each probe deliberately THROWS AWAY information — pinning a reagent is blinding the measurement to its order — and the design\u2019s power comes precisely from that sacrifice, one blind spot per run, the full law assembled from the series.' },
    { kind: 'para', text: 'That design logic is the chapter\u2019s quiet method lesson, and it closes the loop with 6.1. The initial-rates method varied censuses between TRIALS; the pseudo-order method VARIES THE PIN between runs — same idea, different lever. Both deliver measured orders; both leave molecularity to the mechanisms of 6.6. The examination\u2019s design questions price exactly this mapping: given a register with three players, say which to pin and which to vary, and predict how the measured order shifts when the pin is released. The water-shadow diagram\u2019s sentence — excess hides an order inside the constant — is the answer\u2019s backbone, and the ester and sugar registers are its two worked proofs. A student who can unfold k′ back to k can also design the run that makes any desired fold happen. The mapping also answers the design question\u2019s flip side: given a measured pseudo order, say which reagent WAS pinned — the folded constant always names its captive, and k\u2032\u2019s units tell which census went into it.' },
    { kind: 'para', text: 'One design register deserves its own arithmetic because it reverses the fold honestly. Suppose the inversion register is re-run in a water-rich MIXTURE where [H₂O] is deliberately raised from 55.5 to 111.0 mol L⁻¹ — twice the pin. The measured k′ should double (from 0.231 to about 0.462 h⁻¹) if the water order is truly 1; the t½ should halve to 1.50 h. Run the reverse probe — LOWER the water with a co-solvent — and k′ falls proportionally until the pin thins enough that the true second order peeks through. The probe\u2019s verdict is therefore quantitative, not just qualitative: the slope of k′ against the pinned census IS the hidden order. One graph of k′ versus [H₂O] prices the water\u2019s order directly — the fold made into a measuring instrument. The probe\u2019s graph also polices the pin itself: points that ride the straight k\u2032-versus-[H₂O] line confirm the water order held across the sweep; a point that bends off the line is the pin breaking — the register announcing that the pseudo law\u2019s jurisdiction has ended.' },
    { kind: 'para', text: 'A closing note on naming, because the literature\u2019s shorthand confuses more students than the chemistry does. Some texts call these registers order-p probes — a measured order p in the one varied reagent with everything else folded — and others write the pseudo law with a prime that never gets defined twice. The discipline that keeps the ledger straight is the same as this lesson\u2019s: name the true law, name the pin, name the fold, and only then quote the measured order. A student who writes \u201ck\u2032 = 0.231 h\u207b\u00b9 in water at this temperature, true k = 4.16×10\u207b\u00b3 L mol\u207b\u00b9h\u207b\u00b9\u201d has said everything the register knows — order, pin, condition and unfold in two lines — and every pseudo-order question in the season can be answered from exactly that sentence skeleton.' },
    { kind: 'heading', text: 'The Inversion Sealed' },
    { kind: 'para', text: 'Seal the register with its industrial and biological shadows, which explain why a classroom reaction carries real weight. Invert sugar — the glucose-fructose syrup inversion produces — is sweeter than sucrose, binds water more strongly, and resists crystallization: it is the confectioner\u2019s soft-centre syrup, the jam\u2019s humectant, and (split by bees\u2019 invertase enzyme) the reason honey never crystallizes in the comb. The enzyme story is the register\u2019s biological twin: invertase catalyzes the SAME hydrolysis at neutral pH and mild temperature where the acid route would crawl, and 6.7\u2019s enzymatic register picks the story up from there. The pseudo-first-order law underneath is identical — only the catalyst\u2019s identity changes — which is the deepest lesson of the register: kinetics outlives its chemistry\u2019s costume. The industrial shadow adds one more fold to admire: the confectioner does not care whether the syrup’s pace comes from acid or from heat — only k′ matters to the boiler — and that indifference to mechanism is the practical face of the pseudo law’s economy.' },
    { kind: 'para', text: 'The lesson\u2019s hooks also run backward and forward through the chapter. Backward: everything here rode the 6.3 toolkit — the straight ln-plot, the constant t½, the folding ladder — applied to a register whose order is borrowed; and the 6.1 average-rate census returned in the ester\u2019s window arithmetic. Forward: the folded constant is a rate constant with a temperature dependence, and 6.5\u2019s Arrhenius equation prices HOW k′ grows with heat — the inversion syrup thickens not because the law changed but because k′ climbed. And the mechanism question — WHY the acid accelerates, WHERE the water attacks, WHAT the intermediate looks like — waits for 6.6\u2019s steady-state machinery. The pseudo register is the chapter\u2019s hinge: measured orders on one side, mechanisms on the other, and the fold as the doorway between them.' },
    { kind: 'para', text: 'One closing price for the whole register. In three classroom numbers — t½ = 3.00 h, k′ = 0.231 h⁻¹, and the 8-hour census 0.1575 — the lesson carries the full kinetic stack: a true law hidden by excess, a designed instrument reading it through light, a constant with a condition attached, and an unfold that recovers the honest second-order k = 4.16×10⁻³ L mol⁻¹h⁻¹. The stack generalizes far past sugar: every solvolysis, every ester, every buffer-pinned acid register in industrial chemistry wears the same fold. The student who can price this register can price them all — which is exactly what the examination season asks, and what Wilhelmy\u2019s 1850 polarimeter promised.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'The inversion register consumes one water molecule per sucrose, yet its measured kinetics are first order in sucrose alone. Why?', options: ['water is not actually consumed during inversion', 'the reaction is secretly zero order in sucrose', 'water is the solvent — its census is pinned so vast that its factor folds into the constant k′ = k[H₂O]', 'the acid catalyst removes the water order from the law'], answer: 2, explain: 'The solvent\u2019s 55.5 mol L⁻¹ census barely moves while the sugar drains, so the true second-order law collapses to rate = k′[sucrose]. The order hides in the constant — it is not deleted, and the acid is a separate fold of its own.' },
      { q: 'The full-inversion mixture holds equal moles of glucose (+52.7°) and fructose (−92.4°). Its net specific rotation is:', options: ['−19.85°, from (52.7 − 92.4)/2', '−92.4°, fructose dominating the blend', '+23.3°, the halfway reading', '−159.1°, the sum of both products'], answer: 0, explain: 'Equal moles mean the two rotations average: (52.7 − 92.4)/2 = −19.85°. The sum would double-count (each product carries one mole, not two), and +23.3° is the half-life station of the running curve, not the plateau.' },
      { q: 'The inversion clock ticks with t½ = 3.00 h. The pseudo-first-order constant k′ is:', options: ['1.386 h⁻¹', '0.231 h⁻¹', '3.00 h⁻¹', '0.693 h⁻¹'], answer: 1, explain: 'k′ = 0.693/t½ = 0.693/3.00 = 0.231 h⁻¹ — first-order units, census-free. The 0.693 h⁻¹ figure forgets to divide, and 1.386 is ln 2 misplaced where its reciprocal belongs.' },
      { q: 'After 8.00 hours at k′ = 0.231 h⁻¹, the surviving sucrose fraction is:', options: ['0.1575 — about 84% has inverted', '0.8425 — most of the sugar remains', '0.500 — two half-lives never finished', '0.231 — the constant reused as a fraction'], answer: 0, explain: 'fraction = exp(−0.231 × 8) = exp(−1.848) = 0.1575, so 84.25% has inverted. The 0.8425 figure is the INVERTED share — the classic two-pocket swap the lesson warns about.' },
      { q: 'The ester register reads 0.31 mol L⁻¹ at 30 s and 0.17 mol L⁻¹ at 60 s. The average rate over that window is:', options: ['4.667 mol L⁻¹s⁻¹', '0.0467 mol L⁻¹s⁻¹', '0.31 mol L⁻¹s⁻¹', '4.667×10⁻³ mol L⁻¹s⁻¹'], answer: 3, explain: 'average rate = Δc/Δt = (0.31 − 0.17)/30 = 4.667×10⁻³ mol L⁻¹s⁻¹ (4.67×10⁻³ rounded) — a window figure, honestly labeled. The 4.667 without its ×10⁻³ forgets the division by 30, and the window figure is a chord, not a tangent.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'From the rotation census (sucrose +66.5°, glucose +52.7°, fructose −92.4°): compute the full-inversion mixture\u2019s net rotation, state the half-life reading of the running curve if k′ = 0.231 h⁻¹, and explain why the reading crosses zero during the run.',
          solution: ['Full inversion: equal moles of the two products blend to (52.7 − 92.4)/2 = −19.85° — the mixture\u2019s counterclockwise pull.', 'Half-life rotation: the running curve reads rotation = −19.85 + 86.35 × fraction; at t½ the fraction is 0.5, so rotation = −19.85 + 43.18 = +23.3°.', 'Zero crossing: rotation = 0 when the surviving sucrose\u2019s clockwise pull exactly balances the product mixture\u2019s counterclockwise pull — fraction = 19.85/86.35 = 0.23, which arrives between the t½ rung and the 8-hour station.', 'The sign reversal is the physical inversion: the solution twists light one way at the start and the other way at the plateau.',
          'Cross-check the midpoint: (66.5 + (\u221219.85))/2 = +23.3° — the t\u00bd reading is exactly the endpoint average, because the curve is linear in the surviving fraction.'],
          answer: 'full inversion −19.85°; the t½ station reads +23.3°; the reading crosses zero at fraction 0.23 because the two pulls balance' },
        { q: 'A hydrolysis register\u2019s surviving fraction reads 0.5 at 3.00 h and 0.25 at 6.00 h. Price k′ with units, predict the 9.00 h fraction, and state which order the constant rungs prove.',
          solution: ['Constant rungs: 0.5 → 0.25 over the second 3-hour window — halving each window is the first-order fingerprint.', 'Price k′: k′ = 0.693/t½ = 0.693/3.00 = 0.231 h⁻¹, first-order units.', 'Predict 9.00 h: one more rung halves 0.25 → 0.125 — no exponential needed, the ladder answers directly.', 'Order verdict: census-independent half-lives prove first order (the 6.3 table\u2019s middle row) — and if this is an aqueous hydrolysis, the honest label is pseudo-first order with the water folded into k′.',
          'Unit audit: k′ wears h⁻¹ because the half-life wore hours — the 6.1 units law with n = 1 seated, the pseudo constant obedient to the same fingerprint.'],
          answer: 'k′ = 0.231 h⁻¹; the 9.00 h fraction is 0.125; constant rungs prove (pseudo-)first order' },
      ] },
      { level: 'L3', questions: [
        { q: 'The ester hydrolysis ledger reads 0.55, 0.31, 0.17 mol L⁻¹ at 0/30/60 s. Compute the average rate over the 30→60 s window, state the order the halving pattern suggests, and predict the 90 s station\u2019s census.',
          solution: ['Window rate: (0.31 − 0.17)/30 = 4.667×10⁻³ mol L⁻¹s⁻¹ over the 30→60 s window — a chord, honestly labeled.', 'Pattern: 0.55 → 0.31 → 0.17 is roughly halving per 30 s window — the first-order fingerprint (pseudo, with the water solvent-pinned).', 'Predict 90 s: continuing the ladder, 0.17 halves to ≈ 0.085 mol L⁻¹ at 90 s.', 'Cross-check with the exponential: k′ ≈ 0.693/30 s⁻¹ from the halving window = 2.31×10⁻² s⁻¹, and 0.17 × exp(−2.31 × 10⁻² × 30) = 0.17 × 0.5 = 0.085 — the ladder and the law agree.',
          'Window honesty: the 30→60 s chord priced 4.67×10⁻³; the 0→30 s chord reads (0.55 − 0.31)/30 = 8.0×10⁻³, larger because the census was thicker — average rates fall as the register drains.'],
          answer: 'window rate 4.667×10⁻³ mol L⁻¹s⁻¹; pseudo-first order; the 90 s station reads ≈ 0.085 mol L⁻¹' },
        { q: 'For the inversion register (k′ = 0.231 h⁻¹, plateau −19.85°, span 86.35°): compute the fraction inverted after 8.00 h, the polarimeter reading at that station, and the time at which the reading crosses zero.',
          solution: ['Census: fraction remaining = exp(−0.231 × 8) = exp(−1.848) = 0.1575, so 84.25% is inverted (the two-pocket rule).', 'Rotation map: rotation = −19.85 + 86.35 × 0.1575 = −6.25° — the eyepiece has crossed zero.', 'Zero crossing: rotation = 0 needs fraction = 19.85/86.35 = 0.23, and t = ln(1/0.23)/0.231 = 1.470/0.231 = 6.36 h.', 'Sanity: 6.36 h sits between the second rung (6.00 h, fraction 0.25) and the 8-hour station — the curve\u2019s shape confirms the crossing\u2019s neighborhood.'],
          answer: '0.1575 remains (84.25% inverted); the reading is −6.25°; the zero crossing sits at t ≈ 6.4 h',
          figures: [{ caption: 'the inversion fraction walk: the law (fraction = the exponential of −k′t), the exponent 0.231 × 8 = 1.848, the census 0.1575, and the rotation read −6.25° — four boxes, one verdict, the two-pocket rule enforced at the census line.', svg: fphysD(680, 350, 'Inversion fraction walk with law exponent census and rotation boxes', [
            pdTxt(340, 24, 'the 8-hour inversion walk', 15, fpD.ink, 'middle', '700'),
            pdBox(40, 44, 600, 50, fpD.panel, fpD.sep),
            pdTxt(340, 66, 'law: surviving fraction = exp(−k′t), k′ = 0.231 h⁻¹, t = 8.00 h', 12.5, fpD.ink, 'middle', '700'),
            pdArrow(340, 94, 340, 112, fpD.mid),
            pdBox(40, 114, 290, 74, fpD.white, fpD.sep),
            pdTxt(185, 140, 'form the exponent', 12.5, fpD.amber, 'middle', '700'),
            pdTxt(185, 164, "k't = 0.231 × 8 = 1.848", 12, fpD.ink),
            pdTxt(185, 184, 'dimensionless', 11.5, fpD.tealInk),
            pdBox(350, 114, 290, 74, fpD.white, fpD.sep),
            pdTxt(495, 140, 'evaluate the census', 12.5, fpD.amber, 'middle', '700'),
            pdTxt(495, 164, 'exp(−1.848) = 0.1575 remains', 12, fpD.ink),
            pdTxt(495, 184, '84.25% inverted (1 − 0.1575)', 11.5, fpD.tealInk),
            pdArrow(340, 188, 340, 208, fpD.mid),
            pdBox(100, 210, 480, 56, fpD.panel2, fpD.sep),
            pdTxt(340, 234, 'rotation map: −19.85 + 86.35 × 0.1575', 12, fpD.ink),
            pdTxt(340, 256, 'reading −6.25° — past zero, 13.6° above the plateau', 12.5, fpD.tealInk, 'middle', '700'),
            pdTxt(340, 312, 'the census pocket (remains) and the inverted pocket (1 − remains) never swap', 12, fpD.tealInk),
          ]) }] },
      ] },
      { level: 'L5', questions: [
        { q: 'A designed probe runs the inversion register with the water pin doubled: [H₂O] raised from 55.5 to 111.0 mol L⁻¹, and the measured k′ doubles from 0.231 to 0.462 h⁻¹. Extract the hidden order in water, and price the TRUE second-order k for the original register.',
          solution: ['The probe\u2019s logic: k′ = k × [H₂O] raised to the hidden order w; doubling the pin doubled k′, and 2 raised to the power 1 is 2, so w = 1 — first order in water, hidden by the fold.', 'Unfold the original register: k = k′/[H₂O] = 0.231/55.5 = 4.16×10⁻³ L mol⁻¹h⁻¹ — second-order units restored.', 'Consistency: the doubled run unfolds to the same k — 0.462/111.0 = 4.16×10⁻³ — the constant is register-true, only the pin moved.', 'Verdict: the true law is rate = k[sucrose][H₂O] with k = 4.16×10⁻³ L mol⁻¹h⁻¹; the classroom register wore first-order clothes because the solvent pinned one factor.',
          'Design moral: one pin, one probe, one order — the series of impoverished experiments assembles the whole law without ever measuring three censuses at once.'],
          answer: 'water order = 1 (the doubling probe); true k = 4.16×10⁻³ L mol⁻¹h⁻¹, confirmed on both pins' },
        { q: 'The full unfold-and-verify: from the classroom register (k′ = 0.231 h⁻¹, [H₂O] = 55.5 mol L⁻¹) price the true k, write the true rate law with units, and state what the measured t½ would become if the pin were released by concentrating the syrup five-fold.',
          solution: ['Unfold: k = k′/[H₂O] = 0.231/55.5 = 4.16×10⁻³ L mol⁻¹h⁻¹ — one division, second-order units out.', 'True law: rate = k[sucrose][H₂O] with k = 4.16×10⁻³ L mol⁻¹h⁻¹ — the two-slider law of the water-shadow diagram\u2019s left panel.', 'Release the pin: concentrating the syrup five-fold drops [H₂O] to 11.1 mol L⁻¹; the new pseudo constant would be k′(new) = k × 11.1 = 0.0462 h⁻¹ — IF the pin still held.', 'The honest boundary: at [H₂O] = 11.1 the pin is five times thinner; the t½ = 0.693/0.0462 = 15.0 h price is now approximate, and a careful run would show the true second-order t½ = 1/(k[sucrose]₀) emerging — the register stepping out of its first-order clothes.',
          'Unit audit: dividing h\u207b\u00b9 by mol L\u207b\u00b9 lands L mol\u207b\u00b9h\u207b\u00b9 — the second-order unit the true law must wear; the handshake is the unfold\u2019s receipt.'],
          answer: 'true k = 4.16×10⁻³ L mol⁻¹h⁻¹; rate = k[sucrose][H₂O]; the thinned pin drives t½ toward 15.0 h with second-order behavior emerging',
          figures: [{ caption: 'the ester-k construction: the pseudo constant (k′ = 0.231 h⁻¹), the pinned water census (55.5 mol L⁻¹), and the unfold division landing the true second-order k = 4.16×10⁻³ L mol⁻¹h⁻¹ — the fold reversed in three boxes.', svg: fphysD(680, 330, 'Ester k construction unfolding pseudo constant to true second-order k', [
            pdTxt(340, 24, 'the unfold: from k\u2032 back to the true k', 15, fpD.ink, 'middle', '700'),
            pdBox(40, 44, 290, 74, fpD.white, fpD.sep),
            pdTxt(185, 70, 'the measured pseudo constant', 12, fpD.amber, 'middle', '700'),
            pdTxt(185, 94, "k' = 0.231 h⁻¹ (first-order units)", 12.5, fpD.ink),
            pdBox(350, 44, 290, 74, fpD.white, fpD.sep),
            pdTxt(495, 70, 'the pinned water census', 12, fpD.amber, 'middle', '700'),
            pdTxt(495, 94, '[H₂O] = 55.5 mol L⁻¹ (the solvent)', 12.5, fpD.ink),
            pdArrow(185, 118, 185, 140, fpD.mid), pdArrow(495, 118, 495, 140, fpD.mid),
            pdBox(140, 142, 400, 62, fpD.panel, fpD.sep),
            pdTxt(340, 168, 'unfold: k = k\u2032 ÷ [H₂O] = 0.231 ÷ 55.5', 12.5, fpD.ink, 'middle', '700'),
            pdTxt(340, 192, 'k = 4.16×10⁻³ L mol⁻¹h⁻¹ (second-order units restored)', 12.5, fpD.tealInk, 'middle', '700'),
            pdBox(100, 216, 480, 46, fpD.panel2, fpD.sep),
            pdTxt(340, 244, 'true law: rate = k[sucrose][H₂O] — the fold reversed, the order honest', 12.5, fpD.tealInk, 'middle', '700'),
            pdTxt(340, 296, 'verify on the doubled pin: 0.462 ÷ 111.0 = 4.16×10⁻³ — the same true k', 12, fpD.ink),
          ]) }] },
      ] },
    ] },
  ],
}

export const lessonFphys605: Lesson = {
  id: 'pchem-arrhenius-activation',
  number: '6.5',
  title: "Arrhenius's Activation",
  concepts: ['the Arrhenius equation', 'activation energy: the barrier to reaction', 'the frequency factor A', 'the ln k versus 1/T straight line', 'the two-point log form', 'the Boltzmann energetic fraction', 'the temperature coefficient', 'collision theory: the frame'],
  objectives: [
    'State the Arrhenius equation and name every symbol: the frequency factor A with the units of k, the activation energy in J mol⁻¹, R = 8.314 J K⁻¹ mol⁻¹, T in kelvin — and read the exponential as the fraction of collisions energetic enough to react.',
    'Convert the equation to the straight-line form, plot ln k against 1/T, and extract both constants from slope and intercept — pricing the barrier at 18,230.8 J mol⁻¹ with A = 1.61 from the two-point Ex 3.9 register, and ≈ 182.9 kJ mol⁻¹ from the five-station HI table.',
    'Run the two-point log form in both directions: price a barrier from a doubling or quadrupling register (52.897 kJ mol⁻¹ and 52.79 kJ mol⁻¹), predict k₂ at a new temperature (the Ex 3.10 walk to 6.36×10⁻³ s⁻¹), and hunt the temperature that delivers a demanded k (≈ 297 K).',
    'Compute and interpret the Boltzmann energetic fraction — 0.012, 6.2×10⁻¹⁰, 1.471×10⁻¹⁹ across the registers — and connect it to the ×2-3 per +10 K temperature coefficient through the exponential lever.',
    'Read A and the barrier physically through collision theory — frequency, orientation, the steric factor P — and say precisely where the equation ends and the mechanism lessons begin.',
  ],
  prerequisites: ['pchem-inversion-cane-sugar', 'pchem-vant-hoff-named'],
  sources: ['ncert-class12-chem-kinetics', 'openstax-chemistry-2e'],
  blocks: [
    { kind: 'heading', text: 'From a Measured Constant to an Equation' },
    { kind: 'para', text: 'The prerequisite lesson froze the rate constant at one temperature: the inversion of cane sugar ran in acid solution with t½ = 3.00 h, and everything — the pseudo-first-order shadow cast by the water, the 0.157 fraction surviving after 8 h — was computed with a k that never changed its value. But step outside the thermostatted beaker and the constancy ends. Milk sours on a warm counter and keeps for days in a refrigerator; the potassium permanganate-and-oxalic-acid mixture of the school bench loses its purple faster when the beaker is warmed. The NCERT’s own register is the decomposition of N₂O₅: the time for half the material to decompose is 12 min at 50 °C, 5 h at 25 °C and 10 days at 0 °C — one reaction, three temperatures, three patience budgets spanning a factor of over a thousand. Temperature is not scenery in kinetics; it is a lever. This lesson is the census of that lever: what it moves, how hard it pulls, and the equation that prices the pull. The census is quantitative from the first line — one number, the rate constant, and one variable, the temperature, tied together so tightly that measuring the one at several values of the other delivers two entirely new constants of the reaction.' },
    { kind: 'para', text: 'The rule of thumb the laboratory teaches first is coarse: for a rise of 10 K in absolute temperature, the rate constant is nearly doubled — sometimes tripled, when the barrier is stiff. What the rule lacks is a mechanism and a formula, and the formula was first written down by the Dutch chemist J. H. van’t Hoff, whose osmotic-pressure ledgers the prerequisite lesson has already met, while the Swedish chemist Svante Arrhenius supplied the physical justification that made it law. The equation that carries both names is $k = A e^{-E_a/RT}$: k the rate constant of the census lessons, R the gas constant at 8.314 J K⁻¹ mol⁻¹, T the absolute temperature in kelvin, and two new quantities — A, the Arrhenius factor or frequency factor (also called the pre-exponential factor), a constant specific to the particular reaction; and $E_a$, the activation energy, measured in J mol⁻¹, the energy bill a collision must pay before reaction. The exponential $e^{-E_a/RT}$ is a fraction — the share of molecules energetic enough to cross the barrier — and every register in this lesson is that fraction wearing numbers.' },
    { kind: 'callout', tone: 'historical', title: 'van’t Hoff wrote it, Arrhenius explained it', text: 'The temperature dependence of k was first proposed by Jacobus Henricus van’t Hoff — the same chemist whose equilibrium and osmotic ledgers the prerequisite lessons priced, and the first Nobel laureate in Chemistry (1901). Svante Arrhenius added what turns the equation into physics rather than curve-fitting: the interpretation of the exponential as the Boltzmann fraction of sufficiently energetic molecules, published in 1889, five years after van’t Hoff’s proposal. Arrhenius received the 1903 Nobel Prize in Chemistry for the wider theory of electrolytic dissociation, but the activation idea is his most-used legacy: every rate constant ever quoted with a temperature is an invoice stamped with $E_a$.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-6-5-matches.webp', alt: 'A row of matches igniting in sequence across a warm stone surface, each flame catching the next as heat builds along the line — the visual of temperature-driven activation energy', caption: 'the matches metaphor: every head carries a barrier, and the warm stone supplies the energy — ignition in sequence is the energetic fraction growing with temperature.' },
    { kind: 'para', text: 'The photograph above is the lesson in one frame. A match head is a metastable stock of stored chemistry — it will wait for years — because its reaction carries a large $E_a$: a barrier that ordinary room-temperature collisions, running at a fraction near 6.2×10⁻¹⁰ for a 52.9 kJ barrier at 300 K, almost never pay. Dragging the head across the strike strip pays the bill once — friction heat, a local temperature spike — and the flame that follows heats the neighbouring head, so the barrier is paid in sequence down the row. The warm stone of the figure runs the same story more gently: heat the stone and the fraction $e^{-E_a/RT}$ multiplies until ignition chains along the line by itself. What the metaphor compresses, the equation spreads out: the energetic fraction is minuscule for stiff barriers at low temperature, grows steeply as the thermometer climbs, and THAT growth — not any change in the molecules themselves — is why a run at 308 K can be twice the run at 298 K. The matches never changed their chemistry between the first head and the last; only the fraction of energetic collisions changed, and the equation of this lesson is the census of that fraction.' },
    { kind: 'heading', text: 'The Straight Line: ln k against 1/T' },
    { kind: 'para', text: 'The equation becomes an instrument the moment it is logged. Take natural logarithms of $k = A e^{-E_a/RT}$ and the exponent unrolls into a straight line: $\\ln k = \\ln A - E_a/RT$ — the equation of a line y = c + m·x with y = ln k and x = 1/T. A table of (k, T) pairs plotted as ln k against 1/T must fall on a straight line of slope $-E_a/R$ and intercept ln A, and that is how the barrier is actually measured: nobody observes a transition state, but anybody can read a slope. The discipline is a familiar one — the integrated-laws lesson read its kinetics off slopes too, pricing k = 0.116 h⁻¹ for the hydrogen-peroxide decomposition from the slope of ln[H₂O₂] against t (OpenStax Example 12.7). Here the same slope-reading habit returns with new axes: the ln k against 1/T line, with slope $-E_a/R$, is the most quoted plot in kinetics, and the NCERT’s Ex 3.9 register walks it with just two points. Two points suffice because the form is linear — a straight line is fixed by two stations, and every extra (k, T) pair on the table becomes a cross-check that the line refuses to bend.' },
    { kind: 'figure', caption: 'the ln k against 1/T line for the Ex 3.9 register: k = 0.02 s⁻¹ at 500 K and k = 0.07 s⁻¹ at 700 K seat two points, the slope triangle reads −2192 K = −Eₐ/R, the intercept gives ln A ≈ 0.47 → A = 1.61 — barrier and frequency factor from one line.', svg: fphysE(680, 400, 'Straight line of ln k against one over temperature with two data points, a slope triangle and read-out boxes for the barrier and the frequency factor', [
      peTxt(340, 24, 'the ln k vs 1/T line — slope −Eₐ/R, intercept ln A', 15, fpE.ink, 'middle', '700'),
      peBox(60, 40, 300, 64, fpE.panel, fpE.teal, 6),
      peTxt(210, 62, 'slope = −0.877 ÷ 4.0×10⁻⁴ ≈ −2192 K', 12.5, fpE.ink, 'middle'),
      peTxt(210, 84, '= −Eₐ/R → barrier ≈ 18.2 kJ mol⁻¹', 12.5, fpE.tealInk, 'middle', '700'),
      peBox(390, 40, 230, 64, fpE.panel2, fpE.amber, 6),
      peTxt(505, 62, 'intercept = ln A ≈ 0.47', 12.5, fpE.ink, 'middle'),
      peTxt(505, 84, '→ A = 1.61 (units of k)', 12.5, fpE.tealInk, 'middle', '700'),
      peArrow(90, 320, 90, 70, fpE.ink, 1.8),
      peArrow(84, 320, 640, 320, fpE.ink, 1.8),
      peTxt(66, 80, 'ln k', 12, fpE.ink, 'end', '700'),
      peLine(84, 85, 96, 85, fpE.ink, 1.6), peTxt(80, 89, '0', 11, fpE.ink, 'end'),
      peLine(84, 136, 96, 136, fpE.ink, 1.6), peTxt(80, 140, '−1', 11, fpE.ink, 'end'),
      peLine(84, 187, 96, 187, fpE.ink, 1.6), peTxt(80, 191, '−2', 11, fpE.ink, 'end'),
      peLine(84, 238, 96, 238, fpE.ink, 1.6), peTxt(80, 242, '−3', 11, fpE.ink, 'end'),
      peLine(84, 289, 96, 289, fpE.ink, 1.6), peTxt(80, 293, '−4', 11, fpE.ink, 'end'),
      peLine(90, 320, 90, 326, fpE.ink, 1.6), peTxt(90, 340, '1.2', 11, fpE.ink, 'middle'),
      peLine(198, 320, 198, 326, fpE.ink, 1.6), peTxt(198, 340, '1.4', 11, fpE.ink, 'middle'),
      peLine(306, 320, 306, 326, fpE.ink, 1.6), peTxt(306, 340, '1.6', 11, fpE.ink, 'middle'),
      peLine(414, 320, 414, 326, fpE.ink, 1.6), peTxt(414, 340, '1.8', 11, fpE.ink, 'middle'),
      peLine(522, 320, 522, 326, fpE.ink, 1.6), peTxt(522, 340, '2.0', 11, fpE.ink, 'middle'),
      peLine(630, 320, 630, 326, fpE.ink, 1.6), peTxt(630, 340, '2.2', 11, fpE.ink, 'middle'),
      peTxt(628, 354, '1/T (10⁻³ K⁻¹)', 11.5, fpE.ink, 'end', '700'),
      peLine(90, 195, 630, 307, fpE.ink, 2.2),
      peLine(306, 240, 306, 285, fpE.teal, 1.8, '5 4'),
      peLine(306, 285, 522, 285, fpE.teal, 1.8, '5 4'),
      peTxt(296, 266, 'Δln k = −0.877', 11, fpE.tealInk, 'end', '700'),
      peTxt(414, 300, 'Δ(1/T) = 4.0×10⁻⁴ K⁻¹', 11, fpE.tealInk, 'middle', '700'),
      peDot(213, 221, fpE.amber), peDot(522, 285, fpE.amber),
      peTxt(208, 186, '700 K · −2.659', 11, fpE.amber, 'end', '700'),
      peTxt(528, 278, '500 K · −3.912', 11, fpE.amber, 'start', '700'),
      peBox(40, 358, 600, 34, fpE.panel, fpE.teal, 6),
      peTxt(340, 379, 'pinned walk (Ex 3.9): Ea = 18,230.8 J mol⁻¹ · A = 1.61 s⁻¹ — two points, two constants', 12.5, fpE.ink, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'The HI register shows the plot working at scale. OpenStax Example 12.13 follows the decomposition 2HI → H₂ + I₂ through five temperatures, 555 K to 781 K, with k climbing from 3.52×10⁻⁷ to 3.95×10⁻² L mol⁻¹s⁻¹ — five orders of magnitude in a two-hundred-kelvin climb. Plotted as ln k against 1/T the five stations fall on a straight line of slope ≈ −2.2×10⁴ K, and the barrier prices immediately: 2.2×10⁴ × 8.314 = 182,908 J mol⁻¹ ≈ 182.9 kJ mol⁻¹, which the book rounds to 180 kJ mol⁻¹ (1.8×10⁵ J mol⁻¹). The two-point log form applied between the end stations returns the same barrier — slope and two-point walks are one arithmetic in two costumes. Note the steepness, because steepness IS the story: this line is about ten times steeper than the Ex 3.9 register’s −2192 K, and the barrier is ten times bigger — 182.9 kJ against 18.2 kJ. The larger the activation energy, the harder the line tilts, and the more violently k answers a change in temperature.' },
    { kind: 'table', caption: 'the k(T) register for 2HI → H₂ + I₂ (OpenStax Example 12.13): five stations feeding the ln k against 1/T line; the slope reads ≈ −2.2×10⁴ K, so the barrier prices at 2.2×10⁴ × 8.314 ≈ 182.9 kJ mol⁻¹ — the book quotes 180 kJ mol⁻¹.', head: ['T (K)', 'k (L mol⁻¹s⁻¹)', '1/T (10⁻³ K⁻¹)', 'ln k'], rows: [
      ['555', '3.52×10⁻⁷', '1.80', '−14.860'],
      ['575', '1.22×10⁻⁶', '1.74', '−13.617'],
      ['645', '8.59×10⁻⁵', '1.55', '−9.362'],
      ['700', '1.16×10⁻³', '1.43', '−6.759'],
      ['781', '3.95×10⁻²', '1.28', '−3.231'],
    ] },
    { kind: 'derivation', title: 'Deriving the two-point log form from the Arrhenius equation', statement: 'The straight-line plot needs a graph and an intercept; most examinations and most quick laboratory work want the barrier from two (k, T) pairs alone. The derivation subtracts the logged equation at two temperatures, converts natural to common logarithms, and collapses the reciprocal bracket into the (T₂ − T₁)/(T₁T₂) factor.', steps: [
      { label: 'Log both sides at temperature T', explanation: 'The natural-log form is the straight line the plot uses; everything the derivation needs is already inside it.', formula: '\\ln k = \\ln A - \\frac{E_a}{RT}' },
      { label: 'Write it at T₁ and T₂ and subtract', explanation: 'The unknown intercept ln A cancels — this is why the two-point form never needs A and never needs a graph.', formula: '\\ln k_2 - \\ln k_1 = \\frac{E_a}{R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)' },
      { label: 'Convert to common logarithms', explanation: 'Examination arithmetic runs on log₁₀, and the conversion factor 2.303 migrates into the denominator beside R.', formula: '\\log k_2 - \\log k_1 = \\frac{E_a}{2.303\\,R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)' },
      { label: 'Collapse the reciprocal bracket', explanation: 'Two reciprocals over a common denominator become the product-over-difference form that carries all the temperature information in one fraction.', formula: '\\frac{1}{T_1} - \\frac{1}{T_2} = \\frac{T_2 - T_1}{T_1\\,T_2}' },
      { label: 'Assemble the working form', explanation: 'One line: a logarithm of a ratio on the left, the barrier scaled by 2.303R in the middle, the temperature geometry on the right.', formula: '\\log\\!\\left(\\frac{k_2}{k_1}\\right) = \\frac{E_a}{2.303\\,R} \\times \\frac{T_2 - T_1}{T_1\\,T_2}' },
    ], result: 'log(k₂/k₁) = $\\frac{E_a}{2.303\\,R} \\times \\frac{T_2 - T_1}{T_1\\,T_2}$ — barrier and both temperatures in one line; read left-to-right it prices the activation energy from a ratio of rate constants, read right-to-left it predicts k₂ at a new temperature.' },
    { kind: 'para', text: 'The two-point form is the workhorse of the whole lesson, and its two directions of use deserve separate names. Read left-to-right, it is a barrier-meter: a register that reports how much k grew for a given temperature climb prices the activation energy directly — no graph, no intercept, no A. Read right-to-left, it is a predictor: a barrier and one measured k fix every other k on the curve. The NCERT’s Example 3.10 is the predictor in action — ethyl iodide, C₂H₅I(g) → C₂H₄(g) + HI(g), first order with k₁ = 1.60×10⁻⁵ s⁻¹ at 600 K and a barrier of 209 kJ mol⁻¹, asking for k at 700 K; the walk lands log k₂ at −2.197 and k₂ at 6.36×10⁻³ s⁻¹, a four-hundred-fold speedup for a hundred-kelvin climb. The same form prices the doubling register — a reaction whose rate merely doubles from 298 K to 308 K — at 52.897 kJ mol⁻¹, the number the temperature-coefficient section returns to. One instrument, two directions, and the exercises at the lesson’s end walk both: the barrier-meter on the doubling and quadrupling registers, the predictor on the ethyl iodide register and on a reverse temperature hunt.' },
    { kind: 'example', title: 'Pricing a barrier from the exponent itself — the Ex 3.26 walk', steps: [
      'Read the register: the decomposition of hydrocarbons follows $k = (4.5 \\times 10^{11}\\ \\text{s}^{-1})\\, e^{-28000\\,\\text{K}/T}$ — the exponential is already fully written, barrier included.',
      'Compare with the Arrhenius form $k = A e^{-E_a/RT}$: matching the exponents term by term forces $E_a/RT = 28000\\ \\text{K}/T$, so the constant standing beside 1/T is the ratio of barrier to gas constant.',
      'Extract the ratio: $E_a/R = 28000\\ \\text{K}$ — the kelvin unit is the signature of an energy divided by R.',
      'Multiply by the gas constant: 28000 K × 8.314 J K⁻¹ mol⁻¹ = 232,792 J mol⁻¹ — the kelvin cancels and the barrier emerges in joules per mole.',
      'State the verdict and collect the free gift: the activation energy is 232.792 kJ mol⁻¹, and the prefactor hands over A = 4.5×10¹¹ s⁻¹ without any further work — the exponent carried the barrier, the coefficient carried the frequency factor.',
    ], answer: '$E_a$ = 232.792 kJ mol⁻¹ (from $E_a/R$ = 28000 K with R = 8.314 J K⁻¹ mol⁻¹); A = 4.5×10¹¹ s⁻¹' },
    { kind: 'heading', text: 'Anatomy of the Two Parameters' },
    { kind: 'para', text: 'What kind of number is the activation energy? The NCERT builds it from the hydrogen-iodide reaction: H₂ and I₂ collide, form an unstable intermediate — the activated complex — which exists for a moment and breaks into two HI molecules; the energy needed to form that complex is the activation energy $E_a$, read off the potential-energy-versus-reaction-coordinate profile as the climb from reactants to the summit. The lesson’s registers span the census: 18,230.8 J mol⁻¹ (18.2 kJ) for the fast Ex 3.9 reaction, 52.897 kJ for the doubling register, 52.79 kJ for the quadrupling register, 179.9 kJ for the hydrocarbon decomposition of Ex 3.23, 209 kJ for ethyl iodide, 232.792 kJ for the Ex 3.26 hydrocarbon. The scale is the meaning: barriers near 20 kJ are paid constantly at room temperature, so the run barely notices temperature; barriers past 200 kJ are paid almost never — the fraction $e^{-E_a/RT}$ is vanishing — until the thermometer climbs hundreds of kelvin. Between the poles sit the everyday reactions whose temperature response the rule of thumb describes.' },
    { kind: 'figure', caption: 'the Arrhenius anatomy: four parts of $k = A e^{-E_a/RT}$, each annotated with its meaning and a register — A the frequency factor (3.932×10¹² s⁻¹ from Ex 3.23), the exponential the energetic fraction (6.2×10⁻¹⁰ at 300 K for 52.9 kJ), the barrier 18.2–232.8 kJ across the census, T the kelvin lever.', svg: fphysE(680, 430, 'Arrhenius equation anatomy with the frequency factor, energetic fraction, barrier and temperature each annotated in a panel with registers', [
      peTxt(340, 24, 'the Arrhenius anatomy — every symbol priced with a register', 15, fpE.ink, 'middle', '700'),
      peBox(60, 46, 560, 50, fpE.panel, fpE.teal, 6),
      peTxt(340, 78, 'k  =  A  ×  exp(−Eₐ/RT)', 16, fpE.ink, 'middle', '700'),
      peArrow(210, 96, 186, 110, fpE.mid, 2),
      peArrow(470, 96, 494, 110, fpE.mid, 2),
      peBox(36, 110, 300, 150, fpE.white, fpE.teal),
      peTxt(186, 132, 'A — the frequency factor', 12.5, fpE.tealInk, 'middle', '700'),
      peTxt(52, 154, 'units of k itself (s⁻¹ here)', 11.5, fpE.ink, 'start'),
      peTxt(52, 174, '≈ collision frequency × orientation', 11.5, fpE.ink, 'start'),
      peTxt(52, 194, 'nearly constant over modest ΔT', 11.5, fpE.ink, 'start'),
      peTxt(52, 214, 'register (Ex 3.23): 3.932×10¹² s⁻¹', 11.5, fpE.amber, 'start', '700'),
      peTxt(52, 234, 'k = 2.418×10⁻⁵ s⁻¹ at 546 K · 179.9 kJ', 11.5, fpE.amber, 'start'),
      peBox(344, 110, 300, 150, fpE.white, fpE.amber),
      peTxt(494, 132, 'exp(−Eₐ/RT) — the energetic fraction', 12.5, fpE.amber, 'middle', '700'),
      peTxt(360, 154, 'Boltzmann fraction with E ≥ barrier', 11.5, fpE.ink, 'start'),
      peTxt(360, 174, '0.012 at 500 K (18.2 kJ)', 11.5, fpE.ink, 'start'),
      peTxt(360, 194, '6.2×10⁻¹⁰ at 300 K (52.9 kJ)', 11.5, fpE.ink, 'start'),
      peTxt(360, 214, '1.471×10⁻¹⁹ at 581 K (209.5 kJ)', 11.5, fpE.ink, 'start'),
      peTxt(360, 234, 'the tail the temperature lever moves', 11.5, fpE.amber, 'start', '700'),
      peArrow(186, 260, 186, 276, fpE.mid, 2),
      peArrow(494, 260, 494, 276, fpE.mid, 2),
      peBox(36, 276, 300, 120, fpE.white, fpE.teal),
      peTxt(186, 298, 'Eₐ — the barrier (J mol⁻¹)', 12.5, fpE.tealInk, 'middle', '700'),
      peTxt(52, 320, 'the climb to the activated complex', 11.5, fpE.ink, 'start'),
      peTxt(52, 340, 'census: 18.2 → 52.9 → 209 → 232.8 kJ', 11.5, fpE.ink, 'start'),
      peTxt(52, 360, 'bigger barrier, steeper ln k line', 11.5, fpE.amber, 'start', '700'),
      peBox(344, 276, 300, 120, fpE.white, fpE.amber),
      peTxt(494, 298, 'T — the kelvin lever', 12.5, fpE.amber, 'middle', '700'),
      peTxt(360, 320, 'absolute temperature only — no °C', 11.5, fpE.ink, 'start'),
      peTxt(360, 340, 'sensitivity: d(ln k)/dT = Eₐ/RT²', 11.5, fpE.ink, 'start'),
      peTxt(360, 360, '+10 K near 300 K doubles a 52.9 kJ run', 11.5, fpE.amber, 'start', '700'),
      peTxt(340, 416, 'one equation, two constants, one lever — the whole temperature story', 12.5, fpE.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The frequency factor A deserves its own audit, because it is the part of the equation most often quoted and least often understood. Its units are the units of k — s⁻¹ for a first-order run, L mol⁻¹s⁻¹ for a second-order one — because A multiplies an exponential that carries no units; dimensionally the Arrhenius equation is k = A times a pure fraction. Its magnitude for ordinary molecular reactions is huge: the Ex 3.23 register prices A = 3.932×10¹² s⁻¹ for the hydrocarbon decomposition with k = 2.418×10⁻⁵ s⁻¹ at 546 K and a barrier of 179.9 kJ mol⁻¹ — the barrier is stiff, the fraction of molecules energetic enough is about 6×10⁻¹⁸, and only an astronomical collision frequency keeps the run alive at all. Over modest temperature ranges A is nearly constant, and that constancy is what licenses the whole straight-line treatment: the Ex 3.9 walk could recover A = 1.61 from the intercept precisely because A refuses to drift while T climbs 200 K. That drift-resistance is itself a physical claim — the collision frequency of a gas varies only as the square root of T over such ranges — and it fails slowly enough that kineticists lean on it with a clear conscience.' },
    { kind: 'para', text: 'The exponential has a statistics pedigree. Boltzmann and Maxwell showed that the fraction of molecules carrying energy equal to or greater than a threshold is $e^{-E_a/RT}$, and the NCERT’s intext question 3.9 asks it cold: for 2HI → H₂ + I₂ with a barrier of 209.5 kJ mol⁻¹ at 581 K, the fraction of reactant molecules with energy equal to or greater than the barrier is exp(−209500 ÷ (8.314 × 581)) = exp(−43.4) = 1.471×10⁻¹⁹ — one molecule in every seven billion billion. At the doubling register the same arithmetic at 300 K with a 52.9 kJ barrier gives 6.2×10⁻¹⁰ — one in about 1.6 billion. And the Ex 3.9 register at 500 K, with its gentle 18.2 kJ barrier, leaves fraction 0.012 — the NCERT’s own working prints the exponential term as 0.012 before dividing 0.02 by it to land A = 1.61. Three barriers, three fractions, one message: the exponential is the gate-keeper, and its smallness is exactly why catalysts — the lessons ahead — earn their keep by lowering the gate. Notice also what the fraction is NOT: it is not the fraction of collisions that react, because orientation still gates the survivors — which is why collision theory multiplies the energetic count by the collision frequency and then by a steric factor P.' },
    { kind: 'figure', caption: 'the Boltzmann fraction walk: three registers on one log-scale staircase — 0.012 at 500 K for an 18.2 kJ barrier (Ex 3.9), 6.2×10⁻¹⁰ at 300 K for 52.9 kJ (the doubling register), 1.471×10⁻¹⁹ at 581 K for 209.5 kJ (intext 3.9) — the stiffer the barrier, the emptier the energetic tail.', svg: fphysE(680, 400, 'Three log scale bars showing the Boltzmann fraction shrinking from 0.012 to 6.2 times ten to the minus ten to 1.471 times ten to the minus nineteen', [
      peTxt(340, 24, 'the Boltzmann fraction walk — the energetic tail priced three ways', 15, fpE.ink, 'middle', '700'),
      peTxt(340, 44, 'fraction = exp(−Eₐ/RT) — log-scale bars: each stiffening of the barrier empties the tail', 12.5, fpE.tealInk, 'middle', '700'),
      peBox(135, 58, 70, 272, fpE.amber, fpE.orange, 4),
      peTxt(128, 90, '0.012', 12.5, fpE.ink, 'end', '700'),
      peBox(305, 166, 70, 164, fpE.orange, fpE.red, 4),
      peTxt(340, 158, '6.2×10⁻¹⁰', 12.5, fpE.ink, 'middle', '700'),
      peBox(475, 308, 70, 22, fpE.red, fpE.orange, 4),
      peTxt(510, 300, '1.471×10⁻¹⁹', 12.5, fpE.ink, 'middle', '700'),
      peLine(110, 330, 570, 330, fpE.ink, 1.8),
      peTxt(170, 350, 'Ex 3.9 · 500 K · 18.2 kJ', 11.5, fpE.ink, 'middle', '700'),
      peTxt(170, 366, 'one in ~83 molecules', 11.5, fpE.amber, 'middle'),
      peTxt(340, 350, 'doubling · 300 K · 52.9 kJ', 11.5, fpE.ink, 'middle', '700'),
      peTxt(340, 366, 'one in ~1.6 billion', 11.5, fpE.amber, 'middle'),
      peTxt(518, 350, 'intext 3.9 · 581 K · 209.5 kJ', 11.5, fpE.ink, 'middle', '700'),
      peTxt(518, 366, 'one in ~7×10¹⁸', 11.5, fpE.amber, 'middle'),
      peTxt(340, 392, 'the fraction is the gate — catalysts work by lowering it (the lessons ahead)', 12, fpE.tealInk, 'middle'),
    ]) },
    { kind: 'callout', tone: 'insight', title: 'Why ten kelvin can double the run — the lever is in the tail', text: 'The doubling feels paradoxical — a 3.4% rise in absolute temperature (298 → 308 K) doubling a rate — until the fraction is watched instead of the thermometer. The fraction at 298 K for the doubling register is exp(−52897 ÷ (8.314 × 298)) and at 308 K exp(−52897 ÷ (8.314 × 308)); their ratio is exp(Eₐ × ΔT ÷ (R × T₁ × T₂)) = exp(0.693) = 2.00 for the 52.897 kJ barrier. The energetic tail itself doubles, and since A barely moves, k doubles with it. That is the entire secret of the temperature coefficient: a small relative change in T makes a large relative change in the Boltzmann fraction because the fraction lives in an exponent — and the bigger the barrier, the harder the same ten kelvin pulls.' },
    { kind: 'heading', text: 'The Temperature Coefficient and the Doubling Register' },
    { kind: 'para', text: 'The doubling register is the NCERT’s intext question 3.8, and it is worth walking in full because it runs the two-point form backwards. The register: a reaction’s rate doubles for an increase of 10 K in absolute temperature, from 298 K to 308 K. The left side of the working form is log(k₂/k₁) = log 2 = 0.3010. The right side’s temperature geometry is (308 − 298)/(298 × 308) = 10/91,784 = 1.0895×10⁻⁴ K⁻¹. Equating and solving: 0.3010 × 2.303 × 8.314 ÷ 1.0895×10⁻⁴ = 52,897 J mol⁻¹ — the pinned verdict 52.897 kJ mol⁻¹. The number deserves interpretation: ANY reaction that doubles across 298→308 K carries a barrier of about 52.9 kJ, and conversely a 52.9 kJ reaction MUST double across that climb. The rule of thumb ‘doubled per ten kelvin’ is not chemistry folklore; it is the signature of a ~50 kJ barrier near room temperature, worn by thousands of reactions that share nothing but the arithmetic of their barrier.' },
    { kind: 'figure', caption: 'the temperature-coefficient map: the +10 K doubling register (298→308 K, barrier 52.897 kJ mol⁻¹) and the +20 K quadrupling register (293→313 K, barrier ≈ 52.79 kJ mol⁻¹) in two panels, with the NCERT N₂O₅ patience ladder beneath — t½ = 10 days at 0 °C, 5 h at 25 °C, 12 min at 50 °C.', svg: fphysE(680, 420, 'Temperature coefficient map with doubling and quadrupling register panels and a half-life patience ladder for nitrogen pentoxide', [
      peTxt(340, 24, 'the temperature-coefficient map — two registers, one lever', 15, fpE.ink, 'middle', '700'),
      peBox(40, 44, 290, 128, fpE.white, fpE.teal),
      peTxt(185, 64, 'register 1 — the doubling (intext 3.8)', 12, fpE.tealInk, 'middle', '700'),
      peTxt(56, 86, '298 K → 308 K (+10 K): k ×2', 11.5, fpE.ink, 'start'),
      peTxt(56, 104, 'log(k₂/k₁) = log 2 = 0.3010', 11.5, fpE.ink, 'start'),
      peTxt(56, 122, 'Eₐ = 0.3010 × 2.303 × 8.314 × 91,784/10', 11.5, fpE.ink, 'start'),
      peTxt(56, 144, '= 52.897 kJ mol⁻¹', 12, fpE.green, 'start', '700'),
      peBox(350, 44, 290, 128, fpE.white, fpE.amber),
      peTxt(495, 64, 'register 2 — the quadrupling (Ex 3.30)', 12, fpE.amber, 'middle', '700'),
      peTxt(366, 86, '293 K → 313 K (+20 K): k ×4', 11.5, fpE.ink, 'start'),
      peTxt(366, 104, 'log(k₂/k₁) = log 4 = 0.6021', 11.5, fpE.ink, 'start'),
      peTxt(366, 122, 'Eₐ = 0.6021 × 2.303 × 8.314 × 91,709/20', 11.5, fpE.ink, 'start'),
      peTxt(366, 144, '≈ 52.79 kJ mol⁻¹', 12, fpE.green, 'start', '700'),
      peBox(40, 180, 600, 30, fpE.panel, fpE.sep, 6),
      peTxt(340, 199, 'both barriers ≈ 52.9 kJ — one lever photographed twice: +10 K doubles it, +20 K stacks two doublings into ×4', 12, fpE.ink, 'middle', '700'),
      peTxt(340, 232, 'the N₂O₅ patience ladder (NCERT §3.4) — t½ of the same decomposition', 12.5, fpE.tealInk, 'middle', '700'),
      peBox(60, 246, 160, 48, fpE.panel2, fpE.sep, 6),
      peTxt(140, 266, '0 °C', 12.5, fpE.ink, 'middle', '700'),
      peTxt(140, 284, 't½ = 10 days', 12, fpE.ink, 'middle'),
      peBox(260, 246, 160, 48, fpE.panel2, fpE.sep, 6),
      peTxt(340, 266, '25 °C', 12.5, fpE.ink, 'middle', '700'),
      peTxt(340, 284, 't½ = 5 h', 12, fpE.ink, 'middle'),
      peBox(460, 246, 160, 48, fpE.panel2, fpE.sep, 6),
      peTxt(540, 266, '50 °C', 12.5, fpE.ink, 'middle', '700'),
      peTxt(540, 284, 't½ = 12 min', 12, fpE.ink, 'middle'),
      peArrow(222, 270, 258, 270, fpE.mid, 2),
      peArrow(422, 270, 458, 270, fpE.mid, 2),
      peTxt(340, 322, 'every +25 K shortens the patience by orders of magnitude — warming adds no reagent,', 12, fpE.ink, 'middle'),
      peTxt(340, 340, 'it multiplies the fraction of collisions that can pay the barrier', 12, fpE.ink, 'middle'),
      peTxt(340, 376, 'the ladder is the ×2-per-10 K rule lived out by a real reaction — the equation is its price tag', 12.5, fpE.tealInk, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'The quadrupling register, NCERT’s Ex 3.30, is the same lever photographed through a wider aperture: the rate quadruples when the temperature climbs from 293 K to 313 K, twenty kelvin instead of ten. The two-point form: log 4 = 0.6021, temperature geometry 20/(293 × 313) = 20/91,709 = 2.1809×10⁻⁴ K⁻¹, barrier = 0.6021 × 2.303 × 8.314 ÷ 2.1809×10⁻⁴ ≈ 5.28×10⁴ J mol⁻¹ — the pinned register value 52.79 kJ mol⁻¹, a whisker from the doubling register’s 52.897 kJ. Two different reactions, two different climbs, one barrier family: near room temperature, ~52-53 kJ IS the doubling-per-ten-kelvin signature. The calculus behind it explains why — differentiating the logged equation gives $\\mathrm{d}\\,\\ln k/\\mathrm{d}T = E_a/(RT^2)$, so the relative response of k to temperature grows linearly with the barrier and falls with the square of T. Catalysts will exploit exactly this: lowering the barrier not only speeds the run, it flattens the run’s temperature sensitivity. The square of T also says the lever weakens as the furnace gets hotter — the same ten kelvin buys less at 600 K than at 300 K — which is why high-temperature industrial runs must be priced from the equation rather than from room-temperature folklore.' },
    { kind: 'callout', tone: 'warn', title: 'The five slips that cost the marks', text: 'Slip one: Celsius in the formula — T enters in kelvin, always; 25 °C is 298 K, not 25. Slip two: dropping the 2.303 — the two-point form runs on log₁₀ while the straight-line slope runs on ln; mixing the two families without the 2.303 bridge corrupts every barrier by a factor of 2.3. Slip three: unit drift — the barrier emerges in J mol⁻¹ when R = 8.314 J K⁻¹ mol⁻¹ is used; quote kJ mol⁻¹ only after dividing by 1000, and never quote A without the units of k. Slip four: algebra of the geometry factor — it is (T₂−T₁)/(T₁T₂), not T₂−T₁ alone; the product T₁T₂ carries kelvin-squared and keeps the ratio dimensionally honest. Slip five: treating doubling-per-ten-kelvin as a law of nature — it is the signature of ≈ 52.9 kJ near 300 K; the same +10 K on an 18.2 kJ run multiplies k by only 1.27, and on a 209 kJ run by about 15.' },
    { kind: 'callout', tone: 'exam', title: 'The five exam patterns, one instrument', text: 'Every examination question in this section is a costume of the two-point form. Pattern one: extract barrier and A from two (k, T) pairs — the Ex 3.9 walk (18,230.8 J mol⁻¹, A = 1.61). Pattern two: predict k₂ at a new temperature — the Ex 3.10 walk (log k₂ = −2.197, k₂ = 6.36×10⁻³ s⁻¹). Pattern three: price the barrier from a rate doubling — the intext 3.8 walk (52.897 kJ mol⁻¹). Pattern four: the Boltzmann fraction — the intext 3.9 walk (1.471×10⁻¹⁹). Pattern five: the reverse temperature hunt — given k₂, find T₂ (Ex 3.28’s answer: ≈ 297 K). The write-up that earns full marks shows the working form, substitutes with units attached, and states the verdict with units; an A that falls out of an intercept or a division carries the units of k, always.' },
    { kind: 'heading', text: 'Collision Theory: the Frame Arrhenius Built' },
    { kind: 'para', text: 'Where does the equation live physically? Collision theory — developed by Max Trautz and William Lewis in 1916–18 — answers for bimolecular elementary steps. Molecules must collide; the number of collisions per second per unit volume of the reaction mixture is the collision frequency Z_AB. For a bimolecular elementary step A + B → products the theory writes $\\text{Rate} = Z_{AB}\\, e^{-E_a/RT}$, and comparing with the Arrhenius equation identifies A with the collision frequency — the how-often — and the exponential with the how-energetically. But observed rates for complex molecules fall short of the prediction, because energy is not the whole gate: the collision must also bring the reacting parts into the proper orientation, or the partners simply bounce back. The fix is the probability or steric factor P: $\\text{Rate} = P\\,Z_{AB}\\,e^{-E_a/RT}$, so A ≈ P × Z_AB. Effective collisions — threshold energy AND proper orientation — are the two criteria; and threshold energy itself decomposes as activation energy plus the energy the reacting species already carry. The frame completes the picture the rule of thumb sketched: the rule’s doubling is the exponential answering a temperature shift, the rule’s exceptions are orientation effects hiding in P, and the rule’s failures at high temperature are the mechanism swaps the next lesson formalizes.' },
    { kind: 'para', text: 'The frame also shows its own edges, and the edges are the next lessons’ territory. Collision theory treats molecules as hard spheres and elementary steps as the whole story; real reactions are complex, threading through intermediates whose concentrations the rate law must borrow, and a mechanism can even CHANGE with temperature — the nitrogen dioxide-carbon monoxide register runs one rate law above 225 °C and a different one below it, so a single k(T) curve would be stitching two mechanisms together. The steady-state machinery of the next lesson handles the intermediates properly. On the other edge sits catalysis: a catalyst offers an alternate path with a lower barrier — the NCERT’s MnO₂ on potassium chlorate is the canonical case — and the Arrhenius equation prices the gift immediately; the catalysis lesson computes a 26 kJ → 14 kJ lowering and watches the run accelerate seventeen-fold at 500 K. Both lessons stand on this lesson’s equation.' },
    { kind: 'callout', tone: 'theorem', title: 'The Arrhenius instrument — three forms, one physics', text: 'Form one, the definition: $k = A\\, e^{-E_a/RT}$ with A the frequency factor and $E_a$ the activation energy, R = 8.314 J K⁻¹ mol⁻¹, T in kelvin. Form two, the straight line: $\\ln k = \\ln A - E_a/RT$ — plotting ln k against 1/T gives slope $-E_a/R$ and intercept ln A. Form three, the two-point form: $\\log(k_2/k_1) = \\frac{E_a}{2.303\\,R} \\times \\frac{T_2 - T_1}{T_1\\,T_2}$. One physics, three costumes: the definition names the parts, the line measures them, the two-point form computes without a graph.' },
    { kind: 'heading', text: 'Activation, Sealed' },
    { kind: 'para', text: 'Seal the lesson by reading its six registers back through the instrument. The Ex 3.9 pair (0.02 s⁻¹ at 500 K, 0.07 s⁻¹ at 700 K) gave both constants at once: barrier 18,230.8 J mol⁻¹ and A = 1.61 — the straight-line walk with two points. The HI table gave the barrier from five stations: slope −2.2×10⁴ K, barrier ≈ 182.9 kJ mol⁻¹, quoted 180 kJ mol⁻¹. The Ex 3.26 exponent gave the barrier without any k at all: the ratio standing in the exponent was 28000 K, so 28000 × 8.314 = 232,792 J mol⁻¹ = 232.792 kJ mol⁻¹, with A = 4.5×10¹¹ s⁻¹ read free. The doubling register gave a barrier from a rate ratio alone: 52.897 kJ mol⁻¹. The quadrupling register confirmed the family: 52.79 kJ mol⁻¹. And the fraction registers gave the exponential meaning: 0.012, 6.2×10⁻¹⁰, 1.471×10⁻¹⁹ — the energetic tail priced at three temperatures. Six registers, three forms, two constants: one instrument demonstrated six ways.' },
    { kind: 'para', text: 'The hooks reach both ways. Backward: the pseudo-first-order lesson measured k at a single temperature and never asked why warming speeds the inversion of cane sugar — this lesson answers that warming changes k through the exponential, and that the van’t Hoff lesson’s protagonist was the very chemist who first wrote the temperature dependence down. Forward: the chains lesson needs Arrhenius for every elementary step’s rate constant — each step of a chain mechanism will carry its own A and its own barrier — and the catalysis lesson lowers barriers by construction, then lets this lesson’s equation convert the lowering into a speedup. The equation is the chapter’s hinge: behind it, rate laws and integrated trails; ahead of it, mechanisms and catalysts. A reader who can price a barrier and predict a rate constant owns the hinge. The metaphor is precise: every rate constant that appears in any mechanism ahead is an Arrhenius object with its own A and its own barrier, so the temperature response of a whole mechanism is compounded from its steps’ constants — bookkeeping the next lesson begins in earnest.' },
    { kind: 'para', text: 'The examination discipline is short and strict. Every temperature enters in kelvin; every barrier leaves in kJ mol⁻¹ with the mol⁻¹ attached; every A carries the units of k. Show the working form before substituting — the two-point form with its (T₂−T₁)/(T₁T₂) geometry is the examiner’s checkpoint. Verify when possible: an A computed from one temperature can be cross-checked against the intercept of a plotted line, and a barrier priced from a ten-kelvin doubling near 300 K should sit near 52.9 kJ — a wild miss signals an arithmetic slip before the examiner does. And quote fractions honestly: 1.471×10⁻¹⁹ is not merely ‘small’, it is one molecule in every seven billion billion — the sentence the examiner wants. Number sentences over adjectives: that habit is what the census of registers has been building all chapter.' },
    { kind: 'para', text: 'Honesty about the edges, because the equation is a model, not a commandment. A is constant only over modest ranges — push hundreds of kelvin and even the frequency factor drifts. The barrier is assumed temperature-independent — Ex 3.30 states the assumption in its own wording, ‘assuming that it does not change with temperature’. And the equation prices one k for one mechanism: when the mechanism itself swaps — the NO₂ + CO register’s 225 °C transition — there is no single line through all the points, only two lines, one per mechanism, and the analyst must fit them separately. None of this weakens the lesson; it sharpens when to trust it: within one mechanism, over one temperature window, the two constants A and Ea tell the whole temperature story — and where they stop, the mechanism lessons begin. The honesty costs nothing and buys judgment: knowing WHY the line can bend tells the reader when a quoted barrier is a property of the reaction and when it is an artifact of fitting across a mechanism change.' },
    { kind: 'para', text: 'Return once to the row of matches on the warm stone. The equation of this lesson is that image made computable: each head a barrier, each degree a push on the fraction that can pay it, the ignition line a chain of thresholds crossed in sequence. Arrhenius’s gift was to replace ‘reactions go faster when warm’ — a fact every cook knows — with an equation that prices the going: two constants, one exponential, and a straight line whose slope is the barrier itself. The next lesson leaves single steps behind and follows chains of them through steady-state machinery; but every rate constant in every step of every mechanism ahead still answers to $k = A\\, e^{-E_a/RT}$. The instrument is built; the chains are waiting.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'In the Arrhenius equation $k = A e^{-E_a/RT}$, the activation energy is measured in —',
        options: ['J K⁻¹ mol⁻¹ — the same units as the gas constant R', 's⁻¹ — the same units as a first-order rate constant', 'L mol⁻¹s⁻¹ — the units of a second-order k', 'J mol⁻¹ — energy per mole, quoted as kJ mol⁻¹ in the registers'],
        answer: 3,
        explain: 'The barrier enters the exponent as Ea/RT, and RT carries J mol⁻¹ (8.314 J K⁻¹ mol⁻¹ × kelvin), so the barrier carries J mol⁻¹ — 52.897 kJ mol⁻¹, 209 kJ mol⁻¹, 232.792 kJ mol⁻¹ across the registers (option D). Option A is the units of R itself; options B and C are units of k or A, not of an energy. The kelvin in the Ex 3.26 ratio Ea/R = 28000 K is the signature of an energy divided by R, not a unit of the barrier.' },
      { q: 'A table of (k, T) pairs is plotted as ln k against 1/T and falls on a straight line. The slope of that line equals —',
        options: ['ln A — the intercept carries the barrier instead', '$-E_a/R$ — multiplying the slope by R prices the activation energy', '$+E_a/R$ — because k always grows with temperature', '$-R/E_a$ — the inverse of the barrier in kelvin per joule'],
        answer: 1,
        explain: 'From ln k = ln A − Ea/RT, the slope against 1/T is −Ea/R: the HI register’s slope −2.2×10⁴ K multiplied by 8.314 gives ≈ 182.9 kJ mol⁻¹ (option B). Option A swaps slope and intercept — the intercept is ln A. Option C has the sign backwards: as 1/T grows (cooler), ln k falls, so the slope is negative. Option D inverts the ratio and would divide when it should multiply.' },
      { q: 'A reaction’s rate doubles when the temperature rises from 298 K to 308 K. The activation energy is —',
        options: ['52.897 kJ mol⁻¹ — the doubling register priced by the two-point log form', '5.29 kJ mol⁻¹ — a tenth of the barrier', '529 kJ mol⁻¹ — ten times the barrier', '0.301 kJ mol⁻¹ — log 2 misread as an energy'],
        answer: 0,
        explain: 'log(k₂/k₁) = log 2 = 0.3010 and the geometry factor is (308 − 298)/(298 × 308) = 1.0895×10⁻⁴ K⁻¹; the barrier is 0.3010 × 2.303 × 8.314 ÷ 1.0895×10⁻⁴ = 52,897 J mol⁻¹ (option A). Options B and C each shift the decimal by one place — audit the geometry factor before dividing. Option D mistakes the logarithm of the ratio for the barrier itself.' },
      { q: 'For 2HI → H₂ + I₂ with a barrier of 209.5 kJ mol⁻¹ at 581 K, the fraction of molecules with energy equal to or greater than the barrier is —',
        options: ['1.471×10⁻¹⁹ — about one molecule in 7×10¹⁸', '0.471 — nearly half the molecules', '1.471 — the fraction exceeds one because T is high', '1.471×10⁻¹⁹ kelvin — a temperature, not a fraction'],
        answer: 0,
        explain: 'The Boltzmann fraction is exp(−Ea/RT) = exp(−209500 ÷ (8.314 × 581)) = exp(−43.4) = 1.471×10⁻¹⁹ (option A) — dimensionless and minuscule, one molecule in about seven billion billion. Option B drops the magnitude of the exponent; option C is impossible, a fraction cannot exceed one; option D confuses the fraction with the kelvin signature of an Ea/R ratio.' },
      { q: 'The pre-exponential factor of the hydrocarbon decomposition register (k = 2.418×10⁻⁵ s⁻¹ at 546 K, barrier 179.9 kJ mol⁻¹) works out to —',
        options: ['179.9 kJ mol⁻¹ — the barrier misread as the factor', '6×10⁻¹⁸ — the Boltzmann fraction misread as A', '3.932×10¹² s⁻¹ — units of k, since A multiplies a dimensionless exponential', '4.5×10¹¹ J mol⁻¹ — barrier units on a prefactor'],
        answer: 2,
        explain: 'A = k ÷ exp(−Ea/RT) = 2.418×10⁻⁵ ÷ 6.13×10⁻¹⁸ ≈ 3.9×10¹², pinned at 3.932×10¹² s⁻¹ (option C) — and the units must be s⁻¹ because the exponential is dimensionless, so A carries the units of k. Option A quotes the barrier; option B quotes the energetic fraction; option D borrows the Ex 3.26 prefactor with the wrong units.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'The rate of a chemical reaction doubles for an increase of 10 K in absolute temperature, from 298 K to 308 K. Calculate the activation energy of the reaction.',
          solution: ['Split the register: k₂/k₁ = 2, so log(k₂/k₁) = log 2 = 0.3010 — the left side of the two-point form needs nothing but the ratio.', 'Compute the temperature geometry: (T₂ − T₁)/(T₁T₂) = (308 − 298)/(298 × 308) = 10/91,784 = 1.0895×10⁻⁴ K⁻¹.', 'Rearrange the two-point form for the barrier: $E_a = 2.303\\,R \\times \\log(k_2/k_1) \\times \\frac{T_1 T_2}{T_2 - T_1}$.', 'Substitute: 2.303 × 8.314 = 19.147; 19.147 × 0.3010 = 5.764; 5.764 ÷ 1.0895×10⁻⁴ = 52,897 J mol⁻¹.', 'State the verdict with units: the activation energy is 52.897 kJ mol⁻¹ — the pinned register value, the signature of a run that doubles per ten kelvin near room temperature.'],
          answer: 'activation energy = 52.897 kJ mol⁻¹' },
        { q: 'The rate of a reaction quadruples when the temperature changes from 293 K to 313 K. Calculate the energy of activation of the reaction assuming that it does not change with temperature.',
          solution: ['Split the register: k₂/k₁ = 4, so log(k₂/k₁) = log 4 = 0.6021.', 'Compute the geometry: (T₂ − T₁)/(T₁T₂) = 20/(293 × 313) = 20/91,709 = 2.1809×10⁻⁴ K⁻¹.', 'Substitute into the rearranged form: barrier = 2.303 × 8.314 × 0.6021 ÷ 2.1809×10⁻⁴.', 'Evaluate: 19.147 × 0.6021 = 11.526; 11.526 ÷ 2.1809×10⁻⁴ ≈ 5.28×10⁴ J mol⁻¹ — the pinned register verdict is 52.79 kJ mol⁻¹ (hand-rounding shifts only the last digit).', 'Interpret: the barrier matches the doubling register’s 52.897 kJ mol⁻¹ within a rounding step — near room temperature, ~52-53 kJ is the doubling-per-ten-kelvin family, and the wider 20 K climb stacks two doublings into ×4.'],
          answer: 'activation energy ≈ 52.79 kJ mol⁻¹' },
      ] },
      { level: 'L3', questions: [
        { q: 'The rate constants of a reaction at 500 K and 700 K are 0.02 s⁻¹ and 0.07 s⁻¹ respectively. Calculate the values of the activation energy and the frequency factor A.',
          solution: ['Form the ratio: log(0.07/0.02) = log 3.5 = 0.544 — the left side of the two-point form.', 'Form the geometry: 1/500 − 1/700 = 5.714×10⁻⁴ K⁻¹, equivalently (700 − 500)/(700 × 500).', 'Price the barrier: 0.544 × 2.303 × 8.314 ÷ 5.714×10⁻⁴ = 18,230.8 J mol⁻¹ ≈ 18.2 kJ mol⁻¹ — the pinned walk.', 'Recover A from the 500 K station: the exponential term is exp(−18230.8/(8.314 × 500)) = exp(−4.384) = 0.012, so 0.02 = A × 0.012.', 'Divide: A = 0.02/0.012 = 1.61 — in units of k, i.e. s⁻¹, since the exponential carries no units.'],
          answer: 'activation energy = 18,230.8 J mol⁻¹ (≈ 18.2 kJ mol⁻¹); A = 1.61 s⁻¹',
          figures: [{ caption: 'the Ex 3.9 computation walk: ratio log 0.544 → geometry 5.714×10⁻⁴ → barrier 18,230.8 J mol⁻¹ → exponential term 0.012 → A = 1.61 — two constants from two (k, T) pairs.', svg: fphysE(640, 360, 'Ex 3.9 computation walk with three ledger boxes and a verdict box arriving at the barrier and the frequency factor', [
            peTxt(320, 24, 'the Ex 3.9 computation walk (two k, T pairs)', 15, fpE.ink, 'middle', '700'),
            peBox(40, 46, 560, 66, fpE.white, fpE.sep),
            peTxt(320, 68, 'left side: log(0.07 ÷ 0.02) = log 3.5 = 0.544', 12.5, fpE.ink, 'middle', '700'),
            peTxt(320, 92, 'geometry: 1/500 − 1/700 = 5.714×10⁻⁴ K⁻¹', 12.5, fpE.ink, 'middle'),
            peBox(40, 124, 560, 66, fpE.white, fpE.sep),
            peTxt(320, 146, 'barrier: 0.544 × 2.303 × 8.314 ÷ 5.714×10⁻⁴', 12.5, fpE.ink, 'middle', '700'),
            peTxt(320, 170, '= 18,230.8 J mol⁻¹ ≈ 18.2 kJ mol⁻¹', 12.5, fpE.tealInk, 'middle', '700'),
            peBox(40, 202, 560, 66, fpE.white, fpE.sep),
            peTxt(320, 224, 'exponential term at 500 K: exp(−18230.8 ÷ (8.314 × 500)) = 0.012', 12.5, fpE.ink, 'middle', '700'),
            peTxt(320, 248, 'A = 0.02 ÷ 0.012 = 1.61 s⁻¹', 12.5, fpE.tealInk, 'middle', '700'),
            peBox(40, 280, 560, 44, fpE.panel, fpE.teal, 6),
            peTxt(320, 300, 'barrier = 18,230.8 J mol⁻¹ · A = 1.61 s⁻¹', 13, fpE.ink, 'middle', '700'),
            peTxt(320, 318, 'two (k, T) pairs, two constants', 11.5, fpE.tealInk, 'middle'),
            peTxt(320, 344, 'the same walk the ln k vs 1/T line performs with a graph', 12, fpE.tealInk, 'middle'),
          ]) }] },
        { q: 'The rate constant for the decomposition of hydrocarbons is 2.418×10⁻⁵ s⁻¹ at 546 K. If the activation energy is 179.9 kJ mol⁻¹, what will be the value of the pre-exponential factor?',
          solution: ['Rearrange: $k = A\\,e^{-E_a/RT}$ gives $A = k\\,e^{+E_a/RT}$ — divide k by the energetic fraction, equivalently multiply by its reciprocal.', 'Audit the exponent at 546 K: 179,900 ÷ (8.314 × 546) = 179,900 ÷ 4,539.4 = 39.63 — dimensionless, as every exponent must be.', 'Price the fraction: exp(−39.63) ≈ 6.13×10⁻¹⁸ — only molecules this rare carry the 179.9 kJ bill at 546 K.', 'Invert and divide: A = 2.418×10⁻⁵ ÷ 6.13×10⁻¹⁸ ≈ 3.9×10¹².', 'State the pinned verdict with units: A = 3.932×10¹² s⁻¹ — first-order units, because A multiplies a dimensionless exponential and must carry the units of k.'],
          answer: 'A = 3.932×10¹² s⁻¹' },
      ] },
      { level: 'L5', questions: [
        { q: 'The first order rate constant for the decomposition of ethyl iodide, C₂H₅I(g) → C₂H₄(g) + HI(g), at 600 K is 1.60×10⁻⁵ s⁻¹. Its energy of activation is 209 kJ mol⁻¹. Calculate the rate constant of the reaction at 700 K.',
          solution: ['Log the known station: log k₁ = log(1.60×10⁻⁵) = −4.796.', 'Scale the barrier by 2.303R: 209,000 ÷ 19.147 = 10,915 K; form the geometry: (700 − 600)/(600 × 700) = 100 ÷ 420,000 = 2.381×10⁻⁴ K⁻¹.', 'Multiply the increment: 10,915 × 2.381×10⁻⁴ = 2.599.', 'Add: log k₂ = −4.796 + 2.599 = −2.197.', 'Unlog: $k_2 = 10^{-2.197} = 6.36 \\times 10^{-3}\\ \\text{s}^{-1}$ — a 397-fold speedup (≈ 400×) for the 100 K climb, the pinned register verdict.'],
          answer: 'k₂ = 6.36×10⁻³ s⁻¹ at 700 K (≈ 400 × the 600 K value)',
          figures: [{ caption: 'the Ex 3.10 prediction walk: log k₁ = −4.796, increment +2.599 from the scaled barrier and the temperature geometry, log k₂ = −2.197, k₂ = 6.36×10⁻³ s⁻¹ — the two-point form read right-to-left.', svg: fphysE(640, 360, 'Ex 3.10 prediction walk with ledger boxes arriving at log k2 equals minus 2.197 and k2 equals 6.36 times ten to the minus third', [
            peTxt(320, 24, 'the Ex 3.10 prediction walk (600 K → 700 K)', 15, fpE.ink, 'middle', '700'),
            peBox(40, 46, 560, 66, fpE.white, fpE.sep),
            peTxt(320, 68, 'known station: log k₁ = log(1.60×10⁻⁵) = −4.796', 12.5, fpE.ink, 'middle', '700'),
            peTxt(320, 92, 'barrier ÷ 2.303R: 209,000 ÷ 19.147 = 10,915 K', 12.5, fpE.ink, 'middle'),
            peBox(40, 124, 560, 66, fpE.white, fpE.sep),
            peTxt(320, 146, 'geometry: 100 ÷ (600 × 700) = 2.381×10⁻⁴ K⁻¹', 12.5, fpE.ink, 'middle', '700'),
            peTxt(320, 170, 'increment: 10,915 × 2.381×10⁻⁴ = +2.599', 12.5, fpE.ink, 'middle'),
            peBox(40, 202, 560, 66, fpE.white, fpE.sep),
            peTxt(320, 224, 'log k₂ = −4.796 + 2.599 = −2.197', 12.5, fpE.ink, 'middle', '700'),
            peTxt(320, 248, 'k₂ = 6.36×10⁻³ s⁻¹ at 700 K', 12.5, fpE.tealInk, 'middle', '700'),
            peBox(40, 280, 560, 44, fpE.panel, fpE.teal, 6),
            peTxt(320, 300, 'k₂ = 6.36×10⁻³ s⁻¹ — ≈ 400 × the 600 K pace', 13, fpE.ink, 'middle', '700'),
            peTxt(320, 318, 'one barrier + one station → every other station', 11.5, fpE.tealInk, 'middle'),
            peTxt(320, 344, 'the two-point form read right-to-left: predict, then verify', 12, fpE.tealInk, 'middle'),
          ]) }] },
        { q: 'The decomposition of A into products has k = 4.5×10³ s⁻¹ at 10 °C and energy of activation 60 kJ mol⁻¹. At what temperature would k be 1.5×10⁴ s⁻¹?',
          solution: ['Convert: T₁ = 10 °C = 283 K, and log(k₂/k₁) = log(1.5×10⁴ ÷ 4.5×10³) = log 3.333 = 0.5229.', 'Rearrange the two-point form for the unknown temperature: 1/T₂ = 1/T₁ − 2.303 × R × log(k₂/k₁) ÷ barrier.', 'Price the logarithm increment in reciprocal kelvin: 19.147 × 0.5229 ÷ 60,000 = 1.669×10⁻⁴ K⁻¹.', 'Subtract: 1/T₂ = 3.5336×10⁻³ − 1.669×10⁻⁴ = 3.3667×10⁻³ K⁻¹, so T₂ = 297 K.', 'State and interpret: T₂ ≈ 297 K ≈ 24 °C — a 14 K climb buys a ×3.33 speedup on a 60 kJ barrier; stiffer barriers need more kelvin per multiplication than the 52.9 kJ doubling register.'],
          answer: 'T₂ ≈ 297 K (≈ 24 °C)' },
      ] },
    ] },
  ],
}

export const lessonFphys606: Lesson = {
  id: 'pchem-steady-state-chains',
  number: '6.6',
  title: 'The Steady-State Approximation and Chain Reactions',
  concepts: ['elementary steps and molecularity', 'reaction intermediates', 'the steady-state approximation', 'the pre-equilibrium treatment', 'chain reactions and chain carriers', 'initiation, propagation, inhibition and termination', 'the Christiansen rate law for HBr', 'the limits of the steady-state approximation'],
  objectives: [
    'Classify elementary steps by molecularity on sight, quote the rarity census for termolecular events (less than 1/1000 of bimolecular encounters), and explain why a proposed mechanism may not borrow termolecular steps casually.',
    'Apply the steady-state approximation as a ledger: write d[I]/dt = formation − consumption ≈ 0 for an intermediate, solve the balance for its census in weighed species, substitute into the rate-determining step, and eliminate the intermediate legally.',
    'Run the pre-equilibrium treatment on the NO + Cl₂ ⇌ NOCl₂ mechanism to land rate = (k₂k₁/k₋₁)[NO]²[Cl₂], and confirm the result against the measured law rate = k[NO]²[Cl₂] with k = 3.0 mol⁻²L²s⁻¹ from seat 6.1’s initial-rate census.',
    'Walk the iodide-catalysed H₂O₂ decomposition through its IO⁻ intermediate to rate = k[H₂O₂][I⁻], identifying the intermediate, the catalyst that returns unchanged, and why neither iodine species reaches the overall equation.',
    'Classify the four station classes of the H₂ + Br₂ chain — initiation, propagation, inhibition, termination — derive the square-root-of-[Br₂] dependence from the second-order termination census, and read the denominator 1 + k′[HBr]/[Br₂] as product poisoning the chain.',
    'State the honest limits of the steady-state approximation — the induction period, branching explosions, visibly accumulating intermediates — and choose per mechanism between the plain balance and the stronger pre-equilibrium claim.',
  ],
  prerequisites: ['pchem-arrhenius-activation', 'pchem-rate-law-census'],
  sources: ['openstax-chemistry-2e', 'ncert-class12-chem-kinetics'],
  blocks: [
    { kind: 'heading', text: 'The Mechanism Ledger: Steps, Intermediates and the 225 °C Wall' },
    { kind: 'para', text: 'The prerequisite lesson measured the rate law and stopped at the tollbooth: orders swept from initial-rate tables, the constant priced with its units, the rate-determining step named as the reason a complex reaction’s orders can disagree with its coefficients. This lesson opens the tollbooth and audits the ledger behind it. A MECHANISM is the sequence of ELEMENTARY steps a reaction actually runs through — single collision events, each with its own molecularity and its own little rate law, written by the collision itself rather than by the experimenter. Seat 6.1’s census fixed the grammar: a unimolecular step carries rate = k[A], a bimolecular step k[A][B] or k[A]², and termolecular steps — three bodies in one encounter — are vanishingly rare, measuring in at less than 1/1000 the probability of a bimolecular collision, which is why the OpenStax treats 2NO + O₂ → 2NO₂ as the canonical survivor rather than the norm. The plan of this lesson is to take that grammar and do real bookkeeping with it: write a mechanism, watch its intermediates, and compute the overall rate law the mechanism predicts. The steady-state approximation is the computing machine.' },
    { kind: 'para', text: 'Every multi-step mechanism manufactures species the overall equation never shows. The INTERMEDIATE is born in one step and spent in a later one; it survives briefly, hovers at a tiny census, and never reaches the finished equation. The cast is large and recurring: NOCl₂ in the nitrosyl chloride register, NO₃ in the nitrogen dioxide register, IO⁻ in the peroxide register, and the radicals Br· and H· in the hydrogen-bromine chain. Intermediates are why measured orders differ from stoichiometry — a rate law can quote only species whose censuses are actually weighed, and an intermediate is never weighed, so the law must be rebuilt from the steps that make and spend it. The radical’s raised dot marks a species with an unpaired electron, aggressive and short-lived; and where radicals appear, mechanisms stop being polite sequences of molecules and become relay races — chains. The steady-state machinery this lesson builds exists precisely to handle such casts: it lets an unweighable intermediate borrow a census from the weighed species around it, and it keeps an honest account of when that loan is safe.' },
    { kind: 'figure', caption: 'the mechanism swap for NO₂ + CO → NO + CO₂: below the 225 °C wall the slow NO₃ route writes rate = k[NO₂]², above it the single bimolecular collision writes rate = k[NO₂][CO] — same equation, two mechanisms, two laws.', svg: fphysF(680, 360, 'Mechanism swap panels for nitrogen dioxide and carbon monoxide separated by a temperature wall at 225 degrees Celsius with two rate law verdicts', [
      pfTxt(340, 24, 'the mechanism swap — NO₂ + CO → NO + CO₂ across the 225 °C wall', 15, fpF.ink, 'middle', '700'),
      pfTxt(340, 44, 'one overall equation, two measured laws — the elementary route in force changes with temperature', 12.5, fpF.tealInk, 'middle', '700'),
      pfLine(340, 58, 340, 288, fpF.red, 2, '7 5'),
      pfBox(296, 62, 88, 26, fpF.panel2, fpF.orange, 6),
      pfTxt(340, 80, '225 °C', 13, fpF.orange, 'middle', '700'),
      pfBox(30, 100, 290, 186, fpF.white, fpF.teal),
      pfTxt(175, 122, 'below the wall — the NO₃ route', 13, fpF.tealInk, 'middle', '700'),
      pfDot(46, 148, fpF.amber),
      pfTxt(60, 152, 'NO₂ + NO₂ → NO₃ + NO', 12.5, fpF.ink, 'start', '700'),
      pfTxt(60, 170, 'slow — the tollbooth', 11.5, fpF.amber, 'start'),
      pfDot(46, 196, fpF.teal),
      pfTxt(60, 200, 'NO₃ + CO → NO₂ + CO₂', 12.5, fpF.ink, 'start', '700'),
      pfTxt(60, 218, 'fast — the intermediate is spent', 11.5, fpF.teal, 'start'),
      pfTxt(175, 244, 'NO₃ never reaches the overall equation', 11.5, fpF.ink, 'middle'),
      pfBox(50, 252, 250, 26, fpF.panel, fpF.teal, 6),
      pfTxt(175, 270, 'rate = k[NO₂]² · CO at zero order', 12.5, fpF.ink, 'middle', '700'),
      pfBox(360, 100, 290, 186, fpF.white, fpF.amber),
      pfTxt(505, 122, 'above the wall — the direct route', 13, fpF.orange, 'middle', '700'),
      pfDot(376, 148, fpF.amber),
      pfTxt(390, 152, 'NO₂ + CO → NO + CO₂', 12.5, fpF.ink, 'start', '700'),
      pfTxt(390, 170, 'one elementary bimolecular collision', 11.5, fpF.amber, 'start'),
      pfTxt(505, 200, 'the NO₃ detour is too slow to matter', 11.5, fpF.ink, 'middle'),
      pfTxt(505, 218, 'at these temperatures', 11.5, fpF.ink, 'middle'),
      pfBox(380, 252, 250, 26, fpF.panel2, fpF.orange, 6),
      pfTxt(505, 270, 'rate = k[NO₂][CO] · first order in each', 12.5, fpF.ink, 'middle', '700'),
      pfBox(40, 302, 600, 44, fpF.panel, fpF.teal, 6),
      pfTxt(340, 320, 'the swap is a mechanism change, not a change of equation — orders are the fingerprint of the route in force', 12.5, fpF.ink, 'middle'),
      pfTxt(340, 338, 'the wall at 225 °C is where the two elementary ledgers trade dominance', 12, fpF.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'The swap is the sharpest demonstration that a rate law belongs to a mechanism, not to an equation. Nitrogen dioxide and carbon monoxide exchange an oxygen, NO₂ + CO → NO + CO₂, and the OpenStax records two different measured laws for the same overall reaction on either side of a temperature wall at 225 °C. Below the wall the law is rate = k[NO₂]² — second order in the dioxide and ZERO order in the monoxide, carbon monoxide invisible to its own reaction. The mechanism in force has two steps: NO₂ + NO₂ → NO₃ + NO, slow, the tollbooth, followed by NO₃ + CO → NO₂ + CO₂, fast. The intermediate NO₃ carries the oxygen across; the tollbooth contains two NO₂ and no CO, which is exactly what the law says. Above the wall the whole detour is abandoned: one elementary bimolecular collision, NO₂ + CO → NO + CO₂, does the job directly, and the law reads rate = k[NO₂][CO] — first order in each. Same reactants, same products, same balanced equation — two laws, because two mechanisms take turns, and heating past the wall hands dominance to the route with the higher barrier.' },
    { kind: 'callout', tone: 'insight', title: 'A rate law is a biography of the mechanism in force', text: 'The 225 °C swap teaches the lesson’s deepest habit: when a rate law surprises you, do not adjust the arithmetic — suspect the mechanism. The balanced equation for NO₂ + CO → NO + CO₂ never changed; what changed is which elementary route the molecules actually travel, and the orders changed with it, because the orders are the census of the tollbooth, not of the equation. This is also why a rate law can never be predicted from stoichiometry — the coefficients describe the destination, while the law describes the road. And it cuts both ways: a law that changes with temperature is not an error or a drifting constant but evidence, often the best evidence there is, that two mechanisms are trading dominance across a wall. The Arrhenius lesson priced how constants climb with heat; this register shows heat doing something qualitatively different — re-filing the whole ledger under a different mechanism.' },
    { kind: 'heading', text: 'Intermediates and the Steady-State Ledger' },
    { kind: 'para', text: 'Here is the bookkeeping problem the intermediate creates. The slow step of a mechanism writes a rate law in terms of the colliding species — rate = k₂[NOCl₂][NO] for the nitrosyl chloride tollbooth — but NOCl₂ has no measurable census: no titration, no absorbance, no pressure reading belongs to it. A rate law containing an intermediate is a cheque no laboratory can cash. The steady-state approximation is the subject’s standard instrument for cashing it: ASSUME the intermediate sits in a quasi-stationary state, $d[\\text{I}]/dt \\approx 0$ — it is formed about as fast as it is consumed, so its concentration stays low and effectively constant while the bulk reaction grinds on. The ledger reads formation − consumption ≈ 0, one line per intermediate. Solve that line for the intermediate’s census in terms of the weighed species, substitute into the slow step’s rate, and the intermediate vanishes legally — replaced by censuses a laboratory can actually measure.' },
    { kind: 'para', text: 'The assumption is not innocence; it is a calibrated approximation, and the calibration deserves its own audit. The steady state is fair when the intermediate is genuinely reactive — born from an initiating or fast step, swept up by a fast consuming step, its inflow and outflow nearly matched at every moment after the run has started. Under those conditions the census hovers small and nearly stationary, the ledger balances to within a few per cent, and the derived law is trustworthy. It fails honestly in three places: in the induction period, the opening moments while the intermediate’s pool is still filling and d[I]/dt is decidedly positive; in branching explosions, where carriers multiply faster than any steady inventory can describe; and whenever an intermediate is actually slow to consume, accumulating in visible, weighable amounts. Figure 3 lays out the ledger’s anatomy below; the lesson will run the machine twice on tidy registers — a pre-equilibrium pair and a catalytic walk — before letting it loose on a full radical chain.' },
    { kind: 'figure', caption: 'the steady-state anatomy: formation credited, consumption debited, the balance ≈ 0 struck between them — solve for the intermediate, substitute into the slow step, and the unweighable species vanishes from the law.', svg: fphysF(680, 360, 'Steady state ledger anatomy with formation credits on the left, consumption debits on the right, a balance chip and the elimination move beneath', [
      pfTxt(340, 24, 'the steady-state ledger — formation − consumption ≈ 0, one line per intermediate', 15, fpF.ink, 'middle', '700'),
      pfBox(40, 58, 280, 190, fpF.white, fpF.teal),
      pfTxt(180, 82, 'formation (credit)', 13, fpF.tealInk, 'middle', '700'),
      pfTxt(56, 114, 'k₁[H₂O₂][I⁻] · IO⁻ is born', 12, fpF.ink, 'start'),
      pfTxt(56, 144, 'k₁[NO][Cl₂] · NOCl₂ is born', 12, fpF.ink, 'start'),
      pfTxt(56, 174, 'kᵢ[Br₂] · the radical pool fills', 12, fpF.ink, 'start'),
      pfTxt(56, 204, 'one inflow line per intermediate —', 11.5, fpF.amber, 'start'),
      pfTxt(56, 228, 'the step that MAKES it', 11.5, fpF.amber, 'start'),
      pfBox(360, 58, 280, 190, fpF.white, fpF.orange),
      pfTxt(500, 82, 'consumption (debit)', 13, fpF.orange, 'middle', '700'),
      pfTxt(376, 114, 'k₂[H₂O₂][IO⁻] · the fast exit', 12, fpF.ink, 'start'),
      pfTxt(396, 144, 'k₂[NOCl₂][NO] · the slow exit', 12, fpF.ink, 'start'),
      pfTxt(396, 174, 'kₜ[Br·]² · carriers recombine', 12, fpF.ink, 'start'),
      pfTxt(376, 204, 'one or more outflow lines —', 11.5, fpF.amber, 'start'),
      pfTxt(376, 228, 'the fast ones dominate the drain', 11.5, fpF.amber, 'start'),
      pfBox(296, 128, 88, 44, fpF.panel2, fpF.amber, 8),
      pfTxt(340, 148, 'balance', 11.5, fpF.ink, 'middle', '700'),
      pfTxt(340, 164, '≈ 0', 14, fpF.orange, 'middle', '700'),
      pfBox(60, 262, 560, 60, fpF.panel, fpF.teal, 6),
      pfTxt(340, 284, 'the move: set formation − consumption ≈ 0, solve the line for [I],', 12.5, fpF.ink, 'middle'),
      pfTxt(340, 304, 'then substitute into the slow step — the intermediate vanishes from the law', 12.5, fpF.tealInk, 'middle', '700'),
      pfTxt(340, 344, '≈ 0 is a rate balance, not a claim that the census is zero — it hovers low and near-stationary', 12, fpF.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Read the anatomy carefully, because two misreadings are common and both are expensive. First, ≈ 0 does not mean the intermediate’s census is zero — it means the RATE OF CHANGE is nearly zero: the pool is small but not empty, like a reserve tank drained and topped up at matching pace. Second, it does not mean the intermediate is at thermodynamic equilibrium with anything — that stronger claim is the pre-equilibrium special case, invoked only when one step visibly runs fast in both directions. The distinction matters because the two assumptions produce different algebra: the steady-state balance uses the actual formation and consumption rates of the mechanism’s own steps, while pre-equilibrium borrows an equilibrium expression from a fast reversible pair. The chain registers of this lesson’s second half — radical relays with carriers at vanishing censuses — are the steady state’s home ground; the tidy gas registers of the first half often submit to the stronger claim. Keep both instruments on the bench, and pick per mechanism, not per habit.' },
    { kind: 'heading', text: 'Pre-Equilibrium: Pricing the NOCl₂ Census' },
    { kind: 'para', text: 'The first worked register is one seat 6.1 already measured. Nitrosyl chloride forms by 2NO + Cl₂ → 2NOCl, and the initial-rate census gave rate = k[NO]²[Cl₂] with k = 3.0 mol⁻²L²s⁻¹ — second order in the monoxide, first in the chlorine, third overall. OpenStax’s Example 12.14 proposes the mechanism: a fast reversible pair, NO + Cl₂ ⇌ NOCl₂, feeding a slow step, NOCl₂ + NO → 2NOCl. The slow step’s own law, rate = k₂[NOCl₂][NO], is not yet quotable — NOCl₂ is an intermediate. But the first step is special: it runs briskly in BOTH directions, forward making the intermediate and reverse tearing it down, so the pair settles into a working balance long before the slow step notices anything. Pre-equilibrium is the strong form of the steady-state claim: where the fast pair balances, k₁[NO][Cl₂] = k₋₁[NOCl₂], the intermediate’s census is priced directly from the censuses of the species the laboratory can weigh.' },
    { kind: 'derivation', title: 'Pre-equilibrium: deriving the rate law for 2NO + Cl₂ → 2NOCl', statement: 'The mechanism proposes a fast reversible first step, NO + Cl₂ ⇌ NOCl₂ (constant k₁ forward, k₋₁ reverse), feeding a slow second step, NOCl₂ + NO → 2NOCl (constant k₂). The slow step sets the pace but quotes an unweighable intermediate; the pre-equilibrium balance prices that intermediate in weighed censuses, and the substitution eliminates it.', steps: [
      { label: 'Write the mechanism with its constants', explanation: 'Name the steps and their constants; the overall equation follows by adding the steps and cancelling the intermediate that appears on both sides.', formula: '\\text{NO} + \\text{Cl}_2 \\underset{k_{-1}}{\\overset{k_1}{\\rightleftharpoons}} \\text{NOCl}_2 \\qquad \\text{NOCl}_2 + \\text{NO} \\xrightarrow{\\;k_2\\;} 2\\text{NOCl}' },
      { label: 'The slow step writes the pace', explanation: 'Elementary steps carry their own laws: the tollbooth is bimolecular in NOCl₂ and NO, so its rate is set by those two censuses — but the law is not yet testable.', formula: '\\text{rate} = k_2\\,[\\text{NOCl}_2]\\,[\\text{NO}]' },
      { label: 'Flag the illegal species', explanation: 'NOCl₂ is an intermediate — born in step 1, spent in step 2, never weighed by any instrument. The law must be rebuilt without it before it can face the data.', formula: '\\text{eliminate } [\\text{NOCl}_2] \\text{ in favour of } [\\text{NO}] \\text{ and } [\\text{Cl}_2]' },
      { label: 'Balance the fast pair (pre-equilibrium)', explanation: 'Step 1 runs briskly in both directions, so its two rates stay matched: forward formation of the intermediate equals reverse destruction, and the balance prices NOCl₂ directly.', formula: 'k_1[\\text{NO}][\\text{Cl}_2] = k_{-1}[\\text{NOCl}_2] \\quad\\Longrightarrow\\quad [\\text{NOCl}_2] = \\frac{k_1}{k_{-1}}[\\text{NO}][\\text{Cl}_2]' },
      { label: 'Substitute and absorb', explanation: 'Replace the intermediate in the slow step’s law and fold the three step constants into one experimental constant k — the mechanism’s prediction is now fully in weighed species.', formula: '\\text{rate} = k_2\\,\\frac{k_1}{k_{-1}}[\\text{NO}][\\text{Cl}_2]\\,[\\text{NO}] = \\frac{k_2 k_1}{k_{-1}}[\\text{NO}]^2[\\text{Cl}_2] = k[\\text{NO}]^2[\\text{Cl}_2]' },
    ], result: 'rate = (k₂k₁/k₋₁)[NO]²[Cl₂] = k[NO]²[Cl₂] — second order in NO, first in Cl₂, third overall; exactly the law the initial-rate census measured at k = 3.0 mol⁻²L²s⁻¹' },
    { kind: 'para', text: 'The assembled law is rate = (k₂k₁/k₋₁)[NO]²[Cl₂], and with the three step constants folded into one experimental constant k it reads rate = k[NO]²[Cl₂] — precisely the form the initial-rate census measured in seat 6.1, down to the third overall order. That agreement is the whole point of mechanism work: the measured law was a photograph of the tollbooth all along, and the mechanism develops it. Note where the square in [NO]² comes from, because it is not borrowed from the coefficient 2 in the overall equation — one NO rides inside the intermediate NOCl₂ and a second NO attacks it in the slow step, two monoxide appearances in two different places in the ledger. Had the census measured a different law — first order in NO, say — this mechanism would be falsified on sight. The exercise set below reruns the construction on the fluorine register, where the same treatment lands a HALF order in F₂, the signature of a fast dissociation equilibrium F₂ ⇌ 2F standing behind a slow radical step.' },
    { kind: 'para', text: 'When does the strong claim earn its keep, and when must the plain steady state be used instead? The test is in the mechanism’s own speeds. Pre-equilibrium is legitimate when one step visibly runs fast both ways — the reversible arrows are the tell — and the slow step then draws on a pool already at balance. The plain balance is the honest default when no such fast pair exists: the chain registers are the standing example, since radical formation is slow and radical consumption is fast, a one-way traffic that never equilibrates. OpenStax’s check-your-learning register shows how far the strong claim reaches: for F₂ ⇌ 2F (fast) feeding a slow fluorine-atom step, the balance prices the atom census as proportional to the square root of [F₂], and the slow step’s rate inherits the half order — the same square-root fingerprint the chain registers earn by a wholly different route. Same algebra, different physics; the discipline is to write down the assumption you are actually making.' },
    { kind: 'callout', tone: 'warn', title: 'Two traps in the pre-equilibrium walk', text: 'Trap one: leaving the intermediate in the law. A submitted answer of rate = k₂[NOCl₂][NO] is untestable as written — the examiner reads it as an unfinished derivation, because NOCl₂ has no measurable census; the derivation is not done until the substitution is. Trap two: invoking pre-equilibrium for steps that are not fast and reversible. The strong claim borrows an equilibrium balance from step 1; if step 1 is actually slow, or effectively one-way, the borrowed balance is fiction and the plain steady-state line must be written instead. A third, quieter slip: reading the k₁/k₋₁ ratio as the equilibrium constant of the OVERALL reaction — it belongs to step 1 alone, and it changes with temperature in its own right, one reason a mechanism’s predicted law can swap registers across a thermal wall like the 225 °C register above.' },
    { kind: 'heading', text: 'The Hydrogen Peroxide Walk: an Intermediate Returns' },
    { kind: 'para', text: 'The second worked register is NCERT’s own, and it returns to the iodide-catalysed decomposition that this chapter’s first lesson used to introduce the tollbooth. Hydrogen peroxide decomposes in alkaline iodide solution by two elementary steps: the slow collision H₂O₂ + I⁻ → H₂O + IO⁻, then the fast cleanup H₂O₂ + IO⁻ → H₂O + I⁻ + O₂. The overall equation is 2H₂O₂ → 2H₂O + O₂ — both iodine species cancel out of it, one as intermediate and one as catalyst. The slow step is bimolecular in H₂O₂ and I⁻, so the tollbooth predicts rate = k[H₂O₂][I⁻], first order in each, second overall — the law NCERT quotes for this register. The figure walks it station by station: the peroxide pays the toll, the hypohalite IO⁻ hovers as the intermediate, the fast step spends it on a second peroxide, and the iodide re-emerges untouched at the far end of the walk, ready to collect another toll.' },
    { kind: 'para', text: 'Run the steady-state ledger on IO⁻ explicitly, because this register shows the machine at its cleanest. Formation: the slow step makes hypohalite at rate k₁[H₂O₂][I⁻]. Consumption: the fast step spends it at rate k₂[H₂O₂][IO⁻]. The balance, formation − consumption ≈ 0, solves to $[\\text{IO}^-] = (k_1/k_2)[\\text{I}^-]$ — small, because the slow constant k₁ is much the smaller of the two, and tracking the iodide census. Substitute into the fast step, which sets the oxygen pace: rate = k₂[H₂O₂][IO⁻] = k₂[H₂O₂](k₁/k₂)[I⁻] = k₁[H₂O₂][I⁻]. The intermediate cancels; the slow-step constant survives as the measured k; and the predicted law is exactly the one quoted above. The iodide’s return is the deep fact of the walk: every IO⁻ spent hands its iodine back, so I⁻ enters the ledger unchanged and exits unchanged — the definition of a catalyst, which the chapter’s closing lesson takes up in full.' },
    { kind: 'figure', caption: 'the hydrogen peroxide walk: the slow tollbooth H₂O₂ + I⁻ → H₂O + IO⁻, the IO⁻ pool hovering low, the fast cleanup spending it, and the iodide returning unchanged along the dashed loop — a catalyst’s round trip through the ledger.', svg: fphysF(680, 330, 'Hydrogen peroxide and iodide walk with slow tollbooth, hovering hypohalite intermediate chip, fast return step and dashed green catalyst return loop', [
      pfTxt(340, 24, 'the hydrogen peroxide walk — an intermediate made, spent, and a catalyst returned', 15, fpF.ink, 'middle', '700'),
      pfBox(30, 64, 200, 62, fpF.white, fpF.teal),
      pfTxt(130, 86, 'slow tollbooth', 12.5, fpF.tealInk, 'middle', '700'),
      pfTxt(130, 108, 'H₂O₂ + I⁻ → H₂O + IO⁻', 12, fpF.ink, 'middle', '700'),
      pfArrow(232, 95, 268, 95, fpF.ink, 2),
      pfBox(270, 72, 140, 46, fpF.panel2, fpF.orange, 6),
      pfTxt(340, 92, 'IO⁻ hovers', 12, fpF.orange, 'middle', '700'),
      pfTxt(340, 110, 'low · near-stationary', 10.5, fpF.ink, 'middle'),
      pfArrow(412, 95, 448, 95, fpF.ink, 2),
      pfBox(450, 64, 200, 62, fpF.white, fpF.amber),
      pfTxt(550, 86, 'fast return step', 12.5, fpF.amber, 'middle', '700'),
      pfTxt(550, 108, 'H₂O₂ + IO⁻ → H₂O + I⁻ + O₂', 11.5, fpF.ink, 'middle', '700'),
      pfArrow(550, 128, 550, 178, fpF.green, 2, '6 4'),
      pfArrow(550, 178, 140, 178, fpF.green, 2, '6 4'),
      pfArrow(140, 178, 120, 132, fpF.green, 2, '6 4'),
      pfTxt(345, 196, 'I⁻ returns unchanged — the catalyst steps out of the ledger intact', 12, fpF.green, 'middle', '700'),
      pfBox(40, 216, 600, 56, fpF.panel, fpF.teal, 6),
      pfTxt(340, 238, 'SSA balance: k₁[H₂O₂][I⁻] − k₂[H₂O₂][IO⁻] ≈ 0 → [IO⁻] = (k₁/k₂)[I⁻]', 12.5, fpF.ink, 'middle'),
      pfTxt(340, 260, 'substitute into the fast step: rate = k₂[H₂O₂][IO⁻] = k[H₂O₂][I⁻] — first order in each', 12.5, fpF.tealInk, 'middle', '700'),
      pfBox(40, 284, 600, 36, fpF.white, fpF.sep, 6),
      pfTxt(340, 306, 'the intermediate never reaches the overall equation or the rate law — it is made and spent inside the ledger', 12, fpF.ink, 'middle'),
    ]) },
    { kind: 'para', text: 'Read the walk a second time for what it says about constants, because the ledger records more than the law. The intermediate’s solved census, (k₁/k₂)[I⁻], is a ratio of the slow constant to the fast one: the smaller the slow constant, the emptier the hovering pool — the approximation’s self-consistency lives inside its own algebra. The predicted rate, k₁[H₂O₂][I⁻], carries the slow step’s constant, so the measured k of this reaction is not a new constant at all but the tollbooth’s own, promoted to the overall register. And the pace of the visible product, oxygen, is half the pace of the ledger line: two peroxides die per oxygen born, so the stoichiometric averaging of seat 6.1 still applies — rate of reaction = ½ the oxygen formation pace, the treaty surviving inside the mechanism. Small checks like these are how a derived law is audited before it is trusted: the units, the stoichiometric treaty, and the constant’s provenance all have to agree, or the ledger has been misfiled somewhere.' },
    { kind: 'callout', tone: 'exam', title: 'The three-line steady-state write-up earns the marks', text: 'Examiners award the STRUCTURE of the approximation, not just the answer. Line one: name the intermediate and say what makes it and what spends it — formation and consumption rates written separately. Line two: set formation − consumption ≈ 0 and solve for the intermediate’s census in weighed species. Line three: substitute into the slow step’s rate and absorb constants. Skipping line two and simply asserting the law costs method marks; skipping the identification of the intermediate costs more, because everything downstream depends on it. Then audit: the predicted law’s orders should match the tollbooth’s molecularity, the surviving constant should be the slow step’s, and the intermediate should appear nowhere in the final line. The same three lines solve the peroxide register, the pre-equilibrium register, and — with one extra balance per carrier — the chain registers; learn them once and the whole lesson becomes one template applied three times.' },
    { kind: 'heading', text: 'Chain Reactions: the H₂ + Br₂ Cycle' },
    { kind: 'para', text: 'Some reactions refuse every tidy register above. Hydrogen and bromine combine smoothly — H₂ + Br₂ → 2HBr — yet the measured rate law carries the square root of the bromine census on top and an inhibition term underneath, a shape no single slow step could produce. The reaction runs as a CHAIN: a small stock of reactive intermediates, here the free radicals Br· and H·, is created once and then relays the reaction forward, each carrier consumed in one step only to be regenerated in the next. One costly initiation event therefore underwrites many cheap turnover cycles — the dominoes in the figure below, one flick toppling a whole branching run. Chain carriers are intermediates of the purest kind: censuses too small to weigh and lifetimes too short to watch, which is why the steady-state approximation is the only accounting method light enough for them. The station census below classifies every step of the relay by the job it does to the radical ledger.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-6-6-chain.webp', alt: 'Dominoes toppling in a branching line across a plain surface, one row splitting into several outward paths — a metaphor for a chain reaction where a few initiation events drive many propagation turns', caption: 'the chain register drawn in dominoes: one flick of initiation underwrites a long branching run of propagation turns — the relay that lets a rare event drive a vast conversion, until termination or inhibition brings the line to rest.' },
    { kind: 'para', text: 'Walk the stations in order, because each class has its own job in the ledger. INITIATION: heat breaks the Br–Br bond, Br₂ → 2Br·, paying the bond-energy bill once and opening the radical pool. PROPAGATION is the relay itself, two steps locked in a cycle: Br· + H₂ → HBr + H· (slow, endothermic — the carrier must climb to reach the hydrogen bond) hands the baton from bromine to hydrogen, and H· + Br₂ → HBr + Br· (fast, exothermic) makes the second HBr and returns the baton. Each full turn produces two HBr and regenerates the starting carrier. INHIBITION is the product’s sabotage: H· + HBr → H₂ + Br· hands the baton BACKWARD, consuming a formed HBr and undoing a turn of the relay. TERMINATION: two carriers meet, 2Br· + M → Br₂ + M — a termolecular event, rare within the 1/1000 census, where the third body M absorbs the bond energy that a two-body recombination could not shed. Four classes, four jobs; the figure draws the whole cycle.' },
    { kind: 'table', caption: 'the H₂ + Br₂ chain station census — every elementary step classified by the job it does to the radical ledger', head: ['station class', 'elementary step', 'molecularity', 'job in the ledger'], rows: [
      ['initiation', 'Br₂ → 2Br·', 'unimolecular homolysis, heat-assisted', 'opens the radical pool — pays the bond-energy bill once'],
      ['propagation a', 'Br· + H₂ → HBr + H·', 'bimolecular', 'makes product, hands the baton from Br· to H· (slow, endothermic)'],
      ['propagation b', 'H· + Br₂ → HBr + Br·', 'bimolecular', 'makes product, returns the baton to Br· (fast, exothermic)'],
      ['inhibition', 'H· + HBr → H₂ + Br·', 'bimolecular', 'eats product, undoes one turn — the poison term 1 + k′[HBr]/[Br₂]'],
      ['termination', '2Br· + M → Br₂ + M', 'termolecular (the rare 1/1000 census)', 'closes two carriers into one bond — sets the carrier pool at the square root of [Br₂]'],
    ] },
    { kind: 'figure', caption: 'the H₂ + Br₂ chain cycle: initiation opens the radical pool, the two propagation legs circle Br· → H· → Br· making two HBr per turn, inhibition hands the baton backward through the product, and termination closes two carriers — the four station classes of the ledger.', svg: fphysF(680, 400, 'Hydrogen bromine chain cycle with bromine and hydrogen carrier pools, two propagation arrows, initiation, termination and inhibition station boxes', [
      pfTxt(340, 24, 'the H₂ + Br₂ chain cycle — the four station classes of the radical relay', 15, fpF.ink, 'middle', '700'),
      pfTxt(340, 44, 'two propagation legs circle between the carriers; the other two stations open and close the pool', 12, fpF.tealInk, 'middle'),
      pfBox(30, 70, 180, 56, fpF.panel, fpF.amber, 6),
      pfTxt(120, 90, 'initiation', 12.5, fpF.amber, 'middle', '700'),
      pfTxt(120, 110, 'Br₂ → 2Br·', 12.5, fpF.ink, 'middle', '700'),
      pfArrow(110, 128, 165, 206, fpF.amber, 2),
      pfBox(470, 70, 180, 56, fpF.white, fpF.red, 6),
      pfTxt(560, 90, 'termination', 12.5, fpF.red, 'middle', '700'),
      pfTxt(560, 110, '2Br· + M → Br₂ + M', 12, fpF.ink, 'middle', '700'),
      pfArrow(215, 210, 465, 100, fpF.red, 2, '6 4'),
      pfCircle(190, 240, 36, fpF.panel, fpF.tealInk, 2),
      pfTxt(190, 236, 'Br·', 16, fpF.tealInk, 'middle', '700'),
      pfTxt(190, 256, 'the bromine carrier', 10.5, fpF.ink, 'middle'),
      pfCircle(490, 240, 36, fpF.panel2, fpF.orange, 2),
      pfTxt(490, 236, 'H·', 16, fpF.orange, 'middle', '700'),
      pfTxt(490, 256, 'the hydrogen carrier', 10.5, fpF.ink, 'middle'),
      pfTxt(340, 180, 'slow — endothermic, the baton crosses', 11, fpF.amber, 'middle'),
      pfTxt(340, 196, 'propagation a · Br· + H₂ → HBr + H·', 12.5, fpF.tealInk, 'middle', '700'),
      pfArrow(232, 214, 448, 214, fpF.teal, 2.4),
      pfBox(312, 224, 56, 20, fpF.white, fpF.mid, 4),
      pfTxt(340, 238, '2 HBr / turn', 10.5, fpF.ink, 'middle', '700'),
      pfArrow(448, 270, 232, 270, fpF.teal, 2.4),
      pfTxt(340, 290, 'propagation b · H· + Br₂ → HBr + Br·', 12.5, fpF.tealInk, 'middle', '700'),
      pfTxt(340, 306, 'fast — exothermic, the baton returns', 11, fpF.amber, 'middle'),
      pfBox(470, 330, 180, 56, fpF.panel2, fpF.orange, 6),
      pfTxt(560, 350, 'inhibition', 12.5, fpF.orange, 'middle', '700'),
      pfTxt(560, 370, 'H· + HBr → H₂ + Br·', 12, fpF.ink, 'middle', '700'),
      pfArrow(515, 272, 545, 326, fpF.orange, 2, '6 4'),
      pfBox(30, 330, 420, 56, fpF.panel, fpF.teal, 6),
      pfTxt(240, 350, 'each full turn makes two HBr and returns the starting carrier —', 12, fpF.ink, 'middle'),
      pfTxt(240, 368, 'one initiation can underwrite a very long relay', 12, fpF.tealInk, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'The cycle’s economics explain the chain’s power. Initiation is expensive and rare; propagation is cheap and fast; so the ratio of turnovers to initiations — the CHAIN LENGTH — can be enormous, thousands of product molecules per radical created in the photochemical cousins of this register. Two structural facts matter for the algebra to come. First, the propagation loop is closed: whatever consumes a Br· returns one through the H· leg, so the carrier pools persist — the system has genuine inventories whose rates of change can be balanced, which is precisely what a steady-state ledger needs. Second, termination is the only true drain on the bromine carrier, and it is second order in that carrier: two Br· must find each other before the third body can carry off the energy. A second-order drain balanced against a first-order source forces a square-root law on the pool — the mathematical seed of the half order in Br₂ that the measured HBr law displays. The next section cashes exactly that seed.' },
    { kind: 'heading', text: 'The Christiansen Law and the Honest Limits' },
    { kind: 'para', text: 'Christian Christiansen priced the full ledger in the 1920s, and the derivation is the steady-state machine run on two inventories at once. Apply the balance to Br·: initiation feeds the pool in proportion to [Br₂], termination drains it as the square of the carrier census, so $[\\text{Br}\\cdot] \\propto [\\text{Br}_2]^{1/2}$ — the square root of the bromine census, exactly as the last paragraph promised. Apply the balance to H·: the hydrogen carrier is made in propagation a and spent in two competing ways, propagation b against Br₂ and inhibition against HBr. The competition ratio k′[HBr]/[Br₂] measures how often the product steals the baton before bromine can hand it on. Assemble the two balances and the law lands in its canonical form, $r_{\\text{HBr}} = k[\\text{H}_2][\\text{Br}_2]^{1/2}\\big/\\left(1 + k′[\\text{HBr}]/[\\text{Br}_2]\\right)$ — the half order sitting on top, the product’s poison term sitting underneath, and the hydrogen census entering cleanly as the first power it always deserved.' },
    { kind: 'para', text: 'The denominator is the law’s most instructive line, and it deserves its own reading. Early in the run, while the product census [HBr] is still tiny, the fraction k′[HBr]/[Br₂] is negligible, the denominator is essentially 1, and the rate collapses to the clean chain form — proportional to [H₂] and to the square root of [Br₂]. As HBr piles up, the fraction grows, the denominator swells, and the rate sags below the clean form: the product is now capturing H· carriers faster than bromine can claim them, sending the relay backward one turn at a time. This is product poisoning, and it is testable: the law predicts that deliberately adding HBr to a fresh mixture slows the run, while adding Br₂ speeds it — both confirmed in the classic experiments on this register. The inhibition term is not a polite correction; it is a competition written in algebra between the reaction’s forward drive and its own product’s drag on the relay.' },
    { kind: 'example', title: 'Why the square root appears: the termination census prices the carrier pool', steps: [
      'Name the drain: the only true exit from the Br· pool is termination, 2Br· + M → Br₂ + M, second order in the carrier — two radicals must find each other, and the third body M absorbs the bond energy. Its rate is kₜ[Br·]², with M folded into the constant.',
      'Name the source: initiation, Br₂ → 2Br·, feeds the pool in proportion to the bromine census — call the inflow kᵢ[Br₂], first order in Br₂.',
      'Apply the steady-state balance to the pool: inflow − outflow ≈ 0, so kᵢ[Br₂] ≈ kₜ[Br·]².',
      'Solve: [Br·] ≈ √(kᵢ[Br₂]/kₜ) — the carrier pool scales as the SQUARE ROOT of [Br₂]. Every propagation rate that draws on Br· inherits that square root, and so does the pace of HBr formation.',
      'Watch the competition for H·: propagation b (H· + Br₂) and inhibition (H· + HBr) fight over the same carrier, and their fight ratio k′[HBr]/[Br₂] lands in the denominator — the Christiansen form, poison term attached.',
    ], answer: '[Br·] scales as the square root of [Br₂] because a first-order source balances a second-order drain — and the fight for H· lands 1 + k′[HBr]/[Br₂] underneath the rate law' },
    { kind: 'para', text: 'Close the lesson by auditing the instrument itself, because the steady-state approximation is a loan and loans have terms. Its three failure zones were named above — the induction period, branching explosions, visibly accumulating intermediates — and the chain register stresses every one. In the hydrogen-oxygen mixture, a second carrier (the OH· radical) BRANCHES the relay, one radical making two, and the carrier pool grows faster than any steady ledger can price: the result is the famous explosion limits, kinetics running off the steady-state map entirely. Even in the polite HBr register the approximation buys its square root by ignoring the induction period, so the law describes the run after the carriers are stocked, not the ignition itself. None of this disqualifies the machine; it marks its jurisdiction. The habit to keep: whenever a mechanism hands you an intermediate, ask what makes it, what spends it, and whether the two are plausibly matched — then let the ledger, not the habit, decide.' },
    { kind: 'callout', tone: 'historical', title: 'Bodenstein, Christiansen and the chain pioneers', text: 'The steady-state idea entered kinetics through Max Bodenstein’s studies of the hydrogen-chlorine photochemical register around 1913, where the reaction’s strange behavior — a single absorbed photon able to drive many product molecules — forced chemists to invent the notion of a self-propagating relay. Christian Christiansen worked out the hydrogen-bromine register’s rate law in the early 1920s, and the algebra of this lesson is essentially his. The mature theory of chain reactions — branching chains, chain lengths, the kinetics of explosions — was built by Nikolai Semyonov and Cyril Hinshelwood, whose shared Nobel Prize in Chemistry in 1956 recognized that a relay of unweighable radicals could be made to surrender its books to algebra. Chain kinetics went on to explain polymerization, combustion, and atmospheric ozone loss; every one of those registers is priced with the approximation this lesson walks. The radicals stayed invisible; the ledgers did not.' },
    { kind: 'para', text: 'Seal the lesson with the two-way street it has walked. One way: given a mechanism, the steady-state ledger computes the rate law — pre-equilibrium priced NOCl₂ to land rate = k[NO]²[Cl₂], the peroxide walk eliminated IO⁻ to land rate = k[H₂O₂][I⁻], and the chain census assembled the Christiansen form with its square root and its poison term. The other way: given a measured law, the mechanism is inferred backwards — the square root of [Br₂] is a termination step announcing itself, a zero-order CO is a tollbooth that never admits it, a half order is a fast dissociation equilibrium standing behind a slow step. Orders are the mechanism’s fingerprints, and the steady-state approximation is the decoder ring that lifts them. The chapter’s next lesson adds a new actor — the catalyst, a species that rebuilds the mechanism itself to lower the activation toll — and the steady-state ledger will be waiting for it, because every catalytic cycle is a chain of a gentler kind.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'The steady-state approximation asserts, for a reactive intermediate I —',
        options: ['d[I]/dt > 0 throughout: intermediates accumulate steadily until the run ends', '[I] is exactly zero at every instant — intermediates are bookkeeping fictions', '[I] is at full thermodynamic equilibrium with the reactants in every mechanism', 'd[I]/dt ≈ 0: the intermediate forms about as fast as it is consumed, so its census hovers low and near-stationary'],
        answer: 3,
        explain: 'The SSA is a rate BALANCE: the intermediate is made about as fast as it is spent (option D), which is why its census stays too low to weigh while remaining nonzero. Option B overstates the claim — small is not zero, and the ledger explicitly tracks a small hovering pool. Option C is the stronger pre-equilibrium claim, valid only when a step visibly runs fast in both directions, not a general assertion. Option A contradicts observation: intermediates that accumulated steadily would be weighable, and they are not.' },
      { q: 'For the pre-equilibrium mechanism NO + Cl₂ ⇌ NOCl₂ (fast) then NOCl₂ + NO → 2NOCl (slow), the treatment of this lesson predicts —',
        options: ['rate = k[NO][Cl₂] — first order in each reactant', 'rate = (k₂k₁/k₋₁)[NO]²[Cl₂] — the intermediate priced from the fast pair and substituted away', 'rate = k₂[NOCl₂][NO] with [NOCl₂] quoted as a measured census', 'rate = k[NO]²[Cl₂]² — the coefficients copied straight into the exponents'],
        answer: 1,
        explain: 'The slow step writes rate = k₂[NOCl₂][NO]; the fast reversible pair balances k₁[NO][Cl₂] = k₋₁[NOCl₂]; substituting and absorbing the constants gives option B, which equals k[NO]²[Cl₂] — third order overall, matching seat 6.1’s measured register at k = 3.0 mol⁻²L²s⁻¹. Option A drops the second NO that attacks the intermediate. Option C leaves an unweighable species in the law — an unfinished derivation. Option D is the stoichiometry trap: coefficients are not exponents.' },
      { q: 'In the H₂ + Br₂ chain, the step H· + HBr → H₂ + Br· belongs to which station class, and what does it do to the relay?',
        options: ['initiation — it creates the first radical of the run', 'propagation — it forms net product and regenerates a carrier', 'termination — it destroys two carriers at once', 'inhibition — it consumes the product HBr and hands the baton backward, undoing a turn'],
        answer: 3,
        explain: 'The step eats a formed HBr molecule, regenerates Br· and undoes one propagation turn — the definition of inhibition (option D), and the physical source of the poison term 1 + k′[HBr]/[Br₂] in the Christiansen law. Option A is wrong because initiation is Br₂ → 2Br·, the pool-opening step. Option B is the trap: a carrier IS regenerated, but product is destroyed, so the step is not net-propagating. Option C misreads the class — termination pairs two carriers, here only one H· appears.' },
      { q: 'For NO₂ + CO → NO + CO₂ the measured law is rate = k[NO₂]² below 225 °C and rate = k[NO₂][CO] above it. What does the swap demonstrate?',
        options: ['the balanced equation changed at the wall', 'the mechanism in force changed at the wall — the two-step NO₃ route and the single bimolecular collision trade dominance', 'the rate constant k is independent of temperature', 'the orders must always equal the stoichiometric coefficients'],
        answer: 1,
        explain: 'Below the wall the slow step is NO₂ + NO₂ → NO₃ + NO (the intermediate NO₃ then reacts fast with CO), giving second order in NO₂ and zero in CO; above it one elementary collision NO₂ + CO runs directly, giving first order in each — option B, a mechanism change with the equation untouched. Option A is false: the overall equation never moved. Option C is backwards from Arrhenius — k always varies with temperature. Option D is the standing trap this register exists to refute: the orders here actively disagree with the coefficients.' },
      { q: 'The Christiansen law for the hydrogen-bromine register reads r = k[H₂]·√[Br₂]/(1 + k′[HBr]/[Br₂]). What does it predict when product HBr is deliberately added to a fresh mixture?',
        options: ['the rate rises — extra HBr feeds the propagation legs', 'the rate is unchanged — product never appears in a rate law', 'the rate falls — the denominator grows as k′[HBr]/[Br₂] rises, the inhibition term poisoning the chain', 'the stoichiometry of the reaction changes because HBr now appears on the reactant side'],
        answer: 2,
        explain: 'The denominator carries the product’s poison: added HBr raises k′[HBr]/[Br₂], the denominator swells, and the rate sags below the clean chain form (option C) — the classic confirmation of product inhibition in this register. Option A mistakes inhibition for fuel: HBr intercepts H· carriers, it does not feed them. Option B is the habit this lesson breaks — product CAN appear in a rate law, through the inhibition census. Option D confuses kinetics with stoichiometry: the balanced equation is untouched by adding product.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'The iodide-catalysed decomposition of hydrogen peroxide runs by two elementary steps: H₂O₂ + I⁻ → H₂O + IO⁻ (slow) and H₂O₂ + IO⁻ → H₂O + I⁻ + O₂ (fast). (a) Write the overall equation. (b) Name the intermediate and the catalyst. (c) Give the molecularity of each step. (d) State the rate law and explain why IO⁻ never appears in it.',
          solution: ['Add the steps and cancel what appears on both sides: IO⁻ cancels and I⁻ cancels, leaving 2H₂O₂ → 2H₂O + O₂ as the overall equation — both iodine species absent, as the census demands.', 'IO⁻ is made in step 1 and spent in step 2 without surviving to the end: it is the intermediate. I⁻ enters step 1 and re-emerges unchanged from step 2: it is the catalyst.', 'Molecularity: step 1 is bimolecular (H₂O₂ and I⁻ collide); step 2 is bimolecular (H₂O₂ and IO⁻ collide) — no termolecular line anywhere in this register.', 'The slow step is the tollbooth: rate = k[H₂O₂][I⁻] — first order in each, second order overall, the tollbooth’s own census promoted to the whole reaction.', 'IO⁻ never appears because it never accumulates: the fast second step drains it almost as soon as the first makes it — its census is the steady state’s near-stationary line, not a reactant’s.'],
          answer: 'overall: 2H₂O₂ → 2H₂O + O₂; intermediate IO⁻; catalyst I⁻; both steps bimolecular; rate = k[H₂O₂][I⁻] — IO⁻ is made and spent inside the ledger, never weighed' },
        { q: 'Termolecular elementary steps are measured to run at less than 1/1000 the probability of bimolecular events. Classify each proposed step by molecularity, write the rate law it would carry, and say which you would expect to meet in a real mechanism: (i) N₂O₅ → NO₂ + NO₃; (ii) NO + Cl₂ → NOCl₂; (iii) 2NO + O₂ → 2NO₂.',
          solution: ['Step (i) is one species falling apart on its own: unimolecular, carrying rate = k[N₂O₅] — first order.', 'Step (ii) is a two-body collision: bimolecular, carrying rate = k[NO][Cl₂] — second order overall.', 'Step (iii) demands three bodies in one encounter: termolecular, carrying rate = k[NO]²[O₂] — third order.', 'The rarity is geometric: three molecules must arrive at one point within one collision lifetime with the right energy and orientation — less than one chance in a thousand against any two-body encounter, before orientation is even counted.', 'Verdict: (i) and (ii) are routine mechanism lines met constantly in the registers of this chapter; (iii) appears only under pressure or on surfaces — the 2NO + O₂ register is the canonical survivor — and a mechanism proposing termolecular steps casually should be suspected on sight.'],
          answer: '(i) unimolecular, k[N₂O₅]; (ii) bimolecular, k[NO][Cl₂]; (iii) termolecular, k[NO]²[O₂] — legal but rarer than 1/1000 of bimolecular events, so suspect it first' },
      ] },
      { level: 'L3', questions: [
        { q: 'OpenStax Example 12.14 prices a mechanism for 2NO + Cl₂ → 2NOCl: step 1 (fast, reversible) NO + Cl₂ ⇌ NOCl₂ with forward constant k₁ and reverse constant k₋₁; step 2 (slow) NOCl₂ + NO → 2NOCl with constant k₂. Carry the pre-equilibrium treatment through, eliminate the intermediate, and confirm the assembled law against the measured register rate = k[NO]²[Cl₂] with k = 3.0 mol⁻²L²s⁻¹.',
          solution: ['The slow step is the pace-setter: rate = k₂[NOCl₂][NO] — but NOCl₂ is an intermediate, unweighable, so the law is not yet legal to quote.', 'Pre-equilibrium: step 1 runs fast both ways, so its two rates stay balanced — k₁[NO][Cl₂] = k₋₁[NOCl₂].', 'Solve the balance: [NOCl₂] = (k₁/k₋₁)[NO][Cl₂] — the fast pair lends the intermediate a census in weighed species.', 'Substitute into the slow step: rate = k₂ × (k₁/k₋₁)[NO][Cl₂] × [NO] = (k₂k₁/k₋₁)[NO]²[Cl₂].', 'Absorb k₂k₁/k₋₁ into one experimental constant: rate = k[NO]²[Cl₂] — second order in NO, first in Cl₂, third overall.', 'Cross-check: the initial-rate census measured exactly this form at k = 3.0 mol⁻²L²s⁻¹ — mechanism and measurement agree on the law, the orders and the overall order all at once.'],
          answer: 'rate = (k₂k₁/k₋₁)[NO]²[Cl₂] = k[NO]²[Cl₂] — third order overall, matching the measured register at k = 3.0 mol⁻²L²s⁻¹',
          figures: [{ caption: 'the pre-equilibrium construction: the mechanism strip, the fast-pair balance pricing NOCl₂, the slow step writing the pace, and the substitution landing rate = (k₂k₁/k₋₁)[NO]²[Cl₂] against the measured register.', svg: fphysF(640, 330, 'Pre-equilibrium construction walk from mechanism strip through fast pair balance to the substituted rate law verdict', [
            pfTxt(320, 24, 'the pre-equilibrium construction — eliminating NOCl₂', 15, fpF.ink, 'middle', '700'),
            pfBox(30, 50, 580, 56, fpF.panel, fpF.sep, 6),
            pfTxt(320, 72, 'mechanism: NO + Cl₂ ⇌ NOCl₂ (fast · k₁ forward, k₋₁ reverse)', 12.5, fpF.ink, 'middle', '700'),
            pfTxt(320, 92, 'NOCl₂ + NO → 2NOCl (slow · k₂) — overall: 2NO + Cl₂ → 2NOCl', 12.5, fpF.ink, 'middle'),
            pfBox(30, 116, 580, 40, fpF.white, fpF.teal, 6),
            pfTxt(320, 140, 'balance the fast pair: k₁[NO][Cl₂] = k₋₁[NOCl₂] → [NOCl₂] = (k₁/k₋₁)[NO][Cl₂]', 12, fpF.ink, 'middle'),
            pfBox(30, 164, 580, 40, fpF.white, fpF.teal, 6),
            pfTxt(320, 188, 'slow step writes the pace: rate = k₂[NOCl₂][NO]', 12, fpF.ink, 'middle'),
            pfBox(30, 212, 580, 46, fpF.white, fpF.teal, 6),
            pfTxt(320, 232, 'substitute: rate = k₂(k₁/k₋₁)[NO][Cl₂][NO]', 12, fpF.ink, 'middle'),
            pfTxt(320, 250, 'absorb k₂k₁/k₋₁ into one constant k', 12, fpF.tealInk, 'middle'),
            pfBox(30, 268, 580, 36, fpF.panel, fpF.teal, 6),
            pfTxt(320, 290, 'rate = (k₂k₁/k₋₁)[NO]²[Cl₂] = k[NO]²[Cl₂] — the law the census measured', 13, fpF.ink, 'middle', '700'),
            pfTxt(320, 318, 'the intermediate is eliminated, not ignored — the fast pair lends it a census', 12, fpF.tealInk, 'middle'),
          ]) }] },
        { q: 'Apply the steady-state approximation directly to the hydrogen peroxide register: write the SSA balance for the IO⁻ intermediate, solve it for [IO⁻], substitute into the fast step that sets the oxygen pace, and state the predicted law. Then explain in one line why the iodide emerges from the run untouched.',
          solution: ['Formation of IO⁻: the slow step makes it at rate k₁[H₂O₂][I⁻]. Consumption: the fast step spends it at rate k₂[H₂O₂][IO⁻].', 'Steady-state balance: d[IO⁻]/dt = k₁[H₂O₂][I⁻] − k₂[H₂O₂][IO⁻] ≈ 0 — the pool hovers near-stationary.', 'Solve the balance: [IO⁻] = (k₁/k₂)[I⁻] — small, because the slow constant k₁ is far the smaller of the two, and tracking the weighed iodide census.', 'Substitute into the fast step, which sets the oxygen pace: rate = k₂[H₂O₂][IO⁻] = k₂[H₂O₂](k₁/k₂)[I⁻] = k₁[H₂O₂][I⁻] — the intermediate cancels and the slow constant survives.', 'Verdict: rate = k[H₂O₂][I⁻], first order in each, second overall — and the iodide emerges untouched because every IO⁻ spent hands its iodine back in step 2, the catalyst’s signature.'],
          answer: 'rate = k[H₂O₂][I⁻] with k = k₁, the slow-step constant — IO⁻ solved from the balance, substituted, eliminated; I⁻ returns unchanged' },
      ] },
      { level: 'L5', questions: [
        { q: 'The hydrogen-bromine chain carries its relay through four station classes. Write one elementary step for each class, show why the termination census forces the Br· pool to scale as the square root of [Br₂], and assemble the Christiansen law $r_{\\text{HBr}} = \\frac{k[\\text{H}_2][\\text{Br}_2]^{1/2}}{1 + k′[\\text{HBr}]/[\\text{Br}_2]}$. Then state what the denominator does as product piles up.',
          solution: ['Stations: initiation Br₂ → 2Br· (heat breaks the bond and opens the pool); propagation Br· + H₂ → HBr + H· and H· + Br₂ → HBr + Br·; inhibition H· + HBr → H₂ + Br·; termination 2Br· + M → Br₂ + M.', 'Termination is the only true drain on the Br· pool, and it is second order in the carrier: rate of radical loss = kₜ[Br·]², with the third body M folded into the constant.', 'Steady state on Br·: initiation’s inflow balances termination’s outflow, kᵢ[Br₂] ≈ kₜ[Br·]², so [Br·] ≈ √(kᵢ[Br₂]/kₜ) — the pool scales as the square root of the bromine census, and every rate drawing on Br· inherits it.', 'The H· census is set by a competition: propagation b (H· + Br₂) and inhibition (H· + HBr) fight over the same carrier, and the fight ratio is k′[HBr]/[Br₂] — the product against the bromine.', 'Assemble the two balances: the formation pace of HBr carries [H₂] and the square root of [Br₂] on top, with the inhibition competition underneath — the Christiansen form quoted in the question.', 'As [HBr] piles up the denominator grows and the rate sags: the product poisons its own chain. Early in the run, when [HBr] is tiny, the denominator is essentially 1 and the clean chain form r ∝ [H₂]·√[Br₂] stands alone.'],
          answer: 'four stations as listed; [Br·] scales as the square root of [Br₂] because a first-order source balances a second-order drain; the denominator 1 + k′[HBr]/[Br₂] grows with product and slows the run — inhibition in algebra',
          figures: [{ caption: 'the chain-cycle walk: five boxed steps from initiation through the two propagation legs to inhibition and termination, one station class per box, with the chain-length note underneath.', svg: fphysF(640, 320, 'Chain cycle walk with five station class boxes from initiation through propagation to termination', [
            pfTxt(320, 24, 'the chain-cycle walk — following one radical through the station census', 15, fpF.ink, 'middle', '700'),
            pfBox(30, 50, 580, 40, fpF.panel, fpF.amber, 6),
            pfTxt(320, 74, 'step 1 · initiation: Br₂ → 2Br· — heat breaks Br–Br, the radical pool opens', 12, fpF.ink, 'middle'),
            pfArrow(320, 91, 320, 96, fpF.ink, 1.8),
            pfBox(30, 98, 580, 40, fpF.white, fpF.teal, 6),
            pfTxt(320, 122, 'step 2 · propagation a: Br· + H₂ → HBr + H· — one HBr out, the baton passes to H·', 12, fpF.ink, 'middle'),
            pfArrow(320, 139, 320, 144, fpF.ink, 1.8),
            pfBox(30, 146, 580, 40, fpF.white, fpF.teal, 6),
            pfTxt(320, 170, 'step 3 · propagation b: H· + Br₂ → HBr + Br· — second HBr out, Br· is back: the cycle can turn again', 12, fpF.ink, 'middle'),
            pfArrow(320, 187, 320, 192, fpF.ink, 1.8),
            pfBox(30, 194, 580, 40, fpF.panel2, fpF.orange, 6),
            pfTxt(320, 218, 'step 4 · inhibition: H· + HBr → H₂ + Br· — product intercepts H·, the relay runs one turn backward', 12, fpF.ink, 'middle'),
            pfArrow(320, 235, 320, 240, fpF.ink, 1.8),
            pfBox(30, 242, 580, 40, fpF.white, fpF.red, 6),
            pfTxt(320, 266, 'step 5 · termination: 2Br· + M → Br₂ + M — two carriers meet, the relay ends', 12, fpF.ink, 'middle'),
            pfTxt(320, 306, 'chain length = turns per initiation — initiation is rare, propagation turns are many', 12.5, fpF.tealInk, 'middle'),
          ]) }] },
        { q: 'Nitrogen dioxide and carbon monoxide exchange an oxygen: NO₂ + CO → NO + CO₂ runs at rate = k[NO₂]² below 225 °C and rate = k[NO₂][CO] above it. Write the mechanism in force on each side of the wall, name the intermediate in the low-temperature route, state which law you would measure at 200 °C and at 350 °C, and explain why the direct route needs the hotter register.',
          solution: ['Below the wall the mechanism is two steps: NO₂ + NO₂ → NO₃ + NO (slow, the tollbooth) and NO₃ + CO → NO₂ + CO₂ (fast). The intermediate NO₃ is made and spent between them, carrying the oxygen across.', 'The slow step is bimolecular in NO₂ alone: rate = k[NO₂]² — and CO, absent from the tollbooth, sits at zero order despite standing in the equation.', 'Above the wall the mechanism collapses to one elementary bimolecular collision, NO₂ + CO → NO + CO₂, so rate = k[NO₂][CO] — first order in each reactant.', 'At 200 °C you would measure rate = k[NO₂]²; at 350 °C, rate = k[NO₂][CO] — one reaction, two laws, because the route in force changes at the wall.', 'The direct route needs the hotter register because its activation barrier is the higher one: the Arrhenius lesson’s Boltzmann census climbs steeply with temperature, so heating pays the high-barrier route more than the low-barrier detour — past the wall its pace overtakes the NO₃ route, and the ledger is re-filed under a new mechanism.'],
          answer: 'below 225 °C: the NO₃ route, rate = k[NO₂]²; above: the direct collision, rate = k[NO₂][CO]; at 200 °C measure k[NO₂]², at 350 °C k[NO₂][CO] — heating hands dominance to the higher-barrier direct route' },
      ] },
    ] },
  ],
}

export const lessonFphys607: Lesson = {
  id: 'pchem-catalysis-registers',
  number: '6.7',
  title: 'Catalysis: Homogeneous, Heterogeneous and Enzymatic',
  concepts: ['the catalyst definition', 'Ea-lowering and the untouched K', 'the Boltzmann rate lift', 'homogeneous catalysis', 'the ozone destruction cycle', 'heterogeneous catalysis', 'the four-step surface register', 'enzymes and the lock-and-key model'],
  objectives: [
    'State the catalyst definition with all four clauses: a catalyst changes the RATE, is consumed and then REGENERATED, works in small quantities, and leaves the thermodynamics — ΔG, ΔH and the equilibrium constant K — untouched.',
    'Price the OpenStax Ex 12.15 energy ledger: from a reactant plateau at 6 kJ, the uncatalyzed peak at 32 kJ gives Ea = 26 kJ and the catalyzed peak at 20 kJ gives Ea = 14 kJ, with ΔH identical on both pathways.',
    'Compute the Boltzmann rate lift from the two barriers: exp(−14000/RT) ÷ exp(−26000/RT) = exp(12000/RT), which lands at ×17.9 at 500 K — the quantitative meaning of a lowered barrier.',
    'Walk the homogeneous register (the NO-ozone destruction cycle with NO regenerated, the Montreal Protocol of 1987 and the 1995 Nobel) and the heterogeneous register (adsorption → activation → reaction → desorption on Pt, with MnO₂, Haber Fe and contact-process V₂O₅ as the classroom census).',
    'Connect catalysis to the chapter’s machinery: intermediates riding the 6.6 steady-state approximation, Ea riding 6.5’s Arrhenius equation, and enzymes as the substrate-specific lock-and-key limit of the same physics.',
  ],
  prerequisites: ['pchem-steady-state-chains', 'pchem-batteries-fuel-corrosion'],
  sources: ['openstax-chemistry-2e', 'ncert-class12-chem-kinetics'],
  blocks: [
    { kind: 'heading', text: 'The Catalyst’s Definition: Change the Pace, Not the Prize' },
    { kind: 'para', text: 'Every chapter needs a closer, and kinetics closes with the substance that makes the whole subject industrially possible. A CATALYST is a substance that changes the rate of a reaction without being consumed by it — four clauses packed into one sentence, and each clause earns its keep. Clause one: the catalyst changes the RATE, usually upward (a negative catalyst that slows a register is a rare beast and the examinations do not price it). Clause two: the catalyst is consumed and then REGENERATED — it rides the mechanism as an intermediate’s partner, entering in one step and returning in another, which is why a few grams can process tonnes. Clause three: small quantities suffice, a direct consequence of the regeneration — the catalyst is a worker, not a reagent. Clause four — the clause examiners love — the catalyst leaves the THERMODYNAMICS untouched: ΔG, ΔH and the equilibrium constant K are properties of the reaction, not of its route. The four clauses together also explain the catalyst’s economics: because the substance returns at the end of every cycle it catalyzes, the cost of the run is the cost of the catalyst’s LOSSES — leaks, poisons, slow decay — never the cost of its turnover, and industry’s whole catalysis budget is built on that asymmetry.' },
    { kind: 'para', text: 'The fourth clause deserves its own paragraph because it is the deepest. If a catalyst truly accelerated only the forward reaction, every equilibrated mixture would drift past its equilibrium constant — products piling up beyond what K allows — and thermodynamics would be broken. What actually happens is symmetrical: the catalyst lowers BOTH barriers. The forward pathway and the reverse pathway each get a new lower-energy route, by the same gate, so the forward rate AND the reverse rate rise together — the mixture reaches equilibrium FASTER but settles at exactly the same composition. The catalyst changes the journey time, never the destination. That is the sentence to carry through this lesson: catalysis is a kinetics instrument, not a thermodynamic one, and no amount of platinum can make an unfavorable reaction favorable. The converse sentence matters as much: when a reaction’s K is unfavorable, the fix is thermodynamic — change temperature, pressure or concentration, never the catalyst — and the examination prices the student who knows which tool belongs to which shelf.' },
    { kind: 'para', text: 'OpenStax prices the idea with a clean energy ledger in its Example 12.15, and the numbers anchor everything this lesson computes. A reaction whose reactants sit on a plateau 6 kJ above the drawn baseline offers two pathways: the uncatalyzed pathway peaks at 32 kJ — an activation energy of 32 − 6 = 26 kJ — while the catalyzed pathway peaks at 20 kJ, an activation energy of 20 − 6 = 14 kJ. The catalyst’s entire gift is those twelve kilojoules of barrier: 26 → 14. And because both pathways start on the same reactant plateau and end on the same product plateau, ΔH is identical with and without the catalyst — the humps changed, the altitude difference did not. Figure 1 draws the ledger; the derivation below converts it into a rate ratio; and the whole lesson’s registers — homogeneous, heterogeneous, enzymatic — are strategies for building that lower hump, and each is priced by the same exponential, whichever architecture builds it. One reading habit makes the ledger safe in every question: name the PLATEAU first, then the PEAK, then subtract — the barrier is never the peak’s altitude and never the baseline’s, and a student who reads figures in that order cannot be caught by the misplaced-zero trap that the examination plants in drawn-profile questions. The habit costs five seconds and defends a mark that appears on nearly every catalysis paper. The ledger also fixes the vocabulary of every catalysis diagram the season will draw: baseline, plateau, peak, barrier, and the bracket called ΔH — five words, one drawing, and the barrier is always measured from the PLATEAU, never from the baseline, the transcription slip this figure exists to prevent.' },
    { kind: 'figure', caption: 'the Ea-lowering ledger from Ex 12.15: one reactant plateau at 6 kJ feeding two pathways — the uncatalyzed hump peaking at 32 kJ (barrier 26 kJ) and the catalyzed hump peaking at 20 kJ (barrier 14 kJ) — with the ΔH bracket drawn once because both routes share it: the humps lowered, the altitude difference untouched. The barrier is read from the plateau, never the baseline — the caption’s discipline is the figure’s whole point.', svg: fphysG(680, 420, 'Energy diagram with uncatalyzed 26 kJ barrier and catalyzed 14 kJ barrier', [
      pgBox(20, 20, 640, 380, fpG.paper, fpG.sep),
      pgLine(90, 340, 640, 340, fpG.ink, 2), pgLine(90, 340, 90, 70, fpG.ink, 2),
      pgTxt(60, 200, 'energy (kJ)', 12, fpG.ink),
      pgLine(120, 298, 590, 298, fpG.mid, 1.6, '6 4'),
      pgTxt(592, 302, 'reactants 6', 11.5, fpG.ink, 'start'),
      pgLine(120, 326, 590, 326, fpG.teal, 1.6, '6 4'),
      pgTxt(592, 330, 'products 2', 11.5, fpG.ink, 'start'),
      pgLine(126, 98, 220, 298, fpG.red, 2.6), pgLine(220, 98, 320, 298, fpG.red, 2.6),
      pgTxt(220, 84, 'uncatalyzed peak 32 → Ea 26 kJ', 12, fpG.red, 'middle', '700'),
      pgLine(360, 198, 450, 298, fpG.tealInk, 2.6), pgLine(450, 198, 540, 298, fpG.tealInk, 2.6),
      pgTxt(450, 184, 'catalyzed peak 20 → Ea 14 kJ', 12, fpG.tealInk, 'middle', '700'),
      pgLine(560, 298, 560, 326, fpG.amber, 1.8),
      pgTxt(575, 314, 'ΔH — identical on both routes', 11.5, fpG.amber, 'end'),
      pgTxt(360, 40, 'one plateau, two humps: the catalyst builds the lower road', 13, fpG.tealInk, 'middle', '700'),
      pgTxt(360, 414, 'barriers 26 → 14 kJ; ΔH and K untouched — the destination never moved', 12, fpG.tealInk),
    ]) },
    { kind: 'heading', text: 'The Energetic Ledger: Ea 26 → 14 kJ' },
    { kind: 'derivation', title: 'Deriving the Boltzmann lift from the two barriers', statement: 'The energy ledger becomes a rate ratio through the Arrhenius equation of lesson 6.5: each pathway’s population of successful crossings rides its own exponential barrier factor, and the lift is one division. Five steps take Ea 26 → 14 kJ to ×17.9 at 500 K.', steps: [
      { label: 'Write each pathway’s crossing fraction', explanation: 'The Arrhenius barrier factor prices how large a fraction of collisions carries the barrier’s energy — the uncatalyzed pathway pays 26 kJ, the catalyzed one 14 kJ.', formula: 'fraction \\propto e^{-E_a/RT}' },
      { label: 'Form the lift as a ratio', explanation: 'The catalyzed pathway’s crossings divided by the uncatalyzed crossings — same temperature, same R, so the two exponentials divide directly.', formula: 'lift = e^{-14000/RT} \\div e^{-26000/RT}' },
      { label: 'Merge the exponents', explanation: 'Dividing exponentials subtracts their exponents: minus fourteen thousand plus twenty-six thousand leaves plus twelve thousand over RT — the twelve kilojoules the catalyst returned.', formula: 'lift = e^{12000/RT}' },
      { label: 'Price the exponent at 500 K', explanation: 'RT at 500 K is 8.314 × 500 = 4157 J mol⁻¹, and 12000/4157 = 2.89 — the barrier gap expressed in thermal units.', formula: 'lift = e^{2.89}' },
      { label: 'Read the lift', explanation: 'exp(2.89) ≈ 17.9 — at 500 K the lowered barrier multiplies the successful-crossing census by nearly eighteen, with every concentration and every collision frequency unchanged.', formula: 'lift ≈ 17.9 at 500 K' },
    ], result: 'a 26 → 14 kJ barrier cut is a ×17.9 rate lift at 500 K: exp(12000/RT) with RT = 4157 J mol⁻¹ — the catalyst’s entire gift, priced in one exponential division.' },
    { kind: 'example', title: 'The same ledger, colder denominator: the 300 K comparison', steps: [
      'Re-read the ledger: the barrier gap the catalyst returned is 12000 J mol⁻¹ — the only number the lift needs.',
      'Price RT at 300 K: 8.314 × 300 = 2494 J mol⁻¹ — the thermal budget has shrunk from the 500 K figure of 4157.',
      'Form the exponent: 12000 ÷ 2494 = 4.81 — the same twelve kilojoules now expressed in a colder currency.',
      'Evaluate: exp(4.81) ≈ 123 — the identical catalyst buys a ×123 lift at 300 K versus ×17.9 at 500 K, nearly seven times the gift for the same twelve kilojoules.',
      'Read the design lesson: cold runs reward catalysts exponentially harder, which is why converter warm-up matters and why enzymes hold their working temperature with a cell’s stubbornness.',
    ], answer: 'the same 12 kJ cut is ×17.9 at 500 K but ×123 at 300 K — the lift grows as the denominator cools' },
    { kind: 'para', text: 'The lift’s temperature sensitivity is worth one extra sentence because it connects backward to 6.5: the SAME twelve kilojoules buy MORE lift at LOW temperature — at 300 K the exponent doubles to 4.81 and the lift passes ×120 — which is why catalytic converters are cold-start precious metal and why enzymes evolved to work at body temperature. The exponential is merciless in both directions: a catalyst’s gift is priced in exp(ΔEa/RT), and every kelvin changes the bill. When an examination asks “why does the catalyst matter more in winter?”, the answer is that exponential — the same ledger, colder denominator, larger lift. The same exponential also prices the enzyme’s marvel honestly: cutting a biological barrier by fifty kilojoules at body temperature is a lift of exp(50000/2577) — past exp(19), into the millions — which is why enzymes outpace their laboratory cousins and why the lock-and-key pocket is worth its own section below.' },
    { kind: 'callout', tone: 'insight', title: 'The catalyst changes A too, not only Ea', text: 'The full Arrhenius equation k = A × the exponential factor means a catalyst can lift the rate two ways: a lower barrier (smaller Ea) AND a better route (a different pre-exponential factor A). The Ex 12.15 ledger isolates the Ea term, but real catalysts usually help both — the honest write-up says “the catalyst lowers Ea and often reshapes A”, not “catalysts only lower barriers”. The distinction earns marks: questions that hand you a rate constant at two temperatures want the Ea read; questions that hand you a mechanism want the route read — and honest answers keep the two terms separate.' },
    { kind: 'heading', text: 'The Homogeneous Register: NO and the Ozone Cycle' },
    { kind: 'para', text: 'Homogeneous catalysis means catalyst and reactants share a phase — all gas, or all solution — and the chapter has already met its mechanism twice without naming it: the 6.1 register NO + O₃ → NO₂ + O₂, whose rate law was swept to rate = k[NO][O₃], and the 6.6 steady-state machinery that explained why intermediates bend rate laws. Here the story closes: that same nitrogen monoxide is the atmosphere’s most consequential homogeneous catalyst, riding a two-step cycle that destroys ozone. Step one: NO + O₃ → NO₂ + O₂ — the NO hands an oxygen atom’s bond partner to itself, converting ozone to ordinary oxygen. Step two: NO₂ + O → NO + O₂ — the nitrogen dioxide meets a free oxygen atom and hands back the NO. Add the two steps and the nitrogen oxides cancel completely: net O₃ + O → 2 O₂. The ozone is gone; the NO is untouched — consumed in step one, regenerated in step two, the textbook definition of clause two. The cycle also demonstrates clause three at atmosphere scale: the NO census in the stratosphere is vanishingly small, yet the loop it runs turns over thousands of ozone molecules per molecule per cycle — small quantities suffice because every pass returns the worker.' },
    { kind: 'para', text: 'The cycle’s stakes explain why a classroom register carries a treaty and a Nobel Prize. Stratospheric ozone filters ultraviolet light; every NO molecule in the cycle can destroy thousands of ozone molecules before it leaves the cycle — the regeneration clause running at planetary scale. The Montreal Protocol of 1987 phased out the chlorofluorocarbons whose chlorine radicals run an even more destructive sibling cycle, and the 1995 Nobel Prize in Chemistry went to Crutzen, Molina and Rowland for the atmospheric chemistry that exposed the mechanism. The kinetic content is exactly this lesson’s: a catalyst identified not by its amount (tiny) but by its position in the mechanism (both sides of the cycle), priced by the rate laws of 6.1 and explained by the SSA of 6.6. Figure 2 draws the loop; the L5 exercise walks the cancellation line by line. One honest note belongs beside the civic drama: the NO cycle is a NATURAL background process too — soils and lightning make NO continuously — and the treaty’s target was the human amplification of the same cycle, a kinetics lesson dressed as an environmental one.' },
    { kind: 'figure', caption: 'the homogeneous NO-ozone cycle: two reaction stations on a loop — NO + O₃ → NO₂ + O₂ then NO₂ + O → NO + O₂ — with NO regenerated around the loop and the net reaction O₃ + O → 2 O₂ in the centre chip; the Montreal Protocol (1987) and the 1995 Nobel are the register’s civic shadow — a classroom loop whose treaty and prize grew from the same two-step algebra this figure draws.', svg: fphysG(680, 400, 'NO ozone destruction cycle with regeneration loop and net reaction chip', [
      pgBox(20, 20, 640, 360, fpG.paper, fpG.sep),
      pgBox(60, 90, 250, 110, fpG.white, fpG.sep),
      pgTxt(185, 128, 'step one', 12, fpG.amber, 'middle', '700'),
      pgTxt(185, 154, 'NO + O₃ → NO₂ + O₂', 12.5, fpG.ink),
      pgTxt(185, 180, 'NO consumed', 11.5, fpG.orange),
      pgBox(370, 90, 250, 110, fpG.white, fpG.sep),
      pgTxt(495, 128, 'step two', 12, fpG.amber, 'middle', '700'),
      pgTxt(495, 154, 'NO₂ + O → NO + O₂', 12.5, fpG.ink),
      pgTxt(495, 180, 'NO regenerated', 11.5, fpG.green),
      pgArrow(310, 130, 370, 130, fpG.mid, 2.2),
      pgArrow(370, 230, 310, 230, fpG.tealInk, 2.2),
      pgTxt(340, 222, 'NO₂ rides across', 11, fpG.tealInk),
      pgBox(200, 250, 280, 50, fpG.panel, fpG.sep),
      pgTxt(340, 282, 'net: O₃ + O → 2 O₂ — NO cancelled', 12.5, fpG.tealInk, 'middle', '700'),
      pgTxt(340, 60, 'one NO molecule runs the loop thousands of times — clause two at planetary scale', 13, fpG.tealInk, 'middle', '700'),
      pgTxt(340, 340, 'Montreal Protocol 1987 · Nobel 1995: Crutzen, Molina, Rowland', 12, fpG.ink),
      pgTxt(340, 368, 'the catalyst is identified by its POSITION in the mechanism, not by its amount', 12, fpG.tealInk),
    ]) },
    { kind: 'callout', tone: 'historical', title: 'Berzelius 1835, Ostwald 1909 — naming and pricing catalysis', text: 'Jöns Jacob Berzelius coined “catalysis” in 1835 for the mystery of substances that turn reactions on without themselves changing. Friedrich Ostwald won the 1909 Nobel Prize for working out that catalysts change rates, not equilibria — the fourth clause of this lesson’s definition — and the Haber process he helped develop feeds roughly half the world’s nitrogen. The definition took 150 years to write; this chapter’s machinery prices it in one lesson. The history also explains the definition’s precision: every clause was once a live dispute — Berzelius’s generation thought catalysts carried a mysterious “catalytic force”, and the rate-versus-equilibrium confusion survived until Ostwald’s measurements closed it.' },
    { kind: 'heading', text: 'The Heterogeneous Register: the Four-Step Surface Dance' },
    { kind: 'para', text: 'Heterogeneous catalysis means the catalyst is a DIFFERENT phase — usually a solid surface working on gases or liquids — and its mechanism is a four-step dance on that surface. Step one, ADSORPTION: reactant molecules stick to the surface, bonding weakly to exposed atoms. Step two, ACTIVATION: the adsorbed bonds stretch and weaken on the surface’s geometry, effectively paying part of the barrier in advance. Step three, REACTION: the activated neighbors combine on the surface — the lowered hump of Figure 1 lives here. Step four, DESORPTION: the products let go and return to the gas phase, vacating the sites for the next arrivals. The surface’s gift is geometry and electronic environment: it holds the reactants in the right orientation, at the right spacing, with pre-weakened bonds — the three ingredients a gas-phase collision must win by luck. Figure 3 walks the four stations; the glowing platinum gauze below is the register’s industrial portrait. The dance’s four steps also fix the vocabulary of every surface question: adsorption is not absorption (the molecule sits ON the surface, not inside it — the classic one-mark trap), activation is the surface paying the barrier down in advance, and desorption is the step that frees the site for the next arrival — the turnover that makes clause three possible.' },
    { kind: 'figure', caption: 'the heterogeneous four-step surface register: gas-phase molecules above, a catalyst surface strip below marked Pt, and the four stations left to right — adsorption (stick), activation (strain), reaction (combine), desorption (release) — arrows hopping station to station; every arrow is a site doing its job.', svg: fphysG(680, 380, 'Heterogeneous four step surface register with adsorption activation reaction desorption', [
      pgBox(20, 20, 640, 340, fpG.paper, fpG.sep),
      pgTxt(360, 46, 'the four-step surface dance', 13, fpG.tealInk, 'middle', '700'),
      pgCircle(150, 130, 14, fpG.mid), pgTxt(150, 176, 'gas A', 11.5, fpG.ink),
      pgCircle(250, 110, 14, fpG.mid), pgTxt(250, 176, 'gas B', 11.5, fpG.ink),
      pgArrow(150, 146, 170, 240, fpG.mid, 2.2),
      pgArrow(250, 126, 300, 240, fpG.mid, 2.2),
      pgBox(60, 244, 560, 52, fpG.white, fpG.sep),
      pgTxt(340, 288, 'catalyst surface ·· Pt ·· Pt ·· Pt ·· Pt ·· Pt ·· Pt ·· Pt', 11.5, fpG.amber, 'middle', '700'),
      pgTxt(120, 232, '1 adsorption', 11.5, fpG.ink, 'middle', '700'),
      pgTxt(220, 232, '2 activation', 11.5, fpG.ink, 'middle', '700'),
      pgTxt(340, 232, '3 reaction', 11.5, fpG.ink, 'middle', '700'),
      pgTxt(470, 232, '4 desorption', 11.5, fpG.ink, 'middle', '700'),
      pgArrow(240, 262, 290, 262, fpG.tealInk, 1.8), pgArrow(390, 262, 440, 262, fpG.tealInk, 1.8),
      pgCircle(540, 130, 14, fpG.green), pgTxt(540, 100, 'product AB', 11.5, fpG.green),
      pgArrow(530, 236, 540, 148, fpG.green, 2.2),
      pgTxt(360, 320, 'stick → strain → combine → release — the site must do all four, then hand itself over', 12, fpG.tealInk),
    ]) },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-6-7-catalyst.webp', alt: 'A woven platinum laboratory mesh gauze glowing orange-hot above a burner flame in a dark laboratory, the bright metal grid the only lit object', caption: 'a platinum gauze glowing over a burner is the heterogeneous register in one view: the woven metal surface adsorbs the incoming gases, activates their bonds on its lattice, lets them react on its terms and desorbs the products — the four-step dance running at orange heat, sites turning over millions of times per second.' },
    { kind: 'para', text: 'The classroom census of heterogeneous catalysts is short and examination-frequent, and each entry is worth its line. Manganese dioxide MnO₂ accelerates the decomposition of potassium chlorate KClO₃ so dramatically that the laboratory preparation of oxygen is essentially built on it. Iron Fe (with promoter K₂O and Al₂O₃) runs the Haber process N₂ + 3 H₂ → 2 NH₃, the register that feeds the world’s fertilizer — and Ostwald’s Nobel shadow sits on it. Vanadium pentoxide V₂O₅ runs the contact process oxidizing SO₂ to SO₃ on the road to sulfuric acid, the world’s most-produced industrial chemical. Platinum Pt and its palladium/rhodium neighbors run the catalytic converters of every modern exhaust system. Table 1 banks the census; the L1 exercise matches catalyst to process; and the L5 exercise walks the converter’s two reaction lanes. The census also rewards a second reading for its CLASS column: every entry is heterogeneous — solid surface, gas clients — while the atmosphere’s NO cycle was homogeneous, and the two classes differ in exactly the ways their mechanisms suggest: surfaces offer geometry and site control, molecules in solution or gas offer diffusive freedom, and each class owns its failure modes. And the classes trade strengths: a homogeneous catalyst reaches every molecule of gas equally but is hard to separate from the stream; a surface works only where clients arrive but stays behind when the stream moves on — engineering choices the kinetics alone cannot make.' },
    { kind: 'table', caption: 'the heterogeneous catalyst census: four classroom registers with their catalysts, classes and working notes — the examination’s matching section in one table', head: ['process', 'catalyst', 'class', 'working note'], rows: [
      ['KClO₃ → KCl + O₂ (laboratory oxygen)', 'MnO₂', 'heterogeneous surface', 'decomposition runs at a fraction of the bare temperature'],
      ['N₂ + 3 H₂ → 2 NH₃ (Haber process)', 'Fe with K₂O / Al₂O₃ promoters', 'heterogeneous surface', 'surface binds N₂, stretching the triple bond; promoters hold the Fe lattice'],
      ['2 SO₂ + O₂ → 2 SO₃ (contact process)', 'V₂O₅', 'heterogeneous surface', 'oxygen shuttled through vanadium oxidation states'],
      ['exhaust cleanup (CO, NOx, hydrocarbons)', 'Pt / Pd / Rh gauze or washcoat', 'heterogeneous surface', 'two lanes: reduction of NOx, oxidation of CO and hydrocarbons'],
    ] },
    { kind: 'para', text: 'The surface register also explains the two failure modes the examination prices. Poisons: a molecule that adsorbs and NEVER lets go — carbon monoxide on low-temperature platinum, lead on converter catalysts — occupies sites permanently, and the dance stops; this is why catalytic converters demand unleaded fuel and why syngas feeds are desulfurized before the ammonia synthesis. Promoters: substances that are not themselves catalysts but make the catalyst better — K₂O and Al₂O₃ do not bind nitrogen, but they hold the iron lattice in its most active form. Poison and promoter are the same phenomenon with opposite signs: site chemistry decides everything, and the four-step dance runs only on sites that adsorb, activate, react and RELEASE. The industrial consequence is a maintenance discipline: feeds are filtered, desulfurized and degassed before they reach a catalyst bed, because the cheapest site is the one never poisoned — prevention, as ever in this subject, beats regeneration.' },
    { kind: 'callout', tone: 'warn', title: 'Lead is the classic poison — one fill-up can cost the converter', text: 'Tetraethyl lead burned in a petrol engine coats the converter’s Pt/Pd/Rh sites with lead deposits that never desorb. A single tank of leaded fuel through an unleaded car can permanently poison the catalyst — the four-step dance needs empty sites, and lead forecloses them. The warning is historical too: leaded petrol and catalytic converters could never coexist, which is why the converters forced the unleaded transition. The same warning runs through industry’s feeds: sulfur in ammonia syngas, chlorides in reformer streams, arsenic in process gases — every poison is a site foreclosure, and every foreclosure is permanent. The same warning runs through industry’s feeds: sulfur in ammonia syngas, chlorides in reformer streams, arsenic in some process gases — every poison is a site foreclosure, and every foreclosure is permanent.' },
    { kind: 'heading', text: 'The Enzymatic Register: Lock and Key' },
    { kind: 'para', text: 'Enzymes are the biological limit of catalysis, and the lock-and-key model makes the limit visual. The enzyme is a folded protein carrying a pocket shaped to receive one SUBSTRATE — the way a lock receives one key; the substrate binds into the pocket (adsorption, in surface language), the pocket’s geometry strains the substrate’s bonds toward the transition state (activation), the reaction runs inside the pocket (reaction), and the products leave the pocket intact (desorption). The four-step dance is all there — the enzyme is a molecular surface with exquisite site geometry — plus one superpower: SPECIFICITY. The pocket discriminates by shape, so the enzyme catalyzes one reaction on one substrate while ignoring near-neighbors the way a lock ignores a near-key. Sucrase invertase turns sucrose into glucose and fructose (the 6.4 register’s biological twin) and nothing else; urease splits urea and nothing else. The specificity also explains the enzyme’s other examination face: because the pocket is shaped, the enzyme is indifferent to concentration-style tricks — you cannot dilute the substrate into a different product — and the only levers are census, temperature and pH, the three variables the Michaelis-era kineticists measured. pH earns its place with its own mechanism note: the pocket’s charged side chains do the straining, and pH moves their charges — one unit out of range and the lock stops fitting, which is why enzymes name their optima.' },
    { kind: 'para', text: 'The enzymatic register also carries the chapter’s kinetics vocabulary into biology honestly. The rate laws of enzymes saturate — at high substrate census the pockets are all occupied and the register behaves like the zero-order surface kinetics of 6.3, the enzyme running flat out with the census above it irrelevant. That saturation echo is deliberate: the tungsten register of 6.3 and the enzyme pocket are the same physics at different scales — a fixed number of sites, each turning over at its own pace, the gas-phase census irrelevant while every site is busy. And the Boltzmann lift of this lesson’s opening is the enzyme’s whole secret: by binding the substrate in the strained, near-transition-state geometry, the pocket cuts the effective barrier by tens of kilojoules, multiplying the rate by factors the laboratory catalysts can only envy — often ten to the sixth and beyond. The pocket’s gift also runs through this lesson’s registers like a spine: it is the surface dance (adsorb, strain, react, release) folded into one molecule, priced by the same Arrhenius exponent, and limited by the same site-availability rules — an enzyme’s poison is called an inhibitor, but the ledger is the ledger.' },
    { kind: 'figure', caption: 'the enzyme lock-and-key anatomy: a substrate block with its key-tab approaching the enzyme’s shaped pocket, the ES complex chip where they meet, and the products leaving with the enzyme unchanged — specificity by geometry, the four-step surface dance folded into one pocket.', svg: fphysG(680, 380, 'Enzyme lock and key with substrate binding and products released', [
      pgBox(20, 20, 640, 340, fpG.paper, fpG.sep),
      pgBox(70, 90, 200, 110, fpG.white, fpG.sep),
      pgTxt(170, 120, 'substrate', 12, fpG.ink, 'middle', '700'),
      pgBox(140, 140, 60, 40, fpG.panel2, fpG.sep),
      pgTxt(170, 164, 'key tab', 11, fpG.amber, 'middle', '700'),
      pgBox(330, 80, 180, 130, fpG.white, fpG.sep),
      pgTxt(420, 112, 'enzyme pocket', 12, fpG.tealInk, 'middle', '700'),
      pgBox(370, 130, 100, 46, fpG.paper, fpG.tealInk, 6),
      pgTxt(420, 158, 'shaped to fit', 11, fpG.tealInk, 'middle', '700'),
      pgArrow(270, 145, 330, 145, fpG.mid, 2.4),
      pgBox(300, 230, 260, 44, fpG.panel, fpG.sep),
      pgTxt(430, 258, 'ES complex — strained bonds, lowered hump', 11.5, fpG.ink, 'middle', '700'),
      pgArrow(510, 145, 560, 145, fpG.green, 2.4),
      pgTxt(590, 132, 'products', 11.5, fpG.green, 'middle', '700'),
      pgTxt(590, 152, 'out', 11.5, fpG.green, 'middle', '700'),
      pgTxt(590, 172, 'enzyme intact', 11, fpG.ink, 'middle', '700'),
      pgTxt(340, 52, 'one pocket, one key: specificity by geometry', 13, fpG.tealInk, 'middle', '700'),
      pgTxt(340, 320, 'adsorption → activation → reaction → desorption, folded into one pocket — and the enzyme returns untouched', 12, fpG.tealInk),
    ]) },
    { kind: 'callout', tone: 'exam', title: 'Write the cycle in equations to earn the marks', text: 'The ozone question’s marks live in the two written steps, not in the word “catalyst”: write NO + O₃ → NO₂ + O₂ and NO₂ + O → NO + O₂, add them, show NO and NO₂ cancel, and quote the net O₃ + O → 2 O₂. The same discipline prices every catalysis answer — the regeneration must be SHOWN as a mechanism step, not asserted. Equations first, verdict second. The discipline generalizes: every catalysis answer this season asks for — cycle, surface dance, enzyme pocket — is written as steps with the catalyst’s position visible in them, because position is the definition.' },
    { kind: 'para', text: 'One register sits between the sections and deserves its own sentence before the closing: the NEGATIVE catalyst, or inhibitor. The same machinery that lowers a barrier can raise one — a substance that ties up a chain carrier (6.6’s HBr inhibition term is exactly this) or blocks a surface site slows the register without touching its thermodynamics. Inhibitors are clause-compatible catalysts with the sign flipped: rate changed, K untouched, and the examination’s negative-catalyst question is answered with the same two ledgers — mechanism and Arrhenius — run in reverse. The word “catalyst” in strict usage keeps its speed-up connotation, but the honest sentence is that the dance can be slowed as deliberately as it is sped up.' },
    { kind: 'para', text: 'The lift also rewards one sensitivity check that closes the section: the exponential’s argument is dimensionless, and the units discipline that produced 4157 J mol⁻¹ at 500 K is the same discipline the chapter has run since 6.1 — kilojoules converted to joules BEFORE the division, temperature in kelvin, R in joules per mole per kelvin. Every slipped unit in a catalysis computation announces itself as an absurd lift (a ×0.001 or a ×10⁶), and the honest response is to re-read the units line, not to distrust the exponential. The ledger’s arithmetic is forgiving; its units are not.' },
    { kind: 'para', text: 'A second register worth its own paragraph is the SCALED comparison the three sections enable. Laboratory registers price catalysts in grams per litre; the atmosphere prices NO in nanograms per cubic metre; an enzyme’s pocket prices its substrate one molecule at a time. Three scales, one ledger — and the reason the same physics spans them is that every register is a SITE story: the gauze’s sites are surface atoms, the cycle’s site is a molecule, the pocket is a shaped cavity. Scale changes the census of sites, never the four clauses of the definition, which is why this lesson’s tables and cycles can be read across nine orders of magnitude without changing a word.' },
    { kind: 'heading', text: 'The Catalysis Sealed' },
    { kind: 'para', text: 'Seal the chapter by seating catalysis in its two homes at once. In the mechanism home: a catalyst IS a mechanism — a new route with new steps and new intermediates, exactly what 6.6’s steady-state machinery was built to read; the NO-ozone cycle is a two-step mechanism whose intermediate NO₂ returns its partner, and the four-step surface dance is a mechanism whose “intermediates” are adsorbed species. In the Arrhenius home: the catalyst’s gift is priced in the 6.5 equation’s exponent — Ea 26 → 14 kJ is ×17.9 at 500 K, ×120 at 300 K — with A often reshaped for free. A student who can walk both homes can answer every catalysis question the season holds, because every one of them is one of those two stories wearing a different catalyst’s name. The dual home is also the examination’s structure: mechanism questions ask for the STEPS (write the cycle, name the intermediate), Arrhenius questions ask for the PRICE (compute the lift, compare temperatures) — and a student who knows which story each question is telling never mixes the two ledgers. The question forms also announce themselves: “write the cycle” or “name the intermediate” is mechanism; “compute the lift” or “compare the temperatures” is price — the verbs tell the student which ledger to open.' },
    { kind: 'para', text: 'The chapter’s six lessons also close their loops here. 6.1’s rate-law census supplied the measured orders that demanded explanation; 6.2’s integrated laws gave the clocks; 6.3’s fingerprints detected the orders from data; 6.4’s pseudo trick showed how design shapes what is measured; 6.5’s Arrhenius equation priced temperature’s hold on k; 6.6’s steady-state machinery explained why mechanisms bend the orders; and 6.7 shows the endgame — controlling the rates deliberately, on surfaces and in pockets, from the Haber plant to the ozone layer to every living cell. Kinetics began with Wilhelmy’s inverting sugar; it ends with the instruments that make civilization’s chemistry fast enough to matter. The clocks keep ticking; the catalysts decide how fast. The loops also close on the same honest note this chapter has run throughout: measured orders came from sweeps, integrated laws came from data, mechanisms came from intermediates, and catalysis came from all three — no lesson invented its numbers, and none of them needed to.' },
    { kind: 'para', text: 'One final price for the whole register. In four numbers — plateau 6 kJ, peaks 32 and 20 kJ, lift ×17.9 at 500 K — this lesson has carried the entire catalytic argument: the barrier cut, the exponential pricing, the untouched thermodynamics, and the three registers (one molecule cycling in the gas, one surface dancing through four steps, one pocket fitting one key) that all build the same lower hump. The examination asks the argument back as matching columns, as computed lifts, as two-step cycles, as poison warnings; the student who owns the four numbers and the three registers owns every form of the question. Catalysis is the chapter’s last lesson but the subject’s first industry — and the price of admission is exactly this lesson’s ledger. Price it once more in words: cut the hump, keep the destination, and the world’s fastest chemistry — fertilizer, fuel cleanup, respiration, every enzyme-driven heartbeat — runs on that single bargain.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'A catalyst is added to a reaction that has already reached equilibrium. What changes?', options: ['the equilibrium constant K shifts toward products', 'nothing reaches past K — forward and reverse rates rise together, equilibrium arrives sooner at the same composition', 'the reaction reverses direction', 'ΔG becomes more negative'], answer: 1, explain: 'The catalyst lowers both barriers equally, so both rates rise and the same K is reached faster. K and ΔG are thermodynamic properties of the reaction — clause four — and no catalyst moves them. Sooner, same destination — the sentence this lesson lives by.' },
      { q: 'In the Ex 12.15 ledger, the reactant plateau sits at 6 kJ and the catalyzed pathway peaks at 20 kJ. The catalyzed activation energy is:', options: ['20 kJ — the peak height alone', '26 kJ — the uncatalyzed figure reused', '6 kJ — the plateau itself', '14 kJ, from 20 − 6'], answer: 3, explain: 'Activation energy is the climb ABOVE the reactant plateau: 20 − 6 = 14 kJ. The uncatalyzed barrier is 32 − 6 = 26 kJ, and the plateau is the starting altitude, not the barrier. Quoting the peak height as the barrier is the ledger’s classic slip — the plateau subtraction is the whole exercise.' },
      { q: 'The barrier cut from 26 kJ to 14 kJ multiplies the successful-crossing fraction at 500 K by roughly:', options: ['×2, from the halved barrier', '×7.4, the kelvin ratio', '×e, from the natural exponential', '×17.9, from exp(12000/RT) with RT = 4157 J mol⁻¹'], answer: 3, explain: 'lift = exp(12000/4157) = exp(2.89) ≈ 17.9 at 500 K. The halved barrier would be a linear guess — the Arrhenius factor is exponential, which is exactly why twelve kilojoules buy so much rate. The exponential, not arithmetic, is the lift’s bookkeeper.' },
      { q: 'In the NO-ozone destruction cycle, what happens to the NO at the end of the cycle?', options: ['it is regenerated — consumed in step one, returned in step two, a true catalyst', 'it is consumed permanently as NO₂', 'it becomes O₂', 'it becomes N₂'], answer: 0, explain: 'Step one consumes NO into NO₂; step two returns NO from NO₂. The pair cancels in the net equation, leaving NO untouched — clause two of the definition, at planetary scale. The cancellation is shown, not asserted — the exam callout’s discipline.' },
      { q: 'The heterogeneous surface register runs its four steps in the order:', options: ['reaction → adsorption → activation → desorption', 'adsorption → activation → reaction → desorption', 'adsorption → reaction → desorption → activation', 'activation → adsorption → reaction → desorption'], answer: 1, explain: 'The surface dance is fixed: stick (adsorption), strain (activation), combine (reaction), release (desorption). Desorption must come last to free the site, and activation must precede reaction to pay the barrier down. The other orders all break the release-last rule — a site that never frees is a poison, which is exactly the L5 exercise’s story.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'From the Ex 12.15 energy ledger (reactant plateau 6 kJ, uncatalyzed peak 32 kJ, catalyzed peak 20 kJ): price both activation energies, state ΔH’s behavior with and without catalyst, and compute how many kilojoules the catalyst returned.',
          solution: ['Uncatalyzed barrier: the climb above the plateau is 32 − 6 = 26 kJ.', 'Catalyzed barrier: 20 − 6 = 14 kJ — the catalyst’s route pays twelve kilojoules less.', 'Returned gift: 26 − 14 = 12 kJ of barrier cut — the number the Boltzmann lift converts into rate.', 'ΔH: both pathways start on the same reactant plateau and end on the same product plateau, so ΔH is IDENTICAL with and without the catalyst — the humps changed, the altitude difference did not.', 'Thermodynamic check: because ΔH and ΔG are route-independent, K is untouched — clause four of the definition, verified on the ledger itself.',
          'Diagram discipline: on the drawn figure the two peaks sit at 32 and 20 kJ with the shared plateau at 6 — quoting “Ea = 32” without subtracting the plateau is the transcription slip the figure’s caption warns against.'],
          answer: 'Ea 26 kJ → 14 kJ, a 12 kJ cut; ΔH and K identical on both routes' },
        { q: 'Match the classroom census to its register: MnO₂, Haber Fe, V₂O₅, Pt converter gauze — for each, name the process it runs and the class (homogeneous or heterogeneous) it belongs to.',
          solution: ['MnO₂ runs the laboratory decomposition of KClO₃ to oxygen — a solid surface accelerating a decomposition: heterogeneous.', 'Fe (with K₂O / Al₂O₃ promoters) runs the Haber synthesis N₂ + 3 H₂ → 2 NH₃ — a solid surface on gases: heterogeneous.', 'V₂O₅ runs the contact-process oxidation 2 SO₂ + O₂ → 2 SO₃ — solid surface on gases: heterogeneous.', 'Pt/Pd/Rh gauze runs the exhaust cleanup (NOx reduction, CO and hydrocarbon oxidation) — solid surface on the exhaust stream: heterogeneous.', 'The contrast class: the NO-ozone cycle of the atmosphere is the HOMOGENEOUS register — catalyst and reactants share the gas phase.',
          'Memory aid: three solids and a gauze — every classroom catalyst here hands its clients a SURFACE, while the atmosphere’s catalyst is itself a gas riding the loop.'],
          answer: 'MnO₂/KClO₃, Fe/Haber, V₂O₅/contact, Pt/converter — all heterogeneous; the NO-ozone cycle is the homogeneous contrast' },
      ] },
      { level: 'L3', questions: [
        { q: 'Compute the Boltzmann rate lift for the Ex 12.15 barriers at 500 K step by step (RT, exponent, exponential), then state the lift at 300 K and explain the direction of the temperature effect.',
          solution: ['Barriers: uncatalyzed 26000 J mol⁻¹, catalyzed 14000 J mol⁻¹ — the gap ΔEa = 12000 J mol⁻¹.', 'RT at 500 K: 8.314 × 500 = 4157 J mol⁻¹.', 'Exponent: 12000/4157 = 2.89, so the lift is exp(2.89) ≈ 17.9 — the catalyzed pathway’s crossing census is nearly eighteen times larger.', 'At 300 K: RT = 8.314 × 300 = 2494 J mol⁻¹, the exponent 12000/2494 = 4.81, and the lift is exp(4.81) ≈ 123.', 'Direction: the SAME barrier cut buys MORE lift at LOWER temperature — the exponential’s denominator shrinks — which is why cold catalysts are precious and enzymes evolved for a fixed body temperature.'],
          answer: 'lift = exp(12000/RT): ×17.9 at 500 K, ×123 at 300 K — colder denominator, larger gift',
          figures: [{ caption: 'the Boltzmann-lift walk: the two barriers (26 and 14 kJ), the ratio of the two Arrhenius factors, the exponent merge to exp(12000/RT), and the priced lifts ×17.9 at 500 K and ×123 at 300 K — one division, two temperatures, the exponential’s verdict.', svg: fphysG(680, 360, 'Boltzmann lift walk with barrier boxes and two temperature verdicts', [
            pgTxt(340, 24, 'the Boltzmann lift walk', 15, fpG.ink, 'middle', '700'),
            pgBox(40, 44, 600, 50, fpG.panel, fpG.sep),
            pgTxt(340, 66, 'barriers: uncatalyzed 26000 J mol⁻¹ · catalyzed 14000 J mol⁻¹ · gap 12000 J mol⁻¹', 12.5, fpG.ink, 'middle', '700'),
            pgArrow(340, 94, 340, 112, fpG.mid),
            pgBox(40, 114, 290, 74, fpG.white, fpG.sep),
            pgTxt(185, 140, 'form the ratio', 12.5, fpG.amber, 'middle', '700'),
            pgTxt(185, 164, 'exp(−14000/RT) ÷ exp(−26000/RT)', 12, fpG.ink),
            pgTxt(185, 184, 'exponents subtract → exp(12000/RT)', 11.5, fpG.tealInk),
            pgBox(350, 114, 290, 74, fpG.white, fpG.sep),
            pgTxt(495, 140, 'price the exponent', 12.5, fpG.amber, 'middle', '700'),
            pgTxt(495, 164, 'RT(500 K) = 4157 J mol⁻¹', 12, fpG.ink),
            pgTxt(495, 184, '12000 ÷ 4157 = 2.89', 12, fpG.ink),
            pgArrow(185, 192, 185, 214, fpG.mid), pgArrow(495, 192, 495, 214, fpG.mid),
            pgBox(100, 216, 480, 60, fpG.panel2, fpG.sep),
            pgTxt(340, 240, 'lift at 500 K = exp(2.89) ≈ ×17.9', 12.5, fpG.tealInk, 'middle', '700'),
            pgTxt(340, 262, 'lift at 300 K = exp(4.81) ≈ ×123 — colder denominator, larger gift', 12, fpG.ink),
            pgTxt(340, 318, 'the catalyst’s twelve kilojoules are priced by the exponential, not by arithmetic', 12, fpG.tealInk),
          ]) }] },
        { q: 'Walk the two reaction lanes of a catalytic converter: name the catalyst metals, write each lane’s reaction, and state which lane handles nitrogen monoxide and which handles carbon monoxide.',
          solution: ['The metals: Pt/Pd/Rh coated on a ceramic washcoat — the washcoat spreads the expensive metals into a huge surface area.', 'Lane one (reduction, on Rh): 2 CO + 2 NO → 2 CO₂ + N₂ — carbon monoxide strips the nitrogen monoxide’s oxygen, and the nitrogen leaves as N₂.', 'Lane two (oxidation, on Pt/Pd): unburnt hydrocarbons plus O₂ → CO₂ + H₂O — the leftover fuel burns on the surface.', 'Which handles what: NO is handled in the REDUCTION lane (it loses oxygen); CO appears in BOTH lanes — stripped by NO in lane one and burned by O₂ in lane two.', 'The tail: the same exhaust enters, a far cleaner census leaves — the four-step surface dance running at exhaust heat, sites turning over millions of times per second.',
          'Site note: the washcoat exists because reaction rate scales with surface area — spreading grams of metal into a ceramic foam multiplies the working sites by orders of magnitude.'],
          answer: 'Rh lane: 2 CO + 2 NO → 2 CO₂ + N₂; Pt/Pd lane: hydrocarbons + O₂ → CO₂ + H₂O; NO rides the reduction lane, CO rides both',
          figures: [{ caption: 'the catalytic-converter walk: the Pt/Pd/Rh box, lane one reducing NO with CO to N₂ and CO₂, lane two oxidizing leftover hydrocarbons to CO₂ and H₂O, and the tail note — the same exhaust in, a cleaner census out.', svg: fphysG(680, 350, 'Catalytic converter walk with reduction and oxidation lanes', [
            pgTxt(340, 24, 'the converter walk', 15, fpG.ink, 'middle', '700'),
            pgBox(250, 44, 180, 54, fpG.panel, fpG.sep),
            pgTxt(340, 66, 'converter: Pt / Pd / Rh', 12.5, fpG.ink, 'middle', '700'),
            pgTxt(340, 86, 'on a ceramic washcoat', 11, fpG.amber),
            pgArrow(340, 98, 340, 118, fpG.mid),
            pgBox(40, 120, 600, 74, fpG.white, fpG.sep),
            pgTxt(340, 146, 'lane one — reduction (Rh)', 12, fpG.amber, 'middle', '700'),
            pgTxt(340, 172, '2 CO + 2 NO → 2 CO₂ + N₂', 12.5, fpG.tealInk, 'middle', '700'),
            pgBox(40, 200, 600, 74, fpG.white, fpG.sep),
            pgTxt(340, 226, 'lane two — oxidation (Pt/Pd)', 12, fpG.amber, 'middle', '700'),
            pgTxt(340, 252, 'hydrocarbons + O₂ → CO₂ + H₂O', 12.5, fpG.tealInk, 'middle', '700'),
            pgBox(100, 282, 480, 44, fpG.panel2, fpG.sep),
            pgTxt(340, 310, 'same exhaust in, cleaner census out — the surface dance at exhaust heat', 12.5, fpG.tealInk, 'middle', '700'),
          ]) }] },
      ] },
      { level: 'L5', questions: [
        { q: 'Add the ozone cycle’s two steps line by line, show the catalyst cancelling, and connect the cycle to the 6.6 steady-state machinery by naming the intermediate and the regenerated catalyst.',
          solution: ['Step one: NO + O₃ → NO₂ + O₂ — the NO converts ozone to oxygen and becomes NO₂.', 'Step two: NO₂ + O → NO + O₂ — the NO₂ hands an oxygen to a free O atom and the NO returns.', 'Add: NO + O₃ + NO₂ + O → NO₂ + O₂ + NO + O₂ — NO appears on both sides and cancels; NO₂ appears on both sides and cancels.', 'Net: O₃ + O → 2 O₂ — the ozone destruction with the catalyst nowhere in the net equation, which is the definition’s clause two made algebra.', 'The 6.6 connection: NO₂ is the INTERMEDIATE (made in step one, consumed in step two — the SSA’s d[NO₂]/dt ≈ 0 census), and NO is the regenerated CATALYST; the cycle is the steady-state ledger with a civic address.',
          'Vocabulary check: the intermediate is made and consumed INSIDE the mechanism; the catalyst enters and exits the whole cycle unchanged — the two words are adjacent but never interchangeable.'],
          answer: 'net O₃ + O → 2 O₂ with NO and NO₂ cancelling; NO₂ is the SSA intermediate, NO the regenerated catalyst' },
        { q: 'The poison-and-promoter analysis: explain why a single tank of leaded fuel can permanently disable a Pt converter, why Haber’s iron uses K₂O/Al₂O₃ promoters though they are not catalysts, and why syngas for ammonia synthesis is desulfurized first — three questions, one site-availability ledger.',
          solution: ['Poison mechanism: the four-step dance needs sites that adsorb, activate, react and RELEASE; lead deposits adsorb and never desorb, so each poisoned site is removed from the working census permanently.', 'One tank, permanent loss: enough lead lands on the gauze in a single fill to foreclose a large fraction of sites — the dance stops on every coated site, and there is no regeneration route for the deposit.', 'Promoters: K₂O and Al₂O₃ do not bind N₂ themselves — they hold the iron lattice in its most active geometric form, raising the catalyst’s turnover rather than acting as catalysts; the same site chemistry with a positive sign.', 'Desulfurization: sulfur compounds poison iron exactly as lead poisons platinum — irreversible site occupation — so the feed is cleaned BEFORE the synthesis; prevention is cheaper than regeneration.', 'The unifying sentence: heterogeneous catalysis lives and dies on site availability, which is why poisons (site foreclosures) and promoters (site upgrades) are the same phenomenon with opposite signs.',
          'Design echo: the pseudo-order probes of 6.4 were “deliberately impoverished experiments”; a poison is an accidental one — both prove their point by taking information away.'],
          answer: 'lead forecloses Pt sites permanently; promoters hold the Fe lattice active; sulfur poisons Fe — all three are site-availability stories' },
      ] },
    ] },
  ],
}



export const chapter6: Chapter = {
  number: 6,
  slug: 'chemical-kinetics',
  title: 'Chemical Kinetics (the fold)',
  summary:
    'Kinetics in full — the rate-law census read from initial rates; the integrated equations with the half-life arithmetic; the order detective’s zero-order registers and the reverse problems; the cane-sugar inversion as the pseudo-first-order seat; Arrhenius’s activation picture worked against collision theory; the steady-state approximation carrying the chain reactions; and the catalysis register — homogeneous, heterogeneous and enzymatic — that closes the fold.',
  status: 'complete',
  lessons: [lessonFphys601, lessonFphys602, lessonFphys603, lessonFphys604, lessonFphys605, lessonFphys606, lessonFphys607],
}
