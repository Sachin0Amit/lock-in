/* part-mech402 — seat 4.2 'Wedges and the Screw Jack' (ENG RUN 7, orchestrator-written
 * after the two-agent wave died empty — the persistent fresh-seat wall of RUNS 5-6).
 * Staged saves: helpers + figures first, then the body sections,
 * then terms + formula + quiz + exercises + the lesson export. */
import type { Lesson } from '../../../src/data/library/types'

const c41 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f41 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const mech4BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech4BTxt = (x: number, y: number, s: string, size = 13, color = c41.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f41}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech4BLine = (x1: number, y1: number, x2: number, y2: number, color = c41.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech4BRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.6): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech4BDot = (x: number, y: number, color = c41.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const mech4BArrow = (x1: number, y1: number, x2: number, y2: number, color = c41.amber, w = 2): string => {
  const rad = Math.atan2(y2 - y1, x2 - x1)
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
const mech4BHatch = (x1: number, y1: number, x2: number, y2: number, color = c41.mid, n = 8): string => {
  const out: string[] = []
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1)
    const x = x1 + (x2 - x1) * t
    out.push(`<line x1="${x.toFixed(1)}" y1="${y1}" x2="${(x - 10).toFixed(1)}" y2="${y2}" stroke="${color}" stroke-width="1.4"/>`)
  }
  return out.join('')
}

/* mech4B figure functions — every label >= 30 px from every stroke      */

/* F1 — the wedge geometry, true to scale (tan alpha = 1/8)              */
const mech4BF1 = (): string => {
  const b: string[] = []
  /* ground + hatching */
  b.push(mech4BLine(90, 340, 650, 340, c41.ink, 2.5))
  b.push(mech4BHatch(110, 340, 630, 354, c41.mid, 12))
  /* the wall: stops at B's bottom-left corner so the wedge face stays exposed */
  b.push(mech4BLine(150, 140, 150, 310, c41.ink, 2.5))
  /* the wedge: incline rises to the LEFT, rise 30 over run 300 = 1/8 exactly */
  b.push(`<polygon points="150,310 450,340 150,340" fill="${c41.faint}" opacity="0.3"/>`)
  b.push(mech4BLine(150, 310, 450, 340, c41.ink, 2.5))
  b.push(mech4BLine(450, 340, 150, 340, c41.ink, 2.5))
  b.push(mech4BLine(150, 340, 150, 310, c41.ink, 2.5))
  /* block B: flat top, vertical sides, incline-parallel bottom (the Beer shape) */
  b.push(`<polygon points="150,232 270,232 270,325 150,310" fill="${c41.white}"/>`)
  b.push(mech4BLine(150, 232, 270, 232, c41.ink, 2.5))
  b.push(mech4BLine(270, 232, 270, 325, c41.ink, 2.5))
  b.push(mech4BLine(270, 325, 150, 310, c41.ink, 2.5))
  b.push(mech4BLine(150, 310, 150, 232, c41.ink, 2.5))
  /* forces: W down inside B, P right into the wedge face, N2 right from the wall */
  b.push(mech4BArrow(180, 250, 180, 300, c41.ink, 2.5))
  b.push(mech4BArrow(95, 332, 142, 332, c41.orange, 2.5))
  b.push(mech4BArrow(112, 282, 146, 282, c41.teal, 2.5))
  /* labels: sparse on the geometry, the rest in the legend + strips */
  b.push(mech4BTxt(100, 60, 'the chapter wedge, drawn true to scale (tan \u03b1 = 1/8)', 12.5, c41.ink, 'start', '700'))
  b.push(mech4BTxt(218, 286, 'W', 12.5, c41.ink, 'middle', '700'))
  b.push(mech4BTxt(110, 298, 'P', 12.5, c41.orange, 'middle', '700'))
  b.push(mech4BTxt(330, 296, '\u03b1', 12.5, c41.amber, 'middle', '700'))
  b.push(mech4BTxt(490, 150, 'tan \u03b1 = 1/8 (\u03b1 = 7.125016\u00b0)', 12, c41.amber, 'start', '700'))
  b.push(mech4BTxt(490, 178, 'W = 20 kN rides on block B', 12, c41.ink, 'start'))
  b.push(mech4BTxt(490, 206, 'P drives the wedge RIGHT', 12, c41.orange, 'start'))
  b.push(mech4BTxt(490, 234, '\u03bc1 incline \u00b7 \u03bc2 wall \u00b7 \u03bc3 base', 12, c41.teal, 'start'))
  b.push(mech4BTxt(370, 400, 'driving the wedge right lifts B: B slips UP-slope on the incline, so friction on B acts DOWN-slope', 11.5, c41.ink, 'middle'))
  b.push(mech4BTxt(370, 424, 'lowering flips every friction sign \u2014 and when tan \u03b1 < \u03bc1 the wall separates and the wedge LOCKS', 11.5, c41.red, 'middle'))
  b.push(mech4BTxt(370, 448, 'the wall never enters the self-locking boundary: \u03b1* depends only on \u03bc1 and \u03bc3', 11.5, c41.mid, 'middle'))
  return mech4BSvg(740, 468, 'The chapter wedge in true scale: a one in eight incline under block B against a vertical wall, driven right by P to raise the twenty kilonewton load', b.join(''))
}

/* F2 — the raise-direction FBD set: B and the wedge separately          */
const mech4BF2 = (): string => {
  const b: string[] = []
  /* the panel divider */
  b.push(mech4BLine(370, 80, 370, 340, c41.sep, 1.6, '6 5'))
  /* panel A: block B with its four raise-direction forces */
  b.push(`<polygon points="140,240 260,240 260,320 140,305" fill="${c41.white}"/>`)
  b.push(mech4BLine(140, 240, 260, 240, c41.ink, 2.5))
  b.push(mech4BLine(260, 240, 260, 320, c41.ink, 2.5))
  b.push(mech4BLine(260, 320, 140, 305, c41.ink, 2.5))
  b.push(mech4BLine(140, 305, 140, 240, c41.ink, 2.5))
  b.push(mech4BArrow(200, 255, 200, 300, c41.ink, 2.5))
  b.push(mech4BArrow(200, 312.5, 186.4, 203.4, c41.amber, 2.5))
  b.push(mech4BArrow(200, 312.5, 284.3, 323, c41.orange, 2.5))
  b.push(mech4BArrow(100, 295, 138, 295, c41.teal, 2.5))
  b.push(mech4BTxt(200, 150, 'block B: every force the contacts exert', 12.5, c41.ink, 'middle', '700'))
  b.push(mech4BTxt(156, 186, 'N1', 12, c41.amber, 'end', '700'))
  b.push(mech4BTxt(200, 316, 'W', 12, c41.ink, 'middle', '700'))
  b.push(mech4BTxt(306, 348, '\u03bc1N1', 12, c41.orange, 'start', '700'))
  b.push(mech4BTxt(100, 248, 'N2', 12, c41.teal, 'middle', '700'))
  b.push(mech4BTxt(240, 168, 'friction on B acts DOWN-slope:', 11.5, c41.orange, 'start'))
  b.push(mech4BTxt(240, 188, 'B slips UP-slope on the wedge', 11.5, c41.orange, 'start'))
  /* panel B: the wedge with ground, incline and push forces */
  b.push(`<polygon points="470,320 590,335 470,335" fill="${c41.faint}" opacity="0.3"/>`)
  b.push(mech4BLine(470, 320, 590, 335, c41.ink, 2.5))
  b.push(mech4BLine(590, 335, 470, 335, c41.ink, 2.5))
  b.push(mech4BLine(470, 335, 470, 320, c41.ink, 2.5))
  b.push(mech4BArrow(530, 375, 530, 338, c41.amber, 2.5))
  b.push(mech4BArrow(585, 352, 548, 352, c41.teal, 2.5))
  b.push(mech4BArrow(530, 327.5, 536.8, 382.1, c41.amber, 2.5))
  b.push(mech4BArrow(530, 327.5, 450.6, 317.6, c41.orange, 2.5))
  b.push(mech4BArrow(410, 328, 462, 328, c41.orange, 2.5))
  b.push(mech4BTxt(540, 150, 'the wedge: ground + incline + the push', 12.5, c41.ink, 'middle', '700'))
  b.push(mech4BTxt(566, 396, 'N3', 12, c41.amber, 'start', '700'))
  b.push(mech4BTxt(628, 360, '\u03bc3N3', 12, c41.teal, 'start', '700'))
  b.push(mech4BTxt(500, 410, 'N1', 12, c41.amber, 'end', '700'))
  b.push(mech4BTxt(436, 284, '\u03bc1N1', 12, c41.orange, 'end', '700'))
  b.push(mech4BTxt(410, 296, 'P', 12, c41.orange, 'end', '700'))
  b.push(mech4BTxt(370, 392, 'wall friction DOWN on B; base friction LEFT', 11.5, c41.teal, 'middle'))
  b.push(mech4BTxt(370, 410, 'every unknown is a normal or a \u03bc-times-normal: the system stays LINEAR', 11.5, c41.ink, 'middle'))
  b.push(mech4BTxt(370, 434, 'five unknowns (N1, N2, N3, P and the friction bound) close in three lines of algebra', 11.5, c41.mid, 'middle'))
  return mech4BSvg(740, 456, 'The raise direction free body diagram set: block B with the incline normal, down-slope friction, wall normal and wall friction, and the wedge with the ground normal, ground friction, the push and both incline reactions', b.join(''))
}

