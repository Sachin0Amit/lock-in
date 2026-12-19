import type { Block, Lesson } from '../../../src/data/library/types'

/* part-som402 — seat 4.2 'Angle of Twist and Power Transmission' (ENG RUN 25,
 * orchestrator-writes — the wave + fast-tier solo relaunch died empty, the
 * 28th-31st record). Every number rides pin_check_sm4.py 189 GREEN at engine
 * truth exactly (W1 the power law: 10 kW at 600 rpm, omega 62.8318531 rad/s,
 * T 159.1549 N·m; W2 the same-torque pair 15 kW at 900 rpm, omega
 * 94.2477796, T 159.1549; W3 stress-governed d 27.2631950 at tau_allow 40;
 * W4 twist-governed branch: phi_allow 2 deg = 0.0349066 rad over L 1000,
 * J_min 59272.8924, d_twist 27.8749474 — TWIST GOVERNS; W5 the multi-
 * segment stack: AB 500 N·m over 500 mm + BC 1200 N·m over 400 mm, d 40 —
 * phi 0.0129310 + 0.0248273 = 0.0377583 rad = 2.1635 deg, jump 700 at B;
 * W6 the diameter sensitivity: phi d40 0.0620681 vs d50 0.0254239, ratio
 * 0.4096, J ratio 2.4414). Helper family somL (stems somL, c402, f402),
 * palette c402 value-identical to the DLD slate. STUDY-NEVER-REPRODUCE
 * absolute: every witness, figure, quiz item and exercise below is OUR OWN.
 * Reference ground: Beer ch.3 Torsion + Gere & Goodno 9e ch.3 + NPTEL
 * IITKGP 105105108 lecs 18-21 + MIT 2.001 (SOURCE_LOG eng-sm-ch04-ground). */

