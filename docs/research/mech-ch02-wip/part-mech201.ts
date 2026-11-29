import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const c21 = {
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
const f21 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* mech2A SVG helpers (plain text only — no $, minus is U+2212)        */
/* ------------------------------------------------------------------ */
const mech2ATxt = (
  x: number, y: number, s: string,
  size = 13, color = c21.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f21}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const mech2ALine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c21.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const mech2ADot = (x: number, y: number, color = c21.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`

const mech2ACircle = (x: number, y: number, r: number, fill: string, stroke: string, w = 2.4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const mech2AHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1], u[0]]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${x},${y} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const mech2AArrow = (
  x1: number, y1: number, x2: number, y2: number, color = c21.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return mech2ALine(x1, y1, x2, y2, color, w, dash) + mech2AHead(x2, y2, a, color, 8.5)
}

const mech2ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const mech2AArc = (
  cx: number, cy: number, r: number, a0: number, a1: number, color: string, w = 2, dash = '',
): string => {
  const x1 = cx + r * Math.cos(a0), y1 = cy + r * Math.sin(a0)
  const x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1)
  const ccw = a1 < a0
  const big = Math.abs(a1 - a0) > Math.PI ? 1 : 0
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${big} ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

/** right-angle mark at (x, y) between two screen directions (unit vectors) */
const mech2ARight = (x: number, y: number, ux: number, uy: number, vx: number, vy: number, s = 12, color = c21.teal): string => {
  const p1 = [x + ux * s, y + uy * s]
  const p2 = [x + (ux + vx) * s, y + (uy + vy) * s]
  const p3 = [x + vx * s, y + vy * s]
  return `<polyline points="${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)} ${p3[0]!.toFixed(1)},${p3[1]!.toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`
}

/* ------------------------------------------------------------------ */
/* F1 — the wrench two-panel: perpendicular push vs push at 60°         */
/* geometry computed from 0.25 m × k = 520 px/m, sin60 = 0.866025       */
/* ------------------------------------------------------------------ */
const mech2AWrench = (o: { aria: string }): string => {
  const W = 660, H = 370
  const parts: string[] = []
  const panel = (px: number, oblique: boolean): void => {
    const py = 240
    const E = [px + 130, py] // handle end, 0.25 m at k = 520
    parts.push(mech2ALine(px, py, E[0]!, py, c21.ink, 3))
    parts.push(mech2ACircle(px, py, 6, c21.paper, c21.green, 2.4))
    parts.push(mech2ATxt(px - 12, py + 20, 'O', 12.5, c21.ink, 'end'))
    parts.push(mech2ATxt((px + E[0]!) / 2, py + 22, '0.25 m', 12, c21.amber))
    if (!oblique) {
      parts.push(mech2AArrow(E[0]!, py, E[0]!, py - 104, c21.orange, 3))
      parts.push(mech2ATxt(E[0]! - 10, py - 66, '200 N', 12.5, c21.orange, 'end'))
      parts.push(mech2AArc(px, py, 30, -0.25, -1.35, c21.red, 2.2))
      parts.push(mech2ATxt(px + 52, py - 52, 'M = 50 N·m', 13, c21.red, 'start', '700'))
      parts.push(mech2ATxt(px + 65, 62, 'the perpendicular push', 13, c21.ink, 'middle', '700'))
      parts.push(mech2ATxt(px + 65, 84, 'arm = 0.25 m, full effect', 12, c21.tealInk))
    } else {
      // force at 60° to the handle: direction (cos60, −sin60)
      const dx = Math.cos(Math.PI / 3), dy = -Math.sin(Math.PI / 3)
      parts.push(mech2AArrow(E[0]!, py, E[0]! + 104 * dx, py + 104 * dy, c21.orange, 3))
      parts.push(mech2ATxt(E[0]! + 104 * dx - 8, py + 104 * dy + 4, '200 N', 12.5, c21.orange, 'end'))
      // angle mark at E between handle (+x) and the force
      parts.push(mech2AArc(E[0]!, py, 30, 0, -Math.PI / 3, c21.amber, 2))
      parts.push(mech2ATxt(E[0]! + 44, py - 16, '60°', 12, c21.amber))
      // the shrunk arm: foot of the perpendicular from O to the line of action
      const fx = px + 97.5, fy = py + 56.3 // 0.216506 m × 520
      parts.push(mech2ALine(E[0]!, py, E[0]! - 90 * dx, py - 90 * dy, c21.teal, 1.6, '5 4'))
      parts.push(mech2ALine(px, py, fx, fy, c21.amber, 2, '5 4'))
      parts.push(mech2ARight(fx, fy, -0.866, -0.5, 0.5, -0.866, 12))
      parts.push(mech2ATxt(fx + 24, fy + 30, '0.216506 m', 11.5, c21.amber, 'start'))
      parts.push(mech2AArc(px, py, 30, -0.25, -1.35, c21.red, 2.2))
      parts.push(mech2ATxt(px - 16, py - 76, 'M = 43.301270 N·m', 12.5, c21.red, 'end', '700'))
      parts.push(mech2ATxt(px + 65, 62, 'the same push at 60°', 13, c21.ink, 'middle', '700'))
      parts.push(mech2ATxt(px + 65, 84, 'arm shrinks by sin60', 12, c21.tealInk))
    }
  }
  panel(150, false)
  panel(460, true)
  parts.push(mech2ATxt(330, 352, 'same 200 N, same handle — the 60° push delivers only sin60 ≈ 86.6% of the turning', 12.5, c21.tealInk))
  return mech2ASvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F2 — the Varignon decomposition: 500 N at A = (6, 2) along (4, 3)/5  */
/* ------------------------------------------------------------------ */
const mech2AVarignon = (o: { aria: string }): string => {
  const W = 660, H = 460
  const k = 52, O = [70, 330]
  const A = [O[0]! + 6 * k, O[1]! - 2 * k] // (382, 226)
  const parts: string[] = []
  // faint axes
  parts.push(mech2ALine(40, O[1]!, 620, O[1]!, c21.faint, 1.4))
  parts.push(mech2ALine(O[0]!, 60, O[0]!, 420, c21.faint, 1.4))
  parts.push(mech2ATxt(626, O[1]! + 18, 'x', 12, c21.tealInk, 'start'))
  parts.push(mech2ATxt(O[0]! - 14, 62, 'y', 12, c21.tealInk, 'start'))
  // line of action (dashed, extended both ways through A)
  const u = [0.8, -0.6] // screen direction of (4, 3)/5
  parts.push(mech2ALine(A[0]! - 320 * u[0]!, A[1]! - 320 * u[1]!, A[0]! + 152 * u[0]!, A[1]! + 152 * u[1]!, c21.teal, 1.6, '5 4'))
  // the force arrow along the line of action
  parts.push(mech2AArrow(A[0]!, A[1]!, A[0]! + 130 * u[0]!, A[1]! + 130 * u[1]!, c21.orange, 3))
  parts.push(mech2ATxt(A[0]! + 148 * u[0]!, A[1]! + 148 * u[1]! + 14, 'F = 500 N', 12.5, c21.orange, 'start'))
  // components: 400 N along x, then 300 N along y
  parts.push(mech2AArrow(A[0]!, A[1]!, A[0]! + 104, A[1]!, c21.mid, 2.4))
  parts.push(mech2AArrow(A[0]! + 104, A[1]!, A[0]! + 104, A[1]! - 78, c21.mid, 2.4))
  parts.push(mech2ATxt(A[0]! + 104, A[1]! + 22, '400 N', 12, c21.mid))
  parts.push(mech2ATxt(A[0]! + 122, A[1]! - 44, '300 N', 12, c21.mid, 'start'))
  // position vector
  parts.push(mech2ALine(O[0]!, O[1]!, A[0]!, A[1]!, c21.teal, 2, '5 4'))
  parts.push(mech2ATxt((O[0]! + A[0]!) / 2 - 10, (O[1]! + A[1]!) / 2 - 12, 'r = (6, 2)', 12, c21.tealInk, 'end'))
  // the moment arm: perpendicular from O to the line of action, foot at (1.2, −1.6)
  const fx = O[0]! + 1.2 * k, fy = O[1]! + 1.6 * k
  parts.push(mech2ALine(O[0]!, O[1]!, fx, fy, c21.amber, 2, '5 4'))
  parts.push(mech2ARight(fx, fy, -0.6, 0.8, 0.8, -0.6, 12))
  parts.push(mech2ATxt(fx + 18, fy + 16, 'd = 2 m', 12, c21.amber, 'start'))
  // points
  parts.push(mech2ADot(O[0]!, O[1]!, c21.ink, 4.5))
  parts.push(mech2ATxt(O[0]! - 10, O[1]! + 20, 'O', 12.5, c21.ink, 'end'))
  parts.push(mech2ADot(A[0]!, A[1]!, c21.ink, 4.5))
  parts.push(mech2ATxt(A[0]! - 12, A[1]! + 20, 'A (6, 2)', 12, c21.ink, 'end'))
  parts.push(mech2ATxt(330, 36, 'Varignon: the moment of F equals the sum of the moments of its components', 12.5, c21.ink, 'middle', '700'))
  parts.push(mech2ATxt(330, 448, 'components: 6 × 300 − 2 × 400 = 1000 N·m; direct: 500 × 2 = 1000 N·m — agrees', 12.5, c21.tealInk))
  return mech2ASvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F3 — the couple register: the 120 N pair + the equivalent family     */
/* ------------------------------------------------------------------ */
const mech2ACouple = (o: { aria: string }): string => {
  const W = 660, H = 340
  const parts: string[] = []
  // LEFT: the witness pair — (0, 120) at x = 0.4 and (0, −120) at x = 0.9
  const y0 = 210
  parts.push(mech2ATxt(220, 74, 'the witness pair', 13, c21.ink, 'middle', '700'))
  parts.push(mech2ALine(150, y0, 330, y0, c21.ink, 3))
  parts.push(mech2ADot(200, y0, c21.ink, 4.5))
  parts.push(mech2ADot(300, y0, c21.ink, 4.5))
  parts.push(mech2AArrow(200, y0, 200, y0 - 62, c21.orange, 2.8))
  parts.push(mech2ATxt(190, y0 - 40, '120 N', 12.5, c21.orange, 'end'))
  parts.push(mech2AArrow(300, y0, 300, y0 + 62, c21.orange, 2.8))
  parts.push(mech2ATxt(310, y0 + 46, '120 N', 12.5, c21.orange, 'start'))
  parts.push(mech2ATxt(250, y0 + 22, 'd = 0.5 m', 12, c21.amber))
  parts.push(mech2AArc(250, y0, 44, -2.4, -0.7, c21.red, 2.2))
  parts.push(mech2ATxt(250, 118, 'M = −60 N·m (CW)', 13, c21.red, 'middle', '700'))
  parts.push(mech2ATxt(220, 300, 'same moment about O, P = (2, 1) and Q = (−3, 5)', 12, c21.tealInk))
  // RIGHT: the equivalent register — three couples, one moment
  parts.push(mech2ATxt(505, 74, 'the equivalent register', 13, c21.ink, 'middle', '700'))
  const glyph = (cx: number, sep: number, up: number, lab: string): void => {
    const yb = 230
    parts.push(mech2AArrow(cx - sep / 2, yb, cx - sep / 2, yb - up, c21.orange, 2.4))
    parts.push(mech2AArrow(cx + sep / 2, yb, cx + sep / 2, yb + up * 60 / 60, c21.orange, 2.4))
    parts.push(mech2ATxt(cx, yb - up - 16, '60 N·m', 11.5, c21.red, 'middle', '700'))
    parts.push(mech2ATxt(cx, yb + up + 40, lab, 11.5, c21.tealInk))
  }
  glyph(420, 50, 30, '120 N × 0.5 m')
  glyph(505, 100, 15, '60 N × 1.0 m')
  glyph(600, 25, 60, '240 N × 0.25 m')
  parts.push(mech2ATxt(330, 330, '120 × 0.5 = 60 × 1.0 = 240 × 0.25 = 60 N·m — same moment, any shape', 12.5, c21.tealInk))
  return mech2ASvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F4 — the force–couple trade: moving (0, 400) from (3, 0) to O       */
/* receipt: moment about P = (1, 5) is 800 both ways                    */
/* ------------------------------------------------------------------ */
const mech2ATransport = (o: { aria: string }): string => {
  const W = 660, H = 340
  const parts: string[] = []
  const kx = 60, ky = 36, y0 = 262
  const O = [110, y0], A = [110 + 3 * kx, y0], P = [110 + kx, y0 - 5 * ky]
  const panelBase = (shift: number): void => {
    parts.push(mech2ALine(40 + shift, y0, 320 + shift, y0, c21.faint, 1.4))
    parts.push(mech2ADot(P[0]! + shift, P[1]!, c21.red, 4.5))
    parts.push(mech2ATxt(P[0]! + shift + 12, P[1]! - 8, 'P (1, 5)', 12, c21.red, 'start'))
    parts.push(mech2ADot(O[0]! + shift, y0, c21.ink, 4.5))
    parts.push(mech2ATxt(O[0]! + shift - 10, y0 + 20, 'O', 12.5, c21.ink, 'end'))
  }
  // LEFT: original system — force at A
  panelBase(0)
  parts.push(mech2ADot(A[0]!, y0, c21.ink, 4.5))
  parts.push(mech2ATxt(A[0]!, y0 + 20, 'A (3, 0)', 12, c21.ink))
  parts.push(mech2AArrow(A[0]!, y0, A[0]!, y0 - 96, c21.orange, 3))
  parts.push(mech2ATxt(A[0]! + 10, y0 - 60, '400 N', 12.5, c21.orange, 'start'))
  parts.push(mech2ALine(A[0]!, y0 + 8, A[0]!, y0 - 104, c21.teal, 1.6, '5 4'))
  parts.push(mech2ALine(P[0]!, P[1]!, A[0]!, P[1]!, c21.amber, 2, '5 4'))
  parts.push(mech2ATxt((P[0]! + A[0]!) / 2, P[1]! + 20, 'arm 2 m', 12, c21.amber))
  parts.push(mech2ATxt(180, 316, 'moment about P = 2 × 400 = 800 N·m', 12.5, c21.tealInk))
  // RIGHT: transported system — force at O + couple 1200
  const s2 = 330
  panelBase(s2)
  parts.push(mech2AArrow(O[0]! + s2, y0, O[0]! + s2, y0 - 96, c21.orange, 3))
  parts.push(mech2ATxt(O[0]! + s2 + 10, y0 - 60, '400 N', 12.5, c21.orange, 'start'))
  parts.push(mech2ALine(O[0]! + s2, y0 + 8, O[0]! + s2, y0 - 104, c21.teal, 1.6, '5 4'))
  parts.push(mech2ALine(P[0]! + s2, P[1]!, O[0]! + s2, P[1]!, c21.amber, 2, '5 4'))
  parts.push(mech2ATxt((P[0]! + s2 + O[0]! + s2) / 2, P[1]! + 20, 'arm 1 m', 12, c21.amber))
  parts.push(mech2AArc(255, 176, 42, 0.6, 5.4, c21.red, 2.4))
  parts.push(mech2ATxt(255, 118, '+1200 N·m couple', 12.5, c21.red, 'middle', '700'))
  parts.push(mech2ATxt(510, 316, '−1 × 400 + 1200 = 800 N·m — same', 12.5, c21.tealInk))
  parts.push(mech2ATxt(330, 36, 'the force–couple trade: moving a force to a parallel line', 13, c21.ink, 'middle', '700'))
  parts.push(mech2ATxt(330, 60, 'both systems are equivalent: same resultant, same moment about every point', 12, c21.tealInk))
  return mech2ASvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F5 — the support census: 2D (roller, pin, fixed) + 3D               */
/* (ball-and-socket, journal, thrust) with unknown counts              */
/* ------------------------------------------------------------------ */
const mech2ASupports = (o: { aria: string }): string => {
  const W = 660, H = 430
  const parts: string[] = []
  parts.push(mech2ATxt(330, 34, 'the support census — what each connection can push back with', 13, c21.ink, 'middle', '700'))
  const label = (cx: number, name: string, count: string, note: string): void => {
    parts.push(mech2ATxt(cx, 74, name, 12.5, c21.ink, 'middle', '700'))
    parts.push(mech2ATxt(cx, 92, count, 12, c21.red, 'middle', '700'))
    parts.push(mech2ATxt(cx, 178, note, 11.5, c21.tealInk))
  }
  // roller (top-left): surface + circle + one normal arrow
  parts.push(mech2ALine(60, 156, 160, 156, c21.ink, 2.5))
  for (let x = 68; x < 160; x += 22) parts.push(mech2ALine(x, 156, x - 8, 146, c21.teal, 1.6))
  parts.push(mech2ACircle(110, 141, 14, c21.panel, c21.green, 2.6))
  parts.push(mech2AArrow(110, 127, 110, 96, c21.orange, 2.6))
  label(110, 'roller', '1 unknown', 'normal force only')
  // pin (top-middle): surface + triangle + two arrows
  parts.push(mech2ALine(280, 168, 380, 168, c21.ink, 2.5))
  for (let x = 288; x < 380; x += 22) parts.push(mech2ALine(x, 168, x - 8, 158, c21.teal, 1.6))
  parts.push(`<polygon points="330,138 316,168 344,168" fill="${c21.panel}" stroke="${c21.green}" stroke-width="2.4"/>`)
  parts.push(mech2AArrow(330, 138, 330, 104, c21.orange, 2.6))
  parts.push(mech2AArrow(330, 138, 366, 138, c21.orange, 2.6))
  label(330, 'pin / hinge', '2 unknowns', 'two force components')
  // fixed (top-right): wall + beam + two arrows + moment
  parts.push(mech2ALine(496, 96, 496, 176, c21.ink, 2.5))
  for (let y = 102; y < 176; y += 20) parts.push(mech2ALine(496, y, 486, y - 8, c21.teal, 1.6))
  parts.push(mech2ALine(496, 138, 590, 138, c21.ink, 3))
  parts.push(mech2AArrow(566, 138, 566, 106, c21.orange, 2.6))
  parts.push(mech2AArrow(560, 152, 592, 152, c21.orange, 2.6))
  parts.push(mech2AArc(528, 138, 22, 0.7, 5.3, c21.red, 2.2))
  label(550, 'fixed support', '3 unknowns', 'two forces + one moment')
  const label2 = (cx: number, name: string, count: string, note: string): void => {
    parts.push(mech2ATxt(cx, 268, name, 12.5, c21.ink, 'middle', '700'))
    parts.push(mech2ATxt(cx, 286, count, 12, c21.red, 'middle', '700'))
    parts.push(mech2ATxt(cx, 396, note, 11.5, c21.tealInk))
  }
  // ball-and-socket (bottom-left): cup + sphere + three arrows
  parts.push(mech2AArc(110, 336, 26, Math.PI, 2 * Math.PI, c21.green, 2.6))
  parts.push(mech2ACircle(110, 336, 18, c21.panel, c21.green, 2.4))
  parts.push(mech2AArrow(110, 318, 110, 292, c21.orange, 2.4))
  parts.push(mech2AArrow(110, 318, 138, 330, c21.orange, 2.4))
  parts.push(mech2AArrow(110, 318, 82, 330, c21.orange, 2.4))
  label2(110, 'ball-and-socket', '3 unknowns', 'three force components')
  // journal bearing (bottom-middle): block + shaft + two radial arrows
  parts.push(`<rect x="296" y="316" width="68" height="40" rx="6" fill="${c21.panel2}" stroke="${c21.green}" stroke-width="2.4"/>`)
  parts.push(mech2ALine(260, 336, 400, 336, c21.ink, 3.4))
  parts.push(mech2AArrow(330, 316, 330, 292, c21.orange, 2.4))
  parts.push(mech2AArrow(330, 316, 356, 326, c21.orange, 2.4))
  label2(330, 'journal bearing', '2 unknowns', 'radial forces, no axial')
  // thrust bearing (bottom-right): stepped collar + shaft + three arrows
  parts.push(`<rect x="506" y="312" width="30" height="48" rx="4" fill="${c21.panel2}" stroke="${c21.green}" stroke-width="2.4"/>`)
  parts.push(`<rect x="536" y="322" width="34" height="28" rx="4" fill="${c21.panel}" stroke="${c21.green}" stroke-width="2.4"/>`)
  parts.push(mech2ALine(476, 336, 606, 336, c21.ink, 3.4))
  parts.push(mech2AArrow(566, 322, 566, 294, c21.orange, 2.4))
  parts.push(mech2AArrow(566, 322, 592, 332, c21.orange, 2.4))
  parts.push(mech2AArrow(598, 330, 622, 330, c21.orange, 2.4))
  label2(552, 'thrust bearing', '3 unknowns', 'radial pair + axial')
  parts.push(mech2ATxt(330, 418, '2D body: 3 equations; 3D body: 6 — count unknowns against equations BEFORE solving', 12.5, c21.tealInk))
  return mech2ASvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F6 — the 3D boom cage (parallel projection, computed)               */
/* O socket at origin; boom +y to A = (0, 4, 0); anchors B, C above    */
/* ------------------------------------------------------------------ */
const mech2ABoom = (o: { aria: string; tLab?: string; oLab?: string; note?: string; title?: string }): string => {
  const W = 660, H = 470
  const k = 40
  const XD: [number, number] = [-0.45, -0.55] // +x axis on screen
  const YD: [number, number] = [0.95, -0.12] // +y (boom) on screen
  const ZD: [number, number] = [0, -1] // +z on screen
  const S0: [number, number] = [255, 330]
  const pr = (x: number, y: number, z: number): [number, number] => [
    S0[0] + k * (x * XD[0] + y * YD[0] + z * ZD[0]),
    S0[1] + k * (x * XD[1] + y * YD[1] + z * ZD[1]),
  ]
  const Os = pr(0, 0, 0), As = pr(0, 4, 0), Bs = pr(2, 0, 4), Cs = pr(-2, 0, 4)
  const parts: string[] = []
  // wall plane y = 0 as a tinted parallelogram (x from −2.7 to 2.7, z from −0.6 to 4.7)
  const w1 = pr(-2.7, 0, -0.6), w2 = pr(2.7, 0, -0.6), w3 = pr(2.7, 0, 4.7), w4 = pr(-2.7, 0, 4.7)
  parts.push(`<polygon points="${w1[0].toFixed(1)},${w1[1].toFixed(1)} ${w2[0].toFixed(1)},${w2[1].toFixed(1)} ${w3[0].toFixed(1)},${w3[1].toFixed(1)} ${w4[0].toFixed(1)},${w4[1].toFixed(1)}" fill="${c21.panel}" fill-opacity="0.3" stroke="${c21.green}" stroke-width="2.2"/>`)
  parts.push(mech2ATxt(196, 70, 'wall plane (y = 0)', 12, c21.tealInk))
  // anchors
  parts.push(mech2ADot(Bs[0], Bs[1], c21.ink, 4.5))
  parts.push(mech2ADot(Cs[0], Cs[1], c21.ink, 4.5))
  parts.push(mech2ATxt(Bs[0] - 10, Bs[1] - 12, 'B (2, 0, 4)', 12, c21.ink, 'end'))
  parts.push(mech2ATxt(Cs[0] + 10, Cs[1] - 8, 'C (−2, 0, 4)', 12, c21.ink, 'start'))
  // boom
  parts.push(mech2ALine(Os[0], Os[1], As[0], As[1], c21.green, 4))
  parts.push(mech2ATxt(330, 306, 'boom, 4 m along +y', 12, c21.tealInk, 'end'))
  // cables A→B and A→C with tension labels (B label left of the B cable, C label right of A)
  parts.push(mech2AArrow(As[0], As[1], Bs[0], Bs[1], c21.orange, 2.8))
  parts.push(mech2AArrow(As[0], As[1], Cs[0], Cs[1], c21.orange, 2.8))
  parts.push(mech2ATxt((As[0] + Bs[0]) / 2 - 70, (As[1] + Bs[1]) / 2 + 24, o.tLab ?? 'T = 1125 N', 12, c21.orange, 'end'))
  parts.push(mech2ATxt(As[0] + 30, As[1] - 40, 'T = 1125 N', 12, c21.orange, 'start'))
  // tip, weight, socket
  parts.push(mech2ADot(As[0], As[1], c21.ink, 4.5))
  parts.push(mech2ATxt(As[0] + 10, As[1] - 6, 'A (0, 4, 0)', 12, c21.ink, 'start'))
  parts.push(mech2AArrow(As[0], As[1], As[0], As[1] + 92, c21.green, 3))
  parts.push(mech2ATxt(As[0] + 10, As[1] + 70, 'W = 1500 N', 12.5, c21.ink, 'start'))
  parts.push(mech2ACircle(Os[0], Os[1], 8, c21.paper, c21.green, 2.6))
  parts.push(mech2ATxt(Os[0] - 12, Os[1] + 22, 'socket O', 12, c21.ink, 'end'))
  // the socket reaction, drawn parallel to the boom (+y) but offset 12 px below so it is visible
  parts.push(mech2AArrow(Os[0], Os[1] + 12, Os[0] + 80 * YD[0], Os[1] + 12 + 80 * YD[1], c21.red, 2.8))
  parts.push(mech2ATxt(395, 358, o.oLab ?? 'O = (0, 1500, 0) N', 12, c21.red, 'end', '700'))
  // axis triad
  const T0: [number, number] = [560, 420]
  parts.push(mech2AArrow(T0[0], T0[1], T0[0] + 50 * XD[0], T0[1] + 50 * XD[1], c21.teal, 1.8))
  parts.push(mech2ATxt(T0[0] + 58 * XD[0], T0[1] + 58 * XD[1] + 4, 'x', 11.5, c21.tealInk, 'start'))
  parts.push(mech2AArrow(T0[0], T0[1], T0[0] + 50 * YD[0], T0[1] + 50 * YD[1], c21.teal, 1.8))
  parts.push(mech2ATxt(T0[0] + 56 * YD[0], T0[1] + 56 * YD[1] - 4, 'y', 11.5, c21.tealInk, 'start'))
  parts.push(mech2AArrow(T0[0], T0[1], T0[0], T0[1] - 50, c21.teal, 1.8))
  parts.push(mech2ATxt(T0[0] + 6, T0[1] - 56, 'z', 11.5, c21.tealInk, 'start'))
  parts.push(mech2ATxt(330, 458, o.note ?? 'ΣM_x: −6000 + 2 × 3000 = 0; the reaction is pure +y — the boom is axially compressed', 12, c21.tealInk))
  if (o.title) parts.push(mech2ATxt(330, 36, o.title, 13, c21.ink, 'middle', '700'))
  return mech2ASvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S1 — solution figure: the beam free-body diagram (Ex9)              */
/* ------------------------------------------------------------------ */
const mech2ABeamFbd = (o: { aria: string }): string => {
  const W = 660, H = 310
  const k = 85, y0 = 190, xA = 70, xB = xA + 6 * k, xL = xA + 2 * k
  const parts: string[] = []
  parts.push(mech2ALine(xA, y0, xB, y0, c21.ink, 4))
  // pin A: triangle + ground
  parts.push(`<polygon points="${xA},${y0} ${xA - 15},${y0 + 30} ${xA + 15},${y0 + 30}" fill="${c21.panel}" stroke="${c21.green}" stroke-width="2.4"/>`)
  parts.push(mech2ALine(xA - 26, y0 + 32, xA + 26, y0 + 32, c21.ink, 2.4))
  for (let x = xA - 20; x < xA + 26; x += 18) parts.push(mech2ALine(x, y0 + 32, x - 8, y0 + 42, c21.teal, 1.6))
  parts.push(mech2ATxt(xA - 18, y0 - 62, 'pin A', 12, c21.tealInk, 'end'))
  // roller B: circle + ground
  parts.push(mech2ACircle(xB, y0 + 14, 13, c21.panel, c21.green, 2.4))
  parts.push(mech2ALine(xB - 26, y0 + 30, xB + 26, y0 + 30, c21.ink, 2.4))
  for (let x = xB - 20; x < xB + 26; x += 18) parts.push(mech2ALine(x, y0 + 30, x - 8, y0 + 40, c21.teal, 1.6))
  parts.push(mech2ATxt(xB + 4, y0 + 54, 'roller B', 12, c21.tealInk, 'start'))
  // load 1200 N at 2 m
  parts.push(mech2AArrow(xL, y0 - 4, xL, y0 + 66, c21.orange, 3))
  parts.push(mech2ATxt(xL + 10, y0 + 56, '1200 N', 12.5, c21.orange, 'start'))
  // reactions
  parts.push(mech2AArrow(xA, y0 - 4, xA, y0 - 78, c21.green, 3))
  parts.push(mech2ATxt(xA + 10, y0 - 66, 'R\u1D00 = 800 N', 12.5, c21.green, 'start', '700'))
  parts.push(mech2AArrow(xB, y0 - 4, xB, y0 - 48, c21.green, 3))
  parts.push(mech2ATxt(xB - 10, y0 - 40, 'R\u0299 = 400 N', 12.5, c21.green, 'end', '700'))
  // dimension line
  parts.push(mech2ALine(xA, y0 + 62, xB, y0 + 62, c21.amber, 1.6))
  parts.push(mech2ALine(xL, y0 + 56, xL, y0 + 68, c21.amber, 1.6))
  parts.push(mech2ATxt((xA + xL) / 2, y0 + 84, '2 m', 12, c21.amber))
  parts.push(mech2ATxt((xL + xB) / 2, y0 + 84, '4 m', 12, c21.amber))
  parts.push(mech2ATxt(330, 296, 'ΣM_A = 0 first (kills R_A): 1200 × 2 = R_B × 6 — then ΣF_y returns R_A', 12.5, c21.tealInk))
  return mech2ASvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S2 — solution figure: the three-force ladder by concurrency         */
/* ------------------------------------------------------------------ */
const mech2ALadder = (o: { aria: string }): string => {
  const W = 660, H = 440
  const k = 95, A: [number, number] = [120, 390], B: [number, number] = [120 + 4 * k, 390 - 3 * k]
  const M: [number, number] = [120 + 2 * k, 390 - 1.5 * k] // midpoint (2, 1.5)
  const Cp: [number, number] = [120 + 2 * k, 390 - 3 * k] // concurrency (2, 3)
  const parts: string[] = []
  // ground + wall
  parts.push(mech2ALine(60, 390, 620, 390, c21.ink, 2.6))
  for (let x = 74; x < 620; x += 26) parts.push(mech2ALine(x, 390, x - 10, 400, c21.teal, 1.6))
  parts.push(mech2ALine(500, 60, 500, 390, c21.ink, 2.6))
  for (let y = 74; y < 390; y += 26) parts.push(mech2ALine(500, y, 510, y - 10, c21.teal, 1.6))
  // ladder
  parts.push(mech2ALine(A[0], A[1], B[0], B[1], c21.ink, 3.4))
  // dashed concurrency lines: vertical through the weight, horizontal through B
  parts.push(mech2ALine(Cp[0], Cp[1], Cp[0], M[1] + 60, c21.teal, 1.6, '5 4'))
  parts.push(mech2ALine(Cp[0], Cp[1], B[0], Cp[1], c21.teal, 1.6, '5 4'))
  parts.push(mech2ALine(A[0], A[1], Cp[0], Cp[1], c21.teal, 1.6, '5 4'))
  parts.push(mech2ADot(Cp[0], Cp[1], c21.red, 5))
  parts.push(mech2ATxt(Cp[0], Cp[1] - 18, 'concurrency (2, 3)', 11.5, c21.red, 'middle', '700'))
  // weight at mid
  parts.push(mech2AArrow(M[0], M[1], M[0], M[1] + 70, c21.orange, 3))
  parts.push(mech2ATxt(M[0] + 10, M[1] + 62, 'W = 400 N', 12.5, c21.orange, 'start'))
  // N_B horizontal at B (wall is smooth: normal is horizontal)
  parts.push(mech2AArrow(B[0], B[1], B[0] - 80, B[1], c21.green, 3))
  parts.push(mech2ATxt(B[0] - 88, B[1] - 8, 'N\u0299 = 266.666667 N', 11.5, c21.green, 'end', '700'))
  // N_A along (2, 3) from A
  const ux = 2 / Math.sqrt(13), uy = 3 / Math.sqrt(13)
  parts.push(mech2AArrow(A[0], A[1], A[0] + 104 * ux, A[1] - 104 * uy, c21.green, 3))
  parts.push(mech2ATxt(A[0] + 112 * ux, A[1] - 112 * uy, 'N\u1D00 = 480.740170 N', 11.5, c21.green, 'start', '700'))
  // points
  parts.push(mech2ADot(A[0], A[1], c21.ink, 4.5))
  parts.push(mech2ATxt(A[0] - 10, A[1] + 18, 'A (0, 0)', 12, c21.ink, 'end'))
  parts.push(mech2ADot(B[0], B[1], c21.ink, 4.5))
  parts.push(mech2ATxt(B[0] + 10, B[1] + 4, 'B (4, 3)', 12, c21.ink, 'start'))
  parts.push(mech2ATxt(330, 428, 'three non-parallel forces in equilibrium must be concurrent — here at (2, 3)', 12.5, c21.tealInk))
  return mech2ASvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S3 — solution figure: the shaft–belt couple (Ex14)                  */
/* ------------------------------------------------------------------ */
const mech2AShaft = (o: { aria: string }): string => {
  const W = 660, H = 330
  const kx = 280, y0 = 200, Ax = 140, Cx = Ax + 0.4 * kx, Bx = Ax + 0.8 * kx
  const r = 0.12 * 280
  const parts: string[] = []
  parts.push(mech2ATxt(330, 36, 'the shaft–belt witness: bearings take the force, not the couple', 13, c21.ink, 'middle', '700'))
  // shaft
  parts.push(mech2ALine(80, y0, 560, y0, c21.ink, 4))
  parts.push(mech2ATxt(566, y0 + 4, 'shaft (x)', 12, c21.tealInk, 'start'))
  // pulley
  parts.push(mech2ACircle(Cx, y0, r, c21.panel, c21.green, 2.8))
  parts.push(mech2ADot(Cx, y0, c21.ink, 3.5))
  // belt strands: 300 N up at the top rim, 100 N down at the bottom rim
  parts.push(mech2AArrow(Cx, y0 - r, Cx, y0 - r - 50, c21.orange, 2.8))
  parts.push(mech2ATxt(Cx + 10, y0 - r - 40, '300 N', 12.5, c21.orange, 'start'))
  parts.push(mech2AArrow(Cx, y0 + r, Cx, y0 + r + 25, c21.orange, 2.8))
  parts.push(mech2ATxt(Cx + 10, y0 + r + 22, '100 N', 12.5, c21.orange, 'start'))
  // the couple arc about the shaft axis
  parts.push(mech2AArc(Cx, y0, r + 18, 0.5, 2.4, c21.red, 2.4))
  parts.push(mech2ATxt(Cx - r - 26, y0 + 6, '48 N·m', 12.5, c21.red, 'end', '700'))
  // bearings
  parts.push(mech2ACircle(Ax, y0, 11, c21.panel2, c21.green, 2.6))
  parts.push(mech2ACircle(Bx, y0, 11, c21.panel2, c21.green, 2.6))
  parts.push(mech2ATxt(Ax, y0 - 20, 'A', 12.5, c21.ink))
  parts.push(mech2ATxt(Bx, y0 - 20, 'B', 12.5, c21.ink))
  // bearing reactions: 100 N each, opposing the net +200 N belt force
  parts.push(mech2AArrow(Ax, y0 + 12, Ax, y0 + 58, c21.green, 2.8))
  parts.push(mech2ATxt(Ax - 10, y0 + 52, '100 N', 12, c21.green, 'end', '700'))
  parts.push(mech2AArrow(Bx, y0 + 12, Bx, y0 + 58, c21.green, 2.8))
  parts.push(mech2ATxt(Bx + 10, y0 + 52, '100 N', 12, c21.green, 'start', '700'))
  // dimension between bearings
  parts.push(mech2ALine(Ax, y0 - 92, Bx, y0 - 92, c21.amber, 1.6))
  parts.push(mech2ALine(Ax, y0 - 98, Ax, y0 - 86, c21.amber, 1.6))
  parts.push(mech2ALine(Bx, y0 - 98, Bx, y0 - 86, c21.amber, 1.6))
  parts.push(mech2ATxt((Ax + Bx) / 2, y0 - 102, '0.8 m', 12, c21.amber))
  parts.push(mech2ATxt(330, 316, 'bearings carry 100 N + 100 N; the 48 N·m couple must be resisted by the machine', 12, c21.tealInk))
  return mech2ASvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S4 — solution figure: the crank arm (Ex10)                          */
/* ------------------------------------------------------------------ */
const mech2ACrank = (o: { aria: string }): string => {
  const W = 660, H = 430
  const k = 300
  const A: [number, number] = [300, 300] // pin at origin
  const C: [number, number] = [300 + 0.25 * k, 300] // (0.25, 0)
  const B: [number, number] = [300 + 0.4 * k, 300 - 0.6 * k] // (0.4, 0.6)
  const foot: [number, number] = [300 - 0.144 * k, 300 - 0.192 * k] // perpendicular foot
  const parts: string[] = []
  parts.push(mech2ATxt(330, 36, 'the crank: sum moments about the pin — both pin unknowns vanish', 13, c21.ink, 'middle', '700'))
  // cable line of action through the foot and B, toward the anchor at lower left
  const anchor: [number, number] = [B[0] - 0.7 * k * 0.8, B[1] + 0.7 * k * 0.6]
  parts.push(mech2ALine(anchor[0], anchor[1], B[0] + 60 * 0.8, B[1] - 60 * 0.6, c21.amber, 2.2))
  parts.push(mech2ACircle(anchor[0], anchor[1], 5, c21.paper, c21.green, 2.2))
  for (let i = 0; i < 3; i++) parts.push(mech2ALine(anchor[0] - 8 + i * 8, anchor[1] + 6 + i * 4, anchor[0] - 14 + i * 8, anchor[1] + 2 + i * 4, c21.teal, 1.6))
  parts.push(mech2ATxt(anchor[0] - 14, anchor[1] + 26, 'anchor', 11.5, c21.tealInk, 'end'))
  // tension arrow at B, pulling toward the anchor
  parts.push(mech2AArrow(B[0], B[1], B[0] - 48 * 0.8, B[1] + 48 * 0.6, c21.orange, 3))
  parts.push(mech2ATxt(B[0] + 10, B[1] + 26, 'T = 937.5 N', 12.5, c21.orange, 'start', '700'))
  // the bracket arm A→C and the 900 N load at C
  parts.push(mech2ALine(A[0], A[1], C[0], C[1], c21.ink, 4))
  parts.push(mech2ATxt((A[0] + C[0]) / 2, (A[1] + C[1]) / 2 - 12, '0.25 m', 12, c21.amber))
  parts.push(mech2AArrow(C[0], C[1], C[0], C[1] + 92, c21.orange, 3))
  parts.push(mech2ATxt(C[0] + 10, C[1] + 84, '900 N', 12.5, c21.orange, 'start'))
  // the cable point B
  parts.push(mech2ADot(B[0], B[1], c21.ink, 4.5))
  parts.push(mech2ATxt(B[0] + 10, B[1] - 8, 'B (0.4, 0.6)', 12, c21.ink, 'start'))
  // perpendicular from A to the cable line: the 0.24 m arm
  parts.push(mech2ALine(A[0], A[1], foot[0], foot[1], c21.amber, 2, '5 4'))
  parts.push(mech2ARight(foot[0], foot[1], 0.6, 0.8, 0.8, -0.6, 12))
  parts.push(mech2ATxt(foot[0] - 12, foot[1] + 24, '0.24 m', 12, c21.amber, 'end'))
  // pin
  parts.push(mech2ACircle(A[0], A[1], 7, c21.paper, c21.green, 2.6))
  parts.push(mech2ATxt(A[0] - 14, A[1] + 24, 'pin A', 12, c21.tealInk, 'end'))
  parts.push(mech2ATxt(330, 418, 'ΣM_A: T × 0.24 = 900 × 0.25 = 225 N·m — the pin reaction never enters the equation', 12, c21.tealInk))
  return mech2ASvg(W, H, o.aria, parts)
}

/* ================================================================== */
/* LESSON 2.1 — Moments, Couples and Their Algebra (STAGE 1 SKELETON)   */
/* ================================================================== */
export const lessonMech201: Lesson = {
  id: 'mech-moments-couples-and-their-algebra',
  number: '2.1',
  title: 'Moments, Couples and Their Algebra',
  concepts: [
    'moment',
    'moment arm',
    "Varignon's theorem",
    'couple',
    'equivalent systems',
    'rigid-body equilibrium',
    'two-force member',
    'statically determinate',
  ],
  objectives: [
    'Compute the moment of a force about a point both as $Fd$ with the perpendicular distance and as $r \\times F$, and prove the two reads agree',
    'Apply Varignon\u2019s theorem to split oblique forces into components whose moments add',
    'Recognise couples as free vectors and add, move and trade them algebraically',
    'Reduce a force system to one resultant and one couple, and locate the single-resultant line of action',
    'Write and solve the rigid-body equilibrium equations, choosing moment points that kill unknowns',
    'Classify supports and decide statical determinacy before solving',
  ],
  prerequisites: ['mech-equilibrium-of-a-particle-2d-and-3d'],
  sources: ['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. opening motivation — the wrench                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Turning is a quantity' },
    {
      kind: 'para',
      text: 'A mechanic leans on a 0.25 m wrench with a 200 N push, exactly perpendicular to the handle, and a stubborn bolt finally turns. The push did two things at once: it pushed, and it twisted. Lesson 1.1 gave the pushing a number — the force, with its magnitude and direction. This lesson gives the twisting its own number. Push the same 200 N at $60°$ to the handle and the bolt barely stirs: the turning effect collapses to $200 \\times 0.25 \\times \\sin 60° = 43.301270$ N·m, because the effective arm has shrunk to $0.25 \\sin 60° = 0.216506$ m. Nothing about the force changed — same magnitude, same point of application — yet the bolt knows the difference instantly. The quantity that measures it is the MOMENT of the force, and it is the concept the entire rigid-body world is built on.',
    },
    {
      kind: 'para',
      text: 'The plan of this chapter is one long promotion of that number. First we make the moment precise — about a point, then about an axis — and prove that it can be computed component by component (Varignon\u2019s theorem). Then we meet the COUPLE, a pair of forces whose net push is zero but whose twist is not, and we learn the algebra of moving forces by paying with couples. Finally the payoff: a rigid body is in equilibrium exactly when the pushes balance AND the twists balance, and that single sentence turns Lesson 1.3\u2019s particle equations into the full statics of beams, brackets, ladders, booms and shafts. A 1500 N load — the mass of a small car engine, about 152.957432 kg at standard gravity — will hang from a wall-mounted boom at the end of this lesson, and you will know exactly what holds it up.',
    },
    {
      kind: 'figure',
      caption: 'The wrench, drawn twice. Left: a 200 N push perpendicular to the 0.25 m handle — the moment arm is the full 0.25 m and the turning effect is 50 N·m. Right: the same 200 N pushed at 60° to the handle — the perpendicular distance from the pivot to the line of action shrinks to 0.216506 m and the moment drops to 43.301270 N·m. The moment measures turning effect, and only the perpendicular distance feeds it.',
      svg: mech2AWrench({ aria: 'Two wrench panels: on the left a 200 newton push perpendicular to a 0.25 metre handle gives a 50 newton metre moment; on the right the same push at 60 degrees gives only 43.301270 newton metres because the arm shrinks to 0.216506 metres.' }),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The moment is a new species of quantity',
      text: 'A force is a vector that pushes; a moment is a quantity that twists. In the plane a moment needs only a sign — counterclockwise positive, clockwise negative — and a magnitude in newton-metres. In space it becomes a full vector perpendicular to the plane of the turning, which is why the cross product of Lesson 1.2 is about to return from nowhere. You cannot add a force to a moment any more than you can add a length to a time; the two live in separate accounts, and rigid-body equilibrium is the statement that BOTH accounts close at zero.',
    },
    /* -------------------------------------------------------------- */
    /* 2. moment of a force about a point                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The moment of a force about a point' },
    {
      kind: 'para',
      text: 'Fix a point $O$ and a force $\\vec F$. The moment of $\\vec F$ about $O$ is defined as the product of the magnitude of the force and the perpendicular distance $d$ from $O$ to the line of action of the force. The definition is worth opening formally, because every later theorem reduces to it.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Moment of a force about a point',
      text: 'The moment of a force $\\vec F$ about a point $O$ is said to be the product $M_O = Fd$, where $d$ is the perpendicular distance from $O$ to the line of action of $\\vec F$, taken positive when the force tends to rotate the body counterclockwise about $O$ and negative when clockwise. Thus, $M_O = \\pm Fd$, with the sign fixed by the sense of the turning. The distance $d$ is called the MOMENT ARM of the force about $O$.',
    },
    {
      kind: 'para',
      text: 'Three consequences follow immediately. First, the units: newtons times metres, N·m — a force times a length, deliberately distinct from the joule, because no work is being done here. Second, the moment depends on the POINT $O$: the same force has different arms about different points, and if the line of action passes through $O$ the arm is zero and the moment vanishes, however large the force. Third, the moment does not care where along its line of action the force is applied — the arm $d$ is measured to the LINE, not to the tip of the arrow. That third fact is the scalar shadow of the vector statement, and the vector statement is where the precision lives.',
    },
    {
      kind: 'derivation',
      title: 'The determinant form of the moment',
      statement: 'For a force $\\vec F = (F_x, F_y)$ acting at a point $A$ with position vector $\\vec r = (x, y)$ from $O$, derive the vector form of the moment and its determinant expansion.',
      steps: [
        { label: 'Embed the plane in space', formula: '\\vec r = (x, y, 0), \\quad \\vec F = (F_x, F_y, 0)', explanation: 'Give both vectors a zero $z$-component so the cross product machinery of Lesson 1.2 applies; nothing in the plane is disturbed.' },
        { label: 'Form the cross product', formula: '\\vec M_O = \\vec r \\times \\vec F', explanation: 'The moment is DEFINED as the cross product of the position vector with the force; the result is perpendicular to the plane of $\\vec r$ and $\\vec F$, which is the plane of the turning.' },
        { label: 'Expand the determinant', formula: '\\vec M_O = \\begin{vmatrix} \\vec i & \\vec j & \\vec k \\\\ x & y & 0 \\\\ F_x & F_y & 0 \\end{vmatrix} = (xF_y - yF_x)\\,\\vec k', explanation: 'The $\\vec i$ and $\\vec j$ columns vanish because the third column is zero except in the $\\vec k$ row — planar moments point purely along $z$.' },
        { label: 'Read the scalar moment', formula: 'M_O = xF_y - yF_x, \\quad |\\vec M_O| = |\\vec r|\\,|\\vec F|\\sin\\theta', explanation: 'The $z$-component IS the signed scalar moment, and its magnitude reproduces $Fd$ because $|\\vec r|\\sin\\theta$ is exactly the perpendicular distance from $O$ to the line of action.' },
      ],
      result: 'Thus the moment of $\\vec F$ about $O$ is the vector $\\vec M_O = \\vec r \\times \\vec F$, whose planar shadow is the scalar $M_O = xF_y - yF_x$ — the moment arm $d = |\\vec r|\\sin\\theta$ times the force, with the sign carried automatically by the algebra.',
    },
    {
      kind: 'equation',
      latex: 'M_O = Fd = |\\vec r|\\,|\\vec F|\\sin\\theta = xF_y - yF_x \\quad \\text{(planar form)} \\tag{1}',
      note: 'Every route to the moment of a planar force: the arm times the force, the cross-product magnitude, and the component expansion — all one number with one sign.',
    },
    {
      kind: 'para',
      text: 'The sign convention deserves one honest sentence before it becomes reflex: counterclockwise is POSITIVE, clockwise is NEGATIVE — a choice, fixed once per problem, that must be used consistently in every equation. The component form $M_O = xF_y - yF_x$ carries the convention automatically, which is why working engineers prefer it to estimating arms and senses by eye. Watch it settle a real case where the geometry hides the answer.',
    },
    {
      kind: 'example',
      title: 'A force F = (200, 150) N acts at the point (3, 4) m. Find its moment about the origin, both by components and by the arm.',
      steps: [
        'Sol. The position vector is $\\vec r = (3, 4)$ m and the force is $\\vec F = (200, 150)$ N; the component read is one line.',
        'Now, $M_O = xF_y - yF_x = 3 \\times 150 - 4 \\times 200 = 450 - 800 = -350$ N·m — negative, so the turning is CLOCKWISE about $O$.',
        'Check the vector form: $\\vec r \\times \\vec F = (0, 0, 3 \\times 150 - 4 \\times 200) = (0, 0, -350)$ — the moment points along $-z$, the clockwise signature.',
        'Now, the arm read: $|\\vec r| = \\sqrt{9 + 16} = 5$ m and $|\\vec F| = \\sqrt{200^2 + 150^2} = 250$ N — the 3-4-5 family twice.',
        'The angle between them: $\\cos\\theta = (3 \\times 200 + 4 \\times 150)/(5 \\times 250) = 1200/1250 = 0.96$, so $\\theta = 16.260205°$.',
        'Hence $|\\vec r||\\vec F|\\sin\\theta = 5 \\times 250 \\times \\sin 16.260205° = 350$ N·m, agreeing with the component read $|{-350}|$ — three routes, one number.',
      ],
      answer: '$M_O = -350$ N·m (clockwise); the moment vector is $(0, 0, -350)$ N·m',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The arm is perpendicular — always',
      text: 'The classic error is to multiply the force by the distance to its POINT OF APPLICATION: here that would give $5 \\times 250 = 1250$, wrong by a factor of $1/\\sin\\theta$. The arm is the perpendicular distance to the LINE OF ACTION. When the force is oblique, resolve it into components instead (the next section proves this is legal) and let $M_O = xF_y - yF_x$ do the geometry for you.',
    },
    /* -------------------------------------------------------------- */
    /* 3. Varignon's theorem                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Varignon\u2019s theorem: moments of components' },
    {
      kind: 'para',
      text: 'Computing perpendicular distances to oblique lines is slow and error-prone. Varignon\u2019s theorem — the moments-of-components theorem — removes the need: resolve the force into convenient components and add the moments of the pieces. The theorem is not an approximation; it is an exact identity, and its proof is two lines of algebra on the component form.',
    },
    {
      kind: 'derivation',
      title: 'Varignon\u2019s theorem',
      statement: 'Prove that the moment of a force about a point equals the sum of the moments of its components about the same point.',
      steps: [
        { label: 'Split the force', formula: '\\vec F = \\vec F_1 + \\vec F_2 \\quad \\text{at the same point } A = (x, y)', explanation: 'Resolve $\\vec F$ into any two components whatever, applied at the same point of application $A$.' },
        { label: 'Write both moments', formula: 'M_O(\\vec F) = xF_y - yF_x', explanation: 'The component form of the moment about the origin; any other point differs only by a shifted origin, which changes nothing in the argument.' },
        { label: 'Substitute the split', formula: 'M_O(\\vec F) = x(F_{1y} + F_{2y}) - y(F_{1x} + F_{2x})', explanation: 'Because $\\vec F_1 + \\vec F_2 = \\vec F$ componentwise, the single expansion contains both pieces.' },
        { label: 'Regroup', formula: 'M_O(\\vec F) = (xF_{1y} - yF_{1x}) + (xF_{2y} - yF_{2x}) = M_O(\\vec F_1) + M_O(\\vec F_2)', explanation: 'The regrouping is legal because moment is LINEAR in the force — the whole content of the theorem.' },
      ],
      result: 'Thus $M_O(\\vec F) = M_O(\\vec F_1) + M_O(\\vec F_2)$: the moment of a force about any point equals the sum of the moments of its components about that point — horizontal and vertical components are the daily choice, and the identity extends to any number of components by repetition.',
    },
    {
      kind: 'para',
      text: 'The theorem earns its keep on a witness with exact numbers. Let a 500 N force act at $A = (6, 2)$ m along the direction $(4, 3)/5$ — a 3-4-5 oblique pull. Its components are the fractions $500 \\times 4/5 = 400$ N horizontal and $500 \\times 3/5 = 300$ N vertical, both integers by design. Varignon computes the moment about the origin without ever finding a perpendicular distance; the direct arm read then confirms it independently.',
    },
    {
      kind: 'example',
      title: 'A 500 N force acts at A = (6, 2) m along (4, 3)/5. Find the moment about O by Varignon, then verify with the direct arm.',
      steps: [
        'Sol. Resolve first: the direction $(4, 3)/5$ makes the components $F_x = 500 \\times 4/5 = 400$ N and $F_y = 500 \\times 3/5 = 300$ N, applied at $(6, 2)$.',
        'Now, Varignon: $M_O = M_O(F_x) + M_O(F_y) = 6 \\times 300 - 2 \\times 400 = 1800 - 800 = 1000$ N·m, counterclockwise.',
        'Check by the arm: the perpendicular distance from $O$ to the line of action is $d = |6 \\times (3/5) - 2 \\times (4/5)| = |3.6 - 1.6| = 2$ m exactly.',
        'So, the direct read gives $M_O = Fd = 500 \\times 2 = 1000$ N·m — the two independent routes agree to the last integer.',
        'Hence $M_O = 1000$ N·m CCW, and the foot of the perpendicular lands at $(1.2, -1.6)$ m, at distance exactly 2 m from $O$.',
      ],
      answer: '$M_O = 1000$ N·m CCW — Varignon $6 \\times 300 - 2 \\times 400$ and direct $500 \\times 2$ agree exactly',
    },
    {
      kind: 'figure',
      caption: 'The Varignon decomposition. The 500 N force at A = (6, 2) along (4, 3)/5 splits into the 400 N and 300 N components (lime); the dashed position vector r = (6, 2) and the 2 m perpendicular arm from O to the line of action are both computed, and the component sum 6 × 300 − 2 × 400 equals the direct read 500 × 2, both 1000 N·m.',
      svg: mech2AVarignon({ aria: 'A coordinate plane with the origin O, a point A at six comma two, a 500 newton force along the direction four comma three over five, its 400 newton and 300 newton components, and the 2 metre perpendicular arm from O to the line of action.' }),
    },
    {
      kind: 'para',
      text: 'A second witness, shaped like a bracket problem, shows the theorem under less friendly numbers — and shows why exact fractions, not decimals, must carry the algebra. A 260 N force acts at $B = (7, 1)$ m along the direction $(-5, 12)/13$ (the 5-12-13 Pythagorean family). The components are $260 \\times (-5)/13 = -100$ N and $260 \\times 12/13 = 240$ N — integers again, because the direction triple was chosen from Lesson 1.2\u2019s census.',
    },
    {
      kind: 'example',
      title: 'A 260 N force acts at B = (7, 1) m along (−5, 12)/13. Find the moment about O.',
      steps: [
        'Sol. The components: $F_x = 260 \\times (-5)/13 = -100$ N and $F_y = 260 \\times 12/13 = 240$ N, both exact integers.',
        'Now, Varignon: $M_O = 7 \\times 240 - 1 \\times (-100) = 1680 + 100 = 1780$ N·m CCW.',
        'Check the arm: the perpendicular distance from $O$ to the line of action through $(7, 1)$ along $(-5, 12)/13$ is $d = |7 \\times 12/13 + 5/13| = 89/13$ m.',
        'So, the direct read: $M_O = 260 \\times 89/13 = 20 \\times 89 = 1780$ N·m — exact agreement, with the fraction $89/13$ carried unrationalised to the end.',
        'Hence $M_O = 1780$ N·m CCW; the component route never once computed a square root.',
      ],
      answer: '$M_O = 1780$ N·m CCW (arm $89/13$ m; $260 \\times 89/13 = 1780$)',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the witnesses keep coming out exact',
      text: 'Both witnesses use direction triples — $(3, 4, 5)$ and $(5, 12, 13)$ — so the unit vectors have rational components, so the Varignon sums are integer arithmetic. This is the design pattern for every problem you will ever write: choose oblique directions from the Pythagorean census of Lesson 1.2 and the moments stay exact; choose a direction like $38°$ and you have signed up for four decimal places of trigonometry with nothing to show for it.',
    },
    /* -------------------------------------------------------------- */
    /* 4. principle of transmissibility                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The principle of transmissibility' },
    {
      kind: 'para',
      text: 'The moment arm is measured to the LINE OF ACTION, not to the point of application — which quietly announces a principle worth naming. A force may be slid anywhere along its own line of action without changing its external effect on a RIGID body: the resultant is unchanged (same vector), and the moment about every point is unchanged (same line, same perpendicular distance). This is the PRINCIPLE OF TRANSMISSIBILITY, and it is the first place where the rigid-body ideal earns its keep: for a body that does not deform, only the line of action matters, not the point of attachment.',
    },
    {
      kind: 'para',
      text: 'The honest caveat is as important as the principle. Slide a force along its line and the EXTERNAL effects — resultant and moments — are identical, but the INTERNAL effects are not: a load pushed at the tip of a beam stresses different material than the same load pushed at midspan, even when the reactions come out the same. Statics, which deals only with rigid bodies, may slide forces freely; Strength of Materials — the study of what happens inside the body — may not. That book is a future volume of this library, and this paragraph is its first citation: the boundary between the two subjects runs exactly along the line of action.',
    },
    /* -------------------------------------------------------------- */
    /* 5. moment about an axis                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The moment of a force about an axis' },
    {
      kind: 'para',
      text: 'In space, the moment $\\vec M_O = \\vec r \\times \\vec F$ is a full vector — but engineering questions are usually asked about a specific AXIS: how hard does this force turn the shaft, the hinge, the door about its pins? The answer is the projection of the moment vector onto the axis direction, and it turns out to be the scalar triple product, one of the prettiest formulas in mechanics.',
    },
    {
      kind: 'derivation',
      title: 'The moment about a given axis',
      statement: 'Derive the moment of a force $\\vec F$ about an axis through $O$ with unit direction $\\vec u_a$, starting from the moment about the point $O$.',
      steps: [
        { label: 'Start from the point moment', formula: '\\vec M_O = \\vec r \\times \\vec F', explanation: 'The full moment vector about any point $O$ ON the axis, with $\\vec r$ the position of the force\u2019s point of application.' },
        { label: 'Project onto the axis', formula: 'M_a = \\vec u_a \\cdot \\vec M_O = \\vec u_a \\cdot (\\vec r \\times \\vec F)', explanation: 'The turning about the axis is the component of the moment along the axis — projection is exactly what a dot with the unit vector computes.' },
        { label: 'Read the triple product', formula: 'M_a = \\begin{vmatrix} u_x & u_y & u_z \\\\ x & y & z \\\\ F_x & F_y & F_z \\end{vmatrix}', explanation: 'The dot-with-cross combination is the SCALAR TRIPLE PRODUCT, and the determinant form is how it is computed: axis direction on top, position in the middle, force at the bottom.' },
        { label: 'Confirm the invariance', formula: 'M_a \\text{ is the same for every point } O \\text{ on the axis}', explanation: 'Shifting $O$ along the axis changes $\\vec r$ by a multiple of $\\vec u_a$, and $\\vec u_a \\cdot (\\vec u_a \\times \\vec F) = 0$ — the slide contributes nothing.' },
      ],
      result: 'Thus the moment of $\\vec F$ about the axis $\\vec u_a$ is the scalar triple product $M_a = \\vec u_a \\cdot (\\vec r \\times \\vec F)$ — a plain signed number, independent of where on the axis the point $O$ is chosen, and the exact quantity a hinge or bearing feels as torque.',
    },
    {
      kind: 'para',
      text: 'The door is the everyday anchor for this formula. Push a 0.9 m wide door with 40 N perpendicular to its plane and the moment about the hinge axis is $40 \\times 0.9 = 36$ N·m. Push with the same 40 N but $30°$ off perpendicular and only the perpendicular component counts: $40 \\times 0.9 \\times \\cos 30° = 31.176915$ N·m. Push along the hinge line itself and the door does not move at all — the projection of the moment onto the axis is zero. That is the whole grammar of axes: only the component of the moment ALONG the axis turns it.',
    },
    {
      kind: 'example',
      title: 'A force F = (30, −20, 60) N acts at the point r = (2, 3, 5) m. Find the moment about the axis through O in the direction (2, 1, 2)/3.',
      steps: [
        'Sol. Compute the point moment first: $\\vec r \\times \\vec F = (3 \\times 60 - 5 \\times (-20),\\ 5 \\times 30 - 2 \\times 60,\\ 2 \\times (-20) - 3 \\times 30)$.',
        'So, $\\vec r \\times \\vec F = (180 + 100, 150 - 120, -40 - 90) = (280, 30, -130)$ N·m — the full moment vector about $O$.',
        'Now, check the axis direction: $|(2, 1, 2)| = \\sqrt{4 + 1 + 4} = 3$, so $(2, 1, 2)/3$ is a genuine unit vector.',
        'Project: $M_a = (2, 1, 2)/3 \\cdot (280, 30, -130) = (560 + 30 - 260)/3 = 330/3 = 110$ N·m exactly.',
        'Hence the moment about the axis is $M_a = 110$ N·m — an exact integer, because every component of the witness was chosen from integer geometry.',
      ],
      answer: '$\\vec r \\times \\vec F = (280, 30, -130)$ N·m and $M_a = 110$ N·m about the axis $(2, 1, 2)/3$',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The projection picture',
      text: 'The triple product has a geometric reading worth keeping: $M_a$ is the moment of the PROJECTION of $\\vec F$ onto the plane perpendicular to the axis, taken about the point where the axis pierces that plane. The component of $\\vec F$ parallel to the axis contributes nothing — you cannot turn a doorknob by pulling along its spindle. This is also why the answer is independent of the point chosen on the axis: every piercing point sees the same projected turn.',
    },
    /* -------------------------------------------------------------- */
    /* 6. couples                                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Couples: twist without push' },
    {
      kind: 'para',
      text: 'Some systems of forces push nowhere and twist everywhere. Take two forces, equal in magnitude, opposite in direction, parallel but NOT collinear — 120 N upward at $x = 0.4$ m and 120 N downward at $x = 0.9$ m. Their resultant is exactly zero: nothing is accelerated anywhere. Yet grip the bar and it twists in your hands. Such a pair is called a COUPLE, and its twist is the purest form of moment — detached from any point.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Couple and couple moment',
      text: 'Two forces are said to form a COUPLE if they are equal in magnitude, opposite in direction, and parallel but not collinear. The MOMENT OF A COUPLE is the sum of the moments of its two forces, $M = Fd$, where $d$ is the perpendicular distance between their lines of action; the sense is that of the turning the pair produces. Thus, $M = \\pm Fd$, independent of any reference point.',
    },
    {
      kind: 'para',
      text: 'The independence is the whole story, and it deserves to be computed, not asserted. Take the witness pair above — $(0, 120)$ N at $(0.4, 0)$ and $(0, -120)$ N at $(0.9, 0)$ — and sum the moments about three deliberately awkward points: the origin $O$, the point $P = (2, 1)$, and the faraway point $Q = (-3, 5)$. About $O$: $0.4 \\times 120 + 0.9 \\times (-120) = 48 - 108 = -60$ N·m. About $P$: $(0.4 - 2) \\times 120 + (0.9 - 2) \\times (-120) = -192 + 132 = -60$ N·m. About $Q$: $(0.4 + 3) \\times 120 + (0.9 + 3) \\times (-120) = 408 - 468 = -60$ N·m. Three points, three separate computations, one number. The couple moment is a FREE VECTOR: it has magnitude and sense but no line of action, because every point measures it identically. A force slides only along its own line; a couple lives nowhere in particular.',
    },
    {
      kind: 'para',
      text: 'Because only the product $Fd$ survives, couples form an equivalence register of startling breadth. $120$ N across $0.5$ m, $60$ N across $1.0$ m, and $240$ N across $0.25$ m are THE SAME COUPLE — $60$ N·m each — though no two of them share a force or a distance. Engineers exploit this shamelessly: a couple applied by a motor, a steering wheel, a hex key or a torque wrench is specified by its moment alone, and any arrangement producing that moment is a working substitute. Couples also add like signed numbers: a $+45$ N·m counterclockwise couple and a $60$ N·m clockwise couple combine to $45 - 60 = -15$ N·m, a net 15 N·m clockwise — the direction of the forces never enters the bookkeeping, only the sign of each twist.',
    },
    {
      kind: 'figure',
      caption: 'The couple register. Left: the witness pair — 120 N up at x = 0.4 m and 120 N down at x = 0.9 m, a −60 N·m couple that measures the same about O, about P = (2, 1) and about Q = (−3, 5). Right: three members of the equivalent register — 120 N × 0.5 m, 60 N × 1.0 m and 240 N × 0.25 m — every one of them the same 60 N·m couple. Only the product Fd is a property of the couple; the factors are negotiable.',
      svg: mech2ACouple({ aria: 'Left panel: a bar with 120 newtons up at 0.4 metres and 120 newtons down at 0.9 metres forming a minus 60 newton metre couple; right panel: three equivalent couples, 120 newtons across half a metre, 60 newtons across one metre and 240 newtons across a quarter metre, each labelled 60 newton metres.' }),
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The couple laws',
      text: '(i) The moment of a couple is the same about every point — a free vector. (ii) Two couples of equal moment and sense are equivalent: they have identical effects on a rigid body. (iii) Couples add algebraically, sign-carried: $M = M_1 + M_2 + \\cdots$, with no geometry of positions required. Together the three laws make couples the currency of the force\u2013couple trade of the next section.',
    },
    /* -------------------------------------------------------------- */
    /* 7. moving a force — the force–couple trade                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Moving a force: the force–couple trade' },
    {
      kind: 'para',
      text: 'Transmissibility lets a force slide ALONG its line of action. What if the line itself is wrong — if the analysis wants the force somewhere else entirely, on a parallel line? The move can be made exactly, but it costs a couple. The construction: to move $\\vec F$ from a point $A$ to a point $O$, add at $O$ the pair $+\\vec F$ and $-\\vec F$ (which changes nothing, since they cancel), then let $-\\vec F$ at $O$ pair with $+\\vec F$ at $A$ — a couple whose moment is the moment of the original force about $O$. What remains is $\\vec F$ at $O$ plus that couple: a FORCE plus a COUPLE, jointly equivalent to the original single force.',
    },
    {
      kind: 'example',
      title: 'Move the force (0, 400) N acting at A = (3, 0) m to the origin O. Verify the equivalence about P = (1, 5).',
      steps: [
        'Sol. The transport couple: the moment of the original force about $O$ is $3 \\times 400 = 1200$ N·m CCW.',
        'So, the equivalent system at $O$ is the force $(0, 400)$ N PLUS the free-vector couple $+1200$ N·m.',
        'Now, verify about $P = (1, 5)$: the original system gives $(3 - 1) \\times 400 = 800$ N·m.',
        'And, the transported system gives the force part $(0 - 1) \\times 400 = -400$ N·m plus the couple $+1200$ N·m, totalling $800$ N·m.',
        'Hence both systems produce 800 N·m about $P$ — the same resultant and the same moment about an arbitrary point, which is the definition of equivalence for rigid bodies.',
      ],
      answer: 'the force at $O$ plus a $1200$ N·m CCW couple; both systems give 800 N·m about $P = (1, 5)$',
    },
    {
      kind: 'figure',
      caption: 'The force–couple trade. Left: the original system — 400 N acting at A = (3, 0), moment 800 N·m about P = (1, 5) via the 2 m arm. Right: the transported system — the same 400 N at O plus a +1200 N·m couple; the 1 m arm gives −400 N·m from the force and the couple supplies the rest, 800 N·m again. Same resultant, same moment about every point: equivalent systems.',
      svg: mech2ATransport({ aria: 'Two panels: on the left a 400 newton force at three metres from the origin with a dashed 2 metre arm to the point P at one comma five giving 800 newton metres; on the right the same force moved to the origin plus a 1200 newton metre couple, giving the same 800 newton metres about P.' }),
    },
    {
      kind: 'para',
      text: 'The trade runs both directions, and the reverse direction is the one that solves problems. Given a force plus a couple, the couple can often be ABSORBED by sliding the force sideways to a parallel line chosen so the force\u2019s own moment about the reference point replaces the couple — that is exactly how the next section converts a messy system into one clean resultant. The bookkeeping identity to remember: a couple of moment $M$ plus a force $\\vec F$ is equivalent to $\\vec F$ alone, acting on a parallel line offset by the distance $M/F$ on the correct side.',
    },
    /* -------------------------------------------------------------- */
    /* 8. reduction of a system                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Reducing a system to one force and one couple' },
    {
      kind: 'para',
      text: 'Every planar force system — however many forces, applied wherever — reduces to at most two objects: a resultant force $\\vec R$ (the vector sum of all the forces, attached anywhere you like) and a resultant couple $M$ (the algebraic sum of all the moments about your chosen attachment point, plus any applied couples). The reduction is bookkeeping, not mechanics: slide nothing, compute sums. Its value is that equivalence classes become visible — two systems with the same $\\vec R$ and the same moment about one point are the same system as far as any rigid body is concerned.',
    },
    {
      kind: 'example',
      title: 'Reduce the system: (300, 0) N at (0, 2) m, (0, −400) N at (3, 1) m, and an applied couple of −50 N·m, all about O.',
      steps: [
        'Sol. The resultant: $\\vec R = (300 + 0,\\ 0 - 400) = (300, -400)$ N, with $|\\vec R| = \\sqrt{90000 + 160000} = 500$ N — the 3-4-5 family again.',
        'Now, the moments about $O$: the first force gives $0 \\times 0 - 2 \\times 300 = -600$ N·m; the second gives $3 \\times (-400) - 1 \\times 0 = -1200$ N·m.',
        'So, adding the applied couple: $M_O = -600 - 1200 - 50 = -1850$ N·m.',
        'Now, the single-resultant line: the couple can be absorbed by moving $\\vec R$ to the point where its own moment is $-1850$; on the $x$-axis, $x \\times (-400) = -1850$ gives $x = 4.625$ m.',
        'Check the receipt: $\\vec R = (300, -400)$ acting at $(4.625, 0)$ has moment $4.625 \\times (-400) = -1850$ N·m about $O$ — the books close exactly.',
        'Hence the whole system is ONE force of 500 N along $(3, -4)/5$, cutting the $x$-axis at $x = 4.625$ m.',
      ],
      answer: '$\\vec R = (300, -400)$ N, $|\\vec R| = 500$ N; $M_O = -1850$ N·m; the single resultant cuts the $x$-axis at $x = 4.625$ m',
    },
    {
      kind: 'para',
      text: 'One honest paragraph about the general three-dimensional case, because the pattern deserves its name even though this lesson works it only in the plane. In space, the same reduction produces a resultant force $\\vec R$ and a resultant couple vector $\\vec M$ about your point — and $\\vec M$ can be split into a component along $\\vec R$ and a component perpendicular to it. The perpendicular part can be absorbed by shifting the line of action (exactly the planar trick); the parallel part cannot, because sliding a force never changes the moment along its own direction. What remains is a force plus a collinear couple — a WRENCH, the true general form of every force system. The name is exact: pushing a wrench gives a force along the handle and a twist about it, simultaneously. No overclaim is needed: in this lesson every system we meet reduces to a pure force, and the wrench waits for the 3D chapters of later volumes.',
    },
    /* -------------------------------------------------------------- */
    /* 9. rigid-body equilibrium                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Rigid-body equilibrium: two accounts, both zero' },
    {
      kind: 'para',
      text: 'Lesson 1.3 said a particle is in equilibrium when the resultant of its forces vanishes. A rigid body demands more, because forces can now TWIST it without pushing it: the couple witness above has zero resultant and would spin a free body up beautifully. The complete condition is the pair $\\Sigma \\vec F = 0$ AND $\\Sigma \\vec M_O = 0$: the pushes balance AND the twists balance, about any single point $O$ you care to name. In the plane this becomes three scalar equations.',
    },
    {
      kind: 'equation',
      latex: '\\Sigma F_x = 0, \\quad \\Sigma F_y = 0, \\quad \\Sigma M_O = 0 \\tag{2}',
      note: 'The 2D rigid-body equilibrium set: two force balances and ONE moment balance about a freely chosen point — any point, as the derivation below shows.',
    },
    {
      kind: 'derivation',
      title: 'Why one moment point suffices',
      statement: 'Show that if $\\Sigma\\vec F = 0$ and $\\Sigma M_O = 0$ about one point $O$, then $\\Sigma M_P = 0$ about EVERY point $P$ — so the choice of moment point is free.',
      steps: [
        { label: 'Shift the reference', formula: '\\vec r_i^{(P)} = \\vec r_i^{(O)} - \\vec{OP}', explanation: 'The position of force $i$ relative to $P$ differs from its position relative to $O$ by the fixed vector from $P$ to $O$.' },
        { label: 'Sum the shifted moments', formula: '\\Sigma M_P = \\Sigma (\\vec r_i^{(O)} - \\vec{OP}) \\times \\vec F_i', explanation: 'Expand the sum: each moment splits into the old moment minus a cross with the constant shift vector.' },
        { label: 'Regroup', formula: '\\Sigma M_P = \\Sigma M_O - \\vec{OP} \\times \\Sigma \\vec F_i', explanation: 'The shift vector factors out of the sum because it is the same for every force.' },
        { label: 'Apply both hypotheses', formula: '\\Sigma M_P = 0 - \\vec{OP} \\times \\vec 0 = 0', explanation: 'Both given conditions enter: the moment sum about $O$ is zero, AND the resultant is zero so the correction term dies.' },
      ],
      result: 'Thus $\\Sigma \\vec F = 0$ together with $\\Sigma M_O = 0$ about ONE point forces the moment sum to vanish about EVERY point — which is why the third equation of (2) may be taken about any point, and why the smart choice is the point where the most unknowns cross.',
    },
    {
      kind: 'para',
      text: 'That closing sentence is the single most profitable tactic in statics: the moment equation may be taken about ANY point, so take it where unknowns pass through. A pin reaction has two unknown components at the pin — and BOTH contribute zero moment about the pin. The beam, lever, bracket and crank witnesses below all exploit this, and the exam corner collects it as law. But first the accounting question: how many unknowns CAN a body carry before the three equations run out? That is decided by the supports.',
    },
    {
      kind: 'figure',
      caption: 'The support census. Top row, planar: the roller (1 unknown — the normal force, drawn perpendicular to the rolling surface), the pin or hinge (2 unknowns — both force components), the fixed support (3 unknowns — two forces and a resisting moment). Bottom row, spatial: the ball-and-socket (3 force components), the journal bearing (2 radial forces, no axial), the thrust bearing (radial pair plus axial). The counts, not the pictures, decide determinacy.',
      svg: mech2ASupports({ aria: 'Six support panels: a roller with one unknown normal force, a pin with two unknown force components, a fixed support with three unknowns, a ball-and-socket with three, a journal bearing with two radial unknowns, and a thrust bearing with three.' }),
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Statical determinacy (the census)',
      text: 'A 2D body in equilibrium supplies exactly 3 independent equations, so a support arrangement is said to be STATICALLY DETERMINATE when its unknowns total exactly 3, STATICALLY INDETERMINATE when they exceed 3 (two pins give 4 — degree 1 indeterminacy), and PARTIALLY CONSTRAINED when they fall short. Thus, roller + pin $= 1 + 2 = 3$ determinate; a fixed end $= 2 + 1 = 3$ determinate; two pins $= 4 > 3$ indeterminate. In 3D the budget is 6: ball-and-socket 3, journal 2, thrust 3.',
    },
    {
      kind: 'para',
      text: 'Two honest footnotes to the census. First, counting is necessary but not sufficient: a body can hold three unknowns that are all PARALLEL or concurrent, so the three equations cannot solve them — IMPROPER CONSTRAINT, a body free to slide or spin while every equation is technically satisfiable. Second, indeterminate is not wrong: real structures are routinely indeterminate, and their extra unknowns are found by Strength of Materials methods that account for how the body deforms — the same future volume again. Statics alone simply runs out of equations, and the honest engineer says so rather than guessing.',
    },
    /* -------------------------------------------------------------- */
    /* 10. the 2D witnesses: beam, lever, crank, cantilever             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The equilibrium witnesses: beam, lever, crank' },
    {
      kind: 'para',
      text: 'The beam is the canonical witness. A 6 m span carries a pin at $A$ (left end), a roller at $B$ (right end) and a 1200 N downward load at 2 m from $A$ — three unknowns (two pin components, one roller force), three equations: determinate on the census. The solve shows the moment-point tactic in its cleanest form, and the free-body diagram below is the one to reproduce from memory.',
    },
    {
      kind: 'example',
      title: 'The 6 m beam: pin A at the left end, roller B at the right end, 1200 N down at 2 m from A. Find the reactions.',
      steps: [
        'Sol. Draw the free-body diagram first: $A_x$ and $A_y$ at the pin, $R_B$ at the roller (vertical, since the rolling surface is horizontal), the 1200 N load at $x = 2$ m.',
        'Now, take moments about $A$ — the pin unknowns pass through it and never enter: $\\Sigma M_A = 1200 \\times 2 - R_B \\times 6 = 0$.',
        'So, $R_B = 2400/6 = 400$ N, upward.',
        'Then, the vertical balance: $\\Sigma F_y = R_A - 1200 + 400 = 0$, giving $R_A = 800$ N; and $\\Sigma F_x = A_x = 0$ — nothing pulls sideways.',
        'Check with $\\Sigma M_B$: $800 \\times 6 - 1200 \\times 4 = 4800 - 4800 = 0$ — the cross-check closes.',
        'Hence $R_A = 800$ N and $R_B = 400$ N, both upward, with zero horizontal pin force.',
      ],
      answer: '$R_A = 800$ N, $R_B = 400$ N (ΣM_B cross-check: $800 \\times 6 - 1200 \\times 4 = 0$)',
    },
    {
      kind: 'para',
      text: 'The lever makes the moment equation feel physical. A 600 N child sits 2 m from the see-saw pivot: the moment about the pivot is $600 \\times 2 = 1200$ N·m. Where must a 750 N adult sit to balance? Wherever $750 \\times d = 1200$, that is $d = 1.6$ m. Equilibrium about the pivot is the whole equation — the pivot force, whatever it is (here $600 + 750 = 1350$ N upward from the frame), passes through the pivot and never enters. That is the moment-point tactic seen from the playground.',
    },
    {
      kind: 'para',
      text: 'The crank — a bracket pinned at $A$, loaded by a 900 N force at $C$ with a 0.25 m arm, and held by a cable leaving $B = (0.4, 0.6)$ m along the direction $(4, 3)/5$ — is the classic examination shape, because the cable direction is oblique and the temptation is to resolve everything. The moment route is faster and cleaner: the perpendicular distance from $A$ to the cable\u2019s line of action is $|0.4 \\times (3/5) - 0.6 \\times (4/5)| = |6/25 - 12/25| = 6/25 = 0.24$ m, one fraction.',
    },
    {
      kind: 'example',
      title: 'The crank: a 900 N force acts at C with a 0.25 m arm about the pin A; a cable through B = (0.4, 0.6) along (4, 3)/5 holds the bracket. Find the cable tension.',
      steps: [
        'Sol. List what acts: the pin reaction (2 unknowns at $A$), the cable tension $T$ along $(4, 3)/5$ at $B$, and the 900 N load with arm $0.25$ m about $A$.',
        'Now, take moments about $A$ — the pin unknowns vanish: the load gives $900 \\times 0.25 = 225$ N·m, and the cable gives $T$ times its arm.',
        'The cable arm: the perpendicular distance from $A$ to the line through $(0.4, 0.6)$ along $(4, 3)/5$ is $|0.4 \\times 3/5 - 0.6 \\times 4/5| = 6/25 = 0.24$ m.',
        'So, $\\Sigma M_A = T \\times 0.24 - 225 = 0$ gives $T = 225/0.24 = 937.5$ N — an exact half-integer, no trigonometry used.',
        'Hence $T = 937.5$ N; the pin reaction (computable from the force balances, $937.5 \\times (0.8, 0.6) + (0, -900)$ reversed) never delayed the answer by a line.',
      ],
      answer: '$T = 937.5$ N — the 0.24 m cable arm against the 0.25 m load arm, both pin unknowns avoided',
    },
    {
      kind: 'para',
      text: 'The cantilever closes the census with the fixed support. A 600 N plate hangs 1.2 m out from a wall: the wall supplies two force components AND a resisting moment, and the moment equation about the wall face gives $M_A = 600 \\times 1.2 = 720$ N·m directly — the fixed support is the only 2D connection that can supply a couple, which is precisely why it counts three unknowns.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The recipe behind every witness',
      text: 'ISOLATE the body and draw the free-body diagram with every support replaced by its census force species; COUNT unknowns against the budget (3 in 2D, 6 in 3D) before any algebra; CHOOSE the moment point where unknowns cross (the pin, the roller line, the cable anchor); SOLVE the three equations; CHECK with a moment about a second point — the recipe has now solved a beam, a lever, a crank and a cantilever, and it will solve the ladder, the boom and the shaft below without modification.',
    },
    /* -------------------------------------------------------------- */
    /* 11. two-force and three-force members                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Two-force and three-force members' },
    {
      kind: 'para',
      text: 'Some bodies are held by so few forces that their equilibrium can be read off without any equations, and structural analysis lives on these reads. A TWO-FORCE MEMBER is a body held at exactly two points with no other loads — a strut, a tie rod, a cable, a boom loaded only at its ends. Lesson 1.3 proved the particle version; the rigid-body version is stronger, because now the two forces need not even be concurrent at a point of the body.',
    },
    {
      kind: 'derivation',
      title: 'The two-force member, and the three-force concurrency',
      statement: 'Prove that a body in equilibrium under exactly two forces carries them equal, opposite and collinear; then prove that a body under exactly three non-parallel forces carries them concurrent.',
      steps: [
        { label: 'Two forces, one moment', formula: '\\vec F_1 + \\vec F_2 = 0 \\Rightarrow \\vec F_2 = -\\vec F_1', explanation: 'The force balance alone makes them equal and opposite — but equal-and-opposite forces can still form a couple.' },
        { label: 'Kill the couple', formula: '\\Sigma M = 0 \\Rightarrow \\text{the lines of action coincide}', explanation: 'Two equal, opposite, NON-collinear forces make a couple with non-zero moment $Fd$; the moment balance therefore forces $d = 0$ — COLLINEAR.' },
        { label: 'Three forces, reduce to two', formula: '\\vec F_1 + \\vec F_2 = -\\vec F_3', explanation: 'For the three-force body: any two of the forces have a resultant, and the third must be its exact opposite.' },
        { label: 'Apply the two-force result', formula: '\\text{the resultant and } \\vec F_3 \\text{ are collinear} \\Rightarrow \\text{all three lines share one point}', explanation: 'The resultant of two forces acts through a point on the line joining them — so the intersection of any two lines of action must also lie on the third: CONCURRENCY. (If all three are parallel, the same argument runs with directions instead of points.)' },
      ],
      result: 'Thus a two-force member carries its two forces equal, opposite and collinear — pure tension or compression along the line joining the attachment points; and a three-force body under non-parallel forces carries them CONCURRENT (or, in the parallel case, in moment balance about their common direction). Both are instant reads that skip whole systems of equations.',
    },
    {
      kind: 'para',
      text: 'The ladder witness puts the three-force theorem to work with honest numbers. A ladder of weight 400 N rests with its foot at $A = (0, 0)$ on smooth ground and its top at $B = (4, 3)$ against a smooth wall, its centre of gravity at the midpoint $(2, 1.5)$. Smooth contacts means single normals: the ground reaction $\\vec N_A$ at $A$ (direction unknown — two components), the wall reaction $N_B$ horizontal at $B$, and the weight straight down through the midpoint. Three forces, non-parallel — therefore concurrent, and the concurrency point is computable BEFORE any equation: the weight\u2019s line is the vertical $x = 2$; the wall normal\u2019s line is the horizontal $y = 3$; they cross at $(2, 3)$; therefore $\\vec N_A$ acts from $A$ through $(2, 3)$, along the direction $(2, 3)$. The whole geometry of the ground reaction fell out of a theorem.',
    },
    {
      kind: 'example',
      title: 'The three-force ladder: 400 N weight at (2, 1.5), foot at A = (0, 0) on smooth ground, top at B = (4, 3) on a smooth wall. Find both reactions.',
      steps: [
        'Sol. Concurrency first: the weight line $x = 2$ and the wall normal line $y = 3$ meet at $(2, 3)$, so the ground reaction $\\vec N_A$ acts along $(2, 3)$ from $A$ — write $\\vec N_A = t(2, 3)$.',
        'Now, the vertical balance: $3t - 400 = 0$ gives $t = 400/3$, so $\\vec N_A = (800/3, 400)$ N.',
        'Then, the horizontal balance: $N_B = 800/3 = 266.666667$ N, pushing away from the wall at $B$.',
        'The magnitudes: $|\\vec N_A| = (400/3)\\sqrt{13} = 480.740170$ N — an honest 6-decimal read of an exact radical.',
        'Check with $\\Sigma M_A$: $N_B \\times 3 - 400 \\times 2 = (800/3) \\times 3 - 800 = 800 - 800 = 0$ — the moment audit closes.',
        'Hence $\\vec N_A = (800/3, 400)$ N with $|\\vec N_A| = 480.740170$ N, and $N_B = 266.666667$ N horizontal.',
      ],
      answer: '$\\vec N_A = (800/3, 400)$ N, $|\\vec N_A| = 480.740170$ N along $(2, 3)$; $N_B = 800/3 = 266.666667$ N',
      figures: [
        {
          caption: 'The ladder by concurrency. The 400 N weight acts at the midpoint (2, 1.5) on the vertical line x = 2; the smooth wall reaction at B = (4, 3) is horizontal on the line y = 3; the two dashed lines meet at (2, 3), so the ground reaction N_A must run from A = (0, 0) through that point — the direction (2, 3), magnitude 480.740170 N, with N_B = 266.666667 N. The theorem fixed the direction before any equation was written.',
          svg: mech2ALadder({ aria: 'A ladder from the point A at the origin to the point B at four comma three against a wall, with the 400 newton weight at the midpoint, the horizontal wall reaction 266.666667 newtons, and the ground reaction 480.740170 newtons along the direction two comma three, all three lines of action concurrent at the point two comma three.' }),
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 12. equilibrium in three dimensions                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Equilibrium in three dimensions' },
    {
      kind: 'para',
      text: 'In space the two accounts both become vector equations: $\\Sigma \\vec F = 0$ gives three component equations, and $\\Sigma \\vec M_O = 0$ gives three more — SIX independent equations, against a support budget counted from the 3D census (ball-and-socket 3, journal bearing 2, thrust bearing 3). The tactic of choosing the moment point survives, upgraded: in 3D one takes moments about a chosen AXIS, and the axes to choose are the ones unknowns circle. The boom witness — this lesson\u2019s signature — runs the whole method in integers.',
    },
    {
      kind: 'figure',
      caption: 'The 3D boom cage, computed by parallel projection from the actual coordinates. The boom runs 4 m along +y from the ball-and-socket O at the origin to the tip A = (0, 4, 0); the wall anchors B = (2, 0, 4) and C = (−2, 0, 4) sit ABOVE the tip; each cable is exactly 6 m long along the unit directions (1, −2, 2)/3 and (−1, −2, 2)/3. With W = 1500 N at A, each cable carries T = 1125 N and the socket reaction is O = (0, 1500, 0) N — pointing straight along the boom.',
      svg: mech2ABoom({ aria: 'A three dimensional boom from a wall socket at the origin extending four metres to the tip, two six metre cables from the tip to wall anchors above it each carrying 1125 newtons, a 1500 newton weight hanging at the tip, and the socket reaction 0, 1500, 0 drawn along the boom axis.' }),
    },
    {
      kind: 'example',
      title: 'The boom: O a ball-and-socket at the origin, the boom 4 m along +y to A = (0, 4, 0), cables to B = (2, 0, 4) and C = (−2, 0, 4), and W = 1500 N down at A. Find the cable tensions and the socket reaction.',
      steps: [
        'Sol. Build the cable directions: $\\vec{AB} = (2, -4, 4)$ with $|\\vec{AB}| = \\sqrt{4 + 16 + 16} = 6$, so the unit vector is $(1, -2, 2)/3$; by symmetry $\\vec{AC}/6 = (-1, -2, 2)/3$.',
        'Now, write the forces with ONE unknown $T$ per cable: $\\vec T_{AB} = T(1, -2, 2)/3$ and $\\vec T_{AC} = T(-1, -2, 2)/3$ — the mirror symmetry of the anchors entitles the presumption, and the algebra will confirm it.',
        'Take moments about the $x$-AXIS (the axis the socket cannot twist about silently): the weight at $A$ gives $4 \\times 1500 = 6000$ N·m clockwise, i.e. $-6000$ about $+x$.',
        'Each cable\u2019s $z$-component $2T/3$ at the arm $4$ m gives $8T/3$ N·m counterclockwise: $\\Sigma M_x = -6000 + 2 \\times 8T/3 = 0$.',
        'So, $16T/3 = 6000$ and $T = 6000 \\times 3/16 = 1125$ N per cable — an exact integer.',
        'The cable vectors: $\\vec T_{AB} = (375, -750, 750)$ N and $\\vec T_{AC} = (-375, -750, 750)$ N, integer components.',
        'Now, the force balance returns the socket: $\\vec O = -(\\vec T_{AB} + \\vec T_{AC} + \\vec W) = (0, 1500, 0)$ N — pure $+y$, exactly along the boom.',
        'Hence $T = 1125$ N per cable and $\\vec O = (0, 1500, 0)$ N: everything acting at the tip sums to $(0, -1500, 0)$, ALONG the boom — pure axial compression. The boom is a two-force member in disguise, and the full force and moment sums about $O$ vanish component by component: per-piece moments $(-6000, 0, 0) + (3000, 0, -1500) + (3000, 0, 1500) = \\vec 0$.',
      ],
      answer: '$T = 1125$ N per cable, $\\vec O = (0, 1500, 0)$ N — the boom carries pure axial compression',
      figures: [
        {
          caption: 'The boom solved. Each 6 m cable carries T = 1125 N with integer force vectors (375, −750, 750) and (−375, −750, 750); the socket reaction O = (0, 1500, 0) N points exactly along the boom, so the tip is pushed straight down its own axis — the two-force-member close. ΣM_x reads −6000 + 3000 + 3000 = 0.',
          svg: mech2ABoom({
            aria: 'The solved three dimensional boom with both cable tensions labelled 1125 newtons, the socket reaction 0 1500 0 along the boom axis, and the note that the moment balance about the x axis reads minus 6000 plus 3000 plus 3000 equals zero.',
            tLab: 'T = 1125 N',
            note: 'T = 1125 N per cable; reaction (0, 1500, 0) N — pure axial compression',
            title: 'the 3D boom solved: cables above the tip',
          }),
        },
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Why the anchors sit ABOVE the tip',
      text: 'The geometry is not decoration — it is the difference between a solvable problem and an impossible one. The load at the tip turns the boom about the $x$-axis with moment $-6000$ N·m; the cables must turn it BACK. Anchored above the tip ($z = 4 > 0$), their $z$-components pull at the arm 4 m and supply $+3000$ N·m each. Anchored BELOW the tip, the same cables would pull the SAME sense as the load about $x$ — the moment sum could never close, and no socket reaction, which passes through $O$, could repair it: the design would simply be wrong. When a 3D equilibrium refuses to close, check the sign of every moment contribution before blaming the algebra.',
    },
    {
      kind: 'para',
      text: 'The shaft witness closes the lesson where machines begin. A shaft along the $x$-axis runs in two journal bearings at $x = 0$ and $x = 0.8$ m; a pulley of radius $0.12$ m at $x = 0.4$ m carries belt tensions of 300 N and 100 N on opposite sides. The belt pair is a couple in the making: $(300 + 100) \\times 0.12 = 48$ N·m about the shaft axis, plus a net force of $(0, 200, 0)$ N. The bearings answer the force: the moment of the 200 N about the $z$-axis through them is $-0.4 \\times 200 = -80$ N·m, so $0.8 B_y = 80$ and $B_y = 100$ N, then $A_y = 200 - 100 = 100$ N. But the bearings, which are journal bearings, CANNOT answer the couple — a journal bearing pushes radially and has no grip on the axis. The resisting 48 N·m comes from the machine the shaft drives: the load on the other end of the belt. Equilibrium of the SHAFT-ALONE is impossible to close without it, and the honest free-body diagram says so out loud.',
    },
    {
      kind: 'example',
      title: 'The shaft: bearings at x = 0 and x = 0.8 m, a pulley of radius 0.12 m at x = 0.4 m, belt tensions 300 N and 100 N. Find the bearing reactions and the transmitted couple.',
      steps: [
        'Sol. Reduce the belt loads at the pulley: a net force $(0, 200, 0)$ N plus a couple $(300 + 100) \\times 0.12 = 48$ N·m about the shaft axis.',
        'Now, the force account: the bearings are journal bearings — two radial unknowns each, $A_y, A_z, B_y, B_z$; no $z$-forces act, so $A_z = B_z = 0$.',
        'Take moments about the $z$-axis: the 200 N at $x = 0.4$ gives $-0.4 \\times 200 = -80$ N·m; the bearings answer with $0.8 B_y$, so $B_y = 80/0.8 = 100$ N.',
        'Then, $\\Sigma F_y = 200 - A_y - B_y = 0$ gives $A_y = 100$ N — the bearings split the net force equally, the pulley sitting at midspan.',
        'The couple account: $\\Sigma M_x = 48 - M_r = 0$ needs a resisting couple of 48 N·m — which the bearings CANNOT supply; it comes from the driven machine.',
        'Hence $A_y = B_y = 100$ N (plus the external resisting couple 48 N·m): the shaft transmits 48 N·m of torque downstream.',
      ],
      answer: 'bearing reactions $A_y = B_y = 100$ N; the belt couple is 48 N·m about the shaft axis, resisted by the driven machine',
    },
    /* -------------------------------------------------------------- */
    /* 13. the witness census + how chains fail                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The witness census' },
    {
      kind: 'para',
      text: 'Every number this lesson has printed was recomputed by the engine before the prose was allowed to quote it — the component sums, the moment sums, the receipts. The table collects the witnesses in one place; each row is a self-contained audit trail from statement to check.',
    },
    {
      kind: 'table',
      caption: 'The witness census of Lesson 2.1 — every moment, couple and reaction with its verification receipt',
      head: ['Witness', 'Data', 'Result', 'Verification receipt'],
      rows: [
        ['Cross product', '$r = (3, 4)$, $F = (200, 150)$', '$M_O = -350$ N·m', '$3 \\times 150 - 4 \\times 200$; $|r||F|\\sin\\theta = 350$ with $\\theta = 16.260205°$'],
        ['Varignon', '500 N along $(4, 3)/5$ at $(6, 2)$', '$M_O = 1000$ N·m', '$6 \\times 300 - 2 \\times 400$; arm 2 m, $500 \\times 2 = 1000$'],
        ['Bracket', '260 N along $(-5, 12)/13$ at $(7, 1)$', '$M_O = 1780$ N·m', 'arm $89/13$ m; $260 \\times 89/13 = 1780$'],
        ['Axis moment', '$r = (2, 3, 5)$, $F = (30, -20, 60)$', '$M_a = 110$ N·m', '$r \\times F = (280, 30, -130)$; $(560 + 30 - 260)/3$'],
        ['Couple', '120 N pair, 0.5 m apart', '$-60$ N·m', 'the same about O, $P = (2, 1)$ and $Q = (-3, 5)$'],
        ['Transport', '400 N moved 3 m to O', 'couple 1200 N·m', 'moment about $P = (1, 5)$: 800 = 800'],
        ['Reduction', 'two forces + couple −50', '$R = (300, -400)$, $M_O = -1850$', 'single resultant cuts $x$-axis at 4.625 m; $4.625 \\times (-400) = -1850$'],
        ['Beam', '1200 N at 2 m of 6 m, pin + roller', '$R_A = 800$, $R_B = 400$ N', '$\\Sigma M_B$: $800 \\times 6 - 1200 \\times 4 = 0$'],
        ['Crank', '900 N at 0.25 m; cable arm 0.24 m', '$T = 937.5$ N', '$T \\times 0.24 = 225 = 900 \\times 0.25$'],
        ['Ladder', '400 N, $A = (0,0)$, $B = (4, 3)$', '$|N_A| = 480.740170$ N, $N_B = 266.666667$ N', 'concurrency at $(2, 3)$; $\\Sigma M_A$: $800 - 800 = 0$'],
        ['Boom', '1500 N at 4 m; cables 6 m above', '$T = 1125$ N, $O = (0, 1500, 0)$ N', '$\\Sigma M_x$: $-6000 + 3000 + 3000 = 0$; full sums zero'],
        ['Shaft', 'belt 300 + 100 N on $r = 0.12$ m', 'couple 48 N·m, $A_y = B_y = 100$ N', '$0.8 B_y = 80$; the couple resisted by the machine'],
      ],
    },
    {
      kind: 'para',
      text: 'And how do moment chains fail? The same five ways, examination after examination, and each failure mode has appeared somewhere in this lesson as a warned temptation.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'For example, the ARM failure: multiplying the force by the distance to its point of application instead of the perpendicular distance to its line of action — the $1250$ that should have been $-350$ in the first witness. Cure: resolve into components and use $M_O = xF_y - yF_x$.',
        'For example, the POINT failure: forgetting that a moment is ABOUT something. The same force gave 1200 N·m about O and −600 N·m about P in the point-dependence exercise; quoting "the moment" without its point is quoting nothing.',
        'For example, the FREE-VECTOR failure: attaching a couple to a point. Couples have no line of action; they slide anywhere, add like signed numbers, and measure identically from every reference — treating one like a force anchors a free object.',
        'For example, the TRANSMISSIBILITY OVERREACH: sliding a force along its line inside a DEFORMABLE body, or off its line anywhere. The principle is rigid-bodies-only, and even then only along the line; internal effects are Strength of Materials\u2019 territory.',
        'For example, the EXTRA-EQUATION failure: summing moments about two points and calling the results independent equations. The derivation of this lesson showed why the second moment equation is a COMBINATION of the first moment equation and the force equations — a check, never a fourth unknown-solver.',
      ],
    },
    /* -------------------------------------------------------------- */
    /* 14. terms + formula cards                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Terms and formulas to carry forward' },
    {
      kind: 'terms',
      items: [
        { term: 'moment of a force', def: 'The turning effect of a force about a point: $M_O = Fd$ with $d$ the perpendicular distance from $O$ to the line of action, or $\\vec M_O = \\vec r \\times \\vec F$ in vector form. Sign convention: counterclockwise positive.' },
        { term: 'moment arm', def: 'The perpendicular distance $d$ from the reference point to the line of action of the force — the only length that enters the moment, measured to the LINE, never to the point of application.' },
        { term: 'Varignon\u2019s theorem', def: 'The moment of a force about a point equals the sum of the moments of its components about that point: $M_O(\\vec F) = M_O(\\vec F_1) + M_O(\\vec F_2)$. Linearity of the moment in the force; the licence to resolve-then-add.' },
        { term: 'couple', def: 'Two forces, equal, opposite, parallel and non-collinear. Net force exactly zero; moment $M = Fd$ about EVERY point — a free vector. Couples add algebraically with signs, and equivalence is by moment alone.' },
        { term: 'equivalent systems', def: 'Two force systems are equivalent on a rigid body when they have the same resultant force and the same moment about one (hence every) point. The force–couple trade and the single-resultant reduction are the two daily constructions.' },
        { term: 'rigid-body equilibrium', def: 'The condition $\\Sigma \\vec F = 0$ AND $\\Sigma \\vec M_O = 0$: pushes balance and twists balance. Three scalar equations in 2D, six in 3D; the moment point is free, and the second moment equation is always a combination, not new information.' },
        { term: 'two-force member', def: 'A body held at exactly two points with no other loads: its two forces are equal, opposite and collinear — pure tension or compression along the line joining the points. The instant read of trusses and booms.' },
        { term: 'statically determinate', def: 'A support arrangement whose unknown count exactly matches the equation budget (3 in 2D, 6 in 3D). Fewer is partial constraint; more is indeterminate (solvable only with deformation theory); equal counts can still fail if the unknowns are parallel or concurrent — improper constraint.' },
      ],
    },
    {
      kind: 'formula',
      name: 'The moment law (about a point)',
      latex: 'M_O = Fd = |\\vec r|\\,|\\vec F|\\sin\\theta = xF_y - yF_x',
      note: 'Arm times force, cross-product magnitude, or component expansion — one number, one sign (CCW positive).',
    },
    {
      kind: 'formula',
      name: 'The moment about a given axis',
      latex: 'M_a = \\vec u_a \\cdot (\\vec r \\times \\vec F)',
      note: 'The scalar triple product: the projection of the moment onto the axis direction — what a hinge, bearing or shaft actually feels.',
    },
    {
      kind: 'formula',
      name: 'Varignon\u2019s theorem (moments of components)',
      latex: 'M_O(\\vec F_1 + \\vec F_2) = M_O(\\vec F_1) + M_O(\\vec F_2)',
      note: 'Resolve into convenient components and add their moments — exact, not approximate; the workhorse of oblique loads.',
    },
    {
      kind: 'formula',
      name: 'The couple law',
      latex: 'M = Fd \\quad \\text{(the same about every point — a free vector)}',
      note: 'Only the product survives: 120 × 0.5 = 60 × 1.0 = 240 × 0.25 = 60 N·m. Couples add sign-carried.',
    },
    {
      kind: 'formula',
      name: 'The rigid-body equilibrium equations (2D)',
      latex: '\\Sigma F_x = 0, \\quad \\Sigma F_y = 0, \\quad \\Sigma M_O = 0',
      note: 'Two force balances and one moment balance about ANY point — choose the point where unknowns cross.',
    },
    {
      kind: 'formula',
      name: 'The equilibrium equations (3D)',
      latex: '\\Sigma \\vec F = \\vec 0, \\quad \\Sigma \\vec M_O = \\vec 0 \\quad (6 \\text{ scalar equations})',
      note: 'Three force components and three moment components; the moment axes to pick are the ones the unknowns circle.',
    },
    {
      kind: 'formula',
      name: 'The determinacy census',
      latex: 'n_{\\text{unknowns}} \\begin{cases} = 3 & \\text{determinate (2D)} \\\\ > 3 & \\text{indeterminate} \\\\ < 3 & \\text{partial constraint} \\end{cases}',
      note: 'Run the census BEFORE solving: roller 1, pin 2, fixed 3 in 2D; ball-and-socket 3, journal 2, thrust 3 in 3D against a budget of 6.',
    },
    /* -------------------------------------------------------------- */
    /* 15. exam corner                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Exam corner: how moment problems are graded' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Four laws for the moment examination',
      text: '(1) Take moments about the point where unknowns CROSS — the pin trick: the crank witness solved for T = 937.5 N without the pin reaction appearing once, and graders award exactly the equation marks such economy signals. (2) Run the determinacy census BEFORE solving — a two-pin beam (4 unknowns) is indeterminate, and writing three equations for it forfeits the strategy mark even if the algebra is beautiful. (3) Read two-force members on sight: forces equal, opposite, collinear; and three-force bodies: concurrent or parallel — the ladder direction fell out of the concurrency theorem before any equation. (4) Never present a second moment equation as independent: it is a linear combination of the others (the derivation of this lesson), so label it a CHECK, not an equation — examiners specifically look for students solving four "independent" equations from a three-equation budget.',
    },
    {
      kind: 'para',
      text: 'Marks distribute the way the recipe runs. The free-body diagram with every support replaced by its census species is the first mark — the one that survives even if the algebra collapses. The moment equation about the well-chosen point is the second; the solve is the third; the receipt line (a second moment point, a force balance, a closure like $800 \\times 6 - 1200 \\times 4 = 0$) is the fourth. Units are not decoration: 937.5 without newtons is an incomplete statement of a tension, and N·m is not interchangeable with J even though the dimensions agree — the joule measures work, and no work is done by a moment that turns nothing.',
    },
    /* -------------------------------------------------------------- */
    /* 16. quiz                                                       */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The moment of a force about a point measures —',
          options: [
            'the pushing effect of the force, which equals its magnitude times the distance to its point of application',
            'the work the force does on the body as it moves along its line of action',
            'the change in the force\u2019s direction as it is transmitted through the body',
            'the turning effect of the force about that point — its magnitude times the perpendicular distance from the point to the line of action',
          ],
          answer: 3,
          explain: 'The moment is the turning effect: $M_O = Fd$ with $d$ the PERPENDICULAR distance from the point to the line of action — option (d). Option (a) uses the distance to the point of application, the classic arm failure (the first witness: 1250 instead of −350). Option (b) confuses moment with work — different quantities with suspiciously equal units, and no motion is needed for a moment to exist. Option (c) invents a non-existent effect: transmissibility says a force slides along its line UNCHANGED.',
        },
        {
          q: 'The moment of a couple is —',
          options: [
            'a sliding vector that may be moved only along the line joining the two forces',
            'a free vector: the same about every point in the plane, computable as $Fd$ with $d$ the distance between the lines of action',
            'zero, because the two forces of a couple cancel each other',
            'different at every point, so it must always be reported together with its reference point',
          ],
          answer: 1,
          explain: 'A couple\u2019s moment is a FREE VECTOR — the witness pair measured −60 N·m about O, P = (2, 1) and Q = (−3, 5) alike, because the resultant of the pair is zero and the shift terms cancel — option (b). Option (a) describes a FORCE (transmissibility). Option (c) confuses the net force (which is indeed zero) with the net twist (which is not: 48 N·m turned the shaft). Option (d) is the behaviour of a single force\u2019s moment, not a couple\u2019s.',
        },
        {
          q: 'Varignon\u2019s theorem states that the moment of a force about a point equals —',
          options: [
            'the sum of the moments of its components about that point',
            'the product of its magnitude with the distance to the reference point',
            'the moment of the resultant of all other forces acting on the body',
            'the perpendicular distance from the point to the line of action, divided by the force magnitude',
          ],
          answer: 0,
          explain: 'Varignon: $M_O(\\vec F) = M_O(\\vec F_1) + M_O(\\vec F_2)$ — the moment of a force is the SUM OF THE MOMENTS of its components, by linearity — option (a). The witness: 500 N along $(4, 3)/5$ at $(6, 2)$ gave $6 \\times 300 - 2 \\times 400 = 1000$, matching the direct arm read $500 \\times 2$. Option (b) is the moment law itself, not Varignon\u2019s extension of it. Option (c) is equilibrium talk, not a theorem about one force. Option (d) inverts the law and produces units of m/N.',
        },
        {
          q: 'A planar body is held by TWO pins (four unknown force components in total). The body is —',
          options: [
            'statically determinate, because two supports are always enough for a 2D body',
            'partially constrained, because two pins cannot resist any moment',
            'statically indeterminate to the first degree — four unknowns against only three independent 2D equations',
            'in improper constraint, because pin reactions are always vertical',
          ],
          answer: 2,
          explain: 'The 2D budget is exactly 3 equations ($\\Sigma F_x$, $\\Sigma F_y$, $\\Sigma M_O$); two pins supply 4 unknowns, so the arrangement is INDETERMINATE of degree one — option (c): statics alone cannot split the load between the pins; deformation theory must. Option (a) counts supports instead of unknowns. Option (b) misuses the term: partial constraint means FEWER unknowns than equations. Option (d) is false — pins push in both components — and improper constraint is about parallel or concurrent unknowns, which two distinct pins need not be.',
        },
        {
          q: 'In the boom witness — socket at the origin, boom 4 m along +y, cables of length 6 m to anchors above the tip, W = 1500 N at the tip — the tension in each cable is —',
          options: [
            '750 N, half the load shared equally between the two cables',
            '1500 N, one full load per cable because the socket carries nothing',
            '2250 N, because each cable\u2019s z-component is only two-thirds of its tension',
            '1125 N, from ΣM_x = 0: −6000 + 2 × (8T/3) = 0',
          ],
          answer: 3,
          explain: 'Moments about the $x$-axis: the load gives $-4 \\times 1500 = -6000$ N·m; each cable\u2019s $z$-component $2T/3$ pulls at arm 4 m for $8T/3$; so $T = 6000 \\times 3/16 = 1125$ N — option (d). Option (a) ignores that the cables are oblique: their tensions exceed their shares of the load. Option (b) forgets the socket entirely — it carries $(0, 1500, 0)$, the full load along the boom. Option (c) has the right flavor (tension exceeds the lifted share) but the wrong arithmetic: each cable lifts only 750 N vertically while pulling 375 N sideways, and the moment balance fixes T at 1125 N exactly.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 17. graded exercises (15, L1–L6, full Cengage chains)          */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — moments, couples and rigid-body equilibrium',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'A 150 N force acts perpendicular to a 0.4 m lever arm. Compute the moment about the pivot, and state its sense.',
              solution: [
                'Sol. The force is already perpendicular, so the full arm counts: $M = Fd$ with $d = 0.4$ m.',
                'Compute: $M = 150 \\times 0.4 = 60$ N·m.',
                'The sense is the sense of the turning the force would produce about the pivot — counterclockwise if the force points up to the right of the pivot, clockwise in the mirrored case; the magnitude is 60 N·m either way.',
                'Hence $M = 60$ N·m, perpendicular push, full arm.',
              ],
              answer: '$M = 150 \\times 0.4 = 60$ N·m about the pivot',
            },
            {
              q: 'A 200 N force acts on a 0.5 m arm at 30° to the arm\u2019s direction. Compute the moment about the pivot.',
              solution: [
                'Sol. Only the perpendicular component of the force turns the body, so the effective arm shrinks by $\\sin 30°$.',
                'Compute: $M = 200 \\times 0.5 \\times \\sin 30° = 100 \\times 0.5 = 50$ N·m.',
                'Equivalently: the perpendicular distance from the pivot to the line of action is $0.5 \\sin 30° = 0.25$ m, and $200 \\times 0.25 = 50$ N·m.',
                'Hence $M = 50$ N·m — half the perpendicular-push value, exactly the factor $\\sin 30°$.',
              ],
              answer: '$M = 200 \\times 0.5 \\times \\sin 30° = 50$ N·m',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'A force F = (100, −250) N acts at the point (5, 2) m. Find the moment about the origin and name its sense.',
              solution: [
                'Sol. Use the component form $M_O = xF_y - yF_x$ — no perpendicular distances needed.',
                'Substitute: $M_O = 5 \\times (-250) - 2 \\times 100 = -1250 - 200 = -1450$ N·m.',
                'The negative sign says the turning is CLOCKWISE about the origin.',
                'Check by Varignon if desired: the 100 N component alone gives $-2 \\times 100 = -200$, the $-250$ N component alone gives $5 \\times (-250) = -1250$, and the sum $-1450$ N·m is the moment of the whole force.',
                'Hence $M_O = -1450$ N·m, clockwise.',
              ],
              answer: '$M_O = 5(-250) - 2(100) = -1450$ N·m (clockwise)',
            },
            {
              q: 'A 260 N force acts at B = (7, 1) m along the direction (−5, 12)/13. Find the moment about O, keeping exact fractions.',
              solution: [
                'Sol. The direction triple $(-5, 12, 13)$ gives integer components: $F_x = 260 \\times (-5)/13 = -100$ N and $F_y = 260 \\times 12/13 = 240$ N.',
                'Now, the component moment: $M_O = 7 \\times 240 - 1 \\times (-100) = 1680 + 100 = 1780$ N·m.',
                'Check with the arm: the perpendicular distance from $O$ to the line of action is $d = |7 \\times 12/13 + 5/13| = 89/13$ m — keep the fraction.',
                'So, the direct read: $M_O = 260 \\times 89/13 = 20 \\times 89 = 1780$ N·m — exact agreement with no rounding anywhere.',
                'Hence $M_O = 1780$ N·m CCW, with the arm exactly $89/13$ m.',
              ],
              answer: '$M_O = 1780$ N·m CCW (arm $89/13$ m; $260 \\times 89/13 = 1780$)',
            },
            {
              q: 'A force (0, 300) N acts at the point (4, 0) m. Compute its moment about O = (0, 0) and about P = (6, 0), and explain why the two differ.',
              solution: [
                'Sol. About $O$: $M_O = 4 \\times 300 = 1200$ N·m, counterclockwise.',
                'Now, about $P = (6, 0)$: the force acts 2 m to the LEFT of $P$, so $M_P = (4 - 6) \\times 300 = -600$ N·m — clockwise, and smaller.',
                'The moments differ because a moment is always ABOUT a point: the same force has a different perpendicular distance to different points.',
                'Note the check the other way: the difference $1200 - (-600) = 1800$ equals the moment about $O$ of the same force viewed from $P$ shifted — the shift term $\\vec{OP} \\times \\vec F$ of the moment-point derivation.',
                'Hence 1200 N·m about O and −600 N·m about P: point-dependence made visible.',
              ],
              answer: 'about O: $1200$ N·m CCW; about P = (6, 0): $(4 - 6) \\times 300 = -600$ N·m CW',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Two couples act on a body: +45 N·m (counterclockwise) and 60 N·m (clockwise). Find the net couple, and name the equivalent single arrangement.',
              solution: [
                'Sol. Couples add algebraically with their signs — no geometry of positions enters.',
                'Sign them: $M_1 = +45$ N·m and $M_2 = -60$ N·m (clockwise is negative).',
                'Add: $M = 45 - 60 = -15$ N·m — a net 15 N·m clockwise couple.',
                'Any arrangement with $Fd = 15$ and clockwise sense is equivalent: 30 N across 0.5 m, 15 N across 1 m, or 60 N across 0.25 m — the register of the lesson.',
                'Hence the net couple is $-15$ N·m, i.e. 15 N·m clockwise.',
              ],
              answer: '$M = +45 - 60 = -15$ N·m (15 N·m clockwise)',
            },
            {
              q: 'Move the force (0, 400) N acting at A = (3, 0) m to the origin O. State the equivalent system, and verify the equivalence about P = (1, 5).',
              solution: [
                'Sol. The transport couple equals the moment of the original force about the destination: $3 \\times 400 = 1200$ N·m CCW.',
                'So, the equivalent system at $O$ is the force $(0, 400)$ N plus the free-vector couple $+1200$ N·m.',
                'Now, verify about $P = (1, 5)$: the original gives $(3 - 1) \\times 400 = 800$ N·m.',
                'And, the transported system gives $(0 - 1) \\times 400 + 1200 = -400 + 1200 = 800$ N·m — identical.',
                'Hence: force $(0, 400)$ N at O plus a 1200 N·m CCW couple; both systems give 800 N·m about P.',
              ],
              answer: 'the force at $O$ plus a $1200$ N·m CCW couple; moment about $P$: 800 = 800',
            },
            {
              q: 'Reduce about O: a (300, 0) N force at (0, 2) m, a (0, −400) N force at (3, 1) m, and an applied couple of −50 N·m. Give R, M_O, and the intercept of the single resultant on the x-axis.',
              solution: [
                'Sol. The resultant: $\\vec R = (300, -400)$ N, with $|\\vec R| = 500$ N — the 3-4-5 family.',
                'Now, the moments about $O$: $(0 \\times 0 - 2 \\times 300) + (3 \\times (-400) - 1 \\times 0) = -600 - 1200 = -1800$ N·m, plus the applied couple: $M_O = -1850$ N·m.',
                'The single-resultant line: place $\\vec R$ at $(x, 0)$ on the $x$-axis; its moment is $x \\times (-400)$, and $x \\times (-400) = -1850$ gives $x = 4.625$ m.',
                'Check the receipt: $4.625 \\times (-400) = -1850$ N·m exactly — the books close.',
                'Hence $\\vec R = (300, -400)$ N, $M_O = -1850$ N·m, and the single resultant cuts the $x$-axis at $x = 4.625$ m.',
              ],
              answer: '$\\vec R = (300, -400)$ N, $|\\vec R| = 500$ N; $M_O = -1850$ N·m; single resultant at $x = 4.625$ m',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'The 6 m beam: pin A at the left end, roller B at the right end, a 1200 N load 2 m from A. Find both reactions and close the audit with ΣM_B.',
              solution: [
                'Sol. Free-body diagram: $A_x$, $A_y$ at the pin, $R_B$ vertical at the roller, the 1200 N load at $x = 2$ m — three unknowns, three equations: determinate.',
                'Now, moments about $A$ (the pin unknowns pass through it): $1200 \\times 2 - R_B \\times 6 = 0$, so $R_B = 2400/6 = 400$ N.',
                'Then, $\\Sigma F_y$: $R_A = 1200 - 400 = 800$ N, and $\\Sigma F_x$ gives $A_x = 0$.',
                'Check with $\\Sigma M_B$: $800 \\times 6 - 1200 \\times 4 = 4800 - 4800 = 0$ — closes.',
                'Hence $R_A = 800$ N and $R_B = 400$ N, both upward.',
              ],
              answer: '$R_A = 800$ N, $R_B = 400$ N (ΣM_B: $800 \\times 6 - 1200 \\times 4 = 0$)',
              figures: [
                {
                  caption: 'The beam free-body diagram for the solve: pin A (two components), roller B (one vertical unknown), the 1200 N load at 2 m of the 6 m span, and the computed reactions 800 N and 400 N. Taking ΣM_A first kills both pin unknowns; ΣM_B is the closing check.',
                  svg: mech2ABeamFbd({ aria: 'A six metre beam with a pin at the left end, a roller at the right end, a 1200 newton load two metres from the left, and the computed reactions of 800 newtons at the pin and 400 newtons at the roller.' }),
                },
              ],
            },
            {
              q: 'The crank: a 900 N force acts at C with a 0.25 m arm about the pin A; a cable through B = (0.4, 0.6) m along (4, 3)/5 holds the bracket. Find the cable tension.',
              solution: [
                'Sol. The cable\u2019s perpendicular distance from $A$: $|0.4 \\times 3/5 - 0.6 \\times 4/5| = |6/25 - 12/25| = 6/25 = 0.24$ m.',
                'Now, moments about $A$ — both pin unknowns pass through the pin and never enter: $T \\times 0.24 = 900 \\times 0.25$.',
                'So, $T = 225/0.24 = 937.5$ N exactly.',
                'Check the moment magnitudes: the load side is $900 \\times 0.25 = 225$ N·m; the cable side is $937.5 \\times 0.24 = 225$ N·m — equal.',
                'Hence $T = 937.5$ N, obtained without writing a single pin component.',
              ],
              answer: '$T = 900 \\times 0.25/0.24 = 937.5$ N',
              figures: [
                {
                  caption: 'The crank arm geometry for the solve: the pin A, the 0.25 m load arm to the 900 N force, the cable line through B = (0.4, 0.6) along (4, 3)/5, and the dashed 0.24 m perpendicular from A to that line — T × 0.24 balances 900 × 0.25, and the pin unknowns never enter the equation.',
                  svg: mech2ACrank({ aria: 'The crank bracket with a pin at A, a 900 newton load on a 0.25 metre arm, and a cable through the point 0.4 comma 0.6 along the direction four comma three over five with a dashed 0.24 metre perpendicular arm from the pin to the cable line.' }),
                },
              ],
            },
            {
              q: 'A 600 N child sits 2 m from a see-saw pivot. How far from the pivot must a 750 N adult sit to balance it, and what does the pivot then carry?',
              solution: [
                'Sol. Balance the moments about the pivot: $600 \\times 2 = 750 \\times d$.',
                'So, $d = 1200/750 = 1.6$ m from the pivot, on the opposite side.',
                'The pivot force passes through the pivot — zero arm — so it never enters the moment equation.',
                'The force balance gives it: the pivot carries $600 + 750 = 1350$ N upward.',
                'Hence the adult sits 1.6 m from the pivot, and the pivot carries 1350 N.',
              ],
              answer: '$d = 600 \\times 2/750 = 1.6$ m; the pivot carries $1350$ N upward',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'The ladder: 400 N weight at (2, 1.5) m, foot at A = (0, 0) on smooth ground, top at B = (4, 3) m on a smooth wall. Find both reactions, using the three-force theorem.',
              solution: [
                'Sol. Three non-parallel forces — weight, ground normal, wall normal — must be CONCURRENT.',
                'Locate the point: the weight\u2019s line is $x = 2$; the wall normal\u2019s line is $y = 3$; they meet at $(2, 3)$, so $\\vec N_A$ acts from $A$ along $(2, 3)$: write $\\vec N_A = t(2, 3)$.',
                'Now, the vertical balance: $3t = 400$ gives $t = 400/3$, so $\\vec N_A = (800/3, 400)$ N.',
                'Then, the horizontal balance: $N_B = 800/3 = 266.666667$ N; the magnitude $|\\vec N_A| = (400/3)\\sqrt{13} = 480.740170$ N.',
                'Check with $\\Sigma M_A$: $(800/3) \\times 3 - 400 \\times 2 = 800 - 800 = 0$ — closes.',
                'Hence $\\vec N_A = (800/3, 400)$ N at 480.740170 N along $(2, 3)$, and $N_B = 266.666667$ N horizontal.',
              ],
              answer: '$\\vec N_A = (800/3, 400)$ N with $|\\vec N_A| = 480.740170$ N along $(2, 3)$; $N_B = 800/3 = 266.666667$ N',
              figures: [
                {
                  caption: 'The ladder concurrency diagram: the weight line x = 2 and the wall-normal line y = 3 cross at (2, 3), forcing the ground reaction along (2, 3) from A — magnitudes 480.740170 N and 266.666667 N, with the ΣM_A receipt (800/3) × 3 − 400 × 2 = 0.',
                  svg: mech2ALadder({ aria: 'The ladder solve diagram: a ladder from the origin to four comma three with the 400 newton weight at the midpoint, the concurrency point at two comma three, the ground reaction 480.740170 newtons along two comma three, and the wall reaction 266.666667 newtons.' }),
                },
              ],
            },
            {
              q: 'The boom: ball-and-socket O at the origin, boom 4 m along +y to A = (0, 4, 0), cables to B = (2, 0, 4) and C = (−2, 0, 4), W = 1500 N down at A. Find the cable tensions and the socket reaction, and close both accounts.',
              solution: [
                'Sol. Cable geometry: $\\vec{AB} = (2, -4, 4)$, $|\\vec{AB}| = 6$, unit $(1, -2, 2)/3$; by mirror symmetry $\\vec{AC}/6 = (-1, -2, 2)/3$.',
                'Now, moments about the $x$-axis: the weight gives $-4 \\times 1500 = -6000$ N·m; each cable\u2019s $z$-part $2T/3$ at arm 4 m gives $+8T/3$.',
                'So, $-6000 + 2 \\times 8T/3 = 0$ gives $T = 6000 \\times 3/16 = 1125$ N per cable.',
                'The cable vectors: $(375, -750, 750)$ and $(-375, -750, 750)$ N; the force balance returns $\\vec O = (0, 1500, 0)$ N.',
                'Close both accounts: the force sum $\\vec T_{AB} + \\vec T_{AC} + \\vec W + \\vec O = \\vec 0$, and the moment sum about $O$ is $(-6000, 0, 0) + (3000, 0, -1500) + (3000, 0, 1500) = \\vec 0$.',
                'Hence $T = 1125$ N per cable and $\\vec O = (0, 1500, 0)$ N — pure axial compression along the boom.',
              ],
              answer: '$T = 1125$ N per cable; $\\vec O = (0, 1500, 0)$ N — both force and moment sums close to zero',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'The shaft: journal bearings at x = 0 and x = 0.8 m, a pulley of radius 0.12 m at x = 0.4 m carrying belt tensions of 300 N and 100 N. Find the bearing reactions and the couple the shaft transmits, and name what resists that couple.',
              solution: [
                'Sol. Reduce the belt loads at the pulley centre: net force $(0, 200, 0)$ N plus a couple $(300 + 100) \\times 0.12 = 48$ N·m about the shaft axis.',
                'Now, moments about the $z$-axis through the bearings: $-0.4 \\times 200 + 0.8 B_y = 0$, so $B_y = 80/0.8 = 100$ N.',
                'Then, $\\Sigma F_y$: $200 - A_y - B_y = 0$ gives $A_y = 100$ N; no $z$-forces act, so $A_z = B_z = 0$.',
                'The couple: journal bearings push radially only — they CANNOT supply the 48 N·m about the shaft axis; the resisting couple comes from the machine the shaft drives.',
                'Hence $A_y = B_y = 100$ N, and the shaft transmits a 48 N·m couple downstream — equilibrium of the shaft alone is impossible without the driven load.',
              ],
              answer: 'bearing reactions $A_y = B_y = 100$ N; the belt couple is 48 N·m, resisted by the driven machine',
              figures: [
                {
                  caption: 'The shaft–belt couple diagram: the 300 N and 100 N belt strands on opposite sides of the 0.12 m pulley load the shaft with a 48 N·m couple about its axis plus a net 200 N force, which the bearings at 0.8 m split into 100 N each — the couple itself must be resisted by the machine the shaft drives.',
                  svg: mech2AShaft({ aria: 'A shaft along the x axis with journal bearings at zero and 0.8 metres, a pulley of radius 0.12 metres at 0.4 metres, belt tensions of 300 newtons up and 100 newtons down on opposite sides, a 48 newton metre couple arc, and bearing reactions of 100 newtons each.' }),
                },
              ],
            },
            {
              q: 'A force F = (30, −20, 60) N acts at r = (2, 3, 5) m. Compute the full moment vector about O and the moment about the axis (2, 1, 2)/3, verifying every step.',
              solution: [
                'Sol. The cross product: $\\vec r \\times \\vec F = (3 \\times 60 - 5 \\times (-20),\\ 5 \\times 30 - 2 \\times 60,\\ 2 \\times (-20) - 3 \\times 30)$.',
                'So, $\\vec r \\times \\vec F = (280, 30, -130)$ N·m — the full moment vector about $O$.',
                'Now, verify the axis direction: $2^2 + 1^2 + 2^2 = 9$, so $(2, 1, 2)/3$ is a unit vector.',
                'Project: $M_a = (2 \\times 280 + 1 \\times 30 + 2 \\times (-130))/3 = (560 + 30 - 260)/3 = 330/3 = 110$ N·m.',
                'Check the door reading of the same formula: a 40 N push at 0.9 m perpendicular gives 36 N·m; at $30°$ off, $40 \\times 0.9 \\cos 30° = 31.176915$ N·m — the projection pattern is the same.',
                'Hence $\\vec M_O = (280, 30, -130)$ N·m and $M_a = 110$ N·m about $(2, 1, 2)/3$.',
              ],
              answer: '$\\vec r \\times \\vec F = (280, 30, -130)$ N·m; $M_a = 110$ N·m about the axis $(2, 1, 2)/3$',
            },
          ],
        },
      ],
    },
  ],
}
