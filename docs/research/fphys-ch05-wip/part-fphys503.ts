import type { Lesson } from '../../../src/data/library/types'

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

export const lessonFphysX: Lesson = {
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
      pxTxt(109, 88, 'pH 1 → −0.059 V', 12.5, fpX.amber, 'middle', '700'),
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
