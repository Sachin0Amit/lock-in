import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Machine Design — chapter 5 "Shafts, Keys and Couplings" —
 * CLOSED COMPLETE (3 of 3), ENG RUN 59 (2027-01-01, the 07:35 IST fire).
 *
 * AUTHORED IN ENG RUN 59: seats 5.1 'The Shaft Design Equation' (md501),
 * 5.2 'Keys and Splines Priced' (md502) and 5.3 'Couplings and Their Honest
 * Flexibility' (md503) — ALL THREE ORCHESTRATOR DIRECT-WRITTEN on the banked
 * specs (spec-md501..503.md) after the swarm wave died empty (the
 * degraded-gateway law, twelfth cycle; the direct-write fallback behind every
 * seat, the RUN 50-58 precedent) — and BORN ELI5 (amendment 17, 2026-12-28):
 * the docs/project/ELI5_PEDAGOGY.md voice carries every seat (tiny sentences,
 * home-first analogies, name-and-gloss, warm coach), with the formal
 * definition anchors and the Cengage solution staircase kept, and EVERY pin
 * intact. The verify-first ground was banked pre-prose (the pin engine
 * scripts/pin_check_md5.py — 92/92 GREEN, the B-slip and the ch.4 STATUS-label
 * slip caught BEFORE any prose) and the bank-first commit pushed (17ba77be)
 * before any prose (the bank-first law). Reference ground
 * (reference-scan-first): SOURCE_LOG keys eng-md-ch5-shigley-shafts
 * (Shigley's Mechanical Engineering Design — REAL BOOK — the shafts chapter
 * live in TWO editions: 8th ed ch.18 'Shafts and Axles' 18.1-18.8 + ch.16
 * 'Clutches, Brakes, Couplings, and Flywheels' 16.1-16.12 via the LoC ECIP
 * TOC; 10th ed ch.7 'Shafts and Shaft Components' 7-1..7-4 via the docsity
 * outline + the Anbar Ch7 notes, fetched live 2027-01-01),
 * eng-md-ch5-childs-shafts (Childs' Mechanical Design Engineering Handbook —
 * REAL BOOK — 7.1 shaft design / 7.2 shaft-hub connection / 7.3
 * shaft-shaft connection couplings / 7.4 critical speeds),
 * eng-md-ch5-khurmi-shafts (the Indian pole via the MRCET DME UNIT IV + MD-I
 * + GHRCEM Unit-IV lines), eng-md-ch5-gate-lines,
 * eng-md-ch5-tom-whirling-xref.
 * THE REGISTERS (ours): M21 the shaft design equation (S_y 560 EXACT, Se'
 * 350 EXACT; ka 0.794741; Kf 1.5 / Kfs 1.4 declared; A 900,000 EXACT,
 * B 484,974.226119; the kb walk 212.082568 -> 210.292574 -> 210.237898 and
 * d 36.909512 -> 36.999319 -> 37.002079 converged, ASME 35.433483 — Goodman
 * GOVERNS; ladder 40, kb 0.835605, Se 208.491001, n shipped 2.508481;
 * margins 71.619724 / 22.281692 / 38.593023 / 96.864999 / n_y 5.781242 /
 * quick 110.212747 -> 5.081082; the four loci engine-validated
 * 1.62/1.86/1.87/1.55 never shipped); M22 the keys and splines (F 2T/d =
 * 10,000 EXACT; 840/420 EXACT; tau 11.904762 / sigma_b 23.809524; n 5.04 /
 * 4.2 EXACT bearing governs; capacities 1008 / 840 N.m; L req 13.888889 /
 * 16.666667; flat 560 = EXACTLY 2/3; spline 604.8 N.m, face 1190.476 N,
 * tau_face 4.960317, n 3.024 EXACT); M23 the couplings (bolt share 833.333 N,
 * tau_bolt 7.368284, n 5.428672; flange 0.994718, n 25.132741; muff body
 * 0.142103; pin M 25,000 EXACT, sigma 62.169900, n 1.286796, d_req 14.710137;
 * bush p 1.860119, n 1.0752 — THE BUSH GOVERNS).
 * Keys seated FREE vs the FRESH LIVE census (1,229 lessons / 877 distinct
 * keys, dumped 2027-01-01T02:19:30.176Z): md501 [2,1,3,4,1], md502
 * [4,2,0,0,3], md503 [3,3,4,1,0] — pairwise 5/5/5, disjoint from the live
 * bank, the md ch.1-4 banks and every carried seated key.
 * STUDY-NEVER-REPRODUCE absolute — every construction and drawing is OUR OWN
 * from OUR registers; no book figure or example appears here.
 */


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



// seat 5.2 (md502), ENG RUN 59 — machine-design ch.5, lesson 'Keys and Splines Priced'.
// Orchestrator direct-write on the banked spec (spec-md502.md) after the swarm wave died
// empty (the degraded-gateway law, twelfth cycle — the direct-write fallback behind every
// seat, per the RUN 50-58 precedent). Born ELI5 (amendment 17): the voice of
// docs/project/ELI5_PEDAGOGY.md carries the whole seat — tiny sentences, home-first
// analogies, name-and-gloss, warm coach — while every formal anchor and every Cengage
// solution staircase stays (Sol. inline, Now,/So,/Hence, ∴ terminal line, no step numbers).
// REGISTER M22 (keys and splines, all OUR declared numbers):
//   the SAME 40-mm shaft of 5.1 at T_m 200000 N.mm; OUR square key 12x12x70 (the 12x12
//   band serves 38-44 mm shafts).
//   F = 2T/d = 2*200000/40 = 10000 N EXACT (the surface force at the radius).
//   A_shear = w*L = 12*70 = 840 EXACT; tau = F/A = 11.904762 MPa.
//   A_bearing = (t/2)*L = 6*70 = 420 EXACT; sigma_b = 23.809524 MPa.
//   allowables declared 60 / 100 (mild-steel key band): n_shear = 5.04 EXACT,
//   n_bearing = 4.2 EXACT — BEARING GOVERNS.
//   capacity: shear 60*12*70*20 = 1,008,000 N.mm = 1008 N.m; bearing 100*6*70*20 =
//   840,000 N.mm = 840 N.m (governing); n = 840/200 = 4.2 EXACT consistent.
//   required lengths: L_shear = 13.888889, L_bearing = 16.666667 — the 70-mm key clears.
//   flat 12x8: bearing face 4 -> capacity 560,000 = 560 N.m = EXACTLY 2/3 of the square.
//   splines: N 8, h 4, L_s 60, r_m 21, tau_allow 15 declared: capacity 15*8*4*60*21 =
//   604,800 N.mm = 604.8 N.m (0.72 of the key); per-face F = 200000/(8*21) = 1190.476 N,
//   tau_face 4.960317, n 3.024 EXACT.
// The real-book map: Shigley ch.7 (keyways inside the shaft chapter) / 8.14 Keys and Pins
//   named (titles only); Childs 7.2 shaft-hub connection; Khurmi & Gupta the keys/splines
//   unit. Section TITLES only — no book numbers reproduced.
// All numbers ride scripts/pin_check_md5.py (92/92 green at engine truth).
// STUDY-NEVER-REPRODUCE absolute: the registers, the exposition and every drawing are
// OURS; no book figure or book example appears here.

