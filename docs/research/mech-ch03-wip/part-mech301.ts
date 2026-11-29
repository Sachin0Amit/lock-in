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
  red: '#dc2626', // compression / negative verdict
  green: '#16a34a', // tension — structure strokes, node circles
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // light separators
  faint: '#5eead4', // faint dots, unpicked borders
  white: '#ffffff',
  paper: '#fffdf5',
}
const f31 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* mech3A SVG helpers (plain text only — no $, minus is U+2212)        */
/* ------------------------------------------------------------------ */
const r31 = (v: number): number => Math.round(v * 10) / 10

const mech3ATxt = (
  x: number, y: number, s: string,
  size = 13, color = c31.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${r31(x)}" y="${r31(y)}" font-family="${f31}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const mech3ALine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c31.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${r31(x1)}" y1="${r31(y1)}" x2="${r31(x2)}" y2="${r31(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const mech3ADot = (x: number, y: number, color = c31.ink, r = 4): string =>
  `<circle cx="${r31(x)}" cy="${r31(y)}" r="${r}" fill="${color}"/>`

const mech3ACircle = (x: number, y: number, r: number, fill: string, stroke: string, w = 2.4): string =>
  `<circle cx="${r31(x)}" cy="${r31(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const mech3AHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${r31(x)},${r31(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const mech3AArrow = (
  x1: number, y1: number, x2: number, y2: number, color = c31.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return mech3ALine(x1, y1, x2, y2, color, w, dash) + mech3AHead(x2, y2, a, color, 8.5)
}

const mech3ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const mech3ARect = (x: number, y: number, w: number, h: number, fill: string, stroke: string): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`

/* ------------------------------------------------------------------ */
/* the triangle builder — F1, the Ex1/Ex8/Ex9 solution figures          */
/* A(0,0) B(4,0) C(cx,cy); labels auto-offset OUTWARD along the normal  */
/* ------------------------------------------------------------------ */
const mech3ATri = (o: {
  aria: string
  title: string
  foot: string
  C?: [number, number]
  k?: number
  apexV?: number
  apexH?: number
  memAB: [string, string]
  memAC: [string, string]
  memBC: [string, string]
  rAx?: number
  rAy?: number
  rBy?: number
}): string => {
  const W = 660, H = 440
  const k = o.k ?? 78
  const Ax = 150, Ay = 330
  const C = o.C ?? [2, 3]
  const Bx = Ax + 4 * k
  const Cx = Ax + C[0] * k
  const Cy = Ay - C[1] * k
  const parts: string[] = []
  parts.push(mech3ATxt(330, 34, o.title, 13, c31.ink, 'middle', '700'))
  // the three members, strokes in T/C colours
  parts.push(mech3ALine(Ax, Ay, Bx, Ay, o.memAB[1], 4))
  parts.push(mech3ALine(Ax, Ay, Cx, Cy, o.memAC[1], 4))
  parts.push(mech3ALine(Bx, Ay, Cx, Cy, o.memBC[1], 4))
  // member labels: outward normal offsets (end-anchored left, start-anchored right)
  const G = [(Ax + Bx + Cx) / 3, (Ay + Ay + Cy) / 3]
  const outward = (px: number, py: number, dx: number, dy: number): [number, number] => {
    const L = Math.hypot(dx, dy)
    const n1: [number, number] = [dy / L, -dx / L]
    return (G[0]! - px) * n1[0]! + (G[1]! - py) * n1[1]! > 0 ? [-n1[0]!, -n1[1]!] : n1
  }
  {
    const mx = (Ax + Cx) / 2, my = (Ay + Cy) / 2
    const n = outward(mx, my, Cx - Ax, Cy - Ay)
    parts.push(mech3ATxt(mx + 20 * n[0], my + 20 * n[1], o.memAC[0], 12.5, c31.ink, n[0]! < 0 ? 'end' : 'start'))
  }
  {
    const mx = (Bx + Cx) / 2, my = (Ay + Cy) / 2
    const n = outward(mx, my, Cx - Bx, Cy - Ay)
    parts.push(mech3ATxt(mx + 20 * n[0], my + 20 * n[1], o.memBC[0], 12.5, c31.ink, n[0]! < 0 ? 'end' : 'start'))
  }
  parts.push(mech3ATxt((Ax + Bx) / 2, Ay - 24, o.memAB[0], 12.5, c31.ink))
  // node dots + labels
  parts.push(mech3ADot(Ax, Ay, c31.ink, 5))
  parts.push(mech3ATxt(Ax - 14, Ay - 8, 'A (0, 0)', 12, c31.ink, 'end'))
  parts.push(mech3ADot(Bx, Ay, c31.ink, 5))
  parts.push(mech3ATxt(Bx + 14, Ay - 8, 'B (4, 0)', 12, c31.ink, 'start'))
  parts.push(mech3ADot(Cx, Cy, c31.ink, 5))
  parts.push(mech3ATxt(Cx - 18, Cy + 8, `C (${C[0]}, ${C[1]})`, 12, c31.ink, 'end'))
  // the loads at C
  if (o.apexV !== undefined) {
    parts.push(mech3AArrow(Cx, Cy - 48, Cx, Cy - 6, c31.orange, 3))
    parts.push(mech3ATxt(Cx + 14, Cy - 26, `${o.apexV} N`, 12.5, c31.orange, 'start'))
  }
  if (o.apexH !== undefined) {
    parts.push(mech3AArrow(Cx + 8, Cy - 4, Cx + 82, Cy - 4, c31.orange, 3))
    parts.push(mech3ATxt(Cx + 90, Cy, `${o.apexH} N`, 12.5, c31.orange, 'start'))
  }
  // supports + reactions
  parts.push(`<polygon points="${Ax},${Ay + 6} ${Ax - 10},${Ay + 20} ${Ax + 10},${Ay + 20}" fill="${c31.panel2}" stroke="${c31.green}" stroke-width="2.4"/>`)
  parts.push(mech3ACircle(Bx, Ay + 14, 7, c31.panel2, c31.green, 2.4))
  if (o.rAy !== undefined && o.rAy !== 0) {
    if (o.rAy > 0) parts.push(mech3AArrow(Ax, 398, Ax, 356, c31.green, 3))
    else parts.push(mech3AArrow(Ax, 356, Ax, 398, c31.green, 3))
    parts.push(mech3ATxt(Ax - 14, 392, `R_A = ${Math.abs(o.rAy)} N`, 12, c31.green, 'end', '700'))
  }
  if (o.rAx !== undefined && o.rAx !== 0) {
    parts.push(mech3AArrow(Ax - 16, Ay, Ax - 86, Ay, c31.green, 3))
    parts.push(mech3ATxt(Ax - 92, Ay + 4, `${Math.abs(o.rAx)} N`, 12, c31.green, 'end', '700'))
  }
  if (o.rBy !== undefined && o.rBy !== 0) {
    parts.push(mech3AArrow(Bx, 398, Bx, 360, c31.green, 3))
    parts.push(mech3ATxt(Bx + 14, 392, `R_B = ${o.rBy} N`, 12, c31.green, 'start', '700'))
  }
  parts.push(mech3ATxt(330, 426, o.foot, 12.5, c31.tealInk))
  return mech3ASvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* the king post builder — F2 (apex only, BD = 0) and F3 (both loads)   */
/* A(0,0) B(3,0) C(6,0) D(3,4) at k = 58; every label placed clear      */
/* ------------------------------------------------------------------ */
const mech3AKing = (o: {
  aria: string
  title: string
  foot: string
  apexV: number
  midV?: number
  memAD: string
  memCD: string
  memAB: string
  memBC: string
  bdLabel: [string, string]
  bdColor: string
  bdDash?: boolean
  rA: string
  rC: string
}): string => {
  const W = 660, H = 440
  const A: [number, number] = [159, 330]
  const B: [number, number] = [333, 330]
  const C: [number, number] = [507, 330]
  const D: [number, number] = [333, 98]
  const parts: string[] = []
  parts.push(mech3ATxt(330, 30, o.title, 13, c31.ink, 'middle', '700'))
  // members: chord in tension green, rafters in compression red, the post per case
  parts.push(mech3ALine(A[0], A[1], B[0], B[1], c31.green, 4))
  parts.push(mech3ALine(B[0], B[1], C[0], C[1], c31.green, 4))
  parts.push(mech3ALine(A[0], A[1], D[0], D[1], c31.red, 4))
  parts.push(mech3ALine(C[0], C[1], D[0], D[1], c31.red, 4))
  if (o.bdDash) parts.push(mech3ALine(B[0], B[1], D[0], D[1], c31.panel, 10))
  parts.push(mech3ALine(B[0], B[1], D[0], D[1], o.bdColor, o.bdDash ? 3.5 : 4, o.bdDash ? '7 5' : ''))
  // member labels
  parts.push(mech3ATxt(232, 206, o.memAD, 12.5, c31.ink, 'end'))
  parts.push(mech3ATxt(448, 206, o.memCD, 12.5, c31.ink, 'start'))
  parts.push(mech3ATxt(258, 306, o.memAB, 12.5, c31.ink))
  parts.push(mech3ATxt(408, 306, o.memBC, 12.5, c31.ink))
  parts.push(mech3ATxt(349, 246, o.bdLabel[0], 12.5, o.bdColor === c31.red ? c31.red : c31.green, 'start', '700'))
  parts.push(mech3ATxt(349, 274, o.bdLabel[1], 12, c31.ink, 'start'))
  // node dots + labels
  parts.push(mech3ADot(A[0], A[1], c31.ink, 5))
  parts.push(mech3ATxt(A[0] - 14, A[1] - 8, 'A (0, 0)', 12, c31.ink, 'end'))
  parts.push(mech3ADot(B[0], B[1], c31.ink, 5))
  parts.push(mech3ATxt(348, 354, 'B (3, 0)', 12, c31.ink, 'start'))
  parts.push(mech3ADot(C[0], C[1], c31.ink, 5))
  parts.push(mech3ATxt(C[0] + 14, C[1] - 8, 'C (6, 0)', 12, c31.ink, 'start'))
  parts.push(mech3ADot(D[0], D[1], c31.ink, 5))
  parts.push(mech3ATxt(D[0] - 12, D[1] - 6, 'D (3, 4)', 12, c31.ink, 'end'))
  // the loads
  parts.push(mech3AArrow(D[0], 50, D[0], 90, c31.orange, 3))
  parts.push(mech3ATxt(D[0] + 12, 72, `${o.apexV} N`, 12.5, c31.orange, 'start'))
  if (o.midV !== undefined) {
    parts.push(mech3AArrow(B[0], 262, B[0], 318, c31.orange, 3))
    parts.push(mech3ATxt(B[0] - 12, 280, `${o.midV} N`, 12.5, c31.orange, 'end'))
  }
  // supports + reactions
  parts.push(mech3AArrow(A[0], 398, A[0], 356, c31.green, 3))
  parts.push(mech3ATxt(A[0] - 14, 392, o.rA, 12, c31.green, 'end', '700'))
  parts.push(`<polygon points="${A[0]},${A[1] + 6} ${A[0] - 10},${A[1] + 20} ${A[0] + 10},${A[1] + 20}" fill="${c31.panel2}" stroke="${c31.green}" stroke-width="2.4"/>`)
  parts.push(mech3ACircle(C[0], 344, 7, c31.panel2, c31.green, 2.4))
  parts.push(mech3AArrow(C[0], 398, C[0], 360, c31.green, 3))
  parts.push(mech3ATxt(C[0] + 14, 392, o.rC, 12, c31.green, 'start', '700'))
  parts.push(mech3ATxt(330, 426, o.foot, 12.5, c31.tealInk))
  return mech3ASvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F4 — the joint-order decision diagram (the at-most-2 rule + badges)  */
/* ------------------------------------------------------------------ */
const mech3AOrder = (o: { aria: string }): string => {
  const W = 660, H = 420
  const parts: string[] = []
  parts.push(mech3ATxt(330, 34, 'the joint-order rule: solve where the unknowns are fewest', 13, c31.ink, 'middle', '700'))
  parts.push(mech3ARect(36, 70, 276, 140, c31.panel, c31.green))
  parts.push(mech3ATxt(174, 98, 'THE JOINT-ORDER RULE', 13, c31.ink, 'middle', '700'))
  parts.push(mech3ATxt(174, 126, 'each joint gives 2 equations,', 12, c31.ink))
  parts.push(mech3ATxt(174, 148, 'so a joint can be solved only when', 12, c31.ink))
  parts.push(mech3ATxt(174, 170, 'at most 2 member forces are unknown', 12, c31.ink))
  parts.push(mech3ATxt(174, 192, 'reactions come first (whole body)', 12, c31.tealInk))
  parts.push(mech3ARect(36, 272, 276, 84, c31.panel2, c31.amber))
  parts.push(mech3ATxt(174, 296, 'THE COUNT BEHIND THE ORDER', 13, c31.ink, 'middle', '700'))
  parts.push(mech3ATxt(174, 322, '2j joint equations, m + 3 unknowns', 12, c31.ink))
  parts.push(mech3ATxt(174, 344, 'determinate exactly when m + 3 = 2j', 12, c31.tealInk))
  // the mini king post with the solve-order badges: A, D, B, C
  const A: [number, number] = [370, 330]
  const B: [number, number] = [478, 330]
  const C: [number, number] = [586, 330]
  const D: [number, number] = [478, 186]
  parts.push(mech3ALine(A[0], A[1], B[0], B[1], c31.ink, 3.5))
  parts.push(mech3ALine(B[0], B[1], C[0], C[1], c31.ink, 3.5))
  parts.push(mech3ALine(A[0], A[1], D[0], D[1], c31.ink, 3.5))
  parts.push(mech3ALine(B[0], B[1], D[0], D[1], c31.ink, 3.5))
  parts.push(mech3ALine(C[0], C[1], D[0], D[1], c31.ink, 3.5))
  parts.push(mech3ADot(A[0], A[1], c31.ink, 4.5))
  parts.push(mech3ADot(B[0], B[1], c31.ink, 4.5))
  parts.push(mech3ADot(C[0], C[1], c31.ink, 4.5))
  parts.push(mech3ADot(D[0], D[1], c31.ink, 4.5))
  parts.push(mech3ATxt(362, 318, 'A', 12.5, c31.ink, 'end'))
  parts.push(mech3ATxt(462, 356, 'B', 12.5, c31.ink, 'end'))
  parts.push(mech3ATxt(598, 318, 'C', 12.5, c31.ink, 'start'))
  parts.push(mech3ATxt(490, 178, 'D', 12.5, c31.ink, 'start'))
  const badge = (bx: number, by: number, n: string): void => {
    parts.push(mech3ACircle(bx, by, 11, c31.panel2, c31.orange, 2.6))
    parts.push(mech3ATxt(bx, by + 4.5, n, 12, c31.ink, 'middle', '700'))
  }
  badge(350, 352, '1')
  badge(456, 176, '2')
  badge(500, 356, '3')
  badge(606, 352, '4')
  parts.push(mech3ATxt(174, 240, 'solve order: A, then D, then B; C closes', 12.5, c31.tealInk))
  parts.push(mech3ATxt(330, 400, 'reactions first; then walk to joints with at most 2 unknowns', 12.5, c31.tealInk))
  return mech3ASvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F5 — the zero-force rules panel (two mini joints, two verdicts)      */
/* ------------------------------------------------------------------ */
const mech3ARules = (o: { aria: string }): string => {
  const W = 660, H = 400
  const parts: string[] = []
  parts.push(mech3ATxt(330, 34, 'the two zero-force rules — and when they hold', 13, c31.ink, 'middle', '700'))
  // LEFT panel — rule 1
  parts.push(mech3ARect(30, 60, 290, 300, c31.panel, c31.green))
  parts.push(mech3ATxt(175, 88, 'RULE 1', 13.5, c31.ink, 'middle', '700'))
  parts.push(mech3ATxt(175, 114, 'two non-collinear members,', 12, c31.ink))
  parts.push(mech3ATxt(175, 138, 'no load at the joint', 12, c31.ink))
  parts.push(mech3ADot(175, 262, c31.ink, 5))
  parts.push(mech3ALine(175, 262, 115, 212, c31.red, 3.5, '7 5'))
  parts.push(mech3ALine(175, 262, 235, 212, c31.red, 3.5, '7 5'))
  parts.push(mech3ATxt(103, 224, 'F = 0', 12, c31.red, 'end', '700'))
  parts.push(mech3ATxt(247, 224, 'F = 0', 12, c31.red, 'start', '700'))
  parts.push(mech3ATxt(175, 290, 'the unloaded joint', 12, c31.tealInk))
  parts.push(mech3ATxt(175, 330, '→ both members are zero', 12.5, c31.red, 'middle', '700'))
  // RIGHT panel — rule 2
  parts.push(mech3ARect(340, 60, 290, 300, c31.panel2, c31.amber))
  parts.push(mech3ATxt(485, 88, 'RULE 2', 13.5, c31.ink, 'middle', '700'))
  parts.push(mech3ATxt(485, 114, 'three members, two collinear,', 12, c31.ink))
  parts.push(mech3ATxt(485, 138, 'no load at the joint', 12, c31.ink))
  parts.push(mech3ADot(485, 262, c31.ink, 5))
  parts.push(mech3ALine(405, 262, 565, 262, c31.green, 3.5))
  parts.push(mech3ALine(485, 262, 485, 202, c31.red, 3.5, '7 5'))
  parts.push(mech3ATxt(505, 214, 'the third: F = 0', 12, c31.red, 'start', '700'))
  parts.push(mech3ATxt(485, 290, 'the collinear pair', 12, c31.tealInk))
  parts.push(mech3ATxt(485, 330, '→ the third member is zero', 12.5, c31.red, 'middle', '700'))
  parts.push(mech3ATxt(330, 388, 'both rules need NO load at the joint — check the member count first', 12.5, c31.tealInk))
  return mech3ASvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S1 — solution figure: the one-joint FBD (Ex2)                        */
/* ------------------------------------------------------------------ */
const mech3AJointFBD = (o: { aria: string }): string => {
  const W = 660, H = 390
  const parts: string[] = []
  parts.push(mech3ATxt(330, 34, 'one joint, two members, one load — the FBD that solves in one line', 13, c31.ink, 'middle', '700'))
  const J: [number, number] = [330, 210]
  parts.push(mech3AArrow(J[0], J[1], 452, 210, c31.green, 3))
  parts.push(mech3ATxt(391, 186, 'F = 300 N (T)', 12.5, c31.ink))
  parts.push(mech3AArrow(J[0], J[1], 330, 110, c31.green, 3))
  parts.push(mech3ATxt(344, 150, 'F = 400 N (T)', 12.5, c31.ink, 'start'))
  parts.push(mech3AArrow(J[0], J[1], 226, 342, c31.orange, 3))
  parts.push(mech3ATxt(220, 330, '500 N', 12.5, c31.orange, 'end'))
  parts.push(mech3ADot(J[0], J[1], c31.ink, 5))
  parts.push(mech3ATxt(344, 238, 'the joint', 12, c31.tealInk, 'start'))
  parts.push(mech3ATxt(460, 214, 'x', 12, c31.tealInk, 'start'))
  parts.push(mech3ATxt(330, 94, 'y', 12, c31.tealInk, 'middle'))
  parts.push(mech3ATxt(330, 372, 'tension assumed on both members — the components balance the load piece by piece', 12.5, c31.tealInk))
  return mech3ASvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S2 — solution figure: the zero-force rule at B (Ex3)                 */
/* ------------------------------------------------------------------ */
const mech3AZeroB = (o: { aria: string }): string => {
  const W = 660, H = 360
  const parts: string[] = []
  parts.push(mech3ATxt(330, 34, 'joint B of the king post — the zero-force read', 13, c31.ink, 'middle', '700'))
  const B: [number, number] = [330, 230]
  parts.push(mech3ALine(180, 230, 330, 230, c31.green, 3.5))
  parts.push(mech3ALine(330, 230, 480, 230, c31.green, 3.5))
  parts.push(mech3ALine(330, 230, 330, 120, c31.red, 3.5, '7 5'))
  parts.push(mech3ADot(B[0], B[1], c31.ink, 5))
  parts.push(mech3ATxt(255, 206, 'AB: 450 N (T)', 12.5, c31.ink))
  parts.push(mech3ATxt(405, 206, 'BC: 450 N (T)', 12.5, c31.ink))
  parts.push(mech3ATxt(344, 144, 'BD = 0', 12.5, c31.red, 'start', '700'))
  parts.push(mech3ATxt(344, 176, 'no load at B', 12, c31.ink, 'start'))
  parts.push(mech3ATxt(330, 266, 'B', 12.5, c31.ink))
  parts.push(mech3ATxt(330, 340, 'rule 2: three members, two collinear, no load — the third carries nothing', 12.5, c31.tealInk))
  return mech3ASvg(W, H, o.aria, parts)
}

/* ================================================================== */
/* LESSON 3.1 — Trusses: the Method of Joints                           */
/* ================================================================== */
export const lessonMech301: Lesson = {
  id: 'mech-trusses-the-method-of-joints',
  number: '3.1',
  title: 'Trusses: the Method of Joints',
  concepts: [
    'truss',
    'two-force member',
    'pin joint',
    'tension',
    'compression',
    'method of joints',
    'zero-force member',
    'static determinacy',
  ],
  objectives: [
    'State the three assumptions that make every truss member a two-force member, and say why the pin forces must act along the member',
    'Write the two equilibrium equations at a joint, assume tension throughout, and read compression from a negative sign',
    'Order the joints so each one carries at most two unknowns, and solve a plane truss joint by joint',
    'Apply both zero-force-member rules — and recognise the joints where they do NOT apply',
    'Run the determinacy census $m + 3 = 2j$ before solving, and classify a given count as determinate, a mechanism or indeterminate',
    'Extend the count to space trusses and solve the simple tripod',
  ],
  prerequisites: ['mech-moments-couples-and-their-algebra', 'mech-distributed-loads-and-their-resultants'],
  sources: ['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. opening motivation — the forest of bars                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'A forest of bars, one joint at a time' },
    {
      kind: 'para',
      text: 'Stand under a railway bridge, or look up at the timber roof of an old hall, and you see a forest of bars — straight pieces of steel or wood, meeting at pinned connections, crossing and recrossing until the whole web disappears into the distance. A train rolls onto the bridge and tons of load pour into that forest. Which bar carries what? How much force travels down each diagonal, each vertical, each chord? A beam answers the question with one internal force that varies along its length; a truss answers it with dozens of members, each carrying exactly one axial force — and the method of joints is the bookkeeping that finds every one of them, one small free-body diagram at a time.',
    },
    {
      kind: 'para',
      text: 'The truss is the structural engineer\u2019s answer to the beam\u2019s great weakness. A beam must resist bending, so its material must be spread through a deep profile; a truss achieves the same depth with a skeleton of slender bars, each loaded purely along its length, where material is used most efficiently. The price of the skeleton is analysis: where a beam hides one moment diagram, a truss exposes a force in every member. The reward is that each of those forces is found from nothing more than Lesson 2.1\u2019s equilibrium equations applied to a single point — a joint where two or three members meet.',
    },
    {
      kind: 'para',
      text: 'Three assumptions buy this simplicity, and they should be stated honestly because everything downstream depends on them. First, every member is STRAIGHT — a curved bar would bend as well as stretch, and its force would no longer act along a clean line. Second, every connection is a FRICTIONLESS PIN — a smooth round hinge that transmits force through its centre but no moment, so the members may rotate freely about it. Third, all loads and all reactions are applied AT THE JOINTS — never along a member\u2019s length. Railway bridges honour the third assumption literally: the rails sit on stringers, the stringers on floor beams, and only at the joints does the load enter the truss. Roof trusses honour it through purlins that land on the panel points.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Truss',
      text: 'A TRUSS is said to be a structure composed of straight members connected at their endpoints by frictionless pin joints, with all external loads applied at the joints. Thus, under these assumptions every member is a TWO-FORCE member: the only forces acting on it are the pin forces at its two ends, and by Lesson 2.1 those two forces must be equal, opposite and collinear — they act along the member itself.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Truss', def: 'A structure of straight members joined by frictionless pins at their endpoints, loaded only at the joints — a skeleton built to carry its loads axially.' },
        { term: 'Two-force member', def: 'A body held by exactly two forces; equilibrium forces them to be equal, opposite and collinear, so each truss member carries one axial force — tension or compression — and nothing else.' },
        { term: 'Pin joint', def: 'A smooth, frictionless hinge connecting the ends of several members; it transmits forces through its centre but cannot transmit a moment.' },
        { term: 'Tension', def: 'The state of a member pulled apart by its end forces, each drawn AWAY from the joint it acts on; by convention tension is reported as a positive member force.' },
        { term: 'Compression', def: 'The state of a member pushed together by its end forces, each drawn TOWARD the joint; a negative answer under the tension convention.' },
        { term: 'Method of joints', def: 'The procedure of cutting each joint out as a free body in turn and applying $\\Sigma F_x = 0$ and $\\Sigma F_y = 0$ to find the member forces, starting where no more than two are unknown.' },
        { term: 'Zero-force member', def: 'A member that carries no force under a particular loading — recognised on sight at joints with special geometry, though it is still needed for stability or against other loadings.' },
        { term: 'Static determinacy', def: 'The condition that the equilibrium equations alone suffice to find every unknown; for a plane truss with a pin and a roller, the census $m + 3 = 2j$ decides it.' },
      ],
    },
    {
      kind: 'para',
      text: 'The two-force-member conclusion is worth a second look, because it is where this lesson cashes in the theorem of Lesson 2.1. Isolate any member of the truss — say a diagonal — and consider everything that can act on it: the pin force at one end, the pin force at the other end, and nothing else, because its own weight is neglected and no load touches its middle. Two forces in equilibrium must share a line of action; since both act through the pin centres, that line IS the member. So a truss member is a pure axial element: it pulls or pushes along its own axis, and the joint at each end feels that pull or push as a single force of known direction. The whole truss problem collapses to finding one scalar per member.',
    },
    /* -------------------------------------------------------------- */
    /* 2. the method stated                                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The method of joints stated' },
    {
      kind: 'para',
      text: 'Cut a joint out of the truss: remove the members around it and replace each by the force it exerts on the joint. Because every member is a two-force member, each replacement force acts along its member\u2019s axis, and only its magnitude is unknown. The joint itself is a particle under a concurrent force system — exactly the situation Lesson 1.3 prepared — so two equations close it: the sum of horizontal components is zero and the sum of vertical components is zero.',
    },
    {
      kind: 'equation',
      latex: '\\Sigma F_x = 0, \\qquad \\Sigma F_y = 0 \\qquad \\text{(at every joint of the truss)}',
      note: 'Two scalar equations per joint; each member contributes its force times the direction cosine of its axis.',
    },
    {
      kind: 'formula',
      name: 'Joint equilibrium (the method of joints)',
      latex: '\\Sigma F_x = 0, \\quad \\Sigma F_y = 0 \\quad \\text{at each joint}',
      note: 'Assume every member in TENSION — the force drawn away from the joint along the member; a negative answer is compression.',
    },
    {
      kind: 'para',
      text: 'The working convention matters and should be adopted without compromise: ASSUME TENSION EVERYWHERE. Draw every member force pulling away from the joint, along the member, with magnitude $F$; then solve. If the algebra returns $F = +450$ N, the member is in tension and the drawing was right. If it returns $F = -750$ N, the member is in compression — the arrow you drew points the wrong way and the member actually pushes on the joint — but the NUMBERS are already correct, and no line needs redoing. This is the same sign discipline that made moments and couples safe in Chapter 2: commit to a convention, let the sign speak.',
    },
    {
      kind: 'para',
      text: 'One counting fact decides the whole strategy. Each joint supplies exactly two equations, so a joint can be solved only when at most TWO member forces there are unknown. Start at a joint with two unknowns (a support joint, once the reactions are known, usually qualifies); each solved joint converts one member force from unknown to known for the joints further in; walk through the truss until every force is found. The reactions come first — computed for the WHOLE truss as a rigid body, exactly as in Lesson 2.2 — because a support joint carries its member unknowns PLUS the reaction unknowns, and only after the reactions are known does its count drop to two.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why two equations, and why the order matters',
      text: 'The joint is a particle in a plane: two equilibrium equations, no more. A joint with three unknown member forces cannot be solved when you reach it — the equations are two and the unknowns are three. The cure is never more algebra; it is patience. Solve the joints that CAN be solved, and the unsolvable ones become solvable as their members are determined elsewhere. The joint order is not a trick — it is forced by the counting, and the counting is forced by the geometry of a plane.',
    },
    {
      kind: 'figure',
      caption: 'The starter triangle: A(0, 0), B(4, 0), C(2, 3), carrying 600 N at C with a pin at A and a roller at B. The reactions are 300 N at each support; the base AB carries 200 N in tension (green) and the two rafters carry 360.555128 N in compression (red) each. Every label on this figure is a number the joint equations produce.',
      svg: mech3ATri({
        aria: 'The starter triangle truss with a 600 newton load at the apex, a pin support at A and a roller at B; the base member AB carries 200 newtons in tension and both rafters carry 360.555128 newtons in compression, with reactions of 300 newtons at each support.',
        title: 'the starter triangle: the whole method in one drawing',
        foot: 'joint C closes: (200, 300) + (−200, 300) + (0, −600) = (0, 0)',
        apexV: 600,
        memAB: ['F_AB = 200 N (T)', c31.green],
        memAC: ['F_AC = −360.555128 N (C)', c31.red],
        memBC: ['F_BC = −360.555128 N (C)', c31.red],
        rAy: 300,
        rBy: 300,
      }),
    },
    /* -------------------------------------------------------------- */
    /* 3. the starter triangle                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The starter triangle: the whole method in one drawing' },
    {
      kind: 'para',
      text: 'Begin with the smallest truss that is genuinely a truss: the triangle A(0, 0), B(4, 0), C(2, 3), pinned at A, on a roller at B, carrying 600 N straight down at C. The member lengths follow from the coordinates: AB is 4 m, AC and BC are $\\sqrt{2^2 + 3^2} = \\sqrt{13}$ m each. Before any joint is cut, the reactions: the load is vertical and sits midway between the supports, so by symmetry each support takes half — $R_{Ay} = R_{By} = 300$ N, both upward, and $R_{Ax} = 0$ since no horizontal load exists. The whole-body accounting is done; now the joints.',
    },
    {
      kind: 'para',
      text: 'Joint A carries the reaction (0, 300) N and two unknown member forces. Member AB is horizontal, so its tension $F_{AB}$ pulls the joint toward B — purely in the $+x$ direction. Member AC runs from A toward C, and its direction cosines are $2/\\sqrt{13} = 0.554700$ along $x$ and $3/\\sqrt{13} = 0.832050$ along $y$; its tension $F_{AC}$ therefore pulls the joint with components $F_{AC} \\times 0.554700$ and $F_{AC} \\times 0.832050$. The vertical equation contains only one unknown, so it goes first: $F_{AC} \\times 0.832050 + 300 = 0$, which gives $F_{AC} = -300\\sqrt{13}/3 = -100\\sqrt{13} = -360.555128$ N. Negative: the rafter is in COMPRESSION. The horizontal equation then reads $F_{AB} + F_{AC} \\times 0.554700 = 0$, so $F_{AB} = +200$ N — and the $\\sqrt{13}$ cancels exactly, because $-F_{AC} \\times 2/\\sqrt{13} = 100\\sqrt{13} \\times 2/\\sqrt{13} = 200$. Tension.',
    },
    {
      kind: 'para',
      text: 'Joint B is joint A mirrored: the reaction is 300 N up, member BC climbs toward C with the same $\\sqrt{13}$ direction cosines, and member AB arrives horizontally. The same vertical equation gives $F_{BC} = -360.555128$ N (compression), and the horizontal equation checks out with the already-known $F_{AB} = +200$ N. Joint C now has no unknowns left — which is precisely its value. The force AC exerts on C is $F_{AC}$ along the direction from C toward A: components $(-360.555128) \\times (-0.554700, -0.832050) = (+200, +300)$ N. The force BC exerts on C is $F_{BC}$ toward B: $(-360.555128) \\times (0.554700, -0.832050) = (-200, +300)$ N. Add the load $(0, -600)$ N and everything vanishes: $(200 - 200 + 0, \\; 300 + 300 - 600) = (0, 0)$. The truss closes, and the closure of the last joint is the receipt that every earlier number was right.',
    },
    {
      kind: 'example',
      title: 'Solve the starter triangle completely: A(0,0), B(4,0), C(2,3), 600 N down at C, pin at A, roller at B',
      steps: [
        'Sol. Take the whole truss first: the 600 N load is vertical and symmetric about mid-span, so $R_{Ay} = R_{By} = 300$ N upward and $R_{Ax} = 0$.',
        'Now cut joint A: unknowns $F_{AB}$ (horizontal) and $F_{AC}$ (along $2/\\sqrt{13}, \\; 3/\\sqrt{13}$), both assumed in tension, pulling away from the joint.',
        'The vertical equation isolates one unknown: $F_{AC} \\times 3/\\sqrt{13} + 300 = 0$, hence $F_{AC} = -100\\sqrt{13} = -360.555128$ N — negative, so COMPRESSION.',
        'Then the horizontal equation: $F_{AB} = -F_{AC} \\times 2/\\sqrt{13} = 100\\sqrt{13} \\times 2/\\sqrt{13} = +200$ N — the $\\sqrt{13}$ cancels exactly and the base is in TENSION.',
        'Joint B by the same two moves: $F_{BC} = -360.555128$ N (C), with $F_{AB} = +200$ N confirming the horizontal balance.',
        'Hence the full census: $F_{AB} = +200$ N (T), $F_{AC} = F_{BC} = -360.555128$ N (C), reactions 300 N and 300 N; joint C closes the check: $(200, 300) + (-200, 300) + (0, -600) = (0, 0)$.',
      ],
      answer: 'F_AB = +200 N (T); F_AC = F_BC = −360.555128 N (C); R_Ay = R_By = 300 N',
    },
    /* -------------------------------------------------------------- */
    /* 4. the king post                                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The king post: the 3-4-5 workhorse' },
    {
      kind: 'para',
      text: 'The starter triangle teaches the mechanics but flatters the arithmetic — one member at each joint, one equation each time. A real roof truss has joints where three members meet, and the next witness is the classic KING POST: joints A(0, 0), B(3, 0), C(6, 0) along the tie beam, apex D(3, 4), with a pin at A and a roller at C. The five members are AB, BC (the horizontal tie beam), AD and CD (the rafters, each $\\sqrt{3^2 + 4^2} = 5$ m — the 3-4-5 triangle in its most useful disguise), and BD, the vertical king post of length 4 m. Hang 1200 N from the apex.',
    },
    {
      kind: 'para',
      text: 'Reactions first: the 1200 N hangs at mid-span, so each support takes 600 N vertically and there is no horizontal reaction. Joint A then presents two unknowns — $F_{AB}$ along the beam and $F_{AD}$ along the rafter, whose direction cosines are $3/5 = 0.6$ and $4/5 = 0.8$. The vertical equation: $F_{AD} \\times 0.8 + 600 = 0$, so $F_{AD} = -750$ N — the rafter is in compression, and it is a bigger force than the load it carries, because only its vertical component fights the reaction. The horizontal equation: $F_{AB} = -F_{AD} \\times 0.6 = +450$ N — the tie beam is in tension, holding the two rafters apart at their feet. By symmetry the right half matches: $F_{CD} = -750$ N (C), $F_{BC} = +450$ N (T).',
    },
    {
      kind: 'para',
      text: 'And the king post itself — the vertical member BD at the middle of the tie beam? Cut joint B: the two beam members arrive horizontally (AB pulling left, BC pulling right) and the post rises vertically toward D. There is no load at B. The vertical equation contains exactly one term — the post\u2019s force — so that force is ZERO. The post of the king-post truss, under a load hung at the apex, carries nothing at all. This is not a trick of the numbers; it is the ZERO-FORCE MEMBER, and it deserves its own section. Note the honesty of the reading: the post is still in the truss for good reasons — it shortens the unsupported length of the tie beam, and under wind uplift or a load at B it goes to work — but under THIS load its force is exactly zero, and recognising that on sight saves an entire joint solution.',
    },
    {
      kind: 'figure',
      caption: 'The king post truss under the apex load alone: A(0, 0), B(3, 0), C(6, 0), D(3, 4), 1200 N at D. The rafters carry 750 N in compression (red), the tie beam 450 N in tension (green), and the vertical post BD — dashed — carries exactly ZERO: at the unloaded joint B the two beam members are collinear, so rule 2 zeroes the third member on sight.',
      svg: mech3AKing({
        aria: 'The king post truss with a 1200 newton load at the apex; the rafters carry 750 newtons in compression, the tie beam 450 newtons in tension, and the vertical king post is dashed because it carries zero force.',
        title: 'the king post: apex load only',
        foot: 'at the unloaded joint B the beam is collinear — rule 2 zeroes the post BD',
        apexV: 1200,
        memAD: 'F_AD = −750 N (C)',
        memCD: 'F_CD = −750 N (C)',
        memAB: 'F_AB = +450 N (T)',
        memBC: 'F_BC = +450 N (T)',
        bdLabel: ['F_BD = 0', 'no load at B'],
        bdColor: c31.red,
        bdDash: true,
        rA: 'R_A = 600 N',
        rC: 'R_C = 600 N',
      }),
    },
    {
      kind: 'example',
      title: 'Solve the king post for the apex load alone and identify the zero-force member',
      steps: [
        'Sol. Whole truss: the 1200 N hangs at mid-span, so $R_{Ay} = R_{Cy} = 600$ N and $R_{Ax} = 0$.',
        'Joint A has two unknowns; the rafter AD runs along $(3, 4)/5$, so $\\Sigma F_y$: $0.8 F_{AD} + 600 = 0$ gives $F_{AD} = -750$ N (C).',
        'Then $\\Sigma F_x$: $F_{AB} + 0.6 F_{AD} = 0$, so $F_{AB} = +450$ N (T) — the tie beam holds the rafter feet apart.',
        'Joint C mirrors joint A: $F_{CD} = -750$ N (C) and $F_{BC} = +450$ N (T).',
        'Now joint B: AB and BC are both horizontal — collinear — and no load acts at B, so by rule 2 the third member is zero: $F_{BD} = 0$.',
        'Hence the census: AD = CD = 750 N (C), AB = BC = 450 N (T), BD = 0; joint D closes: $(-750)(-0.6, -0.8) + (-750)(0.6, -0.8) + (0, -1200) = (0, 0)$.',
      ],
      figures: [
        {
          caption: 'The zero-force read at joint B: the collinear pair AB and BC carries the beam forces, no load acts at the joint, and the post BD carries nothing.',
          svg: mech3AZeroB({ aria: 'Joint B of the king post close up: the horizontal members AB and BC each carry 450 newtons in tension, the vertical post BD is dashed because its force is zero, and no load acts at the joint.' }),
        },
      ],
      answer: 'AD = CD = 750 N (C); AB = BC = 450 N (T); BD = 0 (the zero-force member)',
    },
    /* -------------------------------------------------------------- */
    /* 5. load the mid-span                                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Load the mid-span: the same truss, a new answer' },
    {
      kind: 'para',
      text: 'Keep the same king post and add a second load: 600 N straight down at B, the middle of the tie beam, in addition to the 1200 N at D. Both loads lie on the mid-span line, so the reactions stay symmetric: 1800 N total, 900 N at A and 900 N at C. Nothing about the truss has changed — same joints, same members, same 3-4-5 geometry — and yet the member forces are all different, and one difference is the point of this section.',
    },
    {
      kind: 'para',
      text: 'Joint A again: $0.8 F_{AD} + 900 = 0$ gives $F_{AD} = -1125$ N (C), and $F_{AB} = -0.6 F_{AD} = +675$ N (T). Joint C mirrors: $F_{CD} = -1125$ N (C), $F_{BC} = +675$ N (T). But joint B now reads differently: the beam members still arrive horizontally, and the post still rises vertically — but a 600 N load hangs ON the joint. The vertical equation is $F_{BD} - 600 = 0$, so $F_{BD} = +600$ N — the post is in TENSION, carrying the load at B straight up to the apex. The member that was idle under the apex-only load is now a working part of the structure, and the zero-force read from the previous section is simply gone.',
    },
    {
      kind: 'para',
      text: 'The lesson is worth stating as a law of honesty: MEMBER FORCES ARE PROPERTIES OF THE LOADING, NOT OF THE TRUSS. The same bar is a zero-force member under one load and a load-carrying member under another; a zero-force member is never removed on the evidence of one analysis. What the rules of the next section offer is a fast read UNDER A GIVEN LOAD — and what they never offer is permission to forget the load.',
    },
    {
      kind: 'figure',
      caption: 'The same king post with both loads: 1200 N at the apex D and 600 N at the mid-span joint B. The reactions rise to 900 N each, the rafters to 1125 N compression, the beam to 675 N tension — and the post BD, dashed and idle in the previous figure, now carries 600 N in tension (green): it lifts the load at B up to the apex.',
      svg: mech3AKing({
        aria: 'The king post truss with a 1200 newton load at the apex and a 600 newton load at the mid-span joint B; the rafters carry 1125 newtons in compression, the tie beam 675 newtons in tension, and the king post now carries 600 newtons in tension.',
        title: 'the king post: both loads',
        foot: 'the post now works — it carries the 600 N at B up to the apex as 600 N (T)',
        apexV: 1200,
        midV: 600,
        memAD: 'F_AD = −1125 N (C)',
        memCD: 'F_CD = −1125 N (C)',
        memAB: 'F_AB = +675 N (T)',
        memBC: 'F_BC = +675 N (T)',
        bdLabel: ['F_BD', '= 600 N (T)'],
        bdColor: c31.green,
        rA: 'R_A = 900 N',
        rC: 'R_C = 900 N',
      }),
    },
    {
      kind: 'example',
      title: 'Solve the king post with 1200 N at D AND 600 N at B, and compare with the apex-only case',
      steps: [
        'Sol. Whole truss: both loads sit on the mid-span line, so $R_{Ay} = R_{Cy} = 1800/2 = 900$ N and $R_{Ax} = 0$.',
        'Joint A: $\\Sigma F_y$: $0.8 F_{AD} + 900 = 0$, so $F_{AD} = -1125$ N (C); $\\Sigma F_x$: $F_{AB} = -0.6 F_{AD} = +675$ N (T).',
        'Joint C mirrors: $F_{CD} = -1125$ N (C) and $F_{BC} = +675$ N (T).',
        'Joint B, with its 600 N load: $\\Sigma F_y$: $F_{BD} - 600 = 0$, so $F_{BD} = +600$ N — the post is now in TENSION.',
        'Check $\\Sigma F_x$ at B: $-675 + 675 = 0$, and joint D closes: $(-1125)(-0.6, -0.8) + (-1125)(0.6, -0.8) + (600)(0, -1) + (0, -1200) = (0, 0)$.',
        'Hence the full census: AD = CD = 1125 N (C), AB = BC = 675 N (T), BD = 600 N (T) — every force changed, and the zero-force member of the apex-only case is now carrying load.',
      ],
      answer: 'AD = CD = 1125 N (C); AB = BC = 675 N (T); BD = +600 N (T); R_A = R_C = 900 N',
    },
    /* -------------------------------------------------------------- */
    /* 6. the zero-force rules                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The zero-force rules: reading members on sight' },
    {
      kind: 'para',
      text: 'Twice now a joint has surrendered a member force without any algebra: the post BD under the apex-only load came out zero the moment its joint was inspected. That reading is not a coincidence of the king post — it is one of two general rules, and both are one-line proofs from the joint equations. They are the method of joints\u2019 greatest time-saver, and — as the fine print insists — they hold only under their own strict conditions.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The two zero-force-member rules',
      text: 'RULE 1: at a joint where exactly TWO non-collinear members meet and NO external load acts, BOTH members are zero-force. RULE 2: at a joint where exactly THREE members meet, TWO of them collinear, and no external load acts, the THIRD member — the odd one out — is zero-force. Thus, in both cases, the joint\u2019s own equilibrium equations force the odd force to vanish.',
    },
    {
      kind: 'derivation',
      title: 'Why the zero-force rules hold',
      statement: 'Prove both zero-force-member rules directly from the two joint equilibrium equations.',
      steps: [
        { label: 'Free the joint', formula: '\\Sigma F_x = 0, \\quad \\Sigma F_y = 0', explanation: 'The joint is a particle under the member forces and any applied load; with no load, only the member forces remain.' },
        { label: 'Rule 1 — resolve perpendicular to the first member', formula: 'F_2 \\sin\\theta = 0 \\;\\Rightarrow\\; F_2 = 0', explanation: 'Take components along the direction perpendicular to member 1. Member 1 contributes nothing there; member 2 contributes $F_2 \\sin\\theta$, and $\\sin\\theta \\neq 0$ because the members are NOT collinear. So $F_2 = 0$.' },
        { label: 'Rule 1 — then the first member', formula: 'F_1 = 0', explanation: 'With $F_2 = 0$, the equation along member 1 contains $F_1$ alone, so it too is zero: both members carry nothing.' },
        { label: 'Rule 2 — resolve perpendicular to the collinear pair', formula: 'F_3 = 0', explanation: 'The two collinear members act along one common line and contribute nothing perpendicular to it; with no load at the joint, the third member\u2019s perpendicular component must vanish on its own — so $F_3 = 0$. The collinear pair then balances along their line, and their common magnitude is fixed by the adjacent joints.' },
      ],
      result: 'Thus, at an unloaded joint: two non-collinear members are BOTH zero, and among three members with two collinear the THIRD is zero — the geometry alone decides, before any numbers are known.',
    },
    {
      kind: 'para',
      text: 'Where the rules apply — and where they loudly do not — is best seen as a run of cases. For example, consider the joints this lesson has already solved:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        '(i) the king-post joint B under the apex-only load: three members (AB, BC collinear along the beam, BD the post), no load — rule 2 applies, and $F_{BD} = 0$ exactly as the solver confirmed;',
        '(ii) the same joint B under the mid-span load: the geometry is unchanged, but a 600 N load acts at the joint — rule 2 does NOT apply, and indeed the post carries $F_{BD} = +600$ N;',
        '(iii) the Pratt bridge joint E of Lesson 3.2 (members AE, EB, EF, unloaded): three members, but NO two of them are collinear — AE runs along $(3, 4)/5$, EB vertically, EF horizontally — so rule 2 does not apply, and rule 1 does not apply either because E has three members, not two; the solved forces there are $-1000$ N, $+800$ N and $-600$ N — not one of them zero;',
        '(iv) the Pratt joint F under the same load: FOUR members meet (EF, BF, FC, FD) — beyond both rules, which speak only of two- and three-member joints — and all four forces solve non-zero.',
      ],
    },
    {
      kind: 'figure',
      caption: 'The two zero-force rules as panels. Left: rule 1 — two non-collinear members at an unloaded joint, both zero. Right: rule 2 — three members with the horizontal pair collinear and no load at the joint: the vertical third member is zero. Both verdicts are forced by the joint\u2019s own two equations.',
      svg: mech3ARules({ aria: 'Two panels: on the left, a joint with two non-collinear members and no load, both members carrying zero force; on the right, a joint with three members where the two horizontal ones are collinear, so the vertical third member carries zero force.' }),
    },
    {
      kind: 'formula',
      name: 'The zero-force member rules',
      latex: '\\text{unloaded joint: } \\; 2 \\text{ non-collinear members} \\Rightarrow \\text{both zero}; \\quad 3 \\text{ members, 2 collinear} \\Rightarrow \\text{the third is zero}',
      note: 'A sight-read under a GIVEN loading — never a licence to remove the member: the same bar may work hard under the next load.',
    },
    /* -------------------------------------------------------------- */
    /* 7. the determinacy census                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The determinacy census: counting before solving' },
    {
      kind: 'para',
      text: 'Before a single joint is cut, one addition tells whether the whole programme can succeed. A plane truss with a pin at one support and a roller at the other has exactly $m + 3$ unknowns — one scalar tension per member, two reaction components at the pin, one at the roller — and exactly $2j$ equations, two per joint. The method of joints can deliver every force if and only if these two counts match.',
    },
    {
      kind: 'derivation',
      title: 'The determinacy census of a plane truss',
      statement: 'Count the unknowns and the independent equilibrium equations of a plane truss supported by a pin and a roller, and derive the condition for static determinacy.',
      steps: [
        { label: 'Count the unknowns', formula: 'm \\text{ member forces} + 3 \\text{ reaction components} = m + 3', explanation: 'Each of the $m$ members carries one unknown scalar (its tension); the pin supplies two reaction components and the roller one.' },
        { label: 'Count the equations', formula: '2j', explanation: 'Every joint is a concurrent planar force system, so each of the $j$ joints contributes exactly two scalar equations — $\\Sigma F_x = 0$ and $\\Sigma F_y = 0$.' },
        { label: 'Match the counts', formula: 'm + 3 = 2j', explanation: 'The equations determine the unknowns exactly when the two counts agree; this is the CENSUS, and it is checked before any algebra begins.' },
        { label: 'Read the two failures', formula: 'm + 3 < 2j \\;\\Rightarrow\\; \\text{a mechanism}; \\quad m + 3 > 2j \\;\\Rightarrow\\; \\text{indeterminate}', explanation: 'Too few members: the equations outnumber the unknowns, the structure can move — it is unstable. Too many: the unknowns outnumber the equations, and statics alone cannot split the forces; deformation theory must.' },
      ],
      result: 'Thus, $m + 3 = 2j$ is the census of a determinate plane truss. The starter triangle passes it as $3 + 3 = 6 = 2 \\times 3$, the king post as $5 + 3 = 8 = 2 \\times 4$, and the Pratt bridge of Lesson 3.2 as $9 + 3 = 12 = 2 \\times 6$.',
    },
    {
      kind: 'formula',
      name: 'The determinacy census (plane truss)',
      latex: 'm + 3 = 2j \\quad (\\text{pin} + \\text{roller supports})',
      note: 'Fewer members than the census: a mechanism (unstable). More: statically indeterminate — statics alone cannot solve it.',
    },
    {
      kind: 'para',
      text: 'Run the census on the three trusses of this lesson. The starter triangle: 3 members, 3 joints, $3 + 3 = 6 = 2 \\times 3$ — determinate, and the count also explains why the triangle is the RIGID unit from which simple trusses are built. The king post: 5 members, 4 joints, $5 + 3 = 8 = 2 \\times 4$ — determinate. The Pratt bridge: 9 members, 6 joints, $9 + 3 = 12 = 2 \\times 6$ — determinate. Each of them can be solved joint by joint, and the census is what guarantees the walk will never get stuck for good: a joint with three unknowns now will have two after its neighbours are solved.',
    },
    {
      kind: 'para',
      text: 'The census also explains how simple trusses are BUILT. Start from the rigid triangle — three joints, three members, the count exactly balanced. Add a new joint outside it and connect it with exactly two members: the member count rises by two, the joint count by one, and $m + 3$ and $2j$ rise by the same two — the census stays closed, and the new joint is solvable precisely because its two members are its only unknowns. Every king post and every Pratt bridge in this chapter is an accumulation of that single move; every determinate truss you will ever meet by the method of joints is a triangle with extra joints hung on it two members at a time.',
    },
    {
      kind: 'figure',
      caption: 'The joint-order decision diagram for the king post. Left: the rule — each joint gives two equations, so a joint is solvable only when at most two member forces are unknown, and the reactions come first from the whole body. Right: the resulting walk, badged 1 to 4 — joint A (two unknowns once the reactions are known), then D, then B, with C closing as the check.',
      svg: mech3AOrder({ aria: 'The joint-order decision diagram: on the left, two panels stating that each joint gives two equations so a joint needs at most two unknown member forces, and the census 2j equations against m plus 3 unknowns; on the right, the king post truss with numbered badges giving the solve order A first, then D, then B, with C closing.' }),
    },
    {
      kind: 'table',
      caption: 'The witness census: every truss of this lesson, its reactions, its member forces and its count. Read a row, then re-derive it — the joint equations reproduce every entry.',
      head: ['Truss and loading', 'Reactions', 'Member forces', 'The census'],
      rows: [
        ['Starter triangle — 600 N at C', 'R_Ay = R_By = 300 N', 'AB = +200 N (T); AC = BC = −360.555128 N (C)', '3 + 3 = 6 = 2·3'],
        ['King post — 1200 N at D only', 'R_A = R_C = 600 N', 'AD = CD = −750 N (C); AB = BC = +450 N (T); BD = 0', '5 + 3 = 8 = 2·4'],
        ['King post — 1200 N at D + 600 N at B', 'R_A = R_C = 900 N', 'AD = CD = −1125 N (C); AB = BC = +675 N (T); BD = +600 N (T)', '5 + 3 = 8 = 2·4'],
        ['Pratt bridge — 600 N at B, 1200 N at C', 'R_Ay = 800 N; R_D = 1000 N', 'AB = 600 N (T); BC = CD = 750 N (T); EF = 600 N (C); AE = 1000 N (C); EB = 800 N (T); BF = 250 N (C); FC = 1200 N (T); FD = 1250 N (C)', '9 + 3 = 12 = 2·6'],
        ['Overhang — 1800 N at D', 'R_Ay = −900 N (hold-down); R_C = 2700 N', 'AB = 675 N (C); BC = CD = 1350 N (C); EF = 675 N (T); AE = 1125 N (T); EB = 900 N (C); BF = 1125 N (T); FC = 2700 N (C); FD = 2250 N (T)', '9 + 3 = 12 = 2·6'],
      ],
    },
    /* -------------------------------------------------------------- */
    /* 8. space trusses                                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Space trusses: the same method, one more axis' },
    {
      kind: 'para',
      text: 'Everything in this lesson lifts verbatim into three dimensions. A space truss is built of straight two-force members joined at ball-and-socket connections, loaded only at the joints; the joint is now a particle in space, so each joint contributes THREE equilibrium equations — $\\Sigma F_x$, $\\Sigma F_y$ and $\\Sigma F_z$ — against $m$ member forces plus the reaction components of the supports, six for the usual three-legged arrangement. The census becomes $m + 6 = 3j$, and the joint order follows the same at-most-two-unknowns discipline (three, now, at a joint whose third equation is also available). The method of joints itself does not change: assume tension, cut a joint, sum components, read the sign.',
    },
    {
      kind: 'formula',
      name: 'The space-truss census',
      latex: 'm + 6 = 3j',
      note: 'Three equations per joint; six support unknowns for the usual arrangement. The tripod — three legs, three ground points — balances the books exactly.',
    },
    {
      kind: 'para',
      text: 'The simplest witness is the TRIPOD: three straight legs of equal length running from one apex down to three ground points spaced evenly apart, so that each leg makes the same angle with the vertical — take 60° — and a load of 900 N hung from the apex. Symmetry gives each leg the same axial force $F$, and the vertical equilibrium of the apex reads $3F \\cos 60° = 900$, so $F = 900/(3 \\times 0.5) = 600$ N. The horizontal components, $600 \\sin 60° = 519.615242$ N each, point outward at 120° from one another and cancel to zero — which is exactly what the symmetry promised. The legs slope inward toward the apex, so each is pushed together at its ends: 600 N of COMPRESSION in every leg, from one line of algebra.',
    },
    {
      kind: 'example',
      title: 'The tripod: three symmetric legs at 60° from the vertical carry 900 N — find the force in each leg',
      steps: [
        'Sol. By symmetry all three legs carry the same axial force $F$; assume tension (the force drawn away from the apex along each leg).',
        'Vertical equilibrium of the apex: the three vertical components add, $3F \\cos 60° = 900$.',
        'So $F = 900/(3 \\times 0.5) = 600$ N — and the force is positive under the tension assumption, meaning each leg pulls the apex DOWNWARD along itself; reversed, the legs push up on the apex.',
        'Hence each leg carries 600 N of COMPRESSION: the legs are squeezed between the load and the ground.',
        'Check the horizontal bookkeeping: each leg contributes $600 \\sin 60° = 519.615242$ N horizontally, and three such components at 120° apart sum to zero, so the apex has no tendency to slide.',
      ],
      answer: 'each leg carries 600 N (C); the horizontal components 519.615242 N cancel by symmetry',
    },
    /* -------------------------------------------------------------- */
    /* 9. exam corner                                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Exam corner: how truss problems are graded' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Five laws for the truss examination',
      text: '(1) Assume tension everywhere and let the sign speak: a negative member force is compression, and no arrow ever needs redrawing — examiners award the sign discipline even when a number slips. (2) Count unknowns before choosing a joint: never solve a joint with three unknowns, because the joint has only two equations; the solve order is forced by the counting, and writing three equations for three unknowns at one joint forfeits the method mark. (3) Run the determinacy census $m + 3 = 2j$ BEFORE any algebra: a mechanism or an indeterminate truss announced at the start earns more than perfect arithmetic on an impossible structure. (4) Use the zero-force rules as time-savers — but check their conditions first: NO load at the joint, and exactly the member geometry the rule names; the Pratt joint E of Lesson 3.2 looks like a rule-2 joint and is not, because no two of its three members are collinear. (5) Close the last joint as a check: if its equations do not vanish, an earlier sign is wrong — the closure is the receipt, and showing it signals that you know what equilibrium means.',
    },
    /* -------------------------------------------------------------- */
    /* 10. quiz                                                         */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The method of joints writes, at each joint of a plane truss —',
          options: [
            'one equation: the moment of the member forces about the joint',
            'three equations: two force sums and one moment sum',
            'two equilibrium equations, ΣFx = 0 and ΣFy = 0 — the joint is a concurrent force system with no moment arm',
            'as many equations as there are members meeting at the joint',
          ],
          answer: 2,
          explain: 'A joint is a PARTICLE under concurrent forces: the lines of action all pass through the joint, so moments about it vanish identically and only the two force sums remain — option (c). Option (a) invents a moment equation that is identically zero at a joint. Option (b) overcounts: a particle in a plane has exactly two independent equations, never three. Option (d) confuses equations with unknowns — the member count decides how many UNKNOWNS there are, and the joint stays solvable only while that count is at most two.',
        },
        {
          q: 'A member force computes to −750 N under the tension convention. The member —',
          options: [
            'must be removed from the truss and redesigned',
            'is in tension of 750 N; the minus sign is only a bookkeeping artefact',
            'shows that the joint was solved in the wrong order',
            'is in compression — it pushes on the joint with 750 N along itself',
          ],
          answer: 3,
          explain: 'The tension convention draws every member force AWAY from the joint; a negative result means the force actually acts TOWARD the joint — the member is in compression, with magnitude 750 N — option (d). Option (a) misreads compression as failure: the king-post rafters work at −750 N by design. Option (b) discards the sign and with it the very information the convention exists to deliver. Option (c) mistakes a sign for an error: the joint order affects whether a joint CAN be solved, not the sign of a correct answer.',
        },
        {
          q: 'At a joint where exactly three members meet, two of them collinear, and no external load acts —',
          options: [
            'all three members carry equal forces',
            'the third member is a zero-force member',
            'the two collinear members carry zero force',
            'the joint cannot be solved by the method of joints',
          ],
          answer: 1,
          explain: 'Rule 2: resolve perpendicular to the common line of the collinear pair — neither of them contributes there, no load does, so the third member\u2019s perpendicular component must vanish: the THIRD member is zero — option (b). Option (a) has no basis in equilibrium. Option (c) zeroes the wrong member: the collinear pair carries whatever the adjacent joints demand (the king-post beam carries 450 N while the post carries 0). Option (d) is backwards — the rule makes the joint EASIER, and the joint stays solvable in any case.',
        },
        {
          q: 'A plane truss has m = 5 members and j = 4 joints — the king post. It is —',
          options: [
            'statically determinate: 5 + 3 = 8 = 2 × 4',
            'a mechanism: the members outnumber the equations',
            'statically indeterminate of degree one',
            'determinate only if the king post BD is removed',
          ],
          answer: 0,
          explain: 'The census: unknowns m + 3 = 8 against equations 2j = 8 — the counts agree, so the truss is DETERMINATE — option (a). Option (b) reverses the inequality: a mechanism has FEWER unknowns than equations. Option (c) would need m + 3 = 9, one member too many. Option (d) contradicts the census: removing BD leaves 4 + 3 = 7 < 8, a mechanism — the zero-force member is still needed for stability and for other loadings.',
        },
        {
          q: 'The tripod: three symmetric legs at 60° from the vertical carry 900 N at the apex. Each leg carries —',
          options: [
            '300 N in tension — one third of the load',
            '900 N in compression — the full load in each leg',
            '600 N in compression, because each leg\u2019s vertical component is only half its force',
            '519.615242 N in tension — the horizontal component of one leg',
          ],
          answer: 2,
          explain: 'Vertical equilibrium of the apex: 3·F·cos60° = 900, and cos60° = 0.5, so F = 900/1.5 = 600 N — option (c). Each leg\u2019s vertical share is only 300 N, but its force is 600 N because the leg is inclined: the oblique member always carries more than its vertical component. Option (a) counts the vertical component and calls it the force. Option (b) ignores the sharing entirely. Option (d) quotes the horizontal component 600·sin60° = 519.615242 N — real, but it cancels between the legs and is not the axial force.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 11. graded exercises (15, L1–L6, full Cengage chains)            */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — trusses and the method of joints',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'The starter triangle A(0, 0), B(4, 0), C(2, 3) — pin at A, roller at B — carries 900 N straight down at C. Find the reactions and all three member forces, and state tension or compression for each.',
              solution: [
                'Sol. Take the whole truss: the 900 N hangs on the mid-span line, so the reactions split evenly: $R_{Ay} = R_{By} = 450$ N and $R_{Ax} = 0$.',
                'Joint A, with both members assumed in tension: $\\Sigma F_y$: $F_{AC} \\times 3/\\sqrt{13} + 450 = 0$, so $F_{AC} = -150\\sqrt{13} = -540.832691$ N — negative, so COMPRESSION.',
                'Then $\\Sigma F_x$: $F_{AB} = -F_{AC} \\times 2/\\sqrt{13} = 150\\sqrt{13} \\times 2/\\sqrt{13} = +300$ N — the $\\sqrt{13}$ cancels exactly and the base is in TENSION.',
                'Joint B mirrors joint A: $F_{BC} = -540.832691$ N (C), and the known $F_{AB} = +300$ N checks the horizontal balance.',
                'Joint C closes the account: $(300, 450) + (-300, 450) + (0, -900) = (0, 0)$.',
              ],
              figures: [
                {
                  caption: 'The starter triangle under 900 N: reactions 450 N at each support, the base in tension at 300 N and both rafters in compression at 540.832691 N; joint C closes.',
                  svg: mech3ATri({
                    aria: 'The starter triangle truss carrying 900 newtons at the apex; both supports react with 450 newtons, the base member carries 300 newtons in tension and each rafter carries 540.832691 newtons in compression.',
                    title: 'the starter triangle at 900 N',
                    foot: 'joint C closes: (300, 450) + (−300, 450) + (0, −900) = (0, 0)',
                    apexV: 900,
                    memAB: ['F_AB = +300 N (T)', c31.green],
                    memAC: ['F_AC = −540.832691 N (C)', c31.red],
                    memBC: ['F_BC = −540.832691 N (C)', c31.red],
                    rAy: 450,
                    rBy: 450,
                  }),
                },
              ],
              answer: 'R_Ay = R_By = 450 N; F_AB = +300 N (T); F_AC = F_BC = −540.832691 N (C)',
            },
            {
              q: 'A joint connects two members: one running along the +x direction, one along +y. A 500 N load acts on the joint along the direction (−3, −4)/5. Find the force in each member.',
              solution: [
                'Sol. Draw the joint free: the +x member pulls with unknown $F_x$ (tension assumed, away from the joint), the +y member with unknown $F_y$, and the load resolves to $500 \\times (-3/5, -4/5) = (-300, -400)$ N.',
                '$\\Sigma F_x$: $F_x - 300 = 0$, so $F_x = +300$ N — TENSION.',
                '$\\Sigma F_y$: $F_y - 400 = 0$, so $F_y = +400$ N — TENSION.',
                'Both answers are positive, so the tension assumption was right on both counts: the members pull the joint against the load, component for component.',
              ],
              figures: [
                {
                  caption: 'The one-joint free-body diagram: the +x member carries 300 N in tension, the +y member 400 N in tension, and together they balance the 500 N load component by component.',
                  svg: mech3AJointFBD({ aria: 'A single joint with a member pulling 300 newtons along the positive x direction, a member pulling 400 newtons along the positive y direction, and a 500 newton load pointing down and to the left.' }),
                },
              ],
              answer: 'the member along +x carries 300 N (T); the member along +y carries 400 N (T)',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'The king post A(0, 0), B(3, 0), C(6, 0), D(3, 4) — pin at A, roller at C — carries 1200 N at the apex D only. Find the reactions and all five member forces, and identify the zero-force member.',
              solution: [
                'Sol. Whole truss: the 1200 N hangs at mid-span, so $R_{Ay} = R_{Cy} = 600$ N and $R_{Ax} = 0$.',
                'Joint A: $\\Sigma F_y$: $0.8 F_{AD} + 600 = 0$, so $F_{AD} = -750$ N (C); $\\Sigma F_x$: $F_{AB} = -0.6 F_{AD} = +450$ N (T).',
                'Joint C mirrors joint A: $F_{CD} = -750$ N (C) and $F_{BC} = +450$ N (T).',
                'Joint B: AB and BC are collinear along the beam and no load acts at B, so by rule 2 the third member is zero: $F_{BD} = 0$ — the zero-force member.',
                'Joint D closes the check: $(-750)(-0.6, -0.8) + (-750)(0.6, -0.8) + (0, -1200) = (0, 0)$.',
              ],
              figures: [
                {
                  caption: 'The zero-force read at joint B of the king post: the collinear beam members carry the 450 N pair, no load acts at the joint, and the post BD carries nothing.',
                  svg: mech3AZeroB({ aria: 'Joint B of the king post: the two horizontal beam members each carry 450 newtons in tension, the vertical post carries zero force and is drawn dashed, and no load acts at the joint.' }),
                },
              ],
              answer: 'R_A = R_C = 600 N; AD = CD = 750 N (C); AB = BC = 450 N (T); BD = 0 (the zero-force member)',
            },
            {
              q: 'The same king post carries 900 N at the mid-span joint B only (no apex load). Find the reactions and all five member forces.',
              solution: [
                'Sol. Whole truss: only the 900 N at B acts, on the mid-span line, so $R_{Ay} = R_{Cy} = 450$ N and $R_{Ax} = 0$.',
                'Joint A: $\\Sigma F_y$: $0.8 F_{AD} + 450 = 0$, so $F_{AD} = -562.5$ N (C); $\\Sigma F_x$: $F_{AB} = -0.6 F_{AD} = +337.5$ N (T).',
                'Joint C mirrors: $F_{CD} = -562.5$ N (C) and $F_{BC} = +337.5$ N (T).',
                'Joint B now carries its 900 N load: $\\Sigma F_y$: $F_{BD} - 900 = 0$, so $F_{BD} = +900$ N — the post carries the whole joint load in TENSION; $\\Sigma F_x$ checks: $-337.5 + 337.5 = 0$.',
                'Note the contrast with the apex-only case: the same post that was a zero-force member now works at 900 N — the force depends on the loading, not on the truss.',
              ],
              answer: 'R_A = R_C = 450 N; AD = CD = 562.5 N (C); AB = BC = 337.5 N (T); BD = +900 N (T)',
            },
            {
              q: 'The king post carries 1500 N at the apex D only. Find the reactions and all five member forces.',
              solution: [
                'Sol. Whole truss: the 1500 N hangs at mid-span, so $R_{Ay} = R_{Cy} = 750$ N and $R_{Ax} = 0$.',
                'Joint A: $\\Sigma F_y$: $0.8 F_{AD} + 750 = 0$, so $F_{AD} = -937.5$ N (C); $\\Sigma F_x$: $F_{AB} = -0.6 F_{AD} = +562.5$ N (T).',
                'Joint C mirrors: $F_{CD} = -937.5$ N (C) and $F_{BC} = +562.5$ N (T).',
                'Joint B: no load, AB collinear with BC — rule 2 again: $F_{BD} = 0$.',
                'Joint D closes: $(-937.5)(-0.6, -0.8) + (-937.5)(0.6, -0.8) + (0, -1500) = (0, 0)$ — every force scaled by 1500/1200 = 1.25 from the first case.',
              ],
              answer: 'R_A = R_C = 750 N; AD = CD = 937.5 N (C); AB = BC = 562.5 N (T); BD = 0',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'The Pratt bridge A(0, 0), B(3, 0), C(6, 0), D(9, 0), E(3, 4), F(6, 4) — pin at A, roller at D — carries 600 N at B and 1200 N at C. Find the reactions and all nine member forces by the method of joints.',
              solution: [
                'Sol. Whole truss: $\\Sigma M_A$: $9 R_D = 600 \\times 3 + 1200 \\times 6 = 9000$, so $R_D = 1000$ N; $\\Sigma F_y$: $R_{Ay} = 1800 - 1000 = 800$ N; $R_{Ax} = 0$.',
                'Joint A: $\\Sigma F_y$: $0.8 F_{AE} + 800 = 0$, so $F_{AE} = -1000$ N (C); $\\Sigma F_x$: $F_{AB} = -0.6 F_{AE} = +600$ N (T).',
                'Joint E (unloaded): $\\Sigma F_y$: $-0.8 F_{AE} - F_{EB} = 0$, so $F_{EB} = +800$ N (T); $\\Sigma F_x$: $-0.6 F_{AE} + F_{EF} = 0$, so $F_{EF} = -600$ N (C).',
                'Joint B: $\\Sigma F_y$: $0.8 F_{BF} + 800 - 600 = 0$, so $F_{BF} = -250$ N (C); $\\Sigma F_x$: $-600 + F_{BC} + 0.6(-250) = 0$, so $F_{BC} = +750$ N (T).',
                'Joint C: $\\Sigma F_y$: $F_{FC} - 1200 = 0$, so $F_{FC} = +1200$ N (T); $\\Sigma F_x$: $-750 + F_{CD} = 0$, so $F_{CD} = +750$ N (T).',
                'Joint D: $\\Sigma F_y$: $0.8 F_{FD} + 1000 = 0$, so $F_{FD} = -1250$ N (C); $\\Sigma F_x$ checks: $-750 - 0.6(-1250) = 0$.',
                'Joint F closes the account: $\\Sigma F_x$: $+600 + 150 - 750 = 0$ and $\\Sigma F_y$: $200 - 1200 + 1000 = 0$.',
              ],
              answer: 'R_Ay = 800 N; R_D = 1000 N; AB = 600 T; BC = CD = 750 T; EF = 600 C; AE = 1000 C; EB = 800 T; BF = 250 C; FC = 1200 T; FD = 1250 C (all N)',
            },
            {
              q: 'For the Pratt bridge of the previous exercise, show that under the same loads neither joint E nor joint F qualifies for either zero-force rule — and confirm it from the solved forces.',
              solution: [
                'Sol. Inspect joint E: three members meet — AE along $(-3, -4)/5$, EB vertically downward, EF horizontally — and no load acts at E.',
                'Rule 2 requires a COLLINEAR pair. Test the three pairs by their direction cross products: $0.6$, $0.8$ and $1$ — all non-zero — so no two members at E are collinear and rule 2 fails.',
                'Rule 1 requires exactly TWO members at the joint; E has three, so rule 1 fails as well.',
                'Inspect joint F: FOUR members meet there (EF, BF, FC, FD) — beyond both rules, which speak only of two- and three-member joints.',
                'Confirmation from the full solve: $F_{AE} = -1000$ N, $F_{EB} = +800$ N, $F_{EF} = -600$ N — and at F all four forces solve non-zero ($-600$, $-250$, $+1200$, $-1250$ N). No zero-force member exists at E or F under this loading.',
              ],
              answer: 'neither joint qualifies: no collinear pair at E (three members, rule 1 needs two) and four members at F; all the solved forces there are non-zero',
            },
            {
              q: 'The starter triangle A(0, 0), B(4, 0), C(2, 3) — pin at A, roller at B — carries a 300 N horizontal load acting in the +x direction at C. Find the reactions and all three member forces.',
              solution: [
                'Sol. Whole truss: $\\Sigma F_x$: $R_{Ax} + 300 = 0$, so $R_{Ax} = -300$ N; $\\Sigma M_A$: $4 R_{By} - 3 \\times 300 = 0$, so $R_{By} = 225$ N; $\\Sigma F_y$: $R_{Ay} = -225$ N — the pin pulls DOWN.',
                'Joint A: $\\Sigma F_y$: $F_{AC} \\times 3/\\sqrt{13} - 225 = 0$, so $F_{AC} = +75\\sqrt{13} = +270.416346$ N (T).',
                'Then $\\Sigma F_x$: $F_{AB} + 270.416346 \\times 2/\\sqrt{13} - 300 = 0$, so $F_{AB} = 300 - 150 = +150$ N (T).',
                'Joint B: $\\Sigma F_y$: $F_{BC} \\times 3/\\sqrt{13} + 225 = 0$, so $F_{BC} = -75\\sqrt{13} = -270.416346$ N (C); $\\Sigma F_x$ checks: $-150 + 150 = 0$.',
                'Joint C closes: $(-150, -225) + (-150, +225) + (300, 0) = (0, 0)$ — the horizontal load breaks the symmetry: AC is in tension, BC in compression.',
              ],
              answer: 'R_A = (−300, −225) N; R_By = 225 N; F_AB = 150 N (T); F_AC = 270.416346 N (T); F_BC = −270.416346 N (C)',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'The right isoceles triangle A(0, 0), B(4, 0), C(2, 2) — pin at A, roller at B — carries 800 N straight down at C. Find the reactions and all three member forces.',
              solution: [
                'Sol. Whole truss: the 800 N hangs on the mid-span line, so $R_{Ay} = R_{By} = 400$ N and $R_{Ax} = 0$.',
                'The member lengths: AB = 4 m; AC and BC = $\\sqrt{2^2 + 2^2} = 2\\sqrt{2}$ m each, with direction cosines $1/\\sqrt{2}$ on both axes.',
                'Joint A: $\\Sigma F_y$: $F_{AC}/\\sqrt{2} + 400 = 0$, so $F_{AC} = -400\\sqrt{2} = -565.685425$ N (C).',
                'Then $\\Sigma F_x$: $F_{AB} + F_{AC}/\\sqrt{2} = 0$, so $F_{AB} = +400$ N (T).',
                'Joint B mirrors: $F_{BC} = -565.685425$ N (C), and joint C closes: $(400, 400) + (-400, 400) + (0, -800) = (0, 0)$.',
              ],
              figures: [
                {
                  caption: 'The right isoceles triangle under 800 N: reactions 400 N at each support, the base in tension at 400 N and both equal rafters in compression at 565.685425 N.',
                  svg: mech3ATri({
                    aria: 'The right isoceles triangle truss carrying 800 newtons at the apex; each support reacts with 400 newtons, the base carries 400 newtons in tension and each rafter carries 565.685425 newtons in compression.',
                    title: 'the right isoceles triangle at 800 N',
                    foot: 'joint C closes: (400, 400) + (−400, 400) + (0, −800) = (0, 0)',
                    C: [2, 2],
                    k: 80,
                    apexV: 800,
                    memAB: ['F_AB = +400 N (T)', c31.green],
                    memAC: ['F_AC = −565.685425 N (C)', c31.red],
                    memBC: ['F_BC = −565.685425 N (C)', c31.red],
                    rAy: 400,
                    rBy: 400,
                  }),
                },
              ],
              answer: 'R_Ay = R_By = 400 N; F_AB = +400 N (T); F_AC = F_BC = −565.685425 N (C)',
            },
            {
              q: 'The overhang truss A(0, 0), B(3, 0), C(6, 0), D(9, 0), E(3, 4), F(6, 4) — pin at A, roller at C — carries 1800 N straight down at the overhanging joint D. Find the reactions and all nine member forces.',
              solution: [
                'Sol. Whole truss: $\\Sigma M_A$: $6 R_C = 9 \\times 1800 = 16200$, so $R_C = 2700$ N; $\\Sigma F_y$: $R_{Ay} = 1800 - 2700 = -900$ N — the pin must HOLD THE TRUSS DOWN.',
                'Joint A: $\\Sigma F_y$: $0.8 F_{AE} - 900 = 0$, so $F_{AE} = +1125$ N (T); $\\Sigma F_x$: $F_{AB} = -0.6 \\times 1125 = -675$ N (C).',
                'Joint E (unloaded): $\\Sigma F_y$: $-0.8 F_{AE} - F_{EB} = 0$, so $F_{EB} = -900$ N (C); $\\Sigma F_x$: $-0.6 F_{AE} + F_{EF} = 0$, so $F_{EF} = +675$ N (T).',
                'Joint B: $\\Sigma F_y$: $0.8 F_{BF} - 900 = 0$, so $F_{BF} = +1125$ N (T); $\\Sigma F_x$: $675 + F_{BC} + 0.6 \\times 1125 = 0$, so $F_{BC} = -1350$ N (C).',
                'Joint D, under its 1800 N load: $\\Sigma F_y$: $0.8 F_{FD} - 1800 = 0$, so $F_{FD} = +2250$ N (T); $\\Sigma F_x$: $-F_{CD} - 0.6 \\times 2250 = 0$, so $F_{CD} = -1350$ N (C).',
                'Joint C closes: $\\Sigma F_y$: $F_{FC} + 2700 = 0$, so $F_{FC} = -2700$ N (C); $\\Sigma F_x$ checks: $+1350 - 1350 = 0$.',
              ],
              answer: 'R_C = 2700 N; R_Ay = −900 N; AB = 675 C; BC = CD = 1350 C; EF = 675 T; AE = 1125 T; EB = 900 C; BF = 1125 T; FC = 2700 C; FD = 2250 T (all N)',
            },
            {
              q: 'Classify each truss by the determinacy census: (a) m = 9, j = 6; (b) m = 13, j = 8; (c) m = 11, j = 7; (d) m = 10, j = 7; (e) m = 12, j = 7.',
              solution: [
                'Sol. The census: a plane truss with pin-and-roller supports is determinate exactly when $m + 3 = 2j$; fewer members than the census is a mechanism, more is indeterminate.',
                '(a) $9 + 3 = 12 = 2 \\times 6$ — determinate (this is the Pratt bridge).',
                '(b) $13 + 3 = 16 = 2 \\times 8$ — determinate.',
                '(c) $11 + 3 = 14 = 2 \\times 7$ — determinate.',
                '(d) $10 + 3 = 13 < 14$ — the equations outnumber the unknowns: a MECHANISM, unstable.',
                '(e) $12 + 3 = 15 > 14$ — the unknowns outnumber the equations by one: INDETERMINATE of degree 1.',
              ],
              answer: '(9, 6), (13, 8) and (11, 7) are determinate; (10, 7) is a mechanism (unstable); (12, 7) is indeterminate of degree 1',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'The king post A(0, 0), B(3, 0), C(6, 0), D(3, 4) — pin at A, roller at C — carries THREE loads: 1200 N down at D, 600 N down at B, and 300 N in the +x direction at D. Find the reactions and all five member forces.',
              solution: [
                'Sol. Whole truss: $\\Sigma F_x$: $R_{Ax} + 300 = 0$, so $R_{Ax} = -300$ N. $\\Sigma M_A$: $6 R_C - 3 \\times 1200 - 3 \\times 600 - 4 \\times 300 = 0$, so $R_C = 6600/6 = 1100$ N. $\\Sigma F_y$: $R_{Ay} = 1800 - 1100 = 700$ N.',
                'Joint A: $\\Sigma F_y$: $0.8 F_{AD} + 700 = 0$, so $F_{AD} = -875$ N (C); $\\Sigma F_x$: $F_{AB} + 0.6(-875) - 300 = 0$, so $F_{AB} = +825$ N (T).',
                'Joint B: $\\Sigma F_y$: $F_{BD} - 600 = 0$, so $F_{BD} = +600$ N (T); $\\Sigma F_x$: $-825 + F_{BC} = 0$, so $F_{BC} = +825$ N (T).',
                'Joint C: $\\Sigma F_y$: $0.8 F_{CD} + 1100 = 0$, so $F_{CD} = -1375$ N (C); $\\Sigma F_x$ checks: $-825 - 0.6(-1375) = 0$.',
                'Joint D closes: $(-875)(-0.6, -0.8) + (-1375)(0.6, -0.8) + (600)(0, -1) + (300, -1200) = (0, 0)$ — the horizontal load has broken the symmetry: AD works at 875 N, CD at 1375 N.',
              ],
              answer: 'R_A = (−300, 700) N; R_C = 1100 N; AD = 875 N (C); DC = 1375 N (C); AB = BC = 825 N (T); BD = 600 N (T)',
            },
            {
              q: 'A space tripod has three equal legs from a common apex to three ground points spaced evenly around it, each leg at 60° from the vertical. A 900 N load hangs from the apex. Find the force in each leg.',
              solution: [
                'Sol. By symmetry all three legs carry the same axial force $F$; assume tension, the force drawn away from the apex along each leg.',
                'Vertical equilibrium of the apex: the three vertical components add, $3F \\cos 60° = 900$, and $\\cos 60° = 0.5$.',
                'So $F = 900/1.5 = 600$ N — positive under the tension assumption, meaning each leg pulls the apex downward along itself; reversed, the legs push up on the apex.',
                'Hence each leg carries 600 N of COMPRESSION: the legs are squeezed between the hanging load and the ground.',
                'Check the horizontal bookkeeping: each leg contributes $600 \\sin 60° = 519.615242$ N horizontally, and three such components at 120° apart sum to zero, so the apex has no tendency to slide.',
              ],
              answer: 'each leg carries 600 N (C); the horizontal components 519.615242 N cancel by symmetry',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'The king post A(0, 0), B(3, 0), C(6, 0), D(3, 4) — pin at A, roller at C — carries 1200 N down at D and a 300 N horizontal load in the +x direction applied at the roller joint C. Find the reactions and all five member forces.',
              solution: [
                'Sol. Whole truss: $\\Sigma F_x$: $R_{Ax} + 300 = 0$, so $R_{Ax} = -300$ N — the horizontal load at the roller travels through the truss to the pin. $\\Sigma M_A$: the 300 N at C acts along the ground line, so its moment about A is zero: $6 R_C - 3 \\times 1200 = 0$, giving $R_C = 600$ N. $\\Sigma F_y$: $R_{Ay} = 1200 - 600 = 600$ N.',
                'Joint A: $\\Sigma F_y$: $0.8 F_{AD} + 600 = 0$, so $F_{AD} = -750$ N (C); $\\Sigma F_x$: $F_{AB} + 0.6(-750) - 300 = 0$, so $F_{AB} = +750$ N (T).',
                'Joint C, with the 300 N load: $\\Sigma F_y$: $0.8 F_{CD} + 600 = 0$, so $F_{CD} = -750$ N (C); $\\Sigma F_x$: $-F_{BC} - 0.6(-750) + 300 = 0$, so $F_{BC} = +750$ N (T).',
                'Joint B: no load, AB collinear with BC — rule 2 still holds: $F_{BD} = 0$; $\\Sigma F_x$ checks: $-750 + 750 = 0$.',
                'Joint D closes: $(450, 600) + (-450, 600) + (0, -1200) = (0, 0)$ — the horizontal load changed the beam forces but left the post idle.',
              ],
              answer: 'R_A = (−300, 600) N; R_C = 600 N; AD = DC = 750 N (C); AB = BC = 750 N (T); BD = 0',
            },
            {
              q: 'The design read. In the apex-only king post, the rafter AD carries five-eighths of the apex load and the post BD carries nothing, whatever the load. If AD is rated at 1200 N of compression, what is the largest apex load the truss can carry? Verify the five-eighths ratio on two solved cases.',
              solution: [
                'Sol. From joint A under an apex load $P$: $\\Sigma F_y$: $0.8 F_{AD} + P/2 = 0$, so $F_{AD} = -0.625 P = -(5/8)P$ — the ratio is fixed by the geometry alone.',
                'Verify on two solved cases: at $P = 1200$ N, AD = 750 N and $750/1200 = 5/8$; at $P = 1500$ N, AD = 937.5 N and $937.5/1500 = 5/8$. The post BD = 0 at apex loads of 900 N, 1200 N and 1500 N alike — it never sees the apex load.',
                'The design condition: AD may carry at most 1200 N of compression, so the largest apex load satisfies $(5/8) P = 1200$.',
                'Hence $P = 1200 \\times 8/5 = 1920$ N — at that load AD works at exactly its rating, AB = BC = 720 N (T), and BD still carries nothing.',
              ],
              answer: '1920 N — at it AD = 1200 N (C) exactly, AB = BC = 720 N (T), BD = 0',
            },
          ],
        },
      ],
    },
  ],
}
