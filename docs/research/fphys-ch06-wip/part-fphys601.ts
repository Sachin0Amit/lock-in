import type { Lesson } from '../../../src/data/library/types'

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

export const lessonFphysA: Lesson = {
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
      paTxt(614, 274, '700–800 s chord: 0.4×10⁻⁴', 12, fpA.amber, 'end', '700'),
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