// ------------------------------------------------------------------
// helper family mdR — palette c822, font f822 (seat 5.2 only)
// ------------------------------------------------------------------
const c822 = { ink: '#1f2937', mid: '#6b7280', teal: '#115e59', tealInk: '#1c4d48', amber: '#92400e', rust: '#9a3412', red: '#b91c1c', green: '#166534', panel: '#e7ebe6', sep: '#94a3b8', white: '#ffffff', cream: '#f7fafc' }
const f822 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mdRSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + label + '">' + (Array.isArray(body) ? body.join('') : body) + '</svg>'
const mdRTxt = (x: number, y: number, s: string, size = 13, color = c822.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f822 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '">' + s + '</text>'
const mdRLine = (x1: number, y1: number, x2: number, y2: number, color = c822.ink, w = 2.5, dash = ''): string =>
  '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdRCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c822.ink, sw = 1.8, dash = ''): string =>
  '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdRDot = (x: number, y: number, color = c822.ink, r = 4): string =>
  '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + color + '"/>'
const mdRArrow = (x1: number, y1: number, x2: number, y2: number, color = c822.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = (x2 - ah * Math.cos(ang - 0.42)) + ',' + (y2 - ah * Math.sin(ang - 0.42))
  const p3 = (x2 - ah * Math.cos(ang + 0.42)) + ',' + (y2 - ah * Math.sin(ang + 0.42))
  return mdRLine(x1, y1, x2, y2, color, w) + '<polygon points="' + x2 + ',' + y2 + ' ' + p2 + ' ' + p3 + '" fill="' + color + '"/>'
}
const mdRHalo = (x: number, y: number, s: string, size = 13, color = c822.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f822 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">' + s + '</text>'
const mdRPoly = (pts: [number, number][], color = c822.ink, w = 2.5, fill = 'none', dash = ''): string =>
  '<polyline points="' + pts.map((p) => p[0] + ',' + p[1]).join(' ') + '" fill="' + fill + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdRRect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c822.ink, sw = 1.6, rx = 0, dash = ''): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (rx ? ' rx="' + rx + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdRPill = (cx: number, cy: number, s: string, size = 11.5, color = c822.ink): string => {
  const wHalf = s.length * 3.6 + 12
  return mdRRect(cx - wHalf, cy - 11, 2 * wHalf, 22, c822.panel, c822.sep, 1.2, 11) + mdRTxt(cx, cy + 4, s, size, color, 'middle', '600')
}

export const lessonMd502: Lesson = {
  id: 'md-keys-splines-priced',
  number: '5.2',
  title: 'Keys and Splines Priced',
  concepts: ['keys', 'square key', 'flat key', 'keyway stress concentration', 'shear and bearing pricing', 'splines', 'torque capacity', 'axial slide'],
  prerequisites: ['md-shaft-design-equation'],
  sources: ['eng-md-ch5-shigley-shafts', 'eng-md-ch5-childs-shafts', 'eng-md-ch5-khurmi-shafts', 'eng-md-ch5-gate-lines'],
  blocks: [
    { kind: 'heading', text: 'A chalk in a chalk-holder' },
    { kind: 'para', text: 'The spine is sized — 5.1 shipped 40 mm. Now ask the oldest question on the drawing: HOW does the torque actually get from the shaft into the gear? Steel does not grip steel by wishing. Something small must sit in both parts and take the whole twist. That something is the KEY, and this lesson prices it — then prices the bigger family, the SPLINE, that shares the same job over more faces.' },
    { kind: 'para', text: 'Try the picture a five-year-old already owns. A stick of chalk sits in a chalk-holder, and a little screw presses it tight. Twist the chalk gently: nothing turns in the holder — the screw\u2019s grip and the chalk\u2019s sides carry everything. Twist harder: the chalk SHEARS along a seam inside the holder, or the holder\u2019s edge CRUSHES the chalk\u2019s face. Two ways to fail, and the weaker one goes first. A key in a shaft is the chalk\u2019s seam and face turned into arithmetic — and the designer\u2019s job is knowing which failure knocks first.' },
    { kind: 'callout', tone: 'definition', title: 'The key and its two prices', text: 'A KEY is a piece of stock seated half in a shaft slot (the keyway) and half in a matching hub slot (the keyseat), transmitting torque through two kinds of stress: SHEAR on the mid-height seam of the key and BEARING (crushing) on the projected half-depth face against the hub. The pricing force is the surface force F = 2T/d — the torque acts at the shaft surface, so the arm is the radius d/2. In five-year-old words: the little chalk takes the whole twist at two places — sliced across its middle, or crushed on its side — and whichever runs out first is the price you pay.' },
    { kind: 'terms', items: [
      { term: 'keyway', def: 'the slot milled into the SHAFT for the key — the notch 5.1 priced into Kf' },
      { term: 'keyseat', def: 'the matching slot in the HUB (the gear or pulley bore)' },
      { term: 'square key', def: 'the commonest key: width w equals height t, seated half in shaft half in hub' },
      { term: 'flat key', def: 'the shallower cousin: height t smaller than width w — a shallower slot buys a smaller notch penalty' },
      { term: 'spline', def: 'many keys machined as one: integral teeth over the whole contact length, sharing the load and permitting axial slide' },
      { term: 'torque capacity', def: 'the torque a key or spline can carry before its governing stress hits its allowable — read backwards from the pricing arithmetic' },
      { term: 'Woodruff key', def: 'the half-moon key riding in a semicircular pocket — self-aligning on tapered shafts, at the cost of the deepest slot' },
      { term: 'gib-head key', def: 'a square key with a projecting head so a puller can extract it — the tapered family\u2019s handle' },
      { term: 'involute spline', def: 'the gear-toothed spline: curved flanks share load progressively and roll under slide — the smooth-cruising cousin of the straight-sided spline' },
    ] },
    { kind: 'heading', text: 'The chapter thread and the surface force' },
    { kind: 'para', text: 'Nothing new is declared this lesson — 5.2 rides the SAME register. The shaft is OUR 40 mm countershaft from 5.1; the torque through the key is the SAME steady T = 200,000 N·mm. Even the concentration penalty closes its loop: 5.1 declared Kf = 1.5 for the shaft, and the honest ancestry is the end-milled keyway itself — the stress-concentration band for an end-milled keyway sits near Kt = 2.0-2.14, and with a notch sensitivity q near 0.75 the fatigue factor Kf = 1 + q*(Kt − 1) lands right in the 1.5 band the shaft was sized with. The two seats are one story: the notch the key\u2019s slot cuts is the notch the shaft paid for.' },
    { kind: 'para', text: 'Now the one force that runs the whole lesson. The key transmits torque where the shaft\u2019s SURFACE pushes on it — the arm is the radius, not the diameter. Torque T on a radius arm d/2 gives the surface force F = T/(d/2) = 2T/d. For OUR register: F = 2*200,000/40 = 10,000 N EXACT. Ten thousand newtons pressing the key sideways against its hub face and shearing it along its middle — from a modest 200 N·m. Hold that surprise: keys work HARD. It is why the keyway notch matters (the shaft story) and why the key is priced seriously (this story).' },
    { kind: 'figure', caption: 'The surface force — the torque acts at the radius, so F = 2T/d presses the key sideways at the skin', svg: mdRF1() },
    { kind: 'para', text: 'A word on the slot itself, because the slot is where the two lessons physically meet. The common END-MILLED keyway is cut by a rotating cutter: it ends in a pocket with a rounded bottom — strong grip for the key, but the pocket’s end is a stress raiser with its Kt band near 2.0-2.14 (the band 5.1 priced). The alternative SLED-RUNNER profile is milled by a long cutter passing THROUGH the whole seat: it ends at the shaft surface with gentler exits and a smaller concentration, at the cost of cutting a full-length open slot where the shaft may not want one. Same key, same force arithmetic, different notch — which is why the honest designer reads Kf AFTER choosing the profile, not before. The key’s own arithmetic does not change; the shaft’s does.' },
    { kind: 'para', text: 'The hub side has its own craft: the keyseat is BROACHED — pushed through the bore tooth by tooth — so the hub slot is straight and sized for a slide fit over the key. The FIT is a whole quiet discipline: the key should rock neither in the shaft slot (which frets) nor in the hub slot (which hammers), and shop practice seats keys with a light side-fit and orders the grinding to match. None of that changes a single number below — but it explains why the same 12x12 stock is ordered with fit tolerances, and why a key that rattles loose in service was almost always a fit problem, never a strength problem.' },
    { kind: 'para', text: 'Before the arithmetic, pause on WHY the grip exists at all — the question sounds childish and is not. The gear could be welded to the shaft, and on a machine that never opens, welding is honest engineering: no slot, no notch, no key to price. But real machines are ASSEMBLED — gears are replaced, bearings are serviced, shafts are swapped — and the grip must come apart without destroying either part. That single requirement generates the whole family this lesson prices: the key (cheap stock, cut slots, disassemble with a drift punch), the Woodruff and gib-head variants (the same idea tuned for taper and extraction), the spline (the grip that also slides). Every element this lesson prices is a compromise between transmitting torque TODAY and forgiving a screwdriver TOMORROW. Welding wins the first and forfeits the second; the key family exists for the second. Assembly, not strength, is why keys are on every drawing in the shop — and why the shop stocks key bar by the metre rather than designing each one: the grip is a consumable by philosophy long before the arithmetic proves it.' },
    { kind: 'para', text: 'One more honest material note: the key is almost never exotic steel. OUR register declares mild steel (the 60/100 allowable band) because the key is a SACRIFICIAL standard — bought by the metre, cut with a hacksaw, replaced in minutes. The hierarchy section returns to this: making the grip from exotic steel would be spending money where failure is acceptable and cheap. Reserve the exotics for the shaft itself, where 5.1\u2019s fatigue arithmetic does the choosing. The key\u2019s material is a policy answer, and the policy is replaceability — the arithmetic merely verifies that the policy holds at OUR torque.' },
    { kind: 'heading', text: 'The two failure planes, priced' },
    { kind: 'para', text: 'With the force named, the two ways to fail are two simple areas. The SHEAR plane is the key\u2019s mid-height seam — width w times length L — the plane along which the shaft half tries to slide past the hub half. OUR square key is 12 wide and 70 long: A_shear = 12*70 = 840 mm² EXACT, and the shear stress is tau = F/A_shear = 10,000/840 = 11.904762 MPa. The BEARING face is the projected half-depth against the hub — half the key\u2019s height times the same length, because the key is seated HALF in the shaft and only the upper half presses the hub: A_bearing = (12/2)*70 = 6*70 = 420 mm² EXACT, and sigma_b = 10,000/420 = 23.809524 MPa. Notice the structural accident hiding in the halves: the bearing face is EXACTLY HALF the shear area of a square key, so the same 10,000 N doubles the stress on the crushing face. For a square key, bearing almost always knocks first.' },
    { kind: 'para', text: 'Now the allowables — declared, as every allowable in this book is declared — for a mild-steel key: tau_allow = 60 MPa in shear and sigma_b_allow = 100 MPa in bearing. The margins: n_shear = 60/11.904762 = 5.04 EXACT and n_bearing = 100/23.809524 = 4.2 EXACT. BEARING GOVERNS — 4.2 is the smaller margin, so the crushing face is the binding price. And read the two numbers against 5.1\u2019s shipped shaft margin (2.508481 by the fatigue locus): the key carries MORE margin than the shaft it sits in. That is not waste; it is the correct hierarchy — the shaft is the expensive, hard-to-replace member, so the cheap key must never be the weak link by accident. The key\u2019s arithmetic PROVES the hierarchy instead of hoping for it.' },
    { kind: 'figure', caption: 'The two failure planes — the 840 mm² shear seam at 11.904762 MPa and the 420 mm² bearing face at 23.809524 MPa', svg: mdRF2() },
    { kind: 'derivation', title: 'The capacity ladder, derived once', statement: 'Read the same arithmetic backwards: the largest torque whose governing stress stays inside its allowable is the capacity.', steps: [
      { label: 'shear capacity', explanation: 'the shear plane carries F = tau_allow*w*L, and that force is 2T/d, so T_shear = tau_allow*w*L*d/2: the width, the length, the radius arm — every key dimension earning torque.' },
      { label: 'bearing capacity', explanation: 'the bearing face carries F = sigma_b_allow*(t/2)*L, so T_bearing = sigma_b_allow*(t/2)*L*d/2 — the half-depth face priced at the same radius arm.' },
      { label: 'the governing read', explanation: 'the capacity of the key is the SMALLER of the two — a chain is only as strong as its weakest plane, and for a square key the arithmetic predicts bearing governs (half the area against a 60/100 allowable ratio).' },
      { label: 'our numbers', explanation: 'T_shear = 60*12*70*20 = 1,008,000 N·mm = 1008 N·m and T_bearing = 100*6*70*20 = 840,000 N·mm = 840 N·m — bearing governs, and the margin against OUR 200 N·m is 840/200 = 4.2 EXACT, the same 4.2 the forward walk gave.' },
    ], result: 'Capacity 840 N·m governed by bearing — the same 4.2 margin read forwards as stresses and backwards as torque. The ladder is one arithmetic walked both ways.' },
    { kind: 'example', title: 'The capacity walk in one pass — forwards and backwards agree', steps: [
      'Sol. Forwards: F = 2T/d = 2*200,000/40 = 10,000 N EXACT.',
      'Now, the stresses: tau = 10,000/840 = 11.904762 MPa against 60 (n = 5.04 EXACT); sigma_b = 10,000/420 = 23.809524 MPa against 100 (n = 4.2 EXACT).',
      'So, bearing governs — 4.2 under 5.04.',
      'Backwards: T_shear = 60*12*70*20 = 1008 N·m; T_bearing = 100*6*70*20 = 840 N·m — the capacity is 840 N·m, and 840/200 = 4.2 EXACT again.',
      'Hence the two walks are one arithmetic: whichever direction you read it, the margin is 4.2 and the governing plane is the bearing face.',
      '∴ Capacity 840 N·m, governed by bearing, n = 4.2 EXACT both ways.',
    ], answer: 'The key carries 840 N·m — bearing-governed — a 4.2 EXACT margin over OUR 200 N·m, consistent forwards and backwards.' },
    { kind: 'heading', text: 'How long must it be? The required-length walk' },
    { kind: 'para', text: 'Flip the question a designer actually asks: not what does THIS key carry, but how LONG must a key be to carry the torque with a chosen margin. Invert the capacity forms for L. From shear: L = 2T/(tau_allow*w*d) = 400,000/(60*12*40) = 13.888889 mm. From bearing: L = 2T/(sigma_b_allow*(t/2)*d) = 400,000/(100*6*40) = 16.666667 mm — bearing demands the longer key again, the same hierarchy wearing the length question. OUR shipped key is 70 mm long: it clears the bearing requirement by more than four times, and that surplus is the honest margin the ladder of hub lengths hands you — hub length near 1.5d on a 40 mm shaft is a natural 60-70 mm band, and the key follows the hub, not the other way around, and the walk’s honest job is to prove that the convention holds at OUR torque rather than at somebody else’s.' },
    { kind: 'para', text: 'The assembly sequence closes the length question with hands rather than formulas, and it is worth thirty seconds of respect. The key drops into the shaft slot first, seated with a soft drift and a tap; the hub slides over, its broached seat riding the key\u2019s exposed half; a firm push beds both faces together. Everything the arithmetic priced — the 10,000 N surface force, the 840 and 420 mm² areas, the 5.04 and 4.2 margins — happens through that contact, cold and quiet. When a hub fights the slide, the honest fitter checks the key\u2019s side fit and the burr at the slot ends before reaching for a bigger hammer; a peened burr is the classic thief of the 4.2 margin the drawing promised. Disassembly runs the same film in reverse — drift punch on the key\u2019s exposed end, hub eased off, key lifted — the whole drama priced above, performed in under a minute at the bench. That is the payoff of choosing cheap sacrificial stock: strength on paper and grace in the hands, both at once.' },
    { kind: 'para', text: 'And now the sentence that surprises every newcomer, and it is the deepest fact in the lesson: in practice the arithmetic almost never BINDS. Keys are chosen by the shaft diameter\u2019s band (a 12x12 key serves the 38-44 mm band OUR 40 mm sits in) and cut to the hub\u2019s length — and the walk above then PROVES the choice carries margin instead of guessing it. The tables are condensed history: decades of shops discovered the key that never breaks is the key the shaft\u2019s own band suggests. The arithmetic is how you verify the history against YOUR torque, YOUR allowable, YOUR geometry — the chapter\u2019s whole discipline in one sentence: prove the convention, never trust it blindly.' },
    { kind: 'figure', caption: 'The length walk — shear asks 13.888889 mm, bearing asks 16.666667 mm, and the 70 mm key clears both', svg: mdRF3() },
    { kind: 'heading', text: 'The flat key\u2019s honest price' },
    { kind: 'para', text: 'Why would anyone choose a FLAT key — 12 wide but only 8 tall? Because the keyway slot cut into the shaft is shallower, and a shallower slot is a gentler notch: less metal removed, smaller stress concentration on a shaft that may be thin or already crowded with features. The price is exact and the arithmetic makes no friends: the bearing face drops from (12/2)*70 = 420 to (8/2)*70 = 280 mm², so the bearing capacity falls to 100*4*70*20 = 560,000 N·mm = 560 N·m — EXACTLY 2/3 of the square key\u2019s 840. The depth ratio IS the capacity ratio on the same allowables: the flat key pays precisely one third of its capacity to buy one shallower slot. Whether that trade is wise depends on the shaft: on a chunky 40 mm drive with margin to spare (OUR case — n 4.2 becomes 2.8, still generous), the flat key is thrift; on a shaft near its fatigue limit, the shallower notch is the whole argument.' },
    { kind: 'figure', caption: 'The flat-key price — the shallow 8 mm face pays exactly one third: 840 to 560 N·m', svg: mdRF4() },
    { kind: 'heading', text: 'Splines: many keys as one' },
    { kind: 'para', text: 'When the torque grows, the shaft shrinks relative to it, or the hub must SLIDE along the shaft — the key\u2019s single pair of faces stops being the right tool. The SPLINE is the answer: keys machined integral with the shaft, many teeth around the circumference, engaging matching grooves in the hub. OUR register: 8 straight-sided splines, effective height h = 4 mm, effective length L_s = 60 mm, mean radius r_m = 21 mm, and an allowable tau = 15 MPa declared — splines ride LOWER than keys (60 became 15) because spline faces are case-hardened, often sliding under load, and cannot be inspected as easily as one fat key.' },
    { kind: 'para', text: 'Price it the same way, shared over the faces. Per-face force: F_face = T/(N*r_m) = 200,000/(8*21) = 1190.476 N. Face area h*L_s = 4*60 = 240 mm², so tau_face = 1190.476/240 = 4.960317 MPa and the margin is 15/4.960317 = 3.024 EXACT. Capacity: T = tau_allow*N*h*L_s*r_m = 15*8*4*60*21 = 604,800 N·mm = 604.8 N·m — 0.72 of the square key\u2019s 840, the honest price of shallower faces. So why pay it? Two honest differences the capacity number cannot show. First, the SHARE: a key concentrates the whole story on TWO faces; a spline spreads it over SIXTEEN (8 teeth, two faces each) — local wear, fretting and misfit all divide by sixteen. Second, the SLIDE: a key FORBIDS axial motion by design; a spline INVITES it — the sliding gear\u2019s home, the clutch hub\u2019s travel. Keys grip one position; splines grip a whole path — and the 3.024 EXACT margin says the sixteen-face grip carries OUR torque with room to spare while it does it.' },
    { kind: 'para', text: 'The key family has two more common faces worth naming before the splines, because real drawings carry them. The WOODRUFF key is a half-moon disc sunk in a semicircular pocket: it tilts to meet a slightly misaligned hub and is at home on tapered shaft ends — the price is the DEEPEST slot of the family, the worst notch per unit of capacity, which is exactly why OUR walk stays with square and flat stock. The GIB-HEAD key is a square or flat key grown a head, paired with a slight taper on the seating faces so tightening the hub drives the grip home — the head exists purely for the puller that extracts it. Both are the same arithmetic wearing different clothes: surface force, two areas, two allowables. The lesson\u2019s walk transfers unchanged; only the geometry feeding it changes.' },
    { kind: 'para', text: 'And the splines themselves come in two dialects. OUR register is STRAIGHT-SIDED: flat faces, priced face-by-face as above, the workhorse of sliding hubs. The INVOLUTE spline is gear-teethed: curved flanks whose contact rolls under relative motion and shares load progressively around the circumference, which is why heavy-duty and high-speed pairs choose it — the same share-and-slide virtues, refined. The honest note for the learner: an involute spline\u2019s exact capacity walk needs its own tooth arithmetic (the Lewis ideas the gears chapter will build), so OUR 604.8 N·m register prices the straight-sided form and NAMES the involute upgrade rather than faking its numbers.' },
    { kind: 'figure', caption: 'The share — two faces carry a key\u2019s world; sixteen faces carry a spline\u2019s', svg: mdRF5() },
    { kind: 'figure', caption: 'The decision map — torque class down the side, axial-motion need across the top: the band chooses square, flat, Woodruff or spline honestly', svg: mdRF6() },
    { kind: 'para', text: 'One more honesty line closes the seat, and it belongs to manufacturing. Everything priced above assumed the keys and splines CONCENTRIC and FULL-CONTACT: the hub running true on its grip, every face sharing its appointed share. Reality grades that assumption — a bored-and-broached hub on a milled shaft sits within a few hundredths of a millimetre, faces touch progressively as the first turn beds them in, and the sliding spline\u2019s faces wear from full share to uneven share across years of duty. The margins bought above (4.2, 3.024) are exactly the budget that absorbs that bedding-in — which is the deep reason the hierarchy of the last section wants MORE margin on the grip than on the shaft: the grip\u2019s margin is not idle safety, it is the wear-and-bedding allowance the joint will actually spend. Price it, ship it, and inspect it at service — the key is the cheapest inspection in the machine, and its margin the cheapest insurance.' },
    { kind: 'para', text: 'The torque path deserves one closing look, because it strings every element of the chapter into a single chain. Follow the power: the motor shaft carries torque through ITS key into the coupling half; the coupling (whatever family the machine chose) crosses the joint; the driven-side coupling half hands the torque to the driven shaft through the driven key; and each shaft spends the torque at its own mounted parts through their own keys. The 5.2 arithmetic appears at EVERY key in that chain, and the share logic of the coupling appears at every bolt circle. One force, one arm, one lesson wearing several hats — which is exactly why the chapter taught the surface force once and reused it everywhere: the discipline is not memorizing formulas, it is recognizing the same force-at-an-arm walk under different costumes and pricing each costume\u2019s weakest plane — the seam, the face, the spline flank, the bolt shank: four costumes, one discipline, and the same honest demand at every one of them: name the weakest plane before you sign the drawing.' },
    { kind: 'callout', tone: 'insight', title: 'The honest hierarchy of the joint', text: 'The shaft sized in 5.1 at margin 2.508481 (fatigue-governed), the key at 4.2 (bearing-governed), the spline at 3.02 (face-governed at the lower allowable): the margins DECREASE as the elements get cheaper and more replaceable — and that ordering is designed, not lucky. The wear item may wear; the shaft must not. In five-year-old words: the expensive bone is protected by the cheap pads around it, and each pad\u2019s margin proves the protection.', },
    { kind: 'callout', tone: 'warn', title: 'The two classic blunders', text: 'Blunder one: sizing the key by feel — a bigger key for safety. A bigger key cuts a BIGGER slot: the Kf the shaft paid in 5.1 grows with the key, so over-keying the joint weakens the very member it protects. The band and the hub length choose the key; the arithmetic proves them. Blunder two: forgetting the TWO failure modes and pricing only shear. The bearing face of a square key is half the area — the crushing check is the binding one more often than not, and a key verified in shear alone is a key only half-verified.', },
    { kind: 'quiz', title: 'Check yourself — seat 5.2', items: [
      { q: 'Why does the pricing force use F = 2T/d rather than T/d?',
        options: ['to make the numbers larger', 'because two keys always share the load', 'because the hub doubles the torque', 'because shear needs twice the force of bearing', 'because the key sits at the surface, whose arm is the radius d/2 — so F = T/(d/2) = 2T/d'],
        answer: 4,
        explain: 'Torque is force times arm, and the key is pressed by the shaft SURFACE, whose arm is the radius d/2. Inverting gives F = 2T/d — for OUR shaft 2*200,000/40 = 10,000 N EXACT. No doubling fudge: it is just the radius arm written honestly.' },
      { q: 'OUR square key: shear margin 5.04 EXACT, bearing margin 4.2 EXACT. Which governs, and what structural accident makes it so?',
        options: ['shear — the seam is longer', 'neither — they tie by symmetry', 'bearing — the projected face is exactly half the shear area of a square key', 'shear — steel is weaker in shear', 'bearing — the hub is cast iron'],
        answer: 2,
        explain: 'A square key seated half in the shaft presents (t/2)*L to the hub against w*L on the seam — for a square key that is EXACTLY half the area, so the same 10,000 N doubles the bearing stress. 23.809524 against 100 gives 4.2, under shear\u2019s 5.04: bearing governs.' },
      { q: 'The flat 12x8 key costs exactly how much capacity on OUR register, and what does it buy?',
        options: ['one third (840 to 560 N·m) — and a shallower, gentler slot in the shaft', 'one half — and a lighter key', 'nothing — flat and square keys are interchangeable', 'two thirds — and a shorter hub', 'one quarter — and a cheaper key'],
        answer: 0,
        explain: 'The bearing face drops from (12/2)*70 = 420 to (8/2)*70 = 280 mm², so capacity falls from 840 to 560 N·m — EXACTLY 2/3. The purchase is the shallower shaft slot: less metal removed and a smaller stress concentration where the shaft may be near its fatigue budget.' },
      { q: 'The spline\u2019s capacity (604.8 N·m) is BELOW the square key\u2019s (840 N·m). Why choose the spline anyway?',
        options: ['because the load shares over sixteen faces and the hub can SLIDE axially along the shaft', 'because splines are cheaper to cut', 'because splines run cooler', 'because splines never need lubrication', 'because keys are obsolete'],
        answer: 0,
        explain: 'The capacity read is per-face at a deliberately lower allowable (15 vs 60 MPa — hardened, sliding faces). What the number hides: sixteen loaded faces divide local wear and misfit by sixteen, and the spline is the only grip that PERMITS axial motion — the sliding gear\u2019s home. Keys grip a position; splines grip a path.' },
      { q: 'OUR shipped margins run 2.508481 (shaft, fatigue) then 4.2 (key) then 3.024 (spline faces). What is the honest reading of that ordering?',
        options: ['an accident of the arithmetic', 'evidence the shaft is overdesigned', 'proof the allowables are wrong', 'designed hierarchy: the expensive, hard-to-replace member carries the tightest margin; cheap replaceable items carry more', 'evidence the key should be flat'],
        answer: 3,
        explain: 'The margin ordering is the design intent: the shaft is fatigue-governed at 2.51 because it is the member you cannot swap; the key at 4.2 and the spline faces at 3.02 are sized by band and proven by arithmetic to NEVER be the accidental weak link. The wear item may wear; the bone must not.' },
    ] },
    { kind: 'exercises', title: 'Practice — seat 5.2', sets: [
      { level: 'L1', questions: [
        { q: 'Name the two failure modes of a key and say where each stress lives.',
          solution: [
            'Sol. The key fails two ways: sheared across its mid-height seam, or crushed on its projected face against the hub.',
            'Now, the seam area is w*L (width by length); the bearing face is (t/2)*L (half-depth by length).',
            'So, shear stress rides the seam; bearing (crushing) stress rides the face pressed into the hub.',
            'Hence every key calculation is these two areas against the same surface force — nothing else enters.',
            '∴ Shear on the w*L seam, bearing on the (t/2)*L face.',
          ], answer: 'Shear on the w*L mid-height seam; bearing (crushing) on the (t/2)*L projected face against the hub.' },
        { q: 'Compute the surface force on OUR key: T = 200,000 N·mm on the 40 mm shaft.',
          solution: [
            'Sol. The key is pressed at the shaft surface, so the arm is the radius: F = 2T/d.',
            'Now, F = 2*200,000/40.',
            'So, F = 10,000 N EXACT.',
            'Hence a modest 200 N·m presses the key with ten thousand newtons — keys work hard, which is why the notch they cut matters to the shaft.',
            '∴ F = 10,000 N EXACT.',
          ], answer: 'F = 2T/d = 10,000 N EXACT — the surface force at the radius arm.' },
        { q: 'Why does 5.1\u2019s Kf = 1.5 belong partly to THIS lesson?',
          solution: [
            'Sol. The Kf the shaft was sized with prices the notches at its critical element.',
            'Now, the dominant notch beside the gear is the end-milled keyway itself: the Kt band for an end-milled keyway sits near 2.0-2.14.',
            'So, with notch sensitivity q near 0.75, Kf = 1 + q*(Kt − 1) lands in the 1.5 band.',
            'Hence the keyway cut for THIS lesson\u2019s key is the notch the shaft ALREADY paid for — the two seats are one story, and the material note belongs here too: the key itself stays mild steel, the sacrificial standard, because replaceability is its job description.',
            '∴ The keyway is the notch behind 5.1\u2019s Kf = 1.5.',
          ], answer: 'The end-milled keyway (Kt band 2.0-2.14, q near 0.75) is the notch priced into Kf = 1.5 — the shaft and the key share one story.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Price the shear stress and margin on OUR 12x12x70 key.',
          solution: [
            'Sol. A_shear = w*L = 12*70 = 840 mm² EXACT.',
            'Now, tau = F/A = 10,000/840 = 11.904762 MPa.',
            'So, the margin is n = 60/11.904762 = 5.04 EXACT against the declared allowable.',
            'Hence the seam carries more than five-fold cover — comfortable, and about to lose to bearing.',
            '∴ tau = 11.904762 MPa, n_shear = 5.04 EXACT.',
          ], answer: 'tau = 10,000/840 = 11.904762 MPa; n_shear = 60/11.904762 = 5.04 EXACT.' },
        { q: 'Price the bearing stress and margin on the same key, and name the governing mode.',
          solution: [
            'Sol. A_bearing = (t/2)*L = 6*70 = 420 mm² EXACT.',
            'Now, sigma_b = 10,000/420 = 23.809524 MPa against the declared 100.',
            'So, n_bearing = 100/23.809524 = 4.2 EXACT.',
            'Hence bearing governs (4.2 under shear\u2019s 5.04) — the halved area of a square key doubles the crushing stress.',
            '∴ sigma_b = 23.809524 MPa, n_bearing = 4.2 EXACT — bearing governs.',
          ], answer: 'sigma_b = 23.809524 MPa, n_bearing = 4.2 EXACT — the bearing face governs the key.', figures: [{ caption: 'The two margins side by side: the seam at 5.04, the face at 4.2 — the face is the binding price', svg: mdRS1() }] },
        { q: 'A square key and a flat key carry the same F. Explain in one sentence why the square\u2019s bearing stress is exactly double the flat\u2019s on OUR depths (12 vs 8).',
          solution: [
            'Sol. Bearing stress is F over (t/2)*L.',
            'Now, the square presents (12/2) = 6 of depth; the flat presents (8/2) = 4 — hmm, read the ratio honestly: 6/4 = 1.5, NOT 2.',
            'So, on OUR depths the flat\u2019s bearing stress is 1.5 times the square\u2019s — and its CAPACITY is 2/3 of the square\u2019s, which is where the exact 2/3 lives.',
            'Hence the honest sentence: stress scales as 1/depth, capacity scales with depth, and OUR depths give 6/4 = 1.5 in stress, 4/6 = 2/3 in capacity.',
            '∴ The exact ratio lives in the CAPACITY (2/3); the stress ratio on OUR depths is 1.5.',
          ], answer: 'Bearing stress scales as 1/(t/2): 6/4 = 1.5 on OUR depths; the famous exact 2/3 is the CAPACITY ratio 560/840.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Give the shear and bearing capacities of OUR key and name the governing one.',
          solution: [
            'Sol. T_shear = tau_allow*w*L*d/2 = 60*12*70*20.',
            'Now, that is 1,008,000 N·mm = 1008 N·m.',
            'So, T_bearing = sigma_b_allow*(t/2)*L*d/2 = 100*6*70*20 = 840,000 N·mm = 840 N·m.',
            'Hence the capacity is the SMALLER: 840 N·m, bearing-governed — consistent with the forward margin of 4.2 EXACT.',
            '∴ 1008 N·m shear, 840 N·m bearing — the key carries 840 N·m.',
          ], answer: 'Shear capacity 1008 N·m, bearing capacity 840 N·m — the key is bearing-governed at 840 N·m.' },
        { q: 'How long must a key be to carry OUR 200 N·m? Walk both modes.',
          solution: [
            'Sol. Invert the capacities for L: L = 2T/(tau_allow*w*d) and L = 2T/(sigma_b_allow*(t/2)*d).',
            'Now, L_shear = 400,000/(60*12*40) = 13.888889 mm.',
            'So, L_bearing = 400,000/(100*6*40) = 16.666667 mm — bearing again demands the longer key.',
            'Hence the honest minimum is about 16.7 mm, and the shipped 70 mm clears it four-fold — the hub length, not the stress, chose 70.',
            '∴ L_shear 13.888889, L_bearing 16.666667 — the 70 mm key clears both.',
          ], answer: 'Shear asks 13.888889 mm, bearing 16.666667 mm — the 70 mm key clears both with four-fold room.' },
        { q: 'The hub length on a 40 mm shaft lands near 60-70 mm. Why does the key FOLLOW the hub rather than the reverse?',
          solution: [
            'Sol. The hub exists to carry its own bending and bearing duties on the shaft; the key lives inside the hub\u2019s length.',
            'Now, a key longer than the hub is dead steel — no face to press against; a key shorter than the hub wastes capacity the hub already offers.',
            'So, practice seats key length to hub length (the 1.5d band), and the arithmetic PROVES the margin (4.2 EXACT on OUR walk).',
            'Hence the convention is verified, not obeyed blindly — the chapter\u2019s discipline in one sentence.',
            '∴ The key follows the hub; the arithmetic proves the convention\u2019s margin.',
          ], answer: 'The key follows the hub\u2019s 1.5d band; the walk proves the convention carries n = 4.2 instead of trusting it blindly.' },
      ] },
      { level: 'L4', questions: [
        { q: 'OUR spline register: 8 splines, h = 4, L_s = 60, r_m = 21, tau_allow = 15. Compute the per-face force and face stress at T = 200,000 N·mm.',
          solution: [
            'Sol. The torque acts on the mean-radius arm shared by the teeth: F_face = T/(N*r_m).',
            'Now, F_face = 200,000/(8*21) = 1190.476 N.',
            'So, the face area is h*L_s = 4*60 = 240 mm² and tau_face = 1190.476/240 = 4.960317 MPa.',
            'Hence the margin is 15/4.960317 = 3.024 EXACT — comfortable at the deliberately low spline allowable.',
            '∴ F_face = 1190.476 N, tau_face = 4.960317 MPa, n = 3.024 EXACT.',
          ], answer: 'F_face = 1190.476 N on 240 mm²: tau_face = 4.960317 MPa, n = 3.024 EXACT.', figures: [{ caption: 'The spline share: eight teeth, sixteen faces, each face carrying 1190.476 N at 4.960317 MPa', svg: mdRS2() }] },
        { q: 'Compute the spline\u2019s torque capacity and its ratio against the square key\u2019s 840 N·m.',
          solution: [
            'Sol. Capacity = tau_allow*N*h*L_s*r_m = 15*8*4*60*21.',
            'Now, that product is 604,800 N·mm = 604.8 N·m.',
            'So, the ratio is 604.8/840 = 0.72.',
            'Hence the spline carries LESS per length than the fat square key — shallower faces at a lower allowable — and pays for it with share and slide; the involute dialect refines both virtues further, named here and priced when the gears chapter builds the tooth arithmetic.',
            '∴ Capacity 604.8 N·m, exactly 0.72 of the key\u2019s 840.',
          ], answer: '604.8 N·m — 0.72 of the square key\u2019s capacity, the honest price of shallower faces.' },
        { q: 'A colleague proposes the flat 12x8 key for OUR 40 mm shaft to reduce the keyway notch. What is the honest trade?',
          solution: [
            'Sol. The flat key cuts a shallower slot: less metal removed, a gentler notch on the shaft.',
            'Now, the price: bearing capacity 100*4*70*20 = 560,000 N·mm = 560 N·m against the square\u2019s 840.',
            'So, the margin falls from 4.2 EXACT to 560/200 = 2.8 — still generous against OUR torque.',
            'Hence on OUR chunky 40 mm shaft the trade is thrift; on a shaft near its fatigue limit the shallower notch is the whole argument — read Kf before choosing.',
            '∴ 560 N·m at n = 2.8: an honest trade of one third of the capacity for a gentler shaft notch.',
          ], answer: 'Capacity 560 N·m (margin 2.8, still generous) bought for a shallower, gentler shaft slot — wise on crowded shafts.' },
      ] },
      { level: 'L5', questions: [
        { q: 'A hub must SLIDE along the shaft during operation. Which grip do you specify and why — and what does the arithmetic say about its margin on OUR register?',
          solution: [
            'Sol. A key forbids axial motion by design; the spline is the grip that permits slide.',
            'Now, specify the 8-spline register: F_face = 1190.476 N per face, tau_face = 4.960317 MPa against the 15 allowable.',
            'So, n = 3.024 EXACT — and under repeated slide, the wear budget (not the static margin) will govern in service.',
            'Hence the specification is honest about both: capacity 604.8 N·m proven, and the sliding duty named as the wear driver.',
            '∴ The spline, n = 3.024 EXACT static, with slide duty named as the wear budget\u2019s owner.',
          ], answer: 'The 8-spline: n = 3.024 EXACT on the static walk, capacity 604.8 N·m — and slide duty owns the wear budget in service.' },
        { q: 'Compose the hierarchy sentence for OUR joint: shaft 2.508481 (fatigue), key 4.2 (bearing), spline 3.024 (faces). Why is DECREASING margin toward cheaper items correct design, not sloppiness?',
          solution: [
            'Sol. The margins sit on members of different replaceability and cost.',
            'Now, the shaft is forged, machined, mounted — swapping it is a teardown; the key is a 12x12 bar cut to length; spline faces are already the wear surface.',
            'So, the design keeps the expensive member\u2019s margin tight (2.508481, fatigue-governed) and gives the cheap, replaceable items MORE margin (4.2, 3.024) so they are never the accidental weak link.',
            'Hence decreasing margin toward cheaper items is the hierarchy working: the wear item may wear; the bone must not.',
            '∴ The ordering is designed protection — margins fall as replaceability rises.',
          ], answer: 'Margins fall as replaceability rises: the shaft at 2.508481 is the protected member; the key at 4.2 and spline at 3.024 are the proven, sacrificial grips.' },
      ] },
      { level: 'L6', questions: [
        { q: 'A 45 mm shaft (next band up) carries 250 N·m. Its 14x9 flat key (band 44-50) with an 80 mm length: walk the bearing capacity with OUR allowables and say whether the hierarchy holds.',
          solution: [
            'Sol. Surface force: F = 2T/d = 2*250,000/45 = 11,111.111 N.',
            'Now, bearing face: (9/2)*80 = 360 mm², so sigma_b = 11,111.111/360 = 30.864198 MPa against 100.',
            'So, n_bearing = 100/30.864198 = 3.24 — and the shear seam: 14*80 = 1120 mm², tau = 11,111.111/1120 = 9.920635 MPa, n = 6.04.',
            'Hence bearing governs again (3.24 under 6.04) — the flat key\u2019s shallow face is still the binding plane, and the margin sits between the shaft\u2019s fatigue margin and the key\u2019s square-key cousin, the hierarchy intact.',
            '∴ n_bearing = 3.24, n_shear = 6.04 — bearing governs; the hierarchy holds.',
          ], answer: 'n_bearing = 3.24, n_shear = 6.04: bearing governs the flat key again — the designed hierarchy survives the band change.' },
      ] },
    ],
  },
  ],
}

// ------------------------------------------------------------------
// body figures (hoisted declarations)
// ------------------------------------------------------------------
function mdRF6(): string {
  const g: string[] = []
  const x0 = 90, y0 = 196, w = 440, h = 130
  g.push(mdRRect(30, 26, 540, 224, c822.cream, c822.sep, 1.5, 8))
  g.push(mdRArrow(x0, y0, x0, y0 - h - 10, c822.mid, 1.6))
  g.push(mdRArrow(x0, y0, x0 + w + 10, y0, c822.mid, 1.6))
  g.push(mdRHalo(x0 - 14, y0 - h - 14, 'axial motion needed', 10.5, c822.mid, 'start'))
  g.push(mdRHalo(x0 + w, y0 + 4, 'torque class', 10.5, c822.mid, 'end'))
  g.push(mdRHalo(x0 + 70, y0 - 34, 'square key', 11, c822.tealInk, 'middle', '700'))
  g.push(mdRHalo(x0 + 70, y0 - 50, 'the band default', 9.5, c822.mid))
  g.push(mdRHalo(x0 + 350, y0 - 34, 'SPLINE', 11, c822.tealInk, 'middle', '700'))
  g.push(mdRHalo(x0 + 350, y0 - 50, 'grip a whole path', 9.5, c822.mid))
  g.push(mdRHalo(x0 + 70, y0 - 104, 'flat / Woodruff', 11, c822.amber, 'middle', '700'))
  g.push(mdRHalo(x0 + 70, y0 - 120, 'crowded thin shafts', 9.5, c822.mid))
  g.push(mdRHalo(x0 + 350, y0 - 104, 'involute spline', 11, c822.amber, 'middle', '700'))
  g.push(mdRHalo(x0 + 350, y0 - 120, 'heavy duty in motion', 9.5, c822.mid))
  g.push(mdRTxt(300, 238, 'the band chooses the candidate; the arithmetic of this lesson signs it', 10, c822.mid))
  return mdRSvg(600, 250, 'The key-versus-spline decision map: torque class against axial-motion need, with square, flat, Woodruff and spline families placed', g.join(''))
}

function mdRF1(): string {
  const g: string[] = []
  const cx = 300, cy = 120, R = 62
  g.push(mdRCirc(cx, cy, R, c822.cream, c822.teal, 2.4))
  g.push(mdRCirc(cx, cy, 10, c822.panel, c822.sep, 1.4))
  // the key slot at the top of the shaft, hub face pressing right
  g.push(mdRRect(cx - 18, cy - R - 7, 36, 14, c822.amber, c822.rust, 1.8))
  g.push(mdRRect(cx - 40, cy - R - 30, 80, 22, c822.panel, c822.sep, 1.6, 3))
  g.push(mdRHalo(cx, cy - R - 40, 'hub face presses the key\u2019s side', 10, c822.rust))
  g.push(mdRArrow(cx + R, cy, cx + R + 52, cy, c822.rust, 2.4))
  g.push(mdRHalo(cx + R + 56, cy + 4, 'F = 2T/d = 10,000 N', 11, c822.rust, 'start', '700'))
  g.push(mdRLine(cx, cy, cx + R, cy, c822.mid, 1.6, '4 3'))
  g.push(mdRHalo(cx + 34, cy - 10, 'radius d/2', 10, c822.mid, 'start'))
  g.push(mdRArrow(cx + 30, cy + 40, cx + 60, cy + 66, c822.amber, 1.8))
  g.push(mdRHalo(cx + 64, cy + 72, 'T = 200,000 N·mm twists', 10, c822.amber, 'start'))
  g.push(mdRTxt(cx, cy + R + 26, 'the key lives at the skin: the arm is the radius, so the force is 2T/d', 10, c822.mid))
  return mdRSvg(600, 230, 'The key at the shaft surface: the torque acting at the radius arm d/2 presses the key sideways with force 2T/d', g.join(''))
}

function mdRF2(): string {
  const g: string[] = []
  // key cross-section with the two planes
  g.push(mdRRect(60, 60, 90, 90, c822.amber, c822.rust, 2))
  g.push(mdRLine(60, 105, 150, 105, c822.red, 2.6))
  g.push(mdRHalo(196, 96, 'shear seam w*L = 840 mm²', 11, c822.red, 'start'))
  g.push(mdRHalo(338, 112, 'tau = 11.904762 MPa vs 60 → n 5.04', 10.5, c822.ink, 'end'))
  g.push(mdRRect(60, 58, 90, 5, c822.teal, c822.teal, 1.4))
  g.push(mdRHalo(196, 160, 'bearing face (t/2)*L = 420 mm²', 11, c822.teal, 'start'))
  g.push(mdRHalo(196, 176, 'sigma_b = 23.809524 MPa vs 100 → n 4.2', 10.5, c822.tealInk, 'start'))
  g.push(mdRHalo(196, 200, 'half the area — the face governs', 11, c822.rust, 'start', '700'))
  g.push(mdRRect(360, 60, 180, 90, c822.panel, c822.sep, 1.5, 6))
  g.push(mdRRect(385, 66, 130, 20, c822.teal, c822.teal, 1.6))
  g.push(mdRRect(385, 124, 130, 20, c822.teal, c822.teal, 1.6))
  g.push(mdRHalo(450, 110, 'margins: 5.04 vs 4.2', 11, c822.ink, 'middle', '700'))
  g.push(mdRTxt(300, 216, 'the square key sits half in the shaft — only the upper half presses the hub', 10, c822.mid))
  return mdRSvg(600, 240, 'The key cross-section with the shear seam at 840 square millimetres and the bearing face at 420 square millimetres and their margins', g.join(''))
}

function mdRF3(): string {
  const g: string[] = []
  const y0 = 190
  g.push(mdRLine(40, y0, 560, y0, c822.sep, 1.6))
  const bars: [number, number, string, string][] = [
    [110, 13.888889, '13.89', 'shear asks'], [250, 16.666667, '16.67', 'bearing asks'], [420, 70, '70', 'shipped'],
  ]
  for (const [x, v, lbl, name] of bars) {
    const hh = Math.min(v * 2.2, 118)
    const ship = x === 420
    g.push(mdRRect(x - 26, y0 - hh, 52, hh, ship ? c822.teal : c822.panel, ship ? c822.teal : c822.sep, ship ? 2.2 : 1.5))
    g.push(mdRHalo(x, y0 - hh - 9, lbl, 10.5, ship ? c822.tealInk : c822.ink, 'middle', '700'))
    g.push(mdRTxt(x, y0 + 16, name, 10, c822.mid))
  }
  g.push(mdRHalo(420, y0 - 118 - 24, 'clears both four-fold', 10.5, c822.tealInk))
  g.push(mdRTxt(300, 226, 'the hub\u2019s 1.5d band chose 70 mm — the walk proves the margin, not the reverse', 10, c822.mid))
  return mdRSvg(600, 250, 'The required lengths: shear asks 13.89 millimetres, bearing asks 16.67, the shipped key is 70', g.join(''))
}

function mdRF4(): string {
  const g: string[] = []
  const y0 = 180
  g.push(mdRLine(40, y0, 560, y0, c822.sep, 1.6))
  const bars: [number, number, string, string][] = [[140, 840, '840', 'square 12x12'], [420, 560, '560', 'flat 12x8']]
  for (const [x, v, lbl, name] of bars) {
    const hh = (v / 900) * 120
    const sq = x === 140
    g.push(mdRRect(x - 34, y0 - hh, 68, hh, sq ? c822.teal : c822.amber, sq ? c822.teal : c822.amber, 2))
    g.push(mdRHalo(x, y0 - hh - 9, lbl + ' N·m', 11, sq ? c822.tealInk : c822.rust, 'middle', '700'))
    g.push(mdRTxt(x, y0 + 16, name, 10, c822.mid))
  }
  g.push(mdRArrow(232, 96, 330, 96, c822.rust, 2))
  g.push(mdRHalo(280, 84, 'pays exactly 2/3', 10.5, c822.rust))
  g.push(mdRTxt(300, 226, 'the depth ratio IS the capacity ratio: 4/6 — the shallow slot\u2019s honest price', 10, c822.mid))
  return mdRSvg(600, 250, 'The flat-key price: the square key carries 840 newton-metres, the flat 560 — exactly two thirds', g.join(''))
}

function mdRF5(): string {
  const g: string[] = []
  g.push(mdRRect(30, 46, 250, 140, c822.cream, c822.sep, 1.5, 8))
  g.push(mdRHalo(155, 70, 'KEY: 2 loaded faces', 11.5, c822.ink, 'middle', '700'))
  g.push(mdRRect(120, 86, 70, 12, c822.amber, c822.rust, 1.6))
  g.push(mdRArrow(120, 100, 96, 100, c822.teal, 2))
  g.push(mdRArrow(190, 100, 214, 100, c822.teal, 2))
  g.push(mdRHalo(155, 128, 'no axial motion — ever', 10.5, c822.rust))
  g.push(mdRPill(155, 156, 'concentrates the story', 10, c822.mid))
  g.push(mdRRect(320, 46, 250, 140, c822.cream, c822.sep, 1.5, 8))
  g.push(mdRHalo(445, 70, 'SPLINE: 16 loaded faces', 11.5, c822.ink, 'middle', '700'))
  for (let i = 0; i < 8; i++) {
    const ang = i * Math.PI / 4
    g.push(mdRLine(445 + 22 * Math.cos(ang), 118 + 22 * Math.sin(ang), 445 + 40 * Math.cos(ang), 118 + 40 * Math.sin(ang), c822.teal, 2.6))
  }
  g.push(mdRCirc(445, 118, 14, c822.panel, c822.sep, 1.4))
  g.push(mdRHalo(445, 156, 'shares wear — invites axial slide', 10.5, c822.tealInk))
  g.push(mdRPill(445, 172, 'the sliding gear\u2019s home', 10, c822.mid))
  g.push(mdRTxt(300, 216, 'grip a position or grip a path — the two faces of the same job', 10, c822.mid))
  return mdRSvg(600, 240, 'The key with two loaded faces forbidding axial motion beside the spline with sixteen faces inviting slide', g.join(''))
}

// ------------------------------------------------------------------
// solution figures (exercises)
// ------------------------------------------------------------------
function mdRS1(): string {
  const g: string[] = []
  const y0 = 170
  g.push(mdRLine(40, y0, 560, y0, c822.sep, 1.6))
  const bars: [number, number, string, string][] = [[150, 5.04, '5.04', 'shear seam'], [420, 4.2, '4.2', 'bearing face']]
  for (const [x, v, lbl, name] of bars) {
    const hh = v * 18
    const gov = x === 420
    g.push(mdRRect(x - 30, y0 - hh, 60, hh, gov ? c822.teal : c822.panel, gov ? c822.teal : c822.sep, gov ? 2.2 : 1.5))
    g.push(mdRHalo(x, y0 - hh - 9, lbl, 11, gov ? c822.tealInk : c822.mid, 'middle', '700'))
    g.push(mdRTxt(x, y0 + 16, name, 10, c822.mid))
  }
  g.push(mdRHalo(420, y0 - 4.2 * 18 - 24, 'governs', 10.5, c822.rust))
  g.push(mdRTxt(300, 216, 'same 10,000 N on 840 and on 420 mm² — the halved area halves the margin', 10, c822.mid))
  return mdRSvg(600, 240, 'Solution figure: the shear margin 5.04 beside the governing bearing margin 4.2 on the same key', g.join(''))
}

function mdRS2(): string {
  const g: string[] = []
  g.push(mdRRect(40, 40, 520, 160, c822.cream, c822.sep, 1.5, 8))
  g.push(mdRCirc(300, 120, 66, c822.panel, c822.teal, 2.2))
  for (let i = 0; i < 8; i++) {
    const ang = i * Math.PI / 4
    g.push(mdRLine(300 + 44 * Math.cos(ang), 120 + 44 * Math.sin(ang), 300 + 66 * Math.cos(ang), 120 + 66 * Math.sin(ang), c822.teal, 3))
  }
  g.push(mdRCirc(300, 120, 20, c822.cream, c822.sep, 1.4))
  g.push(mdRHalo(300, 42, '8 teeth x 2 faces = 16 shares', 11, c822.ink, 'middle', '700'))
  g.push(mdRHalo(486, 96, 'per face: 1190.476 N', 10.5, c822.tealInk, 'middle'))
  g.push(mdRHalo(486, 116, 'on 240 mm² → 4.960317 MPa', 10.5, c822.tealInk, 'middle'))
  g.push(mdRHalo(486, 140, 'n = 3.024 EXACT', 11, c822.rust, 'middle', '700'))
  g.push(mdRTxt(300, 226, 'the torque divided by the mean-radius arm, then shared across all sixteen faces', 10, c822.mid))
  return mdRSvg(600, 250, 'Solution figure: the eight-spline register sharing the torque over sixteen faces at 1190.476 newtons each', g.join(''))
}



// seat 5.3 (md503), ENG RUN 59 — machine-design ch.5, lesson 'Couplings and Their Honest
// Flexibility'. Orchestrator direct-write on the banked spec (spec-md503.md) after the
// swarm wave died empty (the degraded-gateway law, twelfth cycle — the direct-write
// fallback behind every seat, per the RUN 50-58 precedent). Born ELI5 (amendment 17): the
// voice of docs/project/ELI5_PEDAGOGY.md carries the whole seat — tiny sentences,
// home-first analogies, name-and-gloss, warm coach — while every formal anchor and every
// Cengage solution staircase stays (Sol. inline, Now,/So,/Hence, ∴ terminal line, no step
// numbers).
// REGISTER M23 (couplings, all OUR declared numbers):
//   OUR protected flange coupling on the 40-mm pair (the 5.1/5.2 thread) at
//   T 200000 N.mm: 4 bolts, shank 12 (M12), bolt circle D1 = 3d = 120; hub 2d = 80,
//   flange t_f = 0.5d = 20.
//   F per bolt = 2T/(n*D1) = 2*200000/(4*120) = 833.333 N EXACT-ish (engine 833.333).
//   A_bolt = pi/4*144 = 113.097; tau_bolt = 7.368284 MPa vs 40 declared: n 5.428672.
//   flange shear at the hub junction = 2T/(pi*d_h²*t_f) = 400000/(pi*6400*20) =
//   0.994718 MPa vs 25 declared (cast-iron band): n 25.132741 — chunk by design.
//   MUFF (sleeve): D = 2d = 80, L = 3.5d = 140: body shear 2T/(pi*D²*L) = 0.142103 —
//   the sleeve is chunk steel; the KEY inside is the working element.
//   BUSHED-PIN FLEXIBLE (same 4 pins, same 833.333): arm 30 -> M_pin = 25000 N.mm EXACT;
//   sigma = 32M/(pi*16³) = 62.169900 vs 80: n 1.286796; d_req = 32M/(pi*80) cube-rooted =
//   14.710137 -> the M16 shipped pin clears.
//   bush: projected 16 x 28 = 448: p = 833.333/448 = 1.860119 vs 2.0 declared:
//   n 1.0752 — THE BUSH GOVERNS: flexibility is paid in rubber.
//   misalignment taxonomy (declared OUR shop tolerances): rigid demands <= 0.05 mm
//   parallel and <= 0.05 degrees angular; flexible forgives <= 0.5 degrees, <= 1 mm
//   parallel, +/- 3 mm axial float.
// The real-book map: Shigley ch.16 'Clutches, Brakes, Couplings, and Flywheels'
//   (16.11 Miscellaneous Clutches and Couplings the flexible shelf, titles only);
//   Childs 7.3 shaft-shaft connection — couplings; Khurmi & Gupta the muff/flange/
//   flexible-bush coupling unit. No book numbers reproduced.
// All numbers ride scripts/pin_check_md5.py (92/92 green at engine truth).
// STUDY-NEVER-REPRODUCE absolute: the registers, the exposition and every drawing are
// OURS; no book figure or book example appears here.

// ------------------------------------------------------------------
// helper family mdS — palette c832, font f832 (seat 5.3 only)
// ------------------------------------------------------------------
const c832 = { ink: '#1f2937', mid: '#6b7280', teal: '#0f766e', tealInk: '#275d59', amber: '#92400e', rust: '#9a3412', red: '#b91c1c', green: '#166534', panel: '#e9ede8', sep: '#94a3b8', white: '#ffffff', cream: '#f7fafc' }
const f832 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mdSSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + label + '">' + (Array.isArray(body) ? body.join('') : body) + '</svg>'
const mdSTxt = (x: number, y: number, s: string, size = 13, color = c832.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f832 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '">' + s + '</text>'
const mdSLine = (x1: number, y1: number, x2: number, y2: number, color = c832.ink, w = 2.5, dash = ''): string =>
  '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdSCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c832.ink, sw = 1.8, dash = ''): string =>
  '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdSDot = (x: number, y: number, color = c832.ink, r = 4): string =>
  '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + color + '"/>'
const mdSArrow = (x1: number, y1: number, x2: number, y2: number, color = c832.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = (x2 - ah * Math.cos(ang - 0.42)) + ',' + (y2 - ah * Math.sin(ang - 0.42))
  const p3 = (x2 - ah * Math.cos(ang + 0.42)) + ',' + (y2 - ah * Math.sin(ang + 0.42))
  return mdSLine(x1, y1, x2, y2, color, w) + '<polygon points="' + x2 + ',' + y2 + ' ' + p2 + ' ' + p3 + '" fill="' + color + '"/>'
}
const mdSHalo = (x: number, y: number, s: string, size = 13, color = c832.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f832 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">' + s + '</text>'
const mdSPoly = (pts: [number, number][], color = c832.ink, w = 2.5, fill = 'none', dash = ''): string =>
  '<polyline points="' + pts.map((p) => p[0] + ',' + p[1]).join(' ') + '" fill="' + fill + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdSRect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c832.ink, sw = 1.6, rx = 0, dash = ''): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (rx ? ' rx="' + rx + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdSPill = (cx: number, cy: number, s: string, size = 11.5, color = c832.ink): string => {
  const wHalf = s.length * 3.6 + 12
  return mdSRect(cx - wHalf, cy - 11, 2 * wHalf, 22, c832.panel, c832.sep, 1.2, 11) + mdSTxt(cx, cy + 4, s, size, color, 'middle', '600')
}

export const lessonMd503: Lesson = {
  id: 'md-couplings-flexibility',
  number: '5.3',
  title: 'Couplings and Their Honest Flexibility',
  concepts: ['shaft couplings', 'muff coupling', 'flange coupling', 'bolt circle share', 'bushed-pin flexible coupling', 'misalignment', 'rubber bush wear', 'critical speed'],
  prerequisites: ['md-keys-splines-priced'],
  sources: ['eng-md-ch5-shigley-shafts', 'eng-md-ch5-childs-shafts', 'eng-md-ch5-khurmi-shafts', 'eng-md-ch5-gate-lines'],
  blocks: [
    { kind: 'heading', text: 'Two garden hoses and a connector' },
    { kind: 'para', text: 'The spine is sized (5.1), the grip is priced (5.2) — and one honest question remains: shafts come in PIECES. A motor shaft and a pump shaft are made separately, mounted separately, serviced separately. Something must join them, transmit the torque across the joint, and forgive the small sins of assembly. That something is the COUPLING, and this lesson prices its three classic faces — and is honest about what each one forgives and what each one demands.' },
    { kind: 'para', text: 'Try the picture a five-year-old already owns. Two garden hoses join through a connector, and the connector has opinions. The cheap rigid one demands the hoses line up PERFECTLY — a tiny kink and it leaks at the joint every time. The expensive one with the rubber ring forgives a small kink, and it forgives it by LETTING THE RUBBER DO THE BENDING — the rubber flexes so the plastic does not. Shaft couplings are the same trade priced in steel and rubber: the rigid families demand alignment and pay nothing per turn; the flexible family forgives misalignment and pays in rubber that ages. The whole lesson is learning to say WHICH payment each coupling makes.' },
    { kind: 'callout', tone: 'definition', title: 'Coupling, misalignment, and the honest ledger', text: 'A COUPLING joins two shafts end to end to transmit torque. Its whole design question is MISALIGNMENT — the imperfection of the join — in three kinds: ANGULAR (the two axes cross at a small angle), PARALLEL (the axes stay parallel but sit offset), and AXIAL (the ends drift apart or together along the line). Rigid couplings correct nothing and demand alignment; flexible couplings forgive some of all three by deforming an elastic element. In five-year-old words: the connector between the hoses either refuses to bend (and you must line the hoses up by hand) or bends a little itself (and wears out doing its job).', },
    { kind: 'terms', items: [
      { term: 'muff (sleeve) coupling', def: 'a hollow cylinder slipped over both shaft ends with a key through the whole length — the simplest rigid join' },
      { term: 'flange coupling', def: 'two discs bolted face to face, one on each shaft — the rigid workhorse of power drives' },
      { term: 'bolt circle (PCD)', def: 'the circle the bolts sit on; its radius is the arm the bolt forces act through' },
      { term: 'bushed-pin coupling', def: 'the flexible classic: pins through one flange ride in rubber bushes pressed into the other' },
      { term: 'flexible element', def: 'the part that bends so the steel does not — rubber bushes, discs, gear meshes or springs' },
      { term: 'critical speed', def: 'the spin rate where shaft deflection runs away — lowered when a coupling adds mass mid-span' },
    ] },
    { kind: 'heading', text: 'The misalignment ledger' },
    { kind: 'para', text: 'Before any arithmetic, build the ledger every coupling is judged on. ANGULAR misalignment: the two shaft axes cross at a small angle — the joint bends once per revolution, which fatigues whatever bends. PARALLEL (offset) misalignment: the axes stay parallel but sit a fraction of a millimetre apart — the joint cycles sideways once per revolution too. AXIAL misalignment: thermal growth, assembly gaps and thrust push the ends together and apart along the line. Each family of coupling answers each kind: with a stiff no, a measured forgiveness, or a priced elasticity.' },
    { kind: 'para', text: 'OUR register declares the shop tolerances, as every number in this book is declared: the RIGID families (muff, flange) demand parallel within 0.05 mm and angular within 0.05 degrees — essentially a dial-indicator discipline at assembly. The FLEXIBLE family forgives angular to 0.5 degrees, parallel to 1 mm, and carries axial float of plus or minus 3 mm. Read those numbers as a tenfold world: the flexible coupling forgives misalignment an order of magnitude larger than the rigid one demands — and charges for it continuously, in rubber that ages, in a joint whose precision is CONSUMED, not held. Neither is better; each is honest about its price. The rest of the lesson prices the two rigid classics and the flexible classic, all on the SAME torque thread the chapter has ridden since 5.1 — one register, three costumes, and a ledger that never hides a number.' },
    { kind: 'figure', caption: 'The misalignment taxonomy — angular, parallel and axial: the three sins every coupling either refuses or forgives', svg: mdSF1() },
    { kind: 'para', text: 'How does a shop actually ACHIEVE the rigid families\u2019 demanding numbers? With the dial indicator and the soft-foot ritual, worth naming because it is where the alignment price is physically paid. The indicator rides one coupling hub while the shaft is barred by hand, reading the runout at four clock positions; the FEET of the motor are then checked one by one — a soft foot (one foot floating on a bad machined face) twists the frame minutely and shows up as an unrepeatable reading. Shims go under the soft foot, the indicator reads again, and the loop closes when the runout sits inside the coupling\u2019s declared window. Half a day of millwright discipline buys the flange coupling its five-fold bolt margin honestly; skipping the ritual spends the margin where the arithmetic cannot see it — in shafts bending eight times past their window every revolution.' },
    { kind: 'heading', text: 'The muff: a sleeve and one long key' },
    { kind: 'para', text: 'The MUFF (sleeve) coupling is the honest minimum: a hollow cylinder — OUR register declares D = 2d = 80 mm outer, L = 3.5d = 140 mm long — slipped over both shaft ends with a single long key through the whole sleeve. The torque path is charmingly direct: shaft to key to sleeve to key to other shaft. Price the sleeve BODY in shear at the mid-plane where the two shaft ends meet: the body shears over a cylinder of diameter D and length L, tau = 2T/(pi*D²*L) = 400,000/(pi*6400*140) = 0.142103 MPa. Say that number out loud: a seventh of ONE megapascal. Cast steel allows fifty. The sleeve is CHUNK — it will never fail in the body.' },
    { kind: 'para', text: 'So where does the muff actually work? In the KEY — the same arithmetic as 5.2, stretched along 140 mm of length, and in the alignment demand: a long sleeve spanning two independent shafts is a rigid rod between them, so every tolerance error of mounting shows up as bending and bearing the sleeve cannot forgive. The muff teaches the lesson\u2019s first honest sentence: in a rigid coupling, the ARITHMETIC is easy and the ASSEMBLY is hard. All the difficulty is imported at installation time, paid in alignment hours, and re-paid at every re-assembly for the life of the machine — the muff\u2019s five bolts and one sleeve hide zero ongoing cost, which is its honest charm and its honest limitation in one sentence.' },
    { kind: 'heading', text: 'The flange coupling: bolts on a circle' },
    { kind: 'para', text: 'The FLANGE coupling is the rigid workhorse: two short hubs (OUR register: each hub 2d = 80 mm) carry two facing discs (flanges, thickness t_f = 0.5d = 20 mm) joined by bolts on a circle — OUR register: 4 bolts of 12 mm shank on the PCD D1 = 3d = 120 mm. The torque crosses the joint through the bolts: each bolt is sheared at the flange interface, and the SHARE arithmetic is the lesson\u2019s engine. The torque acts on the bolt circle\u2019s radius arm (D1/2 = 60 mm), so the total tangential force at the circle is 2T/D1, split across the bolts: F per bolt = 2T/(n*D1) = 2*200,000/(4*120) = 833.333 N. That number — the SAME force the key of 5.2 felt as 10,000 N at the shaft surface — is the coupling\u2019s whole load story, spread politely across four bolts.' },
    { kind: 'para', text: 'Price the bolts. Shear area of an M12 shank: A = pi/4*144 = 113.097 mm², so tau = 833.333/113.097 = 7.368284 MPa against the declared 40: n = 5.428672. Price the flange too — it shears at the HUB junction, where the hub meets the web, over a cylinder d_h = 80 by t_f = 20: tau = 2T/(pi*d_h²*t_f) = 400,000/(pi*6400*20) = 0.994718 MPa against 25 declared (the cast-iron band): n = 25.132741. Twenty-five. The flange is CHUNK by design — cast iron is cheap in compression and the flange\u2019s real job is STIFFNESS (the two discs must behave as one rigid plate), not strength. And the key inside each hub? The 5.2 walk, unchanged — the coupling never replaces the key; it carries the shafts whose key carries the torque.' },
    { kind: 'figure', caption: 'The flange coupling — four bolts on the 120 mm circle share 833.333 N each; the flange shears at the hub junction with room to spare', svg: mdSF2() },
    { kind: 'para', text: 'A note on how OUR register was built, because the flange coupling is where the declared-numbers discipline earns its keep the hardest. The bolts, the PCD, the hub and flange proportions were declared FIRST — 4 bolts of M12, D1 = 3d, hub 2d, t_f = 0.5d — all inside the proportion bands the element design practice uses for this class of coupling. Only THEN did the walk price them: share 833.333 N, bolt stress 7.368284 MPa, flange stress 0.994718 MPa. The honest reader will ask why declare before pricing rather than sizing after: because couplings are chosen from a catalogue, not forged from algebra — the designer picks the nearest standard coupling to the torque class, then PROVES the pick with exactly the walk above, and rejects the pick if the walk disagrees. Declare-then-prove is not a shortcut around design; it is what catalogue selection looks like when it is done honestly — the band chooses the candidate, the arithmetic signs it.' },
    { kind: 'derivation', title: 'The bolt share, derived once honestly', statement: 'Torque T crosses the joint through n bolts on a circle of diameter D1; the share follows from the moment arm.', steps: [
      { label: 'the total tangential push', explanation: 'the torque needs a force at the bolt circle: F_total * (D1/2) = T, so F_total = 2T/D1 — the arm is the circle\u2019s RADIUS, the same radius-arm logic the key\u2019s 2T/d used at the shaft surface.' },
      { label: 'the polite split', explanation: 'the n bolts share F_total equally: F per bolt = 2T/(n*D1) — for OUR register 2*200,000/(4*120) = 833.333 N per bolt.' },
      { label: 'the honest caveat', explanation: 'the equal share assumes precise hole positions and fitted bolts; sloppy hole grids let one bolt take a greedy share — which is why the n = 5.43 margin exists: it absorbs the grid\u2019s imperfection, the same bedding-in allowance the key\u2019s 4.2 carried.' },
      { label: 'our read', explanation: 'tau_bolt = 833.333/113.097 = 7.368284 MPa against 40 declared — five-fold-plus cover, sized by the shank the bolt class provides, proven by the walk.' },
    ], result: 'F per bolt = 2T/(n*D1) = 833.333 N — one radius arm, a polite four-way split, and a margin that forgives the hole grid.' },
    { kind: 'example', title: 'The flange walk in one pass — bolts and flange', steps: [
      'Sol. The share: F per bolt = 2T/(n*D1) = 2*200,000/(4*120) = 833.333 N.',
      'Now, the bolt shear: A = pi/4*144 = 113.097 mm², tau = 833.333/113.097 = 7.368284 MPa.',
      'So, n_bolt = 40/7.368284 = 5.428672 against the declared allowable.',
      'For the flange at the hub junction: tau = 2T/(pi*80²*20) = 0.994718 MPa against 25 — n = 25.132741, chunk by design.',
      'Hence the coupling\u2019s working element is the bolt set (5.43), the flange is stiffness (25.13), and the key inside does the 5.2 walk unchanged.',
      '∴ F = 833.333 N per bolt, tau = 7.368284 MPa, n = 5.428672; the flange never becomes the story.',
    ], answer: 'Bolt share 833.333 N at tau 7.368284 MPa (n 5.428672); flange 0.994718 MPa (n 25.132741) — the bolts work, the casting is chunk.' },
    { kind: 'heading', text: 'The bushed-pin coupling: flexibility priced' },
    { kind: 'para', text: 'Now the family that FORGIVES. The BUSHED-PIN coupling keeps the flange shape but changes the joint: instead of solid bolts clamping the flanges rigidly, PINS through one flange pass into RUBBER BUSHES pressed in the other — steel pins floating in rubber, the load crossing the joint THROUGH the rubber. The geometry bends where the rubber bends: angular misalignment up to half a degree, parallel to a millimetre, axial float of plus or minus 3 mm (OUR declared register) — all absorbed by the bushes\u2019 elasticity, all paid for in rubber that compresses, shears and ages — the forgiveness is real, and so is the invoice.' },
    { kind: 'para', text: 'Price it on the SAME four-pin circle and the SAME 833.333 N per pin. The pin bends where it projects out of its flange: OUR declared arm is 30 mm (flange 20, plus gap and half-bush), so M_pin = 833.333*30 = 25,000 N·mm EXACT. For the M16 pin (d = 16): sigma = 32*M/(pi*d³) = 32*25,000/(pi*4096) = 62.169900 MPa against the declared 80: n = 1.286796. The sizing walk runs backwards honestly: the required pin at sigma_allow = 80 is d = the cube root of 32*M/(pi*80) = 14.710137 mm — the M16 clears it with a visible but not luxurious margin. Now the bush: the pin\u2019s shank presses on the rubber over the projected area 16 x 28 = 448 mm², so p = 833.333/448 = 1.860119 MPa against the declared 2.0: n = 1.0752. THE BUSH GOVERNS.' },
    { kind: 'figure', caption: 'The bushed-pin anatomy — the pin bends over its 30 mm arm at 62.169900 MPa while the rubber carries 1.860119 MPa and governs', svg: mdSF3() },
    { kind: 'para', text: 'Read that verdict slowly, because it is the lesson\u2019s whole philosophy compressed into one margin: n_pin = 1.286796, n_bush = 1.0752 — the rubber is the weakest link ON PURPOSE. The bush is a standard part: a ring of rubber and steel costing a fraction of the coupling, swapped at service in minutes. The designer DELIBERATELY gives the wear item the smallest margin so that wear happens THERE — not in the pin (expensive to extract), not in the flange (cast), never in the shaft (the teardown). Flexibility is paid in rubber, and the rubber\u2019s margin is the payment schedule. When a bushed coupling grows noisy or develops play, the honest first move is not recalculation — it is replacing four bushes, the cheapest renewal in the machine, and the honest service book reads like the margin table of this lesson read aloud.' },
    { kind: 'callout', tone: 'definition', title: 'The governing-wear-item principle', text: 'A well-designed flexible coupling makes its WEAR ITEM the governing element: the replaceable elastic part carries the smallest margin, so service wear consumes the cheap ring, not the expensive hardware. In five-year-old words: let the eraser on the pencil shrink, never the pencil — and design it so the eraser unscrews.', },
    { kind: 'heading', text: 'The honest comparison' },
    { kind: 'para', text: 'The flexible shelf holds more than our bushed-pin specimen, and the census is worth one honest glance so the register\u2019s choice is seen as a choice. The GEAR coupling crosses the gap with crowned gear teeth in mesh — huge torque capacity in a small diameter, forgiving angularly, but it needs grease and transmits the shocks almost raw (teeth mesh, nothing squishes). The TYRE coupling carries the torque through a rubber tyre bolted between two flanges — generous misalignment, real damping, and the tyre is the wear item, exactly our governing-wear-item principle at larger scale. The DISC coupling crosses through thin steel discs that flex — no rubber to age, near-zero backlash, the choice when speed and precision outrun comfort. OUR bushed-pin register sits in the family\u2019s middle: honest misalignment forgiveness, honest damping, and the cheapest wear item in the machine. Same ledger, different rows — the walk you just priced transfers to every row with new geometry and new declared numbers.' },
    { kind: 'para', text: 'Set the three families side by side and the ledger closes itself. The MUFF: cheapest, one machined sleeve and a key, demands alignment (0.05 mm / 0.05 degrees), forgives nothing, and hides its whole working life in the key. The FLANGE: the power-drive standard, priced in bolts (n 5.43) and stiffness (flange n 25.13), demands the same alignment discipline, and re-opens at service without disturbing the shafts. The BUSHED-PIN: forgives an order of magnitude more (0.5 degrees, 1 mm, 3 mm float), damps the small shocks the rigid couples transmit raw, and pays continuously in bush wear (n 1.0752, the designed weakest link). Rigid couplings price in alignment hours once; flexible couplings price in rubber forever. The honest choice is not which is better — it is which payment the machine can afford where it stands: a coupling across a shop floor that a millwright can dial in gets the flange; a coupling between a motor on its base and a pump that grows and shrinks with temperature gets the bushes.' },
    { kind: 'figure', caption: 'The flexibility ledger — what each family forgives, what each demands, and where each pays', svg: mdSF4() },
    { kind: 'heading', text: 'The bill the flexible coupling sends downstream' },
    { kind: 'para', text: 'One consequence rides out of this lesson into the machine as a whole, and it is the chapter\u2019s closing thread. A coupling sits BETWEEN two spans of shaft, and everything bolted to the line — including the coupling\u2019s own hubs, flanges and pins — is MASS on a rotating, deflecting beam. Add mass mid-span and the first critical speed of the line DROPS: the whirl that 5.1 told you to check before signing now arrives at a lower rpm than the bare-shaft walk promised. A heavy rigid flange pair lowers it a little; a bushed-pin pair, with its longer overhanging pins and bushes, lowers it a little more. The designer\u2019s rule is honest arithmetic, not fear: after choosing the coupling, RE-price the first critical speed of the joined line — the theory-of-machines shelf\u2019s tom-critical-speed-whirling carries the full walk. Flexibility buys forgiveness at the flange and sends the bill downstream to the whirl.' },
    { kind: 'callout', tone: 'insight', title: 'The chapter closes its circle', text: 'The spine was sized (5.1: the equation, the iteration, the ladder), the grip was priced (5.2: two planes, one force at the radius), and the joint is now honest (5.3: what each coupling forgives and what it charges). One register carried all three: the 40 mm countershaft at 200 N·m — Kf 1.5 at the keyway, the key at 10,000 N surface force, the bolts at 833.333 N on the circle. In five-year-old words: the stick is strong enough, the chalk holds it to the wheel, and the connector between sticks forgives a wobble — each part priced, each price paid where it is cheapest.', },
    { kind: 'callout', tone: 'warn', title: 'The two classic blunders', text: 'Blunder one: bolting a flexible coupling onto a misaligned machine and calling it fixed. Flexibility forgives its DECLARED window (0.5 degrees, 1 mm) — ride outside the window and the bushes cook, the pins bend at the 30 mm arm for real, and the failure returns as chewed rubber every service. Align first, then let the forgiveness absorb the residue. Blunder two: pricing a rigid coupling\u2019s bolts and forgetting the alignment discipline is part of the price. A flange coupling with five-fold bolt margin but half-millimetre offset fatigue-bends its shafts every revolution — the arithmetic that passed is not the arithmetic that fails; the alignment is.', },
    { kind: 'para', text: 'Where does the THRUST go? One more path worth naming before the close, because assemblies ask it. Torque is the coupling\u2019s headline duty, but real lines also push: a helical gear pair generates axial force, a pump impeller pulls toward the suction, thermal growth shoves the line endwise. In the rigid families the thrust crosses the joint through the flange FACES — the two discs butt and the friction or the fitted body carries the push, with shoulders on the shafts taking it home. In the bushed-pin family the pins and bushes carry some axial glide BY DESIGN (the plus-or-minus 3 mm float is the feature), and any real thrust must be taken by a separate shoulder or bearing on one side — one anchor per line, decided once, written on the drawing — the coupling forgives drift, it does not anchor it. Say it once and the drawings make sense: the rigid coupling anchors the line, the flexible coupling floats it, and the designer says which one the thrust budget assumes.' },
    { kind: 'para', text: 'And the coupling is a SERVICE ITEM — the only element in this chapter that a maintenance schedule visits on purpose. The inspection walk is short and worth memorizing: listen (a clicking flange coupling or a rattling bushed pin announces wear before any instrument does); feel the temperature (a cooking bush is a misalignment report written in heat); check the keys (the 5.2 walk\u2019s cheap sacrificial stock, lifted and re-seated at overhaul); replace the bushes on the schedule, not on failure — the 1.0752 margin is a BUDGET, and budgets are spent by the calendar as much as by the load. The machines that run for decades are not the ones with perfect couplings; they are the ones whose couplings were designed to be visited, and were visited — the walk above is the visit, priced.' },
    { kind: 'figure', caption: 'The torque-path chain — key to coupling to key: one force-at-an-arm walk wearing several costumes along the line', svg: mdSF5() },
    { kind: 'figure', caption: 'The service walk — listen, feel, check, replace: the coupling is the element the schedule visits on purpose', svg: mdSF6() },
    { kind: 'quiz', title: 'Check yourself — seat 5.3', items: [
      { q: 'The bolt share formula is F = 2T/(n*D1). What is the arm, and why does the same logic appear in 5.2\u2019s key walk?',
        options: ['the bolt diameter — bolts are sized by their own shanks', 'the flange thickness — the load crosses the web', 'the hub length — the longer hub shares more', 'the bolt-circle RADIUS (D1/2), exactly as the key\u2019s surface force used the shaft radius d/2', 'there is no connection between the two'],
        answer: 3,
        explain: 'Torque needs a force times an arm, and the bolts sit on the circle whose radius is the arm: F_total = 2T/D1, split over n bolts. The key\u2019s walk used the SAME logic at the shaft surface (F = 2T/d, arm d/2). One idea — force at the radius — runs the whole chapter.' },
      { q: 'OUR flange coupling: bolt margin 5.428672, flange margin 25.132741. What is the flange\u2019s REAL design job, and why is a 25-fold margin not waste?',
        options: ['strength — the flange must not shear', 'thermal expansion — cast iron grows less than steel', 'balance — the flange counterweights the keyway', 'stiffness — the two discs must behave as one rigid plate, so the flange is deliberately chunk and the margin is a symptom of that, not the goal', 'cost — thick castings are cheaper'],
        answer: 3,
        explain: 'The flange\u2019s job is stiffness: the two discs must transmit torque as one rigid plate, so sections are chunk by design and the shear walk (0.994718 MPa against 25) reads 25.13 — the margin is the SYMPTOM of the stiffness sizing, not a strength target anyone optimized.' },
      { q: 'In the bushed-pin walk, which element governs and why is that the DESIGN rather than an oversight?',
        options: ['the pin at n 1.286796 — pins are meant to bend', 'the flange at n 25.13 — cast iron is weak', 'the key — it always governs', 'nothing governs; all margins are equal', 'the bush at n 1.0752 — the rubber is deliberately the weakest, most replaceable link, so service wear consumes the cheap ring'],
        answer: 4,
        explain: 'The walk lands pin 1.286796, bush 1.0752: the rubber carries the smallest margin ON PURPOSE — the governing-wear-item principle. Wear happens in the four rings swapped at service, never in the pins, flanges or shafts. Flexibility is paid in rubber, and the margin is the payment schedule.' },
      { q: 'A millwright installs a bushed-pin coupling without aligning the motor-pump line, citing the 0.5 degree forgiveness. What is the honest correction?',
        options: ['the coupling will fail immediately — flexibility means zero tolerance', 'the forgiveness is a WINDOW to absorb residue after alignment, not a substitute for it: outside the window the bushes cook and the pins bend for real', 'the bolts must be tightened more', 'the bush pressure must be doubled', 'rigid couplings need no alignment either'],
        answer: 1,
        explain: 'The declared forgiveness (0.5 degrees, 1 mm, 3 mm float) is the budget for assembly residue and thermal drift — not a license to skip the dial indicator. Ride outside the window and the rubber runs hot, the pin\u2019s 30 mm arm bends at full working stress, and the failure returns as chewed bushes. Align first; let the window eat the residue.' },
      { q: 'Why does the coupling choice send a bill to the CRITICAL SPEED of the joined line?',
        options: ['because the coupling adds MASS to the rotating, deflecting line, and added mid-span mass lowers the first critical speed — the whirl must be re-priced on the joined line', 'because couplings vibrate at their own frequency', 'because rubber increases the shaft stiffness', 'because bolt circles unbalance the shaft', 'because keys raise the whirl speed'],
        answer: 0,
        explain: '5.1 told you to check the first critical speed before signing. The coupling bolts hubs, flanges, pins and bushes onto the line — mass on the deflecting beam — and mid-span mass DRAGS the first critical speed down. The honest close: re-price the whirl on the joined line (the whirling arc carries the walk). Flexibility buys forgiveness at the flange and pays downstream at the whirl.' },
    ] },
    { kind: 'exercises', title: 'Practice — seat 5.3', sets: [
      { level: 'L1', questions: [
        { q: 'Name the three kinds of misalignment and give one physical cause of each.',
          solution: [
            'Sol. ANGULAR: the two axes cross at a small angle — a tilted motor pad.',
            'Now, PARALLEL: axes parallel but offset — a pump whose base sits a hair low.',
            'So, AXIAL: the ends drift along the line — thermal growth of a hot pipeline.',
            'Hence every coupling ledger prices all three: a stiff no, a measured forgiveness, or priced elasticity.',
            '∴ Angular, parallel, axial — tilt, offset, drift.',
          ], answer: 'Angular (tilted axes), parallel (offset axes), axial (end float) — caused by mounting, base level, and thermal growth.' },
        { q: 'Why does the muff coupling\u2019s body shear number (0.142103 MPa) tell you where the muff\u2019s REAL working element is?',
          solution: [
            'Sol. The body walk gives tau = 2T/(pi*D²*L) = 0.142103 MPa — a seventh of one megapascal against a fifty-MPa class material.',
            'Now, a stress that far under the allowable means the body will never be the story.',
            'So, the working element is the KEY running the sleeve\u2019s 140 mm — the 5.2 arithmetic at muff length.',
            'Hence the muff\u2019s honest bill is paid at assembly (alignment), not in service stress — and its two shaft ends never need re-machining, which is why the simple sleeve survives on lines that are assembled once and never opened.',
            '∴ The key works; the sleeve is chunk; alignment is the price.',
          ], answer: 'The body is chunk (0.142103 MPa); the long key and the alignment discipline are the muff\u2019s real working elements.' },
        { q: 'What does the flange coupling\u2019s PCD mean, and why does a BIGGER PCD lower the bolt load?',
          solution: [
            'Sol. PCD is the pitch circle diameter the bolts sit on — OUR register 3d = 120 mm.',
            'Now, the share is F = 2T/(n*D1): the load divides by the PCD.',
            'So, a bigger circle is a longer arm — the same torque needs less force at the bolts.',
            'Hence designers put the bolt circle as large as the flange honestly allows — the arm is free torque capacity.',
            '∴ F = 2T/(n*D1): bigger circle, smaller share per bolt.',
          ], answer: 'The PCD is the bolt circle; the share formula divides by it, so a larger circle directly lowers each bolt\u2019s load.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Compute the per-bolt share on OUR flange coupling and the bolt shear stress.',
          solution: [
            'Sol. F per bolt = 2T/(n*D1) = 2*200,000/(4*120).',
            'Now, that is 833.333 N per bolt.',
            'So, the M12 shank area is pi/4*144 = 113.097 mm² and tau = 833.333/113.097 = 7.368284 MPa.',
            'Hence the margin against 40 declared is 5.428672 — sized by the bolt class, proven by the walk.',
            '∴ F = 833.333 N, tau = 7.368284 MPa, n = 5.428672.',
          ], answer: '833.333 N per bolt; tau = 7.368284 MPa on 113.097 mm²; n = 5.428672.', figures: [{ caption: 'The bolt-share walk: one radius arm, four bolts, 833.333 N each, sheared at the interface', svg: mdSS1() }] },
        { q: 'Walk the flange shear at the hub junction and interpret the 25.132741 margin.',
          solution: [
            'Sol. tau = 2T/(pi*d_h²*t_f) = 400,000/(pi*6400*20).',
            'Now, that is 0.994718 MPa against the declared 25.',
            'So, n = 25.132741.',
            'Hence the margin says the flange was sized for STIFFNESS (the discs must act as one plate), not strength — the number is a symptom of chunk, not a target.',
            '∴ tau = 0.994718 MPa, n = 25.132741 — stiffness sizing, not strength sizing.',
          ], answer: '0.994718 MPa, n = 25.132741: the flange is stiffness-sized, and the huge margin is the symptom.' },
        { q: 'The bushed-pin coupling uses the same 833.333 N per pin. Where does that force bend the pin, and over what arm?',
          solution: [
            'Sol. Each pin projects out of its flange and floats in the opposite bush; the load crosses through the rubber.',
            'Now, the bending happens at the flange face where the cantilever is clamped, over OUR declared arm of 30 mm (flange 20 plus gap and half-bush).',
            'So, M_pin = 833.333*30 = 25,000 N·mm EXACT.',
            'Hence the pin walk is a cantilever walk — the arm is the geometry of forgiveness, and longer arms (thicker gap stacks) raise the moment.',
            '∴ The pin bends at the flange face over the 30 mm arm: M = 25,000 N·mm EXACT.',
          ], answer: 'At the flange face, cantilevered over the 30 mm arm: M_pin = 25,000 N·mm EXACT.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Price the M16 pin\u2019s bending stress and margin, then walk the required diameter.',
          solution: [
            'Sol. sigma = 32*M/(pi*d³) = 32*25,000/(pi*4096).',
            'Now, that is 62.169900 MPa against the declared 80: n = 1.286796.',
            'So, the required diameter at 80 is d = the cube root of 32*25,000/(pi*80) = 14.710137 mm.',
            'Hence the M16 clears the requirement with visible but honest room — and the margin is THIN by design, because the bush below governs anyway.',
            '∴ sigma = 62.169900 MPa, n = 1.286796; required d = 14.710137 mm, the M16 ships.',
          ], answer: 'sigma = 62.169900 MPa (n 1.286796); the walk requires 14.710137 mm and the M16 clears it.' },
        { q: 'Compute the bush bearing pressure and its margin, and say what the margin BUYS in service.',
          solution: [
            'Sol. p = F/(d_p*l_bush) = 833.333/(16*28).',
            'Now, the projected area is 448 mm², so p = 1.860119 MPa against the declared 2.0.',
            'So, n_bush = 1.0752 — the smallest margin in the whole coupling.',
            'Hence the margin is the WEAR BUDGET: the rubber ages, the pressure climbs toward the allowable, and the bush is swapped — by design, at the cheapest point of the machine.',
            '∴ p = 1.860119 MPa, n = 1.0752 — the designed wear budget.', 
          ], answer: 'p = 833.333/448 = 1.860119 MPa, n = 1.0752 — the smallest margin on purpose: it is the wear budget.', figures: [{ caption: 'The governing walk: pin 1.286796, bush 1.0752 — the rubber is the designed weakest link', svg: mdSS2() }] },
        { q: 'State the governing-wear-item principle in one sentence and apply it: which part of a bushed coupling should a service schedule replace FIRST?',
        solution: [
            'Sol. A well-designed flexible coupling makes its wear item the governing element — the replaceable elastic part carries the smallest margin.',
            'Now, OUR walk: pin 1.286796, bush 1.0752.',
            'So, the bushes are the scheduled renewal: four rings, minutes of work, no teardown.',
            'Hence the service schedule replaces bushes first (and inspects pins second) — the design already chose where wear should live.',
            '∴ Replace the bushes; the principle already priced the choice.',
          ], answer: 'The bushes — the walk already made the rubber the governing (wear-first) element; the schedule follows the margins.' },
      ] },
      { level: 'L4', questions: [
        { q: 'A heavier duty needs 6 bolts instead of 4 on OUR coupling. Compute the new share and margin, and name what else changed.',
          solution: [
            'Sol. F per bolt = 2T/(n*D1) = 2*200,000/(6*120).',
            'Now, that is 555.556 N — the same torque over more hands.',
            'So, tau = 555.556/113.097 = 4.911975 MPa and n = 40/4.911975 = 8.143.',
            'Hence the bolts get safer — but the HOLE GRID changed too: six holes weaken the flange web and the grid\u2019s precision matters more; the walk prices the bolts, the shop prices the grid.',
            '∴ F = 555.556 N, n = 8.143 — safer bolts, a new grid to machine honestly.',
          ], answer: 'F = 555.556 N per bolt, tau = 4.911975 MPa, n = 8.143 — plus a six-hole grid whose precision is the new cost.' },
        { q: 'A rigid flange coupling runs with 0.4 mm parallel offset — inside no declared tolerance we named. What fails, and where does the arithmetic say the failure lives?',
          solution: [
            'Sol. The rigid pair demands 0.05 mm; 0.4 mm is eight times outside.',
            'Now, every revolution the offset forces the joined shafts to bend: a cyclic bending moment at the flanges and both shaft ends, once per revolution.',
            'So, the failure lives in the SHAFTS — fatigue at the shoulder and keyway notches 5.1 priced — not in the chunky flange (n 25.13) or the fat bolts (n 5.43).',
            'Hence the arithmetic that passed (bolts, flange) is not the arithmetic that fails (shaft fatigue under misalignment); alignment is part of the coupling\u2019s price.',
            '∴ The shafts fatigue; the coupling\u2019s bolt margin never sees the fight.',
          ], answer: 'Per-revolution bending fatigues the shafts at their notches; the passing bolt and flange margins are irrelevant — alignment is part of the price.' },
        { q: 'Why does the bushed-pin coupling DAMP small torque shocks that a rigid coupling transmits raw?',
          solution: [
            'Sol. In the rigid pair, torque crosses steel on steel: the stiffness is enormous, so a torque spike arrives at the driven shaft with nearly its full sharpness.',
            'Now, in the bushed-pin pair the same spike must CROSS THE RUBBER: the bushes shear and compress a little, storing and releasing the energy over milliseconds.',
            'So, the spike arrives softened — the rubber is a tiny, distributed spring in the torque path.',
            'Hence flexible couplings are chosen near shock sources (pump starts, compressor pulses) as much for damping as for misalignment.',
            '∴ The rubber crosses the torque, so it filters it — damping is the flexibility bought and paid for.',
          ], answer: 'The torque crosses the rubber, which flexes under the spike: the bushes act as a distributed spring and soften what a rigid joint would pass raw.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Choose a coupling for (a) a motor-pump line on a common machined base plate, and (b) a line where the pump end grows with process temperature. Justify each with the ledger.',
          solution: [
            'Sol. (a) The machined base holds alignment honestly: the millwright can dial in the 0.05 mm class the rigid families demand.',
            'Now, so the flange coupling fits: bolt margin 5.428672, stiffness by chunk, service re-assembly without disturbing the shafts.',
            'So, (b) thermal growth is an AXIAL plus a slow parallel wander — exactly what the flexible window carries: 0.5 degrees, 1 mm, plus or minus 3 mm float.',
            'Hence (b) takes the bushed-pin pair, with its bush-replacement schedule booked at service.',
            '∴ (a) flange on the machined base; (b) bushed-pin on the growing line — each payment where it is cheapest.',
          ], answer: '(a) flange — alignment is achievable and stiffness wins; (b) bushed-pin — the forgiveness window carries the thermal wander, paid in bush wear.' },
        { q: 'Compose the closing sentence of the chapter: the ONE force logic that ran all three seats, and the three margins it produced.',
          solution: [
            'Sol. The logic: torque is force at a radius arm — at the shaft surface (arm d/2) it gave the key\u2019s 10,000 N; at the bolt circle (arm D1/2 = 60) it gave the bolts\u2019 833.333 N.',
            'Now, the same arm logic priced every seat of chapter 5.',
            'So, the margins: shaft 2.508481 by the fatigue locus, key 4.2 bearing-governed, bolts 5.428672 — and the flexible pair\u2019s bush at 1.0752 as the designed wear budget.',
            'Hence the chapter\u2019s sentence: one idea (force at the radius), four margins, each placed where its member\u2019s replaceability demands.',
            '∴ Force at the radius: 10,000 N at the key, 833.333 N at the bolts, and margins 2.508481 / 4.2 / 5.428672 / 1.0752.',
          ], answer: 'One logic — torque as force at a radius arm — priced the key (10,000 N), the bolts (833.333 N), and the margins 2.508481 / 4.2 / 5.428672 / 1.0752.' },
      ] },
      { level: 'L6', questions: [
        { q: 'A designer proposes doubling the flange thickness to t_f = 40 to halve the flange shear. Price the new margin and judge the proposal honestly.',
          solution: [
            'Sol. tau = 2T/(pi*d_h²*t_f) = 400,000/(pi*6400*40) = 0.497359 MPa.',
            'Now, the margin doubles: n = 25/0.497359 = 50.265482.',
            'So, the proposal buys a number nobody needed — the flange already carried 25.13 for stiffness, not strength.',
            'Hence the honest judgment: reject; the added casting thickens the gap the pins must cross (longer arms in the flexible cousin), adds rotating mass (the whirl bill), and solves a problem that did not exist. Spend the material where the margins are thin: the bush budget and the bolt grid.',
            '∴ n = 50.265482 — a doubled answer to an unasked question; reject and re-read the ledger.',
          ], answer: 'New flange margin 50.265482 — bought at the cost of added mass and longer pin arms. Reject: the margin was never the binding element.' },
      ] },
    ],
  },
  ],
}

// ------------------------------------------------------------------
// body figures (hoisted declarations)
// ------------------------------------------------------------------
function mdSF1(): string {
  const g: string[] = []
  g.push(mdSRect(30, 40, 540, 160, c832.cream, c832.sep, 1.5, 8))
  // angular
  g.push(mdSLine(60, 130, 150, 130, c832.teal, 3))
  g.push(mdSLine(150, 130, 235, 118, c832.teal, 3))
  g.push(mdSHalo(148, 156, 'ANGULAR: axes cross', 11, c832.teal, 'middle', '700'))
  g.push(mdSHalo(148, 172, 'rigid: 0.05° max · flex: 0.5°', 10, c832.mid))
  // parallel
  g.push(mdSLine(300, 120, 390, 120, c832.amber, 3))
  g.push(mdSLine(300, 142, 390, 142, c832.amber, 3))
  g.push(mdSHalo(345, 156, 'PARALLEL: offset', 11, c832.amber, 'middle', '700'))
  g.push(mdSHalo(345, 172, 'rigid: 0.05 mm · flex: 1 mm', 10, c832.mid))
  // axial
  g.push(mdSLine(475, 118, 475, 144, c832.rust, 3))
  g.push(mdSArrow(460, 131, 430, 131, c832.rust, 2))
  g.push(mdSArrow(490, 131, 520, 131, c832.rust, 2))
  g.push(mdSHalo(492, 156, 'AXIAL: drift', 11, c832.rust, 'middle', '700'))
  g.push(mdSHalo(492, 172, 'flex carries ±3 mm', 10, c832.mid))
  g.push(mdSTxt(300, 226, 'three sins, tenfold forgiveness — the ledger every coupling is judged on', 10, c832.mid))
  return mdSSvg(600, 250, 'The misalignment taxonomy: angular axes crossing, parallel offset lines and axial drift arrows with the rigid and flexible tolerances', g.join(''))
}

function mdSF2(): string {
  const g: string[] = []
  const cx = 210
  // two flanges face to face with 4 bolts on the PCD
  g.push(mdSRect(60, 90, 150, 60, c832.panel, c832.teal, 2, 6))
  g.push(mdSRect(210, 90, 150, 60, c832.panel, c832.teal, 2, 6))
  g.push(mdSLine(210, 60, 210, 180, c832.sep, 1.4, '4 3'))
  for (const [bx, by] of [[95, 98], [95, 142], [325, 98], [325, 142]]) {
    g.push(mdSCirc(bx, by, 8, c832.white, c832.rust, 2))
  }
  g.push(mdSHalo(210, 52, '4 bolts M12 on D1 = 120', 11, c832.rust, 'middle', '700'))
  g.push(mdSHalo(135, 122, 'flange 1', 10.5, c832.tealInk))
  g.push(mdSHalo(285, 122, 'flange 2', 10.5, c832.tealInk))
  g.push(mdSHalo(210, 200, 'each bolt shears at the interface: F = 833.333 N, n = 5.428672', 10.5, c832.ink))
  // right panel: the flange shear at hub junction
  g.push(mdSRect(400, 40, 170, 150, c832.cream, c832.sep, 1.5, 8))
  g.push(mdSHalo(485, 62, 'flange at hub junction', 10, c832.ink))
  g.push(mdSHalo(485, 92, 'tau = 0.994718 MPa', 10.5, c832.teal, 'middle', '700'))
  g.push(mdSHalo(485, 112, 'vs 25 → n = 25.132741', 10.5, c832.tealInk))
  g.push(mdSHalo(485, 140, 'chunk by design:', 10, c832.mid))
  g.push(mdSHalo(485, 156, 'stiffness, not strength', 10, c832.mid))
  return mdSSvg(600, 230, 'The flange coupling: two discs with four bolts on the 120 millimetre circle and the hub-junction shear panel', g.join(''))
}

function mdSF3(): string {
  const g: string[] = []
  g.push(mdSRect(40, 40, 520, 160, c832.cream, c832.sep, 1.5, 8))
  // left flange with pins and rubber bushes into right flange
  g.push(mdSRect(70, 80, 120, 90, c832.panel, c832.teal, 2, 6))
  g.push(mdSRect(410, 80, 120, 90, c832.panel, c832.teal, 2, 6))
  for (const py of [98, 152]) {
    g.push(mdSRect(190, py - 7, 60, 14, c832.amber, c832.rust, 1.8, 4))
    g.push(mdSCirc(262, py, 11, c832.white, c832.rust, 1.8))
    g.push(mdSRect(254, py - 10, 34, 20, c832.white, c832.rust, 1.6, 8))
  }
  g.push(mdSHalo(130, 66, 'flange with pins', 10.5, c832.tealInk))
  g.push(mdSHalo(470, 66, 'bushes in the mate', 10.5, c832.tealInk))
  g.push(mdSHalo(300, 44, 'the torque crosses THROUGH the rubber', 11, c832.rust, 'middle', '700'))
  g.push(mdSHalo(300, 210, 'pin: sigma 62.169900 MPa, n 1.286796 — bush: p 1.860119 MPa, n 1.0752 THE GOVERNING MARGIN', 10.5, c832.ink))
  g.push(mdSTxt(300, 232, 'flexibility is paid in rubber — the bush is the wear item by design', 10, c832.mid))
  return mdSSvg(600, 250, 'The bushed-pin coupling: pins projecting from one flange into rubber bushes in the other, with the pin and bush margins', g.join(''))
}

function mdSF4(): string {
  const g: string[] = []
  const y0 = 196
  g.push(mdSLine(40, y0, 560, y0, c832.sep, 1.6))
  const cols: [number, string, string, string][] = [
    [120, 'MUFF', 'demands 0.05 mm / 0.05°', 'pays: alignment hours'],
    [300, 'FLANGE', 'demands 0.05 mm / 0.05°', 'pays: bolt n 5.428672'],
    [480, 'BUSHED-PIN', 'forgives 0.5° / 1 mm / ±3 mm', 'pays: bush n 1.0752'],
  ]
  for (const [x, name, line1, line2] of cols) {
    const flex = x === 480
    g.push(mdSRect(x - 80, 60, 160, 120, flex ? c832.panel : c832.cream, flex ? c832.teal : c832.sep, flex ? 2.2 : 1.5, 8))
    g.push(mdSHalo(x, 84, name, 12, flex ? c832.tealInk : c832.ink, 'middle', '700'))
    const lines1 = line1.split(' / ')
    g.push(mdSTxt(x, 108, lines1[0], 9.5, c832.mid))
    if (lines1[1]) g.push(mdSTxt(x, 122, lines1.slice(1).join(' / '), 9.5, c832.mid))
    g.push(mdSHalo(x, 152, line2, 10, flex ? c832.rust : c832.tealInk))
  }
  g.push(mdSTxt(300, 230, 'rigid pays once in alignment hours; flexible pays forever in rubber — choose the payment the machine can afford', 10, c832.mid))
  return mdSSvg(600, 250, 'The flexibility ledger: three columns for the muff, the flange and the bushed-pin coupling with their demands and payments', g.join(''))
}

// ------------------------------------------------------------------
// solution figures (exercises)
// ------------------------------------------------------------------
function mdSS1(): string {
  const g: string[] = []
  g.push(mdSRect(40, 40, 520, 150, c832.cream, c832.sep, 1.5, 8))
  g.push(mdSCirc(180, 115, 64, c832.panel, c832.teal, 2.2))
  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI / 2 + Math.PI / 4
    g.push(mdSCirc(180 + 44 * Math.cos(ang), 115 + 44 * Math.sin(ang), 9, c832.white, c832.rust, 2))
  }
  g.push(mdSHalo(180, 40, '4 bolts on the radius arm 60', 11, c832.ink, 'middle', '700'))
  g.push(mdSArrow(250, 115, 300, 115, c832.rust, 2.2))
  g.push(mdSHalo(276, 103, 'share', 10, c832.mid))
  g.push(mdSHalo(390, 92, 'F per bolt = 833.333 N', 11, c832.rust, 'middle', '700'))
  g.push(mdSHalo(390, 116, 'tau = 7.368284 MPa on 113.097 mm²', 10.5, c832.ink))
  g.push(mdSHalo(390, 140, 'n = 5.428672 vs 40 declared', 10.5, c832.tealInk))
  g.push(mdSTxt(300, 216, 'one radius arm, a polite four-way split, a margin that forgives the hole grid', 10, c832.mid))
  return mdSSvg(600, 240, 'Solution figure: the bolt-share walk from the circle radius to the 833.333 newton share and its margin', g.join(''))
}

function mdSS2(): string {
  const g: string[] = []
  const y0 = 180
  g.push(mdSLine(40, y0, 560, y0, c832.sep, 1.6))
  const bars: [number, number, string, string, boolean][] = [
    [140, 1.286796, '1.29', 'pin', false],
    [300, 1.0752, '1.08', 'bush — THE GOVERNING MARGIN', true],
    [460, 5.428672, '5.43', 'flange bolts', false],
  ]
  for (const [x, v, lbl, name, gov] of bars) {
    const hh = v * 20
    g.push(mdSRect(x - 30, y0 - hh, 60, hh, gov ? c832.rust : c832.panel, gov ? c832.rust : c832.sep, gov ? 2.2 : 1.5))
    g.push(mdSHalo(x, y0 - hh - 9, lbl, 11, gov ? c832.rust : c832.mid, 'middle', '700'))
    const nm = name.length > 20 ? [name.slice(0, 20), name.slice(20)] : [name]
    nm.forEach((t, i) => g.push(mdSTxt(x, y0 + 16 + i * 14, t, 9.5, c832.mid)))
  }
  g.push(mdSTxt(300, 240, 'the smallest margin sits in the cheapest, most replaceable ring — the design working', 10, c832.mid))
  return mdSSvg(600, 260, 'Solution figure: the margins 1.29 for the pin, 1.08 for the governing bush and 5.43 for the bolts side by side', g.join(''))
}

function mdSF5(): string {
  const g: string[] = []
  g.push(mdSRect(30, 34, 540, 150, c832.cream, c832.sep, 1.5, 8))
  const chain: [number, string][] = [
    [70, 'motor shaft'],
    [160, 'KEY'],
    [250, 'coupling'],
    [340, 'KEY'],
    [430, 'driven shaft'],
  ]
  for (const [x, name] of chain) {
    const hot = name === 'coupling'
    g.push(mdSRect(x - 38, 90, 76, 44, hot ? c832.panel : c832.white, hot ? c832.teal : c832.sep, hot ? 2.2 : 1.6, 6))
    g.push(mdSHalo(x, 117, name, name === 'coupling' ? 11 : 10, hot ? c832.tealInk : c832.mid, 'middle', hot ? '700' : '500'))
  }
  for (let i = 0; i < 4; i++) g.push(mdSArrow(108 + i * 90, 112, 122 + i * 90, 112, c832.rust, 2.2))
  g.push(mdSHalo(300, 70, 'T = 200,000 N·mm crosses the line', 11, c832.rust, 'middle', '700'))
  g.push(mdSHalo(160, 152, 'F = 10,000 N at the skin', 9.5, c832.amber))
  g.push(mdSHalo(250, 170, '833.333 N at the bolts', 9.5, c832.amber))
  g.push(mdSHalo(340, 152, 'F = 10,000 N at the skin', 9.5, c832.amber))
  g.push(mdSTxt(300, 202, 'one force-at-an-arm walk, priced at every costume along the chain', 10, c832.mid))
  return mdSSvg(600, 222, 'The torque path chain: motor shaft, key, coupling, key, driven shaft with the force at each costume', g.join(''))
}

function mdSF6(): string {
  const g: string[] = []
  g.push(mdSRect(30, 34, 540, 170, c832.cream, c832.sep, 1.5, 8))
  const steps: [number, string, string][] = [
    [110, 'LISTEN', 'clicking or rattling announces wear'],
    [235, 'FEEL', 'a cooking bush is a misalignment report'],
    [365, 'CHECK', 'the key lifted and re-seated at overhaul'],
    [485, 'REPLACE', 'bushes on the schedule, not on failure'],
  ]
  for (const [x, name, line] of steps) {
    g.push(mdSCirc(x, 92, 24, c832.panel, c832.teal, 2))
    g.push(mdSHalo(x, 97, name, 10.5, c832.tealInk, 'middle', '700'))
    const words = line.split(' ')
    const l1 = words.slice(0, Math.ceil(words.length / 2)).join(' ')
    const l2 = words.slice(Math.ceil(words.length / 2)).join(' ')
    g.push(mdSTxt(x, 134, l1, 9, c832.mid))
    g.push(mdSTxt(x, 146, l2, 9, c832.mid))
    if (x < 485) g.push(mdSArrow(x + 28, 92, x + 95, 92, c832.sep, 1.6, ))
  }
  g.push(mdSHalo(300, 60, 'the n 1.0752 margin is a BUDGET — spent by the calendar as much as the load', 10.5, c832.rust))
  g.push(mdSTxt(300, 182, 'the machines that run for decades are the ones whose couplings were designed to be visited — and were', 10, c832.mid))
  return mdSSvg(600, 224, 'The service walk: listen, feel, check and replace as the four stations of coupling maintenance', g.join(''))
}



export const chapter5: Chapter = {
  number: 5,
  slug: 'shafts-keys-couplings',
  title: 'Shafts, Keys and Couplings',
  summary:
    'Shafts under combined bending and torsion — the design equation from the distortion-energy theory with shock and fatigue factors; stepped shafts, keyways and stress concentrations; keys (square, flat, splines) priced in shear and bearing; rigid and flexible couplings; and shaft deflection and critical-speed cross-reference to Theory of Machines\u2019 whirling arc.',
  status: 'complete',
  lessons: [lessonMd501, lessonMd502, lessonMd503],
  plannedLessons: [],
}