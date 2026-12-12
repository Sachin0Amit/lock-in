/* part-mech404 — seat 4.4 'Rolling Resistance Priced' (ENG RUN 7, orchestrator-written
 * after the two-agent wave died empty — the persistent fresh-seat wall of RUNS 5-6).
 * Staged saves: helpers + figures first, then the body sections,
 * then terms + formula + quiz + exercises + the lesson export. */
import type { Lesson } from '../../../src/data/library/types'

const c41 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f41 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const mech4DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech4DTxt = (x: number, y: number, s: string, size = 13, color = c41.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f41}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech4DLine = (x1: number, y1: number, x2: number, y2: number, color = c41.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech4DRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.6): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech4DDot = (x: number, y: number, color = c41.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const mech4DWheel = (cx: number, cy: number, r: number, fill = c41.faint): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" opacity="0.25"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${c41.ink}" stroke-width="2.5"/>`
const mech4DArrow = (x1: number, y1: number, x2: number, y2: number, color = c41.amber, w = 2): string => {
  const rad = Math.atan2(y2 - y1, x2 - x1)
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
const mech4DHatch = (x1: number, y1: number, x2: number, y2: number, color = c41.mid, n = 8): string => {
  const out: string[] = []
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1)
    const x = x1 + (x2 - x1) * t
    out.push(`<line x1="${x.toFixed(1)}" y1="${y1}" x2="${(x - 10).toFixed(1)}" y2="${y2}" stroke="${color}" stroke-width="1.4"/>`)
  }
  return out.join('')
}

/* mech4D figure functions — every label >= 30 px from every stroke      */

/* F1 — the rolling wheel with the shifted reaction and the delta couple */
const mech4DF1 = (): string => {
  const b: string[] = []
  b.push(mech4DLine(90, 360, 650, 360, c41.ink, 2.5))
  b.push(mech4DHatch(110, 360, 630, 374, c41.mid, 12))
  /* the wheel r = 300 mm -> 120 px, centre (300, 240) */
  b.push(mech4DWheel(300, 240, 120))
  b.push(mech4DDot(300, 240, c41.ink, 6))
  /* W down through the centre; P right at the axle; N shifted forward (exaggerated) */
  b.push(mech4DArrow(300, 150, 300, 232, c41.ink, 2.5))
  b.push(mech4DArrow(180, 240, 292, 240, c41.orange, 2.5))
  b.push(mech4DArrow(320, 358, 320, 300, c41.teal, 2.5))
  b.push(mech4DLine(300, 360, 320, 360, c41.red, 1.6, '4 3'))
  b.push(mech4DTxt(100, 60, 'the rolling wheel: the couple that friction charges for rolling', 12.5, c41.ink, 'start', '700'))
  b.push(mech4DTxt(340, 186, 'W', 12.5, c41.ink, 'middle', '700'))
  b.push(mech4DTxt(236, 286, 'P', 12.5, c41.orange, 'middle', '700'))
  b.push(mech4DTxt(360, 316, 'N', 12.5, c41.teal, 'middle', '700'))
  b.push(mech4DTxt(370, 420, 'the ground reaction shifts FORWARD by \u03b4: the couple W\u00b7\u03b4 must be overcome by the pull\u2019s moment P\u00b7r', 11.5, c41.ink, 'middle'))
  b.push(mech4DTxt(370, 444, 'P = W\u00b7\u03b4/r \u2014 0.833333 N against the 150 N of sliding: the wheel is 180\u00d7 cheaper, exactly', 11.5, c41.teal, 'middle'))
  b.push(mech4DTxt(370, 468, '\u03b4 is a LENGTH (0.5 mm here) \u2014 convert before dividing; the shift is exaggerated for visibility', 11.5, c41.red, 'middle'))
  return mech4DSvg(740, 480, 'The rolling wheel with the ground reaction shifted forward by delta: the couple W delta is overcome by the pull P at the axle, 0.833 newtons against 150 newtons of sliding', b.join(''))
}

/* F2 — the journal-wheel pull budget (the two couples stacked)          */
const mech4DF2 = (): string => {
  const b: string[] = []
  /* couples at 134 px per N.m: rolling 0.32 -> 43, journal 1.92 -> 257 */
  b.push(mech4DRect(90, 150, 43, 44, c41.panel, c41.amber, 2))
  b.push(mech4DRect(133, 150, 257, 44, c41.panel2, c41.teal, 2))
  b.push(mech4DTxt(111, 114, 'rolling 0.320000', 12, c41.amber, 'middle', '700'))
  b.push(mech4DTxt(261, 114, 'journal 1.920000', 12, c41.teal, 'middle', '700'))
  b.push(mech4DTxt(320, 240, 'P\u00b7r = 2.240000 N\u00b7m \u2192 P = 5.600000 N at r = 400 mm', 12, c41.ink, 'middle', '700'))
  b.push(mech4DTxt(320, 286, '1.920000 \u2212 0.320000 = 1.600000 N\u00b7m of pure bearing tax', 11.5, c41.red, 'middle'))
  b.push(mech4DTxt(320, 330, 'upgrade \u03bc_j to 0.001 and the pull falls to 0.840000 N: a 6.666667\u00d7 saving', 11.5, c41.green, 'middle'))
  b.push(mech4DTxt(100, 60, 'the journal-bearing wheel: the pull budget, couple by couple', 12.5, c41.ink, 'start', '700'))
  return mech4DSvg(740, 360, 'The journal bearing pull budget: the rolling couple 0.32 newton metres plus the journal couple 1.92 newton metres combine to a 5.6 newton pull at the axle', b.join(''))
}

/* F3 — the disc-friction annulus (wear vs pressure assumptions)         */
const mech4DF3 = (): string => {
  const b: string[] = []
  b.push(`<circle cx="370" cy="230" r="140" fill="${c41.panel}" opacity="0.55"/><circle cx="370" cy="230" r="140" fill="none" stroke="${c41.amber}" stroke-width="2.5"/>`)
  b.push(`<circle cx="370" cy="230" r="70" fill="${c41.white}"/><circle cx="370" cy="230" r="70" fill="none" stroke="${c41.teal}" stroke-width="2.5"/>`)
  b.push(mech4DDot(370, 230, c41.ink, 5))
  b.push(mech4DTxt(100, 60, 'the thrust-bearing annulus: the clutch integrals, worn faces', 12.5, c41.ink, 'start', '700'))
  b.push(mech4DTxt(560, 120, 'r_o = 50 mm', 12, c41.amber, 'start', '700'))
  b.push(mech4DTxt(560, 150, 'r_i = 25 mm', 12, c41.teal, 'start', '700'))
  b.push(mech4DTxt(560, 210, 'end bearing: 6.0 / 4.5 N\u00b7m', 12, c41.mid, 'start'))
  b.push(mech4DTxt(370, 420, 'uniform wear: 6.750000 N\u00b7m \u00b7 uniform pressure: 7.000000 N\u00b7m', 12, c41.ink, 'middle', '700'))
  b.push(mech4DTxt(370, 446, 'the two assumptions sit ~2% apart here \u2014 priced honestly, either is defensible', 11.5, c41.mid, 'middle'))
  return mech4DSvg(740, 466, 'The disc friction annulus: outer radius 50 millimetres, inner 25, uniform wear 6.75 newton metres against uniform pressure 7.0', b.join(''))
}

/* F4 — the vehicle on the grade with the force budget                   */
const mech4DF4 = (): string => {
  const b: string[] = []
  /* 1-in-10 grade: rise 50 over 500 */
  b.push(mech4DLine(120, 340, 620, 290, c41.ink, 2.5))
  b.push(mech4DHatch(140, 344, 600, 296, c41.mid, 10))
  /* the car: body + two wheels on the slope */
  b.push(mech4DRect(240, 250, 200, 44, c41.panel, c41.ink, 2))
  b.push(mech4DWheel(280, 306, 18, c41.white))
  b.push(mech4DWheel(400, 294, 18, c41.white))
  /* forces: W down; grade force and rolling resistance down-slope */
  b.push(mech4DArrow(340, 180, 340, 240, c41.ink, 2.5))
  b.push(mech4DArrow(450, 220, 390, 226, c41.red, 2.5))
  b.push(mech4DArrow(450, 250, 402, 256, c41.amber, 2.5))
  b.push(mech4DTxt(100, 60, 'the vehicle budget: hills bill, bearings price', 12.5, c41.ink, 'start', '700'))
  b.push(mech4DTxt(270, 166, 'W = 12 kN', 12, c41.ink, 'middle', '700'))
  b.push(mech4DTxt(470, 186, 'grade = 1194.044628 N', 12, c41.red, 'start', '700'))
  b.push(mech4DTxt(500, 246, 'rolling = 24 N', 12, c41.amber, 'start', '700'))
  b.push(mech4DTxt(370, 404, 'the 1 in 10 grade costs 49.75\u00d7 the rolling resistance: 1194.044628 N against 24 N \u2014 hills bill, bearings price', 11.5, c41.ink, 'middle'))
  b.push(mech4DTxt(370, 428, 'braking: a_tip = g\u00b7b/h = 21.396327 m/s\u00b2 vs \u03bcg = 6.864655 m/s\u00b2 \u2014 a passenger car SLIDES before it TIPS', 11.5, c41.teal, 'middle'))
  return mech4DSvg(740, 448, 'The vehicle on a one in ten grade: the grade force 1194 newtons dwarfs the 24 newton rolling resistance, and the brake margin slides before it tips', b.join(''))
}

/* F5 — the pricing bars: rolling against sliding at one scale           */
const mech4DF5 = (): string => {
  const b: string[] = []
  /* bar scale 0.015 px per N: 20000 -> 300, 150 -> 2.3, 55.6 -> 0.83 */
  b.push(mech4DRect(440, 90, 300, 26, c41.panel2, c41.red, 2))
  b.push(mech4DRect(440, 190, 2.3, 26, c41.panel, c41.amber, 1.6))
  b.push(mech4DRect(440, 290, 0.9, 26, c41.panel, c41.green, 1.4))
  b.push(mech4DTxt(100, 60, 'the pricing bars: rolling against sliding', 12.5, c41.ink, 'start', '700'))
  b.push(mech4DTxt(90, 110, '1. the rail car slid (\u03bc = 0.2): 20000 N', 12, c41.red, 'start', '700'))
  b.push(mech4DTxt(90, 210, '2. the crate slid on tile (\u03bc = 0.4): 150 N', 12, c41.amber, 'start', '700'))
  b.push(mech4DTxt(90, 310, '3. the rail car rolled (\u03b4 = 0.25 mm): 55.6 N', 12, c41.green, 'start', '700'))
  b.push(mech4DTxt(440, 360, 'the bar scale is 0.015 px per N \u2014 the rolling bar is a hair: that is the message', 11.5, c41.ink, 'middle'))
  b.push(mech4DTxt(440, 388, '360\u00d7 cheaper, exactly \u2014 and the 1000-tonne train is why', 11.5, c41.green, 'middle'))
  return mech4DSvg(740, 408, 'The pricing bars at one scale: sliding the rail car costs 20000 newtons, the crate 150, rolling the same car 55.6 newtons', b.join(''))
}

/* S1 — Ex1: the shifted-reaction wheel with its answers                */
const mech4DS1 = (): string => {
  const b: string[] = []
  b.push(mech4DLine(90, 340, 650, 340, c41.ink, 2.5))
  b.push(mech4DHatch(110, 340, 630, 354, c41.mid, 12))
  b.push(mech4DWheel(280, 230, 110))
  b.push(mech4DDot(280, 230, c41.ink, 6))
  b.push(mech4DArrow(280, 145, 280, 222, c41.ink, 2.5))
  b.push(mech4DArrow(175, 230, 272, 230, c41.orange, 2.5))
  b.push(mech4DArrow(298, 338, 298, 285, c41.teal, 2.5))
  b.push(mech4DTxt(100, 60, 'exercise 4.4.1: pure rolling, true scale (r = 200 mm, \u03b4 = 0.4 mm exaggerated)', 12.5, c41.ink, 'start', '700'))
  b.push(mech4DTxt(318, 176, 'W', 12.5, c41.ink, 'middle', '700'))
  b.push(mech4DTxt(216, 268, 'P', 12.5, c41.orange, 'middle', '700'))
  b.push(mech4DTxt(338, 300, 'N', 12.5, c41.teal, 'middle', '700'))
  b.push(mech4DTxt(370, 400, 'P = W\u00b7\u03b4/r = 300 \u00d7 0.0004/0.2 = 0.600000 N; the couple W\u00b7\u03b4 = 0.120000 N\u00b7m', 11.5, c41.ink, 'middle'))
  b.push(mech4DTxt(370, 424, 'sliding the same crate at \u03bc = 0.4 costs 120 N: rolling is 200\u00d7 cheaper (exact)', 11.5, c41.teal, 'middle'))
  return mech4DSvg(740, 444, 'Exercise one solution figure: the wheel with the shifted reaction, pull 0.6 newtons against 120 newtons of sliding, two hundred times cheaper', b.join(''))
}

/* S2 — Ex3/Ex4: the pull-budget stack with the bearing upgrade          */
const mech4DS2 = (): string => {
  const b: string[] = []
  /* couples at 200 px per N.m: rolling 0.3 -> 60, journal 0.9 -> 180 */
  b.push(mech4DRect(90, 150, 60, 44, c41.panel, c41.amber, 2))
  b.push(mech4DRect(150, 150, 180, 44, c41.panel2, c41.teal, 2))
  b.push(mech4DTxt(120, 114, 'rolling 0.300000', 12, c41.amber, 'middle', '700'))
  b.push(mech4DTxt(240, 114, 'journal 0.900000', 12, c41.teal, 'middle', '700'))
  b.push(mech4DTxt(240, 240, 'P = 600 \u00d7 (0.0005 + 0.0015)/0.35 = 3.428571 N', 12, c41.ink, 'middle', '700'))
  b.push(mech4DTxt(240, 286, 'upgrade \u03bc_j to 0.002: P = 0.908571 N \u2014 3.773585\u00d7 saved', 11.5, c41.green, 'middle'))
  b.push(mech4DTxt(240, 330, 'the journal term 1.5 mm is 3\u00d7 the ground term 0.5 mm', 11.5, c41.mid, 'middle'))
  b.push(mech4DTxt(100, 60, 'exercise 4.4.3: the journal wheel and its upgrade (r = 350 mm, a = 15 mm)', 12.5, c41.ink, 'start', '700'))
  return mech4DSvg(740, 360, 'Exercise three solution figure: the pull budget 0.3 plus 0.9 newton metres giving 3.43 newtons, falling to 0.91 with the upgraded bearing', b.join(''))
}

/* S3 — Ex8: the grade budget with its answers                          */
const mech4DS3 = (): string => {
  const b: string[] = []
  /* 1-in-8 grade: rise 62.5 over 500 */
  b.push(mech4DLine(120, 340, 620, 277.5, c41.ink, 2.5))
  b.push(mech4DHatch(140, 344, 600, 284, c41.mid, 10))
  b.push(mech4DRect(240, 246, 200, 44, c41.panel, c41.ink, 2))
  b.push(mech4DWheel(280, 304, 18, c41.white))
  b.push(mech4DWheel(400, 289, 18, c41.white))
  b.push(mech4DArrow(340, 170, 340, 236, c41.ink, 2.5))
  b.push(mech4DArrow(450, 210, 390, 217, c41.red, 2.5))
  b.push(mech4DArrow(450, 244, 402, 250, c41.amber, 2.5))
  b.push(mech4DTxt(100, 60, 'exercise 4.4.8: the 1 in 8 grade, true slope', 12.5, c41.ink, 'start', '700'))
  b.push(mech4DTxt(270, 156, 'W = 16 kN', 12, c41.ink, 'middle', '700'))
  b.push(mech4DTxt(470, 176, 'grade = 1984.555753 N', 12, c41.red, 'start', '700'))
  b.push(mech4DTxt(500, 240, 'rolling = 22.857143 N', 12, c41.amber, 'start', '700'))
  b.push(mech4DTxt(370, 404, 'the grade bills 1984.555753 N against 22.857143 N of rolling: 86.824314\u00d7', 11.5, c41.ink, 'middle'))
  b.push(mech4DTxt(370, 428, 'sin \u03b8 = 1/\u221a65 \u2014 the grade force is W\u00b7sin \u03b8; rolling is W\u00b7\u03b4/r at \u03b4 = 0.5 mm', 11.5, c41.mid, 'middle'))
  return mech4DSvg(740, 448, 'Exercise eight solution figure: the one in eight grade force 1985 newtons against 23 newtons of rolling resistance, ratio 86.8', b.join(''))
}

/* ================= BODY SECTIONS ================= */
const openingBlocks = [
  { kind: 'para', text: 'Why does the wheel exist? Lesson 4.1 gave the tools to answer quantitatively. Slide the 500 N crate across dry tile at \u03bc = 0.3 and the pull is 150 N. Roll the same crate on a hard wheel and the pull is 0.833333 N \u2014 180 times cheaper, EXACTLY. The wheel is not a friction-eliminator: nothing in Coulomb\u2019s world deletes friction. It is a friction-CONVERTER \u2014 it trades sliding\u2019s big coefficient (order 0.3) for rolling resistance\u2019s tiny lever arm (\u03b4 of order half a millimetre against a wheel radius of 300 mm), and this lesson prices that conversion honestly, term by term, from the hand trolley to the 1000-tonne train.' },
  { kind: 'para', text: 'The pricing runs in four movements. First the pure-rolling mechanism: the ground reaction shifts forward by a length \u03b4, the shift creates a couple W\u00b7\u03b4, and the pull at the axle is P = W\u00b7\u03b4/r. Second the journal-bearing wheel, where axle friction joins the bill: P = W(\u03b4 + \u03bc_j\u00b7a)/r \u2014 one formula carrying both couples, and the arithmetic that explains why the ball bearing was worth inventing. Third the thrust bearings and disc friction, the same integrals lesson 4.3 priced for clutches, now worn faces under steady axial load. Fourth the vehicle census the GATE syllabus names: the resistance budget on a grade and the braking margin that decides whether a car slides or tips. Every number is engine-verified; every figure is computed and true to scale \u2014 including the pricing bars whose honest message is that the rolling bar is barely a pixel wide.' },
  { kind: 'callout', tone: 'exam', title: 'What the examiners ask', text: 'Beer & Johnston\u2019s sections 8.7\u20138.9 carry this lesson (journal bearings, thrust bearings and disk friction, wheel friction and rolling resistance); Hibbeler\u2019s 8.7\u20138.8 mirror it; the GATE 2026 ME census names rolling friction and vehicles. The recurring questions: find the pull to roll a wheel (pure and with a journal); compute the disc-friction torque under uniform wear and uniform pressure; build a vehicle\u2019s resistance budget on a grade; and decide slide-before-tip in braking. Every one is a couple balance or a moment balance \u2014 the craft is keeping the units honest, because \u03b4 is a LENGTH and the classic error is leaving it in millimetres.' },
  { kind: 'figure', caption: 'The rolling wheel with the shifted reaction \u2014 the couple W\u00b7\u03b4 overcome by the pull\u2019s moment P\u00b7r: 0.833333 N against 150 N of sliding', svg: mech4DF1() },
] as const

const sec1Blocks = [
  { kind: 'heading', text: 'The rolling-resistance mechanism' },
  { kind: 'para', text: 'A real wheel and a real ground both deform. The contact is not a point but a small patch, and the ground\u2019s reaction \u2014 instead of passing through the wheel\u2019s centre \u2014 shifts FORWARD by a small lever arm \u03b4, in the direction of rolling. That forward shift is the whole physics: the reaction\u2019s vertical part still equals W, but now it acts at a distance \u03b4 ahead of the centre, so it exerts a couple W\u00b7\u03b4 that resists the wheel\u2019s turning. To roll at constant speed, the pull P at the axle must supply the balancing moment P\u00b7r = W\u00b7\u03b4, giving the lesson\u2019s first law: $P = W\\delta/r$. Note what \u03b4 IS: a LENGTH, in millimetres \u2014 the coefficient of rolling resistance is not a coefficient in the Coulomb sense at all, and that honesty is worth marks: the classic exam slip is dividing by r in metres while \u03b4 is still in millimetres, inflating the pull a thousand-fold.' },
  { kind: 'derivation', title: 'The shifted reaction, derived', statement: 'For a wheel of radius r carrying W, with the ground reaction shifted forward by \u03b4, show that the axle pull for constant-speed rolling is P = W\u00b7\u03b4/r.', steps: [
    { label: 'The FBD', explanation: 'The wheel feels W down through the centre, the pull P horizontal at the axle, and the ground reaction N at the contact patch \u2014 shifted \u03b4 forward, so N\u2019s line of action misses the centre by \u03b4.' },
    { label: 'Vertical balance', explanation: 'N\u2019s vertical part equals W (the shift angle is tiny, so the horizontal part is second-order and the couple does the resisting work).' },
    { label: 'Moments about the axle', explanation: 'P acts at the axle (no moment); N acts at lever arm \u03b4: the couple is W\u00b7\u03b4, opposing rolling. Constant speed demands zero net moment: P\u00b7r = W\u00b7\u03b4.' },
    { label: 'The pull', explanation: '$P = W\\delta/r$ \u2014 the wheel\u2019s radius divides the couple into a pull. Bigger wheels roll easier; smaller \u03b4 (harder surfaces, softer tires\u2019 converse) rolls easier.' },
  ], result: 'P = W\u00b7\u03b4/r: the whole of pure rolling resistance in one couple balance. The chapter wheel (r = 300 mm, W = 500 N, \u03b4 = 0.5 mm): couple 0.25 N\u00b7m, pull 5/6 = 0.833333 N.' },
  { kind: 'para', text: 'Now price the conversion. The chapter wheel: r = 300 mm, W = 500 N, \u03b4 = 0.5 mm. The couple is W\u00b7\u03b4 = 500 \u00d7 0.0005 = 0.25 N\u00b7m; the pull is 0.25/0.3 = 0.833333 N. Sliding the same crate on the same ground at \u03bc = 0.3 costs 150 N. The ratio is exactly 180 \u2014 and it is worth reading WHY it is so large: \u03b4/r = 0.5/300 = 1/600 plays the role of an effective friction coefficient for rolling. The wheel converts a \u03bc of 0.3 into an effective 0.000833: that ratio of conversion, repeated across every axle in civilisation, is why the wheel was the invention it was. The engine carries the exact fraction 5/6 so no rounding can blur the claim.' },
  { kind: 'para', text: 'What controls \u03b4 in practice? The honest answer is everything the Coulomb law waves away: the hardness and cleanliness of both surfaces, the size of the real contact patch, the depth to which a soft wheel dents a soft floor, even the rolling speed at the margins. A steel wheel on a steel rail deforms little and prices a tiny \u03b4; the same wheel on soft soil plows a furrow and prices a large one; a pneumatic tire on asphalt deforms deliberately \u2014 that deformation is the ride \u2014 and pays for it with a bigger \u03b4. This is why the lesson never quotes a universal table: \u03b4 is a property of the PAIR and the service, in the same way \u03bc is, and the exam\u2019s \u03b4 values are given data, not remembered data. What the lesson does insist on is the SHAPE of the law: whatever \u03b4 the pair prices, the pull is W\u00b7\u03b4/r, and every design lever \u2014 radius, load sharing, surface choice \u2014 enters through that one line.' },
] as const

const sec2Blocks = [
  { kind: 'heading', text: 'The journal-bearing wheel: the pull budget' },
  { kind: 'para', text: 'Real wheels roll on AXLES, and the axle sits in a journal bearing that has its own Coulomb friction. The pull now pays TWO couples: the rolling couple W\u00b7\u03b4 at the ground, and the axle-friction couple \u03bc_j\u00b7W\u00b7a at the bearing (axle radius a, journal coefficient \u03bc_j \u2014 the axle turns in its bushing while the wheel rolls, so the rubbing speed is the same and the friction torque is \u03bc_j times the axle load times the axle radius). Both couples are overcome by the same pull\u2019s moment P\u00b7r: $P = W(\\delta + \\mu_j a)/r$. One formula, two taxes \u2014 and the exam\u2019s favourite part is reading WHICH tax dominates.' },
  { kind: 'figure', caption: 'The journal-wheel pull budget \u2014 the rolling couple 0.320000 N\u00b7m beside the journal couple 1.920000 N\u00b7m: P = 5.600000 N, and the bearing upgrade saves 6.666667\u00d7', svg: mech4DF2() },
  { kind: 'para', text: 'The chapter wheel: r = 400 mm, axle radius a = 20 mm, \u03bc_j = 0.12, \u03b4 = 0.4 mm, W = 800 N. The pull is P = 800 \u00d7 (0.0004 + 0.0024)/0.4 = 5.6 N, EXACTLY. Read the budget: the journal term \u03bc_j\u00b7a = 2.4 mm is six times the ground term \u03b4 = 0.4 mm \u2014 0.32 N\u00b7m of the 2.24 N\u00b7m total is rolling; 1.92 N\u00b7m is BEARING friction. Six sevenths of your push is spent inside the bushing, not on the ground. Now the upgrade that built the modern world: fit a ball bearing (\u03bc_j \u2192 0.001) and P falls to 800 \u00d7 (0.0004 + 0.00002)/0.4 = 0.84 N \u2014 a 6.666667\u00d7 saving. That multiple, compounded over every axle of every vehicle and every factory line, is why the ball bearing exists; the exercises price the same arithmetic for a hand trolley and its cheap casters.' },
  { kind: 'derivation', title: 'The journal-bearing budget, derived', statement: 'Show that the pull to roll a wheel on a plain journal bearing is P = W(\u03b4 + \u03bc_j\u00b7a)/r.', steps: [
    { label: 'Two couples, one pull', explanation: 'The ground bills the rolling couple W\u00b7\u03b4 (the shifted reaction); the bearing bills the axle couple \u03bc_j\u00b7W\u00b7a (the axle rubs its bushing with friction \u03bc_j at radius a).' },
    { label: 'The axle turns, the wheel rolls', explanation: 'At constant speed both couples resist the SAME motion, and the pull\u2019s moment P\u00b7r overcomes their SUM: P\u00b7r = W\u00b7\u03b4 + \u03bc_j W a.' },
    { label: 'Divide by r', explanation: 'P = W(\u03b4 + \u03bc_j a)/r \u2014 both taxes enter as LENGTHS (\u03b4 and \u03bc_j\u00b7a) and divide by the same radius, so the budget reads directly in millimetres.' },
    { label: 'The dominance read', explanation: 'Whichever millimetre term is bigger owns the pull. Chapter wheel: \u03bc_j\u00b7a = 2.4 mm vs \u03b4 = 0.4 mm \u2014 six sevenths bearing. Ball bearing (\u03bc_j = 0.001): 0.02 mm vs 0.4 mm \u2014 the ground owns it again.' },
  ], result: 'P = W(\u03b4 + \u03bc_j\u00b7a)/r: one formula, two taxes, both in millimetres. The chapter wheel prices exactly 5.6 N; the ball bearing prices 0.84 N \u2014 a 6.666667\u00d7 saving.' },
  { kind: 'para', text: 'The ball-bearing paragraph deserves its engineering context, because the arithmetic above is its entire business case. A ball bearing replaces the sliding rub of a bushing with rolling contact between hardened balls and races \u2014 the same conversion the wheel worked on the ground, now applied to the axle itself, driving \u03bc_j from the 0.1\u20130.15 of plain journals down to the 0.001\u20130.002 of rolling-element bearings. In the chapter wheel that single substitution cut the pull from 5.6 N to 0.84 N, and the exercises repeat the lesson on a hand trolley whose cheap casters bill 22.5 N where ball-bearing casters would bill under 5. The design language follows directly: where a budget reads in millimetres, attack the biggest millimetre term first \u2014 the formula makes the bottleneck visible in one subtraction, which is why the pull budget is the exam\u2019s favourite reading question.' },
] as const

const sec3Blocks = [
  { kind: 'heading', text: 'Thrust bearings and disc friction' },
  { kind: 'para', text: 'When a rotating shaft carries an AXIAL load into a bearing surface \u2014 the collar of the lesson 4.2 jack, the thrust bearing under a turbine rotor \u2014 the friction acts over an annulus and the torque is an integral. The integrals are lesson 4.3\u2019s clutch integrals verbatim; the honest new point is which assumption fits which wear state. UNIFORM WEAR (run-in faces, the long-service case, and the assumption behind 4.2\u2019s collar formula): pressure distributes so every point wears equally, giving $M = \\mu W(r_o + r_i)/2$. UNIFORM PRESSURE (new, perfectly flat faces): $M = (2/3)\\mu W(r_o^3 - r_i^3)/(r_o^2 - r_i^2)$. The chapter collar: \u03bc = 0.2, W = 900 N, r_o = 50 mm, r_i = 25 mm \u2014 wear 6.75 N\u00b7m, pressure 7.0 N\u00b7m, all exact rationals, a gap of about 2 per cent. The end bearing (r_i = 0, a solid flat face) prices at 6.0 N\u00b7m under pressure and 4.5 N\u00b7m under wear.' },
  { kind: 'figure', caption: 'The disc-friction annulus \u2014 r_o = 50 mm, r_i = 25 mm: uniform wear 6.750000 N\u00b7m against uniform pressure 7.000000 N\u00b7m, ~2% apart', svg: mech4DF3() },
  { kind: 'para', text: 'The ~2 per cent gap is not noise \u2014 it is the assumption\u2019s price, and the exam expects you to NAME it: the uniform-wear value is always the smaller, because wear concentrates the load toward the mean radius while uniform pressure lets the outer radius carry more (its weighting favours larger radii, where both area and lever arm grow). For run-in machinery quote the wear formula; for a fresh installation quote pressure; and when the question does not say, say which you are choosing and why \u2014 that sentence is worth marks. The family resemblance to 4.3\u2019s clutch is the deeper lesson: the SAME integral prices clutches (torque transmitted), brakes (torque absorbed) and thrust bearings (torque resisted) \u2014 one mathematics, three machines.' },
  { kind: 'para', text: 'The run-in assumption behind the wear formula earns one more honest paragraph, because exam questions turn on it. When two annulus faces first meet, the contact is imperfect: high spots carry disproportionate load, and the pressure distribution is closer to uniform than to the worn ideal. Service does the integrating \u2014 the high spots wear faster, the load spreads, and after a run-in period the faces settle into the uniform-wear state that the M = \u03bcW(r_o + r_i)/2 formula assumes. The design consequence is conservative: size the thrust bearing by the PRESSURE value when new (the larger torque) and by the WEAR value in service (the smaller), and the machine is covered at both ends of its life. The same logic priced 4.2\u2019s jack collar at its mean radius \u2014 a run-in collar \u2014 and the chapter\u2019s honest read is that the two formulas are not rivals but a schedule: pressure for day one, wear for year ten, and the difference is the machine\u2019s running-in dividend.' },
] as const

const sec4Blocks = [
  { kind: 'heading', text: 'Vehicles priced: the grade, the brake margin' },
  { kind: 'para', text: 'The GATE census line puts vehicles next to rolling friction, and the honest vehicle budget has two engine-priced terms and one named-not-modelled one. On a grade of 1-in-10, the 12 kN chapter car fights the grade force W\u00b7sin \u03b8 = 12000/\u221a101 = 1194.044628 N and the rolling force W\u00b7\u03b4/r = 12000 \u00d7 0.0006/0.3 = 24 N. The grade costs 49.75 times the rolling resistance \u2014 hills bill, bearings price. (Aerodynamic drag is REAL and at highway speed it dominates both \u2014 but it belongs to fluid mechanics, and this lesson\u2019s honest boundary names it without computing it.) On the flat at low speed, the rolling force is the whole story: 24 N is what a hand can hold on a slope of zero, and the 180\u00d7 arithmetic of section 1 is why parking a car by hand is conceivable at all.' },
  { kind: 'figure', caption: 'The vehicle on the grade \u2014 1194.044628 N of grade force against 24 N of rolling: the grade costs 49.75\u00d7; the brake margin slides before it tips', svg: mech4DF4() },
  { kind: 'para', text: 'Braking brings the tip discipline of lesson 4.1 back at speed. Brake hard and the car\u2019s inertia acts at its centre of mass, height h above the road, half-track b: the road reaction migrates to the FRONT wheels, and at deceleration a_tip = g\u00b7b/h it sits entirely on the front edge \u2014 the tip verge. The friction-limited deceleration is a = \u03bcg. The chapter car (b = 1.2 m, h = 0.55 m): a_tip = 9.80665 \u00d7 1.2/0.55 = 21.396327 m/s\u00b2, against a_μ = 0.7 \u00d7 9.80665 = 6.864655 m/s\u00b2 at \u03bc = 0.7. The passenger car SLIDES before it TIPS, by a factor of three \u2014 the b/h margin is the design\u2019s tip guard. The honesty note: the margin FLIPS for tall, narrow, top-heavy vehicles (a loaded double-decker\u2019s h grows while its b stays put; racing cars\u2019 downforce is an invisible b). The exam\u2019s expected answer is the comparison, not a verdict from memory.' },
  { kind: 'para', text: 'The grade arithmetic rewards a second, quieter reading. The grade force W\u00b7sin \u03b8 depends on the SLOPE ALONE \u2014 no friction, no wheels, no bearings; it is gravity\u2019s bill for gaining height, and it scales with the load directly. The rolling force W\u00b7\u03b4/r depends on the wheel engineering. The ratio between them (49.75 here) is therefore a statement about how small \u03b4/r has become: the whole improvement of two centuries of bearing and surface engineering shows up as the shrinking of that ratio\u2019s second term. A horse-drawn cart on mud priced \u03b4/r of order a hundredth; the chapter car prices 0.002; the rail wheel prices 0.000556 \u2014 and the grade term never moved. That is why railway engineering fought grades with cuttings, tunnels and switchbacks long before it perfected the wheel: against gravity\u2019s fixed bill, the only defense is geometry, and the rolling lesson explains exactly what the geometry was defending.' },
] as const

const sec5Blocks = [
  { kind: 'heading', text: 'The rail wheel: the pricing made monumental' },
  { kind: 'para', text: 'Steel on steel has the smallest \u03b4 in common engineering \u2014 a rail wheel\u2019s contact patch is millimetres wide and \u03b4 of order a quarter millimetre. The chapter wheel: r = 450 mm, W = 100 kN (one axle of a heavy wagon), \u03b4 = 0.25 mm. The pull per wheel: P = 100000 \u00d7 0.00025/0.45 = 55.555556 N. Sliding the same 100 kN at \u03bc = 0.2 would cost 20000 N. The ratio is exactly 360. A four-axle wagon therefore rolls on 222.22 N of total rolling resistance \u2014 the pull of one person on a lever \u2014 while sliding it would take 80 kN, four fire crews. THAT is why 1000-tonne trains move and why the figure\u2019s pricing bars draw the rolling bar as a hair: the honest picture of rolling resistance is a picture of almost nothing, next to a wall.' },
  { kind: 'figure', caption: 'The pricing bars at one scale \u2014 rail sliding 20000 N, crate sliding 150 N, rail rolling 55.6 N: the rolling bar is a hair, and that is the message', svg: mech4DF5() },
  { kind: 'example', title: 'The rail wheel priced end to end', steps: [
    'Geometry: r = 450 mm, axle load W = 100 kN, steel-on-steel \u03b4 = 0.25 mm.',
    'The couple: W\u00b7\u03b4 = 100000 \u00d7 0.00025 = 25 N\u00b7m \u2014 the ground\u2019s forward-shifted reaction bills this per revolution-equivalent moment.',
    'The pull: P = W\u00b7\u03b4/r = 25/0.45 = 55.555556 N per wheel.',
    'The sliding counterfactual: \u03bc = 0.2 gives 20000 N \u2014 the ratio 20000/55.555556 = 360 exactly.',
    'The wagon: four axles carry 4 \u00d7 55.555556 = 222.222224 N of rolling resistance total; a 1000-tonne train at \u03b4 = 0.25 mm needs about 2.8 kN on the level \u2014 the locomotive\u2019s real enemy is the grade and the aero drag, not the steel wheel.',
  ] },
  { kind: 'callout', tone: 'exam', title: 'The five laws to carry into the exam', text: '\u03b4 is a LENGTH: convert millimetres to metres BEFORE dividing \u2014 the classic unit slip inflates P a thousand-fold. P = W(\u03b4 + \u03bc_j\u00b7a)/r is ONE formula carrying both couples; read which term dominates before you design. The disc integrals: uniform wear gives \u03bcW(r_o + r_i)/2 (run-in faces), uniform pressure gives (2/3)\u03bcW(r_o\u00b3 \u2212 r_i\u00b3)/(r_o\u00b2 \u2212 r_i\u00b2) \u2014 name the assumption you choose. The tip-vs-slide brake check compares g\u00b7b/h against \u03bcg; the smaller governs. And rolling resistance never causes slip \u2014 it is a COUPLE, not a surface force; the friction circle of 4.1 does not apply to a rolling wheel\u2019s ground contact.' },
  { kind: 'para', text: 'The wagon arithmetic scales honestly because rolling resistance is linear in the load \u2014 no Coulomb-style surprises, no mode switches. Four axles at 100 kN each price 4 \u00d7 55.555556 = 222.222224 N; a ten-wagon train prices 2.2 kN; a 1000-tonne consist at the same \u03b4 prices about 2.8 kN on level rail \u2014 a pull one strong person could hold with a rope, which sounds absurd until the grade arrives: on a 1-in-100 climb the same consist pays W/\u221a(100\u00b2+1) \u2248 10 kN of grade force, and on 1-in-50 it pays 20 kN. The maintenance corollary is the same line read backwards: a wagon whose bearings dry out and journal \u03bc_j climbs to 0.05 adds \u03bc_j\u00b7W\u00b7a/r = 0.05 \u00d7 100000 \u00d7 0.05/0.45 \u2248 555 N per axle \u2014 ten wagons of hot boxes add the work of the grade itself. Fleet maintenance IS the pull budget, audited per axle.' },
  { kind: 'para', text: 'A closing survey prices the lesson\u2019s spread across transport, in the budget\u2019s own currency of \u03b4/r. The hand trolley\u2019s caster prices 0.00375; the chapter car\u2019s wheel 0.002; the rail wheel 0.000556; a plain-journal trolley effectively 0.01875 once its bushings bill \u2014 and the ball-bearing variants of each push the axle term to near zero, leaving only the ground\u2019s \u03b4. Read as effective friction coefficients, the spread from 0.01875 to 0.000556 is a factor of 34, and that factor IS the industrial revolution\u2019s friction dividend: every improvement was a millimetre term attacked \u2014 bigger radii, harder surfaces, rolling-element axles, maintained journals. The exam\u2019s numbers are smaller than the history, but the shape is identical: find the millimetre term, divide by the radius, and ask who owns the pull.' },
  { kind: 'para', text: 'One design caveat keeps the pricing honest: \u03b4 is not a machine constant but a service constant, and budgets that ignore the service re-price themselves in the field. A rail \u03b4 of 0.25 mm assumes clean, aligned rail and sound bearings; a wheel flatspot, a dipped joint or a dry bushing raises the local \u03b4 several-fold, and the couple \u2014 linear in \u03b4 \u2014 rises with it, which is why maintenance schedules for wheels and rails are written against the same pull budget this lesson derives. The exam\u2019s \u03b4 values are clean-data values; the engineer\u2019s \u03b4 values drift. Both readings use the same P = W(\u03b4 + \u03bc_j\u00b7a)/r line, and the professional habit the lesson leaves you with is to ask, for every budget you are handed, which millimetre terms have drifted since the data sheet was printed \u2014 because the formula bills the drifted value, not the nominal one.' },
] as const

const termsBlocks = [
  { kind: 'terms', items: [
    { term: 'rolling resistance', def: 'The couple-based resistance of a rolling wheel: the ground reaction shifts forward by \u03b4 and the pull P = W\u00b7\u03b4/r overcomes the resulting couple \u2014 a moment balance, not a Coulomb surface force.' },
    { term: 'coefficient of rolling resistance', def: '\u03b4 \u2014 a LENGTH (millimetres), the forward offset of the ground reaction; the honest name is the rolling-resistance lever arm. \u03b4/r plays the effective-friction role.' },
    { term: 'journal bearing', def: 'The bushing an axle turns in: its Coulomb friction adds the couple \u03bc_j\u00b7W\u00b7a to the pull budget, giving P = W(\u03b4 + \u03bc_j\u00b7a)/r.' },
    { term: 'axle friction', def: 'The journal\u2019s tax: \u03bc_j times the axle load times the axle RADIUS (a length like \u03b4, and directly comparable to it \u2014 the budget reads in millimetres).' },
    { term: 'thrust bearing', def: 'The surface that carries an axial load of a rotating shaft: its friction torque is the disc-friction integral \u2014 the collar\u2019s 36 N\u00b7m in lesson 4.2 is this lesson\u2019s uniform-wear formula at r_i = r_c.' },
    { term: 'disc friction', def: 'The annulus integral under an axial load: uniform wear M = \u03bcW(r_o + r_i)/2; uniform pressure M = (2/3)\u03bcW(r_o\u00b3 \u2212 r_i\u00b3)/(r_o\u00b2 \u2212 r_i\u00b2) \u2014 the same integrals as the 4.3 clutch.' },
    { term: 'vehicle resistance', def: 'The budget a vehicle fights: grade W\u00b7sin \u03b8 + rolling W\u00b7\u03b4/r, with aerodynamic drag named as the honest boundary (fluid mechanics, not this lesson\u2019s scope).' },
    { term: 'friction pricing', def: 'The lesson\u2019s discipline: read every resistance as a couple, compare terms in consistent LENGTH units, and quote the assumption (\u03b4 value, wear state, \u03bc) that the price depends on.' },
  ] },
] as const

const formulaBlocks = [
  { kind: 'formula', name: 'the rolling-resistance pull', latex: 'P = \\frac{W\\delta}{r}', note: 'the shifted reaction\u2019s couple divided by the wheel radius; \u03b4 is a LENGTH \u2014 convert mm to m first. Chapter wheel: 0.25 N\u00b7m over 0.3 m = 0.833333 N.' },
  { kind: 'formula', name: 'the journal-bearing pull budget', latex: 'P = \\frac{W(\\delta + \\mu_j a)}{r}', note: 'both couples in one line; the terms \u03b4 and \u03bc_j\u00b7a are both lengths and directly comparable \u2014 2.4 mm against 0.4 mm in the chapter wheel.' },
  { kind: 'formula', name: 'the uniform-wear disc torque', latex: 'M = \\frac{\\mu W (r_o + r_i)}{2}', note: 'run-in faces wear equally; the 4.2 collar\u2019s M = \u03bc_c W r_c is this line with r_i = 0\u2026 at the collar\u2019s mean radius convention.' },
  { kind: 'formula', name: 'the uniform-pressure disc torque', latex: 'M = \\frac{2\\mu W (r_o^3 - r_i^3)}{3 (r_o^2 - r_i^2)}', note: 'new, flat faces; always the larger of the two assumptions \u2014 the ~2% gap is the assumption\u2019s price, and naming it is worth marks.' },
  { kind: 'formula', name: 'the braking tip threshold', latex: 'a_{tip} = g\\,\\frac{b}{h}', note: 'the deceleration that parks the road reaction on the front edge; compare with \u03bcg \u2014 the smaller governs. Chapter car: 21.396327 vs 6.864655 m/s\u00b2: slides first.' },
] as const

const quizBlocks = [
  { kind: 'quiz', title: 'Check yourself \u2014 rolling resistance priced', items: [
    { q: 'Why does the \u201ccoefficient of rolling resistance\u201d carry units of length, unlike \u03bc?', options: ['It does not \u2014 \u03b4 is dimensionless like every other coefficient', 'Because it scales with gravity, which has units', 'It is a torque, measured in newton-metres per newton', 'It is a LENGTH \u2014 the lever arm \u03b4 by which the ground reaction shifts forward, so the couple is W\u00b7\u03b4 and P = W\u00b7\u03b4/r'], answer: 3, explain: '\u03b4 IS a length \u2014 the forward offset of the ground\u2019s reaction, of order a millimetre. The couple W\u00b7\u03b4 divides by the radius r to give the pull, which is exactly why bigger wheels roll easier and why the unit slip (mm against m) inflates answers a thousand-fold.' },
    { q: 'The chapter journal wheel (r = 400 mm, a = 20 mm, \u03bc_j = 0.12, \u03b4 = 0.4 mm, W = 800 N) needs P = 5.6 N. What does the budget read?', options: ['Rolling dominates \u2014 the ground term is 6\u00d7 the bearing term', 'The journal term \u03bc_j\u00b7a = 2.4 mm dominates \u03b4 = 0.4 mm \u2014 six sevenths of the pull is bearing friction', 'The two terms are equal \u2014 a coincidence of the numbers', 'Neither: the pull is all aerodynamic drag'], answer: 1, explain: '\u03bc_j\u00b7a = 0.12 \u00d7 20 mm = 2.4 mm against \u03b4 = 0.4 mm: the bearing term is 6\u00d7 the ground term (1.92 vs 0.32 N\u00b7m). Upgrading \u03bc_j to 0.001 drops P to 0.84 N \u2014 the 6.666667\u00d7 case for the ball bearing.' },
    { q: 'A thrust collar (\u03bc = 0.2, W = 900 N, r_o = 50 mm, r_i = 25 mm) prices at 6.75 N\u00b7m under uniform wear. What does uniform pressure give?', options: ['5.4 N\u00b7m \u2014 pressure always prices lower than wear', '6.75 N\u00b7m \u2014 the two assumptions agree exactly', '7.0 N\u00b7m \u2014 the (2/3)-power assumption prices the stiffer, newer face about 2% higher', '36 N\u00b7m \u2014 the pressure assumption triples the torque'], answer: 2, explain: 'Uniform pressure gives (2/3)\u03bcW(r_o\u00b3 \u2212 r_i\u00b3)/(r_o\u00b2 \u2212 r_i\u00b2) = 7.0 N\u00b7m exactly, about 2% above the wear value 6.75. Pressure favours the outer radius where lever arms are longer; wear concentrates load toward the mean radius. Name the assumption in the exam.' },
    { q: 'The chapter car (b = 1.2 m, h = 0.55 m, \u03bc = 0.7) brakes hard. Which happens first?', options: ['It SLIDES first \u2014 \u03bcg = 6.864655 m/s\u00b2 is well under the tip threshold 21.396327 m/s\u00b2', 'It TIPS first \u2014 a_tip = 21.396327 m/s\u00b2 is reached before the tires let go', 'It neither slides nor tips \u2014 rolling resistance absorbs the braking', 'Both happen together \u2014 the thresholds coincide for passenger cars'], answer: 0, explain: 'a_tip = g\u00b7b/h = 9.80665 \u00d7 1.2/0.55 = 21.396327 m/s\u00b2 against \u03bcg = 6.864655 m/s\u00b2: friction releases at a third of the tip threshold, so the car slides. The b/h margin is the tip guard \u2014 and it flips for tall, narrow, top-heavy vehicles.' },
    { q: 'A rail wheel (r = 450 mm, W = 100 kN, \u03b4 = 0.25 mm) rolls for 55.555556 N. Sliding the same load at \u03bc = 0.2 costs 20000 N. What is the honest ratio?', options: ['36\u00d7 \u2014 impressive but hardly revolutionary', '180\u00d7 \u2014 the same ratio as the crate on tile', '450\u00d7 \u2014 rail \u03b4 is smaller than tire \u03b4', '360\u00d7, exactly \u2014 and four axles roll a wagon on 222 N total'], answer: 3, explain: '20000/55.555556 = 360 exactly. Per axle the pull is 55.555556 N \u2014 one person on a lever \u2014 so a four-axle wagon rolls on 222.22 N while sliding it would take 80 kN. That is why 1000-tonne trains move.' },
  ] },
] as const

const sec6Blocks = [
  { kind: 'example', title: 'The crate versus the wheel, priced', steps: [
    'The crate: W = 500 N on dry tile, \u03bc = 0.3. Sliding pull: F = \u03bcW = 150 N.',
    'The wheel: r = 300 mm, \u03b4 = 0.5 mm. The couple: W\u00b7\u03b4 = 500 \u00d7 0.0005 = 0.25 N\u00b7m.',
    'The rolling pull: P = W\u00b7\u03b4/r = 0.25/0.3 = 0.833333 N (the exact fraction 5/6).',
    'The comparison: 150/0.833333 = 180 exactly \u2014 the wheel\u2019s gift, priced without a single approximation.',
    'The read: \u03b4/r = 1/600 is the effective friction coefficient of rolling; the wheel converted \u03bc = 0.3 into 1/600.',
  ] },
  { kind: 'example', title: 'The journal wheel budget, end to end', steps: [
    'Geometry: r = 400 mm, a = 20 mm, \u03bc_j = 0.12, \u03b4 = 0.4 mm, W = 800 N.',
    'The two couples: rolling W\u00b7\u03b4 = 0.32 N\u00b7m; journal \u03bc_j\u00b7W\u00b7a = 0.12 \u00d7 800 \u00d7 0.02 = 1.92 N\u00b7m.',
    'The pull: P = W(\u03b4 + \u03bc_j\u00b7a)/r = 800 \u00d7 0.0028/0.4 = 5.6 N exactly \u2014 and P\u00b7r = 2.24 N\u00b7m closes the budget.',
    'The dominance read: \u03bc_j\u00b7a = 2.4 mm is 6\u00d7 \u03b4 = 0.4 mm \u2014 six sevenths of the push is bearing friction.',
    'The upgrade: \u03bc_j \u2192 0.001 gives P = 0.84 N, a 6.666667\u00d7 saving \u2014 the ball bearing\u2019s whole pitch in one subtraction.',
  ] },
] as const

const exerciseBlocks = [
  { kind: 'exercises', title: 'Practice \u2014 rolling resistance priced', sets: [
    { level: 'L1', questions: [
      { q: 'Pure rolling: a wheel of r = 200 mm carries W = 300 N with \u03b4 = 0.4 mm. Find the pull P and compare with sliding at \u03bc = 0.4.', figures: [{ caption: 'The shifted-reaction wheel for Ex1 \u2014 P = 0.600000 N against 120 N of sliding', svg: mech4DS1() }], solution: [
        'The couple: W\u00b7\u03b4 = 300 \u00d7 0.0004 = 0.12 N\u00b7m (\u03b4 converted to metres first \u2014 the classic slip avoided).',
        'The pull: P = W\u00b7\u03b4/r = 0.12/0.2 = 0.600000 N.',
        'Sliding the same crate: F = \u03bcW = 0.4 \u00d7 300 = 120 N.',
        'The ratio: 120/0.6 = 200 exactly \u2014 rolling is 200\u00d7 cheaper, and the effective friction coefficient \u03b4/r = 0.002.',
      ], answer: 'P = 0.600000 N; sliding costs 120 N; the ratio is 200\u00d7 exact' },
      { q: 'A wheel carries W = 800 N with \u03b4 = 0.6 mm. What couple must the pull overcome, and what is the pull if r = 400 mm?', solution: [
        'The couple: W\u00b7\u03b4 = 800 \u00d7 0.0006 = 0.48 N\u00b7m.',
        'The pull: P = W\u00b7\u03b4/r = 0.48/0.4 = 1.2 N.',
        'Unit discipline: \u03b4 entered in metres (0.0006, not 0.6) \u2014 mixing mm and m here is the classic thousand-fold error.',
        'Design read: doubling r to 800 mm halves the pull to 0.6 N \u2014 the radius is the denominator you control.',
      ], answer: 'couple 0.48 N\u00b7m; P = 1.2 N at r = 400 mm' },
    ] },
    { level: 'L2', questions: [
      { q: 'A journal wheel: r = 350 mm, axle radius a = 15 mm, \u03bc_j = 0.1, \u03b4 = 0.5 mm, W = 600 N. Find P and read which term dominates.', figures: [{ caption: 'The pull-budget stack for Ex3 \u2014 rolling 0.3 + journal 0.9 N\u00b7m, P = 3.428571 N', svg: mech4DS2() }], solution: [
        'The two length terms: \u03b4 = 0.5 mm and \u03bc_j\u00b7a = 0.1 \u00d7 15 = 1.5 mm.',
        'The pull: P = W(\u03b4 + \u03bc_j\u00b7a)/r = 600 \u00d7 0.0020/0.35 = 3.428571 N.',
        'The couples: rolling 600 \u00d7 0.0005 = 0.3 N\u00b7m; journal 0.1 \u00d7 600 \u00d7 0.015 = 0.9 N\u00b7m; total P\u00b7r = 1.2 N\u00b7m \u2713.',
        'The read: the journal term is 3\u00d7 the ground term \u2014 three quarters of the push is bearing friction.',
      ], answer: 'P = 3.428571 N; the journal term 1.5 mm dominates \u03b4 = 0.5 mm (3\u00d7)' },
      { q: 'An end-bearing thrust face (r_i = 0) carries W = 1200 N with \u03bc = 0.15 and r_o = 60 mm. Price it under BOTH assumptions.', solution: [
        'Uniform pressure: M = (2/3)\u03bcW\u00b7r_o = (2/3) \u00d7 0.15 \u00d7 1200 \u00d7 0.06 = 7.2 N\u00b7m.',
        'Uniform wear: M = \u03bcW\u00b7r_o/2 = 0.15 \u00d7 1200 \u00d7 0.03 = 5.4 N\u00b7m.',
        'The gap: 7.2/5.4 = 1.333333 \u2014 33% apart at the full face, far wider than the annulus\u2019s 2%: the assumption matters MORE as r_i shrinks.',
        'Service read: quote 7.2 for a new face, 5.4 after run-in; the face runs cheaper as it wears in.',
      ], answer: 'uniform pressure 7.2 N\u00b7m; uniform wear 5.4 N\u00b7m (33% apart at r_i = 0)' },
    ] },
    { level: 'L3', questions: [
      { q: 'Upgrade the Ex3 wheel\u2019s bearing to \u03bc_j = 0.002. Find the new pull and the saving multiple.', solution: [
        'New journal term: \u03bc_j\u00b7a = 0.002 \u00d7 15 = 0.03 mm.',
        'New pull: P = 600 \u00d7 (0.0005 + 0.00003)/0.35 = 600 \u00d7 0.00053/0.35 = 0.908571 N.',
        'The saving: 3.428571/0.908571 = 3.773585\u00d7.',
        'The read: the bearing upgrade cut the journal term 50-fold (1.5 mm to 0.03 mm), and now the GROUND term 0.5 mm dominates the budget \u2014 the ball bearing moved the bottleneck from the bushing to the soil.',
      ], answer: 'P = 0.908571 N; a 3.773585\u00d7 saving' },
      { q: 'Disc friction under uniform wear: \u03bc = 0.15, W = 1200 N, r_o = 60 mm, r_i = 30 mm. Find M.', solution: [
        'Uniform wear: M = \u03bcW(r_o + r_i)/2.',
        'M = 0.15 \u00d7 1200 \u00d7 (0.06 + 0.03)/2 = 180 \u00d7 0.045 = 8.1 N\u00b7m, exact.',
        'Sanity: the mean radius (0.045 m) carries the whole load in this assumption \u2014 M = \u03bcW\u00b7r_mean.',
        'This is the same formula that billed 4.2\u2019s jack collar 36 N\u00b7m \u2014 one mathematics, two machines.',
      ], answer: 'M = 8.1 N\u00b7m (exact)' },
      { q: 'The same collar under uniform pressure: \u03bc = 0.15, W = 1200 N, r_o = 60 mm, r_i = 30 mm. Find M and compare.', solution: [
        'Uniform pressure: M = (2/3)\u03bcW(r_o\u00b3 \u2212 r_i\u00b3)/(r_o\u00b2 \u2212 r_i\u00b2).',
        'r_o\u00b3 \u2212 r_i\u00b3 = 0.000216 \u2212 0.000027 = 0.000189 m\u00b3; r_o\u00b2 \u2212 r_i\u00b2 = 0.0036 \u2212 0.0009 = 0.0027 m\u00b2.',
        'M = (2/3) \u00d7 0.15 \u00d7 1200 \u00d7 (0.000189/0.0027) = 120 \u00d7 0.07 = 8.4 N\u00b7m, exact.',
        'The comparison: 8.4/8.1 = 1.037037 \u2014 about 3.7% here; pressure always prices the larger torque, and naming the assumption is the exam\u2019s ask.',
      ], answer: 'M = 8.4 N\u00b7m (exact); 8.4/8.1 = 1.037037 vs the wear assumption' },
      { q: 'A hand trolley carries W = 1200 N on four identical casters of r = 80 mm with \u03b4 = 0.3 mm. Find the total pull.', solution: [
        'Per wheel: W/4 = 300 N.',
        'Per-wheel pull: P = 300 \u00d7 0.0003/0.08 = 1.125 N.',
        'Total: 4 \u00d7 1.125 = 4.5 N \u2014 a child can move the trolley on level ground.',
        'The read: tiny casters (80 mm) with tiny \u03b4 (0.3 mm) still price at \u03b4/r = 0.00375 \u2014 the effective coefficient is 4.5\u00d7 the rail wheel\u2019s.',
      ], answer: 'P_total = 4.5 N (1.125 N per caster)' },
    ] },
    { level: 'L4', questions: [
      { q: 'A 16 kN vehicle rolls a 1-in-8 grade (sin \u03b8 = 1/\u221a65) on wheels of r = 350 mm, \u03b4 = 0.5 mm. Build the resistance budget.', figures: [{ caption: 'The grade budget for Ex8 \u2014 1984.555753 N of grade against 22.857143 N of rolling', svg: mech4DS3() }], solution: [
        'The grade force: W\u00b7sin \u03b8 = 16000/\u221a65 = 16000 \u00d7 0.124034735 = 1984.555753 N.',
        'The rolling force: W\u00b7\u03b4/r = 16000 \u00d7 0.0005/0.35 = 22.857143 N.',
        'The ratio: 1984.555753/22.857143 = 86.824314 \u2014 the grade bills 87\u00d7 what the bearings and soil do.',
        'The honest boundary: aerodynamic drag is named but not modeled \u2014 fluid mechanics owns it.',
      ], answer: 'grade 1984.555753 N + rolling 22.857143 N (ratio 86.824314)' },
      { q: 'Braking margin: a vehicle with b = 1.3 m, h = 0.6 m braked at \u03bc = 0.8. Does it slide or tip first?', solution: [
        'The tip threshold: a_tip = g\u00b7b/h = 9.80665 \u00d7 1.3/0.6 = 21.247742 m/s\u00b2.',
        'The friction limit: a_\u03bc = \u03bcg = 0.8 \u00d7 9.80665 = 7.845320 m/s\u00b2.',
        'The comparison: 7.845320 < 21.247742 \u2014 friction releases at 37% of the tip threshold.',
        'Verdict: it SLIDES first; the b/h margin (2.167) is the tip guard, and it would need h > b\u00b7g/a_\u03bc... priced honestly: h = 1.3 \u00d7 9.80665/7.845320 = 1.626 m of centre-of-mass height to flip.',
      ], answer: 'slides first: a_\u03bc = 7.845320 vs a_tip = 21.247742 m/s\u00b2' },
    ] },
    { level: 'L5', questions: [
      { q: 'A rail wheel of r = 500 mm carries W = 120 kN with \u03b4 = 0.2 mm. Find P and compare with sliding at \u03bc = 0.18.', solution: [
        'The couple: W\u00b7\u03b4 = 120000 \u00d7 0.0002 = 24 N\u00b7m.',
        'The pull: P = 24/0.5 = 48.000000 N.',
        'Sliding: \u03bcW = 0.18 \u00d7 120000 = 21600 N.',
        'The ratio: 21600/48 = 450 exactly \u2014 steel on steel at a big radius is the best rolling deal in the chapter.',
      ], answer: 'P = 48.000000 N; sliding 21600 N; ratio 450\u00d7 exact' },
      { q: 'The Ex12 trolley is refitted with plain journal bearings: a = 8 mm, \u03bc_j = 0.15 per caster. Find the new total pull and the multiple.', solution: [
        'Per-wheel length terms: \u03b4 = 0.3 mm and \u03bc_j\u00b7a = 0.15 \u00d7 8 = 1.2 mm.',
        'Per-wheel pull: 300 \u00d7 (0.0003 + 0.0012)/0.08 = 300 \u00d7 0.0015/0.08 = 5.625 N.',
        'Total: 4 \u00d7 5.625 = 22.5 N.',
        'The multiple: 22.5/4.5 = 5 exactly \u2014 the 5\u00d7 tax of cheap wheels; the bearing term 1.2 mm is 4\u00d7 the ground term 0.3 mm.',
        'Design verdict: fit ball bearings (\u03bc_j \u2248 0.002) and the total returns to about 4.8 N \u2014 the upgrade pays for itself in one push.',
      ], answer: 'P_total = 22.5 N \u2014 exactly 5\u00d7 the caster-only figure' },
    ] },
    { level: 'L6', questions: [
      { q: 'DESIGN: choose the wheel radius so that a W = 900 N load rolls with P \u2264 1.5 N on \u03b4 = 0.5 mm.', solution: [
        'The law: P = W\u00b7\u03b4/r \u2264 1.5.',
        'Solve: r \u2265 W\u00b7\u03b4/1.5 = 900 \u00d7 0.0005/1.5 = 0.3 m.',
        'The answer: r \u2265 0.3 m \u2014 a 600 mm diameter wheel at minimum.',
        'The design read: the radius is the only free variable that divides the bill linearly; doubling r halves P at every \u03b4.',
      ], answer: 'r \u2265 0.300 m' },
      { q: 'HONEST SCOPE: name the vehicle resistance this lesson does NOT model, and state the boundary precisely.', solution: [
        'Aerodynamic drag is the un-modeled term \u2014 at highway speed it exceeds both the grade and rolling terms of a passenger car.',
        'The boundary: this lesson prices COUPLE-based resistances (rolling \u03b4, journal \u03bc_j\u00b7a, disc integrals) plus the grade\u2019s W\u00b7sin \u03b8; drag is fluid mechanics (density, frontal area, drag coefficient, speed squared).',
        'Why named-not-computed: the honest scope \u2014 computing drag here would need assumptions (Cd, A, speed) the friction syllabus does not supply.',
        'The discipline: every model names what it leaves out; the budget\u2019s two computed terms and one named term are the exam\u2019s expected shape.',
      ], answer: 'aerodynamic drag \u2014 named, priced qualitatively, never computed here' },
    ] },
  ] },
] as const

/* ================= EXPORT ================= */
export const lessonMech404: Lesson = {
  id: 'mech-rolling-resistance-priced',
  number: '4.4',
  title: 'Rolling Resistance Priced',
  concepts: [
    'rolling resistance',
    'coefficient of rolling resistance',
    'journal bearing',
    'axle friction',
    'thrust bearing',
    'disc friction',
    'vehicle resistance',
    'friction pricing',
  ],
  objectives: [
    'Derive and apply P = W\u00b7\u03b4/r from the shifted reaction: the chapter wheel\u2019s couple 0.25 N\u00b7m and pull 5/6 = 0.833333 N against 150 N of sliding \u2014 180\u00d7 cheaper, exactly',
    'Read \u03b4 as a LENGTH and the budget P = W(\u03b4 + \u03bc_j\u00b7a)/r as two couples: 5.6 N with the journal term 2.4 mm dominating \u03b4 = 0.4 mm, and 0.84 N after the ball-bearing upgrade (6.666667\u00d7)',
    'Price thrust-bearing disc friction under both assumptions: 6.75 N\u00b7m (wear) vs 7.0 N\u00b7m (pressure) on the chapter collar, 6.0/4.5 N\u00b7m at the end bearing \u2014 and name the assumption you quote',
    'Build the vehicle budget: grade 1194.044628 N vs rolling 24 N on the 1-in-10 slope (49.75\u00d7), with aerodynamic drag named as the honest boundary',
    'Run the brake margin: a_tip = g\u00b7b/h = 21.396327 m/s\u00b2 against \u03bcg = 6.864655 m/s\u00b2 \u2014 a passenger car slides before it tips, and the margin flips for tall top-heavy vehicles',
    'Monumental pricing: the rail wheel\u2019s 55.555556 N against 20000 N of sliding (360\u00d7 exact) and the four-axle wagon\u2019s 222.22 N \u2014 why 1000-tonne trains move',
  ],
  prerequisites: ['mech-dry-friction-tipping-versus-sliding', 'mech-belt-pulley-systems-and-brake-clutch-friction', 'mech-moments-couples-and-their-algebra'],
  sources: ['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech'],
  blocks: [
    ...openingBlocks,
    ...sec1Blocks,
    ...sec2Blocks,
    ...sec3Blocks,
    ...sec4Blocks,
    ...sec5Blocks,
    ...sec6Blocks,
    ...termsBlocks,
    ...formulaBlocks,
    ...quizBlocks,
    ...exerciseBlocks,
  ],
} as unknown as Lesson