/* ============ figure builders (computed from the pinned bank) ============ */
const c402 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f402 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const somLSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somLTxt = (x: number, y: number, s: string, size = 13, color = c402.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f402}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somLLine = (x1: number, y1: number, x2: number, y2: number, color = c402.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somLRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somLCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somLDot = (x: number, y: number, color = c402.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somLPoly = (pts: [number, number][], color = c402.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somLArrow = (x1: number, y1: number, x2: number, y2: number, color = c402.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somLLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}

/* F1 — the motor-gear-load line + the T-diagram: motor 10 kW 600 rpm,
 * shaft to the load, internal T 159.1549 N·m constant between. */
const somLF1 = (): string => {
  const p: string[] = []
  p.push(somLRect(60, 70, 90, 52, c402.panel, c402.ink, 2, 4))
  p.push(somLTxt(105, 92, 'motor', 12, c402.ink, 'middle', '700'))
  p.push(somLTxt(105, 108, '10 kW · 600 rpm', 10.5, c402.mid))
  p.push(somLLine(150, 96, 400, 96, c402.teal, 4))
  p.push(somLCirc(430, 96, 26, c402.amber, c402.ink, 2))
  p.push(somLTxt(430, 100, 'load', 11, c402.white, 'middle', '700'))
  p.push(somLTxt(275, 84, 'T = 159.1549 N·m constant', 12, c402.tealInk, 'middle', '700'))
  p.push(somLLine(60, 160, 470, 160, c402.sep, 1.6))
  p.push(somLLine(60, 130, 60, 190, c402.sep, 1.6))
  p.push(somLRect(60, 140, 410, 20, c402.green, '', 0, 2))
  p.push(somLTxt(265, 154, 'T internal = 159.1549 N·m (flat between stations)', 11, c402.white, 'middle', '700'))
  p.push(somLTxt(265, 210, 'one motor, one load: the line between them carries the FULL torque', 12, c402.ink))
  return somLSvg(530, 230, 'The motor-gear-load line with its flat internal torque diagram', p.join(''))
}

/* F2 — the P/ω map: the same-torque twins (10 kW@600, 15 kW@900, 20 kW@1200)
 * on one straight line through the origin, slope = T. */
const somLF2 = (): string => {
  const p: string[] = []
  p.push(somLArrow(70, 200, 70, 40, c402.mid, 1.8))
  p.push(somLArrow(70, 200, 500, 200, c402.mid, 1.8))
  p.push(somLTxt(40, 46, 'P (kW)', 11.5, c402.mid))
  p.push(somLTxt(522, 236, 'ω (rad/s)', 11.5, c402.mid, 'end'))
  p.push(somLLine(70, 200, 470, 56, c402.green, 2.6))
  const twins: [number, number, string, string][] = [[62.8318531, 10, '600 rpm', '10 kW'], [94.2477796, 15, '900 rpm', '15 kW'], [125.6637061, 20, '1200 rpm', '20 kW']]
  twins.forEach(([om, kw, rpm, lab], i) => {
    const x = 70 + om * 3.2
    const y = 200 - kw * 7.2
    p.push(somLDot(x, y, c402.red, 5))
    p.push(somLTxt(x, y - 12, lab, 11.5, c402.ink, 'middle', '700'))
    p.push(somLTxt(x, 216, rpm, 10.5, c402.mid))
  })
  p.push(somLTxt(330, 256, 'one straight line: slope = T = 159.1549 N·m', 12.5, c402.ink, 'middle', '700'))
  p.push(somLTxt(330, 240, 'P = T·ω — the ratio P/ω prices the shaft', 12, c402.mid))
  return somLSvg(530, 260, 'The power versus angular speed line carrying the three same-torque twins', p.join(''))
}

/* F3 — the stress-governed design ladder: T → τ_allow → d³ = 16T/(πτ) →
 * d 27.2632 mm (the cube-root read drawn). */
const somLF3 = (): string => {
  const p: string[] = []
  const steps: [string, string][] = [['T', '159.1549 N·m'], ['τ_allow', '40 MPa'], ['d³ = 16T/(πτ)', '20263.2 mm³'], ['d = cube root', '27.2632 mm']]
  steps.forEach(([a, b], i) => {
    const x = 60 + i * 122
    p.push(somLRect(x, 90, 104, 40, i === 3 ? c402.green : c402.panel, i === 3 ? '' : c402.sep, 1.6, 4))
    p.push(somLTxt(x + 52, 106, a, 11.5, c402.ink, 'middle', '700'))
    p.push(somLTxt(x + 52, 122, b, 11, c402.tealInk))
    if (i < 3) p.push(somLArrow(x + 104, 110, x + 122, 110, c402.mid, 2))
  })
  p.push(somLTxt(265, 60, 'the STRESS branch of the design ladder', 12.5, c402.ink, 'middle', '700'))
  p.push(somLTxt(265, 160, 'the cube root is the whole difficulty: d grows as the cube root of T', 12, c402.mid))
  p.push(somLTxt(265, 182, 'double the torque → only 26% more diameter (cube root of 2 = 1.2599)', 12, c402.mid))
  return somLSvg(530, 202, 'The stress-governed design ladder from torque to minimum diameter', p.join(''))
}

/* F4 — the twist-governed branch: both limits as bars (27.2632 stress vs
 * 27.8749 twist) — twist wins, the larger-diameter rule annotated. */
const somLF4 = (): string => {
  const p: string[] = []
  const bars: [string, number, string, string][] = [['stress branch', 27.2631950, c402.green, 'τ_allow 40'], ['twist branch', 27.8749474, c402.amber, 'φ_allow 2°']]
  bars.forEach(([name, v, col, sub], i) => {
    const x = 130 + i * 150
    const hgt = Math.round(v * 2.4)
    p.push(somLRect(x, 200 - hgt, 90, hgt, col, '', 0, 3))
    p.push(somLTxt(x + 45, 196 - hgt, String(v), 12, c402.ink, 'middle', '700'))
    p.push(somLTxt(x + 45, 216, name, 11.5, c402.ink, 'middle', '700'))
    p.push(somLTxt(x + 45, 232, sub, 10.5, c402.mid))
  })
  p.push(somLLine(110, 200, 400, 200, c402.sep, 1.6))
  p.push(somLTxt(390, 96, 'both limits, ALWAYS', 12, c402.red, 'start', '700'))
  p.push(somLTxt(390, 116, 'the larger diameter wins', 12, c402.ink, 'start', '700'))
  p.push(somLTxt(390, 136, 'here: twist governs', 12, c402.amber, 'start', '700'))
  p.push(somLTxt(265, 258, '27.8749 > 27.2632 — the serviceability limit is the stricter master this time', 12.5, c402.ink))
  return somLSvg(530, 278, 'The two design limit bars with the twist branch governing', p.join(''))
}

/* F5 — the multi-segment φ stacking: gear A +500, gear B +700, wall C;
 * AB 500 N·m over 500 mm + BC 1200 N·m over 400 mm, d 40 throughout. */
const somLF5 = (): string => {
  const p: string[] = []
  p.push(somLCirc(70, 84, 22, c402.amber, c402.ink, 2))
  p.push(somLTxt(70, 88, 'A', 11.5, c402.white, 'middle', '700'))
  p.push(somLLine(92, 84, 258, 84, c402.teal, 4))
  p.push(somLCirc(280, 84, 22, c402.amber, c402.ink, 2))
  p.push(somLTxt(280, 88, 'B', 11.5, c402.white, 'middle', '700'))
  p.push(somLLine(302, 84, 460, 84, c402.teal, 4))
  p.push(somLRect(476, 70, 13, 28, c402.ink, '', 0, 2))
  p.push(somLTxt(482, 114, 'C wall', 10.5, c402.mid))
  p.push(somLTxt(70, 46, 'gear A +500 N·m', 11, c402.amber))
  p.push(somLTxt(285, 46, 'gear B +700 N·m', 11, c402.amber))
  p.push(somLTxt(180, 66, 'AB: 500 N·m over 500 mm', 10.5, c402.tealInk))
  p.push(somLTxt(380, 66, 'BC: 1200 N·m over 400 mm', 10.5, c402.tealInk))
  p.push(somLLine(60, 180, 490, 180, c402.sep, 1.6))
  p.push(somLLine(60, 150, 60, 210, c402.sep, 1.6))
  p.push(somLRect(92, 160, 188, 14, c402.green, '', 0, 2))
  p.push(somLRect(302, 132, 158, 42, c402.orange, '', 0, 2))
  p.push(somLTxt(186, 200, 'φ_AB = 0.0129310 rad', 11, c402.green, 'middle', '700'))
  p.push(somLTxt(381, 200, 'φ_BC = 0.0248273 rad', 11, c402.orange, 'middle', '700'))
  p.push(somLLine(280, 174, 280, 132, c402.red, 2.2))
  p.push(somLTxt(288, 126, 'jump 700', 10.5, c402.red, 'start'))
  p.push(somLTxt(275, 228, 'φ_total = 0.0377583 rad = 2.1635° — and the T-diagram jumped by gear B\u2019s own 700', 12, c402.ink))
  return somLSvg(530, 248, 'The two-segment twist stack with the torque jump at gear B', p.join(''))
}

/* F6 — the 1/d⁴ sensitivity curve: φ vs d at T 800, L 1500 — φ_d40 0.0620681,
 * φ_d50 0.0254239 marked; the fourth-power wall labeled. */
const somLF6 = (): string => {
  const p: string[] = []
  p.push(somLArrow(60, 210, 60, 40, c402.mid, 1.8))
  p.push(somLArrow(60, 210, 500, 210, c402.mid, 1.8))
  p.push(somLTxt(34, 44, 'φ (rad)', 11.5, c402.mid))
  p.push(somLTxt(505, 240, 'd (mm)', 11.5, c402.mid, 'end'))
  const dots: string[] = ['<defs><clipPath id="somLF6c"><rect x="0" y="0" width="530" height="210"/></clipPath></defs>']
  for (let i = 1; i <= 12; i++) {
    const d = 20 + i * 3.4
    const phi = 0.0620681 * Math.pow(40 / d, 4)
    const x = 60 + d * 7.6
    const y = 210 - phi * 2200
    dots.push(somLDot(x, y, c402.green, 3))
  }
  dots.push(somLDot(60 + 40 * 7.6, 210 - 0.0620681 * 2200, c402.red, 5))
  dots.push(somLDot(60 + 50 * 7.6, 210 - 0.0254239 * 2200, c402.amber, 5))
  p.push('<g clip-path="url(#somLF6c)">' + dots.join('') + '</g>')
  p.push(somLLine(415, 75, 372, 74, c402.red, 1.2, '3 3'))
  p.push(somLTxt(460, 76, 'd 40: 0.0620681', 11, c402.red, 'middle', '700'))
  p.push(somLLine(450, 138, 445, 150, c402.amber, 1.2, '3 3'))
  p.push(somLTxt(488, 132, 'd 50: 0.0254239', 11, c402.amber, 'middle', '700'))
  p.push(somLTxt(280, 244, 'φ ∝ 1/d⁴ — 25% more diameter cuts the twist by ~59%', 12.5, c402.ink, 'middle', '700'))
  p.push(somLTxt(280, 264, 'the fourth-power wall: stiffness is bought with diameter, expensively', 12, c402.mid))
  return somLSvg(530, 284, 'The twist versus diameter curve showing the fourth-power wall', p.join(''))
}

export const lessonSom402: Lesson = {
  id: 'som-angle-of-twist-power-transmission',
  number: '4.2',
  title: 'Angle of Twist and Power Transmission',
  concepts: ['power transmission', 'P = T·ω', 'angle of twist design', 'stress versus twist limits', 'both-limits rule', 'torque diagram jumps', 'fourth-power wall'],
  objectives: [
    'Convert power and speed into the torque a shaft must carry — P = T·ω with ω in rad/s',
    'Design a shaft on the stress limit and on the twist limit, and know that BOTH must be checked',
    'Identify the governing limit honestly and round UP to the standard size',
    'Stack the angle of twist across multi-segment lines with the T-diagram read first',
    'Feel the fourth-power wall that makes diameter the expensive currency of stiffness',
  ],
  prerequisites: ['som-torsion-formula-earned'],
  sources: ['beer-mechanics-of-materials', 'nptel-iitkgp-som', 'mit-2001-multiaxial-stress'],
  blocks: [
    { kind: 'heading', text: 'From the formula to the engine room' },
    { kind: 'para', text: 'Seat 4.1 earned the two formulas — τ = Tρ/J and φ = TL/(GJ) — and priced one static torque through them. But a transmission shaft is not a static specimen: it SPINS, and its job is to carry power from a motor to a load. Power in rotation has the same product structure power always has — effort times rate — but rotation prices the rate in radians per second, not metres per second. The crank that links the electrical world (kilowatts) to the mechanical one (newton-metres) is one line: P = T·ω. This seat turns that crank until the design of a real shaft falls out, then walks the twist side of the ledger with the same honesty.' },
    { kind: 'para', text: 'The unit ledger first, because it is where every slip is born. Speed in revolutions per MINUTE must enter the formula as ω in radians per SECOND: one revolution is 2π radians and one minute is 60 seconds, so ω = 2π·rpm/60. With P in WATTS and ω in rad/s, T comes out in newton-metres. The register motor — 10 kW at 600 rpm — then prices its torque at ω = 2π·600/60 = 62.8318531 rad/s and T = 10000/62.8318531 = 159.1549 N·m. Write the units on every line and the crank cannot slip; skip them and 159 N·m becomes 9.5 or 955 in one careless move.' },
    { kind: 'equation', latex: 'P = T\\,\\omega \\qquad \\omega = \\frac{2\\pi\\cdot rpm}{60}', note: 'P in watts, ω in rad/s, T in N·m — the three-unit ledger that every power question rides' },
    { kind: 'terms', items: [
      { term: 'power P', def: 'the rate of energy delivery, in watts; in rotation P = T·ω — the product that prices every shaft\u2019s duty' },
      { term: 'angular speed ω', def: 'rotation rate in RADIANS per second; ω = 2π·rpm/60 — the rpm’s converted twin' },
      { term: 'rated torque', def: 'the torque a power line carries, T = P/ω; the only number the shaft actually feels' },
      { term: 'allowable shear stress τ_allow', def: 'the yield stress discounted by a factor of safety; the stress branch\u2019s ceiling' },
      { term: 'allowable twist φ_allow', def: 'the serviceability ceiling on rotation over a span — gears in phase, pointers honest' },
      { term: 'governing limit', def: 'whichever branch demands the larger diameter; the both-limits rule\u2019s verdict' },
      { term: 'torque diagram', def: 'the piecewise census of internal torque along a line — flat between stations, jumping at each gear by its own torque' },
    ] },
    { kind: 'figure', caption: 'The motor-gear-load line: 10 kW at 600 rpm on the left, the load on the right, and the internal torque 159.1549 N·m flat between the stations.', svg: somLF1() },
    { kind: 'para', text: 'Figure F1 is the simplest possible line — one motor, one load — and its T-diagram is flat: between the two stations the shaft carries the full 159.1549 N·m and nothing changes. The honest content of the picture is the DIRECTION of the read: the torque in the shaft is fixed by the power line\u2019s two ends, not by the shaft itself. A weaker motor or a slower one changes the shaft\u2019s duty before any section property is chosen. Design always starts at the power line, never at the steel.' },
    { kind: 'para', text: 'Notice too what the flat diagram already tells a designer before any diameter is chosen: with only two stations, EVERY cross-section works at the full 159.1549 N·m, so no segment can be slimmed for local duty. Multi-station lines will break that flatness — the diagram will step up or down at each gear, and the sizing will follow the steps. The single-span line is the torsion twin of the tie-bar in axial work: uniform duty, uniform section, the simplest honest design. It is the right first case precisely because every complication later is a deviation from it, visible on the diagram.' },
    { kind: 'heading', text: 'The same-torque twins' },
    { kind: 'para', text: 'Now the seat\u2019s best teaching pair. The 15 kW motor at 900 rpm: ω = 2π·900/60 = 94.2477796 rad/s, T = 15000/94.2477796 = 159.1549 N·m — the SAME torque as the 10 kW at 600. And the third twin, 20 kW at 1200 rpm: ω = 125.6637061 rad/s, T = 159.1549 N·m again. Three different motors, three different duties, one torque — because torque prices the RATIO P/ω, and 10/600 = 15/900 = 20/1200 kilowatts per rpm. The shaft does not know how strong the motor is or how fast it spins; it knows only the ratio.' },
    { kind: 'figure', caption: 'The P-ω map: the three same-torque twins — 10 kW@600, 15 kW@900, 20 kW@1200 rpm — sitting on one straight line whose slope is the torque 159.1549 N·m.', svg: somLF2() },
    { kind: 'para', text: 'Figure F2 draws the census: every P-ω pair with the same ratio lies on the same straight line through the origin, and the SLOPE of that line is the torque. High-speed machines ride steep lines — lots of power, little torque, slender shafts. Heavy slow machines ride shallow lines — modest power, huge torque, fat shafts. That is why a 500 kW turbine generator can run on a shaft no thicker than your wrist (30,000 rpm) while a 50 kW lorry engine needs a heavy flywheel shaft (2,000 rpm). The ratio is the whole story.' },
    { kind: 'para', text: 'The twins also carry a practical warning about GEARBOXES, the machines whose whole job is moving a duty along the P-ω line. A reduction gearbox trades speed for torque at (nearly) constant power: 10 kW entering at 3000 rpm leaves at 300 rpm with ten times the torque — 318.3 N·m instead of 31.8. The OUTPUT shaft of a reducer therefore works ten times harder than its input twin of the same diameter, which is why reducer output shafts are visibly fat and why the gearbox rating plate lists torque, not power, as the shaft-side number. Every line in this chapter\u2019s ladder starts by asking: WHERE on the line does this shaft sit?' },
    { kind: 'callout', tone: 'warn', title: 'The torque-is-not-power trap', text: 'The most common design slip is shopping for a shaft by POWER alone — “it is only 10 kW, any shaft will do.” The shaft feels TORQUE, and 10 kW at 5 rpm is a 19,098 N·m monster while 10 kW at 3000 rpm is a 31.8 N·m breeze — a 600-to-1 spread from the same kilowatts. Always convert to T first; the motor\u2019s nameplate kw never twisted anything by itself.' },
    { kind: 'example', title: 'The twins, priced end to end', steps: [
      'Split: price the three same-torque twins through the full unit ledger — ω, T, and the ratio that binds them.',
      'Take: twin one — 10 kW at 600 rpm: ω = 2π·600/60 = 62.8318531 rad/s, T = 10000/62.8318531 = 159.1549 N·m.',
      'Take: twin two — 15 kW at 900 rpm: ω = 94.2477796 rad/s, T = 15000/94.2477796 = 159.1549 N·m.',
      'Take: twin three — 20 kW at 1200 rpm: ω = 125.6637061 rad/s, T = 20000/125.6637061 = 159.1549 N·m.',
      'Check: the ratios — 10/600 = 15/900 = 20/1200 = 0.0166667 kW per rpm; identical ratios, identical torques, to all five decimal places.',
      'Check: on the witness section (d 40, J 251327.4123 mm⁴) all three twins would run τ_max 63.6620 MPa and twist 0.0620681 rad per 1.5 m — three nameplates, one mechanical duty.',
      'Hence: the shaft\u2019s duty lives in the ratio P/ω; the nameplate alone is marketing.',
    ], answer: 'Three motors — 10 kW@600, 15 kW@900, 20 kW@1200 rpm — one torque 159.1549 N·m: the ratio prices the shaft.' },
    { kind: 'heading', text: 'The design ladder: the stress branch' },
    { kind: 'para', text: 'With T known, the stress branch of the design ladder is one inversion of the earned formula. The shaft must keep τ_max = 16T/(πd³) below the allowable τ_allow — the register\u2019s 40 MPa carries the usual allowance discipline (yield 144.3376 discounted for uncertainty, fatigue, and the concentration reads of seat 4.4). Inverting: d³ ≥ 16T/(π·τ_allow) = 16·159154.9431/(π·40) = 20263.2 mm³, and the cube root gives d = 27.2632 mm. The cube root is the branch\u2019s whole difficulty: diameter grows as the cube root of torque, so doubling the duty buys only 26 percent more steel ($2^{1/3}$ = 1.2599).' },
    { kind: 'figure', caption: 'The stress-governed design ladder: torque 159.1549 N·m, allowance 40 MPa, d³ 20263.2 mm³, minimum diameter 27.2632 mm — the cube root drawn as the last rung.', svg: somLF3() },
    { kind: 'para', text: 'The cube-root law deserves one more look, because it is the quiet good news of shaft design. Diameter grows as $T^{1/3}$: a shaft asked to carry EIGHT times the torque needs only twice the diameter. Compare that with the axial world, where area — and weight — grow directly with load, and the torsion designer\u2019s bargain looks almost generous. The same law cuts the other way at the margins: the last percent of torque costs almost nothing in diameter, so conservative allowances are cheap at design time and priceless at 3 a.m. when the overload arrives. The stress branch is the FORGIVING branch — the twist branch, with its fourth power, is where the money goes.' },
    { kind: 'para', text: 'A worked contrast fixes the two branches in the mind side by side, because students remember pairs better than rules. Take the register duty and halve the torque: the stress branch now asks d³ = 16·79577.4716/(π·40) = 10132.1 mm³, so d_stress falls to 21.6 mm — a 21 percent cut on a 50 percent torque cut, the cube-root softness at work. The twist branch asks J_min = 79577.4716·1000/(76923.0769·0.0349066) = 29636.4 mm⁴, so d_twist falls to 23.4 mm — a 16 percent cut. Halve the duty and the TWIST branch still governs (23.4 against 21.6), because halving hurts the fourth-power branch LESS in relative terms than the cube branch: the governing limit can be stubborn under scale changes, and only recomputing both branches reveals who owns the design. The register answer at full duty — 28 mm, twist-governed — stays twist-governed even at half duty; that is the pair\u2019s whole lesson.' },
    { kind: 'heading', text: 'The twist branch — and the both-limits rule' },
    { kind: 'para', text: 'Stress is not the only master. A shaft that carries its torque comfortably may still twist too much: machine tools, timing drives, and long line shafts have SERVICEABILITY limits on rotation — gears must stay in phase, pointers must point, coupling teeth must mesh. The register asks: no more than 2 degrees of twist (0.0349066 rad) over a one-metre span at the working torque. The twist formula inverts to J ≥ T·L/(G·φ_allow) = 159154.9431·1000/(76923.0769·0.0349066) = 59272.8924 mm⁴, and J = πd⁴/32 back-solves to d = 27.8749474 mm — LARGER than the stress branch\u2019s 27.2632. The TWIST limit governs this design.' },
    { kind: 'figure', caption: 'The both-limits rule drawn: stress asks 27.2632 mm, twist asks 27.8749 mm — the larger diameter wins, and twist is this shaft\u2019s stricter master.', svg: somLF4() },
    { kind: 'para', text: 'Figure F4 is the seat\u2019s centerpiece law: check BOTH limits, every time, and take the larger diameter. Neither branch knows the other exists — the stress ladder says nothing about serviceability, the twist ledger says nothing about yield — and a design that checks only one is a design that hopes. The governing limit can flip either way with the numbers: shorter, stiffer spans push the stress branch forward; long, precision lines push the twist branch forward. In seat 4.3\u2019s design variant the stress branch governs — the mirror image, drawn there for the rhyme.' },
    { kind: 'para', text: 'Where do the two ceilings COME from? The stress allowance is material bookkeeping: the shear yield 144.3376 MPa on the register steel, discounted by a factor of safety for load uncertainty, material scatter, and the concentration reads seat 4.4 will price — 40 MPa is roughly a 3.6 discount on yield, a normal static-design posture for shafts that also see fatigue. The twist allowance is MACHINE bookkeeping: a gear pair whose shaft winds up 5° has drifted its mesh by 5° worth of tooth lead — noise, wear, and lost timing; a pointer shaft that twists 2° reads 2° high forever. Neither ceiling subsumes the other, which is why the rule is BOTH, always, with the verdict written down.' },
    { kind: 'para', text: 'When is the twist branch likely to call the size? Three honest predictors, each visible in the branch\u2019s own formula. LONG spans — φ grows directly with L, so a ten-metre line shaft demands ten times the J of a metre-long stub at the same allowance. PRECISION duty — a 2° allowance is strict; a coupling that tolerates 5° relaxes the branch by 2.5×, and the fourth-root means that halves its diameter demand. LIGHT-ALLOY or long-polymer shafts — G 76923.0769 on steel, but about 27,000 on aluminum and under 5,000 on many polymers: the twist branch inflates the diameter by the fourth root of the G ratio, which is why aluminum drive shafts are visibly larger than steel twins at equal stiffness. Stress knows none of this; only the twist branch does.' },
    { kind: 'para', text: 'The close-out habit completes the ladder: the governing minimum 27.8749474 mm is not a catalogue size, so round UP to the standard 28 mm — never down, the allowance discipline forbids it — and RE-CHECK both limits on the chosen size. At d 28: J = π·28⁴/32 = 60343.7117 mm⁴, τ = 159154.9431·14/60343.7117 = 36.9246 MPa (margin 0.9231 of the allowance), φ = 159154.9431·1000/(60343.7117·76923.0769) = 0.0342887 rad = 1.9645° (margin 0.9823 of the 2° limit). Both inside, the design honestly closed — and the margins are tight, which is exactly what a good design looks like: no steel wasted, no limit violated.' },
    { kind: 'callout', tone: 'theorem', title: 'The both-limits rule', text: 'Every transmission-shaft design runs the full ladder: torque from the power line (T = P/ω); the stress branch (d³ ≥ 16T/(π·τ_allow)); the twist branch (J ≥ T·L/(G·φ_allow), d from the fourth root); the GOVERNING diameter is the larger of the two; round UP to the standard size and re-check both limits on the chosen d. A design that skips a branch is not conservative — it is unaudited.' },
    { kind: 'para', text: 'The re-check numbers reward a second read, because they show the shape of an honest close-out. At the chosen d 28 the stress runs at 92.31 percent of its ceiling and the twist at 98.23 percent of its — both margins thin, both positive, and the TWIST margin is the thinner because twist governed. That asymmetry is the design\u2019s signature: the governing limit always runs closest to its ceiling, so a service engineer reading the margins can tell which branch called the size. A design whose non-governing margin is ALSO thin has a nearly-governing second limit — worth noting in the ledger, because a modest duty increase will flip the governance and demand the next size up.' },
    { kind: 'para', text: 'One design habit closes the seat before the costumes: WRITE THE LEDGER, not just the answer. A transmission-shaft design is a small dossier — the power line (source, speed, ratio, T), the two branch demands, the governing verdict, the chosen standard size, the two re-check margins, and the named riders (fatigue, critical speed, concentrations). The dossier costs ten minutes, survives every review, and turns a future duty change from a redesign into a re-check: duty up 20 percent? Re-run three lines and compare. The shafts that fail in service almost never fail because a formula was wrong; they fail because the ledger was never written and the second branch was never checked. The both-limits rule is arithmetic; writing it down is engineering.' },
    { kind: 'heading', text: 'Multi-segment lines: stacking the twist' },
    { kind: 'para', text: 'Real lines have stations between the motor and the wall, and each station\u2019s gear changes the internal torque. The register line: gear A applies +500 N·m, gear B applies +700 N·m further along, and the wall C reacts. The T-diagram reads first (seat 4.1\u2019s grammar): AB carries 500 N·m over its 500 mm, BC carries 1200 N·m over its 400 mm — the jump at B is 700, gear B\u2019s own torque. Then the twist stacks segment by segment, each with its own T and L: φ_AB = 500000·500/(251327.4123·76923.0769) = 0.0129310 rad and φ_BC = 1200000·400/(251327.4123·76923.0769) = 0.0248273 rad, for a total of 0.0377583 rad = 2.1635° at the wall.' },
    { kind: 'figure', caption: 'The two-segment stack: AB twists 0.0129310 rad at 500 N·m, BC adds 0.0248273 rad at 1200 N·m — total 2.1635°, with the 700 jump at gear B marked on the T-diagram.', svg: somLF5() },
    { kind: 'para', text: 'Figure F5 carries two lessons in one picture. First, the stack is a SUM — superposition is licensed because twist is linear in T, the same license chapter 3 used for deformations and seat 4.1 used for stepped shafts. Second, the heavy segment dominates: BC carries 2.4× the torque, and although it is SHORTER (400 against 500 mm), its twist share is nearly twice AB\u2019s. On multi-segment lines, draw the T-diagram first and let it tell you which segment the design must satisfy — the peak internal torque, not the motor\u2019s nameplate, is the shaft\u2019s true duty.' },
    { kind: 'para', text: 'A practical census closes the multi-segment craft, because real lines ask it. Which stations see the PEAK torque? Follow the diagram: the internal torque accumulates from the free end (or the reacting wall, whichever side you cut from), and every gear either adds or subtracts according to the power flow through it — a gear TAKING power off the line subtracts, a gear DELIVERING power to the line adds. The register line’s B station adds 700 (it drives something else on), so the wall-side segment is the loaded one; reverse the flow — B taking power off — and the peak would sit between A and B instead. The diagram is five minutes of arithmetic that redirects the whole design; skip it and the shaft gets sized for the wrong segment, which is how undersized wall-side shafts survive handbooks and fail in service.' },
    { kind: 'heading', text: 'The fourth-power wall' },
    { kind: 'para', text: 'One sensitivity closes the seat, because it prices the currency of stiffness. At fixed torque and length, φ ∝ 1/J ∝ 1/d⁴. The witness shaft\u2019s φ was 0.0620681 rad at d 40; the same duty at d 50 twists 0.0620681·(40/50)⁴ = 0.0254239 rad — 59 percent less twist from 25 percent more diameter. The curve in figure F6 falls off a cliff: stiffness in torsion is bought with diameter, and the exchange rate is brutal. It is the same fourth-power wall the hollow trade rode in seat 4.1 — J lives where the radius is big — and it is why designers reach for diameter (or for the hollow ring) long before they reach for a stronger steel: no material change moves G by more than a few percent, while a bore or a size step moves J by multiples.' },
    { kind: 'figure', caption: 'The 1/d⁴ wall: twist versus diameter at fixed duty — d 40 twists 0.0620681 rad, d 50 only 0.0254239 rad; 25% more diameter buys ~59% less twist.', svg: somLF6() },
    { kind: 'para', text: 'The wall also explains the material-choice hierarchy of transmission design. The register steel\u2019s G is 76923.0769 MPa; alloy steels, even exotic ones, move G by only a few percent — stiffness is a BOND-PROPERTY, nearly invariant across the steel family. Strength, by contrast, doubles and triples across the same family (σ_y 250 on the register, 600+ on a quenched alloy). So the design ladder\u2019s branches shop in different markets: the stress branch can upgrade its material when duty grows, while the twist branch has only diameter and shape to spend. When serviceability governs — as it does here — the honest moves are the geometric ones: bigger d, a hollow ring, or shorter spans. No steel ever invented will twist less per newton-metre at the same size; only geometry buys stiffness.' },
    { kind: 'callout', tone: 'exam', title: 'The exam-corner pattern', text: 'This seat\u2019s examination costumes: the conversion question (rpm → ω → T, always 2π/60); the same-torque pair (compare P/ω ratios, never the numbers alone); the stress branch (d³ = 16T/(πτ_allow), the cube root); the twist branch (J = TL/(Gφ_allow), the fourth root); the governing question (which branch wins and WHY — longer spans and tighter serviceability push twist); the standard-size close-out (round UP, re-check both); the stack (draw the T-diagram, jump at the gear, sum the segments); and the 1/d⁴ read. Name the costume, run the ladder, quote the margins.' },
    { kind: 'callout', tone: 'historical', title: 'Watt\u2019s horsepower and the line-shafting century', text: 'James Watt priced his engines against horses — 33,000 foot-pounds per minute, the horsepower that made power a saleable commodity — and the nineteenth century then spent a hundred years moving that power through factories on LINE SHAFTS: one steam engine, floors of overhead spinning steel, leather belts dropping power to every lathe. The line-shafting engineers were the first torsion designers under duty — they learned the both-limits rule by watching shafts that carried their stress fine but wound up like springs until belts slipped and gears lost phase. The millwright\u2019s rule of thumb — “size for twist, check for stress” — is this seat\u2019s centerpiece law in workshop English. No quotes invented; the practice is the record.' },
    { kind: 'para', text: 'The hand-off: the ladder now runs from kilowatts to a chosen diameter, but every line so far was STATICALLY DETERMINATE — one motor, one load, torques known by cutting and balancing. The moment a shaft is held at BOTH ends, or shares its duty with a neighbor through rigid gears, equilibrium alone goes silent and the walls begin to share the torque in proportions geometry decides. Seat 4.3 opens that ledger: the indeterminate shafts, the compatibility equation, and the four-line design checklist that consolidates the whole chapter\u2019s craft.' },
    { kind: 'para', text: 'One final honesty note before the hand-off, and it belongs to the whole chapter: every design number this seat produced is ELASTIC and STATIC. Real transmission shafts also spin past their critical speeds (the vibration chapters\u2019 territory), see fluctuating torques that fatigue the surface (chapter 2\u2019s knee, waiting), and carry keyway and fillet concentrations that multiply the local stress (seat 4.4\u2019s chart reads). The 36.9246 MPa margin at d 28 is the STATIC margin — the first entry in the design ledger, not the last. The shelf\u2019s habit is to write the entry honestly, name the riders that will revise it, and let each later chapter pay its own visit. That discipline — nothing hidden, nothing pretended — is what separates a designed shaft from a guessed one, and it is the chapter\u2019s quiet gift to every machine chapter that follows.' },
    { kind: 'quiz', title: 'Seat 4.2 check', items: [
      { q: 'A motor delivers 10 kW at 600 rpm. The torque its shaft must carry is —',
        options: ['10 N·m — one kilowatt, one newton-metre', '95.5 N·m (the rpm divided, never converted)', '159.1549 N·m — ω = 2π·600/60 = 62.8318531 rad/s, T = P/ω', '15915.49 N·m (watts read as kilowatts)', '600 N·m — one rpm, one newton-metre'],
        answer: 3,
        explain: 'The conversion ledger: ω = 2π·600/60 = 62.8318531 rad/s, then T = 10000 W/62.8318531 = 159.1549 N·m. 95.5 would be rpm treated as ω directly (9000/94.2-style slips), 15915.49 forgets that P was given in kW, and the per-rpm and per-kW answers are unit puns — torque prices the ratio P/ω with ω in RADIANS per second, always.' },
      { q: 'Which limit governed the register design (T 159.1549 N·m, τ_allow 40 MPa, φ_allow 2° over L 1000 mm) — and what is the rule when the two branches disagree?',
        options: ['Stress governed: 27.2632 mm; always take the smaller diameter to save steel', 'Neither — pick a round number and move on', 'Twist governed: 27.8749 mm; take the LARGER of the two branch diameters, round up, re-check both', 'Both tied exactly; take either', 'Stress governed because stress always governs steel shafts'],
        answer: 2,
        explain: 'The stress branch asks 27.2632 mm, the twist branch 27.8749 mm — the twist branch is larger, so twist governs, and the design takes the LARGER diameter (27.8749 → standard 28), then re-checks both limits (36.9246 MPa, 1.9645° — both inside). The smaller-diameter option violates the stress branch\u2019s own logic: whichever limit is stricter, its diameter is the one that survives. No branch always governs — the numbers decide, every time.' },
      { q: 'The same shaft runs the same torque at 1200 rpm instead of 600 rpm. What happens to the power it transmits?',
        options: ['It DOUBLES: P = T·ω and ω doubled while T stayed fixed', 'It quarters — speed steals power', 'Nothing — torque decides power, speed is irrelevant', 'It halves — the shaft loses efficiency at speed', 'It squares — power grows with ω²'],
        answer: 0,
        explain: 'P = T·ω is a product: at the same torque, doubling the angular speed doubles the power — 10 kW at 600 rpm becomes 20 kW at 1200 rpm (the third same-torque twin, T 159.1549 N·m both times). The shaft feels exactly the same stress and twist; only the power ledger grew. Speed changes the PRICE of the shaft, not its duty.' },
      { q: 'On the register line (gear A +500 N·m, gear B +700 N·m, wall C), the T-diagram jump at station B is —',
        options: ['500 N·m (gear A\u2019s torque, misplaced)', '1200 N·m (the segment BC\u2019s internal torque)', '1700 N·m (the sum of all applied torques)', '700 N·m — the jump equals gear B\u2019s OWN torque', 'Zero — internal torque never jumps at gears'],
        answer: 4,
        explain: 'The T-diagram\u2019s grammar (seat 4.1): internal torque is piecewise-constant and jumps by exactly the external torque at each station — AB carries 500, BC carries 1200, and the jump 1200 − 500 = 700 IS gear B\u2019s own torque. 1200 is the READ of BC, not the jump; 1700 ignores directions; and a flat diagram through a gear station is how the wrong segment gets designed.' },
      { q: 'At fixed torque and length, how does a 25 percent diameter increase (d 40 → d 50) change the angle of twist?',
        options: ['Cuts it by 25% — twist tracks diameter linearly', 'Increases it — bigger shafts twist more under the same torque', 'Cuts it by half — every size step halves the twist', 'Cuts it ~59% — φ ∝ 1/J ∝ 1/d⁴, and (40/50)⁴ = 0.4096', 'No change — twist depends only on the material'],
        answer: 3,
        explain: 'φ = TL/(GJ) with J = πd⁴/32: the ratio φ_50/φ_40 = (40/50)⁴ = 0.4096 — the pinned pair 0.0620681 → 0.0254239 rad, a 59 percent reduction. Linear answers belong to LENGTH (φ ∝ L); square-law answers belong to area; the FOURTH power is J\u2019s signature. And twist surely changes with size — only G is material-only.' },
    ] },
    { kind: 'exercises', title: 'Seat 4.2 exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Convert 1200 rpm to angular speed in rad/s, and price the torque of a 20 kW motor running at that speed.',
          solution: ['Split: two unit-ladder reads.',
            'Take: ω = 2π·1200/60 = 125.6637061 rad/s.',
            'Take: T = P/ω = 20000/125.6637061 = 159.1549 N·m.',
            'Check: the third same-torque twin — 20/1200 = 10/600 kW per rpm, so the torque MUST match the register motor\u2019s 159.1549.',
            'Hence: ω 125.6637061 rad/s, T 159.1549 N·m — the ratio, not the nameplate, prices the shaft.'],
          answer: 'ω 125.6637061 rad/s; T 159.1549 N·m — the third same-torque twin.' },
        { q: 'A 7.5 kW motor runs at 500 rpm. Compute its shaft torque.',
          solution: ['Split: the same two-line ledger.',
            'Take: ω = 2π·500/60 = 52.3598776 rad/s.',
            'Take: T = 7500/52.3598776 = 143.2394 N·m.',
            'Check: the ratio 7.5/500 = 0.015 kW per rpm differs from the register\u2019s 0.0166667 — so the torque is DIFFERENT, 143.2394 against 159.1549.',
            'Hence: T 143.2394 N·m — the ratio, again, is the whole story.'],
          answer: 'T 143.2394 N·m (ω 52.3598776 rad/s).' },
        { q: 'The witness shaft\u2019s twist was φ 0.0620681 rad over its 1.5 m span. Express it in degrees, and state which unit enters the twist formula and which unit is reported.',
          solution: ['Split: the degree/radian ledger.',
            'Take: degrees = rad·180/π = 0.0620681·57.29577951 = 3.5564°.',
            'Take: the formula φ = TL/(GJ) eats RADIANS — 3.5564 must never enter it directly.',
            'Check: 1° = 0.0174533 rad — the witness\u2019s 0.0620681 rad is 3.5564 of them, the honest census.',
            'Hence: 3.5564° reported, 0.0620681 rad computed — radians in the ledger, degrees at the whiteboard.'],
          answer: '3.5564° — radians in every formula, degrees in every report.',
          figures: [{ caption: 'The same-torque twins as one P-ω line for E3\u2019s frame: three motors, one slope 159.1549 N·m — the S1 picture drawn small.', svg: somLSvg(560, 200, 'The same-torque line for exercise E3', [somLArrow(50, 170, 50, 40, c402.mid, 1.8), somLArrow(50, 170, 500, 170, c402.mid, 1.8), somLLine(50, 170, 480, 62, c402.green, 2.4), somLDot(50 + 62.8318531 * 3.4, 170 - 10 * 5.4, c402.red, 4.5), somLTxt(268, 88, '10 kW @ 600 rpm', 11, c402.red, 'middle', '700'), somLDot(50 + 94.2477796 * 3.4, 170 - 15 * 5.4, c402.red, 4.5), somLTxt(372, 68, '15 kW @ 900', 11, c402.red, 'middle', '700'), somLDot(50 + 125.6637061 * 3.4, 170 - 20 * 5.4, c402.red, 4.5), somLTxt(480, 48, '20 kW @ 1200', 11, c402.red, 'middle', '700'), somLTxt(280, 190, 'one line, slope = T = 159.1549 N·m', 12, c402.ink, 'middle', '700')]) }] },
      ] },
      { level: 'L2', questions: [
        { q: 'Design the minimum solid diameter for the register torque T 159.1549 N·m when the allowable shear stress is tightened to 30 MPa.',
          solution: ['Split: invert the stress branch at the new allowance.',
            'Take: d³ ≥ 16T/(π·τ_allow) = 16·159154.9431/(π·30) = 27017.5 mm³.',
            'Take: d ≥ $27017.5^{1/3}$ = 30.0070 mm.',
            'Check: the honest near-miss — the answer sits 0.007 mm from a clean 30; at exactly d 30 the stress would read 30.02 MPa, a hair over.',
            'Hence: d_min 30.0070 → round UP to the standard 30 mm is NOT allowed (it violates), so take 31 mm — the allowance discipline forbids rounding down a violation.'],
          answer: 'd_min 30.0070 mm — the standard 30 misses by a hair (30.02 MPa), so 31 mm is the honest catalogue answer.' },
        { q: 'For the register design, compute the minimum polar moment J_min demanded by the 2° twist limit over 1 m, and say which formula produced it.',
          solution: ['Split: the twist branch inversion.',
            'Take: φ_allow = 2° = 0.0349066 rad (the degree/radian ledger).',
            'Take: J ≥ T·L/(G·φ_allow) = 159154.9431·1000/(76923.0769·0.0349066) = 59272.8924 mm⁴.',
            'Check: compare with the stress branch\u2019s demand — the stress branch only fixes d³; the twist branch fixes J directly, then d⁴ = 32J/π.',
            'Hence: J_min 59272.8924 mm⁴ from J = TL/(G·φ_allow) — the serviceability ledger written in section properties.'],
          answer: 'J_min 59272.8924 mm⁴ — the twist branch\u2019s demand, from J = TL/(G·φ_allow).' },
        { q: 'Verify the fourth-power ratio directly: compute J for d 50 and d 40, and confirm the twist ratio 0.4096 from the J ratio.',
          solution: ['Split: two J values, one division.',
            'Take: J(40) = π·40⁴/32 = 251327.4123 mm⁴; J(50) = π·50⁴/32 = 613592.3152 mm⁴.',
            'Take: J(50)/J(40) = 613592.3152/251327.4123 = 2.4414 = (50/40)⁴.',
            'Take: φ(50)/φ(40) = J(40)/J(50) = 0.4096 — the inverse, exactly.',
            'Check: 0.0620681·0.4096 = 0.0254239 rad — the pinned d 50 read.',
            'Hence: J ratio 2.4414, twist ratio 0.4096 — the fourth-power wall verified end to end.'],
          answer: 'J ratio 2.4414, twist ratio 0.4096 — φ and J are exact inverses at fixed duty.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Stack the register line\u2019s twist end to end (AB 500 N·m over 500 mm, BC 1200 N·m over 400 mm, d 40 throughout, G 76923.0769 MPa) and report the total in radians and degrees.',
          solution: ['Split: T-diagram first, then the per-segment ledger.',
            'Take: J = π·40⁴/32 = 251327.4123 mm⁴ on both segments.',
            'Take: φ_AB = 500000·500/(251327.4123·76923.0769) = 0.0129310 rad.',
            'Take: φ_BC = 1200000·400/(251327.4123·76923.0769) = 0.0248273 rad.',
            'Take: φ_total = 0.0129310 + 0.0248273 = 0.0377583 rad = 2.1635°.',
            'Check: BC carries 2.4× the torque yet only 1.9× the twist share — its 20% shorter length partly offsets.',
            'Hence: 0.0377583 rad = 2.1635° at the wall — the stack is two multiplies and a sum.'],
          answer: 'φ_total 0.0377583 rad = 2.1635° (0.0129310 + 0.0248273).' },
        { q: 'The essay: a fixed shaft carries the same torque at 600 rpm and at 1200 rpm. Price the power change, the stress change, and the twist change — three reads, one line.',
          solution: ['Split: the power line, then the two section reads.',
            'Take: power — P = T·ω doubles: 10 kW → 20 kW at the same T 159.1549 N·m.',
            'Take: stress — τ = T·c/J: torque unchanged, section unchanged → stress unchanged, 63.6620 MPa on the witness.',
            'Take: twist — φ = TL/(GJ): unchanged, 0.0620681 rad per the same span.',
            'Check: the shaft\u2019s mechanical duty NEVER moved; only the power ledger grew — speed is the multiplier on the NAMEPLATE, not on the section.',
            'Hence: power doubles, stress and twist stand still — the same-torque twins drawn as three reads.'],
          answer: 'Power doubles (10 → 20 kW); stress (63.6620 MPa) and twist (0.0620681 rad) stay exactly put — the same-torque twins.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Design variant: T 300 N·m, τ_allow 45 MPa, twist limit 3° over L 800 mm. Run BOTH branches, name the governing one, and give the governing diameter.',
          solution: ['Split: the full ladder, both branches.',
            'Take: stress branch — d³ ≥ 16·300000/(π·45) = 33953.3 → d_stress = 32.3812 mm.',
            'Take: twist branch — φ_allow = 3° = 0.0523599 rad; J_min = 300000·800/(76923.0769·0.0523599) = 59587.6107 mm⁴ → d_twist = 27.9119 mm.',
            'Take: the larger wins — 32.3812 > 27.9119: STRESS governs this time, the mirror of the register design.',
            'Check: why the flip — the torque grew 1.885× but the twist allowance loosened to 3° over a SHORTER 800 mm span: the serviceability side relaxed, the strength side tightened.',
            'Hence: governing d 32.3812 → round UP to 33 mm standard, then re-check both (τ ≈ 42.5 MPa inside 45; φ ≈ 1.54° inside 3°).'],
          answer: 'd_stress 32.3812 GOVERNS over d_twist 27.9119 — take 33 mm standard and re-check (≈42.5 MPa, ≈1.54°, both inside).',
          figures: [{ caption: 'The mirror ladder for E9: stress 32.3812 against twist 27.9119 — this time the strength branch is the taller bar (S2).', svg: somLSvg(560, 220, 'The both-limits bars for exercise E9', [somLRect(120, 200 - 78, 90, 78, c402.amber, '', 0, 3), somLTxt(165, 114, '32.3812', 12, c402.ink, 'middle', '700'), somLTxt(165, 216, 'stress branch', 11.5, c402.ink, 'middle', '700'), somLTxt(165, 232, 'GOVERNS', 11, c402.amber, 'middle', '700'), somLRect(300, 200 - 67, 90, 67, c402.green, '', 0, 3), somLTxt(345, 126, '27.9119', 12, c402.ink, 'middle', '700'), somLTxt(345, 216, 'twist branch', 11.5, c402.ink, 'middle', '700'), somLLine(100, 200, 420, 200, c402.sep, 1.6), somLTxt(280, 204, '', 11, c402.mid), somLTxt(280, 258, 'the mirror of the register design — the taller bar wins either way', 12, c402.ink, 'middle', '700')]) }] },
        { q: 'Read the register line\u2019s T-diagram (gear A +500, gear B +700, wall C) and explain, with the numbers, why the motor\u2019s end is NOT the heavily loaded segment.',
          solution: ['Split: the T-diagram census, then the design consequence.',
            'Take: AB (motor side) carries 500 N·m; BC carries 500 + 700 = 1200 N·m; the wall reacts 1200.',
            'Take: the peak duty lives on the WALL side — BC — because gear B ADDS its torque to the line rather than delivering it.',
            'Take: design consequence — the BC segment (and the wall joint) sees 2.4× the AB stress at the same diameter: τ_BC/τ_AB = 1200/500 = 2.4.',
            'Check: the jump law made this readable in one line — the diagram, not the nameplate, locates the duty.',
            'Hence: the wall-side segment is the loaded one; on multi-gear lines the peak torque sits wherever the diagram peaks, not where the power enters.'],
          answer: 'AB 500, BC 1200 N·m (jump 700 at B) — the wall-side segment carries 2.4× the stress; the T-diagram, not the motor end, names the duty.' },
      ] },
      { level: 'L5', questions: [
        { q: 'The essay: why must the angle of twist be computed in RADIANS, and where do degrees belong in an honest ledger? Ground every claim in the register numbers.',
          solution: ['Split: the mathematics, the register, the reporting convention.',
            'Take: the mathematics — φ is defined as arc/radius, an angle\u2019s natural measure; every derived formula (γ = ρφ/L, φ = TL/(GJ)) assumes radians, and no constant can repair a wrong unit.',
            'Take: the register — φ 0.0620681 rad = 3.5564°; feed 3.5564 into φ = TL/(GJ) and the predicted twist is 57.3× too large — the ladder collapses.',
            'Take: 1° = 0.0174533 rad exactly — the conversion is a multiplication, never a habit.',
            'Take: the reporting convention — humans reason in degrees, formulas in radians; the honest ledger converts at the boundary and labels both.',
            'Hence: radians compute, degrees communicate — and the register\u2019s 3.5564° is the story of the difference.'],
          answer: 'Radians compute (γ = ρφ/L and the twist formula assume them), degrees communicate (3.5564° = 0.0620681 rad) — convert at the ledger\u2019s boundary, never inside a formula.' },
        { q: 'The essay: why do torque diagrams jump at gear stations, and what does the jump\u2019s HEIGHT mean physically? Use the register line\u2019s 500/700/1200 census.',
          solution: ['Split: the cut argument, the census, the meaning.',
            'Take: the cut argument — internal torque is the sum of external torques on one side of a cut; move the cut across a station and exactly one new torque joins the sum.',
            'Take: the census — AB\u2019s cut sees gear A\u2019s 500 alone; BC\u2019s cut sees 500 + 700; the jump at B is 700, gear B\u2019s own contribution.',
            'Take: the meaning — the jump\u2019s height IS the station\u2019s torque: the diagram is an inventory of who injects what, in order along the line.',
            'Check: the wall\u2019s reaction closes the books: 1200 = 500 + 700 — equilibrium\u2019s one equation, satisfied.',
            'Hence: every jump is a station, every height a torque — the diagram reads like a ledger of injections, and the peak segment designs the shaft.'],
          answer: 'Moving a cut across a station adds exactly that station\u2019s torque to the internal sum — the jump (700 at B) is the gear\u2019s own torque, and the peak read (1200) designs the shaft.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The synthesis: run the full design ladder on the register duty — 10 kW at 600 rpm, τ_allow 40 MPa, twist limit 2° over a 1 m span — from kilowatts to a standard diameter with both re-checks, quoting every pinned number.',
          solution: ['Split: four lines — power, stress branch, twist branch, close-out.',
            'Take: power — ω = 62.8318531 rad/s, T = 159.1549 N·m.',
            'Take: stress branch — d³ ≥ 16·159154.9431/(π·40) = 20263.2 → d_stress 27.2632 mm.',
            'Take: twist branch — φ_allow 0.0349066 rad; J_min 59272.8924 mm⁴ → d_twist 27.8749474 mm — GOVERNS.',
            'Take: close-out — round UP to d 28; J(28) = 60343.7117 mm⁴.',
            'Take: re-check stress — τ = 159154.9431·14/60343.7117 = 36.9246 MPa ≤ 40 (margin 0.9231).',
            'Take: re-check twist — φ = 159154.9431·1000/(60343.7117·76923.0769) = 0.0342887 rad = 1.9645° ≤ 2° (margin 0.9823).',
            'Hence: d 28 mm closes the design honestly — tight margins, no violated limit, every number on the pin engine.'],
          answer: 'T 159.1549 → stress 27.2632 vs twist 27.8749 (twist governs) → d 28 standard → re-checks 36.9246 MPa and 1.9645°, both inside — the full ladder, honestly closed.' },
      ] },
    ] },
  ],
}
// ---- STAGE-2 END ----
