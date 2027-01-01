import type { Block, Lesson } from '../../../types'

// seat 5.1 (md501), ENG RUN 59 — machine-design ch.5, lesson 'The Shaft Design Equation'.
// Orchestrator direct-write on the banked spec (spec-md501.md) after the swarm wave died
// empty (the degraded-gateway law, twelfth cycle — the direct-write fallback behind every
// seat, per the RUN 50-58 precedent). Born ELI5 (amendment 17): the voice of
// docs/project/ELI5_PEDAGOGY.md carries the whole seat — tiny sentences, home-first
// analogies, name-and-gloss, warm coach — while every formal anchor and every Cengage
// solution staircase stays (Sol. inline, Now,/So,/Hence, ∴ terminal line, no step numbers).
// REGISTER M21 (the shaft design equation, all OUR declared numbers):
//   OUR countershaft: M_a 300000 N.mm alternating (fully reversed on a rotating shaft),
//   T_m 200000 N.mm steady. S_ut 700, S_y = 0.8*700 = 560 EXACT; Se' = 350 EXACT;
//   ka = 4.51*700 to the power -0.265 = 0.794741 (the ch.3 machined register); ke 0.897, kc 1.
//   Kf 1.5 / Kfs 1.4 declared (the concentration priced; the end-milled keyway band
//   Kt 2.0-2.14 with q ~0.75 named here and priced in 5.2); n_f = 2 declared.
//   sigma_a = 32*Kf*M_a/(pi*d³), tau_m = 16*Kfs*T_m/(pi*d³);
//   A = 2*Kf*M_a = 900000 EXACT (Ta = 0); B = sqrt(3)*Kfs*T_m = 484974.226119.
//   THE ITERATION WALK: kb0 0.85 -> Se1 212.082568 -> d1 Goodman 36.909512 / ASME-elliptic
//   35.334530 (GOODMAN GOVERNS); kb1 0.842826 -> Se2 210.292574 -> d2 36.999319;
//   kb2 0.842607 -> Se3 210.237898 -> d3 37.002079 converged (drift < 0.001 percent;
//   ASME at convergence 35.433483). LADDER: round UP to 40; kb(40) 0.835605,
//   Se(40) 208.491001, n shipped 2.508481. MARGINS at 40: sigma_a 71.619724,
//   tau_m 22.281692, sigma_m(vm) 38.593023, sigma'max 96.864999, n_y 5.781242;
//   quick-conservative sigma_a + sigma_m = 110.212747 -> n 5.081082.
//   ENGINE TRUTH (never shipped): the four loci reproduce the corroborated university
//   walk at its own rounding — Goodman 1.62 / Gerber 1.86 / elliptic 1.87 / Soderberg
//   1.55 (the notes print 1.62/1.87/1.88/1.56).
// The real-book map: Shigley ch.7 'Shafts and Shaft Components' (10th ed) / ch.18
//   'Shafts and Axles' (8th ed) + ch.16 couplings; Childs 7.1-7.4; Khurmi & Gupta the
//   shafts-keys-couplings unit (section TITLES only, no book numbers reproduced).
// All numbers ride scripts/pin_check_md5.py (92/92 green at engine truth).
// STUDY-NEVER-REPRODUCE absolute: the registers, the exposition and every drawing are
// OURS; no book figure or book example appears here.

