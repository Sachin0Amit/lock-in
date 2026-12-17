import type { Lesson } from '../../../src/data/library/types'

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

export const lessonFphysB: Lesson = {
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
      pbTxt(648, 310, 't (min)', 12, fpB.ink, 'start', '700'),
      pbLine(80, 190, 183, 190, fpB.mid, 1.4, '3 4'),
      pbLine(183, 190, 183, 290, fpB.mid, 1.4, '3 4'),
      pbLine(80, 240, 285, 240, fpB.mid, 1.4, '3 4'),
      pbLine(285, 240, 285, 290, fpB.mid, 1.4, '3 4'),
      pbLine(80, 265, 388, 265, fpB.mid, 1.4, '3 4'),
      pbLine(388, 265, 388, 290, fpB.mid, 1.4, '3 4'),
      pbLine(350, 258, 350, 290, fpB.teal, 1.8, '6 4'),
      pbDot(80, 90), pbDot(183, 190), pbDot(285, 240), pbDot(388, 265), pbDot(490, 278), pbDot(593, 284),
      pbDot(350, 258, fpB.teal),
      pbTxt(330, 232, '60 min: [R] = 0.20×10⁻²', 12, fpB.tealInk, 'middle', '700'),
      pbBox(398, 60, 244, 92, fpB.white, fpB.sep, 6),
      pbTxt(520, 82, 't½ rungs: 22.8 min apart', 12, fpB.ink, 'middle', '700'),
      pbTxt(520, 104, '1.24 → 0.62 → 0.31 → 0.155', 12, fpB.amber, 'middle', '700'),
      pbTxt(520, 126, 'equal time steps · equal ratio steps', 11.5, fpB.tealInk, 'middle'),
      pbTxt(340, 342, 'rungs halve the census on schedule; the 60-min station is 2.63 rungs down — only the exponential connects them exactly', 12.5, fpB.ink, 'middle'),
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
      pbTxt(84, 62, '% decomposed', 12, fpB.ink, 'end', '700'),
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
