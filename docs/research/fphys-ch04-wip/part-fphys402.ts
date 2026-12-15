import type { Lesson } from '../../../src/data/library/types'

// Seat 4.2 · 'The pH Families' · helper family P (fpP / fpP2 / fphysP / pp*)
// — names disjoint from every sibling seat's helpers (O owns po*, Q owns pq*, R owns pr*,
//   S owns ps*, T owns pt*, U owns pu*), per the chapter contract.

const fpP = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fpP2 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const fphysP = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const ppTxt = (x: number, y: number, s: string, size = 13, color = fpP.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fpP2}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const ppLine = (x1: number, y1: number, x2: number, y2: number, color = fpP.ink, w = 1.8, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const ppBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const ppCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const ppArrow = (x1: number, y1: number, x2: number, y2: number, color = fpP.ink, w = 1.8, dash = ''): string =>
  ppLine(x1, y1, x2, y2, color, w, dash) + ppCircle(x2, y2, 3.5, color)
const ppDot = (cx: number, cy: number, fill = fpP.orange): string => ppCircle(cx, cy, 4.5, fill)
const ppAxis = (x0: number, y0: number, x1: number, y1: number, labelX: string, labelY: string): string =>
  ppArrow(x0, y0, x1, y0, fpP.ink, 1.6) + ppArrow(x0, y0, x0, y1, fpP.ink, 1.6) +
  ppTxt(x1 + 30, y0 + 4, labelX, 13, fpP.ink, 'middle') +
  ppTxt(x0 - 28, y1 - 14, labelY, 13, fpP.ink, 'middle')

/* Figure 1 geometry — the pH thermometer: the 0-14 scale runs px 120→560 (31.43 px per pH unit);
 * family seats: pH 2 (strong acid) → 182.9, pH 4.75 (buffer/blood-adjacent) → 269.3, pH 7 (water)
 * → 354.3, pH 9.25 (ammonium register) → 436.8, pH 12 (strong base) → 498.6; colour bands beneath. */

/* Figure 2 geometry — the extreme-dilute crossing: the naive branch (pH 8.0 chip, crossed-circle
 * marker beside it, never through the text) and the water-corrected truth pH 6.979; the correction
 * ladder on the right: 1e-8 acid + 1e-7 water census → 1.05e-7 → 6.979. */

/* Figure 3 geometry — the conjugate see-saw: a balance beam tilted, Ka seat left, Kb seat right,
 * the pKa + pKb = 14 bar beneath with the NH₄⁺/NH₃ pair seated (9.252 + 4.745 = 13.997 ≈ 14). */

/* Figure 4 geometry — the strong-vs-weak teller: two beaker columns at the same 0.01 M charge,
 * the strong register landing at pH 2, the weak register landing at pH 2.87-ish family strip,
 * the dissociation fraction difference drawn as filled vs sparse ion dots. */

/* Solution figure S1 geometry — the 1e-8 ICE-with-water walk: the ledger rows acid row (1e-8),
 * water row (1e-7 baseline), the corrected quadratic [H⁺] = (c + √(c² + 4Kw))/2 and its answer
 * 1.05e-7 → pH 6.979, with the naive 8.0 chip crossed beside the text. */

/* Solution figure S2 geometry — the family census map: four zones (strong acid / weak acid /
 * pure water / basic) across the pH strip with the pinned registers seated in each zone. */

export const lessonFphysP: Lesson = {
  id: 'pchem-ph-families',
  number: '4.2',
  title: 'The pH Families',
  concepts: ['pH and pOH', 'pKw = 14 at 298.15 K', 'strong-acid and strong-base registers', 'the weak-acid pH ladder', 'conjugate pair identities pKa + pKb = pKw', 'the extreme-dilute water correction', 'the NH₄⁺/NH₃ register'],
  objectives: [
    'Run the strong registers without machinery: 0.01 M HCl to pH 2, 0.01 M NaOH to pH 12, and say why no constant is needed.',
    'Seat the weak-acid family on its pH ladder using $[\\mathrm{H_3O^+}] = \\sqrt{K_a\\,c}$ — acetic at 0.10 M to pH 2.880 — with the licence check from the previous lesson attached.',
    'Carry the conjugate identities: pKa + pKb = pKw at 298.15 K, priced on the NCERT problem-6.43 ladder (Kb(F⁻) = 1.47 × 10⁻¹¹, Kb(HCOO⁻) = 5.56 × 10⁻¹¹, Kb(CN⁻) = 2.08 × 10⁻⁶) and on the NH₄⁺/NH₃ register (5.6 × 10⁻¹⁰ × 1.8 × 10⁻⁵ = 1.008 × 10⁻¹⁴).',
    'Solve the extreme-dilute register honestly: 1 × 10⁻⁸ M HCl needs the water correction, $[\\mathrm{H^+}] = (c + \\sqrt{c^2 + 4K_w})/2 = 1.05 \\times 10^{-7}$, pH = 6.979 — the acid never makes anything basic.',
    'Read any pH against the 0-14 thermometer and name the family — strong, weak, neutral, basic — that owns that seat.',
  ],
  prerequisites: ['pchem-ostwald-dilution', 'pchem-phase-rule'],
  sources: ['ncert-class11-chem-equilibrium', 'openstax-chemistry-2e'],
  blocks: [
    { kind: 'heading', text: 'One Number, Five Families' },
    { kind: 'para', text: 'pH is the most quoted number in chemistry and the least understood. Written as $\\mathrm{pH} = -\\log[\\mathrm{H^+}]$ (with the bracket reading the hydrogen-ion concentration in mol L⁻¹), it compresses ten million-fold ranges of acidity into a strip of fourteen units. But a pH value by itself is like a temperature without knowing whether the thermometer sits in a fever or a furnace: the number means little until you know which FAMILY of solution produced it. A pH of 2 from hydrochloric acid tells one story — every acid molecule has delivered its proton, and the arithmetic was a mole census. A pH of 2.88 from acetic acid at the same order of concentration tells another — a constant negotiated the census, and the dilution law priced it. A pH of 6.98 from an acid diluted almost to nothing tells a third — the water itself entered the ledger and rewrote the answer. This lesson tours the whole map: five families of solution, each with its own route to pH, each leaving its own signature in the arithmetic.' },
    { kind: 'image', src: '/figures/physical-chemistry/fphys-4-2-indicator.webp', alt: 'A rack of glass pH indicator vials showing a gradient of colours from red through green to deep blue on a laboratory bench', caption: 'Indicator vials staging the pH scale as colour: each family of solutions lands in its own band — the map this lesson draws in numbers.' },
    { kind: 'para', text: 'The photograph is the oldest face of the map: long before electrodes read pH, chemists read it in colour, dipping indicator solutions into unknown flasks and matching the hue against a chart. Each vial in the rack changes its colour across a band of the scale — red through green to blue — and the bands tile the whole range from 0 to 14. The families this lesson prices occupy those same bands: the strong-acid registers pin the deep-red end, the weak-acid family holds the orange-to-yellow middle, the neutral register sits on the green of pure water, and the basic registers climb through blue to violet. The colours are the signposts; the numbers behind them are what the next four sections build — and one number in the set, the extreme-dilute register, will refuse its naive colour entirely, which is the surprise the lesson saves for its middle act.' },
    { kind: 'para', text: 'One identity rules the whole map from above: the water auto-ionization register, $K_w = [\\mathrm{H_3O^+}][\\mathrm{OH^-}] = 1.0 \\times 10^{-14}$ at 298.15 K. Take negative logarithms of both sides and it becomes the map’s spine: $\\mathrm{p}K_w = \\mathrm{pH} + \\mathrm{pOH} = 14$. Every solution on the strip carries BOTH a pH and a pOH, and they must sum to 14 — a constraint that ties the acid half of the scale to the base half, and converts any hydrogen-ion census into a hydroxide census by one subtraction. Pure water itself sits at the exact centre: 10⁻⁷ M of each ion, pH 7.000 and pOH 7.000. Every register this lesson prices can be checked against the spine — if pH plus pOH lands anywhere but 14 at 298.15 K, the bookkeeping has slipped. The spine is also why the scale runs to fourteen at all: 1 M of hydrogen ion takes pH 0, 1 M of hydroxide takes pOH 0 and pH 14, and the two extremes are the same constraint read from opposite ends.' },
    { kind: 'callout', tone: 'insight', title: 'pH plus pOH is a conservation law', text: 'Treat pH + pOH = 14 the way a physicist treats a conservation law: it holds in EVERY solution on the strip, from battery acid to drain cleaner, at 298.15 K. Compute one and you own the other by subtraction. The identity comes from nothing but pKw = 14 — the water auto-ionization constant — and it quietly powers half the conversions in this chapter: every [OH⁻] is one subtraction and one power of ten away from any [H⁺] you already hold. When an exercise hands you a pH and asks about the hydroxide side, do not recompute anything — subtract and convert.' },
    { kind: 'heading', text: 'The Strong Registers: pH Without Machinery' },
    { kind: 'para', text: 'The first family needs no equilibrium constant at all, because a strong acid holds nothing back. Hydrochloric acid at 0.01 M delivers its full charge: every HCl molecule has handed its proton to water, so $[\\mathrm{H_3O^+}]$ equals the formal concentration, 1 × 10⁻² M, and the pH follows by one logarithm: $\\mathrm{pH} = -\\log(10^{-2}) = 2.000$. The mirror register prices the strong base: 0.01 M NaOH dissociates completely into 1 × 10⁻² M of hydroxide, so pOH = 2.000 and the spine hands over pH = 14 − 2 = 12.000. Two registers, two one-line computations — and that brevity is the family’s fingerprint. No ICE table, no quadratic, no licence check: a strong register is a mole census wearing a logarithm. When an examination problem hands you a strong acid or base, the ONLY bookkeeping is the stoichiometric split (watch diprotic bases like barium hydroxide, which pay out two hydroxides per formula) and the log.' },
    { kind: 'para', text: 'The strong family’s freedom from machinery is worth pausing on, because it marks the exact boundary this chapter’s constants live behind. Ka for hydrochloric acid is enormous — so large that no measurable flask can hold an intact HCl census to price it — and that is WHY the census route works: the equilibrium is pushed so far right that the reverse reaction’s claim on the composition is negligible at every honest dilution. The weak families live the other side of that boundary. Their constants are finite and their ionizations negotiable, which is why they needed the dilution law, the quadratic and the licence check of the previous lesson. The pH thermometer seats the two worlds side by side: 0.01 M of the strong acid lands at pH 2.000, while 0.10 M of the weak acetic acid — ten times MORE concentrated — lands at pH 2.880, higher on the strip. Concentration and strength are different currencies, and the thermometer accepts only the hydrogen-ion coin.' },
    { kind: 'figure', caption: 'the strong-versus-weak teller: the same 0.01 M order of charge, two destinations — the strong register lands at pH 2.000 by pure census, the weak register pays the constant’s toll and lands higher on the strip.', svg: fphysP(640, 400, 'Two beaker columns comparing strong acid landing at pH 2 against weak acid landing near pH 3 at the same molar order', [
      ppTxt(320, 28, 'same charge, two destinations: strength sets the pH, not concentration alone', 15, fpP.ink, 'middle', '700'),
      ppLine(100, 340, 560, 340, fpP.ink, 1.6),
      ppBox(150, 130, 130, 210, fpP.panel, fpP.teal),
      ppTxt(215, 118, '0.01 M HCl', 13, fpP.tealInk, 'middle', '700'),
      ppTxt(215, 160, 'pH 2.000', 15, fpP.tealInk, 'middle', '700'),
      ppTxt(215, 184, 'census route', 12, fpP.ink, 'middle'),
      ppCircle(180, 230, 4.5, fpP.teal), ppCircle(198, 230, 4.5, fpP.teal), ppCircle(216, 230, 4.5, fpP.teal),
      ppCircle(234, 230, 4.5, fpP.teal), ppCircle(252, 230, 4.5, fpP.teal),
      ppTxt(215, 264, 'every molecule paid', 11.5, fpP.tealInk, 'middle'),
      ppTxt(215, 328, 'strong family', 12, fpP.ink, 'middle', '700'),
      ppBox(370, 130, 130, 210, fpP.panel2, fpP.amber),
      ppTxt(435, 118, '0.01 M weak acid', 13, fpP.amber, 'middle', '700'),
      ppTxt(435, 160, 'pH ≈ 3.4', 15, fpP.amber, 'middle', '700'),
      ppTxt(435, 184, 'constant route', 12, fpP.ink, 'middle'),
      ppCircle(400, 230, 4.5, fpP.amber), ppCircle(470, 230, 4.5, fpP.amber),
      ppTxt(435, 264, 'only a fraction pays', 11.5, fpP.amber, 'middle'),
      ppTxt(435, 328, 'weak family', 12, fpP.ink, 'middle', '700'),
      ppArrow(288, 200, 362, 200, fpP.red, 2),
      ppTxt(325, 186, 'the toll', 12, fpP.red, 'middle', '700'),
      ppTxt(320, 372, 'the weak register’s pH rides on Ka — the strong register’s rides on nothing but the mole count', 12.5, fpP.tealInk, 'middle'),
    ]) },
    { kind: 'para', text: 'Figure 1 stages the boundary as two beakers charged at the same 0.01 M order. The strong register pays its whole census — five filled ion dots, pH 2.000, one line of arithmetic. The weak register at the same charge pays only the fraction its constant licenses — two sparse dots, a pH that lands visibly higher on the strip — and the only way to know the fraction is to negotiate with Ka. The gap between the two beakers is the entire subject of the weak families to come. And the figure quietly teaches the reading habit this lesson keeps repeating: never quote a pH without naming the family that produced it, because the same number carries different machinery behind it — census for one, constant for another, water correction for the third. The pH is the receipt; the family is the transaction.' },
    { kind: 'heading', text: 'The Weak-Acid Ladder: √(Ka·c) on the Strip' },
    { kind: 'para', text: 'The second family reuses the previous lesson’s ending. For a weak acid honouring its licence, the dilution law collapsed to the working horse $[\\mathrm{H_3O^+}] = c\\alpha = \\sqrt{K_a\\,c}$, and pH is one logarithm away. The family’s named register: acetic acid, Ka = 1.74 × 10⁻⁵, at 0.10 M. The estimate gives $[\\mathrm{H_3O^+}] = \\sqrt{1.74 \\times 10^{-5} \\times 0.10} = \\sqrt{1.74 \\times 10^{-6}} = 1.32 \\times 10^{-3}$ M, and the pH reads −log(1.32 × 10⁻³) = 2.880. The licence check rides along as always: α = √(Ka/c) = 0.0132, the quadratic truth 0.013105, the error 0.66% — the shortcut is licensed at this register and the pH figure carries it honestly. One constant, one concentration, one square root, one logarithm: the whole weak-acid family moves on that four-beat rhythm.' },
    { kind: 'para', text: 'The rhythm generalizes down the Table 6.6 census. Formic acid, Ka = 1.8 × 10⁻⁴, at 0.01 M: $[\\mathrm{H_3O^+}] = \\sqrt{1.8 \\times 10^{-6}} = 1.34 \\times 10^{-3}$ M, pH = 2.872 — nearly the same seat as the more-concentrated acetic register, because formic is the stronger acid. Hydrofluoric acid at 0.10 M: $[\\mathrm{H_3O^+}] = \\sqrt{3.5 \\times 10^{-5}} = 5.92 \\times 10^{-3}$ M, pH = 2.228 — and here the licence check flags caution, since the HF register’s α = 0.0574 sits near the edge and the honest quadratic lands the pH at 2.241. The pattern the ladder teaches: STRONGER acid or GREATER concentration walk the pH down the strip, but strength moves logarithmically — a hundred-fold stronger acid moves the pH by one unit, not by a hundred. The families interleave on the strip precisely because the two dials trade against each other, and the thermometer’s colour bands do not respect acid names, only hydrogen-ion censuses.' },
    { kind: 'figure', caption: 'the pH thermometer with the pinned families seated: the strong registers at 2 and 12, the weak-acid family near 2.9, the buffer seat at 4.75, pure water at 7, the ammonium register at 9.25 — one strip, every family’s address.', svg: fphysP(640, 360, 'pH thermometer scale from 0 to 14 seating strong acid buffer water ammonium and strong base family registers', [
      ppTxt(320, 28, 'the pH thermometer: every family has an address', 15, fpP.ink, 'middle', '700'),
      ppLine(110, 150, 570, 150, fpP.ink, 2),
      ppBox(110, 170, 143, 34, fpP.panel, fpP.red),
      ppBox(253, 170, 101, 34, fpP.panel2, fpP.orange),
      ppBox(354, 170, 101, 34, fpP.panel, fpP.mid),
      ppBox(455, 170, 115, 34, fpP.panel2, fpP.teal),
      ppTxt(181, 192, 'acidic', 12.5, fpP.red, 'middle', '700'),
      ppTxt(304, 192, 'buffer zone', 12, fpP.amber, 'middle', '700'),
      ppTxt(404, 192, 'neutral', 12.5, fpP.mid, 'middle', '700'),
      ppTxt(512, 192, 'basic', 12.5, fpP.tealInk, 'middle', '700'),
      ppLine(182.9, 120, 182.9, 150, fpP.teal, 2),
      ppTxt(182.9, 108, '2.000', 12.5, fpP.tealInk, 'middle', '700'),
      ppTxt(182.9, 90, '0.01 M HCl', 11.5, fpP.ink, 'middle'),
      ppLine(354.3, 120, 354.3, 150, fpP.mid, 2),
      ppTxt(354.3, 108, '7.000', 12.5, fpP.mid, 'middle', '700'),
      ppTxt(354.3, 90, 'pure water', 11.5, fpP.ink, 'middle'),
      ppLine(269.3, 228, 269.3, 258, fpP.amber, 2),
      ppTxt(269.3, 276, '4.74 — the buffer seat', 12, fpP.amber, 'middle', '700'),
      ppTxt(269.3, 294, 'next lesson’s register', 11.5, fpP.ink, 'middle'),
      ppLine(436.8, 228, 436.8, 258, fpP.teal, 2),
      ppTxt(436.8, 276, '9.25 — NH₄⁺ register', 12, fpP.tealInk, 'middle', '700'),
      ppTxt(436.8, 294, 'the weak-base family seat', 11.5, fpP.ink, 'middle'),
      ppLine(498.6, 120, 498.6, 150, fpP.teal, 2),
      ppTxt(530, 108, '12.000', 12.5, fpP.tealInk, 'middle', '700'),
      ppTxt(530, 90, '0.01 M NaOH', 11.5, fpP.ink, 'middle'),
      ppTxt(320, 336, 'acetic 0.10 M → 2.880; formic 0.01 M → 2.872 — strength trades against concentration', 12, fpP.ink, 'middle'),
    ]) },
    { kind: 'para', text: 'Figure 2 is the map to keep: the 0-14 strip with the five family addresses pinned at 2.000, 2.880-ish, 4.74, 7.000, 9.25 and 12.000. Two of the seats — the buffer register at 4.74 and the ammonium register at 9.25 — belong to lessons that follow, but seating them now shows the strip’s full economy: the whole chapter’s registers tile one thermometer, each family claiming its band, no two families needing the same address. The reading habit the figure builds: given any pH, name the band first, then choose the machinery the band demands — census for the ends, the dilution law for the weak-acid band, the Henderson craft for the buffer zone, the water correction (coming next) for the near-neutral dilute corner. Machinery follows family, never the other way round.' },
    { kind: 'heading', text: 'The Conjugate Ledger: pKa + pKb = pKw' },
    { kind: 'para', text: 'Every acid in the census drags a partner: its conjugate base, the species left holding the proton the acid gave up. HF owns F⁻; acetic acid owns CH₃COO⁻; the ammonium ion NH₄⁺ owns ammonia NH₃. The two partners share a single equilibrium — HA + H₂O ⇌ H₃O⁺ + A⁻ running one way, A⁻ + H₂O ⇌ OH⁻ + HA running the other — and their constants are therefore locked together. Multiply them and the common water term cancels, leaving exactly Kw: $K_a \\times K_b = K_w$. In logarithmic dress the lock reads $\\mathrm{p}K_a + \\mathrm{p}K_b = \\mathrm{p}K_w = 14$ at 298.15 K. The lock is the single most useful identity in acid-base arithmetic: it converts every acid strength into its partner base strength by one subtraction, and it is the reason a table of Ka values silently contains every Kb the profession needs.' },
    { kind: 'para', text: 'NCERT’s own problem register prices the lock across three pairs — problem 6.43’s conjugate ladder, quoted here with its own constants. Fluoride: the problem’s Ka(HF) = 6.8 × 10⁻⁴, so $K_b(\\mathrm{F^-}) = K_w/K_a = 10^{-14}/6.8 \\times 10^{-4} = 1.47 \\times 10^{-11}$ — a feeble base, as the partner of a strong-ish acid must be. Formate: Ka(HCOOH) = 1.8 × 10⁻⁴ gives $K_b(\\mathrm{HCOO^-}) = 5.56 \\times 10^{-11}$, also feeble. Cyanide: Ka(HCN) = 4.8 × 10⁻⁹ gives $K_b(\\mathrm{CN^-}) = 2.08 \\times 10^{-6}$ — three hundred times stronger than fluoride as a base, because HCN is the feeblest acid of the three. The see-saw is the lesson: STRENGTH TRAVELS IN OPPOSITE DIRECTIONS across a conjugate pair. The stronger the acid, the weaker its conjugate base, with the product of their strengths pinned at 10⁻¹⁴ — and every basic salt’s behaviour in this chapter’s later lessons is this see-saw wearing a solution’s clothes.' },
    { kind: 'figure', caption: 'the conjugate see-saw: strength travels in opposite directions across a pair, with pKa + pKb = 14 as the pivot — the NH₄⁺/NH₃ pair seated at 9.252 + 4.745, and the problem-6.43 ladder priced beneath.', svg: fphysP(640, 420, 'Balance beam see-saw of conjugate acid and base strength with the pKa plus pKb equals 14 pivot bar', [
      ppTxt(320, 28, 'the conjugate see-saw: one strength rises, the other falls', 15, fpP.ink, 'middle', '700'),
      ppLine(170, 160, 470, 130, fpP.ink, 2.4),
      ppCircle(320, 148, 10.5, fpP.white, fpP.teal, 2.5),
      ppTxt(320, 152, '14', 11, fpP.tealInk, 'middle', '700'),
      ppTxt(320, 176, 'pKa + pKb = 14 at 298.15 K', 12.5, fpP.tealInk, 'middle', '700'),
      ppBox(110, 128, 110, 26, fpP.panel, fpP.amber),
      ppTxt(165, 145, 'acid up', 12, fpP.amber, 'middle', '700'),
      ppBox(450, 100, 110, 26, fpP.panel2, fpP.teal),
      ppTxt(505, 117, 'base down', 12, fpP.tealInk, 'middle', '700'),
      ppLine(110, 250, 570, 250, fpP.ink, 1.6),
      ppLine(526.3, 228, 526.3, 250, fpP.teal, 2),
      ppTxt(526.3, 216, 'pKa 9.252', 12, fpP.tealInk, 'middle', '700'),
      ppTxt(526.3, 272, 'NH₄⁺ (the acid end)', 12.5, fpP.ink, 'middle', '700'),
      ppLine(153.7, 228, 153.7, 250, fpP.amber, 2),
      ppTxt(153.7, 216, 'pKb 4.745', 12, fpP.amber, 'middle', '700'),
      ppTxt(153.7, 272, 'NH₃ (the base end)', 12.5, fpP.ink, 'middle', '700'),
      ppArrow(200, 305, 130, 305, fpP.red, 1.8),
      ppTxt(320, 309, 'stronger acid ← → stronger base', 12.5, fpP.ink, 'middle', '700'),
      ppArrow(440, 305, 510, 305, fpP.teal, 1.8),
      ppBox(90, 340, 460, 62, fpP.white, fpP.sep),
      ppTxt(320, 362, 'the problem-6.43 ladder: Kb(F⁻) = 1.47×10⁻¹¹ · Kb(HCOO⁻) = 5.56×10⁻¹¹ · Kb(CN⁻) = 2.08×10⁻⁶', 12, fpP.ink),
      ppTxt(320, 388, 'Ka × Kb = 1.008×10⁻¹⁴ for the NH₄⁺/NH₃ pair — the lock closes to rounding', 12.5, fpP.tealInk, 'middle', '700'),
    ]) },
    { kind: 'para', text: 'Figure 3 carries the lock twice over. The beam above pivots on the number 14: seat an acid’s pKa on one end and its partner’s pKb MUST land where the balance holds. The ammonium pair is seated explicitly — NH₄⁺ at pKa 9.252 and NH₃ at pKb 4.745, summing to 13.997, the 14.000 pivot held to rounding because the constants themselves (5.6 × 10⁻¹⁰ and 1.8 × 10⁻⁵) multiply to 1.008 × 10⁻¹⁴, a half-percent rounding in the tabulated inputs. The bar below prices the three-pair ladder of problem 6.43, and its pattern is the see-saw read left to right: as the acids weaken down the census (HF strongest, HCN weakest), their partner bases strengthen (fluoride feeblest at 1.47 × 10⁻¹¹, cyanide strongest at 2.08 × 10⁻⁶). No new measurements were needed for any of it — one subtraction per pair off the 14.000 spine.' },
    { kind: 'callout', tone: 'exam', title: 'The lock converts, the ladder compares', text: 'Two skills ride on pKa + pKb = 14, and examinations price them separately. Skill one — CONVERSION: handed Ka for acetic acid (1.74 × 10⁻⁵), produce Kb for acetate: pKa = 4.759, so pKb = 14 − 4.759 = 9.241, Kb = 5.75 × 10⁻¹⁰. One subtraction, no ICE table. Skill two — COMPARISON: asked which of F⁻ or CN⁻ is the stronger base, do not compute anything; compare their parent acids (HF stronger than HCN), flip the see-saw, and answer CN⁻ — with the ladder’s own values (2.08 × 10⁻⁶ against 1.47 × 10⁻¹¹) as the receipt. Mixing the two skills wastes time; missing the flip wastes marks.' },
    { kind: 'para', text: 'The base half of the map deserves its own walk, because it mirrors the acid families exactly — with the census running on hydroxide. Any strong base prices by census: sodium hydroxide at any honest dilution splits fully, so pOH = −log[OH⁻] and the spine converts. Weak bases price by their own ladder: the base B takes a proton from water, $\\mathrm{B + H_2O \\rightleftharpoons BH^+ + OH^-}$, carries its Kb, and the dilution law rearranges identically — $[\\mathrm{OH^-}] = \\sqrt{K_b\\,c}$ under the same α-style licence. Ammonia at 0.10 M is the named register: $[\\mathrm{OH^-}] = \\sqrt{1.8 \\times 10^{-5} \\times 0.10} = \\sqrt{1.8 \\times 10^{-6}} = 1.34 \\times 10^{-3}$ M, pOH = 2.872, pH = 11.128. Notice the symmetry with the acid ladder: the same four-beat rhythm, the same licence check, one letter swapped — and the result seated at the far end of the thermometer from its acid cousin. The see-saw’s lock then prices the pair’s other half: pKa(NH₄⁺) = 14 − 4.745 = 9.252, which is where the buffer lesson will pick the family up.' },
    { kind: 'para', text: 'A second symmetry completes the base census: the extreme-dilute corner has a base side too. Dilute sodium hydroxide to 1 × 10⁻⁸ M and the naive census claims pH 6.0 — acidic, from a base! — by exactly the error class the acid side committed: the census dropped water’s own 10⁻⁷ M hydroxide voice. The correction is the same quadratic with OH⁻ in the lead role: $[\\mathrm{OH^-}] = \\frac{c + \\sqrt{c^2 + 4K_w}}{2} = 1.05 \\times 10^{-7}$ M, pOH = 6.979, pH = 7.021 — barely basic, overwhelmingly water, and never acidic. The neutrality line is uncrossable from BOTH sides: dilution approaches 7 from the direction the solute comes from and stops there. The corner of the map is symmetric, the correction is symmetric, and the physics is one sentence: water’s own ions dominate wherever the solute’s census falls below 10⁻⁷ M, whatever the solute’s sign.' },
    { kind: 'callout', tone: 'historical', title: 'Sørensen’s aquarium problem', text: 'The pH notation was born outside pure chemistry: S. P. L. Sørensen, director of the Carlsberg Laboratory’s chemical department in Copenhagen, introduced it in 1909 while chasing a practical problem — how acidity controlled enzyme behaviour in brewing and aquarium water. His logarithmic scale replaced the unwieldy 0.0000001 M style of quoting hydrogen-ion concentrations, and the colorimetric indicator series that the photograph’s vials descend from was his calibration kit. The electrode meter arrived two decades later, but Sørensen’s core move — quote the LOGARITHM, read the band, name the family — is exactly the reading habit this lesson teaches.' },
    { kind: 'heading', text: 'The Extreme-Dilute Register: When Water Outvotes the Acid' },
    { kind: 'para', text: 'Now the surprise the lesson promised. Dilute hydrochloric acid to 1 × 10⁻⁸ M — a billion-fold thinner than the strong register — and apply the naive census route: [H⁺] = 1 × 10⁻⁸, pH = 8.0. The answer is WRONG, and not subtly: pH 8.0 is BASIC, and no amount of hydrochloric acid in water makes the solution basic. The error is the census itself — the naive route counted only the acid’s protons and forgot that water carries its OWN hydrogen-ion census, 1 × 10⁻⁷ M from auto-ionization, ten times LARGER than the acid’s contribution at this dilution. The flask’s hydrogen-ion concentration is the sum of two sources, acid and water, and at ordinary concentrations the acid outvotes the water a million-fold; at 10⁻⁸ M the vote flips and the water runs the flask.' },
    { kind: 'para', text: 'The honest bookkeeping writes both sources into one ledger. Charge conservation ties the two: the solution must carry [H⁺] = c + [OH⁻] — the acid’s contribution c plus water’s hydroxide census — and Kw ties [H⁺][OH⁻] = 10⁻¹⁴. Substituting gives the quadratic in [H⁺]: $[\\mathrm{H^+}]^2 - c\\,[\\mathrm{H^+}] - K_w = 0$, whose positive root is the working formula $[\\mathrm{H^+}] = \\frac{c + \\sqrt{c^2 + 4K_w}}{2}$. At c = 10⁻⁸: the discriminant is $\\sqrt{10^{-16} + 4 \\times 10^{-14}} = \\sqrt{4.01 \\times 10^{-14}} = 2.00025 \\times 10^{-7}$, so $[\\mathrm{H^+}] = (10^{-8} + 2.00025 \\times 10^{-7})/2 = 1.05 \\times 10^{-7}$ M. The pH reads −log(1.05 × 10⁻⁷) = 6.979 — barely acid, overwhelmingly water-flavoured, and never basic. The acid DID contribute: the pH sits below 7 by 0.021 units, exactly the acid’s ten-percent voice in a census water dominates.' },
    { kind: 'figure', caption: 'the extreme-dilute crossing: the naive pH 8.0 answer marked wrong beside the crossed-circle chip (never through the text), the water-corrected truth at 6.979, and the census ladder that prices who runs the flask.', svg: fphysP(640, 420, 'Extreme dilute register showing naive pH 8 answer crossed out beside water corrected truth 6.979 with census ladder', [
      ppTxt(320, 28, '1 × 10⁻⁸ M HCl: who runs the flask?', 15, fpP.ink, 'middle', '700'),
      ppBox(80, 70, 200, 60, fpP.panel2, fpP.amber),
      ppCircle(96, 88, 9, fpP.white, fpP.amber, 2.2),
      ppLine(90, 82, 102, 94, fpP.amber, 2),
      ppLine(90, 94, 102, 82, fpP.amber, 2),
      ppTxt(112, 92, 'naive census', 12, fpP.amber, 'start', '700'),
      ppTxt(180, 114, 'pH = −log(10⁻⁸) = 8.0 — BASIC?!', 13, fpP.amber),
      ppTxt(180, 136, 'wrong: the acid never makes water basic', 12, fpP.red),
      ppArrow(320, 100, 320, 160, fpP.red, 2),
      ppBox(80, 170, 200, 60, fpP.panel, fpP.teal),
      ppTxt(180, 192, 'the water correction', 12.5, fpP.tealInk, 'start', '700'),
      ppTxt(180, 214, '[H⁺] = (c + √(c² + 4Kw))/2', 13, fpP.tealInk),
      ppTxt(180, 236, '= 1.05 × 10⁻⁷ M', 13, fpP.ink, 'start', '700'),
      ppBox(360, 170, 210, 60, fpP.white, fpP.green),
      ppTxt(465, 192, 'pH = −log(1.05 × 10⁻⁷) = 6.979', 13, fpP.green, 'middle', '700'),
      ppTxt(465, 214, 'acid-tinged water — never basic', 12, fpP.ink, 'middle'),
      ppLine(370, 320, 570, 320, fpP.ink, 1.6),
      ppTxt(470, 300, 'the two-source census', 12.5, fpP.ink, 'middle', '700'),
      ppBox(380, 330, 70, 26, fpP.panel2, fpP.amber),
      ppTxt(415, 348, 'acid 10⁻⁸', 11.5, fpP.amber, 'middle', '700'),
      ppBox(460, 330, 100, 26, fpP.panel, fpP.teal),
      ppTxt(510, 348, 'water 10⁻⁷', 11.5, fpP.tealInk, 'middle', '700'),
      ppTxt(470, 378, 'water outvotes the acid ten to one —', 12.5, fpP.tealInk, 'middle'),
      ppTxt(470, 398, 'the flask is water’s, acid-tinged', 12.5, fpP.tealInk, 'middle'),
      ppTxt(185, 388, 'pH 8.0 claimed; pH 6.979 true — a 1.02-unit correction', 12.5, fpP.ink, 'middle'),
    ]) },
    { kind: 'para', text: 'Figure 4 tells the whole story in one frame. The naive branch claims pH 8.0 — and the crossed-circle chip sits BESIDE the claim, marking the verdict without defacing the text. The corrected branch carries the quadratic and its 1.05 × 10⁻⁷ census, landing at pH 6.979. The bottom-right ledger shows why: a 10⁻⁸ M acid chip beside a 10⁻⁷ M water chip — the water outvotes the acid ten to one, so the flask’s hydrogen-ion census is 1.1 parts acid-voice in a 10-part water choir, rounded to 1.05 × 10⁻⁷. The pH moves 1.02 units from the naive answer, and the direction of the correction is the whole physics: DOWN toward acid, never up toward base. This register is also the honest face of a general rule: the water correction matters whenever c approaches 10⁻⁷ M — at 10⁻⁶ M the naive answer is wrong by 0.5 pH units, at 10⁻⁵ by only 0.05. The correction has a corner of the map, and the corner is precisely the extreme-dilute register.' },
    { kind: 'callout', tone: 'warn', title: 'Dilution cannot cross the neutrality line', text: 'The general law the register teaches: diluting ANY acid approaches pH 7 from below and never crosses it; diluting any base approaches 7 from above. The naive census route violates this for c < 10⁻⁶ M because it drops water’s own 10⁻⁷ M hydrogen-ion census — a term that dominates exactly where the naive answer fails. If an examination answer puts a diluted acid on the basic side of 7, the water correction is missing; write the quadratic, take the positive root, and the physics repairs itself. The acid’s voice never flips sign — it only fades.' },
    { kind: 'table', caption: 'The family census: every register this lesson prices, with its machinery and its pH seat', head: ['Register', 'Machinery needed', 'pH'], rows: [['0.01 M HCl (strong acid)', 'mole census only', '2.000'], ['acetic 0.10 M (weak acid)', '√(Ka·c) + licence check', '2.880'], ['1 × 10⁻⁸ M HCl (extreme dilute)', 'water-correction quadratic', '6.979'], ['pure water', 'Kw auto-ionization', '7.000'], ['NH₄⁺/NH₃ pair at equal ratio', 'pKa(NH₄⁺) = 9.252', '9.25 (preview)'], ['0.01 M NaOH (strong base)', 'census + pOH subtraction', '12.000']] },
    { kind: 'example', title: 'The extreme-dilute register, end to end', steps: ['Charge the flask: c = 1 × 10⁻⁸ M HCl; the naive census would say pH 8.0 — flagged wrong before any arithmetic.', 'Write both sources: charge conservation $[\\mathrm{H^+}] = c + [\\mathrm{OH^-}]$ with Kw = 10⁻¹⁴ gives $[\\mathrm{H^+}]^2 - c[\\mathrm{H^+}] - K_w = 0$.', 'Solve: $[\\mathrm{H^+}] = \\frac{10^{-8} + \\sqrt{10^{-16} + 4 \\times 10^{-14}}}{2} = \\frac{10^{-8} + 2.00025 \\times 10^{-7}}{2} = 1.05 \\times 10^{-7}$ M.', 'Read: pH = −log(1.05 × 10⁻⁷) = 6.979 — below 7, acid-tinged, and the acid’s contribution is the 5% above the pure-water 10⁻⁷.', 'Audit the spine: pOH = 14 − 6.979 = 7.021, [OH⁻] = 9.52 × 10⁻⁸ — the hydroxide survives too; both ions barely move off their water seats.'] },
    { kind: 'derivation', title: 'The water-correction quadratic, derived from two laws', statement: 'Charge conservation and the water constant together force the hydrogen-ion census of a dilute strong acid to [H⁺] = (c + √(c² + 4Kw))/2.', steps: [{ label: 'Write charge conservation', explanation: 'The solution’s positive charge is the hydrogen-ion census [H⁺]; the negative charge is the acid’s anion at concentration c plus water’s hydroxide [OH⁻]. Electroneutrality demands the two balance:', formula: '[H^+] = c + [OH^-]' }, { label: 'Impose the water constant', explanation: 'The hydroxide census is not free — it obeys Kw = [H⁺][OH⁻] = 10⁻¹⁴ at 298.15 K. Solve it for [OH⁻] and substitute into the conservation line:', formula: '[H^+] = c + \\frac{K_w}{[H^+]}' }, { label: 'Clear the fraction', explanation: 'Multiply through by [H⁺] and collect: the census satisfies its own quadratic, with the acid concentration c entering as the linear coefficient and Kw as the constant term.', formula: '[H^+]^2 - c\\,[H^+] - K_w = 0' }, { label: 'Take the positive root', explanation: 'The quadratic formula gives two roots; the negative one describes a negative ion census and is rejected on physical grounds. What survives is the working formula the extreme-dilute register runs on:', formula: '[H^+] = \\frac{c + \\sqrt{c^2 + 4K_w}}{2}' }, { label: 'Check the limits', explanation: 'At ordinary c (say 10⁻² M) the root collapses to c itself — the census route — because c² drowns 4Kw. At c = 0 it returns √Kw = 10⁻⁷, the pure-water seat. The formula interpolates smoothly between the two families the lesson mapped separately.', formula: '' }], result: '[H⁺] = (c + √(c² + 4Kw))/2 — one formula that is the strong census at large c and the water seat at c = 0' },
    { kind: 'para', text: 'The derivation’s limit check deserves its own paragraph, because it shows the two families were never separate machinery at all. Push c upward — c = 0.01, say — and the square-root term collapses: c² = 10⁻⁴ against 4Kw = 4 × 10⁻¹⁴, a ten-billion-fold dominance, so the root returns c to fifteen decimal places and the strong register’s census is recovered exactly. Push c to zero and the formula returns √Kw = 10⁻⁷ — the pure-water seat, pH 7.000. The extreme-dilute register is not a third family with new machinery; it is the SAME physics observed where the two limiting cases trade dominance, and the quadratic is the single law that covers the whole continuum. Every family boundary on the pH map is soft in this sense — the machinery changes as the arithmetic’s dominant terms change, but the underlying charge-and-Kw physics never does.' },
    { kind: 'heading', text: 'The Ammonium Register and the Road to the Buffers' },
    { kind: 'para', text: 'One family previews the next lesson because it breaks the single-species pattern: the ammonium register. Dissolve an ammonium salt and the NH₄⁺ ion is itself a weak ACID — the conjugate partner of ammonia — with Ka = 5.6 × 10⁻¹⁰ from the named register. A 0.10 M ammonium solution therefore prices by the weak-acid ladder: $[\\mathrm{H_3O^+}] = \\sqrt{5.6 \\times 10^{-10} \\times 0.10} = \\sqrt{5.6 \\times 10^{-11}} = 7.48 \\times 10^{-6}$ M, pH = 5.126 — mildly acidic, exactly as a weak-acid cation must be. The salt-hydrolysis lesson later in this chapter takes this register as its named example and prices the full family of salt solutions; here it serves as the ladder’s proof that the machinery carries to ions as well as molecules — ANY species that can hand a proton to water, whatever its address on the periodic table, runs on the same four-beat rhythm.' },
    { kind: 'para', text: 'The ammonium register also seats the see-saw’s most famous pair. Ammonia itself is a weak base with Kb = 1.8 × 10⁻⁵; the lock converts: pKb = 4.745, so pKa(NH₄⁺) = 14 − 4.745 = 9.252. When a solution holds BOTH partners at comparable concentrations — ammonium and ammonia together — the pH settles near the pair’s pKa, at 9.25 for the equal-ratio case. That two-partner solution is the definition of a BUFFER, and the Henderson craft that prices it is the next lesson’s entire business. The pH thermometer of Figure 2 seated the register at 9.25 in advance; now the seating is earned: the pKa came from the lock, the lock came from Kw, and the whole chain hangs from the water constant this lesson opened with. Every family address on the strip traces back to pKw = 14 — which is why the spine, not any single register, is the lesson’s true protagonist.' },
    { kind: 'para', text: 'One practical register belongs in the survey, because it is how the pH numbers get MEASURED rather than computed. The glass-electrode meter reads the hydrogen-ion activity directly through the voltage across a thin glass membrane — a Nernst-type response of 59.16 millivolts per pH unit at 298.15 K — and calibrates against buffers of known pH before each bench session. The meter reports the ACTIVITY, not the bare concentration, which at these dilute registers differ by a few percent; the distinction is the same activity refinement the quotient lesson’s prerequisite chain flagged, and at every ionic strength this chapter’s registers carry, the two readings agree to the decimals the exercises quote. What the meter cannot do is choose the family for you: pH 2.880 reads identically whether it came from acetic acid, from formic acid, or from some mixture — the family attribution is always the arithmetic’s job, and this lesson’s map is what makes that attribution honest.' },
    { kind: 'para', text: 'The polybasic preview belongs here too, because it extends the ladder in a direction the chapter visits later. An acid with TWO ionizable protons — the carbonate family is the named case — prices its first proton by the usual ladder with Ka1, and its second proton under a second constant Ka2 that is always the smaller. For the hydrogen-ion census at honest dilution, the FIRST step’s output dominates so thoroughly that the pH is priced by $\\sqrt{K_{a1}\\,c}$ alone, the second stage contributing a correction buried under the first — the pattern the polybasic lesson will price exactly. The point to bank now: the weak-acid ladder is not one formula but a TEMPLATE, applied once per ionizable proton with its own constant, and the strongest hand-off always speaks loudest in the census. Every family on the pH map — monobasic, polybasic, cation-acid like ammonium — runs on that one template with its constants slotted in.' },
    { kind: 'para', text: 'The survey closes where it opened, on the map. Five families now hold named addresses: the strong registers at the strip’s ends, priced by census; the weak-acid family in the 2-to-4 band, priced by √(Ka·c) under licence; the extreme-dilute corner just left of 7, priced by the water-correction quadratic; the pure-water seat at 7.000, priced by Kw itself; and the two-partner buffer family at 4.74 and 9.25, whose pricing is the next lesson’s promise. The machinery differed family to family, but the spine held everywhere: pH + pOH = 14, Ka × Kb = 10⁻¹⁴, and the acid-never-crosses-neutrality law at the dilute corner. One identity, one see-saw, one correction — and the whole 0-14 strip is negotiable arithmetic.' },
    { kind: 'callout', tone: 'insight', title: 'The three traps this map kills', text: 'Trap one — confusing strength with concentration: 0.10 M acetic (pH 2.880) is WEAKER on the strip than 0.01 M HCl (pH 2.000) despite ten times the concentration; strength is the constant, concentration is the preparation. Trap two — reading pKa as a pH: pKa 4.759 seats the ACID on the conjugate strip; the 0.10 M solution’s pH is 2.880, and the two numbers differ by two units and by meaning. Trap three — carrying the census route past its boundary: the moment c nears 10⁻⁷ M, water’s own ions enter the ledger, and the quadratic — not the census — owns the answer. The map’s whole discipline is knowing which machinery a band demands before computing anything.' },
    { kind: 'para', text: 'A final word on mixtures, because the bench rarely hands over pure families. When a solution holds TWO acid sources — say a little acetic acid and a little HCl — the hydrogen-ion census is shared, and the STRONG source sets the tone: the HCl’s full census dominates the strip, while the weak acid’s contribution is compressed by the common hydrogen-ion seat (its ionization is suppressed exactly as the quotient logic of the earlier chapters predicts, since the mass-action ratio must hold with a larger [H₃O⁺] already present). The honest rule of thumb for this chapter’s registers: price the strong source first; add the weak source only if its √(Ka·c) estimate is not negligible against the strong census. The same suppression logic will reappear under the name “common ion” when the solubility lesson prices salts into ionic media — the pH map and the solubility map run on the same equilibrium machinery, and the habits built here are the ones that lesson will spend.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'The pH of 0.01 M NaOH at 298.15 K is —',
        options: ['2.000 — the strong base pays its full census', '12.000 — pOH 2 from the census, then pH = 14 − 2', '7.000 — NaOH is neutral like water', '10.000 — the hydroxide census halved'],
        answer: 1,
        explain: 'The strong register runs on the census: 0.01 M NaOH delivers [OH⁻] = 10⁻² M, so pOH = 2.000 and the spine hands over pH = 14 − 2 = 12.000. Option A misreads the hydroxide census as a pH, C forgets the base entirely, and D halves the census for no stoichiometric reason — NaOH pays one hydroxide per formula unit.' },
      { q: 'The pH of 1 × 10⁻⁸ M HCl, computed honestly, is —',
        options: ['8.000 — the naive census of the acid alone', '7.000 — so dilute the acid does nothing', '6.999 — the acid’s voice at full strength', '6.979 — the water-corrected census, (c + √(c² + 4Kw))/2 = 1.05 × 10⁻⁷'],
        answer: 3,
        explain: 'At c = 10⁻⁸ M the water’s own 10⁻⁷ M hydrogen-ion census outvotes the acid ten to one, so the honest quadratic gives [H⁺] = (10⁻⁸ + √(10⁻¹⁶ + 4×10⁻¹⁴))/2 = 1.05 × 10⁻⁷ M and pH = 6.979. The naive 8.0 is wrong because it drops the water term — and no acid makes water basic, which is the tell that 8.0 cannot be right.' },
      { q: 'The conjugate lock: given Ka(CH₃COOH) = 1.74 × 10⁻⁵, what is Kb(CH₃COO⁻) at 298.15 K?',
        options: ['1.74 × 10⁻⁵ — the pair shares one constant', '1.74 × 10⁻⁹ — the constant divided by 10⁴', '5.75 × 10⁻⁴ — pKb added instead of subtracted', '5.75 × 10⁻¹⁰ — from pKb = 14 − 4.759'],
        answer: 3,
        explain: 'pKa = −log(1.74 × 10⁻⁵) = 4.759; the lock pKa + pKb = 14 gives pKb = 9.241, and 10⁻⁹·²⁴¹ = 5.75 × 10⁻¹⁰. A conjugate pair shares ONE equilibrium, not one constant — Ka × Kb is pinned at Kw = 10⁻¹⁴, so the partner’s strength is always one subtraction away.' },
      { q: 'The see-saw: which is the stronger BASE, F⁻ or CN⁻, and why?',
        options: ['CN⁻ — its parent acid HCN is the weaker, so the partner base is stronger (Kb 2.08 × 10⁻⁶ vs 1.47 × 10⁻¹¹)', 'F⁻ — fluoride is the ion of the stronger parent acid', 'they tie — both are halide-family ions with equal basicity', 'neither — anions of acids are always neutral in water'],
        answer: 0,
        explain: 'Strength travels in opposite directions across a conjugate pair: the weaker the acid, the stronger its partner base. HCN (Ka 4.8 × 10⁻⁹ in the problem-6.43 register) is far weaker than HF (6.8 × 10⁻⁴), so CN⁻ (Kb 2.08 × 10⁻⁶) outbases F⁻ (1.47 × 10⁻¹¹) by five orders of magnitude. The comparison needs no computation — flip the see-saw.' },
      { q: 'The pH of 0.10 M acetic acid (Ka = 1.74 × 10⁻⁵) via the licensed ladder is —',
        options: ['2.880 — from [H₃O⁺] = √(Ka·c) = 1.32 × 10⁻³ M', '4.759 — the pKa itself, read as a pH', '3.760 — half the pKa, because the acid is half-strong', '1.000 — the full census of a strong acid'],
        answer: 0,
        explain: 'The weak-acid ladder runs [H₃O⁺] = √(Ka·c) = √(1.74 × 10⁻⁵ × 0.10) = √(1.74 × 10⁻⁶) = 1.32 × 10⁻³ M, pH = −log(1.32 × 10⁻³) = 2.880, with the licence check passing (α = 0.0132, error 0.66%). The pKa 4.759 is the acid’s strength seat on the conjugate strip, not this solution’s pH.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Price the strong registers: the pH of 0.005 M HCl, and the pH of 0.002 M Ba(OH)₂ (which pays two hydroxides per formula).',
          solution: ['Split: 0.005 M HCl → [H₃O⁺] = 5 × 10⁻³ M (census, no constant).', 'pH = −log(5 × 10⁻³) = 3 − log 5 = 3 − 0.699 = 2.301.', 'Barium hydroxide pays TWO hydroxides: [OH⁻] = 2 × 0.002 = 4 × 10⁻³ M.', 'pOH = −log(4 × 10⁻³) = 2.398; the spine converts: pH = 14 − 2.398 = 11.602.'],
          answer: 'pH 2.301 (the acid); pH 11.602 (the base — the two-hydroxide census is the trap)' },
        { q: 'Convert down the lock: given pKa(HF) = 3.456 (Table 6.6), find pKb and Kb of F⁻; then repeat for CN⁻ using the problem-6.43 register Ka(HCN) = 4.8 × 10⁻⁹.',
          solution: ['Fluoride: pKb = 14 − 3.456 = 10.544; Kb = 10⁻¹⁰·⁵⁴⁴ = 2.86 × 10⁻¹¹ in the Table-6.6 register.', 'The problem-6.43 register quotes Ka(HF) = 6.8 × 10⁻⁴ directly: Kb(F⁻) = 10⁻¹⁴/6.8 × 10⁻⁴ = 1.47 × 10⁻¹¹.', 'Cyanide: pKa = −log(4.8 × 10⁻⁹) = 8.319; pKb = 14 − 8.319 = 5.681; Kb = 2.08 × 10⁻⁶.', 'Compare: cyanide outbases fluoride by three orders of magnitude — the see-saw of the weaker parent acid.'],
          answer: 'pKb(F⁻) = 10.544; Kb(CN⁻) = 2.08 × 10⁻⁶ — cyanide is the stronger base' },
      ] },
      { level: 'L3', questions: [
        { q: 'Walk the weak-acid ladder for formic acid (Ka = 1.8 × 10⁻⁴) at 0.01 M: the hydrogen-ion census, the pH, the licence check, and the honest verdict on the shortcut.',
          solution: ['Estimate: $[\\mathrm{H_3O^+}] = \\sqrt{K_a c} = \\sqrt{1.8 \\times 10^{-4} \\times 0.01} = \\sqrt{1.8 \\times 10^{-6}} = 1.342 \\times 10^{-3}$ M.', 'pH = −log(1.342 × 10⁻³) = 2.872.', 'Licence: α = √(Ka/c) = √(1.8 × 10⁻²) = 0.1342 — past the 0.05 line; the shortcut is NOT licensed.', 'The quadratic corrects: α² + 0.018α − 0.018 = 0 gives α = 0.1250, [H₃O⁺] = 1.25 × 10⁻³ M, pH = 2.903.', 'Verdict: the shortcut overshoots by 7.4% here — quote pH 2.903 from the quadratic, or state the licence failure and correct it.'],
          answer: 'pH = 2.903 (quadratic; the shortcut’s 2.872 is unlicensed at α = 0.125)' },
        { q: 'The extreme-dilute ladder: compute the honest pH of 1 × 10⁻⁶ M HCl and of 1 × 10⁻⁵ M HCl using the water-correction quadratic, and state at which register the correction stops mattering.',
          solution: ['At c = 10⁻⁶: [H⁺] = (10⁻⁶ + √(10⁻¹² + 4 × 10⁻¹⁴))/2 = (10⁻⁶ + 1.0198 × 10⁻⁶)/2 = 1.0099 × 10⁻⁶ M.', 'pH = −log(1.0099 × 10⁻⁶) = 5.996 — the naive 6.000 is off by 0.004, small but real.', 'At c = 10⁻⁵: [H⁺] = (10⁻⁵ + √(10⁻¹⁰ + 4 × 10⁻¹⁴))/2 = (10⁻⁵ + 1.002 × 10⁻⁵)/2 = 1.001 × 10⁻⁵ M.', 'pH = −log(1.001 × 10⁻⁵) = 4.9996 — the naive 5.000 misses by 0.0004.', 'Reading: the correction scales as Kw/c — at 10⁻⁵ M it is a whisper, at 10⁻⁶ a rounding, at 10⁻⁸ the whole answer. The corner of the map is c ≤ 10⁻⁶ M.'],
          answer: 'pH 5.996 at 10⁻⁶ M; pH 4.9996 at 10⁻⁵ M — the correction matters only in the extreme-dilute corner' },
      ] },
      { level: 'L5', questions: [
        { q: 'The full extreme-dilute monster: prove from charge conservation and Kw that the hydrogen-ion census of a dilute strong acid is [H⁺] = (c + √(c² + 4Kw))/2, evaluate it at 1 × 10⁻⁸ M, and show the answer can never cross pH 7 for any c > 0.',
          solution: ['Charge conservation: the solution’s positive charge is [H⁺]; the negative charge is the anion c plus [OH⁻] — so [H⁺] = c + [OH⁻].', 'Substitute Kw: [OH⁻] = Kw/[H⁺], so [H⁺] = c + Kw/[H⁺]; multiply through: [H⁺]² − c[H⁺] − Kw = 0.', 'Quadratic formula (positive root only — the negative root is unphysical): $[\\mathrm{H^+}] = \\frac{c + \\sqrt{c^2 + 4K_w}}{2}$.', 'At c = 10⁻⁸: $[\\mathrm{H^+}] = \\frac{10^{-8} + 2.00025 \\times 10^{-7}}{2} = 1.05 \\times 10^{-7}$ M, pH = 6.979.', 'No crossing: for every c > 0 the root exceeds √Kw = 10⁻⁷ (the c-term adds positive), so [H⁺] > 10⁻⁷ and pH < 7 always — dilution approaches 7 from below and never crosses.'],
          figures: [{ caption: 'the ICE-with-water walk for the 1 × 10⁻⁸ M register — both sources in one ledger, the naive claim crossed beside the text, the honest census at the bottom.', svg: fphysP(640, 330, 'Ledger walk for the 1e-8 molar hydrochloric acid register with water correction and final census', [
            ppTxt(320, 28, 'the two-source ledger: 1 × 10⁻⁸ M HCl', 15, fpP.ink, 'middle', '700'),
            ppBox(70, 58, 240, 54, fpP.panel2, fpP.amber),
            ppCircle(88, 76, 8.5, fpP.white, fpP.amber, 2),
            ppLine(82, 71, 94, 81, fpP.amber, 1.8),
            ppLine(82, 81, 94, 71, fpP.amber, 1.8),
            ppTxt(104, 80, 'naive: [H⁺] = 10⁻⁸', 12, fpP.amber, 'start', '700'),
            ppTxt(190, 102, 'pH 8.0 — drops water’s 10⁻⁷ entirely', 11.5, fpP.red),
            ppBox(70, 130, 240, 54, fpP.panel, fpP.teal),
            ppTxt(190, 152, 'honest: [H⁺] = c + [OH⁻]', 12.5, fpP.tealInk, 'start', '700'),
            ppTxt(190, 174, 'with [H⁺][OH⁻] = 10⁻¹⁴', 12, fpP.ink),
            ppBox(360, 90, 210, 74, fpP.white, fpP.green),
            ppTxt(465, 116, 'the quadratic in [H⁺]', 12.5, fpP.ink, 'middle', '700'),
            ppTxt(465, 140, '[H⁺]² − c[H⁺] − Kw = 0', 13, fpP.tealInk, 'middle'),
            ppTxt(465, 158, 'root: (c + √(c² + 4Kw))/2', 12, fpP.ink, 'middle'),
            ppArrow(320, 180, 320, 220, fpP.mid, 2),
            ppTxt(320, 208, 'evaluate at c = 10⁻⁸', 12, fpP.ink, 'middle'),
            ppBox(120, 230, 400, 56, fpP.panel, fpP.teal),
            ppTxt(320, 254, '[H⁺] = (10⁻⁸ + 2.00025 × 10⁻⁷)/2 = 1.05 × 10⁻⁷ M', 13.5, fpP.tealInk, 'middle', '700'),
            ppTxt(320, 276, 'pH = 6.979 — acid-tinged water, never basic', 12.5, fpP.green, 'middle', '700'),
            ppTxt(320, 314, 'for every c > 0: [H⁺] > 10⁻⁷, so pH < 7 — the line is uncrossable from the acid side', 12, fpP.ink, 'middle'),
          ]) }],
          answer: '[H⁺] = 1.05 × 10⁻⁷ M, pH = 6.979; the pH stays below 7 for every positive concentration' },
        { q: 'The family census monster: a bench holds four unlabelled flasks with these honest pH readings — 2.000, 2.880, 6.979, 12.000. For each, name the family, the machinery that produced the number, and one solution (species + concentration) consistent with the reading, using this lesson’s named registers.',
          solution: ['pH 2.000: the strong-acid register — census machinery; 0.01 M HCl fits exactly ([H₃O⁺] = 10⁻²).', 'pH 2.880: the weak-acid family — √(Ka·c) machinery under licence; 0.10 M acetic (Ka 1.74 × 10⁻⁵) fits: √(1.74 × 10⁻⁶) = 1.32 × 10⁻³.', 'pH 6.979: the extreme-dilute corner — water-correction quadratic; 1 × 10⁻⁸ M HCl fits: (10⁻⁸ + 2.00025 × 10⁻⁷)/2 = 1.05 × 10⁻⁷.', 'pH 12.000: the strong-base register — census plus the spine; 0.01 M NaOH fits: pOH 2.000, pH 12.000.', 'The reading habit: machinery follows family, family follows the pH band — and no two families share an address on this lesson’s strip.'],
          figures: [{ caption: 'the family census map: the four readings seated in their zones across the 0-14 strip, each zone labelled with its machinery.', svg: fphysP(640, 300, 'Family census map seating four pH readings in strong acid weak acid extreme dilute and strong base zones', [
            ppTxt(320, 28, 'the family census map', 15, fpP.ink, 'middle', '700'),
            ppLine(100, 190, 580, 190, fpP.ink, 2),
            ppBox(100, 100, 120, 60, fpP.panel, fpP.red),
            ppTxt(160, 124, 'strong acid', 12.5, fpP.red, 'middle', '700'),
            ppTxt(160, 144, 'census only', 11.5, fpP.ink, 'middle'),
            ppTxt(160, 218, '2.000', 12.5, fpP.red, 'middle', '700'),
            ppBox(230, 100, 120, 60, fpP.panel2, fpP.amber),
            ppTxt(290, 124, 'weak acid', 12.5, fpP.amber, 'middle', '700'),
            ppTxt(290, 144, '√(Ka·c) + licence', 11.5, fpP.ink, 'middle'),
            ppTxt(290, 218, '2.880', 12.5, fpP.amber, 'middle', '700'),
            ppBox(360, 100, 120, 60, fpP.panel, fpP.mid),
            ppTxt(420, 124, 'extreme dilute', 12, fpP.mid, 'middle', '700'),
            ppTxt(420, 144, 'water quadratic', 11.5, fpP.ink, 'middle'),
            ppTxt(420, 218, '6.979', 12.5, fpP.mid, 'middle', '700'),
            ppBox(490, 100, 90, 60, fpP.panel2, fpP.teal),
            ppTxt(535, 124, 'strong base', 12.5, fpP.tealInk, 'middle', '700'),
            ppTxt(535, 144, 'census + spine', 11.5, fpP.ink, 'middle'),
            ppTxt(535, 218, '12.000', 12.5, fpP.tealInk, 'middle', '700'),
            ppTxt(320, 262, 'machinery follows family; family follows the band — the strip’s whole economy in one line', 12, fpP.ink, 'middle'),
          ]) }],
          answer: '2.000 → 0.01 M HCl (census); 2.880 → 0.10 M acetic (√(Ka·c)); 6.979 → 1 × 10⁻⁸ M HCl (water quadratic); 12.000 → 0.01 M NaOH (census + spine)' },
      ] },
    ] },
  ],
}