/* F3 — the square thread unwrapped to the incline                       */
const mech4BF3 = (): string => {
  const b: string[] = []
  /* the unwrapped incline: base 500 px for 2 pi r, rise 20 px for the lead */
  b.push(mech4BLine(120, 320, 620, 320, c41.ink, 2.5))
  b.push(mech4BLine(120, 300, 120, 320, c41.teal, 2.5))
  b.push(mech4BLine(120, 300, 620, 320, c41.amber, 2.5))
  b.push(mech4BTxt(100, 60, 'the square thread unwrapped: the screw is the incline rolled into a cylinder', 12.5, c41.ink, 'start', '700'))
  b.push(mech4BTxt(370, 92, 'raise: Q = W\u00b7tan(\u03b8 + \u03c6)', 12, c41.amber, 'middle', '700'))
  b.push(mech4BTxt(370, 118, 'lower: Q\u2032 = W\u00b7tan(\u03b8 \u2212 \u03c6) \u2014 negative when self-locking', 12, c41.teal, 'middle', '700'))
  b.push(mech4BTxt(30, 240, 'the lead p = 6 mm (the triangle\u2019s height, drawn true)', 12, c41.teal, 'start', '700'))
  b.push(mech4BTxt(600, 282, '\u03b8 = 2.280\u00b0', 12, c41.amber, 'middle', '700'))
  b.push(mech4BTxt(370, 366, 'the base: 2\u03c0r_mean = 150.80 mm', 12, c41.ink, 'middle', '700'))
  b.push(mech4BTxt(370, 398, 'tan \u03b8 = p/(2\u03c0r_mean) = 6/150.80 = 0.039789', 12, c41.ink, 'middle'))
  b.push(mech4BTxt(370, 424, 'the same tan algebra as the wedge \u2014 only the numbers are machined', 11.5, c41.mid, 'middle'))
  return mech4BSvg(740, 444, 'The square thread unwrapped to an inclined plane: base two pi r mean at 150.80 millimetres, lead 6 millimetres, helix angle 2.280 degrees', b.join(''))
}

/* F4 — the jack torque bill: thread + collar, raise and lower          */
const mech4BF4 = (): string => {
  const b: string[] = []
  /* bar 1: raising = thread 33.683318 + collar 36 = 69.683318 N.m at 8 px per N.m */
  b.push(mech4BRect(90, 150, 269, 44, c41.panel, c41.amber, 2))
  b.push(mech4BRect(359, 150, 288, 44, c41.panel2, c41.teal, 2))
  b.push(mech4BTxt(224, 114, 'M raise = 33.683318', 12, c41.amber, 'middle', '700'))
  b.push(mech4BTxt(503, 114, 'M collar = 36.000000', 12, c41.teal, 'middle', '700'))
  b.push(mech4BTxt(340, 240, 'M total = 69.683318 N\u00b7m', 12, c41.ink, 'middle', '700'))
  b.push(mech4BTxt(640, 240, '\u03b7 without the collar: 28.35%', 12, c41.green, 'end', '700'))
  /* bar 2: lowering = thread 14.393434 + collar 36 = 50.393434 N.m */
  b.push(mech4BRect(90, 290, 115, 44, c41.panel, c41.amber, 2))
  b.push(mech4BRect(205, 290, 288, 44, c41.panel2, c41.teal, 2))
  b.push(mech4BTxt(147, 254, 'M lower = 14.393434', 12, c41.amber, 'middle', '700'))
  b.push(mech4BTxt(349, 254, 'M collar = 36.000000', 12, c41.teal, 'middle', '700'))
  b.push(mech4BTxt(260, 378, 'M total = 50.393434 N\u00b7m', 12, c41.ink, 'middle', '700'))
  b.push(mech4BTxt(640, 378, '\u03b7 with the collar: 13.70%', 12, c41.red, 'end', '700'))
  b.push(mech4BTxt(100, 60, 'the jack\u2019s torque bill: the thread and the collar, priced raise and lower', 12.5, c41.ink, 'start', '700'))
  b.push(mech4BTxt(470, 428, 'the collar\u2019s flat ring rubs on the same 10 kN: its 36 N\u00b7m tax nearly HALVES the jack', 11.5, c41.teal, 'middle'))
  return mech4BSvg(740, 448, 'The screw jack torque bill: raising needs 33.68 thread plus 36 collar newton metres, lowering 14.39 plus the same collar tax', b.join(''))
}

/* F5 — the self-locking boundary: P_lower against tan alpha            */
const mech4BF5 = (): string => {
  const b: string[] = []
  /* axes: tan alpha 0..0.8 -> x = 110 + t*675; P_pull -8000..+4000 -> y = 360 - (P+8000)/40 */
  const X = (t: number): number => 110 + (t / 0.8) * 540
  const Y = (p: number): number => 360 - (p + 8000) / 40
  b.push(mech4BLine(110, 360, 650, 360, c41.ink, 2.5))
  b.push(mech4BLine(110, 360, 110, 60, c41.ink, 2.5))
  /* the zero line */
  b.push(mech4BLine(110, 160, 650, 160, c41.sep, 1.6, '6 5'))
  /* the lock region tint (left of the crossing, below zero) */
  b.push(`<rect x="110" y="160" width="360" height="200" fill="${c41.red}" opacity="0.08"/>`)
  /* the curve: P_pull(t) = Pc x cos(alpha) from the exact lowering algebra */
  const pts: string[] = []
  for (let i = 0; i <= 70; i++) {
    const t = 0.1 + (i * 0.7) / 70
    const N1c = 20000 / (1 + 0.25 * t)
    const Pc = N1c * ((t - 0.25) - 0.25 * (1 + 0.25 * t))
    const P = Pc / Math.sqrt(1 + t * t)
    pts.push(`${X(t).toFixed(1)},${Y(P).toFixed(1)}`)
  }
  b.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${c41.amber}" stroke-width="2.5"/>`)
  /* the crossing at t* = 8/15 */
  b.push(mech4BDot(X(8 / 15), 160, c41.red, 5))
  b.push(mech4BTxt(260, 124, 'SELF-LOCKED: P_pull < 0 \u2014 a push is needed to back the wedge out', 12, c41.red, 'middle', '700'))
  b.push(mech4BTxt(620, 220, 'BACKDRIVE: the load unscrews itself', 12, c41.teal, 'middle', '700'))
  b.push(mech4BTxt(140, 50, 'P_pull (N)', 11.5, c41.mid, 'start'))
  b.push(mech4BTxt(672, 396, 'tan \u03b1', 11.5, c41.mid, 'start'))
  b.push(mech4BTxt(X(8 / 15), 404, 't* = 8/15 = 0.5333 (\u03b1* = 28.072487\u00b0 = 2\u03c6)', 12, c41.red, 'middle', '700'))
  b.push(mech4BTxt(250, 430, 'the boundary is tan(\u03c61 + \u03c63): the wall and \u03bc2 never enter it', 11.5, c41.ink, 'middle'))
  return mech4BSvg(740, 448, 'The self locking boundary: the lowering pull against the wedge slope, crossing zero at tan alpha star 8 over 15, self locked to the left, backdrive to the right', b.join(''))
}

/* S1 — Ex1: the wedge raise with W = 15 kN, tan alpha = 1/10           */
const mech4BS1 = (): string => {
  const b: string[] = []
  b.push(mech4BLine(90, 340, 650, 340, c41.ink, 2.5))
  b.push(mech4BHatch(110, 340, 630, 354, c41.mid, 12))
  b.push(mech4BLine(150, 140, 150, 310, c41.ink, 2.5))
  b.push(`<polygon points="150,310 450,340 150,340" fill="${c41.faint}" opacity="0.3"/>`)
  b.push(mech4BLine(150, 310, 450, 340, c41.ink, 2.5))
  b.push(mech4BLine(450, 340, 150, 340, c41.ink, 2.5))
  b.push(mech4BLine(150, 340, 150, 310, c41.ink, 2.5))
  b.push(`<polygon points="150,232 270,232 270,325 150,310" fill="${c41.white}"/>`)
  b.push(mech4BLine(150, 232, 270, 232, c41.ink, 2.5))
  b.push(mech4BLine(270, 232, 270, 325, c41.ink, 2.5))
  b.push(mech4BLine(270, 325, 150, 310, c41.ink, 2.5))
  b.push(mech4BLine(150, 310, 150, 232, c41.ink, 2.5))
  b.push(mech4BArrow(180, 250, 180, 300, c41.ink, 2.5))
  b.push(mech4BArrow(95, 332, 142, 332, c41.orange, 2.5))
  b.push(mech4BTxt(100, 60, 'exercise 4.2.1: the wedge raise, true to scale (tan \u03b1 = 1/10)', 12.5, c41.ink, 'start', '700'))
  b.push(mech4BTxt(218, 286, 'W', 12.5, c41.ink, 'middle', '700'))
  b.push(mech4BTxt(330, 296, '\u03b1', 12.5, c41.amber, 'middle', '700'))
  b.push(mech4BTxt(370, 400, 'raise: N1 = 17735.074626 N, P = 12254.936566 N (W = 15 kN, \u03bc1 = \u03bc2 = \u03bc3 = 0.3)', 11.5, c41.ink, 'middle'))
  b.push(mech4BTxt(370, 424, 'N2 = 7094.029850 N at the wall; N3 = 17203.022387 N under the wedge', 11.5, c41.teal, 'middle'))
  return mech4BSvg(740, 444, 'Exercise one solution figure: the wedge raise at one in ten slope with all three friction coefficients at 0.3, answers 17735 newtons on the incline and 12255 newtons of push', b.join(''))
}

