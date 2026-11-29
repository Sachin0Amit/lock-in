import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const c31 = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // mid text — bright lime
  teal: '#0d9488', // captions, light strokes, secondary structure
  tealInk: '#0f766e', // teal ink text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#ea580c', // accent — arrows, highlights, key values
  red: '#dc2626', // refusal / negative verdict
  green: '#16a34a', // structure strokes — boxes, axes, node circles
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // light separators
  faint: '#5eead4', // faint dots, unpicked borders
  white: '#ffffff',
  paper: '#fffdf5',
}
const f31 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* mech3C SVG helpers (plain text only — no $, minus is U+2212)         */
/* ------------------------------------------------------------------ */
const mech3CTxt = (
  x: number, y: number, s: string,
  size = 13, color = c31.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f31}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const mech3CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c31.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const mech3CDot = (x: number, y: number, color = c31.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`

const mech3CCircle = (x: number, y: number, r: number, fill: string, stroke: string, w = 2.4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const mech3CHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${x},${y} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const mech3CArrow = (
  x1: number, y1: number, x2: number, y2: number, color = c31.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return mech3CLine(x1, y1, x2, y2, color, w, dash) + mech3CHead(x2, y2, a, color, 8.5)
}

/** arrow from (x1,y1) by a WORLD force (fx, fy) scaled by k px/N (screen y is flipped) */
const mech3FForce = (x: number, y: number, fx: number, fy: number, k: number, color = c31.orange, w = 2.6): string =>
  mech3CArrow(x, y, x + fx * k, y - fy * k, color, w)

const mech3CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const mech3CArc = (
  cx: number, cy: number, r: number, a0: number, a1: number, color: string, w = 2, dash = '',
): string => {
  const x1 = cx + r * Math.cos(a0), y1 = cy + r * Math.sin(a0)
  const x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1)
  const ccw = a1 < a0
  const big = Math.abs(a1 - a0) > Math.PI ? 1 : 0
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${big} ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

/** a curved moment arrow (CCW on screen = CW in the world) with a head at the end */
const mech3CMoment = (cx: number, cy: number, r: number, a0: number, a1: number, color = c31.red): string => {
  const hx = cx + r * Math.cos(a1), hy = cy + r * Math.sin(a1)
  const tangent = (a1 * 180) / Math.PI + (a1 < a0 ? 90 : -90)
  return mech3CArc(cx, cy, r, a0, a1, color, 2.4) + mech3CHead(hx, hy, tangent, color, 8.5)
}

/** pin support: a filled circle on a small triangle, hatch below */
const mech3CPin = (x: number, y: number, size = 14): string =>
  `<polygon points="${x},${y} ${x - size},${y + size * 1.3} ${x + size},${y + size * 1.3}" fill="${c31.panel}" stroke="${c31.green}" stroke-width="2.4"/>` +
  mech3CCircle(x, y, 5.5, c31.white, c31.ink, 2.4)

/** a hatched wall on the left of x (hatch strokes drawn to the left) */
const mech3CWall = (x: number, y0: number, y1: number, step = 28): string => {
  const parts = [mech3CLine(x, y0, x, y1, c31.ink, 3)]
  for (let y = y0; y <= y1; y += step) parts.push(mech3CLine(x, y, x - 12, y + 10, c31.teal, 1.6))
  return parts.join('')
}

/* ------------------------------------------------------------------ */
/* F1 — the three-hinged frame (portal: legs 4 m, beam 6 m, crown at    */
/* C(3, 4)); k = 70 px/m, A at (140, 340); forces scaled 0.1 px/N       */
/* ------------------------------------------------------------------ */
const mech3CFrame = (o: { aria: string }): string => {
  const W = 700, H = 420
  const k = 70, Ax = 140, Ay = 340
  const px = (x: number): number => Ax + x * k
  const py = (y: number): number => Ay - y * k
  const parts: string[] = []
  // ground with light hatch (kept above y = 352 so the labels below stay clear)
  parts.push(mech3CLine(60, Ay, 640, Ay, c31.ink, 2.5))
  for (let x = 80; x <= 630; x += 50) parts.push(mech3CLine(x, Ay + 2, x - 7, Ay + 11, c31.teal, 1.6))
  // the two halves (rigid corners at the knees)
  parts.push(mech3CLine(px(0), py(0), px(0), py(4), c31.green, 5))
  parts.push(mech3CLine(px(0), py(4), px(3), py(4), c31.green, 5))
  parts.push(mech3CLine(px(3), py(4), px(6), py(4), c31.teal, 5))
  parts.push(mech3CLine(px(6), py(4), px(6), py(0), c31.teal, 5))
  parts.push(mech3CDot(px(0), py(4), c31.green, 5))
  parts.push(mech3CDot(px(6), py(4), c31.teal, 5))
  // supports: pins at A and B, crown hinge at C
  parts.push(mech3CPin(px(0), py(0)))
  parts.push(mech3CPin(px(6), py(0)))
  parts.push(mech3CCircle(px(3), py(4), 7, c31.white, c31.red, 2.6))
  // the 900 N load at C along +x (drawn on the beam, from the hinge toward B)
  parts.push(mech3CArrow(px(3) + 8, py(4), px(3) + 98, py(4), c31.orange, 3))
  parts.push(mech3CTxt(px(3) + 53, py(4) - 26, '900 N', 13, c31.orange))
  // reactions: A = (−450, −600), B = (−450, 600) at 0.1 px/N
  parts.push(mech3FForce(px(0), py(0), -450, -600, 0.1))
  parts.push(mech3FForce(px(6), py(0), -450, 600, 0.1))
  parts.push(mech3CTxt(px(0) + 20, 395, 'A = (−450, −600) N', 13, c31.orange, 'start'))
  parts.push(mech3CTxt(px(6) - 20, 395, 'B = (−450, 600) N', 13, c31.orange, 'end'))
  // point labels + dimensions
  parts.push(mech3CTxt(px(0) - 12, py(0) - 18, 'A', 13, c31.ink, 'end'))
  parts.push(mech3CTxt(px(6) + 12, py(0) - 18, 'B', 13, c31.ink, 'start'))
  parts.push(mech3CTxt(px(3) - 14, py(4) - 16, 'C', 13, c31.red, 'end'))
  parts.push(mech3CTxt(px(0) - 36, py(2), '4 m', 12.5, c31.amber, 'end'))
  parts.push(mech3CTxt(px(3), py(0) - 26, '6 m', 12.5, c31.amber))
  parts.push(mech3CTxt(px(3), py(2) - 26, 'crown hinge: ΣM about C is zero for each half', 12.5, c31.tealInk))
  return mech3CSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F2 — the left half as a free body: a force AND a couple at the cut   */
/* A(0,0) at (120, 360), k = 70; forces at 0.1 px/N                     */
/* ------------------------------------------------------------------ */
const mech3CHalf = (o: { aria: string }): string => {
  const W = 560, H = 440
  const k = 70, Ax = 120, Ay = 360
  const px = (x: number): number => Ax + x * k
  const py = (y: number): number => Ay - y * k
  const parts: string[] = []
  // the left half (bent member) and the cut at (0, 2)
  parts.push(mech3CLine(px(0), py(0), px(0), py(4), c31.green, 5))
  parts.push(mech3CLine(px(0), py(4), px(3), py(4), c31.green, 5))
  parts.push(mech3CDot(px(0), py(4), c31.green, 5))
  parts.push(mech3CLine(px(0) - 14, py(2), px(0) + 14, py(2), c31.red, 2.6, '6 4'))
  // the pin force at A and the hinge force at C
  parts.push(mech3CCircle(px(0), py(0), 5.5, c31.white, c31.ink, 2.4))
  parts.push(mech3FForce(px(0), py(0), -450, -600, 0.1))
  parts.push(mech3CCircle(px(3), py(4), 6, c31.white, c31.red, 2.4))
  parts.push(mech3FForce(px(3), py(4), 450, 600, 0.1))
  // the internal action on the LOWER piece at the cut: force (450, 600) + couple 900 N·m CCW
  parts.push(mech3FForce(px(0), py(2), 450, 600, 0.1, c31.amber))
  parts.push(mech3CMoment(px(0), py(2), 26, -0.35, 2.6))
  parts.push(mech3CTxt(px(0) + 15, 415, 'A = (−450, −600) N', 13, c31.orange, 'start'))
  parts.push(mech3CTxt(px(3) + 66, 46, 'C = (450, 600) N', 13, c31.orange, 'start'))
  parts.push(mech3CTxt(px(0) + 70, 146, 'internal force (450, 600) N', 12.5, c31.amber, 'start'))
  parts.push(mech3CTxt(px(0) + 36, 268, 'M = 900 N·m', 12.5, c31.red, 'start'))
  parts.push(mech3CTxt(px(0) - 28, 196, '(0, 2)', 12, c31.tealInk, 'end'))
  parts.push(mech3CTxt(px(0) - 24, 66, '(0, 4)', 12, c31.tealInk, 'end'))
  parts.push(mech3CTxt(px(1.5), 114, '3 m', 12.5, c31.amber))
  parts.push(mech3CTxt(px(0) - 12, py(0) - 18, 'A', 13, c31.ink, 'end'))
  parts.push(mech3CTxt(px(3) - 14, py(4) - 16, 'C', 13, c31.red, 'end'))
  return mech3CSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F3 — the pulley bracket: tie AC + strut BC + the rope resultant      */
/* A(0, 0.6) at (110, 164), B(0,0) at (110, 320), C(0.8, 0.6) at        */
/* (318, 164): k = 260 px/m; pulley r = 22; forces at 0.08 px/N         */
/* ------------------------------------------------------------------ */
const mech3CPulley = (o: { aria: string }): string => {
  const W = 660, H = 400
  const Bx = 110, By = 320, k = 260
  const px = (x: number): number => Bx + x * k
  const py = (y: number): number => By - y * k
  const parts: string[] = []
  parts.push(mech3CWall(Bx, 140, 350))
  // members
  parts.push(mech3CLine(px(0), py(0.6), px(0.8), py(0.6), c31.green, 5))
  parts.push(mech3CLine(px(0), py(0), px(0.8), py(0.6), c31.teal, 5))
  parts.push(mech3CCircle(px(0), py(0.6), 6, c31.white, c31.ink, 2.4))
  parts.push(mech3CCircle(px(0), py(0), 6, c31.white, c31.ink, 2.4))
  // pulley + rope (one side down from the right tangent, one side +x from the top)
  parts.push(mech3CCircle(px(0.8), py(0.6), 22, c31.paper, c31.tealInk, 3))
  parts.push(mech3CDot(px(0.8), py(0.6), c31.ink, 4))
  parts.push(mech3CArrow(px(0.8) + 22, py(0.6), px(0.8) + 22, py(0.6) + 104, c31.red, 2.6))
  parts.push(mech3CArrow(px(0.8), py(0.6) - 22, px(0.8) + 112, py(0.6) - 22, c31.red, 2.6))
  // the rope resultant on the pin (600, −600)
  parts.push(mech3FForce(px(0.8), py(0.6), 600, -600, 0.08, c31.orange, 3))
  // labels
  parts.push(mech3CTxt(px(0) - 14, py(0.6) + 4, 'A', 13, c31.ink, 'end'))
  parts.push(mech3CTxt(px(0) - 14, py(0) + 4, 'B', 13, c31.ink, 'end'))
  parts.push(mech3CTxt(px(0.8) - 30, py(0.6) - 30, 'C', 13, c31.tealInk, 'end'))
  parts.push(mech3CTxt(px(0.4), 136, 'F_AC = +1400 N (T)', 12.5, c31.green))
  parts.push(mech3CTxt(300, 330, 'F_BC = −1000 N (C)', 12.5, c31.tealInk, 'start'))
  parts.push(mech3CTxt(px(0.8), 236, '600 N', 12.5, c31.red, 'end'))
  parts.push(mech3CTxt(px(0.8) + 134, 146, '600 N', 12.5, c31.red, 'start'))
  parts.push(mech3CTxt(px(0.8) + 72, 228, '600√2 = 848.528137 N at 45°', 12.5, c31.orange, 'start'))
  parts.push(mech3CTxt(60, 110, 'A = (−1400, 0) N', 12.5, c31.orange, 'start'))
  parts.push(mech3FForce(px(0), py(0.6), -1400, 0, 0.04, c31.orange, 2.6))
  parts.push(mech3CTxt(px(0) + 40, 352, 'B = (800, 600) N', 12.5, c31.orange, 'start'))
  parts.push(mech3FForce(px(0), py(0), 800, 600, 0.06, c31.orange, 2.6))
  parts.push(mech3CTxt(px(0) - 34, 134, '0.6 m', 12, c31.amber, 'end'))
  parts.push(mech3CTxt(200, 198, '0.8 m', 12, c31.amber))
  return mech3CSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F4 — the bent bracket: the SAME load, one multi-force member         */
/* B(0,0) at (118, 320), A(0, 0.6) at (118, 164), C(0.8, 0.6) at        */
/* (326, 164): k = 260 px/m; forces at 0.08 px/N (reactions at 0.04)    */
/* ------------------------------------------------------------------ */
const mech3CBent = (o: { aria: string }): string => {
  const W = 660, H = 400
  const Bx = 118, By = 320, k = 260
  const px = (x: number): number => Bx + x * k
  const py = (y: number): number => By - y * k
  const parts: string[] = []
  parts.push(mech3CWall(110, 140, 350))
  // the bent member B -> A -> C
  parts.push(mech3CLine(px(0), py(0), px(0), py(0.6), c31.green, 5))
  parts.push(mech3CLine(px(0), py(0.6), px(0.8), py(0.6), c31.green, 5))
  parts.push(mech3CCircle(px(0), py(0.6), 6, c31.white, c31.ink, 2.4))
  parts.push(mech3CCircle(px(0), py(0), 7, c31.panel, c31.ink, 2.4))
  // the same load (600, −600) at C
  parts.push(mech3FForce(px(0.8), py(0.6), 600, -600, 0.08, c31.red, 3))
  parts.push(mech3CTxt(px(0.8) + 72, 230, 'the same load: (600, −600) N', 12.5, c31.red, 'start'))
  // reactions
  parts.push(mech3FForce(px(0), py(0.6), -1400, 600, 0.04, c31.orange, 2.6))
  parts.push(mech3CTxt(60, 110, 'A = (−1400, 600) N', 12.5, c31.orange, 'start'))
  parts.push(mech3FForce(px(0), py(0), 800, 0, 0.06, c31.orange, 2.6))
  parts.push(mech3CTxt(px(0) + 58, 356, 'B = (800, 0) N', 12.5, c31.orange, 'start'))
  // the design couple at the corner A
  parts.push(mech3CMoment(px(0), py(0.6), 34, -2.4, 0.5))
  parts.push(mech3CTxt(px(0) + 42, 126, 'M_A = 480 N·m', 12.5, c31.red, 'start'))
  parts.push(mech3CTxt(px(0) - 14, py(0.6) + 4, 'A', 13, c31.ink, 'end'))
  parts.push(mech3CTxt(px(0) - 14, py(0) + 4, 'B', 13, c31.ink, 'end'))
  parts.push(mech3CTxt(px(0.8) + 14, py(0.6) - 14, 'C', 13, c31.ink, 'start'))
  parts.push(mech3CTxt(px(0) + 26, 250, '0.6 m', 12, c31.amber, 'start'))
  parts.push(mech3CTxt(px(0.4), 198, '0.8 m', 12, c31.amber))
  parts.push(mech3CTxt(330, 388, 'one bent member — the load now needs a 480 N·m couple at the corner', 12.5, c31.tealInk))
  return mech3CSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F5 — machines: the pliers (ratio 5) and the toggle press (100 → 80)  */
/* ------------------------------------------------------------------ */
const mech3CMachines = (o: { aria: string }): string => {
  const W = 720, H = 420
  const parts: string[] = []
  parts.push(mech3CLine(340, 60, 340, 400, c31.faint, 1.6))
  /* --- pliers: pivot C, handle arm 0.10 m (1200 px/m = 120 px), jaw 0.02 m (24 px) --- */
  const Cx = 180, Cy = 220, u = [0.908, -0.42]
  const H1 = [Cx - 120 * u[0]!, Cy - 120 * u[1]!], J1 = [Cx + 24 * u[0]!, Cy + 24 * u[1]!]
  const H2 = [Cx - 120 * u[0]!, Cy + 120 * u[1]!], J2 = [Cx + 24 * u[0]!, Cy - 24 * u[1]!]
  parts.push(mech3CLine(H1[0]!, H1[1]!, J1[0]!, J1[1]!, c31.green, 4))
  parts.push(mech3CLine(H2[0]!, H2[1]!, J2[0]!, J2[1]!, c31.teal, 4))
  parts.push(mech3CCircle(Cx, Cy, 5.5, c31.white, c31.ink, 2.4))
  parts.push(mech3CArrow(H1[0]!, H1[1]!, H1[0]!, H1[1]! - 38, c31.orange, 2.6))
  parts.push(mech3CArrow(H2[0]!, H2[1]!, H2[0]!, H2[1]! + 38, c31.orange, 2.6))
  parts.push(mech3CArrow(J1[0]! + 2, J1[1]!, J1[0]! + 2, J1[1]! + 9, c31.red, 2.2))
  parts.push(mech3CArrow(J2[0]! + 2, J2[1]!, J2[0]! + 2, J2[1]! - 9, c31.red, 2.2))
  parts.push(mech3CTxt(H1[0]! - 32, H1[1]! - 16, '50 N', 12.5, c31.orange, 'end'))
  parts.push(mech3CTxt(H2[0]! - 32, H2[1]! + 16, '50 N', 12.5, c31.orange, 'end'))
  parts.push(mech3CTxt(J1[0]! + 32, Cy + 6, 'Q = 250 N', 12.5, c31.red, 'start'))
  parts.push(mech3CTxt(Cx + 36, Cy + 52, '0.10 m', 12, c31.amber))
  parts.push(mech3CTxt(J1[0]! + 32, Cy - 20, '0.02 m', 12, c31.amber, 'start'))
  parts.push(mech3CTxt(Cx - 4, Cy + 20, 'C', 13, c31.ink))
  parts.push(mech3CTxt(180, 30, 'pliers: 50 N in, 250 N out (ratio 5)', 13, c31.ink))
  /* --- toggle press: A(0,0) at (400, 320), B(0.3, 0.4) at (472, 224), C(0.7, 0.1) at (568, 296) --- */
  const Ax = 400, Ay = 320, k = 240
  const px = (x: number): number => Ax + x * k
  const py = (y: number): number => Ay - y * k
  parts.push(mech3CLine(px(0) - 22, py(0) + 14, px(0) + 22, py(0) + 14, c31.ink, 2.5))
  parts.push(mech3CPin(px(0), py(0)))
  parts.push(mech3CLine(px(0), py(0), px(0.3), py(0.4), c31.green, 5))
  parts.push(mech3CLine(px(0.3), py(0.4), px(0.7), py(0.1), c31.teal, 4))
  parts.push(mech3CCircle(px(0.3), py(0.4), 5.5, c31.white, c31.ink, 2.4))
  // P at B along (0.8, −0.6) world
  parts.push(mech3FForce(px(0.3), py(0.4), 80, -60, 0.7, c31.orange, 2.8))
  parts.push(mech3CTxt(px(0.7) + 14, 244, 'P = 100 N', 12.5, c31.orange, 'start'))
  parts.push(mech3CTxt(px(0.3) + 24, 204, 'F_link = 100 N', 12.5, c31.tealInk, 'start'))
  // slider block + guides
  parts.push(`<rect x="${px(0.7) - 14}" y="${py(0.1) - 12}" width="28" height="24" fill="${c31.panel}" stroke="${c31.ink}" stroke-width="2.4"/>`)
  parts.push(mech3CLine(px(0.125), py(0.1) - 22, 660, py(0.1) - 22, c31.ink, 2.5))
  parts.push(mech3CLine(px(0.125), py(0.1) + 22, 660, py(0.1) + 22, c31.ink, 2.5))
  parts.push(mech3CArrow(px(0.7) + 14, py(0.1), px(0.7) + 72, py(0.1), c31.orange, 2.8))
  parts.push(mech3CArrow(px(0.7) - 28, py(0.1) + 22, px(0.7) - 28, py(0.1) + 2, c31.green, 2.6))
  parts.push(mech3CTxt(px(0.7) + 22, 352, 'Q = 80 N', 12.5, c31.orange, 'start'))
  parts.push(mech3CTxt(px(0.7) - 116, 352, 'N = 60 N', 12.5, c31.green, 'start'))
  parts.push(mech3CTxt(px(0) - 16, py(0) + 20, 'A', 13, c31.ink, 'end'))
  parts.push(mech3CTxt(px(0.3) - 12, py(0.4) - 12, 'B', 13, c31.ink, 'end'))
  parts.push(mech3CTxt(px(0.7) - 6, 340, 'C', 13, c31.ink))
  parts.push(mech3CTxt(px(0) + 10, 246, '0.5 m', 12, c31.amber, 'end'))
  parts.push(mech3CTxt(530, 30, 'toggle press: 100 N in, 80 N out', 13, c31.ink))
  return mech3CSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S1 — solution figure: the RIGHT half of the three-hinged frame as    */
/* a free body (Ex3: 1200 N at C; C = (600, 800), B = (−600, 800))       */
/* ------------------------------------------------------------------ */
const mech3CSolFrameHalf = (o: { aria: string; load: number; cx: number; cy: number; bx: number; by: number }): string => {
  const W = 520, H = 380
  const k = 60, Bx = 440, By = 300
  const px = (x: number): number => Bx + (x - 6) * k
  const py = (y: number): number => By - y * k
  const kk = 180 / o.load
  const parts: string[] = []
  parts.push(mech3CLine(px(6) - 40, By, px(6) + 40, By, c31.ink, 2.5))
  parts.push(mech3CLine(px(6), py(0), px(6), py(4), c31.teal, 5))
  parts.push(mech3CLine(px(6), py(4), px(3), py(4), c31.teal, 5))
  parts.push(mech3CDot(px(6), py(4), c31.teal, 5))
  parts.push(mech3CPin(px(6), py(0)))
  parts.push(mech3CCircle(px(3), py(4), 6, c31.white, c31.red, 2.4))
  parts.push(mech3CArrow(px(3) + 8, py(4), px(3) + 8 + 120 * (o.load / 1200), py(4), c31.orange, 3))
  parts.push(mech3CTxt(px(3) + 68, py(4) - 28, `${o.load} N`, 13, c31.orange))
  // hinge force on the right half = (−cx, −cy); reaction B = (bx, by)
  parts.push(mech3FForce(px(3), py(4), -o.cx, -o.cy, kk, c31.red, 2.8))
  parts.push(mech3FForce(px(6), py(0), o.bx, o.by, kk, c31.orange, 2.8))
  parts.push(mech3CTxt(40, 240, `C on this half: (−${o.cx}, −${o.cy}) N`, 12.5, c31.red, 'start'))
  parts.push(mech3CTxt(300, 340, `B = (${o.bx < 0 ? '−' : ''}${Math.abs(o.bx)}, ${o.by}) N`, 12.5, c31.orange, 'start'))
  parts.push(mech3CTxt(110, 340, 'ΣM_B: 3·800 + 4·600 − 3600 = 0', 12.5, c31.tealInk, 'start'))
  parts.push(mech3CTxt(px(3) - 14, py(4) - 16, 'C', 13, c31.red, 'end'))
  parts.push(mech3CTxt(px(6) + 14, py(0) - 18, 'B', 13, c31.ink, 'start'))
  return mech3CSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S2 — solution figure: the pulley pin as a particle (Ex5)             */
/* ------------------------------------------------------------------ */
const mech3CSolJoint = (o: { aria: string }): string => {
  const W = 540, H = 340
  const Cx = 240, Cy = 170
  const parts: string[] = []
  parts.push(mech3CDot(Cx, Cy, c31.ink, 5))
  parts.push(mech3CArrow(Cx, Cy, Cx - 130, Cy, c31.green, 3))
  parts.push(mech3CArrow(Cx, Cy, Cx + 72, Cy - 54, c31.teal, 3))
  parts.push(mech3CArrow(Cx, Cy, Cx + 70, Cy + 70, c31.red, 3))
  parts.push(mech3CTxt(170, 138, 'tie AC: 1400 N', 12.5, c31.green, 'end'))
  parts.push(mech3CTxt(336, 100, 'strut BC: (800, 600) N', 12.5, c31.tealInk, 'start'))
  parts.push(mech3CTxt(334, 256, 'rope: (1000, −1000) N', 12.5, c31.red, 'start'))
  parts.push(mech3CTxt(Cx - 12, Cy + 24, 'C', 13, c31.ink, 'end'))
  parts.push(mech3CTxt(240, 316, 'ΣF at the pin: (−1400 + 800 + 1000, 600 − 1000) = (0, 0)', 12.5, c31.tealInk))
  return mech3CSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S3 — solution figure: one pliers lever as a free body (Ex1, 40 N)    */
/* ------------------------------------------------------------------ */
const mech3CSolLever = (o: { aria: string; hand: number; jawArm: number }): string => {
  const W = 480, H = 300
  const k = 2200, Hx = 80, Hy = 150
  const Cx = Hx + 0.1 * k, Jx = Cx + o.jawArm * k
  const Q = (o.hand * 0.1) / o.jawArm
  const CyForce = Q - o.hand
  const parts: string[] = []
  parts.push(mech3CLine(Hx, Hy, Jx, Hy, c31.green, 5))
  parts.push(mech3CCircle(Cx, Hy, 5.5, c31.white, c31.ink, 2.4))
  parts.push(mech3CArrow(Hx, Hy, Hx, Hy + 48, c31.orange, 2.8))
  parts.push(mech3CArrow(Jx, Hy, Jx, Hy - 38, c31.red, 2.8))
  parts.push(mech3CArrow(Cx, Hy, Cx, Hy + 40, c31.teal, 2.6))
  parts.push(mech3CTxt(Hx - 30, Hy + 34, `${o.hand} N`, 12.5, c31.orange, 'end'))
  parts.push(mech3CTxt(Jx + 30, Hy - 32, `Q = ${Q} N`, 12.5, c31.red, 'start'))
  parts.push(mech3CTxt(Cx, Hy + 76, `pin C: ${CyForce} N`, 12.5, c31.tealInk))
  parts.push(mech3CTxt((Hx + Cx) / 2, Hy - 28, '0.10 m', 12, c31.amber))
  parts.push(mech3CTxt(Jx + 10, Hy + 36, `${o.jawArm} m`, 12, c31.amber))
  parts.push(mech3CTxt(Hx, Hy - 10, 'H', 13, c31.ink))
  parts.push(mech3CTxt(Cx - 10, Hy - 10, 'C', 13, c31.ink))
  parts.push(mech3CTxt(Jx + 8, Hy - 10, 'J', 13, c31.ink))
  return mech3CSvg(W, H, o.aria, parts)
}

/* ================================================================== */
/* THE LESSON                                                          */
/* ================================================================== */
export const lessonMech303: Lesson = {
  id: 'mech-frames-and-machines-multi-force-members',
  number: '3.3',
  title: 'Frames and Machines: Multi-force Members',
  concepts: [
    'frame',
    'machine',
    'multi-force member',
    'two-force member',
    'crown hinge',
    'action-reaction at pins',
    'mechanical advantage',
    'pulley force',
  ],
  objectives: [
    'Apply the two-force test to every member of a structure before drawing its free-body diagram, and name the members that fail it as multi-force members',
    'Disassemble a frame at its pins, draw a free-body diagram for each member, and apply Newton\u2019s third law at every pin',
    'Count unknowns against equations for a frame, and explain why an internal hinge adds exactly one equation',
    'Solve a three-hinged frame member by member and compute the bending moment at a point of a multi-force member',
    'Compute the force a frictionless pulley exerts on its pin as the vector sum of the rope tensions, and carry it into the joint equilibrium equations',
    'Analyse simple machines (pliers, a toggle press, a bell crank) and compute the input-output ratio from the geometry of the moment arms',
  ],
  prerequisites: ['mech-trusses-the-method-of-sections'],
  sources: ['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. opening motivation                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Beyond the truss: loads between the pins' },
    {
      kind: 'para',
      text: 'Lessons 3.1 and 3.2 built a beautiful machine: the truss. Straight bars, pinned at their ends, loaded only at the joints — and because of those three facts every bar was a TWO-FORCE member, its two end forces equal, opposite and collinear, so that each bar carried either pure tension or pure compression. The method of joints and the method of sections then turned the whole structure into a sequence of small concurrent-force problems. It is worth pausing on how much the truss assumptions bought: a single number per bar, a single sign per bar, and a joint-by-joint arithmetic that never needed a moment equation at all.',
    },
    {
      kind: 'para',
      text: 'Real structures do not cooperate. A portal frame carries the wind load on the middle of its beam, not at a joint. A pulley bracket holds a pulley whose rope pulls somewhere between the pins. A pair of pliers is pushed at the handles and resists at the jaws — and the pivot is in between. In every one of these a member carries forces at THREE or more points, or a load applied between its pins, and the moment it must sustain at an interior point is no longer zero. Such a member is called a MULTI-FORCE member, and it is the new object of this lesson. The moment machinery of Lesson 2.1 and the third law of Lesson 1.1 now have to be used at every pin, because the joint-by-joint shortcut of the truss no longer suffices.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The one-sentence difference',
      text: 'A truss bar is a two-force member: it carries a single axial force. A frame or machine member is a multi-force member: it carries an axial force, a SHEAR, and a BENDING MOMENT that vary from point to point. Statics can find all three once we draw a free-body diagram for each member and let Newton\u2019s third law pass the pin forces from one body to the next — equal, opposite, and on DIFFERENT bodies.',
    },
    {
      kind: 'para',
      text: 'The plan is short. First we make the two-force test precise and learn to apply it on sight, because every member that passes it collapses to a single unknown and every member that fails it must be drawn as a full rigid body. Second we analyse a FRAME — a structure built of multi-force members that is rigid and at rest — by disassembling it at its pins; the three-hinged frame, with its crown hinge, becomes the lesson\u2019s signature witness and shows a leg carrying 900 N·m of bending. Third we analyse a MACHINE — a frame designed to transmit and modify force, with moving parts — and see that its mechanical advantage is pure geometry. Along the way a pulley bracket and a bent bracket carry the SAME load in two different ways, and the contrast between them is the whole lesson in one picture.',
    },
    /* -------------------------------------------------------------- */
    /* 2. multi-force members defined                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Multi-force members and the two-force test' },
    {
      kind: 'para',
      text: 'We begin with the formal definitions, because everything that follows is an application of them.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Multi-force member and two-force member',
      text: 'A member of a structure is said to be a MULTI-FORCE member if forces act on it at three or more points, or if a load is applied at some point between its pins. A member that is held at exactly two points, by pins or by other members, and that carries no load between those points, is said to be a TWO-FORCE member. Thus a member is a two-force member if and only if the complete list of forces acting on it consists of two forces; otherwise it is a multi-force member. A multi-force member generally carries shear and bending as well as axial force; a straight two-force member carries axial force only.',
    },
    {
      kind: 'para',
      text: 'The definition is deliberately a counting rule, so that it can be applied the instant a structure is inspected. For a bar of a truss the count is two — the pins at its ends — and the bar passes. For the beam of a portal frame with a load in mid-span the count is three — two pins and the load — and it fails. For the handle of a wrench with the hand force at one end, the bolt reaction at the other, and nothing else, the count is two, and the wrench passes (which is why a wrench can be treated as a two-force body when the hand pushes along its length, and a multi-force body when the hand pushes across it). The test is about the FORCES, not the shape: a bent bar with forces at two points only is still a two-force member by the count, and we shall meet exactly that case in the frame below.',
    },
    {
      kind: 'derivation',
      title: 'The two-force member theorem',
      statement: 'Prove that a body held by exactly two forces, with no other loads acting on it, is in equilibrium only when the two forces are equal, opposite, and directed along the line joining their points of application.',
      steps: [
        { label: 'Name the two forces', formula: '\\vec F_1 \\text{ at } A, \\quad \\vec F_2 \\text{ at } B, \\quad \\text{no other loads}', explanation: 'Take moments about $A$. The force $\\vec F_1$ passes through $A$ and has zero arm; only $\\vec F_2$ contributes.' },
        { label: 'Apply the moment equation about A', formula: '\\Sigma M_A = 0 \\;\\Rightarrow\\; d_2 F_2 = 0', explanation: 'Since $F_2$ is not zero, its perpendicular distance $d_2$ from $A$ must be zero: the line of action of $\\vec F_2$ passes THROUGH $A$.' },
        { label: 'Apply the moment equation about B', formula: '\\Sigma M_B = 0 \\;\\Rightarrow\\; d_1 F_1 = 0', explanation: 'By the same argument the line of action of $\\vec F_1$ passes through $B$. Both forces therefore lie on the line $AB$ — they are collinear.' },
        { label: 'Apply the force equation', formula: '\\Sigma \\vec F = \\vec F_1 + \\vec F_2 = \\vec 0', explanation: 'Two collinear forces that sum to zero are equal in magnitude and opposite in sense: the member is in pure tension or pure compression along $AB$.' },
      ],
      result: 'Thus a two-force member in equilibrium carries two forces that are equal, opposite and collinear along the line joining the two points of application: a straight two-force member carries a single axial force, $F$, in tension or compression, and that single number is the only unknown it contributes to any joint it touches.',
    },
    {
      kind: 'para',
      text: 'The theorem is the engine behind the counting rule. When a member passes the test, the two forces it exerts on its neighbours are known in DIRECTION (along the line joining the pins) and only the magnitude is unknown; when a member fails the test, each pin force on it has two unknown components and a moment equation becomes necessary. The practical discipline is therefore a two-pass inspection: walk around the structure once, labelling every member \u201ctwo-force\u201d or \u201cmulti-force\u201d; only then start drawing free-body diagrams, choosing the bodies with the fewest unknowns first.',
    },
    {
      kind: 'list',
      items: [
        'Two-force members you will meet below: the tie $AC$ of the pulley bracket (pin at $A$, pin at $C$, nothing between) and its strut $BC$; both bars of the two-member frame of section 7; the link $BC$ of the toggle press.',
        'Multi-force members you will meet below: the halves of the three-hinged frame the moment a load sits on one of them (two pins plus a load); the bent bracket (a pin, a roller and a load — three points); the handle of the toggle press (a pin, a hand force, a link force — three points); the pulley itself (two rope tensions and the pin force — three points).',
        'A boundary case worth naming: a BENT bar with forces at two points only. It passes the count, its two end forces are collinear along the line joining the pins, yet the member bends wherever its own axis leaves that line. The two-force theorem constrains the END FORCES; it does not say the member is straight.',
      ],
    },
    {
      kind: 'figure',
      caption: 'The left half of the three-hinged frame of the next section as a FREE BODY, cut at the mid-height point (0, 2) of its leg. The pin force A = (−450, −600) N acts at the bottom and the crown-hinge force C = (450, 600) N at the top. The piece below the cut carries the pin force alone, so the cut must transmit an internal force of (450, 600) N — 600 N axial up the leg and 450 N shear across it — AND a couple of 900 N·m. This is the multi-force member\u2019s signature: a force and a couple at every cut, where a truss bar has a force alone.',
      svg: mech3CHalf({ aria: 'Free-body diagram of the left half of a portal frame: a vertical leg from A at the origin to a knee four metres up and a horizontal beam to the crown hinge C three metres across. The pin force at A is minus 450 and minus 600 newtons; the hinge force at C is 450 and 600 newtons; a cut at two metres up the leg shows an internal force of 450 and 600 newtons and a couple of 900 newton metres.' }),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Test first, draw second',
      text: 'The costliest habit in frame analysis is drawing every pin force as two unknown components at every member before testing for two-force status. A straight member pinned at both ends with nothing in between contributes ONE unknown, not two, and treating it as two wastes an equation and usually spoils the moment balance. Apply the test to every member first; write \u201c2F\u201d beside the ones that pass and \u201cMF\u201d beside the ones that fail; then draw.',
    },
    /* -------------------------------------------------------------- */
    /* 3. the frame method                                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The frame method: disassemble, then apply the third law' },
    {
      kind: 'para',
      text: 'A FRAME is a structure built of members that may be multi-force members; it is rigid and it is at rest, so every part of it satisfies the rigid-body equilibrium equations of Lesson 2.1. The method of analysis is a direct consequence of that fact: DISASSEMBLE the frame at its pins, draw a free-body diagram for each member (or for each convenient group of members), and write the equilibrium equations for each free body. At every pin that connected two members, Newton\u2019s third law supplies the pair of forces: the force the pin of member 1 exerts on member 2 is equal and opposite to the force member 2 exerts on member 1, and the two forces act on DIFFERENT bodies. This is the cashing-in of Lesson 1.1\u2019s law — the action-reaction pair that the truss method used implicitly, now used explicitly on every pin.',
    },
    {
      kind: 'para',
      text: 'Because the members of a frame may carry loads between their pins, each free body generally needs all three equations — two force balances and a moment balance — and the unknowns accumulate quickly. The accountant\u2019s question must be asked before any algebra: how many unknowns, and how many independent equations? A single rigid body in the plane supplies three equations. Two pins on one rigid body supply four unknown reaction components — one too many, the indeterminate case of Lesson 2.1. A frame made of TWO members joined by an internal hinge supplies six equations (three per member) against four reaction components plus two hinge components — six unknowns. The hinge ADDS one equation net, because the condition that the moment about the hinge vanishes for either half is one more equation than the two hinge components cost. That is why the three-hinged frame is determinate, and why a two-hinged frame is not.',
    },
    {
      kind: 'derivation',
      title: 'Why an internal hinge adds exactly one equation',
      statement: 'Show that a plane frame of $n$ rigid members held by pins with $r$ reaction components in total and $h$ internal pin connections is statically determinate when $3n = r + 2h$, and deduce the role of the hinge.',
      steps: [
        { label: 'Count the equations', formula: '\\text{equations} = 3n', explanation: 'Each of the $n$ members is a rigid body in equilibrium with three independent planar equations: $\\Sigma F_x = 0$, $\\Sigma F_y = 0$, $\\Sigma M = 0$.' },
        { label: 'Count the unknowns', formula: '\\text{unknowns} = r + 2h', explanation: 'The supports contribute $r$ reaction components (a pin 2, a roller 1, a fixed support 3); each internal pin contributes two force components, one pair per connected member with the third law already applied.' },
        { label: 'Set the ledger equal', formula: '3n = r + 2h \\quad \\text{(determinate)}', explanation: 'Equal counts mean the unknowns can be found from statics alone; more unknowns mean indeterminate; fewer mean a mechanism.' },
        { label: 'Read the two-member frame', formula: 'n = 2: \\quad 6 = r + 2h', explanation: 'With two pin supports ($r = 4$) and one internal hinge ($h = 1$) the ledger closes exactly: $6 = 4 + 2$. Remove the hinge and the two members become one rigid body with $n = 1$, $r = 4$: $3 < 4$, indeterminate to the first degree.' },
      ],
      result: 'Thus an internal hinge in a frame adds two unknown force components and three new equations (the second member\u2019s equilibrium), for a net gain of one equation — which is exactly what is needed to make a frame with two pin supports determinate: the condition $\\Sigma M_C = 0$ for either half about the hinge is the extra equation.',
    },
    {
      kind: 'para',
      text: 'The frame method, written as a procedure, has four moves. (1) Identify the two-force members by the test of the previous section and mark their forces as single unknowns along the lines joining their pins. (2) Choose a first body — a member, or the whole frame — with no more than three unknowns; often the whole frame is the right first body, because the internal pin forces do not appear on it and the external reactions can be found directly. (3) Move to a member that contains an internal hinge, write its moment equation ABOUT the hinge so that the hinge force drops out, and solve for the remaining unknown. (4) Pass every pin force to the neighbouring member with its sign reversed, and check the final member with an unused equation — a receipt that the whole analysis is consistent. The three-hinged frame below runs through all four moves with exact integers.',
    },
    /* -------------------------------------------------------------- */
    /* 4. the three-hinged frame witness                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The three-hinged frame: the signature witness' },
    {
      kind: 'para',
      text: 'Consider a portal frame with vertical legs 4 m high at $x = 0$ and $x = 6$, a horizontal beam at the height $y = 4$, and a hinge at the crown $C = (3, 4)$. The feet are pins at $A = (0, 0)$ and $B = (6, 0)$. A horizontal load of 900 N acts at $C$ in the $+x$ direction, applied to the RIGHT half. Every number in the problem is an integer by design, and the ledger reads: two members, six equations; two pins, four reaction components; one hinge, two components; $6 = 4 + 2$. The frame is determinate, and the extra equation is the crown-hinge condition.',
    },
    {
      kind: 'figure',
      caption: 'The three-hinged frame: a portal 6 m wide and 4 m high with pins at A and B and a crown hinge at C = (3, 4), carrying a 900 N horizontal load at C. Split at the crown hinge and take moments about A for the left half and about B for the right half: the hinge force on the left half comes out as C = (450, 600) N and the reactions as A = (−450, −600) N and B = (−450, 600) N. The crown hinge is drawn in red because it is the structure\u2019s extra equation.',
      svg: mech3CFrame({ aria: 'A portal frame six metres wide and four metres high with pinned feet A and B and a crown hinge C at mid-span; a 900 newton horizontal load acts at C; reactions at A are minus 450 and minus 600 newtons and at B minus 450 and plus 600 newtons.' }),
    },
    {
      kind: 'para',
      text: 'Split the frame at the crown hinge. The left half carries the pin reaction $(A_x, A_y)$ at $A$ and the force $(C_x, C_y)$ that the right half exerts on it through the hinge; the right half carries the reaction $(B_x, B_y)$, the force $(−C_x, −C_y)$ that the left half exerts back — the third law — and the 900 N load. Taking moments about $A$ for the left half kills $A_x$ and $A_y$, leaving one equation in the two hinge components; taking moments about $B$ for the right half kills $B_x$ and $B_y$, leaving a second. Two equations, two unknowns, and the geometry does the rest: the hinge at $(3, 4)$ gives the moment arms 3 m horizontally and 4 m vertically about either foot.',
    },
    {
      kind: 'equation',
      latex: '\\Sigma M_A^{\\text{left}} = 3 C_y - 4 C_x = 0, \\qquad \\Sigma M_B^{\\text{right}} = 3 C_y + 4 C_x - 3600 = 0 \\tag{1}',
      note: 'The two crown-hinge equations. The left half has no load, so its hinge force must point along $AC$; the right half supplies the second equation. $3600 = 4 \\times 900$ is the moment of the load about $B$.',
    },
    {
      kind: 'para',
      text: 'From the first equation $C_y = \\tfrac{4}{3} C_x$; substituting into the second, $4 C_x + 4 C_x = 3600$, so $C_x = 450$ N and $C_y = 600$ N. The left half\u2019s force balance then gives $A = (−450, −600)$ N, and the right half\u2019s gives $B = (−450, 600)$ N — note that $B_x = C_x − 900 = −450$, because the load enters the right half\u2019s horizontal balance directly. Three receipts close the books: $\\Sigma F_x = −450 + 900 − 450 = 0$; $\\Sigma F_y = −600 + 600 = 0$; $\\Sigma M_A = 6 \\times 600 − 4 \\times 900 = 0$.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The crown-hinge condition',
      text: 'For a frame with an internal hinge at $C$, the moment of ALL forces acting on either half about $C$ is zero: $\\Sigma M_C^{\\text{left}} = 0$ and $\\Sigma M_C^{\\text{right}} = 0$. Each is a consequence of that half\u2019s equilibrium, and either one may be used as the extra equation that makes a two-pin frame determinate. Written about a SUPPORT pin instead — $\\Sigma M_A$ for the left half — the same condition reads $3 C_y − 4 C_x = 0$ here, and says that the hinge force on an unloaded half points along the line from the support to the hinge.',
    },
    {
      kind: 'para',
      text: 'Now the moment that a truss could never have. The left half carries only two forces — the pin at $A$ and the hinge at $C$ — so by the counting rule it is a two-force member, and indeed $A = (−450, −600)$ and $C = (450, 600)$ are equal, opposite and collinear along the line $AC$ (the ratio $3 : 4$). But the member is BENT: its own axis runs up the leg and along the beam, and leaves the line $AC$ everywhere between the pins. Cut the leg at its mid-height point $(0, 2)$ and consider the piece below the cut. It carries the pin force alone, so the cut must transmit an internal force of $(450, 600)$ N — 600 N of axial compression up the leg and 450 N of shear across it — together with a COUPLE equal to the moment of the pin force about the cut, $|{-2 \\times (-450)}| = 900$ N·m. At the knee $(0, 4)$ the couple has grown to $4 \\times 450 = 1800$ N·m, and the same 1800 N·m is read from the beam side as $3 \\times 600$. A straight bar from $A$ to $C$ would have carried $|A| = 750$ N of pure axial force and ZERO moment at every interior point. The 900 N·m is the whole difference between a frame and a truss.',
    },
    {
      kind: 'example',
      title: 'The three-hinged frame: A(0,0) and B(6,0) pins, crown hinge C(3,4), a 900 N horizontal load at C on the right half. Find the hinge force, the reactions, and the bending moment in the left leg at (0, 2).',
      steps: [
        'Sol. Test the members first: the left half has forces at two points only ($A$ and $C$) — a two-force member by the count; the right half has $B$, $C$ and the load — three points, a multi-force member. So the hinge force on the left half must point along $AC$.',
        'Take moments about $A$ for the left half: $3 C_y − 4 C_x = 0$, so $C_y = \\tfrac{4}{3} C_x$ — the direction $(3, 4)$ of the line $AC$, as the two-force test promised.',
        'Take moments about $B$ for the right half, where the hinge force is $(−C_x, −C_y)$ and the 900 N load acts at $C$: $3 C_y + 4 C_x − 4 \\times 900 = 0$.',
        'Substitute: $4 C_x + 4 C_x = 3600$, hence $C_x = 450$ N and $C_y = 600$ N.',
        'Now the left half\u2019s force balance: $A_x + 450 = 0$ and $A_y + 600 = 0$, so $A = (−450, −600)$ N; the right half\u2019s: $B_x − 450 + 900 = 0$ and $B_y − 600 = 0$, so $B = (−450, 600)$ N.',
        'Check the whole frame: $\\Sigma F_x = −450 + 900 − 450 = 0$, $\\Sigma F_y = −600 + 600 = 0$, $\\Sigma M_A = 6 \\times 600 − 4 \\times 900 = 0$.',
        'Hence the moment at the cut $(0, 2)$ in the left leg is the moment of the pin force about the cut: $M = |{-2 \\times (-450)}| = 900$ N·m, with 600 N axial and 450 N shear across the leg — a multi-force member\u2019s signature.',
      ],
      answer: '$C = (450, 600)$ N, $A = (−450, −600)$ N, $B = (−450, 600)$ N; $M_{(0,2)} = 900$ N·m (1800 N·m at the knee)',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Frames that are not rigid without their supports',
      text: 'Detach the portal frame from its pins and it collapses: two halves joined by one hinge have four degrees of freedom as a mechanism, and only the supports remove them. Such a frame is rigid ONLY WITH its supports, and the honest way to say it is the ledger $3n = r + 2h$: with $n = 2$, $h = 1$ the frame needs $r = 4$ reaction components, which is exactly what two pins supply. A triangle, by contrast, is rigid on its own ($n = 1$ after the joints are made rigid) and needs only $r = 3$. Counting unknowns against equations is not a formality; it tells you whether the structure can stand at all.',
    },
    /* -------------------------------------------------------------- */
    /* 5. the pulley bracket                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The pulley bracket: two two-force members and a rope' },
    {
      kind: 'para',
      text: 'The next witness shows how much the two-force test buys when a frame also contains a pulley. A bracket is pinned to a wall at $A = (0, 0.6)$ and at $B = (0, 0)$; a horizontal tie $AC$ runs from $A$ to the pulley pin at $C = (0.8, 0.6)$, and a strut $BC$ runs from $B$ to the same pin. A rope passes over the frictionless pulley at $C$; one side hangs vertically and the other leaves the pulley horizontally toward $+x$, away from the wall. The rope tension is the same on both sides — the pulley law of Lesson 1.1, true for a frictionless pulley in equilibrium — and here it is 600 N.',
    },
    {
      kind: 'para',
      text: 'Start with the pulley, treated as a body. Two rope tensions act on it, 600 N down along the hanging side and 600 N along $+x$ on the horizontal side, and the pin at $C$ supplies a third force. The pulley is therefore a three-force body, and the pin force must be the negative of the rope resultant. The rope resultant is the VECTOR SUM of the two tensions, $(600, −600)$ N, of magnitude $600\\sqrt{2} = 848.528137$ N, directed at $45°$ below the horizontal. By the third law the pulley pushes its pin — the bracket joint $C$ — with exactly that force. The pulley\u2019s contribution to the bracket is not \u201c600 N\u201d but a 600√2 N force at $45°$, and any analysis that forgets the horizontal component will not close.',
    },
    {
      kind: 'figure',
      caption: 'The pulley bracket. The tie AC (green) and the strut BC (teal) are both two-force members — pinned at each end with nothing between — so each acts along the line joining its pins. The rope exerts (600, −600) N on the pulley pin: a resultant of 600√2 = 848.528137 N at 45°. Joint C then gives F_BC = −1000 N (compression) and F_AC = +1400 N (tension), and the wall reactions follow: A = (−1400, 0) N, B = (800, 600) N.',
      svg: mech3CPulley({ aria: 'A bracket on a wall: pin A high, pin B low, tie AC horizontal to a pulley pin C, strut BC diagonal; a rope over the pulley pulls 600 newtons down and 600 newtons to the right, resultant 848.528137 newtons at 45 degrees; the strut carries 1000 newtons of compression and the tie 1400 newtons of tension.' }),
    },
    {
      kind: 'para',
      text: 'Now test the members. The tie $AC$ is pinned at $A$ and at $C$ with no load between: a two-force member, horizontal, so its force on the joint $C$ is $(−F_{AC}, 0)$ — one unknown. The strut $BC$ is pinned at $B$ and at $C$ with no load between: a two-force member along $BC$, whose length is $\\sqrt{0.8^2 + 0.6^2} = 1.0$ m — a 3-4-5 triangle in disguise — so its force on the joint is $F_{BC}\\,(−0.8, −0.6)$, again one unknown. The joint $C$ is a particle under three forces: the tie, the strut, and the pulley\u2019s $(600, −600)$ N. Two equations, two unknowns, and the vertical equation is already free of the tie because the tie is horizontal.',
    },
    {
      kind: 'equation',
      latex: '\\Sigma F_y: \\; -0.6\\, F_{BC} - 600 = 0 \\;\\Rightarrow\\; F_{BC} = -1000 \\text{ N (C)}, \\qquad \\Sigma F_x: \\; -F_{AC} + 800 + 600 = 0 \\;\\Rightarrow\\; F_{AC} = +1400 \\text{ N (T)} \\tag{2}',
      note: 'The joint equations. The strut\u2019s horizontal push on the joint is $-0.8 \\times (-1000) = +800$ N; the rope adds its own $+600$ N; the tie must pull back with 1400 N. The 600 N in the first equation is the rope\u2019s VERTICAL component — the hanging side.',
    },
    {
      kind: 'para',
      text: 'The strut carries 1000 N of compression and the tie 1400 N of tension. The reactions at the wall follow from the third law applied to each member\u2019s other end: the tie pulls the wall at $A$ toward $+x$ with 1400 N, so $A = (−1400, 0)$ N; the strut pushes the wall at $B$ along its own direction, $B = 1000\\,(0.8, 0.6) = (800, 600)$ N. The receipts close: $\\Sigma F_x = −1400 + 800 + 600 = 0$ and $\\Sigma F_y = 600 − 600 = 0$, and the whole bracket has zero moment about $B$: $0.6 \\times 1400 − 0.6 \\times 600 − 0.8 \\times 600 = 840 − 360 − 480 = 0$. Both straight members carry pure axial force; neither bends; the frame has routed an 848.528137 N oblique load through two straight bars without a single bending moment.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The pulley force is the vector sum — both components',
      text: 'The commonest slip in pulley problems is to carry only the hanging tension into the bracket, as if the rope\u2019s other side did not exist. Do that here and the horizontal equation reads $−F_{AC} + 800 = 0$, giving $F_{AC} = 800$ N — but then the joint carries a residual of 600 N in the $+x$ direction and is NOT in equilibrium. The pulley is a three-force body; its pin feels the resultant of BOTH tensions, 600√2 N at 45°, and that resultant — both components — is what the joint must balance. When the two rope sides are parallel the resultant is a simple sum (both sides vertical give $2T$ straight down); when they are at right angles it is $T\\sqrt{2}$; in general it is the diagonal of the tension rectangle.',
    },
    {
      kind: 'example',
      title: 'The pulley bracket: A(0, 0.6) and B(0, 0) pins on a wall, tie AC and strut BC meeting at the pulley pin C(0.8, 0.6); a 600 N rope hangs vertically on one side and leaves horizontally on the other. Find the member forces and the wall reactions.',
      steps: [
        'Sol. Pulley first: a frictionless pulley has equal tensions on both sides, 600 N; the two sides pull the pulley $(0, −600)$ N and $(600, 0)$ N, so the pin force on the pulley is their negative and the pulley pushes the joint $C$ with $(600, −600)$ N — magnitude $600\\sqrt{2} = 848.528137$ N at $45°$.',
        'Test the members: $AC$ is pinned at both ends with nothing between — two-force, horizontal; $BC$ is pinned at both ends with nothing between — two-force along $BC$, with $|BC| = \\sqrt{0.64 + 0.36} = 1.0$ m and direction cosines $(0.8, 0.6)$.',
        'Draw the joint $C$ as a particle with three forces: the tie $(−F_{AC}, 0)$, the strut $F_{BC}(−0.8, −0.6)$, the pulley $(600, −600)$.',
        'Now, $\\Sigma F_y = 0$: $−0.6 F_{BC} − 600 = 0$, so $F_{BC} = −1000$ N — negative, so the strut is in COMPRESSION, pushing the joint up and to the right with $(800, 600)$ N.',
        'So, $\\Sigma F_x = 0$: $−F_{AC} + 800 + 600 = 0$, so $F_{AC} = +1400$ N — tension; the tie pulls the joint back toward the wall.',
        'Check the reactions by the third law: $A = (−1400, 0)$ N, $B = (800, 600)$ N; the whole bracket closes with $\\Sigma F = (−1400 + 800 + 600, \\; 600 − 600) = (0, 0)$ and $\\Sigma M_B = 840 − 360 − 480 = 0$.',
        'Hence $F_{BC} = 1000$ N (C), $F_{AC} = 1400$ N (T), $A = (−1400, 0)$ N, $B = (800, 600)$ N — and neither straight member bends.',
      ],
      answer: '$F_{BC} = -1000$ N (C), $F_{AC} = +1400$ N (T), $A = (-1400, 0)$ N, $B = (800, 600)$ N; the pulley pin carries $600\\sqrt{2} = 848.528137$ N',
    },
    /* -------------------------------------------------------------- */
    /* 6. the bent bracket contrast                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The bent bracket: the same load, one multi-force member' },
    {
      kind: 'para',
      text: 'Remove the strut and the pulley\u2019s frame and the lesson\u2019s core insight appears. Replace the bracket by a single BENT member that runs from a roller at $B = (0, 0)$ up to a pin at $A = (0, 0.6)$ and then horizontally to $C = (0.8, 0.6)$, and hang the SAME load at $C$ — the pulley\u2019s $(600, −600)$ N. The member now has forces at three points: the roller at $B$, the pin at $A$, and the load at $C$. It is a multi-force member by the count, and it must be drawn as one rigid body with all three forces on it.',
    },
    {
      kind: 'figure',
      caption: 'The bent bracket: the SAME (600, −600) N load applied to one bent member B → A → C, held by a roller at B (horizontal reaction) and a pin at A. Taking moments about A gives Bx = 800 N; the force balances give Ax = −1400 N and Ay = 600 N; and the member must resist a couple of 0.8 × 600 = 480 N·m at the corner A. The two-force bracket of the previous figure carried this load axially; the bent member must bend.',
      svg: mech3CBent({ aria: 'A bent bracket on a wall: a roller at the bottom B, a pin at A above it, a horizontal arm to C; a load of 600 newtons right and 600 newtons down at C; reactions at A minus 1400 and 600 newtons and at B 800 newtons; a couple of 480 newton metres at the corner.' }),
    },
    {
      kind: 'para',
      text: 'Take moments about $A$: the pin forces drop out, the roller force $B_x$ acts 0.6 m below $A$, and the load\u2019s vertical component acts 0.8 m to the right of $A$ (its horizontal component passes through $A$\u2019s height and has zero arm). So $0.6 B_x − 0.8 \\times 600 = 0$ and $B_x = 800$ N — the roller pushes the member away from the wall. The horizontal balance gives $B_x + A_x + 600 = 0$, so $A_x = −1400$ N; the vertical balance gives $A_y = 600$ N. And the design moment at the corner $A$ is the moment of the load about $A$, $0.8 \\times 600 = 480$ N·m, falling linearly to 240 N·m half-way down the leg at $(0, 0.3)$ and to zero at the roller. The member bends everywhere between the load and the roller, and most at the corner.',
    },
    {
      kind: 'para',
      text: 'Compare the two structures. Same load, same point of application, same wall. The two-force bracket routed the load through two straight bars — 1400 N of tension in the tie, 1000 N of compression in the strut, zero bending anywhere. The bent bracket needs a 480 N·m couple at its corner and a bending diagram along its leg, because a single member cannot carry a force at three points by axial action alone. A designer chooses between the two by asking which is cheaper: an extra bar, or a member strong enough in bending. The statics is the same in both cases; the DIFFERENCE is entirely in whether the members pass the two-force test.',
    },
    {
      kind: 'example',
      title: 'The bent bracket: one member B(0,0) → A(0,0.6) → C(0.8,0.6), a roller at B against the wall and a pin at A, with the load (600, −600) N at C. Find the reactions and the design moment at A.',
      steps: [
        'Sol. One member, three forces — a multi-force member; draw the whole thing as one free body with $B_x$ horizontal (roller), $(A_x, A_y)$ at the pin, and the load at $C$.',
        'Take moments about $A$: $0.6 B_x − 0.8 \\times 600 + 0 \\times 600 = 0$ — the horizontal component of the load has zero arm about $A$ because it acts at $A$\u2019s height.',
        'So, $B_x = 480 / 0.6 = 800$ N, pushing the member away from the wall.',
        'Now, $\\Sigma F_x = 0$: $800 + A_x + 600 = 0$, so $A_x = −1400$ N; $\\Sigma F_y = 0$: $A_y − 600 = 0$, so $A_y = 600$ N.',
        'Check with $\\Sigma M_B$: $0.6 \\times 1400 − 0.6 \\times 600 − 0.8 \\times 600 = 840 − 360 − 480 = 0$.',
        'Hence the design moment at the corner is the moment of the load about $A$: $M_A = 0.8 \\times 600 = 480$ N·m — with 240 N·m at $(0, 0.3)$ and zero at the roller.',
      ],
      answer: '$B_x = 800$ N, $A = (-1400, 600)$ N, $M_A = 480$ N·m at the corner',
    },
    /* -------------------------------------------------------------- */
    /* 7. frames that are really trusses                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Frames that turn out to be trusses' },
    {
      kind: 'para',
      text: 'The two-force test also tells you when a structure dressed as a frame is really a truss. Take two straight members from $A = (0, 0)$ and $B = (6, 0)$ to a common pin at $C = (3, 4)$, pin the feet, and hang 1000 N at $C$. Each member is pinned at both ends with nothing between, so each is a two-force member along its own length — direction cosines $(∓3/5, 4/5)$ from $C$ toward the feet — and the joint $C$ is a particle with three forces. By symmetry the two member forces are equal; the vertical balance reads $-2 \\times \\tfrac{4}{5} F − 1000 = 0$, so $F = −625$ N in each member: compression, as the load squeezes the A-frame. The reactions follow from the third law, $A = (375, 500)$ N and $B = (−375, 500)$ N, and the receipts close: $\\Sigma F_y = 500 + 500 − 1000 = 0$ and $\\Sigma M_A = 6 \\times 500 − 3 \\times 1000 = 0$. The method of joints of Lesson 3.1 was never anything but the frame method applied to a structure whose every member passes the two-force test; the frame method is the general case, and the joint method is its special case.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'A test worth doing twice',
      text: 'Apply the two-force test BEFORE drawing any free-body diagram, and apply it again AFTER the loads are known: a member that would be two-force under one loading may be a multi-force member under another. The left half of the portal frame was a two-force member (bent, but two forces) under the load at the crown; move that load onto the leg and the same member becomes a three-force body with a different hinge force. The classification belongs to the member UNDER A GIVEN LOADING, not to the member once and for all.',
    },
    /* -------------------------------------------------------------- */
    /* 8. machines                                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Machines: frames designed to change force' },
    {
      kind: 'para',
      text: 'A MACHINE is a frame that is designed to transmit and modify force — and, unlike the structures above, its parts are meant to MOVE. The handle turns, the slider travels, the jaws close. Statics still applies at every instant, because we analyse the machine HELD at one position: the same disassembly, the same third-law pairs at the pins, the same equilibrium equations. What changes is the question: not \u201cwhat does each member carry?\u201d but \u201cwhat is the ratio of the output force to the input force?\u201d That ratio is the MECHANICAL ADVANTAGE, and — this is the honest lesson of the toggle press — it is fixed by geometry alone.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Machine and mechanical advantage',
      text: 'A machine is said to be a frame that is designed to transmit and modify a force, with parts intended to move relative to one another. Its mechanical advantage at a given position is the ratio of the magnitude of the output force $Q$ it exerts to the magnitude of the input force $P$ supplied to it, $MA = Q / P$. For a machine in equilibrium the ratio follows from the moment arms: $MA = Q/P = (\\text{arm of } P) / (\\text{arm of } Q)$ about the pivot of a lever, and more generally from the equilibrium equations of its members. A machine transmits force; a frame carries it.',
    },
    {
      kind: 'para',
      text: 'The pliers are the simplest machine with a bent member. Two levers cross at a pivot $C$; the hand squeezes the handles with 50 N at a distance of 0.10 m from the pivot, and the jaws grip a nail at a distance of 0.02 m. Each lever is a three-force body — hand, pivot, jaw — so the two-force test fails for both, and each is drawn as a rigid body. Taking moments about the pivot for one lever, $50 \\times 0.10 = Q \\times 0.02$, so $Q = 250$ N: the mechanical advantage is $0.10 / 0.02 = 5$. The pivot itself carries the vector sum of the hand force and the jaw force on that lever, $250 − 50 = 200$ N, and the lever carries a bending moment that rises from zero at the jaw to a maximum at the pivot — a multi-force member in the fullest sense.',
    },
    {
      kind: 'para',
      text: 'The toggle press shows the other side of the coin. A handle $AB$ of length 0.5 m is pinned at $A$; the hand pushes at $B$ with $P = 100$ N perpendicular to the handle; a link $BC$, also 0.5 m long and perpendicular to the handle, carries the motion to a slider that moves horizontally along $+x$. The handle is a three-force body (pin, hand, link); the link is a two-force member; the slider is a three-force body (link, guide, workpiece). Because the link is perpendicular to the handle, the two moment arms about $A$ are EQUAL, $0.5 = 0.5$, and the handle\u2019s moment balance gives $F_{\\text{link}} \\times 0.5 = 100 \\times 0.5$, so $F_{\\text{link}} = 100$ N — no gain at all. The link is a 3-4-5 member, so the force it delivers to the slider has components $0.8 \\times 100 = 80$ N along the slide and $0.6 \\times 100 = 60$ N across it; the guide takes the 60 N and the workpiece feels $Q = 80$ N. A mechanical advantage of $0.8$: an honest DISadvantage at this wide-open geometry.',
    },
    {
      kind: 'figure',
      caption: 'Two machines. Left: the pliers — a 50 N hand force at 0.10 m from the pivot balances a 250 N jaw force at 0.02 m; ratio 5. Right: the toggle press — the handle AB and the link BC are both 0.5 m and perpendicular, so the hand\u2019s 100 N passes through the link unchanged; the 3-4-5 link delivers 80 N along the slide and 60 N across it, which the guide takes. The press\u2019s famous gain appears only when the handle and link close up toward a straight line.',
      svg: mech3CMachines({ aria: 'Left: pliers with a pivot, handles 0.10 metres long pushed with 50 newtons and jaws 0.02 metres long resisting with 250 newtons. Right: a toggle press with a 0.5 metre handle pinned at A, a perpendicular 0.5 metre link to a slider; 100 newtons in, 80 newtons along the slide, 60 newtons taken by the guide.' }),
    },
    {
      kind: 'para',
      text: 'Why is a toggle press called a press, then? Because the ratio depends on the GEOMETRY, and the geometry changes as the handle swings. Write the angle between the handle and the link as $\\theta$: the link\u2019s moment arm about $A$ is $0.5 \\sin\\theta$, which equals the hand\u2019s arm only at $\\theta = 90°$. As the handle closes and $\\theta$ approaches zero — handle and link nearly in line, the singular geometry near the end of the stroke — the link\u2019s arm shrinks, and for the SAME 100 N hand force the link force grows without bound: $F_{\\text{link}} = 100 \\times 0.5 / (0.5 \\sin\\theta) = 100 / \\sin\\theta$. That is the toggle: the gain lives near the singular position, where the arms nearly vanish, and at the open position of our witness it is simply not there. A machine\u2019s ratio is geometry, not magic — and the same geometry that gives the gain also decides how far the slider moves for a given handle travel.',
    },
    {
      kind: 'derivation',
      title: 'The lever ratio of a machine',
      statement: 'For a lever pivoted at $C$ with an input force $P$ perpendicular to the lever at distance $a$ and an output force $Q$ perpendicular to it at distance $b$ on the other side, derive the mechanical advantage from equilibrium.',
      steps: [
        { label: 'Draw the lever as a three-force body', formula: '\\vec P \\text{ at } A, \\quad \\vec Q \\text{ at } B, \\quad \\vec R \\text{ at the pivot } C', explanation: 'The lever fails the two-force test (three forces), so it is drawn as a rigid body with the pivot reaction $\\vec R$ unknown in both components.' },
        { label: 'Take moments about the pivot', formula: '\\Sigma M_C = P a - Q b = 0', explanation: 'The pivot force has zero arm about $C$ and disappears; only the two applied forces remain.' },
        { label: 'Solve for the ratio', formula: '\\frac{Q}{P} = \\frac{a}{b}', explanation: 'The mechanical advantage is the ratio of the moment arms — a pure geometry statement, independent of the forces themselves.' },
        { label: 'Recover the pivot force', formula: '\\vec R = -(\\vec P + \\vec Q)', explanation: 'The force balance gives the pivot force as the negative vector sum; for the pliers $R = 250 - 50 = 200$ N along the jaw direction.' },
      ],
      result: 'Thus $Q / P = a / b$: a machine built on a lever multiplies force by the ratio of the arm of the input to the arm of the output, and the pivot carries the vector sum of the two. For the pliers $a/b = 0.10/0.02 = 5$; for the toggle press at $90°$ the ratio is $0.8$, and only the closing geometry raises it.',
    },
    {
      kind: 'example',
      title: 'Machines: (a) pliers with a 0.10 m handle arm and a 0.02 m jaw arm squeezed with 50 N; (b) the toggle press with handle AB and link BC both 0.5 m and perpendicular, P = 100 N at B. Find the output force of each and the reactions at the pivot, the guide and the pin.',
      steps: [
        'Sol. (a) Each lever of the pliers has three forces — hand, pivot, jaw — so it is a multi-force member; take moments about the pivot $C$ so that the pivot force drops out.',
        'Now, $50 \\times 0.10 = Q \\times 0.02$, so $Q = 250$ N; the mechanical advantage is $0.10/0.02 = 5$.',
        'The pivot carries $\\vec R = -(\\vec P + \\vec Q)$ on that lever, which along the jaw direction is $250 − 50 = 200$ N.',
        '(b) The handle $AB$: three forces (pin $A$, hand at $B$, link at $B$) — multi-force; the link $BC$: two pins, nothing between — two-force along $BC$. Take moments about $A$: the hand\u2019s arm is 0.5 m; the link is perpendicular to the handle, so its arm about $A$ is also 0.5 m.',
        'So, $F_{\\text{link}} \\times 0.5 = 100 \\times 0.5$ and $F_{\\text{link}} = 100$ N — the hand force passes through unchanged at this geometry.',
        'The slider: the link pushes along $BC$ with direction cosines $(0.8, 0.6)$; the slide takes $Q = 0.8 \\times 100 = 80$ N and the guide takes $N = 0.6 \\times 100 = 60$ N across it.',
        'Check the slider: $(80, −60) + (0, 60) + (−80, 0) = (0, 0)$.',
        'Hence the pliers deliver $Q = 250$ N (ratio 5) and the press $Q = 80$ N (ratio 0.8) with guide reaction 60 N — the ratio is geometry, not magic.',
      ],
      answer: '(a) $Q = 250$ N, ratio 5, pivot force 200 N; (b) $F_{\\text{link}} = 100$ N, $Q = 80$ N, $N = 60$ N',
    },
    /* -------------------------------------------------------------- */
    /* 9. the witness census                                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The witness census' },
    {
      kind: 'para',
      text: 'Every structure of this lesson has been solved twice — by the prose and by an independent exact-arithmetic check — and the results agree to the last digit. The table collects them so that the pattern can be read at a glance: the frame\u2019s integer reactions, the pulley bracket\u2019s axial members against the bent bracket\u2019s couple, the truss in disguise, and the two machines. Numbers in the same row are the SAME load carried by DIFFERENT structures; read across the rows and the lesson\u2019s claim is visible without a single equation.',
    },
    {
      kind: 'table',
      caption: 'The witness census — every value recomputed by exact rational equilibrium (ΣFx, ΣFy, ΣM) before the prose was written',
      head: ['Structure', 'Load', 'Hinge or joint force', 'Reactions', 'Member forces / moments'],
      rows: [
        ['Three-hinged portal frame, 900 N (+x) at C', '$(900, 0)$ N at $(3, 4)$', '$C = (450, 600)$ N', '$A = (−450, −600)$ N, $B = (−450, 600)$ N', 'left leg: 900 N·m at $(0, 2)$, 1800 N·m at the knee'],
        ['Pulley bracket, 600 N rope at 90°', '$600\\sqrt{2} = 848.528137$ N at $45°$', '$F_{BC} = −1000$ N (C)', '$A = (−1400, 0)$ N, $B = (800, 600)$ N', '$F_{AC} = +1400$ N (T); no bending in either bar'],
        ['Bent bracket, the SAME load', '$(600, −600)$ N at $C$', '— (one member)', '$B_x = 800$ N, $A = (−1400, 600)$ N', 'couple 480 N·m at the corner, 240 N·m at $(0, 0.3)$'],
        ['Two-member frame, 1000 N at C', '$(0, −1000)$ N at $(3, 4)$', '$F = −625$ N (C) each', '$A = (375, 500)$ N, $B = (−375, 500)$ N', 'both members two-force — a truss in disguise'],
        ['Pliers, 50 N hand', '$50$ N at $0.10$ m', '$Q = 250$ N at $0.02$ m', 'pivot 200 N', 'ratio 5; each lever a multi-force member'],
        ['Pulley bracket, both rope sides vertical, 1200 N', '$(0, -1200)$ N at $C$', '$F_{BC} = -2000$ N (C)', '$A = (-1600, 0)$ N, $B = (1600, 1200)$ N', '$F_{AC} = 1600$ N (T); no horizontal rope component'],
        ['Toggle press, P = 100 N', '$100$ N at $B$, arm $0.5$ m', '$F_{\\text{link}} = 100$ N', 'pin $A$ by force balance', '$Q = 80$ N along the slide, $N = 60$ N on the guide'],
      ],
    },
    /* -------------------------------------------------------------- */
    /* 10. terms + formula cards                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Terms and formulas to carry forward' },
    {
      kind: 'terms',
      items: [
        { term: 'frame', def: 'A structure built of members that may be multi-force members, rigid and at rest; analysed by disassembling it at its pins, drawing a free-body diagram for each member, and applying Newton\u2019s third law at every pin. A frame may be rigid only together with its supports — count unknowns against equations before solving.' },
        { term: 'machine', def: 'A frame designed to transmit and modify force, with parts intended to move relative to one another; analysed at one held position with the same equilibrium equations. Its mechanical advantage is the ratio of output force to input force and is fixed by the geometry of the moment arms.' },
        { term: 'multi-force member', def: 'A member with forces acting at three or more points, or with a load applied between its pins. It carries axial force, shear and a bending moment that vary from point to point; each of its pins contributes two unknown force components unless a moment equation removes them.' },
        { term: 'two-force member', def: 'A member held at exactly two points with no load between them: its two forces are equal, opposite and collinear along the line joining the points of application, so it carries a single axial force — tension or compression — and contributes ONE unknown to any joint it touches. A bent bar with two forces passes the test but still bends where its axis leaves that line.' },
        { term: 'crown hinge (three-hinged frame)', def: 'An internal pin at the crown of a two-member frame. It adds two force components and three equations — the second member\u2019s equilibrium — for a net gain of one equation, which is exactly what makes a frame with two pin supports determinate: $\\Sigma M_C = 0$ for either half.' },
        { term: 'action-reaction at pins', def: 'Newton\u2019s third law applied at a pin that connects two members: the force the pin of one member exerts on the other is equal in magnitude, opposite in direction, and acts on a DIFFERENT body. Drawing the pair with a single symbol and reversing its sign on the neighbouring free-body diagram is the whole bookkeeping of the frame method.' },
        { term: 'mechanical advantage', def: 'The ratio $MA = Q/P$ of the output force a machine exerts to the input force supplied to it. For a lever in equilibrium $MA = a/b$, the ratio of the moment arms; for a toggle press the ratio depends on the opening angle and grows without bound only near the singular, nearly-straight geometry.' },
        { term: 'pulley force', def: 'The force a frictionless pulley exerts on its pin: the VECTOR SUM of the two rope tensions (equal on both sides). Both components must be carried into the bracket\u2019s joint equations — $2T$ when the sides are parallel, $T\\sqrt{2}$ when they are at right angles.' },
      ],
    },
    {
      kind: 'formula',
      name: 'The two-force test',
      latex: '\\text{forces at exactly two points, no load between} \\;\\Leftrightarrow\\; \\text{two-force member}: \\; \\vec F_1 = -\\vec F_2 \\text{ along } AB',
      note: 'Pass: one unknown per member (axial). Fail: a multi-force member — two unknowns per pin plus a moment equation.',
    },
    {
      kind: 'formula',
      name: 'Moment about a pin (kills its reaction)',
      latex: '\\Sigma M_A = \\sum_i \\big( (x_i - x_A) F_{iy} - (y_i - y_A) F_{ix} \\big) + \\sum M_{\\text{couples}} = 0',
      note: 'The frame method\u2019s favourite equation: taken about a pin or a hinge, that pin\u2019s two force components never appear. Left half about A: 3·600 − 4·450 = 0.',
    },
    {
      kind: 'formula',
      name: 'The crown-hinge condition',
      latex: '\\Sigma M_C^{\\text{left}} = 0, \\qquad \\Sigma M_C^{\\text{right}} = 0, \\qquad 3n = r + 2h',
      note: 'An internal hinge is one extra equation net (two unknowns, three new equations). For two members with two pin supports: 6 = 4 + 2 — determinate.',
    },
    {
      kind: 'formula',
      name: 'The pulley force as a vector sum',
      latex: '\\vec F_{\\text{pin}} = -(\\vec T_1 + \\vec T_2), \\qquad |\\vec T_1| = |\\vec T_2| = T \\;\\text{(frictionless)}',
      note: 'Right-angle sides: $T\\sqrt{2}$ at 45° (600√2 = 848.528137 N). Parallel sides: 2T. Both components enter the joint equations.',
    },
    {
      kind: 'formula',
      name: 'The machine ratio (mechanical advantage)',
      latex: 'MA = \\frac{Q}{P} = \\frac{a}{b} \\quad \\text{(lever arms about the pivot)}, \\qquad \\vec R_{\\text{pivot}} = -(\\vec P + \\vec Q)',
      note: 'Pliers 0.10/0.02 = 5; the toggle press at 90° gives 0.8 — the gain appears only as the handle and link approach a straight line.',
    },
    {
      kind: 'formula',
      name: 'The bending moment at a cut of a multi-force member',
      latex: 'M_{\\text{cut}} = \\Sigma M_{\\text{cut}} (\\text{all forces on ONE side of the cut}), \\qquad M_{(0,2)} = |{-2 A_x}| = 900 \\text{ N·m}',
      note: 'A truss bar gives zero at every interior cut; a frame member gives a force AND a couple at every cut.',
    },
    /* -------------------------------------------------------------- */
    /* 11. exam corner                                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Exam corner: how frame and machine problems are graded' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Five laws for the frames-and-machines question',
      text: '(1) TEST EVERY MEMBER for two-force status before drawing its free-body diagram — a straight member pinned at both ends with nothing between is ONE unknown along the line joining the pins, and the examiner awards the mark for saying so. (2) Apply the THIRD LAW at every pin: equal, opposite, on different bodies — one symbol, reversed sign on the neighbouring diagram; never draw two \u201cindependent\u201d pin forces at one pin. (3) COUNT unknowns against equations before solving: three per rigid body; two pins on one body is indeterminate unless an internal hinge adds the equation $\\Sigma M_C = 0$. (4) The MACHINE\u2019S ratio is geometry, not magic — moments about the pivot give $Q/P = a/b$, and a press that looks powerful may be a disadvantage when wide open. (5) The PULLEY\u2019S pin force is the vector sum of both rope tensions, and both components go into the joint equations; a joint that does not close is the tell that one of them was dropped.',
    },
    {
      kind: 'para',
      text: 'Marks follow the recipe. The labelled free-body diagrams — one per member, with the two-force members already reduced to single unknowns — carry the first mark and survive even when the algebra slips. The moment equation taken about the hinge or the pin that kills two unknowns is the second; the back-substitution through the third law is the third; the unused equation as a receipt ($\\Sigma F_x = −450 + 900 − 450 = 0$, or $\\Sigma M_B = 840 − 360 − 480 = 0$) is the fourth. State the BENDING MOMENT at the requested point with its sign and units: a frame question that asks for \u201cthe moment in the leg\u201d wants the moment of the forces on ONE side of the cut about the cut, 900 N·m here, not the axial force and not the hinge force. And when a question says \u201cpulley\u201d, write the tension on both sides before anything else — it costs one line and saves the whole problem.',
    },
    /* -------------------------------------------------------------- */
    /* 12. quiz                                                         */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'A member of a structure is a multi-force member when —',
          options: [
            'it carries forces at exactly two points and nothing between them',
            'its shape is bent, even if forces act at only two points',
            'it carries pure axial force in tension or compression',
            'forces act on it at three or more points, or a load is applied between its pins',
          ],
          answer: 3,
          explain: 'The counting rule: three or more points of application, or a load between the pins — option (d). Such a member carries shear and bending as well as axial force. Option (a) is the two-force member\u2019s definition. Option (b) is a trap: a bent bar with only two forces PASSES the count (its end forces are collinear along the line joining the pins) even though it bends internally — shape is not the test, forces are. Option (c) describes what a two-force member carries, the very property a multi-force member loses.',
        },
        {
          q: 'For a member in equilibrium under exactly two forces, the two forces are —',
          options: [
            'equal in magnitude and perpendicular to the line joining their points of application',
            'equal in magnitude, with directions that depend on the member\u2019s shape',
            'equal, opposite and collinear along the line joining their points of application',
            'opposite in direction but generally different in magnitude',
          ],
          answer: 2,
          explain: 'Taking moments about each point of application in turn forces each line of action through the other point, so the forces are collinear along $AB$; the force balance then makes them equal and opposite — option (c). Option (a) has the wrong direction; a perpendicular force could not have zero moment about the other pin. Option (b) is false — the theorem says nothing about shape: the end forces lie along $AB$ whether the bar is straight or bent. Option (d) violates $\\Sigma \\vec F = 0$.',
        },
        {
          q: 'A frame held by two pin supports (four reaction unknowns) is made determinate by an internal hinge at its crown because the hinge —',
          options: [
            'adds one equation net: two new force components but three new member equations, so the ledger closes at 6 = 4 + 2',
            'removes one of the pin supports\u2019 reaction components',
            'doubles the number of members without adding unknowns',
            'makes the frame rigid without any supports at all',
          ],
          answer: 0,
          explain: 'Each of the two members supplies three equations (six in all) against four reaction components plus two hinge components (six unknowns): $3n = r + 2h$ reads $6 = 4 + 2$ — option (a). The hinge\u2019s own extra condition is $\\Sigma M_C = 0$ for either half. Option (b) is false — the supports are untouched. Option (c) miscounts: doubling members adds unknowns too. Option (d) inverts the truth — the two-hinged frame is a mechanism without its supports; it is rigid only WITH them.',
        },
        {
          q: 'The force a frictionless pulley in equilibrium exerts on its pin equals —',
          options: [
            'the tension in either side of the rope',
            'the vector sum of the tensions in the two sides of the rope',
            'twice the tension in the rope, whatever the angle between the sides',
            'zero, because the two tensions cancel',
          ],
          answer: 1,
          explain: 'The pulley is a three-force body; its pin force balances BOTH tensions, so it is their vector sum — option (b). With the sides at right angles and $T = 600$ N that is $600\\sqrt{2} = 848.528137$ N at $45°$. Option (a) ignores a side. Option (c) is true only when the two sides are parallel (both hanging: $2T$ straight down). Option (d) confuses the net force on the ROPE (which is balanced by the pulley\u2019s reaction) with the force on the pin, which is not zero unless the rope tensions cancel — impossible for a rope that wraps the pulley.',
        },
        {
          q: 'The mechanical advantage of a simple machine held in equilibrium —',
          options: [
            'depends on the material the machine is made of',
            'is always greater than one, which is why it is called an advantage',
            'equals the input force divided by the output force',
            'is fixed by geometry — the ratio of the moment arms of the output and input forces about the pivot',
          ],
          answer: 3,
          explain: 'For a lever in equilibrium, moments about the pivot give $P a = Q b$, so $Q/P = a/b$ — the ratio of the arms, pure geometry — option (d). The pliers give $0.10/0.02 = 5$; the toggle press at $90°$ gives $0.8$, a DISadvantage. Option (a) is wrong — statics never asks the material. Option (b) is false by the toggle press. Option (c) inverts the ratio.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 13. graded exercises (15, L1–L6, full Cengage chains)            */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — frames and machines',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Four members are inspected: (i) a straight bar pinned at both ends with no load between; (ii) a bar pinned at both ends with a load at its mid-point; (iii) a pulley with a rope on two sides and a pin at its centre; (iv) a bent bar held by a pin at each end with nothing between. Classify each as two-force or multi-force. Then squeeze pliers with a 40 N hand force on a 0.10 m handle arm against a jaw arm of 0.02 m, and find the jaw force.',
              solution: [
                'Sol. Apply the counting rule to each: (i) forces at exactly two points — TWO-FORCE; (ii) two pins plus a load between them — MULTI-FORCE; (iii) two rope tensions plus the pin force — three points, MULTI-FORCE; (iv) forces at two points only — TWO-FORCE by the count, though it bends where its axis leaves the line joining the pins.',
                'Now, the pliers: each lever has three forces (hand, pivot, jaw), so it is a multi-force member; take moments about the pivot $C$ so that the pivot force drops out.',
                'Compute: $40 \\times 0.10 = Q \\times 0.02$, so $Q = 4 / 0.02 = 200$ N.',
                'Check the ratio: $Q / P = 0.10 / 0.02 = 5$, and $5 \\times 40 = 200$ N — the geometry decides, not the hand.',
                'Hence (i) and (iv) are two-force, (ii) and (iii) multi-force, and the jaw force is 200 N.',
              ],
              answer: '(i) two-force, (ii) multi-force, (iii) multi-force, (iv) two-force (bent); $Q = 40 \\times 0.10 / 0.02 = 200$ N',
              figures: [
                {
                  caption: 'One pliers lever as a free body: the 40 N hand force at the 0.10 m handle arm, the 200 N jaw force at the 0.02 m jaw arm, and the 160 N pivot force — a multi-force lever in equilibrium (ΣM about the pivot, then ΣF for the pin).',
                  svg: mech3CSolLever({ aria: 'A straight lever with the hand force of 40 newtons down at the left end, a pivot 0.10 metres along carrying 160 newtons, and a jaw force of 200 newtons up at 0.02 metres beyond the pivot.', hand: 40, jawArm: 0.02 }),
                },
              ],
            },
            {
              q: 'The same pliers are redesigned with a jaw arm of 0.025 m (the handle arm stays 0.10 m). With a 50 N hand force, find the new jaw force and the new ratio, and explain the trade-off in words.',
              solution: [
                'Sol. Each lever is again a three-force body; take moments about the pivot $C$.',
                'Now, $50 \\times 0.10 = Q \\times 0.025$, so $Q = 5 / 0.025 = 200$ N.',
                'The ratio is $0.10 / 0.025 = 4$ — down from 5 with the shorter jaw.',
                'So, the trade-off is geometry: lengthening the jaw arm lowers the force ratio (the jaw moves further for the same handle travel, but squeezes less hard).',
                'Hence $Q = 200$ N and the mechanical advantage is 4.',
              ],
              answer: '$Q = 50 \\times 0.10 / 0.025 = 200$ N; ratio 4',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Solve the three-hinged portal frame of the lesson (A(0,0), B(6,0) pins, crown hinge C(3,4), legs 4 m, beam 6 m) when the horizontal load at C is 1200 N in the +x direction, applied to the right half. Find the hinge force and both reactions, and check the whole frame.',
              solution: [
                'Sol. The left half has two forces only — two-force — so its hinge force points along $AC$; take moments about $A$: $3 C_y − 4 C_x = 0$.',
                'The right half: moments about $B$ with the hinge force $(−C_x, −C_y)$ and the load at $C$: $3 C_y + 4 C_x − 4 \\times 1200 = 0$.',
                'Substitute $C_y = \\tfrac{4}{3} C_x$: $4 C_x + 4 C_x = 4800$, so $C_x = 600$ N and $C_y = 800$ N.',
                'Now, the left half\u2019s balance: $A = (−600, −800)$ N; the right half\u2019s: $B_x = 600 − 1200 = −600$ N and $B_y = 800$ N, so $B = (−600, 800)$ N.',
                'Check: $\\Sigma F_x = −600 + 1200 − 600 = 0$, $\\Sigma F_y = −800 + 800 = 0$, $\\Sigma M_A = 6 \\times 800 − 4 \\times 1200 = 0$.',
                'Hence $C = (600, 800)$ N, $A = (−600, −800)$ N, $B = (−600, 800)$ N — the lesson\u2019s witness scaled by $1200/900 = 4/3$.',
              ],
              answer: '$C = (600, 800)$ N, $A = (-600, -800)$ N, $B = (-600, 800)$ N',
              figures: [
                {
                  caption: 'The right half of the three-hinged frame as a free body: the 1200 N load at C, the hinge force (−600, −800) N from the left half (third law), and the reaction B = (−600, 800) N. ΣM_B kills B and leaves 3·800 + 4·600 − 3600 = 0.',
                  svg: mech3CSolFrameHalf({ aria: 'The right half of a portal frame as a free body: a vertical leg from the pinned foot B to the knee and a horizontal beam to the crown hinge C; a 1200 newton load at C; the hinge force on this half is minus 600 and minus 800 newtons; the reaction at B is minus 600 and plus 800 newtons.', load: 1200, cx: 600, cy: 800, bx: -600, by: 800 }),
                },
              ],
            },
            {
              q: 'The same frame carries a 900 N load directed DOWNWARD at the crown C, applied to the LEFT half. Find the hinge force and the reactions.',
              solution: [
                'Sol. The load sits on the left half this time, so the left half is the multi-force member; take moments about $A$ for it: $3 C_y − 4 C_x − 3 \\times 900 = 0$.',
                'The right half now carries two forces only — two-force — so its hinge force points along $BC$: moments about $B$ give $3 C_y + 4 C_x = 0$, i.e. $C_y = −\\tfrac{4}{3} C_x$.',
                'Substitute: $−4 C_x − 4 C_x − 2700 = 0$, so $C_x = −337.5$ N and $C_y = 450$ N.',
                'Now, the left half\u2019s balance: $A_x = 337.5$ N and $A_y = 900 − 450 = 450$ N; the right half\u2019s: $B = (−337.5, 450)$ N.',
                'Check: $\\Sigma F_y = 450 + 450 − 900 = 0$ and $\\Sigma M_A = 6 \\times 450 − 3 \\times 900 = 0$.',
                'Hence $C = (−337.5, 450)$ N, $A = (337.5, 450)$ N, $B = (−337.5, 450)$ N — the two feet share the vertical load equally and pull toward each other horizontally.',
              ],
              answer: '$C = (-337.5, 450)$ N, $A = (337.5, 450)$ N, $B = (-337.5, 450)$ N',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'The pulley bracket of the lesson (A(0, 0.6) and B(0, 0) pins, tie AC horizontal to the pulley pin C(0.8, 0.6), strut BC of length 1.0 m) carries a rope of 1000 N tension, one side hanging vertically and one leaving horizontally toward +x. Find the member forces and the wall reactions.',
              solution: [
                'Sol. The pulley pushes the joint $C$ with the vector sum of the tensions: $(1000, −1000)$ N, magnitude $1000\\sqrt{2} = 1414.213558$ N at $45°$.',
                'Test the members: $AC$ two-force and horizontal, force $(−F_{AC}, 0)$ on the joint; $BC$ two-force along $(0.8, 0.6)$, force $F_{BC}(−0.8, −0.6)$ on the joint.',
                'Now, $\\Sigma F_y = 0$: $−0.6 F_{BC} − 1000 = 0$, so $F_{BC} = −1666.666667$ N (C).',
                'So, $\\Sigma F_x = 0$: $−F_{AC} + 0.8 \\times 1666.666667 + 1000 = 0$, so $F_{AC} = 1333.333333 + 1000 = 2333.333333$ N (T).',
                'Check the wall: $A = (−2333.333333, 0)$ N, $B = (0.8, 0.6) \\times 1666.666667 = (1333.333333, 1000)$ N; $\\Sigma F_x = −2333.333333 + 1333.333333 + 1000 = 0$ and $\\Sigma F_y = 1000 − 1000 = 0$.',
                'Hence $F_{BC} = 1666.666667$ N (C), $F_{AC} = 2333.333333$ N (T), $A = (−2333.333333, 0)$ N, $B = (1333.333333, 1000)$ N — the lesson\u2019s values scaled by $1000/600$.',
              ],
              answer: '$F_{BC} = -1666.666667$ N (C), $F_{AC} = 2333.333333$ N (T), $A = (-2333.333333, 0)$ N, $B = (1333.333333, 1000)$ N',
              figures: [
                {
                  caption: 'The pulley pin C as a particle — the joint free-body diagram. The tie pulls toward A, the strut pushes along CB, and the rope resultant (the vector sum of both tensions) pulls down and to the right; ΣF = 0 in both directions.',
                  svg: mech3CSolJoint({ aria: 'A point C with three forces: a tie pulling left with 1400 newtons, a strut pushing up and right with components 800 and 600 newtons, and a rope pulling down and right with components 1000 and minus 1000 newtons; the forces sum to zero.' }),
                },
              ],
            },
            {
              q: 'The bent bracket of the lesson (roller at B(0,0), pin at A(0, 0.6), arm to C(0.8, 0.6)) carries a rope load of (800, −800) N at C. Find the reactions and the design moment at the corner A.',
              solution: [
                'Sol. One member, three forces — multi-force; take moments about $A$: the horizontal component has zero arm, so $0.6 B_x − 0.8 \\times 800 = 0$.',
                'Compute: $B_x = 640 / 0.6 = 1066.666667$ N, pushing the member away from the wall.',
                'Now, $\\Sigma F_x = 0$: $1066.666667 + A_x + 800 = 0$, so $A_x = −1866.666667$ N; $\\Sigma F_y = 0$: $A_y = 800$ N.',
                'Check with $\\Sigma M_B$: $0.6 \\times 1866.666667 − 0.6 \\times 800 − 0.8 \\times 800 = 1120 − 480 − 640 = 0$.',
                'Hence the design moment at the corner is $M_A = 0.8 \\times 800 = 640$ N·m, and $B_x = 1066.666667$ N, $A = (−1866.666667, 800)$ N.',
              ],
              answer: '$B_x = 1066.666667$ N, $A_x = -1866.666667$ N, $A_y = 800$ N, $M_A = 640$ N·m',
            },
            {
              q: 'The three-hinged portal frame of the lesson carries a 600 N downward load on the LEFT half, at the mid-point (1.5, 4) of the beam between the left knee and the crown. Find the hinge force and the reactions.',
              solution: [
                'Sol. Left half: moments about $A$ — the load at $x = 1.5$ gives $−1.5 \\times 600 = −900$ — so $3 C_y − 4 C_x − 900 = 0$.',
                'Right half: two forces only — two-force along $BC$ — so $3 C_y + 4 C_x = 0$, i.e. $C_y = −\\tfrac{4}{3} C_x$.',
                'Substitute: $−4 C_x − 4 C_x − 900 = 0$, so $C_x = −112.5$ N and $C_y = 150$ N.',
                'Now, the left half\u2019s balance: $A_x = 112.5$ N, $A_y = 600 − 150 = 450$ N; the right half\u2019s: $B = (−112.5, 150)$ N.',
                'Check: $\\Sigma F_y = 450 + 150 − 600 = 0$ and $\\Sigma M_A = 6 \\times 150 − 1.5 \\times 600 = 900 − 900 = 0$.',
                'Hence $C = (−112.5, 150)$ N, $A = (112.5, 450)$ N, $B = (−112.5, 150)$ N — the loaded foot carries three-quarters of the vertical load.',
              ],
              answer: '$C = (-112.5, 150)$ N, $A = (112.5, 450)$ N, $B = (-112.5, 150)$ N',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'The toggle press of the lesson (handle AB 0.5 m pinned at A, link BC 0.5 m perpendicular to the handle, slider along +x) is driven with a hand force of P = 250 N. Find the link force, the force on the workpiece and the guide reaction.',
              solution: [
                'Sol. The handle is a three-force body; the link is two-force and perpendicular to the handle, so both moment arms about $A$ are 0.5 m.',
                'Now, $F_{\\text{link}} \\times 0.5 = 250 \\times 0.5$, so $F_{\\text{link}} = 250$ N — the hand force passes through unchanged at this geometry.',
                'The 3-4-5 link delivers components $0.8 \\times 250 = 200$ N along the slide and $0.6 \\times 250 = 150$ N across it.',
                'So, the workpiece feels $Q = 200$ N and the guide takes $N = 150$ N.',
                'Check the slider: $(200, −150) + (0, 150) + (−200, 0) = (0, 0)$.',
                'Hence $F_{\\text{link}} = 250$ N, $Q = 200$ N, $N = 150$ N — the ratio 0.8 is unchanged, because it is geometry.',
              ],
              answer: '$F_{\\text{link}} = 250$ N, $Q = 0.8 \\times 250 = 200$ N, $N = 0.6 \\times 250 = 150$ N',
            },
            {
              q: 'A two-member frame consists of straight bars from pins A(0,0) and B(6,0) to a common pin C(3,4); a 1000 N load hangs at C. Classify the members, find the force in each and the reactions at A and B.',
              solution: [
                'Sol. Each bar is pinned at both ends with nothing between — both are two-force members along their own lengths, direction cosines $(3/5, 4/5)$ from each foot to $C$.',
                'By symmetry the two forces are equal, $F$; the joint $C$ is a particle: $\\Sigma F_y = 2 \\times \\tfrac{4}{5} F + (-1000) = 0$ with tension positive, so $F = -625$ N — compression in both bars.',
                'Now, the reactions by the third law: $A = 625 \\times (3/5, 4/5) = (375, 500)$ N and $B = 625 \\times (-3/5, 4/5) = (−375, 500)$ N.',
                'Check: $\\Sigma F_y = 500 + 500 − 1000 = 0$, $\\Sigma F_x = 375 − 375 = 0$, $\\Sigma M_A = 6 \\times 500 − 3 \\times 1000 = 0$.',
                'Hence $F = 625$ N (C) in each bar, $A = (375, 500)$ N, $B = (−375, 500)$ N — a truss in disguise, solved by the frame method.',
              ],
              answer: 'Both two-force; $F = -625$ N (C) each, $A = (375, 500)$ N, $B = (-375, 500)$ N',
            },
            {
              q: 'The pulley bracket of the lesson carries a rope of 1200 N tension in which BOTH sides hang vertically (the rope passes under the pulley). Find the member forces and the wall reactions, and explain why this case is simpler than the right-angle case.',
              solution: [
                'Sol. The two tensions are parallel, so the pulley pushes the joint straight down with $2T = 1200$ N: the load on the joint is $(0, −1200)$ N — no horizontal component at all.',
                'Test the members: $AC$ two-force and horizontal, $BC$ two-force along $(0.8, 0.6)$.',
                'Now, $\\Sigma F_y = 0$: $−0.6 F_{BC} − 1200 = 0$, so $F_{BC} = −2000$ N (C).',
                'So, $\\Sigma F_x = 0$: $−F_{AC} + 0.8 \\times 2000 = 0$, so $F_{AC} = 1600$ N (T).',
                'Check the wall: $A = (−1600, 0)$ N, $B = (1600, 1200)$ N; $\\Sigma F_x = −1600 + 1600 = 0$, $\\Sigma F_y = 1200 − 1200 = 0$.',
                'Hence $F_{BC} = 2000$ N (C), $F_{AC} = 1600$ N (T), $A = (−1600, 0)$ N, $B = (1600, 1200)$ N — simpler because the rope\u2019s resultant has no horizontal component, so the tie balances the strut alone.',
              ],
              answer: '$F_{BC} = -2000$ N (C), $F_{AC} = 1600$ N (T), $A = (-1600, 0)$ N, $B = (1600, 1200)$ N',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'The bent bracket of the lesson carries a distributed load of w = 1500 N/m over the whole 0.8 m of its horizontal top (from A(0, 0.6) to C(0.8, 0.6)). Find the resultant and its line of action, the reactions, and the design moment at the corner A; compare with the rope case of the lesson.',
              solution: [
                'Sol. Replace the distributed load by its resultant: $R = w L = 1500 \\times 0.8 = 1200$ N, acting at the centroid, $0.4$ m from $A$ along the top.',
                'Take moments about $A$: $0.6 B_x − 0.4 \\times 1200 = 0$, so $B_x = 480 / 0.6 = 800$ N.',
                'Now, $\\Sigma F_x = 0$: $A_x = −800$ N; $\\Sigma F_y = 0$: $A_y = 1200$ N.',
                'Check with $\\Sigma M_B$: $0.6 \\times 800 + 0.6 \\times 1200 − 0.8 \\times 1200 = 480 + 720 − 960 = 0$.',
                'The design moment at the corner is $M_A = 1200 \\times 0.4 = 480$ N·m — the SAME 480 N·m as the lesson\u2019s 600 N vertical rope at $C$: an equal resultant at the same centroid gives the same corner moment.',
                'Hence $R = 1200$ N at $0.4$ m, $B_x = 800$ N, $A = (−800, 1200)$ N, $M_A = 480$ N·m.',
              ],
              answer: '$R = 1200$ N at 0.4 m from A; $B_x = 800$ N, $A_x = -800$ N, $A_y = 1200$ N, $M_A = 480$ N·m',
            },
            {
              q: 'The three-hinged portal frame of the lesson carries a 900 N horizontal load in the +x direction applied to the RIGHT leg at the point (6, 3), three metres above the pin B. Find the hinge force and the reactions.',
              solution: [
                'Sol. Left half: two forces only — two-force along $AC$ — so $3 C_y − 4 C_x = 0$ and $C_y = \\tfrac{4}{3} C_x$.',
                'Right half: moments about $B$ with the hinge force $(−C_x, −C_y)$ at $C$ and the load at $(6, 3)$: $3 C_y + 4 C_x − 3 \\times 900 = 0$.',
                'Substitute: $4 C_x + 4 C_x = 2700$, so $C_x = 337.5$ N and $C_y = 450$ N.',
                'Now, the left half: $A = (−337.5, −450)$ N; the right half: $B_x = 337.5 − 900 = −562.5$ N, $B_y = 450$ N.',
                'Check: $\\Sigma F_x = −337.5 − 562.5 + 900 = 0$, $\\Sigma F_y = −450 + 450 = 0$, $\\Sigma M_A = 6 \\times 450 − 3 \\times 900 = 2700 − 2700 = 0$.',
                'Hence $C = (337.5, 450)$ N, $A = (−337.5, −450)$ N, $B = (−562.5, 450)$ N — the load\u2019s height, not its position along the leg, fixes the moments.',
              ],
              answer: '$C = (337.5, 450)$ N, $A = (-337.5, -450)$ N, $B = (-562.5, 450)$ N',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'A bell crank ABC is pinned at B(0, 0). The input arm runs to A(0.3, 0.4) where a 200 N force acts downward; the output arm runs to C(−0.4, 0.3), perpendicular to BA and of the same length 0.5 m, where a horizontal rod is attached. Find the rod force and the pin reaction at B, and state whether the rod is in tension or compression.',
              solution: [
                'Sol. Three forces act on the crank — the 200 N at $A$, the horizontal rod force at $C$, the pin at $B$ — a multi-force member; take moments about $B$ so that the pin drops out.',
                'The input\u2019s moment: the 200 N acts at $x = 0.3$, so $M = −0.3 \\times 200 = −60$ N·m (clockwise).',
                'The rod at $C$ is horizontal at height $0.3$, so its arm about $B$ is $0.3$ m: $0.3 F_{rod} = 60$, so $F_{rod} = 200$ N, pulling the crank toward $−x$ (the rod is in TENSION).',
                'Check the arms: $|BA| = \\sqrt{0.09 + 0.16} = 0.5$ m and $|BC| = \\sqrt{0.16 + 0.09} = 0.5$ m with $BA \\cdot BC = −0.12 + 0.12 = 0$ — perpendicular, so the ratio is $0.3/0.3 = 1$.',
                'Now, $\\Sigma F_x = 0$: $B_x − 200 = 0$, so $B_x = 200$ N; $\\Sigma F_y = 0$: $B_y − 200 = 0$, so $B_y = 200$ N.',
                'Hence $F_rod = 200$ N (tension) and $B = (200, 200)$ N — equal arms, equal forces.',
              ],
              answer: '$F_rod = 200$ N (T); $B = (200, 200)$ N',
            },
            {
              q: 'The three-hinged portal frame of the lesson carries no external load but a couple of 600 N·m applied counterclockwise to the LEFT half. Find the hinge force and the reactions, and verify that the two reactions form a couple that balances the applied one.',
              solution: [
                'Sol. Left half: moments about $A$ include the applied couple: $3 C_y − 4 C_x + 600 = 0$.',
                'Right half: two forces only — two-force along $BC$ — so $3 C_y + 4 C_x = 0$, i.e. $C_y = −\\tfrac{4}{3} C_x$.',
                'Substitute: $−4 C_x − 4 C_x + 600 = 0$, so $C_x = 75$ N and $C_y = −100$ N.',
                'Now, the left half: $A = (−75, 100)$ N; the right half: $B = (75, −100)$ N — equal and opposite, since there is no net load.',
                'Check: $\\Sigma F = (−75 + 75, \\; 100 − 100) = (0, 0)$; the reactions form a couple whose moment about $A$ is $6 \\times (−100) = −600$ N·m — clockwise, balancing the applied $+600$ N·m.',
                'Hence $C = (75, −100)$ N, $A = (−75, 100)$ N, $B = (75, −100)$ N — a pure couple is resisted by a pure couple.',
              ],
              answer: '$C = (75, -100)$ N, $A = (-75, 100)$ N, $B = (75, -100)$ N; the reactions form a −600 N·m couple',
            },
            {
              q: 'The three-hinged portal frame of the lesson carries TWO loads: the lesson\u2019s 900 N horizontal force at C applied to the right half, AND a 600 N downward force at (1.5, 4) on the left half. Find the hinge force and the reactions, using superposition of the two single-load cases as a check.',
              solution: [
                'Sol. Left half: moments about $A$ with the 600 N at $x = 1.5$: $3 C_y − 4 C_x − 1.5 \\times 600 = 0$, i.e. $3 C_y − 4 C_x − 900 = 0$.',
                'Right half: moments about $B$ with the hinge force $(−C_x, −C_y)$ and the 900 N at $C$: $3 C_y + 4 C_x − 3600 = 0$.',
                'Add the two equations: $6 C_y = 4500$, so $C_y = 750$ N; then $4 C_x = 3 \\times 750 − 900 = 1350$, so $C_x = 337.5$ N.',
                'Now, the left half\u2019s balance: $A_x = −337.5$ N, $A_y = 600 − 750 = −150$ N (the hold-down); the right half\u2019s: $B_x = 337.5 − 900 = −562.5$ N, $B_y = 750$ N.',
                'Check by superposition: the 900 N case gave $C = (450, 600)$, the 600 N case $C = (−112.5, 150)$; their sum is $(337.5, 750)$ — the same hinge force.',
                'Check the whole frame: $\\Sigma F_x = −337.5 − 562.5 + 900 = 0$, $\\Sigma F_y = −150 + 750 − 600 = 0$, $\\Sigma M_A = 6 \\times 750 − 4 \\times 900 − 1.5 \\times 600 = 4500 − 3600 − 900 = 0$.',
                'Hence $C = (337.5, 750)$ N, $A = (−337.5, −150)$ N, $B = (−562.5, 750)$ N — the loaded foot must be held DOWN.',
              ],
              answer: '$C = (337.5, 750)$ N, $A = (-337.5, -150)$ N, $B = (-562.5, 750)$ N',
            },
          ],
        },
      ],
    },
  ],
}
