import type { Lesson } from '../../../src/data/library/types'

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

export const lessonFphysC: Lesson = {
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
      pcLine(80, 300, 80, 288, fpC.ink, 2), pcTxt(80, 318, '0', 12, fpC.ink),
      pcLine(252, 300, 252, 288, fpC.amber, 2), pcTxt(252, 318, '1844', 12, fpC.amber, 'middle', '700'),
      pcLine(421, 300, 421, 288, fpC.ink, 2), pcTxt(421, 318, '2865 (t½)', 12, fpC.ink),
      pcLine(593, 300, 593, 288, fpC.ink, 2), pcTxt(593, 318, '5730 (t½)', 12, fpC.ink),
      pcLine(80, 130, 252, 154, fpC.teal, 2.6),
      pcDot(80, 130, fpC.green), pcTxt(110, 118, 'death: census 1.0', 12, fpC.ink, 'start'),
      pcDot(252, 154, fpC.orange), pcTxt(288, 146, 'sample today: 0.80 of living ¹⁴C', 12, fpC.ink, 'start'),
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
      pcTxt(185, 322, 'k = 2.0×10⁻² s⁻¹ register', 12, fpC.ink),
      pcTxt(105, 140, 'ln[A]', 12, fpC.ink), pcTxt(270, 288, 't', 12, fpC.ink),
      pcBox(50, 60, 270, 260, fpC.white, fpC.sep),
      pcTxt(455, 84, 'second order: 1/[A] vs t', 12.5, fpC.amber, 'middle', '700'),
      pcLine(355, 270, 595, 270, fpC.ink, 1.6), pcLine(355, 270, 355, 110, fpC.ink, 1.6),
      pcLine(355, 250, 595, 128, fpC.amber, 2.6),
      pcTxt(475, 300, 'straight, rising, slope +k', 12, fpC.amber),
      pcTxt(475, 322, 'slope (481−100)/6200 = 0.0614', 12, fpC.ink),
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
    { kind: 'callout', tone: 'caution', title: 'Concentration-time data is a luxury — initial rates are not', text: 'The integrated tree needs [A] measured at several TIMES. When the experiment only delivers INITIAL rates at several STARTING concentrations (the 6.1 format), the tree does not apply — sweep ratios, not plots, are the instrument. Reading the question\u2019s data format before choosing the instrument is worth more than any memorized formula: a time series routes to this lesson\u2019s tree, an initial-rate table routes back to 6.1\u2019s sweep.' },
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
      { level: 'L1', title: 'The zero-order register and the half-life census', questions: [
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
      { level: 'L3', title: 'The reverse walks', questions: [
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
      { level: 'L5', title: 'The dating and prediction registers', questions: [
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