/* S2 — Ex4: the jack thread unwrapped with its answers                 */
const mech4BS2 = (): string => {
  const b: string[] = []
  b.push(mech4BLine(120, 320, 620, 320, c41.ink, 2.5))
  b.push(mech4BLine(120, 304, 120, 320, c41.teal, 2.5))
  b.push(mech4BLine(120, 304, 620, 320, c41.amber, 2.5))
  b.push(mech4BTxt(100, 60, 'exercise 4.2.4: the jack\u2019s thread, unwrapped (p = 5 mm, r_mean = 25 mm)', 12.5, c41.ink, 'start', '700'))
  b.push(mech4BTxt(370, 92, 'tan \u03b8 = 5/157.08 = 0.031831 (\u03b8 = 1.823\u00b0)', 12, c41.amber, 'middle', '700'))
  b.push(mech4BTxt(370, 118, '\u03bc = 0.12 > tan \u03b8: self-locking holds on the way down too', 12, c41.teal, 'middle', '700'))
  b.push(mech4BTxt(30, 240, 'the lead p = 5 mm (drawn true)', 12, c41.teal, 'start', '700'))
  b.push(mech4BTxt(370, 366, 'the base: 2\u03c0r_mean = 157.08 mm', 12, c41.ink, 'middle', '700'))
  b.push(mech4BTxt(370, 398, 'Q raise = 1219.305312 N \u2192 M = 30.482633 N\u00b7m', 12, c41.ink, 'middle'))
  b.push(mech4BTxt(370, 424, 'Q lower = 702.668097 N > 0 \u2014 lowering still costs real torque', 11.5, c41.mid, 'middle'))
  return mech4BSvg(740, 444, 'Exercise four solution figure: the jack thread unwrapped, helix angle 1.823 degrees, raising torque 30.48 newton metres, lowering still self locking', b.join(''))
}

/* S3 — Ex10: the lowering torque stack with the collar                 */
const mech4BS3 = (): string => {
  const b: string[] = []
  b.push(mech4BRect(90, 150, 130, 44, c41.panel, c41.amber, 2))
  b.push(mech4BRect(220, 150, 324, 44, c41.panel2, c41.teal, 2))
  b.push(mech4BTxt(155, 114, 'M lower = 14.393434', 12, c41.amber, 'middle', '700'))
  b.push(mech4BTxt(382, 114, 'M collar = 36.000000', 12, c41.teal, 'middle', '700'))
  b.push(mech4BTxt(320, 240, 'M total = 50.393434 N\u00b7m', 12, c41.ink, 'middle', '700'))
  b.push(mech4BTxt(100, 60, 'exercise 4.2.10: lowering the 10 kN jack WITH the collar', 12.5, c41.ink, 'start', '700'))
  b.push(mech4BTxt(320, 286, 'the collar taxes BOTH directions equally: it rubs whenever the screw turns', 11.5, c41.teal, 'middle'))
  return mech4BSvg(740, 306, 'Exercise ten solution figure: the lowering torque stack, 14.39 thread plus 36 collar, totalling 50.39 newton metres', b.join(''))
}

/* ================= BODY SECTIONS ================= */
const openingBlocks = [
  { kind: 'para', text: 'Chapter 4.1 priced friction as an adversary: the force that decides whether your block slides or tips, the budget your push must beat. This lesson introduces friction\u2019s second career \u2014 as the working substance of two of the oldest machines on earth. A carpenter\u2019s wedge the size of a hand lifts a 20 kN load; a screw that you can turn with two fingers carries 10 kN. Neither machine would work WITHOUT friction: the wedge stays put under its load only because friction refuses to let it back out, and the screw holds a jack\u2019s car only because the thread\u2019s friction angle exceeds the helix angle. Self-locking is the property that turns friction from a loss into a LOCK, and it is the single most examinable idea in applied friction.' },
  { kind: 'para', text: 'The lesson runs one arc twice \u2014 once flat, once rolled into a cylinder. First the wedge: the direction-set discipline (which way each friction acts and WHY), the linear system it produces, the chapter wedge solved to exact fractions, the lowering analysis where the pull comes out NEGATIVE, and the self-locking boundary derived cleanly as tan \u03b1* = tan(\u03c61 + \u03c63). Then the screw: the thread unwrapped into the same inclined plane, the jack algebra in tangent form, the efficiency that the collar tax nearly halves, the multiple-start trade, and the backdrive case where a lubricated screw must be BRAKED because the load would unscrew it. Every number is engine-verified against the chapter\u2019s pin register; every wedge and thread figure is computed true to scale.' },
  { kind: 'callout', tone: 'exam', title: 'What the examiners ask', text: 'Beer & Johnston\u2019s chapter 8 spends sections 8.5 and 8.6 here; Hibbeler\u2019s 8.3\u20138.4 carry the same ground; the GATE 2026 ME syllabus lists wedge and screw jack as named census items. The recurring questions: find the force P to raise (or lower) a load with a wedge against a wall; decide whether a screw jack is self-locking and what force holds it; compute the torque to raise and lower with a collar; find the efficiency; find the self-locking boundary angle. Every one is a linear system plus a tangent identity \u2014 the craft is the DIRECTION SET, not the algebra.' },
  { kind: 'figure', caption: 'The chapter wedge, true to scale \u2014 tan \u03b1 = 1/8 under block B against a vertical wall, driven RIGHT by P to raise the 20 kN load', svg: mech4BF1() },
] as const

const sec1Blocks = [
  { kind: 'heading', text: 'The wedge mechanics: the direction set decides everything' },
  { kind: 'para', text: 'The chapter wedge is three friction contacts sharing one kinematic event. Block B of weight W rests with its inclined bottom face on the wedge; the wedge\u2019s top face rises to the LEFT at angle \u03b1 (so the wedge is a thin-right, thick-left triangle); B\u2019s vertical left face bears against a smooth-but-rough wall of coefficient \u03bc2; the wedge\u2019s base rubs the ground with \u03bc3; the incline between B and the wedge carries \u03bc1. To RAISE the load you push the wedge RIGHT with P. Kinematics first, forces second: if the wedge advances by v, the incline surface under B rises, and B (held horizontally by the wall) climbs by u = v\u00b7tan \u03b1. Relative to the wedge, B slides UP the slope \u2014 so the incline\u2019s friction on B acts DOWN the slope, opposing that relative slip. And because B moves UP the wall, the wall\u2019s friction on B acts DOWN. Two sentences of kinematics fix all four friction directions; nothing in the problem is guessed.' },
  { kind: 'para', text: 'The unknowns are the three normals N1 (incline), N2 (wall) and N3 (base), plus the push P. At impending slip every friction equals its \u03bc times its normal, so the force system is LINEAR \u2014 four equilibrium equations (two for B, two for the wedge) in four unknowns, solvable in closed form whenever tan \u03b1 and the coefficients are rational. That linearity is the wedge\u2019s gift to the exam: unlike the tipping duel of 4.1, no mode-switch lurks here; the only judgment is the direction set, and the direction set is kinematics, not courage. The lowering analysis reuses the SAME equations with every friction sign flipped \u2014 the discipline 4.1 promised, priced again.' },
  { kind: 'para', text: 'One reading discipline before the algebra: the friction on B from the incline and the friction on the wedge from B are the SAME pair of action\u2013reaction forces. If B slips up-slope relative to the wedge, friction on B points down-slope and friction on the wedge points UP-slope. Students who re-derive directions independently for each body double their error rate; students who exploit Newton\u2019s third law halve their work. The engine behind this lesson runs the full direction set on every witness number below \u2014 raise and lower, wall in contact and wall separated \u2014 and refuses any prose that blurs a sign.' },
  { kind: 'figure', caption: 'The raise-direction FBD set \u2014 block B with N1, \u03bc1N1 down-slope, N2 and \u03bc2N2 down; the wedge with N3, \u03bc3N3 left, P right and both incline reactions', svg: mech4BF2() },
  { kind: 'derivation', title: 'The raise system, solved', statement: 'With the raise direction set fixed (wedge driven right, B rising), derive N1, N2, N3 and P in terms of W, \u03b1 and the three coefficients.', steps: [
    { label: 'Block B, horizontal balance', explanation: 'The incline normal\u2019s horizontal part $N_1 \\sin\\alpha$ plus the incline friction\u2019s horizontal part $\\mu_1 N_1 \\cos\\alpha$ (down-slope friction has a +x component) must equal the wall\u2019s push: $N_2 = N_1(\\sin\\alpha + \\mu_1 \\cos\\alpha)$.' },
    { label: 'Block B, vertical balance', explanation: '$N_1 \\cos\\alpha$ up, minus the incline friction\u2019s vertical part $\\mu_1 N_1 \\sin\\alpha$, minus the wall friction $\\mu_2 N_2$, equals W: $N_1 \\cos\\alpha - \\mu_1 N_1 \\sin\\alpha - \\mu_2 N_2 - W = 0$.' },
    { label: 'Substitute and collect', explanation: 'Substitute N2 from step 1 and collect: $N_1 \\cos\\alpha[(1 - \\mu_1\\mu_2) - \\tan\\alpha(\\mu_1 + \\mu_2)] = W$, so $N_1 = W/\\{\\cos\\alpha[(1 - \\mu_1\\mu_2) - \\tan\\alpha(\\mu_1 + \\mu_2)]\\}$ \u2014 the wall\u2019s coefficient enters ONLY through the pair $(1 - \\mu_1\\mu_2)$ and $(\\mu_1 + \\mu_2)$.' },
    { label: 'The wedge, vertical balance', explanation: 'The base normal carries the incline normal\u2019s vertical part minus the incline friction\u2019s vertical part (friction on the wedge acts up-slope): $N_3 = N_1 \\cos\\alpha(1 - \\mu_1 \\tan\\alpha)$.' },
    { label: 'The wedge, horizontal balance', explanation: 'The push must beat the incline pair\u2019s horizontal pull AND the base friction: $P = N_1 \\cos\\alpha[(\\tan\\alpha + \\mu_1) + \\mu_3(1 - \\mu_1 \\tan\\alpha)]$ \u2014 four formulas, all linear, all exact in rationals when tan \u03b1 and the \u03bc\u2019s are rational.' },
  ], result: 'N1 = W/{cos \u03b1[(1 \u2212 \u03bc1\u03bc2) \u2212 tan \u03b1(\u03bc1 + \u03bc2)]}, N2 = N1(sin \u03b1 + \u03bc1 cos \u03b1), N3 = N1 cos \u03b1(1 \u2212 \u03bc1 tan \u03b1), P = N1 cos \u03b1[(tan \u03b1 + \u03bc1) + \u03bc3(1 \u2212 \u03bc1 tan \u03b1)] \u2014 the whole raise problem in four linear lines.' },
] as const