// ------------------------------------------------------------------
// helper family mdQ — palette c812, font f812 (seat 5.1 only)
// ------------------------------------------------------------------
const c812 = { ink: '#1f2937', mid: '#6b7280', teal: '#0f766e', tealInk: '#275d59', amber: '#92400e', rust: '#9a3412', red: '#b91c1c', green: '#15803d', panel: '#e8ece7', sep: '#94a3b8', white: '#ffffff', cream: '#f7fafc' }
const f812 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mdQSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + label + '">' + (Array.isArray(body) ? body.join('') : body) + '</svg>'
const mdQTxt = (x: number, y: number, s: string, size = 13, color = c812.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f812 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '">' + s + '</text>'
const mdQLine = (x1: number, y1: number, x2: number, y2: number, color = c812.ink, w = 2.5, dash = ''): string =>
  '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdQCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c812.ink, sw = 1.8, dash = ''): string =>
  '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdQDot = (x: number, y: number, color = c812.ink, r = 4): string =>
  '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + color + '"/>'
const mdQArrow = (x1: number, y1: number, x2: number, y2: number, color = c812.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = (x2 - ah * Math.cos(ang - 0.42)) + ',' + (y2 - ah * Math.sin(ang - 0.42))
  const p3 = (x2 - ah * Math.cos(ang + 0.42)) + ',' + (y2 - ah * Math.sin(ang + 0.42))
  return mdQLine(x1, y1, x2, y2, color, w) + '<polygon points="' + x2 + ',' + y2 + ' ' + p2 + ' ' + p3 + '" fill="' + color + '"/>'
}
const mdQHalo = (x: number, y: number, s: string, size = 13, color = c812.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f812 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">' + s + '</text>'
const mdQPoly = (pts: [number, number][], color = c812.ink, w = 2.5, fill = 'none', dash = ''): string =>
  '<polyline points="' + pts.map((p) => p[0] + ',' + p[1]).join(' ') + '" fill="' + fill + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdQRect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c812.ink, sw = 1.6, rx = 0, dash = ''): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (rx ? ' rx="' + rx + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdQPill = (cx: number, cy: number, s: string, size = 11.5, color = c812.ink): string => {
  const wHalf = s.length * 3.6 + 12
  return mdQRect(cx - wHalf, cy - 11, 2 * wHalf, 22, c812.panel, c812.sep, 1.2, 11) + mdQTxt(cx, cy + 4, s, size, color, 'middle', '600')
}

// ------------------------------------------------------------------
// body figures (seat 5.1)
// ------------------------------------------------------------------
function mdQF1(): string {
  const g: string[] = []
  // the power path: motor pulley -> countershaft (gear C in, gear D out) -> the line
  g.push(mdQRect(30, 150, 110, 60, c812.cream, c812.sep, 1.6, 6))
  g.push(mdQTxt(85, 175, 'motor', 12, c812.ink))
  g.push(mdQTxt(85, 192, 'pulley', 11, c812.mid))
  g.push(mdQLine(40, 210, 130, 210, c812.sep, 2))
  g.push(mdQCirc(210, 120, 34, c812.panel, c812.teal, 2.2))
  g.push(mdQTxt(210, 74, 'C', 14, c812.tealInk, 'middle', '700'))
  g.push(mdQTxt(210, 168, 'in', 10.5, c812.mid))
  g.push(mdQCirc(210, 120, 12, c812.white, c812.sep, 1.4))
  g.push(mdQCirc(360, 120, 42, c812.panel, c812.rust, 2.2))
  g.push(mdQTxt(360, 120, 'D', 15, c812.rust, 'middle', '700'))
  g.push(mdQTxt(360, 138, 'out', 10.5, c812.mid))
  g.push(mdQLine(320, 80, 320, 160, c812.sep, 1.4, '4 3'))
  g.push(mdQTxt(320, 70, 'the countershaft', 11.5, c812.ink))
  g.push(mdQLine(140, 172, 176, 140, c812.ink, 2.2))
  g.push(mdQArrow(280, 120, 318, 120, c812.amber, 2.4))
  g.push(mdQTxt(285, 98, 'T_m flows', 10.5, c812.amber))
  g.push(mdQRect(440, 60, 130, 120, 'none', c812.sep, 1.4, 6))
  g.push(mdQTxt(505, 84, 'one element, at gear C:', 10.5, c812.ink))
  g.push(mdQTxt(505, 104, 'bend M_a = 300,000 N·mm', 10.5, c812.teal))
  g.push(mdQTxt(505, 124, 'twist T_m = 200,000 N·mm', 10.5, c812.rust))
  g.push(mdQTxt(505, 148, 'both at once, every turn', 10.5, c812.mid))
  g.push(mdQTxt(505, 168, 'the spine carries two jobs', 10, c812.mid))
  return mdQSvg(600, 240, 'The power path: a motor drives the countershaft through gear C, gear D takes the power out, and one element under gear C carries bending and torque at the same time', g.join(''))
}

function mdQF2(): string {
  const g: string[] = []
  // the element window: bending flips every half turn, torque holds steady
  g.push(mdQRect(40, 40, 240, 150, c812.cream, c812.sep, 1.5, 8))
  g.push(mdQTxt(160, 66, 'bending: fully reversed', 12, c812.teal, 'middle', '700'))
  const pts: [number, number][] = []
  for (let i = 0; i <= 60; i++) {
    const x = 60 + i * 3.2
    const y = 135 - 42 * Math.sin((i / 60) * 4 * Math.PI)
    pts.push([x, y])
  }
  g.push(mdQPoly(pts, c812.teal, 2.4))
  g.push(mdQLine(60, 135, 252, 135, c812.sep, 1.2, '3 3'))
  g.push(mdQTxt(52, 88, '+M_a', 10.5, c812.tealInk, 'start'))
  g.push(mdQTxt(64, 160, '−M_a', 10.5, c812.tealInk, 'start'))
  g.push(mdQTxt(160, 206, 'top grain becomes bottom grain each half turn', 10, c812.mid))
  g.push(mdQRect(330, 40, 240, 150, c812.cream, c812.sep, 1.5, 8))
  g.push(mdQTxt(450, 66, 'torque: steady, one way', 12, c812.rust, 'middle', '700'))
  g.push(mdQLine(350, 115, 550, 115, c812.rust, 3))
  g.push(mdQTxt(450, 104, 'T_m constant', 11, c812.rust))
  g.push(mdQArrow(450, 130, 540, 130, c812.rust, 1.8))
  g.push(mdQTxt(450, 152, 'power flows one direction', 10, c812.mid))
  g.push(mdQTxt(450, 206, 'the twist never flips — a standing load', 10, c812.mid))
  g.push(mdQTxt(320, 225, 'the equation must price BOTH at once', 11.5, c812.ink, 'middle', '700'))
  return mdQSvg(600, 250, 'Bending on a rotating shaft is fully reversed while the torque stays steady: the two loads share one element and must be priced together', g.join(''))
}

export const lessonMd501: Lesson = {
  id: 'md-shaft-design-equation',
  number: '5.1',
  title: 'The Shaft Design Equation',
  concepts: ['shaft design', 'combined bending and torsion', 'distortion energy', 'DE-Goodman', 'ASME elliptic', 'shock and fatigue factors', 'size factor iteration', 'critical speed'],
  prerequisites: ['md-eccentric-weld-groups'],
  sources: ['eng-md-ch5-shigley-shafts', 'eng-md-ch5-childs-shafts', 'eng-md-ch5-khurmi-shafts', 'eng-md-ch5-gate-lines'],
  blocks: [
    { kind: 'heading', text: 'A rolling pin bent and twisted at once' },
    { kind: 'para', text: 'Chapters 3 and 4 taught the alphabet and the joints. Chapter 5 turns to the SPINE: the shaft, the rotating member every gear, pulley and wheel sits on. A shaft is a rotating part that carries power; an AXLE is its quiet cousin that carries no twist at all and can be designed as a plain static beam. The shaft is harder, because it carries two hidden squeezes at the same time — it is BENT by the forces the mounted parts push on it, and it is TWISTED by the power flowing through it.' },
    { kind: 'para', text: 'Try the picture a five-year-old already owns. Hold a rolling pin between two hands. Now press down in the middle AND twist the handles at the same time. The wood feels two things at once — a bending squeeze that wants to fold it, and a twisting squeeze that wants to wring it. Neither one alone would snap it quickly; together they gang up, and the wood reports the WORST combination. Designing a shaft is exactly this game with numbers: price both squeezes, combine them honestly, and pick a diameter that survives the worst combination with a chosen margin.' },
    { kind: 'callout', tone: 'definition', title: 'The shaft design equation', text: 'A shaft carrying alternating bending M_a and steady torque T_m is sized by folding both into one equivalent stress and applying a fatigue locus: for DE-Goodman the diameter follows d³ = (16*n_f/pi)*(A/Se + B/S_ut), where A bundles the alternating side (A = sqrt(4*(Kf*M_a)² + 3*(Kfs*T_a)²)), B bundles the mean side (B = sqrt(4*(Kf*M_m)² + 3*(Kfs*T_m)²)), n_f is the design factor, and Kf/Kfs are the fatigue concentration factors for bending and torsion. In five-year-old words: the rolling pin reports ONE worst squeeze made from the bending and the twisting together, and the equation turns that worst squeeze into a diameter.' },
    { kind: 'terms', items: [
      { term: 'shaft', def: 'the rotating member that transmits power — it carries torque AND bending' },
      { term: 'axle', def: 'a non-rotating member that carries no torque — a static beam in disguise' },
      { term: 'alternating bending', def: 'on a rotating shaft the bending flips sign every half turn: the grain on top becomes the grain on the bottom' },
      { term: 'steady torque', def: 'the twist from power flow — it holds one direction while the machine runs' },
      { term: 'design factor n_f', def: 'the margin the designer DEMANDS before the locus is touched — OUR register uses 2 for a keyed shaft' },
      { term: 'critical speed', def: 'the spin rate where deflection runs away — the stiffness gate the strength equation never sees' },
    ] },
    { kind: 'heading', text: 'The layout the equation assumes' },
    { kind: 'para', text: 'The design equation prices ONE diameter at ONE critical element — but a real shaft is a STEPPED object, and the steps are vocabulary worth owning before the arithmetic. Each mounted part is axially located against a SHOULDER: a sudden step up in diameter whose flat ring face pushes against the hub of a gear or the inner ring of a bearing. Shoulders locate parts and carry thrust, but every step edge is also a notch — a stress raiser that the concentration factors Kf and Kfs price. Between the shoulders run the SEATS: the exact-diameter bands where bearings sit (ground to their own tolerance classes), where the keyways are milled for the keys of 5.2, and where the retaining RINGS snap into grooves when a shoulder would waste length. The designer lays this geography out FIRST — which part sits where, which face locates it, which edge carries the thrust — because the layout decides where the critical element is and which notch it wears.' },
    { kind: 'para', text: 'The equation assumes you have already done that honest geography. OUR countershaft tells the story: gear C is located between two shoulders, its torque enters through a keyway, the bearings ride their own ground seats outboard, and the critical element — the one this lesson sizes — sits at the shoulder edge beside the gear, where bending and torque both peak and the notch bites hardest. Different layouts move the peak: a cantilevered pulley overhung beyond the bearing bends its worst section at the bearing shoulder; a between-bearing gear bends its worst at mid-span. The equation is honest exactly where you point it. Point it at the element that carries the worst COMBINATION — then let the iteration, the ladder and the margins of the coming sections price that point.' },
    { kind: 'terms', items: [
      { term: 'shoulder', def: 'the stepped ring face that axially locates a mounted part and carries its thrust — and a priced notch at its edge' },
      { term: 'seat', def: 'the exact-diameter band where a bearing or hub rides, ground to its own tolerance' },
      { term: 'retaining ring', def: 'a snapped-in circlip riding in a groove — axial location where a full shoulder would waste length' },
      { term: 'critical element', def: 'the section carrying the worst combination of bending and torque beside its worst notch — the one the equation is pointed at' },
    ] },
    { kind: 'heading', text: 'One element, two hidden squeezes' },
    { kind: 'para', text: 'OUR register declares a countershaft — the middle shaft of a two-stage drive. A motor pulley feeds power in through gear C; gear D passes it out to the next stage. Look at ONE element on that shaft, right under gear C, and name everything it feels. The gear pushes sideways (the tooth force), and that sideways push BENDS the shaft like a bridge under a truck. The power flowing through the shaft TWISTS it like a screwdriver in a screw. Two squeezes, one element, every single turn.' },
    { kind: 'figure', caption: 'The power path — motor to gear C to gear D, and the one element under C that carries both jobs', svg: mdQF1() },
    { kind: 'para', text: 'Now the detail that makes shafts special, and it hides in the word ROTATING. The gear force pushes the same direction in space all day — but the shaft spins inside that force. The grain of steel on top of the shaft at one instant is the grain on the bottom half a turn later. So the bending stress at any one spot swings from stretched to squeezed and back, once per revolution: FULLY REVERSED bending, amplitude M_a = 300,000 N·mm in OUR register, mean zero. The torque is different: power flows one way all day, so the twist is a STEADY, standing load, T_m = 200,000 N·mm, mean only. Chapter 3 taught you which part of a stress story spends fatigue life: the SWING. A rotating shaft under bending is a fatigue machine by construction — that is why the design equation below is a fatigue locus and not a yield check.' },
    { kind: 'figure', caption: 'The two stress stories — bending flips every half turn, torque never does', svg: mdQF2() },
    { kind: 'heading', text: 'The stress engines and the distortion-energy fold' },
    { kind: 'para', text: 'Translate the two squeezes into stress, at the outer skin of a shaft of diameter d where both live hardest. Bending drives the classic flexure formula to sigma = 32*M/(pi*d³); torsion drives tau = 16*T/(pi*d³). Hang the concentration factors on each — Kf = 1.5 for bending and Kfs = 1.4 for torsion in OUR register, the priced penalty for the shoulders and keyways the mounted parts demand (the end-milled keyway band Kt = 2.0-2.14 with a notch sensitivity near 0.75 is exactly what 5.2 will price back onto the key) — and the two engines read: sigma_a = 32*Kf*M_a/(pi*d³) and tau_m = 16*Kfs*T_m/(pi*d³). Both are divided by the SAME d³: the diameter is the only knob, and it works in CUBES. Double the diameter and every stress falls eight-fold — the equation below will make that cube painfully visible.' },
    { kind: 'para', text: 'Now the fold. Bending stress and shear stress are different KINDS of squeeze — comparing them directly is nonsense. The distortion-energy theory (chapter 2 taught it as von Mises) is the honest translator: it converts each combination into one equivalent stress that a simple tension test could be compared against. For a shaft carrying sigma_a with tau_m, the folded amplitudes come out as sigma_a_prime = 16*A/(pi*d³) and sigma_m_prime = 16*B/(pi*d³), where A = sqrt(4*(Kf*M_a)² + 3*(Kfs*T_a)²) bundles the alternating side and B = sqrt(4*(Kf*M_m)² + 3*(Kfs*T_m)²) bundles the mean side. The 3 under the torsion term is the von Mises fingerprint: shear counts as sqrt(3) less damaging than the same-size tension, and the fold carries exactly that.' },
    { kind: 'derivation', title: 'The fold, derived once honestly', statement: 'Two engines on one element: bending sigma = 32*Kf*M/(pi*d³) and torsion tau = 16*Kfs*T/(pi*d³). The distortion-energy fold of a bending-plus-torsion state is sigma_prime = sqrt(sigma² + 3*tau²).', steps: [
      { label: 'Substitute both engines', explanation: 'Both stresses ride the same pi*d³ denominator, so the fold can be taken before the division — the geometry lives outside the arithmetic.' },
      { label: 'Factor the squares', explanation: '32 squared is 1024 = 16² times 4, and (16)² times 3 sits beside it: the fold becomes one square root over one bundle.' },
      { label: 'Name the bundles', explanation: 'A is the alternating bundle, B the mean bundle. On OUR shaft T_a = 0 and M_m = 0, so A = 2*Kf*M_a and B = sqrt(3)*Kfs*T_m.' },
      { label: 'Read the diameter form', explanation: 'The shaft equation is any chapter-3 locus with sigma_a and sigma_m replaced by these two folded forms — the diameter then falls out of the locus algebraically.' },
    ], result: 'A = 900,000 N·mm EXACT and B = 484,974.226119 N·mm — two bundles, one diameter knob, and every locus of chapter 3 becomes a shaft equation.' },
    { kind: 'para', text: 'Price OUR bundles. The alternating side has T_a = 0 (no reversing torque on this drive), so A = 2*Kf*M_a = 2*1.5*300,000 = 900,000 N·mm EXACT. The mean side has M_m = 0, so B = sqrt(3)*Kfs*T_m = 1.7320508*1.4*200,000 = 484,974.226119 N·mm. Hold those two numbers: they are the ENTIRE load story of the shaft, compressed into two constants. Everything the rest of this lesson does is feed A and B into a fatigue locus and solve for d.' },
    { kind: 'table', caption: 'OUR register at a glance — every number the lesson walks, declared once and used everywhere', head: ['quantity', 'symbol', 'value', 'where it comes from'], rows: [
      ['alternating bending moment', 'M_a', '300,000 N·mm', 'declared — the gear tooth force on its moment arm'],
      ['steady torque', 'T_m', '200,000 N·mm', 'declared — the power flow, one direction'],
      ['ultimate / yield strength', 'S_ut / S_y', '700 / 560 MPa EXACT', 'declared steel; S_y = 0.8*700 EXACT'],
      ['endurance ceiling', 'Se prime', '350 MPa EXACT', '0.5*S_ut, the ch.3 register'],
      ['surface factor', 'ka', '0.794741', '4.51*700 to the power -0.265 machined, the ch.3 alphabet'],
      ['reliability factor', 'ke', '0.897', '90 percent reliability, declared'],
      ['concentration factors', 'Kf / Kfs', '1.5 / 1.4', 'declared — the shoulder and keyway penalty'],
      ['load bundles', 'A / B', '900,000 EXACT / 484,974.226119', '2*Kf*M_a and sqrt(3)*Kfs*T_m'],
      ['design factor', 'n_f', '2', 'declared — the keyed-shaft margin'],
    ] },
    { kind: 'heading', text: 'The four loci, diameter form' },
    { kind: 'para', text: 'Chapter 3 gave you four fatigue loci — Goodman the straight line, Gerber the permissive parabola, Soderberg the conservative line to yield, and the ASME elliptic. Substituting the folded shaft stresses into each and solving for d turns every locus into a DIAMETER formula, and they differ only in how they treat the mean bundle B. DE-Goodman adds the two ratios linearly: d³ = (16*n_f/pi)*(A/Se + B/S_ut) — the mean side is priced against the ULTIMATE strength. The DE-ASME-elliptic takes the quadrature instead: d³ = (16*n_f/pi)*sqrt((A/Se)² + (B/S_y)²) — the mean side priced against YIELD, but combined as a square root of squares, which forgives. DE-Soderberg is Goodman with S_y instead of S_ut: the most conservative of the four, a permanent safety against any mean-side excursion into yield. DE-Gerber solves a quadratic along the load line and lands between Goodman and the elliptic — the permissive one.' },
    { kind: 'para', text: 'Before you trust any of the four, notice what they all share: the 16*n_f/pi prefactor and the same bundles A and B. The loci are not four different physics — they are four different BOOKKEEPINGS of the same two bundles. Which one you sign is a policy choice, and honest shops state it: Goodman because it is standard and mildly conservative, the ASME elliptic because an official code form carries legal weight, Soderberg when the mean load might wander. OUR register walks BOTH of the practical two — Goodman and the elliptic — and ships the LARGER diameter, which is the honest way to keep every signed policy satisfied at once.' },
    { kind: 'figure', caption: 'The DE map — four bookkeepings of the same two bundles: the straight line, the parabola, the yield line, the ellipse', svg: mdQF3() },
    { kind: 'para', text: 'Why n_f = 2 on OUR register, and where the older discipline kept the same idea? The design factor absorbs everything the alphabet cannot price precisely: load uncertainty, vibration spikes, the shock of a rough start. Old shaft codes wrote the same caution on the OTHER side of the ledger — application factors for shock and fatigue multiplied the load instead of dividing the strength (a steady shock duty multiplied torque, an intermediate duty multiplied it again), and the allowable was carried by a code table. The physics is identical, the booking differs: OUR register walks a fatigue locus at n_f = 2 instead of an allowable burnished by a duty multiplier. Know both grammars — real drawings carry either — and translate before comparing: a factor on the load and a factor on the margin are the same caution wearing two coats. What is NOT negotiable in either grammar is honesty about WHY the number is what it is: 2 because a keyed, shock-adjacent power shaft carries real uncertainty, not because a table said so.' },
    { kind: 'para', text: 'A word on how these formulas were checked, because a design equation you cannot trust is decoration. The four diameter forms were race-tested in OUR pin engine against a published university worked walk of the same chapter, at that walk\u2019s own rounded inputs, and the engine reproduces its four margins to the rounding digit — Goodman, Gerber, elliptic and Soderberg all land inside its printed band. The engine also asserts the ordering you would expect from chapter 3: Soderberg the most demanding, then Goodman, then Gerber, then the elliptic the most permissive. The formulas are not OURS; the register, the walk and every number you are about to read are.' },
    { kind: 'heading', text: 'The iteration walk: kb depends on the answer' },
    { kind: 'para', text: 'One honest wrinkle before the arithmetic: the SIZE factor kb — chapter 3\u2019s second letter — is a function of the diameter, kb = 1.24*d to the power -0.107 in the 2.79-to-51 mm band. But d is the ANSWER. The size factor depends on the very number we are solving for. Chapter 3 froze kb for you; a designer cannot. The honest move is an ITERATION: guess a diameter class, price kb at that guess, solve the equation for d, then re-price kb at the NEW d and solve again — and stop when the answer stops moving. Two or three laps always suffice, because the kb curve is nearly flat: a 10 percent diameter change moves kb barely 1 percent.' },
    { kind: 'para', text: 'Lap one, with the guess kb0 = 0.85 (the mid-band value for a shaft around 40 mm): the working endurance limit is Se1 = 350*0.794741*0.85*0.897 = 212.082568 MPa — the ceiling Se_prime discounted by surface, size and reliability (kc = 1 for bending, kd = kf = 1). Feed Se1 into both practical loci at n_f = 2. DE-Goodman: d³ = (16*2/pi)*(900,000/212.082568 + 484,974.226119/700) = 10.18592*(4241.781 + 692.820) = 50,264.0 mm³, so d1 = 36.909512 mm. The DE-ASME-elliptic at the same Se: d³ = 10.18592*sqrt(4241.781² + (484,974.226119/560)²) = 10.18592*sqrt(4241.781² + 866.026²), and the square-root folds to 4329.295, so d³ = 44,100.5 and d1 = 35.334530 mm. GOODMAN GOVERNS: 36.91 beats 35.33, so the honest design takes the larger — the straight line\u2019s linear addition punishes harder than the ellipse\u2019s quadrature, even though the ellipse borrows the SMALLER yield strength (560, not 700) for its mean-side ratio. That comparison is the single most instructive arithmetic in the chapter: linear-sum versus quadrature, not strength-denominator versus strength-denominator.' },
    { kind: 'example', title: 'The walk in one pass — lap one, both loci, one verdict', steps: [
      'Sol. Guess kb0 = 0.85 and price the working limit: Se1 = 350*0.794741*0.85*0.897 = 212.082568 MPa.',
      'Now, the Goodman bundle sum: 900,000/212.082568 = 4241.781 and 484,974.226119/700 = 692.820 — add linearly: 4934.601.',
      'So, d³ = (16*2/pi)*4934.601 = 10.18592*4934.601 = 50,264.0 mm³ and d1 = 36.909512 mm.',
      'For the elliptic: the quadrature sqrt(4241.781² + 866.026²) = 4329.295, so d³ = 44,100.5 mm³ and d1 = 35.334530 mm.',
      'Hence Goodman governs the design — the larger diameter wins, and the lap-one answer is 36.909512 mm.',
      '∴ d1: DE-Goodman 36.909512 mm, DE-ASME-elliptic 35.334530 mm — Goodman governs.',
    ], answer: 'd1 = 36.909512 mm by DE-Goodman (the elliptic gives 35.334530 mm) — the straight line governs lap one.' },
    { kind: 'para', text: 'Lap two: re-price kb at the lap-one answer. kb1 = 1.24*36.909512 to the power -0.107 = 0.842826, so Se2 = 350*0.794741*0.842826*0.897 = 210.292574 MPa — the limit DROPPED slightly (the guessed size was optimistic), and the diameter must grow. Redo Goodman: d2 = 36.999319 mm. Lap three: kb2 = 1.24*36.999319 to the power -0.107 = 0.842607, Se3 = 210.237898 MPa, d3 = 37.002079 mm. The drift from lap two to lap three is under 0.001 percent — the walk has CONVERGED. At the same Se3 the elliptic sits at 35.433483 mm, still second. The converged answer: the shaft must be about 37.0 mm. Watch what the walk taught: the guess barely mattered — lap one was within 0.25 percent of the truth — because kb is a gentle curve. The loop is not bureaucracy; it is honesty about the one circular dependency in the alphabet.' },
    { kind: 'figure', caption: 'The iteration ladder — three laps from guess to convergence, the diameter moving 36.909512 to 37.002079', svg: mdQF4() },
    { kind: 'heading', text: 'The ladder and the shipped margin' },
    { kind: 'para', text: 'A design answer is not a purchase order. Shafts are bought in STANDARD diameters — OUR shop ladder runs 32, 36, 40, 45, 50, 56 mm — because bar stock, bearings and hubs all come in those classes. The rule is absolute: round UP, never down. 37.002079 mm of honest need becomes 40 mm of shipped steel. Rounding up is not waste; it is the free margin the ladder hands you, and the next walk prices exactly how much was handed.' },
    { kind: 'para', text: 'Price the shipped margin at 40 mm. Re-price kb at the ladder rung: kb(40) = 1.24*40 to the power -0.107 = 0.835605, and the working limit becomes Se(40) = 350*0.794741*0.835605*0.897 = 208.491001 MPa. The shipped margin by Goodman is n = pi*d³/(16*(A/Se + B/S_ut)) = pi*64,000/(16*(4317.024 + 692.820)) = 201,061.93/(16*5009.844) = 2.508481 — comfortably above the demanded n_f = 2. The ladder handed 25 percent extra margin for free. That is the right way to read a round-up: not as slop, but as a quantified gift, written on the drawing next to the diameter.' },
    { kind: 'figure', caption: 'The round-up walk — the need of 37.002079 lands on the 40 mm rung and the margin climbs to 2.508481', svg: mdQF5() },
    { kind: 'para', text: 'Now the margin walk in stresses, because the shop wants to see the numbers at the skin, not only the factor. At d = 40 mm: sigma_a = 32*1.5*300,000/(pi*64,000) = 71.619724 MPa; tau_m = 16*1.4*200,000/(pi*64,000) = 22.281692 MPa. The folded mean is sigma_m = sqrt(3)*22.281692 = 38.593023 MPa. The worst instant combines amplitude and mean in von Mises quadrature with the cross term: sigma_prime_max = sqrt(71.619724² + 38.593023² + 71.619724*38.593023) = 96.864999 MPa, and the yield margin is n_y = 560/96.864999 = 5.781242 — the shaft never dreams of yielding in service. The QUICK check, for the corridor conversation: add the two folded stresses crudely, sigma_a + sigma_m = 110.212747 MPa, giving n = 5.081082. It over-punishes (110.212747 exceeds the honest 96.864999), and that is its ONLY job — a floor you can compute in your head, guaranteed to sit below the truth.' },
    { kind: 'example', title: 'The margin walk at the shipped 40 mm — one pass, honest then quick', steps: [
      'Sol. Skin stresses at 40 mm: sigma_a = 32*1.5*300,000/(pi*64,000) = 71.619724 MPa; tau_m = 16*1.4*200,000/(pi*64,000) = 22.281692 MPa.',
      'Now, fold the mean side: sigma_m = sqrt(3)*22.281692 = 38.593023 MPa.',
      'So, the worst instant: sigma_prime_max = sqrt(71.619724² + 38.593023² + 71.619724*38.593023) = 96.864999 MPa.',
      'Hence the honest yield margin n_y = 560/96.864999 = 5.781242; the quick conservative sum sigma_a + sigma_m = 110.212747 MPa gives n = 5.081082 — below the honest value, as a floor must be.',
      '∴ sigma_prime_max = 96.864999 MPa, n_y = 5.781242 honest, 5.081082 quick.',
    ], answer: 'sigma_prime_max = 96.864999 MPa; n_y = 5.781242 honest, 5.081082 by the quick conservative sum.' },
    { kind: 'figure', caption: 'The margin panel — amplitude 71.619724 and folded mean 38.593023 against the honest 96.864999 and the quick 110.212747', svg: mdQF6() },
    { kind: 'heading', text: 'The second gate: stiffness and the whirl' },
    { kind: 'para', text: 'Stiffness first. The gear forces that bend the shaft also DEFLECT it, and deflection is priced in hundredths of a millimetre: a bearing misaligned by a hair runs hot and dies young; a gear pair whose axes wander chews its tooth contact across the face instead of along it. That is why long spans between bearings get sized by stiffness, not strength — a fat-enough shaft for strength can still be a wet noodle for alignment. The designer\u2019s first-order guard is span discipline: keep the bearing span short for the duty, and let the deflection walk confirm it before the drawing is signed.' },
    { kind: 'para', text: 'Then the whirl. A real shaft is an elastic beam spinning inside its own deflection bow; at certain speeds the bow feeds on itself and the whirl runs away. A shaft that passes the strength equation can still fail the whirl — long, skinny, high-speed lines are the classic victims. The theory-of-machines shelf carries the full whirling arc in its lesson tom-critical-speed-whirling; here take the designer\u2019s rule: after the equation hands you a diameter, ask how LONG the span is and how FAST it spins, and price the first critical speed before signing. And note the thread this chapter is already spinning: when two such shafts are JOINED in 5.3, the coupling adds mass mid-span and drags the first critical speed DOWN. The spine, the grip and the joint are one story.' },
    { kind: 'callout', tone: 'insight', title: 'The whole lesson in one breath', text: 'A rotating shaft bends fully reversed and twists steadily; the distortion-energy fold compresses both into bundles A and B; four loci turn the bundles into four diameter formulas that differ only in mean-side bookkeeping; the size factor kb loops because it eats its own answer; the ladder rounds UP and hands back a quantified margin. In five-year-old words: measure the worst combined squeeze on the rolling pin, ask the fatigue map for the smallest stick that survives it with double cover, then buy the next size up — and check the stick does not sing itself apart when it spins fast. The margin is not decoration: 2.508481 shipped against 2 demanded is the honest quantified gift of the ladder, written on the drawing where the next engineer can read it.', },
    { kind: 'callout', tone: 'warn', title: 'The two classic blunders', text: 'Blunder one: freeze kb at the guess and never iterate. The lap-one answer 36.909512 is honest only to a quarter percent — good luck dressed as arithmetic; the loop exists so the size factor is priced at the size you SHIP. Blunder two: round DOWN to the favorite ladder rung. 36 mm against a need of 37.002079 is not thrift, it is shipping a designed deficit — the margin walks BELOW n_f the moment the rung dips under the need. Round up, price the gift, write both on the drawing — the margin sentence 2.508481-over-2 is the drawing’s quiet honesty line, and every inspector who follows reads it first.', },
    { kind: 'list', items: [
      'Name the critical element: the section with the worst bending-plus-torque beside its worst notch — the layout decides it before the equation does.',
      'Declare the register: moments, torque, steel, the alphabet factors, the concentration pair, the design factor — every number declared before the first line of arithmetic.',
      'Fold the loads into A and B: one bundle for the alternating side, one for the mean — the whole load story in two constants.',
      'Pick the loci and walk them BOTH: Goodman and the elliptic on OUR register — ship the larger diameter, the honest way to satisfy every signed policy.',
      'Iterate kb to convergence: guess, price, solve, re-price — the loop closes when the drift dies.',
      'Round UP the ladder and price the gift: write the shipped diameter AND its margin on the drawing.',
      'Re-price the skin stresses and the yield margin at the shipped diameter — then check the SECOND gate: deflection and the first critical speed before signing.',
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 5.1', items: [
      { q: 'Why does a rotating shaft see its bending as FULLY REVERSED?',
        options: ['because the motor reverses direction', 'because the load alternates with the mains supply', 'because the shaft spins inside a fixed-direction force: top grain becomes bottom grain every half turn', 'because gears always push in pairs', 'because torque alternates with the twist'],
        answer: 2,
        explain: 'The gear force points one way in space while the shaft rotates inside it, so any one grain swings from stretched to squeezed each revolution — amplitude M_a, mean zero. The torque stays steady because power flows one way. Reversal comes from the spin, not the electricity.' },
      { q: 'In the bundle language, OUR shaft has A = 900,000 EXACT. Which register fact makes A so simple?',
        options: ['Kf equals 1.5 exactly', 'T_a = 0, so A collapses to 2*Kf*M_a', 'the shaft is short', 'M_a is exactly 300,000', 'S_ut is 700'],
        answer: 1,
        explain: 'A = sqrt(4*(Kf*M_a)² + 3*(Kfs*T_a)²). With no reversing torque (T_a = 0) the second term dies and A = 2*Kf*M_a = 2*1.5*300,000 = 900,000 N·mm EXACT. The sqrt(3)*Kfs*T_m energy lives entirely in the mean bundle B = 484,974.226119.' },
      { q: 'Lap one priced Goodman at 36.909512 and the elliptic at 35.334530. Why does Goodman govern despite the elliptic borrowing the smaller yield strength?',
        options: ['because S_ut is larger than S_y', 'because the elliptic ignores bending', 'because n_f = 2 only applies to Goodman', 'because Goodman adds the two ratios linearly while the elliptic quadratures them — the straight line punishes harder here', 'because kb favors the smaller diameter'],
        answer: 3,
        explain: 'The mean-side ratios are B/700 = 692.820 (Goodman) and B/560 = 866.026 (elliptic) — the elliptic\u2019s ratio IS larger. But Goodman ADDS 4241.781 + 692.820 = 4934.601 while the elliptic takes sqrt(4241.781² + 866.026²) = 4329.295. Quadrature forgives uneven bundles; the line does not. The design takes the larger diameter, 36.909512.' },
      { q: 'The kb iteration converged in three laps. What made convergence so fast?',
        options: ['the design factor halves each lap', 'Se grows each lap', 'the bundles shrink each lap', 'the ladder rounds up automatically', 'kb is a gently sloping curve: the diameter barely moves it'],
        answer: 4,
        explain: 'kb = 1.24*d to the power -0.107: the exponent is tiny, so even a visible diameter change moves kb by only about a percent. Lap one already sat within 0.25 percent of the converged 37.002079. The loop is honesty about one circular dependency, not heavy machinery.' },
      { q: 'OUR need is 37.002079 mm and the ladder rungs are 32/36/40/45/50/56. What ships, and what does the walk owe the drawing?',
        options: ['36 mm — the closest rung', '40 mm, with the free margin priced: n shipped = 2.508481 against the demanded 2', '37 mm — machine to the exact need', '45 mm — the next rung above 40 for safety', '56 mm — the safest rung of all'],
        answer: 1,
        explain: 'Round UP, never down: 37.002079 needs the 40 mm rung. At 40 the re-priced limits give n = 2.508481 by Goodman — a quantified 25 percent gift from the ladder. Going below the need (36) ships a designed deficit; overshooting to 45 buys margin nobody demanded.' },
    ] },
    { kind: 'exercises', title: 'Practice — seat 5.1', sets: [
      { level: 'L1', questions: [
        { q: 'A cart wheel turns on a fixed pin that carries no power. Is the pin a shaft or an axle, and which of the two hidden squeezes does it skip?',
          solution: [
            'Sol. The pin carries bending only: the load pushes on it and it does not spin under torque.',
            'Now, a member that transmits no torque and merely supports rotating parts is an AXLE.',
            'So, the axle skips the twisting squeeze entirely — its design is a static beam walk, no fatigue locus needed.',
            'Hence the two jobs split cleanly: the shaft bends AND twists, the axle only bends.',
            '∴ The pin is an axle; it skips the torque.',
          ], answer: 'An axle — it carries no torque, so only the bending squeeze remains and a static beam walk prices it.' },
        { q: 'Compute the alternating bundle A for OUR register: Kf = 1.5, M_a = 300,000 N·mm, T_a = 0.',
          solution: [
            'Sol. The alternating bundle is A = sqrt(4*(Kf*M_a)² + 3*(Kfs*T_a)²).',
            'Now, with T_a = 0 the torsion term dies: A = 2*Kf*M_a.',
            'So, A = 2*1.5*300,000 = 900,000 N·mm EXACT.',
            'Hence the whole alternating story of this shaft is one number — the sqrt(3)*Kfs*T_m energy lives on the mean side instead.',
            '∴ A = 900,000 N·mm EXACT.',
          ], answer: 'A = 2*Kf*M_a = 900,000 N·mm EXACT (T_a = 0 collapses the bundle).' },
        { q: 'Compute the mean bundle B for OUR register: Kfs = 1.4, T_m = 200,000 N·mm, M_m = 0.',
          solution: [
            'Sol. The mean bundle is B = sqrt(4*(Kf*M_m)² + 3*(Kfs*T_m)²).',
            'Now, with M_m = 0: B = sqrt(3)*Kfs*T_m = 1.7320508*1.4*200,000.',
            'So, B = 484,974.226119 N·mm.',
            'Hence the steady twist is the ONLY mean-side load — the sqrt(3) is the von Mises fingerprint of shear versus tension.',
            '∴ B = 484,974.226119 N·mm.',
          ], answer: 'B = sqrt(3)*Kfs*T_m = 484,974.226119 N·mm — the steady twist is the whole mean side.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Price the working endurance limit Se1 at the kb0 = 0.85 guess (ka = 0.794741, ke = 0.897, Se_prime = 350 MPa).',
          solution: [
            'Sol. The working limit multiplies the ceiling by the alphabet: Se = Se_prime*ka*kb*ke (kc = 1 bending).',
            'Now, Se1 = 350*0.794741*0.85*0.897.',
            'So, Se1 = 212.082568 MPa.',
            'Hence the guess-price limit sits 60 percent under the 350 MPa ceiling — the alphabet is expensive and the walk exists to price it at the honest diameter.',
            '∴ Se1 = 212.082568 MPa.',
          ], answer: 'Se1 = 350*0.794741*0.85*0.897 = 212.082568 MPa.' },
        { q: 'Lap one, DE-Goodman: solve d1 for OUR bundles at Se1 = 212.082568 and n_f = 2.',
          solution: [
            'Sol. The Goodman diameter form is d³ = (16*n_f/pi)*(A/Se + B/S_ut).',
            'Now, the two ratios: 900,000/212.082568 = 4241.781 and 484,974.226119/700 = 692.820 — the linear sum is 4934.601.',
            'So, d³ = 10.18592*4934.601 = 50,264.0 mm³ and d1 = 36.909512 mm.',
            'Hence lap one lands within a quarter percent of the converged 37.002079 — the kb loop converges fast because its curve is gentle.',
            '∴ d1 = 36.909512 mm by DE-Goodman.',
          ], answer: 'd1 = (16*2/pi)*(4241.781 + 692.820) to the 1/3 = 36.909512 mm.', figures: [{ caption: 'Lap one of the ladder walk: the two bundle ratios priced, summed linearly, and solved for the diameter', svg: mdQS1() }] },
        { q: 'Lap one, DE-ASME-elliptic, same Se1: solve d1 and name which locus governs the design.',
          solution: [
            'Sol. The elliptic form is d³ = (16*n_f/pi)*sqrt((A/Se)² + (B/S_y)²).',
            'Now, the ratios: 900,000/212.082568 = 4241.781 and 484,974.226119/560 = 866.026 — quadrature: sqrt(4241.781² + 866.026²) = 4329.295.',
            'So, d³ = 10.18592*4329.295 = 44,100.5 mm³ and d1 = 35.334530 mm.',
            'Hence Goodman\u2019s 36.909512 governs: the honest design takes the LARGER diameter, keeping both bookkeepings satisfied at once.',
            '∴ d1 = 35.334530 mm elliptic; Goodman governs at 36.909512 mm.',
          ], answer: 'd1 = 35.334530 mm by the DE-ASME-elliptic; Goodman\u2019s 36.909512 mm governs the design.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Lap two: re-price kb at d1 = 36.909512 and give the new working limit Se2.',
          solution: [
            'Sol. The size factor in the band is kb = 1.24*d to the power -0.107.',
            'Now, kb1 = 1.24*36.909512 to the power -0.107 = 0.842826.',
            'So, Se2 = 350*0.794741*0.842826*0.897 = 210.292574 MPa.',
            'Hence the limit DROPPED from 212.082568 — the guess was slightly optimistic, so the diameter must grow a hair.',
            '∴ kb1 = 0.842826 and Se2 = 210.292574 MPa.',
          ], answer: 'kb1 = 0.842826, giving Se2 = 210.292574 MPa — slightly under lap one\u2019s 212.082568.' },
        { q: 'Lap two, DE-Goodman at Se2: give d2 and say which direction the answer moved and why.',
          solution: [
            'Sol. Same form, new limit: d³ = 10.18592*(900,000/210.292574 + 692.820).',
            'Now, 900,000/210.292574 = 4280.135, sum 4972.955, d³ = 50,659.9 mm³.',
            'So, d2 = 36.999319 mm — UP from 36.909512.',
            'Hence the drop in Se (the kb correction) walks the diameter up; the loop is a feedback that stabilizes, not oscillates.',
            '∴ d2 = 36.999319 mm, moved up because Se fell.',
          ], answer: 'd2 = 36.999319 mm — up from 36.909512, because the re-priced Se2 fell to 210.292574.' },
        { q: 'The QUICK yield check at the shipped 40 mm: compute sigma_a + sigma_m = 110.212747 MPa and its margin, and say what the quick check is FOR.',
          solution: [
            'Sol. The quick check adds the folded amplitude and folded mean without the cross term: 71.619724 + 38.593023 = 110.212747 MPa.',
            'Now, the margin: n = S_y/(sigma_a + sigma_m) = 560/110.212747.',
            'So, n = 5.081082.',
            'Hence the quick margin sits BELOW the honest 5.781242 (96.864999 MPa true worst) — over-punishing is its only job: a corridor-computable floor.',
            '∴ The quick check gives n = 5.081082, always a floor under the honest n_y = 5.781242.',
          ], answer: 'n_quick = 560/110.212747 = 5.081082 — a deliberately conservative floor below the honest 5.781242.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Compute the bending stress amplitude at the shipped 40 mm diameter.',
          solution: [
            'Sol. sigma_a = 32*Kf*M_a/(pi*d³).',
            'Now, d³ = 64,000 mm³ at 40 mm, so sigma_a = 32*1.5*300,000/(pi*64,000).',
            'So, sigma_a = 14,400,000/201,061.93 = 71.619724 MPa.',
            'Hence the swing the fatigue alphabet prices — a healthy number against a 208 MPa working limit.',
            '∴ sigma_a = 71.619724 MPa at 40 mm.',
          ], answer: 'sigma_a = 71.619724 MPa — the fully reversed bending swing at the shipped diameter.' },
        { q: 'Compute the steady torsional shear and its folded mean at 40 mm, and combine them into the honest worst stress sigma_prime_max.',
          solution: [
            'Sol. tau_m = 16*Kfs*T_m/(pi*d³) = 16*1.4*200,000/201,061.93 = 22.281692 MPa.',
            'Now, the folded mean: sigma_m = sqrt(3)*22.281692 = 38.593023 MPa.',
            'So, the worst instant folds with the cross term: sigma_prime_max = sqrt(71.619724² + 38.593023² + 71.619724*38.593023) = 96.864999 MPa.',
            'Hence the honest combination is 96.864999 MPa — between the amplitude alone (71.619724) and the crude sum (110.212747).',
            '∴ sigma_prime_max = 96.864999 MPa.',
          ], answer: 'tau_m = 22.281692 MPa, folded mean 38.593023 MPa, honest worst sigma_prime_max = 96.864999 MPa.', figures: [{ caption: 'The margin panel at 40 mm: the amplitude, the folded mean, the honest quadrature and the quick floor, one against the other', svg: mdQS2() }] },
        { q: 'Give the honest yield margin n_y at 40 mm and say why the shaft never dreams of yielding.',
          solution: [
            'Sol. n_y = S_y/sigma_prime_max.',
            'Now, n_y = 560/96.864999 = 5.781242.',
            'So, the worst instant on the skin holds nearly six-fold cover to yield.',
            'Hence the design is fatigue-governed, not yield-governed — the locus walked in the lesson is the binding constraint, exactly as chapter 3 predicted for rotating steel.',
            '∴ n_y = 5.781242 — yield is never the binding gate here.',
          ], answer: 'n_y = 560/96.864999 = 5.781242 — the shaft is fatigue-governed, not yield-governed.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Price the shipped Goodman margin at the 40 mm rung: kb(40) = 0.835605, Se = 208.491001 MPa.',
          solution: [
            'Sol. Invert the Goodman form: n = pi*d³/(16*(A/Se + B/S_ut)).',
            'Now, A/Se = 900,000/208.491001 = 4317.024, plus 692.820 gives 5009.844.',
            'So, n = 201,061.93/(16*5009.844) = 2.508481.',
            'Hence the ladder\u2019s round-up from the 37.002079 need to the 40 mm rung handed 25 percent extra margin for free — quantified, not guessed.',
            '∴ n shipped = 2.508481 against the demanded n_f = 2.',
          ], answer: 'n shipped = 2.508481 — the 40 mm rung carries a quantified 25 percent gift over the demanded 2.' },
        { q: 'Finish the iteration: lap three prices kb2 = 0.842607 and Se3 = 210.237898. Give d3 and the drift to lap four, and declare convergence.',
          solution: [
            'Sol. d3 = the cube root of 10.18592*(900,000/210.237898 + 692.820).',
            'Now, 900,000/210.237898 = 4280.833, sum 4973.653, d³ = 50,666.7 mm³.',
            'So, d3 = 37.002079 mm; lap four re-prices kb at d3 and moves the answer by under 0.001 percent.',
            'Hence the walk has converged — declare 37.002079 mm the honest need and round UP the ladder.',
            '∴ d3 = 37.002079 mm converged; the honest need before the ladder is 37.0 mm.',
          ], answer: 'd3 = 37.002079 mm, lap-four drift under 0.001 percent — converged; round UP to the 40 mm rung.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The design chapter closes with a policy sentence. Compose it: which locus governed, what shipped, and which second gate still owes a check before the drawing is signed.',
          solution: [
            'Sol. The verdict: DE-Goodman governed (36.909512 over the elliptic\u2019s 35.334530 at lap one, and the gap held through convergence).',
            'Now, the ship: the need 37.002079 mm rode the ladder UP to 40 mm, where the re-priced limits give n = 2.508481.',
            'So, the margins at the skin: sigma_a = 71.619724 MPa swing, folded mean 38.593023 MPa, worst 96.864999 MPa, n_y = 5.781242.',
            'Hence the policy sentence: strength is priced, but stiffness is not — the span and speed must face the first critical speed (the whirling arc) before the drawing is signed, and 5.3\u2019s coupling will drag that speed down.',
            '∴ Goodman governed, 40 mm ships at n = 2.508481, and the whirl check is the gate that remains.',
          ], answer: 'DE-Goodman governed; 40 mm ships at n = 2.508481; the critical-speed (whirling) check remains before signing.' },
      ] },
    ] },
  ],
}

// ------------------------------------------------------------------
// more body figures (defined after the lesson; hoisted declarations)
// ------------------------------------------------------------------
function mdQF3(): string {
  const g: string[] = []
  const x0 = 70, y0 = 210, w = 420, h = 150
  g.push(mdQRect(40, 36, 520, 226, c812.cream, c812.sep, 1.5, 8))
  g.push(mdQArrow(x0, y0, x0, y0 - h - 14, c812.mid, 1.6))
  g.push(mdQArrow(x0, y0, x0 + w + 14, y0, c812.mid, 1.6))
  g.push(mdQHalo(x0 - 14, y0 - h - 18, 'sigma_a / Se', 10.5, c812.mid, 'start'))
  g.push(mdQHalo(x0 + w + 16, y0 + 4, 'sigma_m / S_ut', 10.5, c812.mid, 'start'))
  // Goodman line (1,0)-(0,1)
  g.push(mdQLine(x0, y0 - h, x0 + w, y0, c812.teal, 2.6))
  // Soderberg line (0,1)-(0.8, 0) then to... keep to (0.8,0)
  g.push(mdQLine(x0, y0 - h, x0 + w * 0.8, y0, c812.rust, 2.2, '6 4'))
  // elliptic: half ellipse a=w b=h
  g.push('<ellipse cx="' + (x0 + w / 2) + '" cy="' + (y0 - h / 2) + '" rx="' + (w / 2) + '" ry="' + (h / 2) + '" fill="none" stroke="' + c812.amber + '" stroke-width="2.2"/>')
  // Gerber parabola through (0,h) and (w,0): y = h*(1-(x/w)²)
  const gp: [number, number][] = []
  for (let i = 0; i <= 24; i++) {
    const t = i / 24
    gp.push([x0 + w * t, y0 - h * (1 - t * t)])
  }
  g.push(mdQPoly(gp, c812.green, 2.2, 'none', ''))
  g.push(mdQHalo(x0 + w * 0.52, y0 - h - 8, 'Goodman — the straight line', 10.5, c812.teal))
  g.push(mdQHalo(x0 + w * 0.72, y0 - h * 0.44, 'Gerber parabola', 10.5, c812.green))
  g.push(mdQHalo(x0 + w * 0.34, y0 - h * 0.76, 'ASME elliptic', 10.5, c812.amber))
  g.push(mdQHalo(x0 + w * 0.30, y0 - h * 0.30, 'Soderberg — to yield, dashed', 10.5, c812.rust))
  g.push(mdQTxt(300, 282, 'four bookkeepings of the same bundles A and B — the design ships the LARGEST diameter the signed policies demand', 10, c812.mid))
  return mdQSvg(600, 300, 'The four fatigue loci in normalized axes: the Goodman line, the Gerber parabola, the ASME ellipse and the Soderberg dashed line, all through the same endpoints', g.join(''))
}

function mdQF4(): string {
  const g: string[] = []
  const y0 = 216
  g.push(mdQLine(50, y0, 560, y0, c812.sep, 1.6))
  // ladder rungs: three laps
  const laps: [number, number, string][] = [[90, 36.909512, 'lap 1'], [270, 36.999319, 'lap 2'], [450, 37.002079, 'lap 3']]
  const sc = 3.6
  for (const [x, d, name] of laps) {
    const hh = (d - 30) * sc
    g.push(mdQRect(x - 26, y0 - hh, 52, hh, c812.panel, c812.teal, 2))
    g.push(mdQHalo(x, y0 - hh - 10, String(d), 11, c812.tealInk, 'middle', '700'))
    g.push(mdQTxt(x, y0 + 16, name, 10.5, c812.mid))
    g.push(mdQTxt(x, y0 + 32, 'kb ' + (x === 90 ? '0.85 guess' : x === 270 ? '0.842826' : '0.842607'), 9.5, c812.mid))
  }
  g.push(mdQLine(70, y0 - 6.9 * sc, 540, y0 - 6.9 * sc, c812.rust, 1.4, '5 4'))
  g.push(mdQHalo(560, y0 - 6.9 * sc - 28, 'converged need 37.002079', 10, c812.rust, 'end'))
  g.push(mdQTxt(300, 266, 'drift lap 2 to lap 3 under 0.001 percent — the walk stops, honest', 10, c812.mid))
  return mdQSvg(600, 286, 'The iteration ladder: three laps with diameters 36.909512, 36.999319 and 37.002079 converging to the honest need', g.join(''))
}

function mdQF5(): string {
  const g: string[] = []
  const y0 = 190
  const rungs: [number, number][] = [[70, 32], [160, 36], [250, 40], [340, 45], [430, 50], [520, 56]]
  g.push(mdQLine(40, y0, 560, y0, c812.sep, 1.6))
  for (const [x, d] of rungs) {
    const hh = (d - 28) * 6
    const ship = d === 40
    g.push(mdQRect(x - 24, y0 - hh, 48, hh, ship ? c812.teal : c812.cream, ship ? c812.teal : c812.sep, ship ? 2.4 : 1.4))
    g.push(mdQHalo(x, y0 - hh - 10, String(d), 11, ship ? c812.tealInk : c812.mid, 'middle', ship ? '700' : '500'))
  }
  const needX = 250 - 24 + ((37.002079 - 40) / 5) * 0 // marker at the 40 rung
  g.push(mdQArrow(250, 118, 250, 60, c812.rust, 2))
  g.push(mdQHalo(250, 48, 'need 37.002079 → ship 40', 10.5, c812.rust))
  g.push(mdQHalo(470, 28, 'n shipped 2.508481 >= 2', 10.5, c812.tealInk, 'start'))
  g.push(mdQTxt(300, 226, 'round UP, never down — the ladder hands 25 percent margin for free', 10, c812.mid))
  return mdQSvg(600, 250, 'The ladder walk: rungs 32, 36, 40, 45, 50, 56 with the 40 mm rung shipped and the shipped margin 2.508481', g.join(''))
}

function mdQF6(): string {
  const g: string[] = []
  const y0 = 200, full = 560
  const bars: [string, number, string][] = [
    ['sigma_a swing', 71.619724, c812.teal],
    ['folded mean', 38.593023, c812.amber],
    ['honest worst', 96.864999, c812.ink],
    ['quick floor', 110.212747, c812.rust],
  ]
  g.push(mdQLine(46, y0, 540, y0, c812.sep, 1.6))
  let x = 80
  for (const [name, v, col] of bars) {
    const hh = (v / 120) * 120
    g.push(mdQRect(x - 28, y0 - hh, 56, hh, col, col, 1.6))
    g.push(mdQHalo(x, y0 - hh - 9, String(v), 10.5, col, 'middle', '700'))
    g.push(mdQTxt(x, y0 + 16, name, 10, c812.mid))
    x += 120
  }
  g.push(mdQLine(46, y0 - 30, 540, y0 - 30, c812.sep, 1.2, '4 3'))
  g.push(mdQTxt(46, 56, 'the scale: 120 MPa per band — S_y 560 far above the panel', 9.8, c812.mid, 'start'))
  g.push(mdQTxt(300, 236, 'the quick sum over-punishes by design; the honest quadrature is the truth', 10, c812.mid))
  return mdQSvg(600, 260, 'The margin panel: swing 71.619724, folded mean 38.593023, honest worst 96.864999 and quick floor 110.212747 MPa', g.join(''))
}

// ------------------------------------------------------------------
// solution figures (exercises)
// ------------------------------------------------------------------
function mdQS1(): string {
  const g: string[] = []
  g.push(mdQRect(40, 40, 520, 150, c812.cream, c812.sep, 1.5, 8))
  g.push(mdQRect(70, 70, 240, 34, c812.teal, c812.teal, 1.6))
  g.push(mdQTxt(190, 92, 'A/Se = 4241.781', 11, c812.white))
  g.push(mdQRect(70, 116, 240, 0.001, 'none', 'none', 0))
  g.push(mdQRect(70, 118, 128, 30, c812.amber, c812.amber, 1.6))
  g.push(mdQTxt(134, 138, 'B/S_ut = 692.820', 10.5, c812.white))
  g.push(mdQArrow(320, 92, 368, 92, c812.ink, 2))
  g.push(mdQHalo(345, 80, 'sum', 10, c812.mid))
  g.push(mdQRect(372, 70, 168, 34, c812.panel, c812.sep, 1.6))
  g.push(mdQHalo(456, 92, '4934.601', 11, c812.ink, 'middle', '700'))
  g.push(mdQArrow(456, 116, 456, 140, c812.ink, 2))
  g.push(mdQHalo(456, 158, 'd³ = 50,264.0 → d = 36.909512', 10.5, c812.rust))
  g.push(mdQTxt(300, 218, 'lap one: the two bundle ratios priced at Se1 = 212.082568, added linearly, solved', 10, c812.mid))
  return mdQSvg(600, 240, 'Solution figure: lap one of the Goodman diameter walk, from the two bundle ratios to the diameter 36.909512', g.join(''))
}

function mdQS2(): string {
  const g: string[] = []
  const x0 = 80, y0 = 210, w = 440, h = 150
  g.push(mdQRect(40, 34, 520, 226, c812.cream, c812.sep, 1.5, 8))
  g.push(mdQArrow(x0, y0, x0, y0 - h - 12, c812.mid, 1.5))
  g.push(mdQArrow(x0, y0, x0 + w + 12, y0, c812.mid, 1.5))
  g.push(mdQHalo(x0 - 12, y0 - h - 16, 'sigma_a / Se', 10, c812.mid, 'start'))
  g.push(mdQHalo(578, y0 + 16, 'sigma_m / S_ut', 10, c812.mid, 'end'))
  g.push(mdQLine(x0, y0 - h, x0 + w, y0, c812.teal, 2.4))
  g.push('<ellipse cx="' + (x0 + w / 2) + '" cy="' + (y0 - h / 2) + '" rx="' + (w / 2) + '" ry="' + (h / 2) + '" fill="none" stroke="' + c812.amber + '" stroke-width="2"/>')
  // operating point: sigma_a/Se = 71.619724/208.491001 = 0.3435 ; sigma_m/S_ut = 38.593023/700 = 0.0551
  const px = x0 + w * 0.0551, py = y0 - h * 0.3435
  g.push(mdQLine(x0, y0, px + 40, py - 0.3435 * 40 * (h / w), c812.rust, 1.4, '4 3'))
  g.push(mdQDot(px, py, c812.rust, 5))
  g.push(mdQHalo(px + 40, py - 12, 'OUR point at 40 mm: n = 2.508481', 10.5, c812.rust, 'start'))
  g.push(mdQTxt(300, 282, 'the operating point sits well inside both loci — the ladder bought the distance', 10, c812.mid))
  return mdQSvg(600, 300, 'Solution figure: the operating point of the shipped 40 mm shaft inside the Goodman line and the ASME ellipse', g.join(''))
}

export default lessonMd501
