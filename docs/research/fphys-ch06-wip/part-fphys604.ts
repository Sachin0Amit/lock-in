import type { Lesson } from '../../../src/data/library/types'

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
 * -19.85 + 86.35 × e^(-0.231 t). Points (t h, rot deg): (0, 66.5), (1, 48.7),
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
 * (fraction = e^(-k′t)), box 2 the exponent (0.231 × 8 = 1.848), box 3 the
 * census (e^(-1.848) = 0.1575), box 4 the rotation read (−19.85 + 86.35 ×
 * 0.1575 = −6.25 deg), teal verdict strip. */

/* Solution figure S2 geometry — the ester-k construction: box 1 the pseudo
 * constant (k′ = 0.231 h⁻¹), box 2 the pinned water census ([H₂O] = 55.5 mol
 * L⁻¹), box 3 the unfold division (k = k′/[H₂O] = 0.231/55.5 = 4.16×10⁻³ L
 * mol⁻¹h⁻¹), teal verdict strip. */

export const lessonFphysD: Lesson = {
  id: 'pchem-inversion-cane-sugar',
  number: '6.4',
  title: 'Pseudo-First Order: Inverting Cane Sugar',
  concepts: ['pseudo-first-order kinetics', 'excess-reagent freezing', 'cane-sugar inversion', 'polarimetry', 'the rotation census', 'ester hydrolysis', 'the folded constant', 'order-probing by design'],
  objectives: [
    'Explain why a truly higher-order register can RUN first order: a reagent pinned in vast excess folds its factor into the constant, rate = k′[A] with k′ = k[B] — the pseudo-first-order trick that powers this whole lesson.',
    'Walk the cane-sugar inversion register end to end: C₁₂H₂₂O₁₁ + H₂O → glucose + fructose under H⁺ catalysis, tracked by polarimeter, with the rotation census +66.5° → −19.85° priced from (52.7 − 92.4)/2.',
    'Price the inversion kinetics: t½ = 3.00 h gives k′ = 0.231 h⁻¹, and the 8-hour census e^(−1.848) = 0.1575 says 84.25% of the sucrose has inverted.',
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
      pdTxt(360, 404, 'rotation(t) = −19.85 + 86.35 × decay — every reading prices the surviving sucrose', 12, fpD.tealInk),
    ]) },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-6-4-sugar.webp', alt: 'Sugar cubes dissolving in a glass of amber tea while a spoon stirs the drink, the cubes crumbling into the liquid', caption: 'a spoon stirring sugar into tea is the register in its kitchen costume: every dissolved cube hydrolyzes toward glucose and fructose under the water\u2019s vast excess — the same pseudo-first-order drain, running unmeasured in a teacup.' },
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
      'Set the law: surviving fraction = e^(−k′t) with k′ = 0.231 h⁻¹ and t = 8.00 h — the exponential form of the 6.2 integrated law, with the folded constant in place.',
      'Form the exponent: k′t = 0.231 × 8.00 = 1.848 — dimensionless, as every exponent must be.',
      'Evaluate the exponential: e^(−1.848) = 0.1575 — the register has kept 15.75% of its sucrose after 8 hours.',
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
      pdLine(360, 340, 360, 275, fpD.amber, 1.4, '5 4'), pdTxt(360, 265, '6.00 h → 0.25', 12, fpD.amber),
      pdLine(495, 340, 495, 302, fpD.amber, 1.4, '5 4'), pdTxt(495, 292, '9.00 h → 0.125', 12, fpD.amber),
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
    { kind: 'callout', tone: 'caution', title: 'Average over a window, instantaneous at a station', text: 'The 4.667×10⁻³ mol L⁻¹s⁻¹ price belongs to the 30→60 s WINDOW — a chord, not a tangent. Quoting it as \u201cthe rate at 45 s\u201d blurs the distinction the first section of this chapter drew (6.1\u2019s average-versus-instantaneous census). Instantaneous rates come from tangents or from the integrated law; window figures are labeled as window figures. The ester ledger\u2019s honesty lives in that label.' },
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
      { q: 'The inversion register consumes one water molecule per sucrose, yet its measured kinetics are first order in sucrose alone. Why?', options: ['water is not actually consumed during inversion', 'the reaction is secretely zero order in sucrose', 'water is the solvent — its census is pinned so vast that its factor folds into the constant k′ = k[H₂O]', 'the acid catalyst removes the water order from the law'], answer: 2, explain: 'The solvent\u2019s 55.5 mol L⁻¹ census barely moves while the sugar drains, so the true second-order law collapses to rate = k′[sucrose]. The order hides in the constant — it is not deleted, and the acid is a separate fold of its own.' },
      { q: 'The full-inversion mixture holds equal moles of glucose (+52.7°) and fructose (−92.4°). Its net specific rotation is:', options: ['−19.85°, from (52.7 − 92.4)/2', '−92.4°, fructose dominating the blend', '+23.3°, the halfway reading', '−159.1°, the sum of both products'], answer: 0, explain: 'Equal moles mean the two rotations average: (52.7 − 92.4)/2 = −19.85°. The sum would double-count (each product carries one mole, not two), and +23.3° is the half-life station of the running curve, not the plateau.' },
      { q: 'The inversion clock ticks with t½ = 3.00 h. The pseudo-first-order constant k′ is:', options: ['1.386 h⁻¹', '0.231 h⁻¹', '3.00 h⁻¹', '0.693 h⁻¹'], answer: 1, explain: 'k′ = 0.693/t½ = 0.693/3.00 = 0.231 h⁻¹ — first-order units, census-free. The 0.693 h⁻¹ figure forgets to divide, and 1.386 is ln 2 misplaced where its reciprocal belongs.' },
      { q: 'After 8.00 hours at k′ = 0.231 h⁻¹, the surviving sucrose fraction is:', options: ['0.8425 — most of the sugar remains', '0.1575 — about 84% has inverted', '0.500 — two half-lives never finished', '0.231 — the constant reused as a fraction'], answer: 1, explain: 'fraction = e^(−0.231×8) = e^(−1.848) = 0.1575, so 84.25% has inverted. The 0.8425 figure is the INVERTED share — the classic two-pocket swap the lesson warns about.' },
      { q: 'The ester register reads 0.31 mol L⁻¹ at 30 s and 0.17 mol L⁻¹ at 60 s. The average rate over that window is:', options: ['4.667 mol L⁻¹s⁻¹', '0.0467 mol L⁻¹s⁻¹', '0.31 mol L⁻¹s⁻¹', '4.667×10⁻³ mol L⁻¹s⁻¹'], answer: 3, explain: 'average rate = Δc/Δt = (0.31 − 0.17)/30 = 4.667×10⁻³ mol L⁻¹s⁻¹ (4.67×10⁻³ rounded) — a window figure, honestly labeled. The 4.667 without its ×10⁻³ forgets the division by 30, and the window figure is a chord, not a tangent.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', title: 'The rotation census and the clock', questions: [
        { q: 'From the rotation census (sucrose +66.5°, glucose +52.7°, fructose −92.4°): compute the full-inversion mixture\u2019s net rotation, state the half-life reading of the running curve if k′ = 0.231 h⁻¹, and explain why the reading crosses zero during the run.',
          solution: ['Full inversion: equal moles of the two products blend to (52.7 − 92.4)/2 = −19.85° — the mixture\u2019s counterclockwise pull.', 'Half-life rotation: the running curve reads rotation = −19.85 + 86.35 × fraction; at t½ the fraction is 0.5, so rotation = −19.85 + 43.18 = +23.3°.', 'Zero crossing: rotation = 0 when the surviving sucrose\u2019s clockwise pull exactly balances the product mixture\u2019s counterclockwise pull — fraction = 19.85/86.35 = 0.23, which arrives between the t½ rung and the 8-hour station.', 'The sign reversal is the physical inversion: the solution twists light one way at the start and the other way at the plateau.',
          'Cross-check the midpoint: (66.5 + (\u221219.85))/2 = +23.3° — the t\u00bd reading is exactly the endpoint average, because the curve is linear in the surviving fraction.'],
          answer: 'full inversion −19.85°; the t½ station reads +23.3°; the reading crosses zero at fraction 0.23 because the two pulls balance' },
        { q: 'A hydrolysis register\u2019s surviving fraction reads 0.5 at 3.00 h and 0.25 at 6.00 h. Price k′ with units, predict the 9.00 h fraction, and state which order the constant rungs prove.',
          solution: ['Constant rungs: 0.5 → 0.25 over the second 3-hour window — halving each window is the first-order fingerprint.', 'Price k′: k′ = 0.693/t½ = 0.693/3.00 = 0.231 h⁻¹, first-order units.', 'Predict 9.00 h: one more rung halves 0.25 → 0.125 — no exponential needed, the ladder answers directly.', 'Order verdict: census-independent half-lives prove first order (the 6.3 table\u2019s middle row) — and if this is an aqueous hydrolysis, the honest label is pseudo-first order with the water folded into k′.',
          'Unit audit: k′ wears h⁻¹ because the half-life wore hours — the 6.1 units law with n = 1 seated, the pseudo constant obedient to the same fingerprint.'],
          answer: 'k′ = 0.231 h⁻¹; the 9.00 h fraction is 0.125; constant rungs prove (pseudo-)first order' },
      ] },
      { level: 'L3', title: 'The ester ledger and the 8-hour walk', questions: [
        { q: 'The ester hydrolysis ledger reads 0.55, 0.31, 0.17 mol L⁻¹ at 0/30/60 s. Compute the average rate over the 30→60 s window, state the order the halving pattern suggests, and predict the 90 s station\u2019s census.',
          solution: ['Window rate: (0.31 − 0.17)/30 = 4.667×10⁻³ mol L⁻¹s⁻¹ over the 30→60 s window — a chord, honestly labeled.', 'Pattern: 0.55 → 0.31 → 0.17 is roughly halving per 30 s window — the first-order fingerprint (pseudo, with the water solvent-pinned).', 'Predict 90 s: continuing the ladder, 0.17 halves to ≈ 0.085 mol L⁻¹ at 90 s.', 'Cross-check with the exponential: k′ ≈ 0.693/30 s⁻¹ from the halving window = 2.31×10⁻² s⁻¹, and 0.17 × e^(−2.31×10⁻²×30) = 0.17 × 0.5 = 0.085 — the ladder and the law agree.',
          'Window honesty: the 30→60 s chord priced 4.67×10⁻³; the 0→30 s chord reads (0.55 − 0.31)/30 = 8.0×10⁻³, larger because the census was thicker — average rates fall as the register drains.'],
          answer: 'window rate 4.667×10⁻³ mol L⁻¹s⁻¹; pseudo-first order; the 90 s station reads ≈ 0.085 mol L⁻¹' },
        { q: 'For the inversion register (k′ = 0.231 h⁻¹, plateau −19.85°, span 86.35°): compute the fraction inverted after 8.00 h, the polarimeter reading at that station, and the time at which the reading crosses zero.',
          solution: ['Census: fraction remaining = e^(−0.231×8) = e^(−1.848) = 0.1575, so 84.25% is inverted (the two-pocket rule).', 'Rotation map: rotation = −19.85 + 86.35 × 0.1575 = −6.25° — the eyepiece has crossed zero.', 'Zero crossing: rotation = 0 needs fraction = 19.85/86.35 = 0.23, and t = ln(1/0.23)/0.231 = 1.470/0.231 = 6.36 h.', 'Sanity: 6.36 h sits between the second rung (6.00 h, fraction 0.25) and the 8-hour station — the curve\u2019s shape confirms the crossing\u2019s neighborhood.'],
          answer: '0.1575 remains (84.25% inverted); the reading is −6.25°; the zero crossing sits at t ≈ 6.4 h',
          figures: [{ caption: 'the inversion fraction walk: the law (fraction = the exponential of −k′t), the exponent 0.231 × 8 = 1.848, the census 0.1575, and the rotation read −6.25° — four boxes, one verdict, the two-pocket rule enforced at the census line.', svg: fphysD(680, 350, 'Inversion fraction walk with law exponent census and rotation boxes', [
            pdTxt(340, 24, 'the 8-hour inversion walk', 15, fpD.ink, 'middle', '700'),
            pdBox(40, 44, 600, 50, fpD.panel, fpD.sep),
            pdTxt(340, 66, 'law: surviving fraction = e^(−k′t), k′ = 0.231 h⁻¹, t = 8.00 h', 12.5, fpD.ink, 'middle', '700'),
            pdArrow(340, 94, 340, 112, fpD.mid),
            pdBox(40, 114, 290, 74, fpD.white, fpD.sep),
            pdTxt(185, 140, 'form the exponent', 12.5, fpD.amber, 'middle', '700'),
            pdTxt(185, 164, "k't = 0.231 × 8 = 1.848", 12, fpD.ink),
            pdTxt(185, 184, 'dimensionless', 11.5, fpD.tealInk),
            pdBox(350, 114, 290, 74, fpD.white, fpD.sep),
            pdTxt(495, 140, 'evaluate the census', 12.5, fpD.amber, 'middle', '700'),
            pdTxt(495, 164, 'e^(−1.848) = 0.1575 remains', 12, fpD.ink),
            pdTxt(495, 184, '84.25% inverted (1 − 0.1575)', 11.5, fpD.tealInk),
            pdArrow(340, 188, 340, 208, fpD.mid),
            pdBox(100, 210, 480, 56, fpD.panel2, fpD.sep),
            pdTxt(340, 234, 'rotation map: −19.85 + 86.35 × 0.1575', 12, fpD.ink),
            pdTxt(340, 256, 'reading −6.25° — past zero, 13.6° above the plateau', 12.5, fpD.tealInk, 'middle', '700'),
            pdTxt(340, 312, 'the census pocket (remains) and the inverted pocket (1 − remains) never swap', 12, fpD.tealInk),
          ]) }] },
      ] },
      { level: 'L5', title: 'The unfold and the probe', questions: [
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