const sec2Blocks = [
  { kind: 'heading', text: 'The chapter wedge, solved exactly' },
  { kind: 'para', text: 'Run the machine. The load is W = 20 kN; the wedge rises at tan \u03b1 = 1/8, so \u03b1 = arctan(0.125) = 7.125016\u00b0 and $\\cos\\alpha = 8/\\sqrt{65}$; all three coefficients are 1/4. The denominators collapse beautifully: $(1 - \\mu_1\\mu_2) - \\tan\\alpha(\\mu_1 + \\mu_2) = 15/16 - 1/16 = 7/8$, so the cos-factors are EXACT rationals: $N_1 \\cos\\alpha = 160000/7$, $N_2 \\cos\\alpha = 60000/7$, $N_3 \\cos\\alpha = 155000/7$, $P \\cos\\alpha = 98750/7$. Multiplying by the common factor $\\sqrt{65}/8 = 1.007782$ converts them to newtons: N1 = 23035.022138 N, N2 = 8638.133302 N, N3 = 22315.177696 N, and the push P = 14216.927726 N. The engine closes the loop two independent ways \u2014 the exact-fraction path and a direct numerical equilibrium path \u2014 and the two agree to 1e-9.' },
  { kind: 'para', text: 'Read the receipt like an engineer. The push is 0.710846\u00d7 the load: fourteen kilonewtons of hand against twenty kilonewtons of load \u2014 the wedge multiplies your effort by 1.406774\u00d7 even AFTER paying friction on all three faces. The wall normal N2 = 8638.133302 N is barely a third of N1: the wall\u2019s job is horizontal restraint, and the steep-ish 7.125\u00b0 incline keeps the incline pair\u2019s horizontal drift modest. And the base normal N3 = 22315.177696 N slightly EXCEEDS the load itself \u2014 the down-slope friction\u2019s vertical component presses the wedge harder into the ground. Every one of those readings is a check your exam answer should survive.' },
  { kind: 'example', title: 'The chapter wedge, end to end', steps: [
    'RAISE: W = 20 kN, tan \u03b1 = 1/8, \u03bc1 = \u03bc2 = \u03bc3 = 1/4. Direction set: wedge right, B rises; friction on B down-slope; wall friction down; base friction left on the wedge.',
    'Solve the linear system: N1 cos \u03b1 = 160000/7 \u2192 N1 = 23035.022138 N; N2 cos \u03b1 = 60000/7 \u2192 N2 = 8638.133302 N; N3 cos \u03b1 = 155000/7 \u2192 N3 = 22315.177696 N.',
    'The push: P cos \u03b1 = 98750/7 \u2192 P = 14216.927726 N \u2014 verified by a second, fully numerical equilibrium path agreeing to 1e-9.',
    'LOWER: wedge retreats left; every friction sign flips; tan \u03b1 = 0.125 < \u03bc1 = 0.25 \u21d2 the wall SEPARATES (N2 = 0). The algebra gives P_pull = \u22127482.019501 N: negative, meaning the wedge will NOT back out on its own.',
    'The lock: a push of 7482.019501 N to the RIGHT is needed to withdraw the wedge \u2014 the same direction that raises it. The 20 kN load is held with ZERO applied force: self-locking, demonstrated by number.',
    'The boundary: P_pull = 0 exactly when tan \u03b1* = (\u03bc1 + \u03bc3)/(1 \u2212 \u03bc1\u03bc3) = tan(\u03c61 + \u03c63) = 8/15, i.e. \u03b1* = 28.072487\u00b0. Our 7.125\u00b0 wedge sits far inside the lock \u2014 section 6 derives this line exactly.',
  ] },
] as const

const sec3Blocks = [
  { kind: 'heading', text: 'Lowering and the self-locking law' },
  { kind: 'para', text: 'Now pull the wedge LEFT to lower the load. Every friction direction flips: B slips DOWN-slope relative to the wedge, so friction on B acts UP-slope; B moves down the wall, so wall friction (if contact holds) acts UP; and the ground friction on the wedge acts RIGHT, aiding the pull. The lowering algebra has a surprise built in: with tan \u03b1 = 0.125 smaller than \u03bc1 = 0.25, the incline is shallower than its own friction angle \u2014 the wedge surface can hold B against the wall\u2019s play all by itself, and the wall SEPARATES (N2 = 0). The system collapses to two bodies-in-contact and the pull solves to P_pull = \u22127482.019501 N. NEGATIVE. The minus sign is the whole lesson: to LOWER this load you must PUSH the wedge right \u2014 the direction that raises it. Left alone, the wedge holds 20 kN forever.' },
  { kind: 'figure', caption: 'The self-locking boundary \u2014 P_pull against tan \u03b1 crosses zero at tan( \u03c61 + \u03c63) = 8/15; locked to the left, backdrive to the right', svg: mech4BF5() },
  { kind: 'derivation', title: 'The boundary, derived', statement: 'For the lowering case with the wall separated (tan \u03b1 < \u03bc1), find the wedge angle at which the holding push vanishes.', steps: [
    { label: 'The wall drops out', explanation: 'With the wall out of play, the incline pair carries the load: $N_1 = W/\\{\\cos\\alpha(1 + \\mu_1 \\tan\\alpha)\\}$ and the base reaction $N_3 = N_1 \\cos\\alpha(1 + \\mu_1 \\tan\\alpha) = W/\\cos\\alpha$.' },
    { label: 'The wedge\u2019s horizontal balance', explanation: '$P_{pull} \\cos\\alpha = N_1 \\cos\\alpha[(\\tan\\alpha - \\mu_1) - \\mu_3(1 + \\mu_1 \\tan\\alpha)]$ \u2014 the first bracket term is the incline\u2019s pull-aid, the second the base friction\u2019s resistance.' },
    { label: 'Set the pull to zero', explanation: 'Set $P_{pull} = 0$: $(\\tan\\alpha^* - \\mu_1) = \\mu_3(1 + \\mu_1 \\tan\\alpha^*)$, so $\\tan\\alpha^*(1 - \\mu_1\\mu_3) = \\mu_1 + \\mu_3$ and $\\tan\\alpha^* = (\\mu_1 + \\mu_3)/(1 - \\mu_1\\mu_3)$.' },
    { label: 'Recognize the identity', explanation: '$(\\mu_1 + \\mu_3)/(1 - \\mu_1\\mu_3) = \\tan(\\phi_1 + \\phi_3)$ with $\\tan\\phi_i = \\mu_i$ \u2014 the boundary is the SUM of the two friction angles that touch the wedge.' },
    { label: 'Evaluate for the chapter', explanation: 'For \u03bc1 = \u03bc3 = 1/4: t* = (1/2)/(15/16) = 8/15 = 0.533333, so \u03b1* = 28.072487\u00b0 = 2 \u00d7 14.036243\u00b0, twice either friction angle. Below it, locked; above it, the load backs the wedge out.' },
  ], result: 'tan \u03b1* = (\u03bc1 + \u03bc3)/(1 \u2212 \u03bc1\u03bc3) = tan(\u03c61 + \u03c63): locked below the boundary, backdrive above it \u2014 and \u03bc2 never enters.' },
  { kind: 'para', text: 'The boundary carries an honesty note worth its own paragraph: \u03bc2 NEVER enters it. The wall is out of the play at the verge of back-sliding \u2014 once the wedge is shallow enough to lock, the incline and the ground hold everything and the wall could be made of butter. That is why the derivation ran with the wall separated; running it with the wall in contact gives the same crossing after messier algebra. Design-wise, the 7.125\u00b0 wedge sits 20.9 degrees inside the 28.072487\u00b0 boundary: a margin of more than three friction angles. Exam questions love the reverse read too \u2014 given a demanded lock, the MAXIMUM permissible wedge angle is \u03b1*; anything shallower is safe with room to spare, and the margin is measurable in friction-angle degrees.' },
] as const

const sec4Blocks = [
  { kind: 'heading', text: 'The screw thread: the wedge wrapped in a circle' },
  { kind: 'para', text: 'A square thread is the wedge lesson\u2019s second costume. Slice a screw on its axis and unroll one full turn of the thread: the trace is a right triangle whose base is the mean circumference $2\\pi r_{mean}$ and whose height is the LEAD \u2014 the axial advance per turn, p for a single-start thread. The hypotenuse rises at the helix angle, with $\\tan\\theta = p/(2\\pi r_{mean})$. For the chapter jack (p = 6 mm, r_mean = 24 mm): tan \u03b8 = 6/150.80 = 1/(8\u03c0) = 0.039789, so \u03b8 = 2.280\u00b0 \u2014 a shallower incline than any practical wedge, which is exactly why a screw holds such large loads with such small torques. The unwrapped picture in the figure below is worth memorizing: EVERY screw formula in this lesson is the wedge formula wearing helix notation.' },
  { kind: 'figure', caption: 'The square thread unwrapped \u2014 the incline is the screw opened flat: base 2\u03c0r_mean = 150.80 mm, lead 6 mm, \u03b8 = 2.280\u00b0', svg: mech4BF3() },
  { kind: 'para', text: 'Why SQUARE threads for power screws? A V-thread\u2019s flanks are inclined, so the axial load\u2019s normal reaction picks up a radial BURSTING component that pries the nut open and multiplies the friction by the flank\u2019s wedge factor \u2014 the same 1/sin(half-angle) amplification lesson 4.3 prices for V-belts. A square thread\u2019s flanks are radial planes, the normal reaction is purely axial, and the thread friction is plain Coulomb friction at the bearing surfaces \u2014 maximum efficiency for a given \u03bc, minimum radial load. (Acme threads, the trapezoidal compromise, trade a little of that efficiency for manufacturability and split-nut wear adjustment; the exam\u2019s power-screw problems assume square unless stated.) The honest cost: square threads are harder to cut and cannot be compensated for wear as cheaply. Machines choose; physics prices.' },
] as const

const sec5Blocks = [
  { kind: 'heading', text: 'The screw jack algebra' },
  { kind: 'para', text: 'Wrap the incline back around the cylinder and the wedge\u2019s push P becomes a torque\u2019s tangential effect Q at the mean radius: $M = Q\\,r_{mean}$. The raising and lowering forces carry over with one substitution \u2014 the incline\u2019s \u03bc1 becomes the thread\u2019s \u03bc, and the base\u2019s \u03bc3 disappears (there is no second contact): $Q_{raise} = W\\tan(\\theta + \\phi) = W(\\tan\\theta + \\tan\\phi)/(1 - \\tan\\theta\\tan\\phi)$ and $Q_{lower} = W\\tan(\\theta - \\phi)$. The self-locking condition survives verbatim: the jack holds its load iff $\\tan\\theta < \\tan\\phi$, i.e. the helix angle is smaller than the thread\u2019s friction angle. For the chapter jack (p = 6 mm, r_mean = 24 mm, \u03bc = 0.10, W = 10 kN): tan \u03b8 = 0.039789, tan \u03c6 = 0.10, giving $Q_{raise} = 1403.471594$ N and $Q_{lower} = 599.726407$ N. The LOWERING force is POSITIVE \u2014 you must twist the handle to make the load come down \u2014 and that positivity is the self-locking certificate: $\\tan\\theta = 0.0398 < \\tan\\phi = 0.10$.' },
  { kind: 'para', text: 'Torques are one multiplication away. The thread torque to raise is $M_{raise} = Q_{raise}\\,r_{mean} = 1403.471594 \\times 0.024 = 33.683318$ N\u00b7m; to lower, $M_{lower} = 599.726407 \\times 0.024 = 14.393434$ N\u00b7m. Notice the asymmetry: lowering costs 43 per cent of raising \u2014 the load helps you, but friction bills you for the difference. If the thread were frictionless (\u03bc = 0), raising and lowering would cost the same 9.55 N\u00b7m-ish ideal ($Wp/2\\pi = 9.549297$ N\u00b7m at this geometry... priced exactly: $W \\tan\\theta\\, r_{mean} = 10000 \\times 0.039789 \\times 0.024 = 9.549297$ N\u00b7m) \u2014 the gap between 9.55 and 33.68 is what friction charges, and the next section adds the collar\u2019s bill on top.' },
] as const

const sec6Blocks = [
  { kind: 'heading', text: 'Efficiency and the collar\u2019s tax' },
  { kind: 'para', text: 'Efficiency for a power screw is ideal-work-over-actual-work: one turn lifts the load by the lead p while you turn through $2\\pi$ radians at torque M, so $\\eta = Wp/(2\\pi M)$. Substituting the tangent algebra gives the beautiful identity $\\eta = \\tan\\theta/\\tan(\\theta + \\phi)$ \u2014 efficiency is the ratio of the helix slope to the TOTAL slope you must climb when friction adds its angle. The chapter jack: $\\eta = 0.039789/0.140363 = 0.283502$ \u2014 28.35 per cent, and that is BEFORE the collar. The collar \u2014 the flat bearing ring between the rotating cap and the jack body \u2014 carries the same axial load W on a rubbing annulus of mean radius r_c: its torque is $M_{collar} = \\mu_c W r_c$ (the uniform-wear integral of lesson 4.4 collapsed to its mean-radius form). For r_c = 30 mm and \u03bc_c = 0.12: $M_{collar} = 0.12 \\times 10000 \\times 0.030 = 36$ N\u00b7m, EXACTLY. The raising total becomes $69.683318$ N\u00b7m and efficiency falls to $Wp/(2\\pi M_{total}) = 0.137038$ \u2014 the collar nearly HALVES the jack.' },
  { kind: 'figure', caption: 'The jack\u2019s torque bill, raise and lower \u2014 the thread\u2019s 33.683318 N\u00b7m plus the collar\u2019s 36 N\u00b7m tax; efficiency 28.35% falling to 13.70%', svg: mech4BF4() },
  { kind: 'para', text: 'The collar\u2019s share deserves an honest stare: 36 of 69.68 N\u00b7m \u2014 over half the bill \u2014 comes from a ring you cannot even see. Machine design answers it with thrust bearings (ball or roller collars replace the rubbing annulus, and the 36 N\u00b7m collapses to a few percent of the thread torque), or with smaller collar radii, or with lubrication. The exam prices the rubbing collar as here; the design lesson is that POWER screw efficiency is bought at the thrust bearing, not at the thread. And note the asymmetry: the collar taxes lowering EQUALLY (it rubs whenever the screw turns), so the lowering total is $14.393434 + 36 = 50.393434$ N\u00b7m \u2014 the collar can even make a NON-self-locking thread self-locking, a point the exercises exploit.' },
  { kind: 'example', title: 'The jack with its collar, end to end', steps: [
    'Geometry: p = 6 mm, r_mean = 24 mm, thread \u03bc = 0.10, collar r_c = 30 mm and \u03bc_c = 0.12, load W = 10 kN.',
    'Helix: tan \u03b8 = p/(2\u03c0r_mean) = 1/(8\u03c0) = 0.039789; friction angle \u03c6 = arctan(0.10) = 5.710593\u00b0.',
    'Raising force: Q_raise = W(tan \u03b8 + tan \u03c6)/(1 \u2212 tan \u03b8 tan \u03c6) = 10000 \u00d7 0.139789/0.996021 = 1403.471594 N.',
    'Raising torque: thread M = Q\u00b7r_mean = 33.683318 N\u00b7m; collar M_collar = \u03bc_c\u00b7W\u00b7r_c = 36.000000 N\u00b7m; total 69.683318 N\u00b7m.',
    'Efficiency: \u03b7 = Wp/(2\u03c0M_total) = 60/437.840 = 0.137038 \u2014 13.70%, less than half the collar-free 28.35%.',
    'Lowering: Q_lower = W(tan \u03c6 \u2212 tan \u03b8)/(1 + tan \u03b8 tan \u03c6) = 599.726407 N > 0 \u2192 self-locking at the thread; total lowering torque 50.393434 N\u00b7m.',
  ] },
  { kind: 'example', title: 'The C-clamp: the screw as a clamp', steps: [
    'A C-clamp\u2019s screw (r = 4 mm, p = 1.25 mm, \u03bc = 0.15) is tightened with M = 6 N\u00b7m; find the clamping force.',
    'Helix angle: tan \u03b8 = 1.25/(2\u03c0 \u00d7 4) = 0.049736; the sum slope: tan(\u03b8 + \u03c6) = (0.049736 + 0.15)/(1 \u2212 0.049736 \u00d7 0.15) = 0.201237.',
    'The torque\u2019s tangential force at the mean radius: Q = M/r = 6/0.004 = 1500 N.',
    'The clamp force: W = Q/tan(\u03b8 + \u03c6) = 1500/0.201237 = 7453.889216 N \u2014 six newton-metres of wrist holds seven and a half kilonewtons of clamp.',
    'Self-locking is automatic (tan \u03b8 = 0.0497 < tan \u03c6 = 0.15): the clamp holds without the handle \u2014 that is the whole point of a clamp.',
  ] },
] as const

const sec7Blocks = [
  { kind: 'heading', text: 'Lead versus pitch, and the backdrive case' },
  { kind: 'para', text: 'Multiple-start threads decouple lead from pitch: n starts interleaved give lead = n\u00b7p, multiplying the helix angle while keeping the thread pitch (and the mechanical strength) fixed. A double-start version of the chapter jack has lead = 12 mm: tan \u03b8 = 12/150.80 = 1/(4\u03c0) = 0.079577, and $Q_{raise} = 10000 \\times 0.179577/0.992057 = 1810.179668$ N. Faster per turn (twice the advance), and MORE efficient \u2014 $\\eta = \\tan\\theta/\\tan(\\theta + \\phi)$ grows with tan \u03b8 because the friction angle\u2019s addition is relatively smaller \u2014 yet still self-locking here (0.079577 < 0.10, with Q_lower = 202.612942 N priced honestly in the exercises). Push the starts higher (or the thread smoother) and the lock BREAKS: at tan \u03b8 > tan \u03c6 the load walks the screw down. That failure mode has a name and a use.' },
  { kind: 'para', text: 'BACKDRIVE is the deliberate design where the load, not the hand, turns the screw. Lubricate the chapter jack to \u03bc = 0.03: now tan \u03b8 = 0.039789 EXCEEDS tan \u03c6 = 0.03, and the lowering force flips sign: $Q_{lower} = 10000(0.03 - 0.039789)/(1 + 0.03 \\times 0.039789) = -97.770653$ N. The load UNSCREWS the jack \u2014 you must apply 97.770653 N in the BRAKING direction to control the descent. Screws that must NOT self-lock: screw presses (the flywheel\u2019s energy should reach the work, not fight the thread), turnbuckles adjusted under load, the lead screws of positioning stages that must back-drive for homing. Screws that MUST: jacks, C-clamps, vices, valve stems \u2014 anywhere a released handle must mean a held load. The sign of Q_lower is the discriminator, and the engine prints it for every case in this lesson.' },
  { kind: 'callout', tone: 'exam', title: 'The five laws to carry into the exam', text: 'Fix friction directions from the RELATIVE slip at each face, never from the absolute motion \u2014 kinematics first, forces second. Self-locking is read from the SIGN of the lowering force: negative means locked (a push is needed to back out), positive means a controlled descent, and the boundary is tan \u03b1* = tan(\u03c61 + \u03c63). Keep the tan algebra rational to the end; \u03c0 enters only through tan \u03b8 = p/(2\u03c0r). The collar torque is \u03bc_c\u00b7W\u00b7r_c \u2014 add it AFTER the thread torque, to BOTH raise and lower. And before trusting any lowering branch, check N2 \u2265 0: a negative wall normal means the contact has separated and the wall\u2019s terms must drop out.' },
  { kind: 'example', title: 'The lever jack: hand force to load lifted', steps: [
    'The chapter jack\u2019s thread (p = 6 mm, r_mean = 24 mm, \u03bc = 0.10) is driven by a hand lever of length 500 mm with a 200 N effort: M = 100 N\u00b7m at the screw.',
    'The tangential force at the mean radius: Q = M/r_mean = 100/0.024 = 4166.666667 N.',
    'Invert the raising algebra: W = Q(1 \u2212 tan \u03b8 tan \u03c6)/(tan \u03b8 + tan \u03c6) = 4166.666667 \u00d7 0.996021/0.139789.',
    'The load lifted: W = 29688.286426 N \u2248 29.7 kN \u2014 a 200 N hand lifts a three-tonne load through a 149\u00d7 force path, all of it friction-priced.',
    'The efficiency read: 29.7 kN \u00d7 0.006 m per turn against 100 N\u00b7m \u00d7 2\u03c0 gives the same 28.35% the direct formula printed \u2014 three roads, one number.',
  ] },
] as const

const termsBlocks = [
  { kind: 'terms', items: [
    { term: 'wedge', def: 'A thin-right inclined block driven horizontally to raise a load against a wall or stop; the inclined plane wearing friction as armour \u2014 its whole mechanics is a linear system once the direction set is fixed.' },
    { term: 'self-locking', def: 'The property that a lowering analysis requires a PUSH to back the machine out (P_pull < 0 or Q_lower > 0 flipped): friction holds the load with zero applied force. For a screw: tan \u03b8 < tan \u03c6.' },
    { term: 'friction angle', def: '\u03c6 = arctan \u03bc \u2014 the tilt of the total contact reaction from the normal at impending slip; the wedge\u2019s locking boundary is tan(\u03c61 + \u03c63).' },
    { term: 'square thread', def: 'A power-screw thread profile with radial flanks: no radial bursting component, plain Coulomb friction, maximum efficiency for a given \u03bc \u2014 the exam\u2019s default for screw jacks and clamps.' },
    { term: 'helix angle', def: '\u03b8 = arctan[p/(2\u03c0r_mean)] \u2014 the incline angle of the thread unwrapped flat; the screw\u2019s version of the wedge angle \u03b1.' },
    { term: 'lead', def: 'The axial advance per screw revolution: p for a single-start thread, n\u00b7p for n starts. Lead \u2014 not pitch \u2014 sets the helix angle and the force algebra.' },
    { term: 'screw jack', def: 'A load-carrying power screw with a collar: raising torque Q\u00b7r_mean plus \u03bc_c\u00b7W\u00b7r_c; self-locking iff tan \u03b8 < tan \u03c6, with efficiency \u03b7 = tan \u03b8/tan(\u03b8 + \u03c6).' },
    { term: 'collar friction', def: 'The rubbing annulus between the rotating cap and the jack body: torque \u03bc_c\u00b7W\u00b7r_c, charged equally on raise and lower \u2014 often more than half the total bill (36 of 69.68 N\u00b7m in the chapter jack).' },
  ] },
] as const

const formulaBlocks = [
  { kind: 'formula', name: 'the tangent sum: the raising force', latex: 'Q_{raise} = W\\tan(\\theta + \\phi) = W\\,\\frac{\\tan\\theta + \\tan\\phi}{1 - \\tan\\theta\\,\\tan\\phi}', note: 'the wedge\u2019s push algebra in helix notation; lowering is the same line with the sign flipped: Q_lower = W tan(\u03b8 \u2212 \u03c6).' },
  { kind: 'formula', name: 'the self-locking law', latex: '\\text{self-locking} \\iff \\tan\\theta < \\tan\\phi \\iff Q_{lower} > 0', note: 'the helix angle must be shallower than the friction angle; the sign of the lowering force is the certificate.' },
  { kind: 'formula', name: 'the wedge boundary angle', latex: '\\tan\\alpha^{*} = \\frac{\\mu_1 + \\mu_3}{1 - \\mu_1\\mu_3} = \\tan(\\phi_1 + \\phi_3)', note: 'independent of the wall\u2019s \u03bc2 \u2014 the two faces the wedge itself touches decide the lock; for \u03bc = 1/4: t* = 8/15, \u03b1* = 28.072487\u00b0.' },
  { kind: 'formula', name: 'the collar friction torque', latex: 'M_{collar} = \\mu_c\\,W\\,r_c', note: 'the uniform-wear annulus collapsed to its mean radius; charged on EVERY turn, raise and lower alike \u2014 36 N\u00b7m exactly for the chapter jack.' },
  { kind: 'formula', name: 'the screw-jack efficiency', latex: '\\eta = \\frac{W p}{2\\pi M} = \\frac{\\tan\\theta}{\\tan(\\theta + \\phi)}', note: 'ideal lead-work over actual torque-work; the collar moves it from 28.35% to 13.70% in the chapter jack \u2014 power screws are rescued at the thrust bearing.' },
] as const

const quizBlocks = [
  { kind: 'quiz', title: 'Check yourself \u2014 wedges and the screw jack', items: [
    { q: 'A wedge is driven RIGHT to raise a load whose left face bears on a wall. In which direction does the incline\u2019s friction on the LOAD act, and why?', options: ['UP the slope \u2014 friction always assists the raising motion', 'It is zero \u2014 the load and wedge move together without slipping', 'DOWN the slope \u2014 the load slips UP-slope RELATIVE to the wedge, and friction opposes that relative slip', 'Horizontal \u2014 friction acts only on the vertical wall face'], answer: 2, explain: 'Kinematics decides: the wedge advances right while B climbs vertically, so relative to the wedge surface B slides up-slope. Friction on B opposes that relative slip and acts down-slope; on the wedge the same pair acts up-slope. Absolute motion never sets friction directions.' },
    { q: 'The 20 kN chapter wedge (tan \u03b1 = 1/8, \u03bc = 1/4 on every face) is fully inserted. What keeps the load raised?', options: ['Nothing at all \u2014 the wedge is self-locking; withdrawing it needs a 7482.019501 N push to the right', 'A steady holding force of 14216.927726 N applied continuously', 'A 7482.019501 N pull to the left to keep it from sliding out', 'Nothing \u2014 because the wall\u2019s normal N2 holds it, which is why \u03bc2 matters'], answer: 0, explain: 'The lowering algebra gives P_pull = \u22127482.019501 N: negative means locked. The wedge backs out only under a 7482.019501 N push in the raising direction. The wall separates (N2 = 0) in the lowering branch, so \u03bc2 cannot be the holder \u2014 the incline\u2019s friction angle exceeds the slope.' },
    { q: 'With \u03bc1 = \u03bc3 = 0.25, the self-locking boundary sits at tan \u03b1* = tan(\u03c61 + \u03c63). What is \u03b1*?', options: ['7.125016\u00b0 \u2014 the chapter wedge\u2019s own angle', '14.036243\u00b0 \u2014 a single friction angle \u03c6 = arctan 0.25', '22.619865\u00b0 \u2014 the \u03bc = 0.2 boundary', '28.072487\u00b0 \u2014 exactly twice the friction angle 14.036243\u00b0'], answer: 3, explain: 't* = (\u03bc1 + \u03bc3)/(1 \u2212 \u03bc1\u03bc3) = 0.5/0.9375 = 8/15, and \u03b1* = arctan(8/15) = 28.072487\u00b0 = 2 \u00d7 14.036243\u00b0. The tangent-sum identity makes the boundary the SUM of the two friction angles the wedge touches \u2014 and the wall\u2019s \u03bc2 never enters.' },
    { q: 'The chapter jack (W = 10 kN) gains what collar torque at r_c = 30 mm, \u03bc_c = 0.12 \u2014 and what happens to its efficiency?', options: ['24 N\u00b7m, and efficiency rises because the collar steadies the load', 'M_collar = 36 N\u00b7m exactly, and efficiency drops from 28.35% to 13.70%', '36 N\u00b7m, with efficiency unchanged \u2014 the collar carries load but does no work', '69.68 N\u00b7m \u2014 the collar replaces the thread torque entirely'], answer: 1, explain: 'M_collar = \u03bc_c\u00b7W\u00b7r_c = 0.12 \u00d7 10000 \u00d7 0.030 = 36 N\u00b7m exactly. The raising total becomes 69.683318 N\u00b7m and \u03b7 = Wp/(2\u03c0M) = 0.137038 \u2014 the collar nearly halves the jack. It taxes every turn, raise and lower alike.' },
    { q: 'A screw jack is lubricated until \u03bc = 0.03 while tan \u03b8 = 0.0398. What is its lowering behaviour?', options: ['It still self-locks; lowering requires 97.770653 N of torque-equivalent force', 'It descends at constant speed under zero applied force', 'The load must be lifted off the saddle before the screw will turn at all', 'It backdrives \u2014 the load unscrews the jack, which must be BRAKED with 97.770653 N'], answer: 3, explain: 'tan \u03b8 = 0.0398 now EXCEEDS tan \u03c6 = 0.03, so Q_lower = W(tan \u03c6 \u2212 tan \u03b8)/(1 + tan \u03b8 tan \u03c6) = \u221297.770653 N: negative means the load drives the descent. The screw must be braked \u2014 the deliberate backdrive regime of presses and turnbuckles, the opposite of a jack\u2019s design intent.' },
  ] },
] as const

const exerciseBlocks = [
  { kind: 'exercises', title: 'Practice \u2014 wedges and the screw jack', sets: [
    { level: 'L1', questions: [
      { q: 'The chapter wedge (W = 20 kN, tan \u03b1 = 1/8, \u03bc1 = \u03bc2 = \u03bc3 = 1/4) sits fully inserted and loaded. Show that it is self-locking by computing the force needed to withdraw it.', solution: [
        'Lowering: the wedge retreats left; every friction direction flips. Since tan \u03b1 = 0.125 < \u03bc1 = 0.25, the wall separates and N2 = 0.',
        'With the wall out: N1 cos \u03b1 = W/(1 + \u03bc1 tan \u03b1) = 20000/1.03125 = 19393.939394 N, so N1 = 19393.939394 \u00d7 \u221a65/8 = 19544.867269 N.',
        'P_pull cos \u03b1 = N1 cos \u03b1[(tan \u03b1 \u2212 \u03bc1) \u2212 \u03bc3(1 + \u03bc1 tan \u03b1)] = 19393.939394 \u00d7 [\u22120.125 \u2212 0.257813] = \u22127424.242424 N.',
        'P_pull = \u22127424.242424 \u00d7 \u221a65/8 = \u22127482.019501 N \u2014 negative: the wedge will NOT back out on its own.',
        'Self-locking holds; a 7482.019501 N push (raising direction) is needed to withdraw it. The 20 kN load is held with zero applied force.',
      ], answer: 'self-locking: P_pull = \u22127482.019501 N, so a 7482.019501 N push is needed to withdraw the wedge' },
      { q: 'A screw jack carries W = 10 kN on a collar of mean radius r_c = 30 mm with collar friction \u03bc_c = 0.12. Compute the collar torque and compare it with the thread torque of 33.683318 N\u00b7m.', solution: [
        'The collar\u2019s annulus carries the full axial load at its mean radius: M_collar = \u03bc_c\u00b7W\u00b7r_c.',
        'M_collar = 0.12 \u00d7 10000 \u00d7 0.030 = 36.000000 N\u00b7m \u2014 exact.',
        'Compare: 36.000000/33.683318 = 1.068761 \u2014 the collar\u2019s bill EXCEEDS the thread\u2019s.',
        'Raising total: 33.683318 + 36.000000 = 69.683318 N\u00b7m; the collar is 51.66% of the bill \u2014 more than half.',
      ], answer: 'M_collar = 36.000000 N\u00b7m exactly; raising total 69.683318 N\u00b7m with the collar carrying 51.66% of it' },
    ] },
    { level: 'L2', questions: [
      { q: 'Find the self-locking boundary wedge angle when \u03bc1 = \u03bc3 = 0.2, and state what the wall\u2019s coefficient contributes.', solution: [
        'The boundary: tan \u03b1* = (\u03bc1 + \u03bc3)/(1 \u2212 \u03bc1\u03bc3) = 0.4/0.96 = 5/12 = 0.416667.',
        '\u03b1* = arctan(0.416667) = 22.619865\u00b0.',
        'The identity: 5/12 = tan(\u03c61 + \u03c63) with \u03c6 = arctan(0.2) = 11.309932\u00b0; 2 \u00d7 11.309932\u00b0 = 22.619865\u00b0 \u2713.',
        'The wall\u2019s \u03bc2 contributes NOTHING: at the verge of back-sliding the wall is separated, and the boundary is the sum of only the two friction angles the wedge touches.',
      ], answer: 'tan \u03b1* = 5/12 = 0.416667, \u03b1* = 22.619865\u00b0; the wall\u2019s coefficient never enters the boundary' },
      { q: 'Compute the thread-only efficiency of the chapter jack (p = 6 mm, r_mean = 24 mm, \u03bc = 0.10, W = 10 kN) two independent ways.', solution: [
        'Way 1 (work): \u03b7 = Wp/(2\u03c0M_raise) with M_raise = 33.683318 N\u00b7m: \u03b7 = 10000 \u00d7 0.006/(2\u03c0 \u00d7 33.683318) = 60/211.637 = 0.283502.',
        'Way 2 (tangent identity): \u03b7 = tan \u03b8/tan(\u03b8 + \u03c6) where tan \u03b8 = 1/(8\u03c0) = 0.039789 and tan(\u03b8 + \u03c6) = (0.039789 + 0.10)/(1 \u2212 0.0039789) = 0.140363.',
        '\u03b7 = 0.039789/0.140363 = 0.283502 \u2014 both roads agree to six decimals.',
        'The frictionless ideal at this helix would be \u03b7 = tan \u03b8/(tan \u03b8 + 0) = 1; friction bills 71.65% of the ideal.',
      ], answer: '\u03b7 = 0.283502 (28.35%) by both the work ratio and the tangent identity' },
    ] },
    { level: 'L3', questions: [
      { q: 'A wedge raise: W = 15 kN, tan \u03b1 = 1/10, \u03bc1 = \u03bc2 = \u03bc3 = 0.3. Compute N1 and P at the raising verge.', figures: [{ caption: 'The wedge raise at tan \u03b1 = 1/10 with all three coefficients at 0.3 \u2014 N1 and P priced', svg: mech4BS1() }], solution: [
        'Direction set: wedge driven right, B rises; friction on B down-slope; wall friction down; base friction left on the wedge.',
        'Denominator: (1 \u2212 \u03bc1\u03bc2) \u2212 tan \u03b1(\u03bc1 + \u03bc2) = (1 \u2212 0.09) \u2212 0.1 \u00d7 0.6 = 0.85.',
        'N1 cos \u03b1 = W/0.85 = 15000/0.85 = 17647.058824 N; cos \u03b1 = 1/\u221a1.01 = 0.995037, so N1 = 17647.058824 \u00d7 \u221a1.01 = 17735.074626 N.',
        'N2 cos \u03b1 = N1 cos \u03b1(tan \u03b1 + \u03bc1) = 17647.058824 \u00d7 0.4 = 7058.823529 \u2192 N2 = 7094.029850 N.',
        'N3 cos \u03b1 = N1 cos \u03b1(1 \u2212 \u03bc1 tan \u03b1) = 17647.058824 \u00d7 0.97 = 17117.647059 \u2192 N3 = 17203.022387 N.',
        'P cos \u03b1 = N1 cos \u03b1(tan \u03b1 + \u03bc1) + \u03bc3\u00b7N3 cos \u03b1 = 7058.823529 + 0.3 \u00d7 17117.647059 = 12194.117647 \u2192 P = 12254.936566 N.',
      ], answer: 'N1 = 17735.074626 N; P = 12254.936566 N (N2 = 7094.029850 N, N3 = 17203.022387 N)' },
      { q: 'A jack has p = 5 mm, r_mean = 25 mm, thread \u03bc = 0.12 and carries W = 8 kN. Find the raising force and torque, and check self-locking.', figures: [{ caption: 'The jack\u2019s thread unwrapped \u2014 \u03b8 = 1.823\u00b0 against \u03c6 = arctan 0.12; self-locking holds', svg: mech4BS2() }], solution: [
        'Helix: tan \u03b8 = 0.005/(2\u03c0 \u00d7 0.025) = 0.031831; \u03b8 = 1.823\u00b0.',
        'Raising force: Q_raise = 8000 \u00d7 (0.031831 + 0.12)/(1 \u2212 0.031831 \u00d7 0.12) = 8000 \u00d7 0.151831/0.996180 = 1219.305312 N.',
        'Raising torque: M_raise = Q\u00b7r_mean = 1219.305312 \u00d7 0.025 = 30.482633 N\u00b7m.',
        'Self-locking check: tan \u03b8 = 0.031831 < tan \u03c6 = 0.12 \u2713; the lowering force Q_lower = 8000 \u00d7 (0.12 \u2212 0.031831)/(1 + 0.003820) = 702.668097 N > 0 \u2014 still a real twist to bring it down.',
        'Thread efficiency: \u03b7 = tan \u03b8/tan(\u03b8 + \u03c6) = 0.031831/0.152412 = 0.208847 \u2014 about 21%, the price of a fat friction coefficient.',
      ], answer: 'Q_raise = 1219.305312 N, M_raise = 30.482633 N\u00b7m; self-locking holds (Q_lower = 702.668097 N > 0)' },
      { q: 'For the jack of the previous exercise, verify the lowering behaviour numerically and state the self-locking margin in friction-angle terms.', solution: [
        'Lowering: Q_lower = W(tan \u03c6 \u2212 tan \u03b8)/(1 + tan \u03b8 tan \u03c6) = 8000 \u00d7 0.088169/1.003820 = 702.668097 N.',
        'Positive Q_lower: the operator must TWIST to lower \u2014 the load cannot walk the screw down.',
        'Margin: \u03c6 = arctan(0.12) = 6.842773\u00b0; \u03b8 = arctan(0.031831) = 1.822973\u00b0; the margin is 5.019800\u00b0 of friction angle.',
        'Design read: the jack locks with a margin of nearly three helix angles; the margin shrinks as \u03bc falls toward tan \u03b8 = 0.031831.',
      ], answer: 'Q_lower = 702.668097 N > 0 (self-locking); margin \u03c6 \u2212 \u03b8 = 5.019800\u00b0' },
      { q: 'A lever jack uses the chapter thread (p = 6 mm, r_mean = 24 mm, \u03bc = 0.10). A 200 N hand force acts at the end of a 500 mm lever. What load can it lift?', solution: [
        'Lever torque: M = 200 \u00d7 0.500 = 100 N\u00b7m.',
        'Tangential force at the mean radius: Q = M/r_mean = 100/0.024 = 4166.666667 N.',
        'Invert the raising algebra: W = Q(1 \u2212 tan \u03b8 tan \u03c6)/(tan \u03b8 + tan \u03c6) = 4166.666667 \u00d7 (1 \u2212 0.0039789)/0.139789.',
        'W = 4166.666667 \u00d7 0.996021/0.139789 = 29688.286426 N \u2248 29.7 kN.',
        'The 149\u00d7 force path (29688/200) carries the friction bill: the collar-free efficiency is 28.35%, and the ideal frictionless lift would be 41666.666667 \u00d7 0.996/0.0398 \u2014 priced honestly in the chapter\u2019s engine.',
      ], answer: 'W = 29688.286426 N \u2248 29.7 kN lifted by a 200 N hand' },
    ] },
    { level: 'L4', questions: [
      { q: 'The 10 kN chapter jack is lowered WITH its collar (r_c = 30 mm, \u03bc_c = 0.12). Compute the total lowering torque.', figures: [{ caption: 'The lowering torque stack \u2014 the thread\u2019s 14.393434 N\u00b7m plus the collar\u2019s 36 N\u00b7m tax', svg: mech4BS3() }], solution: [
        'Thread lowering: Q_lower = W(tan \u03c6 \u2212 tan \u03b8)/(1 + tan \u03b8 tan \u03c6) = 10000 \u00d7 0.060211/1.003979 = 599.726407 N.',
        'Thread torque: M_lower = Q_lower \u00d7 r_mean = 599.726407 \u00d7 0.024 = 14.393434 N\u00b7m.',
        'Collar: M_collar = \u03bc_c\u00b7W\u00b7r_c = 0.12 \u00d7 10000 \u00d7 0.030 = 36.000000 N\u00b7m \u2014 the same tax as raising (the collar rubs on every turn).',
        'Total lowering torque: 14.393434 + 36.000000 = 50.393434 N\u00b7m \u2014 still well below the 69.683318 N\u00b7m of raising, because the load helps the thread but not the collar.',
      ], answer: 'M_lower,total = 50.393434 N\u00b7m (thread 14.393434 + collar 36.000000)' },
      { q: 'A C-clamp screw has r = 4 mm, p = 1.25 mm and \u03bc = 0.15. What clamping force does M = 6 N\u00b7m of handle torque produce?', solution: [
        'Helix: tan \u03b8 = 1.25/(2\u03c0 \u00d7 4) = 0.049736; \u03b8 = 2.848\u00b0.',
        'Total slope: tan(\u03b8 + \u03c6) = (0.049736 + 0.15)/(1 \u2212 0.049736 \u00d7 0.15) = 0.199736/0.992540 = 0.201237.',
        'Tangential force: Q = M/r = 6/0.004 = 1500 N.',
        'Clamping force: W = Q/tan(\u03b8 + \u03c6) = 1500/0.201237 = 7453.889216 N.',
        'Self-locking: tan \u03b8 = 0.0497 < tan \u03c6 = 0.15 \u2014 the clamp holds without the handle, which is the entire point of a clamp.',
      ], answer: 'W = 7453.889216 N of clamping force' },
    ] },
    { level: 'L5', questions: [
      { q: 'The chapter jack is re-cut as a DOUBLE-START thread (lead = 12 mm), same \u03bc = 0.10 and W = 10 kN. Find the new raising force and check self-locking.', solution: [
        'New helix: tan \u03b8 = 0.012/(2\u03c0 \u00d7 0.024) = 1/(4\u03c0) = 0.079577.',
        'Raising force: Q_raise = 10000 \u00d7 (0.079577 + 0.10)/(1 \u2212 0.079577 \u00d7 0.10) = 10000 \u00d7 0.179577/0.992042 = 1810.179668 N.',
        'Self-locking: 0.079577 < 0.10 \u2713; Q_lower = 10000 \u00d7 0.020423/1.007958 = 202.615 \u2014 a thin but real margin.',
        'Efficiency: \u03b7 = 0.079577/0.179577 = 0.443135 \u2014 up from 28.35% to 44.31%: the friction angle\u2019s addition is relatively smaller on a steeper helix.',
        'The trade: twice the advance per turn, better efficiency, but the lock\u2019s margin thinned from 0.060 to 0.020 in tangent terms.',
      ], answer: 'Q_raise = 1810.179668 N; still self-locking (tan \u03b8 = 0.079577 < 0.10), efficiency up to 0.443135' },
      { q: 'A wedge with DIFFERENT coefficients per face: \u03bc1 = 0.2 (incline), \u03bc2 = 0.15 (wall), \u03bc3 = 0.25 (base), W = 20 kN, tan \u03b1 = 1/8. Find N1 and P at the raising verge.', solution: [
        'Denominator: (1 \u2212 \u03bc1\u03bc2) \u2212 tan \u03b1(\u03bc1 + \u03bc2) = (1 \u2212 0.03) \u2212 0.125 \u00d7 0.35 = 0.97 \u2212 0.04375 = 0.92625.',
        'N1 cos \u03b1 = 20000/0.92625 = 21592.442645 N; with cos \u03b1 = \u221a65/8: N1 = 21592.442645 \u00d7 1.007782 = 21760.479752 N.',
        'N2 cos \u03b1 = N1 cos \u03b1(tan \u03b1 + \u03bc1) = 21592.442645 \u00d7 0.325 = 7017.543860 N \u2192 N2 = 7072.155920 N.',
        'N3 cos \u03b1 = N1 cos \u03b1(1 \u2212 \u03bc1 tan \u03b1) = 21592.442645 \u00d7 0.975 = 21052.631579 N \u2192 N3 = 21216.467759 N.',
        'P cos \u03b1 = N1 cos \u03b1(tan \u03b1 + \u03bc1) + \u03bc3\u00b7N3 cos \u03b1 = 7017.543860 + 0.25 \u00d7 21052.631579 = 12280.701754 N \u2192 P = 12376.272859 N.',
      ], answer: 'N1 = 21760.479752 N; P = 12376.272859 N (engine-exact rationals end to end)' },
    ] },
    { level: 'L6', questions: [
      { q: 'DESIGN: a 150 N hand works a 400 mm lever on the chapter jack\u2019s thread (p = 6 mm, r_mean = 24 mm, \u03bc = 0.10). What is the heaviest load it can lift, and does the answer survive a collar (r_c = 30 mm, \u03bc_c = 0.12)?', solution: [
        'Lever torque: M = 150 \u00d7 0.400 = 60 N\u00b7m; tangential force Q = 60/0.024 = 2500 N.',
        'Collar-free: W = Q(1 \u2212 tan \u03b8 tan \u03c6)/(tan \u03b8 + tan \u03c6) = 2500 \u00d7 0.996021/0.139789 = 17812.971856 N \u2248 17.8 kN.',
        'With the collar: M_collar = 0.12 \u00d7 W \u00d7 0.030 = 0.0036 W \u2014 it scales with the unknown W.',
        'Budget: 60 = 0.024 \u00d7 W\u00b7tan(\u03b8 + \u03c6) + 0.0036 W where tan(\u03b8 + \u03c6) = 0.140347, so 60 = W(0.00336833 + 0.0036) \u2192 W = 60/0.00696833.',
        'W = 8610.382155 N \u2014 the collar cuts the capacity to 48.3% of the collar-free figure (it bills a constant 0.0036 W on top of the thread\u2019s 0.00336833 W).',
        'Design verdict: quote 17812.971856 N collar-free; if the collar rubs, the same hand lifts only 8.61 kN \u2014 fit a thrust bearing and recover the other half.',
      ], answer: '17812.971856 N collar-free; with the rubbing collar only 8610.382155 N \u2014 the thrust bearing is the design\u2019s hinge' },
    ] },
  ] },
] as const

/* ================= EXPORT ================= */
export const lessonMech402: Lesson = {
  id: 'mech-wedges-and-the-screw-jack',
  number: '4.2',
  title: 'Wedges and the Screw Jack',
  concepts: [
    'wedge',
    'self-locking',
    'friction angle',
    'square thread',
    'helix angle',
    'lead',
    'screw jack',
    'collar friction',
  ],
  objectives: [
    'Fix the wedge direction set from kinematics: wedge right, B rises u = v tan \u03b1, friction on B down-slope, wall friction down \u2014 and exploit the action\u2013reaction pair across the incline',
    'Solve the chapter wedge exactly: N1 = 23035.022138 N, N2 = 8638.133302 N, N3 = 22315.177696 N, P = 14216.927726 N (0.710846\u00d7 the load, a 1.406774\u00d7 hand multiplier)',
    'Read self-locking from the lowering sign: P_pull = \u22127482.019501 N means locked; the boundary is tan \u03b1* = (\u03bc1 + \u03bc3)/(1 \u2212 \u03bc1\u03bc3) = tan(\u03c61 + \u03c63) = 8/15, \u03b1* = 28.072487\u00b0, independent of \u03bc2',
    'Unwrap the square thread: tan \u03b8 = p/(2\u03c0r_mean) = 1/(8\u03c0) = 0.039789, and carry the wedge algebra into Q_raise = W tan(\u03b8 + \u03c6) = 1403.471594 N, Q_lower = 599.726407 N > 0',
    'Price the collar: M_collar = \u03bc_c W r_c = 36 N\u00b7m exactly, raising total 69.683318 N\u00b7m, efficiency 0.283502 \u2192 0.137038 \u2014 the thrust bearing is where power-screw efficiency is bought',
    'Decide lead and backdrive: double-start lead 12 mm gives Q_raise = 1810.179668 N and \u03b7 = 0.443135 still locked; \u03bc = 0.03 < tan \u03b8 flips Q_lower to \u221297.770653 N and demands a brake',
  ],
  prerequisites: ['mech-dry-friction-tipping-versus-sliding', 'mech-moments-couples-and-their-algebra'],
  sources: ['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech'],
  blocks: [
    ...openingBlocks,
    ...sec1Blocks,
    ...sec2Blocks,
    ...sec3Blocks,
    ...sec4Blocks,
    ...sec5Blocks,
    ...sec6Blocks,
    ...sec7Blocks,
    ...termsBlocks,
    ...formulaBlocks,
    ...quizBlocks,
    ...exerciseBlocks,
  ],
} as unknown as Lesson
