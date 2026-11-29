import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const c11 = {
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
const f11 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* mech1C SVG helpers (plain text only — no $, minus is U+2212)        */
/* ------------------------------------------------------------------ */
const mech1CTxt = (
  x: number, y: number, s: string,
  size = 13, color = c11.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f11}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const mech1CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c11.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const mech1CDot = (x: number, y: number, color = c11.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`

const mech1CCircle = (x: number, y: number, r: number, fill: string, stroke: string, w = 2.4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const mech1CHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1], u[0]]
  const p1 = [x - u[0] * s + v[0] * s * 0.6, y - u[1] * s + v[1] * s * 0.6]
  const p2 = [x - u[0] * s - v[0] * s * 0.6, y - u[1] * s - v[1] * s * 0.6]
  return `<polygon points="${x},${y} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="${color}"/>`
}

const mech1CArrow = (
  x1: number, y1: number, x2: number, y2: number, color = c11.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return mech1CLine(x1, y1, x2, y2, color, w, dash) + mech1CHead(x2, y2, a, color, 8.5)
}

const mech1CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const mech1CArc = (
  cx: number, cy: number, r: number, a0: number, a1: number, color: string, w = 2, dash = '',
): string => {
  const x1 = cx + r * Math.cos(a0), y1 = cy + r * Math.sin(a0)
  const x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1)
  const ccw = a1 < a0
  const big = Math.abs(a1 - a0) > Math.PI ? 1 : 0
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${big} ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

/** right-angle mark at (x, y) between two screen directions (unit vectors) */
const mech1CRight = (x: number, y: number, ux: number, uy: number, vx: number, vy: number, s = 12, color = c11.teal): string => {
  const p1 = [x + ux * s, y + uy * s]
  const p2 = [x + (ux + vx) * s, y + (uy + vy) * s]
  const p3 = [x + vx * s, y + vy * s]
  return `<polyline points="${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)} ${p3[0].toFixed(1)},${p3[1].toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`
}

/* ------------------------------------------------------------------ */
/* F1 builder — the two-cable free-body diagram of a hanging ring      */
/* math directions: cable A (−3, 4), cable B (4, 3); load W straight   */
/* down. Parameterised so the exercise variants reuse the geometry.    */
/* ------------------------------------------------------------------ */
const mech1CFbd = (o: {
  aria: string
  wLab?: string
  aLab?: string
  bLab?: string
  comps?: boolean
  title?: string
}): string => {
  const W = 640, H = 430
  const P: [number, number] = [320, 258]
  const kA = 44, kB = 44
  const A: [number, number] = [P[0] - 3 * kA, P[1] - 4 * kA] // (188, 82)
  const B: [number, number] = [P[0] + 4 * kB, P[1] - 3 * kB] // (496, 126)
  const wEnd = 388
  const parts: string[] = []
  // ceiling hatch + anchors
  parts.push(mech1CLine(80, 64, 560, 64, c11.ink, 2.5))
  for (let x = 96; x < 560; x += 26) parts.push(mech1CLine(x, 64, x - 10, 54, c11.teal, 1.6))
  parts.push(mech1CTxt(96, 46, 'ceiling', 11.5, c11.tealInk, 'start'))
  // cables (arrows INTO the ring: forces act on the ring)
  parts.push(mech1CArrow(A[0], A[1], P[0] - 3 * 22, P[1] - 4 * 22, c11.orange, 2.8))
  parts.push(mech1CArrow(B[0], B[1], P[0] + 4 * 22, P[1] - 3 * 22, c11.orange, 2.8))
  parts.push(mech1CLine(A[0], A[1], 226, 76, c11.teal, 1.6, '4 4'))
  parts.push(mech1CLine(B[0], B[1], 462, 106, c11.teal, 1.6, '4 4'))
  parts.push(mech1CDot(A[0] + 22, A[1] - 12, c11.ink, 3.5) + mech1CDot(B[0] - 22, B[1] + 12, c11.ink, 3.5))
  parts.push(mech1CTxt(160, 108, 'cable A', 12.5, c11.tealInk))
  parts.push(mech1CTxt(500, 150, 'cable B', 12.5, c11.tealInk))
  parts.push(mech1CTxt(A[0] + 6, A[1] + 34, o.aLab ?? 'T\u1D00 = 480 N', 12.5, c11.orange))
  parts.push(mech1CTxt(B[0] - 6, B[1] + 40, o.bLab ?? 'T\u0299 = 360 N', 12.5, c11.orange))
  // the ring (particle)
  parts.push(mech1CCircle(P[0], P[1], 11, c11.paper, c11.green, 3))
  parts.push(mech1CDot(P[0], P[1], c11.green, 2.5))
  parts.push(mech1CTxt(P[0] + 24, P[1] + 26, 'ring C', 13, c11.ink, 'start'))
  // weight arrow
  parts.push(mech1CArrow(P[0], P[1] + 11, P[0], wEnd, c11.green, 3))
  parts.push(mech1CTxt(P[0] + 14, (P[1] + wEnd) / 2 + 4, o.wLab ?? 'W = 600 N', 13, c11.ink, 'start'))
  // angle arcs: cable B from horizontal, cable A from vertical
  parts.push(mech1CArc(P[0], P[1], 34, Math.PI, Math.PI + Math.atan2(4, 3), c11.amber, 2))
  parts.push(mech1CTxt(P[0] - 52, P[1] + 14, '36.869898°', 11.5, c11.amber))
  parts.push(mech1CArc(P[0], P[1], 46, -Math.PI / 2, -Math.PI / 2 - Math.atan2(3, 4), c11.amber, 2))
  parts.push(mech1CTxt(P[0] - 26, P[1] - 66, '36.869898°', 11.5, c11.amber))
  // optional component rectangle for TA
  if (o.comps) {
    const cA: [number, number] = [P[0] - 3 * kA, P[1]]
    parts.push(mech1CLine(P[0], P[1], cA[0], cA[1], c11.mid, 2, '5 4'))
    parts.push(mech1CLine(cA[0], cA[1], A[0], A[1], c11.mid, 2, '5 4'))
    parts.push(mech1CTxt(cA[0] + 44, P[1] + 18, '288 N', 11.5, c11.mid))
    parts.push(mech1CTxt(cA[0] - 8, (cA[1] + A[1]) / 2, '384 N', 11.5, c11.mid, 'end'))
    parts.push(mech1CTxt(320, 414, 'components of T\u1D00: 480 × (3/5, 4/5) = (288 N, 384 N)', 12, c11.tealInk))
  }
  if (o.title) parts.push(mech1CTxt(320, 34, o.title, 13, c11.ink, 'middle', '700'))
  return mech1CSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F2 builder — the closing force triangle (head-to-tail)              */
/* ------------------------------------------------------------------ */
const mech1CTriangle = (o: {
  aria: string; title?: string; k?: number
  ax?: number; ay?: number; bx?: number; by?: number
  aLab?: string; bLab?: string; wLab?: string; bottom?: string
}): string => {
  const W = 640, H = 430
  const k = o.k ?? 0.42
  const ax = o.ax ?? 288, ay = o.ay ?? 384, bx = o.bx ?? 288, by = o.by ?? 216
  const O: [number, number] = [330, 380]
  const A1: [number, number] = [O[0] - ax * k, O[1] - ay * k] // tip of TA
  const A2: [number, number] = [A1[0] + bx * k, A1[1] - by * k] // tip of TB (closes to a vertical W)
  const parts: string[] = []
  parts.push(mech1CArrow(O[0], O[1], A1[0], A1[1], c11.orange, 3))
  parts.push(mech1CArrow(A1[0], A1[1], A2[0], A2[1], c11.orange, 3))
  parts.push(mech1CArrow(A2[0], A2[1], O[0], O[1], c11.green, 3))
  parts.push(mech1CDot(O[0], O[1], c11.ink, 4) + mech1CDot(A1[0], A1[1], c11.ink, 4) + mech1CDot(A2[0], A2[1], c11.ink, 4))
  // side labels
  parts.push(mech1CTxt((O[0] + A1[0]) / 2 - 34, (O[1] + A1[1]) / 2, o.aLab ?? 'T\u1D00 = 480 N', 13, c11.orange))
  parts.push(mech1CTxt((A1[0] + A2[0]) / 2 + 44, (A1[1] + A2[1]) / 2 - 8, o.bLab ?? 'T\u0299 = 360 N', 13, c11.orange))
  parts.push(mech1CTxt(A2[0] + 20, (A2[1] + O[1]) / 2 + 26, o.wLab ?? 'W = 600 N', 13, c11.green, 'start'))
  // head-to-tail tick labels
  parts.push(mech1CTxt(O[0] + 18, O[1] + 20, 'start', 11.5, c11.tealInk, 'start'))
  parts.push(mech1CTxt(A1[0] - 8, A1[1] - 12, 'head of T\u1D00 = tail of T\u0299', 11.5, c11.tealInk, 'end'))
  parts.push(mech1CTxt(A2[0] - 10, A2[1] - 12, 'head of T\u0299', 11.5, c11.tealInk, 'end'))
  // right angle at A1 between TA and TB (interior angle = 90° because the forces are perpendicular)
  const u1: [number, number] = [(O[0] - A1[0]) / Math.hypot(O[0] - A1[0], O[1] - A1[1]), (O[1] - A1[1]) / Math.hypot(O[0] - A1[0], O[1] - A1[1])]
  const u2: [number, number] = [(A2[0] - A1[0]) / Math.hypot(A2[0] - A1[0], A2[1] - A1[1]), (A2[1] - A1[1]) / Math.hypot(A2[0] - A1[0], A2[1] - A1[1])]
  parts.push(mech1CRight(A1[0], A1[1], u1[0], u1[1], u2[0], u2[1], 14, c11.teal))
  parts.push(mech1CTxt(A1[0] + 40, A1[1] + 30, '90°', 12, c11.tealInk))
  parts.push(mech1CTxt(320, 404, o.bottom ?? '480² + 360² = 600² — a (3, 4, 5) triangle scaled by 120', 12.5, c11.tealInk))
  if (o.title) parts.push(mech1CTxt(320, 30, o.title, 13, c11.ink, 'middle', '700'))
  return mech1CSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F3 builder — the frictionless pulley                                */
/* ------------------------------------------------------------------ */
const mech1CPulley = (o: { aria: string; loadLab?: string; pullLab?: string }): string => {
  const W = 640, H = 400
  const C: [number, number] = [320, 128]
  const r = 46
  const parts: string[] = []
  // mount
  parts.push(mech1CLine(230, 56, 410, 56, c11.ink, 2.5))
  for (let x = 244; x < 410; x += 24) parts.push(mech1CLine(x, 56, x - 10, 46, c11.teal, 1.6))
  parts.push(mech1CLine(C[0], 56, C[0], C[1] - r, c11.ink, 2.5))
  // pulley wheel + axle
  parts.push(mech1CCircle(C[0], C[1], r, c11.panel, c11.green, 3))
  parts.push(mech1CCircle(C[0], C[1], 5, c11.ink, c11.ink, 1.5))
  parts.push(mech1CTxt(C[0] + r + 14, C[1] - 18, 'ideal pulley', 12, c11.tealInk, 'start'))
  parts.push(mech1CTxt(C[0] + r + 14, C[1], 'frictionless,', 12, c11.tealInk, 'start'))
  parts.push(mech1CTxt(C[0] + r + 14, C[1] + 18, 'massless', 12, c11.tealInk, 'start'))
  // rope: tangent left side down to load, right side down to pull
  const L: [number, number] = [C[0] - r, C[1]], R: [number, number] = [C[0] + r, C[1]]
  parts.push(mech1CArrow(L[0], L[1], L[0], 300, c11.orange, 2.8))
  parts.push(mech1CArrow(R[0], R[1], R[0], 300, c11.orange, 2.8))
  parts.push(mech1CArc(C[0], C[1], r, Math.PI, 0, c11.orange, 2.8))
  // load box + pull label
  parts.push(`<rect x="${L[0] - 34}" y="300" width="68" height="52" rx="8" fill="${c11.panel2}" stroke="${c11.green}" stroke-width="2.2"/>`)
  parts.push(mech1CTxt(L[0], 322, '80 kg', 12.5, c11.ink))
  parts.push(mech1CTxt(L[0], 340, 'W = 784.532 N', 11.5, c11.tealInk))
  parts.push(mech1CTxt(R[0] + 12, 326, o.pullLab ?? 'pull P', 12.5, c11.orange, 'start'))
  parts.push(mech1CTxt(R[0] + 12, 344, 'P = 784.532 N', 11.5, c11.orange, 'start'))
  // tension labels on both strands
  parts.push(mech1CTxt(L[0] - 14, 230, 'T = 784.532 N', 12, c11.amber, 'end'))
  parts.push(mech1CTxt(R[0] + 14, 230, 'T = 784.532 N', 12, c11.amber, 'start'))
  parts.push(mech1CTxt(320, 384, 'the pulley bends the rope; the tension passes through unchanged', 12.5, c11.tealInk))
  return mech1CSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F4 builder — the 3D cable cage (isometric sketch)                   */
/* ------------------------------------------------------------------ */
const mech1CCage = (o: {
  aria: string
  t1?: string; t2?: string; t3?: string
  wLab?: string
  title?: string
  note?: string
}): string => {
  const W = 660, H = 460
  const parts: string[] = []
  // ceiling parallelogram
  const O1: [number, number] = [130, 140]
  const v1: [number, number] = [310, -70]
  const v2: [number, number] = [150, 96]
  const C1 = O1, C2: [number, number] = [O1[0] + v1[0], O1[1] + v1[1]], C3: [number, number] = [O1[0] + v1[0] + v2[0], O1[1] + v1[1] + v2[1]], C4: [number, number] = [O1[0] + v2[0], O1[1] + v2[1]]
  parts.push(`<polygon points="${C1[0]},${C1[1]} ${C2[0]},${C2[1]} ${C3[0]},${C3[1]} ${C4[0]},${C4[1]}" fill="${c11.panel}" fill-opacity="0.32" stroke="${c11.green}" stroke-width="2.2"/>`)
  // faint ceiling grid
  for (let i = 1; i < 4; i++) {
    const t = i / 4
    parts.push(mech1CLine(C1[0] + v1[0] * t, C1[1] + v1[1] * t, C4[0] + v1[0] * t, C4[1] + v1[1] * t, c11.faint, 1.4))
    parts.push(mech1CLine(C1[0] + v2[0] * t, C1[1] + v2[1] * t, C2[0] + v2[0] * t, C2[1] + v2[1] * t, c11.faint, 1.4))
  }
  parts.push(mech1CTxt(430, 58, 'ceiling plane (z = 2)', 12, c11.tealInk))
  // anchors and ring
  const E1: [number, number] = [214, 118], E2: [number, number] = [408, 96], E3: [number, number] = [486, 168]
  const R: [number, number] = [330, 318]
  for (const E of [E1, E2, E3]) parts.push(mech1CDot(E[0], E[1], c11.ink, 4.5))
  parts.push(mech1CTxt(E1[0] - 12, E1[1] - 12, 'A\u2081', 12.5, c11.ink, 'end'))
  parts.push(mech1CTxt(E2[0], E2[1] - 14, 'A\u2082', 12.5, c11.ink))
  parts.push(mech1CTxt(E3[0] + 12, E3[1] - 10, 'A\u2083', 12.5, c11.ink, 'start'))
  // cables with arrows into the ring
  parts.push(mech1CArrow(E1[0], E1[1], R[0] - 12, R[1] + 9, c11.orange, 2.8))
  parts.push(mech1CArrow(E2[0], E2[1], R[0] + 9, R[1] + 11, c11.orange, 2.8))
  parts.push(mech1CArrow(E3[0], E3[1], R[0] + 16, R[1] + 4, c11.orange, 2.8))
  parts.push(mech1CTxt(252, 220, o.t1 ?? 'T\u2081', 12.5, c11.orange, 'end'))
  parts.push(mech1CTxt(392, 210, o.t2 ?? 'T\u2082', 12.5, c11.orange, 'start'))
  parts.push(mech1CTxt(446, 250, o.t3 ?? 'T\u2083', 12.5, c11.orange, 'start'))
  // ring + weight + axes triad
  parts.push(mech1CCircle(R[0], R[1], 11, c11.paper, c11.green, 3))
  parts.push(mech1CTxt(R[0] - 20, R[1] + 34, 'ring', 12.5, c11.ink, 'end'))
  parts.push(mech1CArrow(R[0], R[1] + 11, R[0], R[1] + 96, c11.green, 3))
  parts.push(mech1CTxt(R[0] + 14, R[1] + 66, o.wLab ?? 'W = 600 N', 12.5, c11.ink, 'start'))
  parts.push(mech1CLine(R[0], R[1], R[0] + 52, R[1] + 6, c11.teal, 1.8, '5 4'))
  parts.push(mech1CTxt(R[0] + 60, R[1] + 10, 'x', 12, c11.tealInk, 'start'))
  parts.push(mech1CLine(R[0], R[1], R[0] - 14, R[1] - 30, c11.teal, 1.8, '5 4'))
  parts.push(mech1CTxt(R[0] - 18, R[1] - 36, 'y', 12, c11.tealInk, 'end'))
  parts.push(mech1CLine(R[0], R[1], R[0], R[1] - 44, c11.teal, 1.8, '5 4'))
  parts.push(mech1CTxt(R[0] + 2, R[1] - 50, 'z', 12, c11.tealInk, 'start'))
  if (o.note) parts.push(mech1CTxt(330, 438, o.note, 12.5, c11.tealInk))
  if (o.title) parts.push(mech1CTxt(330, 30, o.title, 13, c11.ink, 'middle', '700'))
  return mech1CSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F5 builder — the closed-polygon read (equilibrium vs not)           */
/* ------------------------------------------------------------------ */
const mech1CPolygon = (o: { aria: string }): string => {
  const W = 660, H = 320
  const parts: string[] = []
  // LEFT panel: closing polygon
  const L: [number, number] = [200, 250]
  const L2: [number, number] = [118, 118] // up-left (a force)
  const L3: [number, number] = [244, 76] // up-right
  parts.push(mech1CArrow(L[0], L[1], L2[0], L2[1], c11.orange, 2.8))
  parts.push(mech1CArrow(L2[0], L2[1], L3[0], L3[1], c11.orange, 2.8))
  parts.push(mech1CArrow(L3[0], L3[1], L[0], L[1], c11.green, 2.8))
  parts.push(mech1CDot(L[0], L[1], c11.ink, 4) + mech1CDot(L2[0], L2[1], c11.ink, 4) + mech1CDot(L3[0], L3[1], c11.ink, 4))
  parts.push(mech1CTxt(180, 292, 'closes head-to-tail:', 12.5, c11.ink))
  parts.push(mech1CTxt(180, 308, 'resultant = 0 — equilibrium', 12.5, c11.green, 'middle', '700'))
  // RIGHT panel: the same three with one shortened — an open gap (the resultant)
  const Rx = 470
  const R1: [number, number] = [Rx + 60, 250]
  const R2: [number, number] = [Rx - 22, 128]
  const R3: [number, number] = [Rx + 74, 96]
  parts.push(mech1CArrow(R1[0], R1[1], R2[0], R2[1], c11.orange, 2.8))
  parts.push(mech1CArrow(R2[0], R2[1], R3[0], R3[1], c11.orange, 2.8))
  parts.push(mech1CArrow(R3[0], R3[1], R1[0], R1[1] - 70, c11.amber, 2.8))
  parts.push(mech1CArrow(R1[0], R1[1] - 70, R1[0], R1[1], c11.red, 2.8, '6 4'))
  parts.push(mech1CDot(R1[0], R1[1], c11.ink, 4) + mech1CDot(R2[0], R2[1], c11.ink, 4) + mech1CDot(R3[0], R3[1], c11.ink, 4))
  parts.push(mech1CTxt(Rx + 40, 292, 'leftover gap =', 12.5, c11.ink))
  parts.push(mech1CTxt(Rx + 40, 308, 'the resultant — NOT equilibrium', 12.5, c11.red, 'middle', '700'))
  parts.push(mech1CTxt(R1[0] + 14, (R1[1] - 70 + R1[1]) / 2 + 4, 'R', 12.5, c11.red, 'start'))
  return mech1CSvg(W, H, o.aria, parts)
}

/* ================================================================== */
/* LESSON 1.3 — Equilibrium of a Particle: 2D and 3D                   */
/* ================================================================== */
export const lessonMech103: Lesson = {
  id: 'mech-equilibrium-of-a-particle-2d-and-3d',
  number: '1.3',
  title: 'Equilibrium of a Particle: 2D and 3D',
  concepts: [
    'equilibrium',
    'free-body diagram',
    'two-force member',
    'force triangle',
    'concurrent forces',
    'spatial equilibrium',
    'pulley',
    'tension',
  ],
  objectives: [
    'State equilibrium formally as a vanishing resultant and convert $\u03a3F = 0$ into the two scalar equations of 2D and the three of 3D',
    'Draw the particle free-body diagram: replace every support and contact by its force species and name every unknown tension before any algebra',
    'Solve two-cable problems exactly in 2D, recognising perpendicular-cable structure and the 3-4-5 families that make answers exact',
    'Apply the frictionless-pulley law and the two-force-member fact as instant structural reads',
    'Solve spatial equilibrium problems by building each cable force from its unit vector, and self-audit the geometry with the direction-cosine identity',
    'Keep exact fractions through the whole chain and round once at the end',
  ],
  prerequisites: ['mech-force-vectors-and-their-resultants'],
  sources: ['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. opening motivation                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Rest is an equation' },
    {
      kind: 'para',
      text: 'A 600 N chandelier hangs motionless from two cables. It is not going anywhere, nothing is accelerating, and to the casual eye there is nothing to compute. The engineer looks at the same chandelier and sees two urgent questions: how much force is cable A carrying, and how much is cable B? Those are not academic questions \u2014 cable A is a physical object with a rated capacity, and if the answer is 480 N when the cable is rated for 400 N, the chandelier is a future accident. Everything you need to answer them is this lesson\u2019s subject: equilibrium, the condition in which the resultant of all forces acting on a body is zero. A 600 N load corresponds to a mass of about 61.182973 kg at standard gravity \u2014 modest numbers, real stakes.',
    },
    {
      kind: 'para',
      text: 'Equilibrium is the engineer\u2019s home ground. Most of the built world \u2014 buildings, bridges, cranes, cableways, the chair you are sitting on \u2014 is at rest, and every part of it is carrying force while going nowhere. Dynamics asks how forces change motion; statics asks the complementary question: what force system holds a body motionless? The answer, one equation deep, is almost startling: REST IS AN EQUATION. If the resultant force on a particle is zero, Newton\u2019s first law guarantees it stays at rest (or keeps moving in a straight line at constant speed); conversely, a particle at rest must be acted on by forces whose vector sum vanishes. So \u201cnothing is happening\u201d becomes a system of equations, and every tension in every cable of the built world is the solution of one.',
    },
    {
      kind: 'para',
      text: 'This lesson closes the chapter\u2019s arc. Lesson 1.1 gave you the free-body diagram \u2014 the discipline of isolating a body and replacing everything that touches it by force arrows. Lesson 1.2 gave you the vector machinery \u2014 components, unit vectors, direction cosines, the dot product. Now the two combine into the working method of all of statics: draw the FBD, read each force into components, set the sum to zero, solve. The method is the same in two dimensions and three; only the number of equations changes. And because the geometry of this chapter\u2019s witness problems is chosen from Pythagorean triples, the headline answers are EXACT \u2014 no rounding anywhere \u2014 while the space problems show you what honest decimals look like when the geometry refuses to be a triple.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'What the zero resultant buys you',
      text: 'A vanishing resultant does not mean no forces \u2014 it means forces in PERFECT BALANCE. The chandelier\u2019s ring is being pulled fiercely in three directions at once; the sum is what vanishes. This is why equilibrium problems are informative: the equation \u201cforces add to zero\u201d has unknowns in it, and solving it tells you what each cable, strut and contact must carry. The loads are real; only the imbalance is zero.',
    },
    /* -------------------------------------------------------------- */
    /* 2. equilibrium defined                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Equilibrium: the definition and the equations' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Equilibrium of a particle',
      text: 'A particle is said to be in equilibrium if the resultant of ALL forces acting on it is zero. The defining condition is the vector equation $\u03a3\\vec F = 0$. By Newton\u2019s first law, a particle in equilibrium remains at rest (if initially at rest) or moves in a straight line at constant speed (if initially moving); statics concerns the first case.',
    },
    {
      kind: 'para',
      text: 'The definition is one vector equation, but a vector equation is a package of scalar equations. Two vectors are equal if and only if their components are equal, so setting the resultant to zero sets EVERY component of the resultant to zero at once. This is the step that turns pictures into algebra, and it is worth a derivation of its own before we use it.',
    },
    {
      kind: 'derivation',
      title: 'The component equations from the vector sum',
      statement: 'Show that $\u03a3\\vec F = 0$ is equivalent to the simultaneous scalar equations $\u03a3F_x = 0$ and $\u03a3F_y = 0$ in two dimensions, with $\u03a3F_z = 0$ added in three.',
      steps: [
        { label: 'Write each force in components', formula: '\\vec F_i = (F_{ix},\\ F_{iy},\\ F_{iz})', explanation: 'By Lesson 1.2, every force acting on the particle decomposes into rectangular components along the chosen axes.' },
        { label: 'Sum the forces component-wise', formula: '\u03a3\\vec F = \\left(\\textstyle\u03a3F_{ix},\\ \u03a3F_{iy},\\ \u03a3F_{iz}\\right)', explanation: 'Vector addition adds components independently: the x-component of the sum only involves x-components, and so on.' },
        { label: 'Set the sum to the zero vector', formula: '\u03a3\\vec F = \\vec 0 \\Leftrightarrow \u03a3F_{ix} = 0,\\ \u03a3F_{iy} = 0,\\ \u03a3F_{iz} = 0', explanation: 'The zero vector has every component zero, and two vectors are equal exactly when all corresponding components match.' },
        { label: 'Drop the particle indices', formula: '\u03a3F_x = 0,\\quad \u03a3F_y = 0 \\quad \\text{(2D)}; \\qquad \u03a3F_x = 0,\\ \u03a3F_y = 0,\\ \u03a3F_z = 0 \\ \\text{(3D)}', explanation: 'In a plane problem the z-components are all zero and the third equation disappears; in a space problem it stays and carries real information.' },
      ],
      result: 'Thus the vector condition $\u03a3\\vec F = 0$ is exactly the statement that each component-sum vanishes: two independent equations in a plane, three in space. Each unknown force contributes its components to these sums \u2014 the algebra has as many equations as the geometry has dimensions.',
    },
    {
      kind: 'para',
      text: 'Two reading rules follow immediately, and they shape every solve in this lesson. FIRST: the equations are SCALAR \u2014 signs matter, and a force pulling left enters the $x$-sum with a minus sign. Getting signs right is precisely what the free-body diagram is for, which is why the next section refuses to start algebra before the diagram is finished. SECOND: the number of independent equations is the dimension \u2014 two in a plane, three in space. A planar problem with three unknown force magnitudes cannot be solved by equilibrium alone; a spatial problem with four cannot. Count unknowns against equations BEFORE choosing a method: this one habit prevents the most common examination disaster, which is grinding algebra on an underdetermined system.',
    },
    {
      kind: 'para',
      text: 'For example, a ring acted on by exactly three forces can live in a plane: two equations, and if two of the forces are completely known the two unknown components of the third are found immediately. In space, the same ring needs three equations, and the honest way to feed them is the unit-vector machinery of Lesson 1.2 \u2014 build each cable force as magnitude times a unit vector $\u03bb = \\vec{AB}/|\\vec{AB}|$ computed from anchor coordinates. We will do exactly that in the three-dimensional section.',
    },
    /* -------------------------------------------------------------- */
    /* 3. the FBD discipline applied                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The free-body discipline pays off' },
    {
      kind: 'para',
      text: 'Lesson 1.1 built the free-body diagram as a five-step checklist, and this is the lesson where the checklist starts paying rent. The steps bear repeating in compressed form, because in equilibrium problems the FBD is not decoration \u2014 it IS the equation-writing stage: (i) isolate the one body you care about (here, the chandelier\u2019s connecting ring, idealised as a particle); (ii) draw every applied force as an arrow at the point; (iii) replace each support and contact by its force species \u2014 a cable can only PULL along its length, a smooth surface can only PUSH perpendicular to itself, a rope over a pulley pulls along the rope; (iv) choose axes and mark the angles each force makes with them; (v) label knowns and unknowns with names, before any algebra. Skipping step (iii) is how students invent compressive forces in cables that cannot push; skipping step (v) is how the same unknown acquires two different names and the equations quietly contradict each other.',
    },
    {
      kind: 'para',
      text: 'The FBD of our chandelier ring has three arrows: cable A pulling up-and-left along its own length, cable B pulling up-and-right along its own length, and the weight $W = 600\\,\\text{N}$ pulling straight down. Note what the cables are NOT doing: they are not pushing, they are not pulling sideways of their own lengths, and they are not carrying the load in proportion to their lengths \u2014 only the equilibrium equations decide how the load divides between them. The figure below is the finished diagram; every symbol on it will appear in the equations verbatim.',
    },
    {
      kind: 'figure',
      caption: 'The free-body diagram of the two-cable ring. Cable A pulls along direction (−3, 4) — up and to the left; cable B pulls along (4, 3) — up and to the right; the load W = 600 N hangs straight down. Both cables make the same 36.869898 degree angle with a reference axis: B with the horizontal, A with the vertical — the 3-4-5 angle from Lesson 1.2. The dashed amber arcs mark those angles; the tensions T_A = 480 N and T_B = 360 N shown are the solution the next section derives.',
      svg: mech1CFbd({ aria: 'Free-body diagram of a ring hung from two cables: cable A pulling up and left at 36.869898 degrees from the vertical, cable B pulling up and right at 36.869898 degrees from the horizontal, and the 600 newton weight arrow pointing straight down.' }),
    },
    {
      kind: 'para',
      text: 'A structural fact from Lesson 1.1 now deserves its proof, because half of all cable-and-strut reading depends on it: what can we say about a particle acted on by EXACTLY two forces? The equilibrium equations answer instantly \u2014 and the geometry of a particle adds a bonus.',
    },
    {
      kind: 'derivation',
      title: 'The two-force particle fact',
      statement: 'A particle in equilibrium under exactly two non-zero forces carries the two forces EQUAL in magnitude, OPPOSITE in direction, and COLLINEAR (acting along the same line).',
      steps: [
        { label: 'Apply the equilibrium condition', formula: '\\vec F_1 + \\vec F_2 = \\vec 0 \\Rightarrow \\vec F_2 = -\\vec F_1', explanation: 'With only two forces the sum is F1 + F2; setting it to zero forces F2 to be the exact negative of F1 — equal magnitude, opposite direction.' },
        { label: 'Locate the lines of action', formula: '\\text{both } \\vec F_1 \\text{ and } \\vec F_2 \\text{ act at the particle}', explanation: 'For a PARTICLE every applied force is taken to act at the same point, so both lines of action pass through that point.' },
        { label: 'Conclude collinearity', formula: '\\vec F_1 \\parallel -\\vec F_1 \\text{ along one common line}', explanation: 'Since F2 = −F1, the two vectors lie on one and the same line through the particle; equal-and-opposite plus a shared point is collinearity for free.' },
      ],
      result: 'Hence a two-force particle carries its two forces equal, opposite and collinear. A crate of weight 500 N hanging from a single vertical rope is the simplest witness: the rope tension is 500 N, upward, along the rope \u2014 no computation needed, just the fact.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The two-force member read',
      text: 'Any structural member pinned at exactly two points and carrying no other load transmits force ALONG the line joining the pins, in pure tension or pure compression, equal and opposite at the two ends. Cables are the pure-tension case: a cable\u2019s tension is the same all along it, points along the line of the cable, and pulls each of its ends toward the other. When you meet a two-force member in a bigger structure, replace it instantly by a single unknown along its axis.',
    },
    /* -------------------------------------------------------------- */
    /* 4. the exact two-cable solve                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The exact two-cable solve' },
    {
      kind: 'para',
      text: 'Now the chandelier. Let $T_A$ and $T_B$ be the unknown magnitudes of the two cable tensions. Cable A pulls along the direction $(-3, 4)$, which has length $\\sqrt{(-3)^2 + 4^2} = 5$, so its unit vector is $(-3/5,\\ 4/5)$ and the force is $T_A \\cdot (-3/5,\\ 4/5)$. Cable B pulls along $(4, 3)$, likewise of length 5, giving $T_B \\cdot (4/5,\\ 3/5)$. The weight is $(0, -600)$. Equilibrium sets the component sums to zero, and because every direction in sight is built from the 3-4-5 triple, the algebra will stay inside the integers all the way to the answer.',
    },
    {
      kind: 'example',
      title: 'A 600 N chandelier hangs by two cables: cable A along the direction (−3, 4) and cable B along (4, 3). Find the tension in each cable.',
      steps: [
        'Sol. Build the FBD first: three concurrent forces at the ring \u2014 $T_A(-3/5, 4/5)$, $T_B(4/5, 3/5)$ and $(0, -600)$ \u2014 and name the unknowns $T_A$, $T_B$ (both magnitudes, in newtons).',
        'Now, write the component equations: $\u03a3F_x = -3T_A/5 + 4T_B/5 = 0$ and $\u03a3F_y = 4T_A/5 + 3T_B/5 - 600 = 0$.',
        'Clear the denominators by multiplying through by 5: $-3T_A + 4T_B = 0$ and $4T_A + 3T_B = 3000$.',
        'From the first equation, $T_A = 4T_B/3$. Substitute into the second: $4 \\cdot 4T_B/3 + 3T_B = 16T_B/3 + 9T_B/3 = 25T_B/3 = 3000$.',
        'So, $T_B = 3000 \\times 3/25 = 360$, and then $T_A = 4 \\times 360/3 = 480$ \u2014 both exact integers, no rounding anywhere.',
        'Check in the ORIGINAL component sums: $\u03a3F_x = -288 + 288 = 0$ and $\u03a3F_y = 384 + 216 - 600 = 0$, since $T_A(-3/5, 4/5) = (-288, 384)$ and $T_B(4/5, 3/5) = (288, 216)$ \u2014 both exact.',
        'Hence $T_A = 480$ N and $T_B = 360$ N.',
      ],
      figures: [
        {
          caption: 'The force triangle of the two-cable solve: T_A (480 N), T_B (360 N) and W (600 N) close head-to-tail. Because the cable directions (−3, 4) and (4, 3) are perpendicular, the triangle is right-angled and the load is the hypotenuse: 480 squared plus 360 squared equals 600 squared — the 3-4-5 triple scaled by 120.',
          svg: mech1CTriangle({ aria: 'The closing force triangle with sides 480 newtons and 360 newtons meeting at a right angle and the 600 newton weight closing the triangle as the hypotenuse, marked 480 squared plus 360 squared equals 600 squared.' }),
        },
      ],
    },
    {
      kind: 'para',
      text: 'Look INSIDE the answer before moving on, because the witness has a hidden structure that exam problems reuse constantly. The two cable directions dot to zero: $(-3)(4) + (4)(3) = -12 + 12 = 0$, so the cables are PERPENDICULAR. That single fact collapses the whole solve: the two tensions are perpendicular pulls, the weight must be their exact vector opposite, and the force triangle closes as a RIGHT triangle with the weight as hypotenuse. Check the Pythagorean identity: $480^2 + 360^2 = 230400 + 129600 = 360000 = 600^2$ \u2014 exact integer arithmetic, the 3-4-5 triple scaled by 120. The right angle of the triangle sits where the two tension arrows meet head-to-tail, and the angle between the two tension FORCES at the ring is $90°$ as well; the other two force-pair angles are $126.869898°$ between $T_B$ and $W$ and $143.130102°$ between $T_A$ and $W$. When a problem hands you perpendicular cables, you may skip straight to the Pythagorean read \u2014 the load splits as the legs of a right triangle whose hypotenuse is the weight.',
    },
    {
      kind: 'figure',
      caption: 'The closed-polygon read, the general shape behind every equilibrium solve. Left: the force polygon CLOSES head-to-tail \u2014 the walk around the polygon returns to the start, the resultant is zero, the body is in equilibrium. Right: one force too small \u2014 the polygon fails to close and the leftover gap (dashed red) is the resultant, the vector that equilibrium still owes. Open polygon, open problem.',
      svg: mech1CPolygon({ aria: 'Two panels: on the left a three-force polygon closes head-to-tail labelled equilibrium with resultant zero, on the right the same polygon fails to close leaving a red dashed gap labelled the resultant, not equilibrium.' }),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the answers are exact',
      text: 'Nothing here was lucky. The directions $(-3, 4)$ and $(4, 3)$ come from the Pythagorean triple $(3, 4, 5)$, so every unit vector has rational components $(\\pm 3/5, \\pm 4/5)$, so the equilibrium equations have rational coefficients, so \u2014 with a rational load \u2014 the tensions are rational. The witness pair even makes the coefficient matrix perpendicular-friendly, and the answers come out integers: 480 and 360. Lesson 1.2\u2019s triples census is the supply list for this exactness: pick directions from $(3,4,5)$, $(5,12,13)$, $(8,15,17)$ and friends, and your statics answers stay exact.',
    },
    /* -------------------------------------------------------------- */
    /* 5. the frictionless pulley law                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The frictionless pulley law' },
    {
      kind: 'para',
      text: 'Cables rarely attach directly; they run over pulleys, and the pulley\u2019s whole job is to bend the rope. What does bending do to the tension? For an IDEAL pulley \u2014 frictionless bearing, negligible mass \u2014 the answer is: nothing. The tension is the same on both sides. The reasoning is two lines. The rope segment touching the pulley is (to the idealising eye) massless, so the net force on it must be zero; the only forces on it are the tensions pulling out at the two ends and the normal support of the (frictionless) groove, which is perpendicular to the rope\u2019s motion and hence carries no component along the rope. Zero net force along the rope therefore forces the two end-tensions to be equal. An ideal pulley changes DIRECTION, never MAGNITUDE.',
    },
    {
      kind: 'figure',
      caption: 'The frictionless pulley law. An 80 kg load (weight 784.532 N at standard gravity) hangs from one side; the rope leaves the pulley and the pull on the free side is exactly the same 784.532 N. The strand tensions printed on both sides are equal \u2014 the pulley bent the rope 180 degrees without touching the tension.',
      svg: mech1CPulley({ aria: 'An ideal pulley on a ceiling mount with an 80 kilogram load hanging on one side and a pull of 784.532 newtons on the other side, both strand tensions labelled equal.' }),
    },
    {
      kind: 'para',
      text: 'The law earns its keep in two ways. In PROBLEMS, it lets you relocate the unknown: pulling the free end of the rope in the figure requires exactly the force needed to hold the load, $P = W = 80 \\times 9.80665 = 784.532\\,\\text{N}$, and the pulley support carries the vector sum of the two strand tensions \u2014 here two equal tensions bent through $180°$, so the support carries $2 \\times 784.532 = 1569.064\\,\\text{N}$ downward. In REALITY, the law is an idealisation and the honest engineer names it as one: a real pulley\u2019s bearing has friction, so the pull side must slightly exceed the load side to start the motion, and a real rope has weight, so its tension varies along the sag. The ideal-pulley model is the leading term; the corrections are the manufacturer\u2019s problem. Throughout this book, \u201cpulley\u201d means the ideal one unless a problem states otherwise.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Counting the pulley\u2019s own weight',
      text: 'A weighted pulley block changes the accounting: if the pulley itself has mass, the two strand tensions no longer add to zero along the rope and the support force must carry the block\u2019s weight too. Unless a problem explicitly gives the pulley a mass, treat it as massless \u2014 but SAY so in your FBD notes, because an examiner checks whether the idealisation was conscious rather than accidental.',
    },
    /* -------------------------------------------------------------- */
    /* 6. equilibrium in three dimensions                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Equilibrium in three dimensions' },
    {
      kind: 'para',
      text: 'Real hanging loads live in three dimensions: the chandelier hangs in a stairwell, the stage light hangs over a corner of the set, the crane hook hangs between three booms. The physics does not change \u2014 $\u03a3\\vec F = 0$ is still the whole story \u2014 but the bookkeeping gains a third equation, $\u03a3F_z = 0$, and the geometry gains the burden of specifying each cable\u2019s direction in space. This is where Lesson 1.2\u2019s unit-vector machinery becomes the daily tool: given two points $A$ (anchor) and $B$ (ring), the cable\u2019s direction is the unit vector $\\lambda = \\vec{AB}/|\\vec{AB}|$, and the force the cable delivers to the ring is its tension times that unit vector, pulling from the ring TOWARD the anchor. Three cables give three such builds; three equations solve for the three tensions.',
    },
    {
      kind: 'para',
      text: 'The workflow is worth fixing as a ritual, because spatial problems are lost in the setup far more often than in the algebra: (i) fix a coordinate frame and write the coordinates of every anchor and of the ring; (ii) form each cable\u2019s direction vector from ring to anchor, compute its length from the Pythagorean sum, and divide it out to get the unit vector; (iii) multiply each tension unknown by its unit vector and add the weight vector $(0, 0, -W)$; (iv) set each of the three component sums to zero; (v) solve the resulting linear system; (vi) audit \u2014 every tension must come out POSITIVE (a cable cannot push), and the direction cosines of every direction used must satisfy the identity of the next section. The figure below shows the assembled cage: three ceiling anchors, one ring, and the weight hanging in the $-z$ direction.',
    },
    {
      kind: 'figure',
      caption: 'The 3D cable cage. Three anchors A1, A2, A3 in the ceiling plane; cables T1, T2 and T3 run from the anchors down to the ring, where the weight W pulls along −z. The dashed triad at the ring marks the coordinate axes. Each cable force is built as tension times the unit vector pointing from the ring toward its anchor.',
      svg: mech1CCage({ aria: 'A spatial cable cage: a ceiling plane with three anchor points A1 A2 A3, three cables running down to a central ring, a weight hanging below the ring along the minus z direction, and a dashed axis triad at the ring.' }),
    },
    {
      kind: 'para',
      text: 'The first spatial witness is chosen so that the geometry does half the work. A 600 N load hangs from three cables whose directions, from the ring, are $(1, 0, 2)$, $(0, 1, 2)$ and $(-1, -1, 2)$; the three direction vectors have lengths $\\sqrt{5}$, $\\sqrt{5}$ and $\\sqrt{6}$, so the cable forces are $T_1 = a(1, 0, 2)/\\sqrt{5}$, $T_2 = a(0, 1, 2)/\\sqrt{5}$ (the first two tensions are written with the SAME unknown $a$, and the algebra will justify the presumption) and $T_3 = c(-1, -1, 2)/\\sqrt{6}$. Watch the $x$ and $y$ equations \u2014 they are twins, and the twin-ness forces the two symmetric tensions to be equal.',
    },
    {
      kind: 'example',
      title: 'Three cables with directions (1, 0, 2)/√5, (0, 1, 2)/√5 and (−1, −1, 2)/√6 hold a 600 N load. Find the three tensions.',
      steps: [
        'Sol. Build the forces: $T_1 = a(1, 0, 2)/\\sqrt{5}$, $T_2 = a(0, 1, 2)/\\sqrt{5}$, $T_3 = c(-1, -1, 2)/\\sqrt{6}$, and the weight $(0, 0, -600)$.',
        'Now, the $x$-equation: $a/\\sqrt{5} - c/\\sqrt{6} = 0$. The $y$-equation: $a/\\sqrt{5} - c/\\sqrt{6} = 0$ \u2014 identical, because T2 carries no $x$-part and T1 carries no $y$-part.',
        'So, the twins say the same thing once: $a/\\sqrt{5} = c/\\sqrt{6}$. Call the common value $k$; the presumption $T_1 = T_2$ is now a DERIVED fact, not an assumption.',
        'The $z$-equation carries the load: $2a/\\sqrt{5} + 2a/\\sqrt{5} + 2c/\\sqrt{6} = 600$, that is $4k + 2k = 6k = 600$, giving $k = 100$ exactly.',
        'Hence $a = 100\\sqrt{5}$ and $c = 100\\sqrt{6}$: $T_1 = T_2 = 223.606798$ N and $T_3 = 244.948974$ N (honest 6-decimal reads of the exact radicals).',
        'Check with the components, which are exact integers: $T_1 = (100, 0, 200)$, $T_2 = (0, 100, 200)$, $T_3 = (-100, -100, 200)$; the sums are $100 - 100 = 0$, $100 - 100 = 0$ and $200 + 200 + 200 = 600$ \u2014 equilibrium to the last integer.',
        'Hence $T_1 = T_2 = 100\\sqrt{5} = 223.606798$ N and $T_3 = 100\\sqrt{6} = 244.948974$ N, with each cable lifting exactly 200 N of the load in the $z$-direction.',
      ],
      figures: [
        {
          caption: 'The radical witness as a cage: T1 = T2 = 223.606798 N on the symmetric pair and T3 = 244.948974 N on the skew cable. The radicals live only in the magnitudes — the force components are the exact integers (100, 0, 200), (0, 100, 200) and (−100, −100, 200), and each cable lifts exactly 200 N of the 600 N load.',
          svg: mech1CCage({
            aria: 'The three dimensional cable cage with T1 and T2 labelled 223.606798 newtons and T3 labelled 244.948974 newtons, holding a 600 newton load.',
            t1: 'T\u2081 = 223.606798 N', t2: 'T\u2082 = 223.606798 N', t3: 'T\u2083 = 244.948974 N',
            note: 'components (100, 0, 200) + (0, 100, 200) + (−100, −100, 200) = (0, 0, 600)',
          }),
        },
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The symmetric-axes shortcut',
      text: 'The twin-equation moment \u2014 where the $x$ and $y$ equations come out IDENTICAL \u2014 is the signature of a symmetric setup, and it is worth recognising on sight. Here cable 1 pushes purely in $x$ and $z$, cable 2 purely in $y$ and $z$, with identical geometry, so the load splits evenly between them and the third cable must counteract their joint sideways drift. Whenever a problem\u2019s directions are mirror images of each other, PRESUME the mirrored tensions are equal, write the reduced system, and let the equations confirm the presumption. The exam-speed benefit is real: three unknowns become two before any elimination.',
    },
    /* -------------------------------------------------------------- */
    /* 7. the direction-cosine self-audit                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The direction-cosine self-audit' },
    {
      kind: 'para',
      text: 'Spatial setups produce long chains of coordinates, and a single transcribed digit poisons every equation downstream. Lesson 1.2 left behind the perfect tripwire: the direction-cosine identity. For ANY vector $(a, b, c)$ with direction angles $\\alpha$, $\\beta$, $\\gamma$ to the axes, the cosines $\\cos\\alpha = a/|\\vec v|$, $\\cos\\beta = b/|\\vec v|$, $\\cos\\gamma = c/|\\vec v|$ satisfy a one-line identity, and verifying it costs ten seconds.',
    },
    {
      kind: 'derivation',
      title: 'The direction-cosine identity',
      statement: 'For any non-zero vector $(a, b, c)$ with direction angles α, β, γ measured from the $x$, $y$, $z$ axes, prove the identity: the sum of the squares of the three direction cosines is exactly 1.',
      steps: [
        { label: 'Write the cosines as components over the length', formula: '\\cos\\alpha = \\frac{a}{|\\vec v|},\\quad \\cos\\beta = \\frac{b}{|\\vec v|},\\quad \\cos\\gamma = \\frac{c}{|\\vec v|}', explanation: 'By Lesson 1.2, each direction cosine is the corresponding component divided by the vector\u2019s magnitude \u2014 the cosines ARE the unit vector.' },
        { label: 'Sum their squares', formula: '\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = \\frac{a^2 + b^2 + c^2}{|\\vec v|^2}', explanation: 'The squares share the denominator |v|\u00b2, so the sum collects the squared components in one fraction.' },
        { label: 'Recognise the Pythagorean numerator', formula: 'a^2 + b^2 + c^2 = |\\vec v|^2 \\Rightarrow \\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1', explanation: 'The magnitude squared IS the sum of squared components, so the fraction is exactly 1 for every direction whatever.' },
      ],
      result: 'Thus the identity holds: the three direction cosines of any spatial direction square-sum to exactly 1 — the cosines ARE the components of the unit vector, and a unit vector squares-sums to 1. Verify the identity for every direction vector you transcribe; if the sum misses 1, the coordinates are wrong.',
    },
    {
      kind: 'para',
      text: 'Audit the witnesses with it. For $(1, 0, 2)$: the cosines are $1/\\sqrt{5}$, $0$, $2/\\sqrt{5}$, and the squares sum to $1/5 + 0 + 4/5 = 1$ exactly. For $(-1, -1, 2)$: $1/6 + 1/6 + 4/6 = 1$ exactly. For $(2, 3, 6)$: $4/49 + 9/49 + 36/49 = 49/49 = 1$ exactly. For $(2, -3, 6)$ and $(-4, 3, 12)$: $49/49$ and $169/169$ respectively \u2014 again exact, since those direction lengths are the triples $(2, 3, 6)$ with length 7 and $(4, 3, 12)$ with length 13. The identity is the exam-time sanity check that costs nothing and catches every transcription slip in the direction data.',
    },
    {
      kind: 'para',
      text: 'The second spatial witness shows what happens when the geometry is NOT symmetric: the three equations must be eliminated honestly, and the answers may refuse to be integers \u2014 in which case the lesson prints exact fractions and honest 6-decimal decimals side by side. A 700 N load hangs from cables along $(2, 3, 6)/7$, $(2, -3, 6)/7$ and $(-4, 3, 12)/13$; call the tensions $p$, $q$, $r$. Both triples $(2, 3, 6)$ and $(4, 3, 12)$ are Pythagorean (lengths 7 and 13), so the unit vectors have rational components \u2014 the answers will be rational even though nothing is symmetric.',
    },
    {
      kind: 'example',
      title: 'Cables along (2, 3, 6)/7, (2, −3, 6)/7 and (−4, 3, 12)/13 balance a 700 N load. Find the three tensions exactly.',
      steps: [
        'Sol. Build the forces: $T_1 = p(2, 3, 6)/7$, $T_2 = q(2, -3, 6)/7$, $T_3 = r(-4, 3, 12)/13$, weight $(0, 0, -700)$.',
        'Now, the three component equations: $x$: $2p/7 + 2q/7 - 4r/13 = 0$; $y$: $3p/7 - 3q/7 + 3r/13 = 0$; $z$: $6p/7 + 6q/7 + 12r/13 = 700$.',
        'Clear denominators (multiply the first two by 91): $26p + 26q - 28r = 0$ and $39p - 39q + 21r = 0$ \u2014 or more cleanly, $p + q = 14r/13$ and $p - q = -7r/13$.',
        'Add and subtract the two: $2p = 7r/13$ gives $p = 7r/26$, and $q = p + q - p = 14r/13 - 7r/26 = 21r/26$ \u2014 so $q = 3p$ falls out of the geometry.',
        'Substitute into the $z$-equation: $6(p + q)/7 + 12r/13 = 6 \\times 14r/91 + 12r/13 = 12r/13 + 12r/13 = 24r/13 = 700$.',
        'So, $r = 700 \\times 13/24 = 9100/24 = 2275/6 = 379.166667$ N (exact fraction $2275/6$), then $p = 7r/26 = 1225/12 = 102.083333$ N and $q = 21r/26 = 1225/4 = 306.25$ N.',
        'Check: all three tensions are positive as a cable requires; the $z$-shares are $(6p + 6q)/7 = 350$ N and $12r/13 = 350$ N \u2014 the pair and the skew cable carry exact halves of the 700 N load; the $x$ and $y$ sums vanish exactly.',
        'Hence $p = 1225/12 = 102.083333$ N, $q = 1225/4 = 306.25$ N and $r = 2275/6 = 379.166667$ N.',
      ],
      figures: [
        {
          caption: 'The integer witness as a cage: T1 = 102.083333 N, T2 = 306.25 N, T3 = 379.166667 N on directions (2, 3, 6)/7, (2, −3, 6)/7 and (−4, 3, 12)/13. Nothing is symmetric, yet the z-load still splits into exact halves of 350 N \u2014 and q = 3p falls out of the geometry.',
          svg: mech1CCage({
            aria: 'The three dimensional cable cage for the honest decimal witness with T1 labelled 102.083333 newtons, T2 labelled 306.25 newtons and T3 labelled 379.166667 newtons holding a 700 newton load.',
            t1: 'T\u2081 = 102.083333 N', t2: 'T\u2082 = 306.25 N', t3: 'T\u2083 = 379.166667 N',
            wLab: 'W = 700 N',
            note: 'z-shares: 350 N + 350 N = 700 N',
          }),
        },
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The honest-decimal discipline',
      text: 'The witness answers here are exact RATIONALS \u2014 $1225/12$, $1225/4$, $2275/6$ \u2014 whose decimal expansions do not terminate. The chain never touches a rounded value: carry fractions through the algebra, and only the final report prints decimals, honestly marked to 6 places (102.083333, 306.25, 379.166667). Rounding mid-chain would inject error into equations that are EXACTLY satisfied, and a grader checking $\u03a3F_z = 700$ against your rounded tensions will find it quietly off. Fractions in the algebra, decimals only in the report \u2014 and never both pretending to be the same number.',
    },
    {
      kind: 'para',
      text: 'The three witnesses of this lesson now sit side by side, and their census is the chapter\u2019s compact summary: one planar witness solved in pure integers, one spatial witness whose radicals hide only in the magnitudes, and one spatial witness solved in exact rationals with honest decimal reports. Every value in the table below was recomputed by the engine \u2014 the component sums vanish exactly (2D) and to within $10^{-9}$ (3D) \u2014 before any prose was allowed to quote it.',
    },
    {
      kind: 'table',
      caption: 'The witness census of Lesson 1.3 \u2014 all three equilibrium witnesses with their geometry, tensions and verification receipts',
      head: ['Witness', 'Geometry', 'Tensions (N)', 'Verification receipt'],
      rows: [
        ['Two-cable exact (2D)', 'directions $(-3, 4)$ and $(4, 3)$, load $W = 600$ N', '$T_A = 480$, $T_B = 360$', 'sums $-288 + 288 = 0$, $384 + 216 - 600 = 0$ exactly; $480^2 + 360^2 = 600^2$'],
        ['Radical (3D)', 'directions $(1, 0, 2)/\\sqrt{5}$, $(0, 1, 2)/\\sqrt{5}$, $(-1, -1, 2)/\\sqrt{6}$, load $W = 600$ N', '$T_1 = T_2 = 223.606798$, $T_3 = 244.948974$', 'components $(100, 0, 200) + (0, 100, 200) + (-100, -100, 200) = (0, 0, 600)$ exactly'],
        ['Integer (3D)', 'directions $(2, 3, 6)/7$, $(2, -3, 6)/7$, $(-4, 3, 12)/13$, load $W = 700$ N', '$p = 102.083333$, $q = 306.25$, $r = 379.166667$', 'exact fractions $1225/12$, $1225/4$, $2275/6$; $z$-shares 350 + 350'],
      ],
    },
    /* -------------------------------------------------------------- */
    /* 8. how to fail — the classic mistakes                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'How equilibrium chains fail' },
    {
      kind: 'para',
      text: 'Every examination paper on this material marks the same five errors, year after year, so it pays to rehearse them as a list of refusals. Each refusal costs seconds and saves marks; each corresponds to a real failure mode the engine of this lesson was built to catch.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'For example, the ALGEBRA-BEFORE-PICTURE failure: writing component equations before the free-body diagram is finished. The equations inherit every sin of the diagram \u2014 a cable imagined to push, an angle measured from the wrong axis \u2014 and the solve collapses with no diagnostic trace. The diagram is the debugging aid; draw it first.',
        'For example, the SIGN failure: entering both cable tensions into the $x$-sum with the same sign. In the witness, cable A pulls left ($-288$) and cable B pulls right ($+288$); flipping one sign turns a true statement into $-576 = 0$ and the algebra into nonsense. Signs come from the diagram, never from optimism.',
        'For example, the CABLE-CANNOT-PUSH failure: accepting a negative tension as an answer. A rope is a one-way device; $T < 0$ means the geometry demands a push and the cable simply goes slack \u2014 the configuration is physically wrong, and the correct response is to re-examine the setup (usually a direction was mirrored), not to report the negative number.',
        'For example, the UNBALANCED-AXIS failure: solving only the convenient equation. With two unknowns you need BOTH $\u03a3F_x = 0$ AND $\u03a3F_y = 0$; the $x$-equation alone has infinitely many solutions and the load equation is the one that pins them down. In space, all three equations are mandatory \u2014 a solution that satisfies two of three is not a solution.',
        'For example, the MID-CHAIN-ROUNDING failure: writing $T = 102.08$ and re-entering the rounded value in the next equation. The integer witness demands $p = 1225/12$ exactly; rounding early puts an error of order $10^{-3}$ N into every downstream equation and the final equilibrium check fails at exactly the tolerance you rounded away. Fractions through the chain, one rounding at the very end.',
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The one-line summary of the method',
      text: 'Particle equilibrium in one breath: ISOLATE the particle, REPLACE every support by its force species, NAME the unknowns, RESOLVE each force into components along chosen axes, SET each component-sum to zero, SOLVE the linear system, AUDIT \u2014 signs sensible, tensions positive, direction cosines square-summing to 1, equilibrium re-checked in the original equations. The order is not negotiable; each step feeds the next.',
    },
    /* -------------------------------------------------------------- */
    /* 9. terms + formula cards                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Terms and formulas to carry forward' },
    {
      kind: 'terms',
      items: [
        { term: 'equilibrium', def: 'The condition of a particle whose resultant of ALL applied forces is zero: $\u03a3\\vec F = 0$. By Newton\u2019s first law the particle stays at rest or keeps uniform straight-line motion; statics works the rest case.' },
        { term: 'free-body diagram', def: 'The sketch that isolates one body, replaces every support and contact by its force species, and names all knowns and unknowns before algebra. Lesson 1.1\u2019s five-step checklist; the equation-writing stage of every equilibrium solve.' },
        { term: 'two-force member', def: 'A body held in equilibrium by exactly two forces \u2014 or, structurally, a member pinned at exactly two points with no other load. It carries the two forces equal, opposite and collinear; cables are the pure-tension case.' },
        { term: 'force triangle', def: 'The head-to-tail triangle formed by three concurrent forces in equilibrium: the polygon closes exactly because the resultant is zero. For the perpendicular-cable witness it is a right triangle with the load as hypotenuse.' },
        { term: 'concurrent forces', def: 'Forces whose lines of action pass through one common point \u2014 the automatic situation for a particle, and the reason the particle\u2019s equilibrium is a pure vector-sum condition with no rotational bookkeeping.' },
        { term: 'spatial equilibrium', def: 'Equilibrium in three dimensions: the three scalar equations $\u03a3F_x = 0$, $\u03a3F_y = 0$, $\u03a3F_z = 0$, fed by cable forces built as tension times the unit vector toward each anchor.' },
        { term: 'pulley (ideal)', def: 'A frictionless, massless pulley: it changes the rope\u2019s direction but not its tension \u2014 the strand tensions on the two sides are equal. Real pulleys add bearing friction; the idealisation is named, not hidden.' },
        { term: 'tension', def: 'The force a cable, rope or strand transmits along its own length, always a PULL on the bodies it attaches to. A computed negative tension signals a slack cable \u2014 a geometry error, not an answer.' },
      ],
    },
    {
      kind: 'formula',
      name: 'The equilibrium equations (2D and 3D)',
      latex: '\u03a3F_x = 0, \\quad \u03a3F_y = 0 \\quad (\\text{2D}); \\quad +\\ \u03a3F_z = 0 \\ (\\text{3D})',
      note: 'The vector condition $\u03a3\\vec F = 0$, read component by component \u2014 two equations in a plane, three in space.',
    },
    {
      kind: 'formula',
      name: 'The two-force member fact',
      latex: '\\vec F_2 = -\\vec F_1 \\quad \\text{(equal, opposite, collinear)}',
      note: 'The instant read for any body under exactly two forces: no computation, just the fact.',
    },
    {
      kind: 'formula',
      name: 'The unit-vector force build',
      latex: '\\vec F = F\\,\\lambda, \\qquad \u03bb = \\frac{\\vec{AB}}{|\\vec{AB}|}',
      note: 'The daily tool of spatial equilibrium: magnitude times the unit direction toward the anchor.',
    },
    {
      kind: 'formula',
      name: 'The direction-cosine identity',
      latex: '\\cos^2\u03b1 + \\cos^2\u03b2 + \\cos^2\u03b3 = 1',
      note: 'The ten-second audit of every transcribed direction \u2014 if it misses 1, the coordinates are wrong.',
    },
    {
      kind: 'formula',
      name: 'The frictionless-pulley law',
      latex: 'T_{\\text{load side}} = T_{\\text{pull side}}',
      note: 'An ideal pulley changes direction, never magnitude; the support carries the vector sum of the two strand tensions.',
    },
    {
      kind: 'formula',
      name: 'Lami\u2019s theorem (three concurrent forces in equilibrium)',
      latex: '\\frac{F_1}{\\sin\u03b1} = \\frac{F_2}{\\sin\u03b2} = \\frac{F_3}{\\sin\u03b3}',
      note: 'Each force divided by the sine of the angle between the OTHER two \u2014 the sine rule read on the closed force triangle.',
    },
    /* -------------------------------------------------------------- */
    /* 10. exam corner                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Exam corner: how equilibrium chains are graded' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The four laws of the equilibrium chain',
      text: '(1) Write the component equations BEFORE substituting anything \u2014 graders award the equations as separate marks from the solve, and the equations are where the physics lives. (2) Exploit exact rational geometry when it is offered: the $(-3, 4)/(4, 3)$ family keeps the whole chain inside the integers, and answers like 480 and 360 come out exact. (3) Run the direction-cosine identity as the self-audit on every spatial direction \u2014 it is the cheapest error-catcher on the paper. (4) Never round mid-chain: carry exact fractions through the algebra and round once at the end \u2014 480 and 360 exactly in 2D, honest 6-decimal reports like 223.606798, 102.083333 and 379.166667 in 3D.',
    },
    {
      kind: 'para',
      text: 'A word on how the marks distribute, because it shapes strategy. The FBD with all forces named is typically the first mark \u2014 a correct diagram with no algebra still scores; a correct algebra with a wrong diagram does not. The component equations are the second mark; the solve is the third; the final answer WITH UNITS is the fourth. Units are not decoration \u2014 a tension of 480 without newtons is an incomplete statement, and an examiner is entitled to treat it as one. Finally, present the check: a closing line \u201ccheck: $-288 + 288 = 0$, $384 + 216 - 600 = 0$\u201d costs ten seconds and tells the grader the answer was verified, not hoped.',
    },
    /* -------------------------------------------------------------- */
    /* 11. quiz                                                       */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'A particle is in equilibrium under EXACTLY two non-zero forces. The two forces must be \u2014',
          options: [
            'equal in magnitude, opposite in direction, and collinear (acting along one common line through the particle)',
            'equal in magnitude and opposite in direction, but free to act along any two different lines through the particle',
            'perpendicular to each other, with the resultant carried by a third hidden force',
            'equal in magnitude only \u2014 the directions are irrelevant because the forces cancel numerically',
          ],
          answer: 0,
          explain: 'With only two forces, $\u03a3\\vec F = \\vec F_1 + \\vec F_2 = 0$ forces $\\vec F_2 = -\\vec F_1$ \u2014 equal magnitude, opposite direction \u2014 and since both act AT the particle, their common line makes them collinear. Option (b) is the subtle trap: different lines through the same point would give a non-zero resultant unless the forces were collinear \u2014 two non-collinear pulls cannot cancel. Option (c) invents a third force that the problem forbids. Option (d) confuses cancellation with equality of magnitude alone: equal pulls in the SAME direction add, they do not cancel.',
        },
        {
          q: 'An ideal (frictionless, massless) pulley bends a rope through $120°$. Relative to the load side, the tension on the pull side is \u2014',
          options: [
            'larger, because pulling around a bend costs extra force',
            'smaller, because the pulley supports part of the load',
            'zero, because the pulley absorbs the rope\u2019s tension',
            'unchanged \u2014 exactly the same magnitude as the load side; the pulley alters only the direction of the rope',
          ],
          answer: 3,
          explain: 'The ideal-pulley law: the massless contact segment of rope has zero net force along its length, so the two strand tensions are equal \u2014 the pulley changes DIRECTION, never magnitude. Option (a) is the real-pulley instinct (bearing friction does cost a little), but the idealisation named in the lesson removes it. Option (b) confuses the pulley SUPPORT (which carries the vector sum of the two equal tensions) with the rope tension itself. Option (c) is nonsense \u2014 a zero tension could not hold the load. Note the honest caveat: real pulleys carry friction; the idealisation is conscious.',
        },
        {
          q: 'In the exact two-cable witness \u2014 cable A along $(-3, 4)$, cable B along $(4, 3)$, load 600 N \u2014 the tensions are \u2014',
          options: [
            '$T_A = 384$ N and $T_B = 216$ N \u2014 the raw components of the two cables\u2019 vertical pulls',
            '$T_A$ = 480 N and $T_B$ = 360 N \u2014 the exact integer solve, with the force triangle a (3, 4, 5) right triangle scaled by 120',
            '$T_A = 360$ N and $T_B = 480$ N \u2014 the mirror-image solve with the cables swapped',
            '$T_A = 300$ N and $T_B = 300$ N \u2014 the load shared equally because the setup looks symmetric',
          ],
          answer: 1,
          explain: 'The exact solve gives $T_A(-3/5, 4/5) = (-288, 384)$ and $T_B(4/5, 3/5) = (288, 216)$: the sums $-288 + 288 = 0$ and $384 + 216 - 600 = 0$ vanish exactly, and the magnitudes are $|T_A| = 480$ N, $|T_B| = 360$ N. Option (a) quotes component pieces as magnitudes \u2014 384 N and 216 N are the cables\u2019 y-parts, not their tensions. Option (c) swaps the cables: cable A\u2019s direction is steeper from the horizontal, and it carries the LARGER share. Option (d) is the false symmetry: equal tensions would give $\u03a3F_x = -180 + 240 \u2260 0$ \u2014 the setup only looks symmetric; the directions are not mirror images.',
        },
        {
          q: 'For a spatial direction with direction angles \u03b1, \u03b2, \u03b3 to the $x$, $y$, $z$ axes, the direction-cosine identity reads \u2014',
          options: [
            '$\\cos\u03b1 + \\cos\u03b2 + \\cos\u03b3 = 1$ \u2014 the cosines themselves sum to one',
            '$\\cos^2\u03b1 + \\cos^2\u03b2 + \\cos^2\u03b3 = 2$ \u2014 twice the unit-square',
            'the sum of their squares equals 1: $\\cos^2\u03b1 + \\cos^2\u03b2 + \\cos^2\u03b3 = 1$ \u2014 the audit every transcribed direction must pass',
            '\u03b1 + \u03b2 + \u03b3 = 180° \u2014 the direction angles of any vector sum to a half-turn',
          ],
          answer: 2,
          explain: 'The cosines are the components of the unit vector, and a unit vector squares-sums to 1: in symbols $\\cos^2\u03b1 + \\cos^2\u03b2 + \\cos^2\u03b3 = (a^2 + b^2 + c^2)/|\\vec v|^2 = 1$ for every direction whatever. Option (a) forgets the squares \u2014 the plain cosines sum to more than 1 in general (for $(2, 3, 6)$: $2/7 + 3/7 + 6/7 = 11/7$). Option (b) is the sum doubled, a number no identity supports. Option (d) is the triangle-angle myth: for $(2, 3, 6)$ the angles are roughly $73.4°$, $64.6°$, $31.0°$, summing to about $169°$, not $180°$.',
        },
        {
          q: 'The rounding law for equilibrium chains is \u2014',
          options: [
            'keep exact fractions through the whole algebra and round once at the end \u2014 the report prints honest decimals only after the equations are exactly satisfied',
            'round every component to 2 decimal places as you go, so the arithmetic stays small',
            'round only the final magnitude, to whole newtons \u2014 intermediate decimals do no harm',
            'rounding policy is irrelevant, because equilibrium is a qualitative condition',
          ],
          answer: 0,
          explain: 'Equilibrium equations are EXACT statements ($\u03a3F_z = 700$, not 700-ish); a mid-chain rounding injects error into equations that must close exactly, and the final check fails at exactly the tolerance you rounded away. Option (b) and (c) both re-enter rounded values into exact equations \u2014 the classic way a correct method produces a wrong receipt. Option (d) is false in the opposite direction: equilibrium is the most quantitative condition in statics \u2014 the engine verifies the witness sums to $10^{-9}$. The discipline: fractions in the algebra, one honest rounding in the report.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 11. graded exercises (15, L1–L6, full Cengage chains)          */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — equilibrium of a particle',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Two ropes pull a small boat: 300 N due east and 400 N due north. Find the single force that keeps the boat in equilibrium, and give its magnitude and direction.',
              solution: [
                'Sol. Equilibrium asks for a zero resultant, so the balancing force must be the exact opposite of the vector sum of the two pulls.',
                'Sum the pulls by components: east contributes $(300, 0)$ and north contributes $(0, 400)$, so the resultant is $(300, 400)$, and the balance is $(-300, -400)$.',
                'Magnitude: $\\sqrt{(-300)^2 + (-400)^2} = \\sqrt{250000} = 500$ N.',
                'Direction: 300 N west and 400 N south in one arrow — the balance points 36.869898° south of west, exactly opposite the resultant.',
                'Hence the balancing force is 500 N at 36.869898° south of west — the (3, 4, 5) family again, now read as an equilibrium.',
              ],
              answer: 'the balance is $(-300, -400)$: magnitude 500 N, pointing 36.869898° south of west (300 N west + 400 N south)',
            },
            {
              q: 'State the equilibrium equations for a particle in 2D and in 3D, and give the physical reading of each zero.',
              solution: [
                'Sol. A particle is in equilibrium when the resultant of all forces acting on it vanishes: $\\Sigma \\vec F = \\vec 0$.',
                'In 2D the vector statement splits into two scalar equations, $\\Sigma F_x = 0$ and $\\Sigma F_y = 0$ — each says the pushes along that axis cancel.',
                'In 3D a third axis appears: $\\Sigma F_x = 0$, $\\Sigma F_y = 0$, $\\Sigma F_z = 0$ — three scalar equations, so at most three unknowns for a determinate particle.',
                'The physical reading is Newton’s first law: with zero resultant the particle stays at rest or moves in a straight line at constant speed — rest is an equation, not an absence of forces.',
              ],
              answer: '2D: $\\Sigma F_x = 0$ and $\\Sigma F_y = 0$; 3D adds $\\Sigma F_z = 0$ — Newton’s first law read componentwise',
            },
            {
              q: 'A load hangs from a ring; two cables leave the ring toward ceiling anchors. State the two-force particle fact, and explain why it does not apply to this ring.',
              solution: [
                'Sol. The two-force particle fact: a particle under EXACTLY two forces can be in equilibrium only if the two are equal in magnitude, opposite in direction, and collinear.',
                'The proof is the definition: if the resultant of two forces is zero, each must cancel the other — equal magnitudes, opposite senses — and their lines of action must coincide, which is collinearity.',
                'The ring here carries THREE forces: the two cable tensions plus the load’s weight. The fact covers two-force particles only, so it cannot decide this case.',
                'What applies instead is the full component machinery: $\\Sigma F_x = 0$ and $\\Sigma F_y = 0$ with all three forces resolved — the two-cable solve of this lesson.',
              ],
              answer: 'the two-force fact demands equal, opposite, collinear forces and covers particles carrying exactly two forces; the ring carries three (two tensions plus the weight), so the component equations decide',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'A 500 N traffic light hangs from two symmetric cables whose directions are $(-4, 3)/5$ (up-left) and $(4, 3)/5$ (up-right). Find the tension in each cable.',
              solution: [
                'Sol. Symmetry first: the two tensions are equal, say $T$ each — the x-components $4T/5$ left and $4T/5$ right cancel identically.',
                'Resolve vertically: each cable contributes $3T/5$ upward, so the vertical equation reads $2 \\times 3T/5 = 500$.',
                'Solve: $6T/5 = 500$, so $T = 5 \\times 500/6 = 1250/3 = 416.666667$ N.',
                'Check: the y-parts are $3 \\times 416.666667/5 = 250$ N each, and $250 + 250 = 500$ — the vertical equation closes.',
                'Hence each cable carries 416.666667 N — noticeably more than the 250 N a vertical pair would share, the price of the spread.',
              ],
              answer: '$T = 1250/3 = 416.666667$ N in each cable (y-parts 250 N + 250 N = 500 N; the x-parts cancel)',
            },
            {
              q: 'Two perpendicular forces act on a bracket pin: 300 N and 400 N. What single force keeps the pin in equilibrium, and what shape do the three forces make?',
              solution: [
                'Sol. Perpendicular forces add through the Pythagorean theorem before any components are taken: the resultant magnitude is $\\sqrt{300^2 + 400^2} = \\sqrt{250000} = 500$ N.',
                'The balance must cancel the resultant exactly, so its magnitude is 500 N and it points opposite the resultant.',
                'The three forces — 300 N, 400 N and the 500 N balance — satisfy $300^2 + 400^2 = 500^2$, so they close head-to-tail as a right triangle with the balance as hypotenuse.',
                'Hence the balancing force is 500 N, and the trio forms a (3, 4, 5) right triangle — the geometric read of a perpendicular pair.',
              ],
              answer: 'the balance is 500 N opposite the resultant; the trio forms a right triangle with $300^2 + 400^2 = 500^2$',
            },
            {
              q: 'An 80 kg crate hangs from one end of a rope that passes over an ideal (frictionless, massless) pulley. What pull must a worker apply at the other end to hold the crate at rest?',
              solution: [
                'Sol. Compute the weight first: $W = mg = 80 \\times 9.80665 = 784.532$ N.',
                'The ideal-pulley law: the pulley bends the rope but passes the tension through unchanged — one tension, both strands.',
                'The crate at rest is equilibrium: the rope’s up-pull on the crate equals its weight, so the rope tension is 784.532 N.',
                'By the pulley law the worker’s pull equals the rope tension: 784.532 N.',
                'Hence the worker pulls with 784.532 N — a single fixed pulley buys a change of direction, never a mechanical advantage.',
              ],
              answer: 'the pull is 784.532 N — the ideal pulley passes the tension through unchanged ($W = 80 \\times 9.80665 = 784.532$ N)',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'An 800 N stage lamp hangs from a ring joined to two cables: cable A along direction $(-3, 4)$, cable B along direction $(4, 3)$. Find both tensions exactly.',
              solution: [
                'Sol. This is the lesson witness rescaled: the same unit vectors $(-3/5,\\ 4/5)$ and $(4/5,\\ 3/5)$ keep every component an integer.',
                'Name the unknowns and resolve: cable A pulls with $T_A(-3/5,\\ 4/5)$, cable B with $T_B(4/5,\\ 3/5)$, and the lamp’s weight is $(0, -800)$.',
                'The x-equation $-3T_A/5 + 4T_B/5 = 0$ gives $T_A = 4T_B/3$.',
                'The y-equation $4T_A/5 + 3T_B/5 = 800$ becomes $16T_B/15 + 9T_B/15 = 5T_B/3 = 800$, so $T_B = 480$ and $T_A = 640$.',
                'Verify in components: $640(-3/5,\\ 4/5) = (-384, 512)$ and $480(4/5,\\ 3/5) = (384, 288)$; the sums are $-384 + 384 = 0$ and $512 + 288 = 800$ — exact integers throughout.',
                'The Pythagorean receipt: $640^2 + 480^2 = 800^2$ — the perpendicular-cable right triangle again, the 600 N witness scaled by $4/3$.',
              ],
              answer: '$T_A = 640$ N and $T_B = 480$ N — components $(-384, 512)$ and $(384, 288)$, with $640^2 + 480^2 = 800^2$',
              figures: [
                {
                  caption: 'The free-body diagram of Exercise 7: the same (−3, 4)/(4, 3) cable geometry as the lesson witness, now holding an 800 N lamp. Cable A carries 640 N along (−3, 4), cable B carries 480 N along (4, 3), and the angle marks stay at 36.869898° — the geometry is the witness, the scale is not.',
                  svg: mech1CFbd({
                    aria: 'Free-body diagram of Exercise 7: a ring holding an 800 newton lamp, pulled by cable A of 640 newtons up and to the left and cable B of 480 newtons up and to the right, with the load arrow pointing straight down.',
                    wLab: 'W = 800 N',
                    aLab: 'Tᴬ = 640 N',
                    bLab: 'Tᴮ = 480 N',
                    title: 'Exercise 7 — the 800 N variant of the witness',
                  }),
                },
              ],
            },
            {
              q: 'Two cables of equal length hold a 200 N sign, each making 60° with the horizontal. Find the tension in each cable and the horizontal squeeze each anchor must resist.',
              solution: [
                'Sol. Symmetry again: equal tensions $T$ at equal angles 60° to the horizontal on either side.',
                'Resolve vertically: $2T\\sin 60^\\circ = 200$, so $T = 100/\\sin 60^\\circ = 115.470054$ N.',
                'Resolve horizontally: each cable pulls its anchor inward with $T\\cos 60^\\circ = 57.735027$ N — the two inward pulls cancel at the ring, but each anchor carries 57.735027 N of horizontal squeeze.',
                'Check: $2 \\times 115.470054 \\times 0.866025 = 200$ to six decimals — the vertical equation closes.',
                'Hence 115.470054 N per cable with a 57.735027 N squeeze at each anchor — steeper cables would carry less, flatter ones more.',
              ],
              answer: '$T = 115.470054$ N in each cable; the horizontal squeeze at each anchor is 57.735027 N',
            },
            {
              q: 'A 400 N crate rests on a frictionless ramp inclined at 30°, held by a rope parallel to the ramp surface. Find the rope tension and the ramp’s normal force.',
              solution: [
                'Sol. Work in ramp coordinates: one axis along the ramp (down-slope positive), one perpendicular to it (into the ramp positive).',
                'The weight resolves as $400\\sin 30^\\circ$ along the ramp and $400\\cos 30^\\circ$ into it.',
                'Equilibrium along the ramp: $T = 400\\sin 30^\\circ = 200$ N.',
                'Equilibrium perpendicular: $N = 400\\cos 30^\\circ = 200\\sqrt{3} = 346.410162$ N.',
                'The receipt: $T^2 + N^2 = 200^2 + 346.410162^2 = 400^2$ — the weight is the hypotenuse of its own components, as it must be.',
              ],
              answer: '$T = 200$ N and $N = 200\\sqrt{3} = 346.410162$ N, with $T^2 + N^2 = 400^2$',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'A 1000 N load hangs from a ring. Cable A runs along direction $(-4, 3)$, cable B along $(3, 4)$. Find both tensions and show the force triangle is right-angled.',
              solution: [
                'Sol. Test the geometry before any algebra: $(-4)(3) + (3)(4) = -12 + 12 = 0$ — the cable directions are perpendicular, so a right-triangle read is available.',
                'Unit vectors: cable A along $(-4/5,\\ 3/5)$, cable B along $(3/5,\\ 4/5)$.',
                'The x-equation $-4T_A/5 + 3T_B/5 = 0$ gives $T_A = 3T_B/4$.',
                'The y-equation $3T_A/5 + 4T_B/5 = 1000$ becomes $9T_B/20 + 16T_B/20 = 5T_B/4 = 1000$, so $T_B = 800$ N and $T_A = 600$ N.',
                'Verify: $600(-4/5,\\ 3/5) = (-480, 360)$ and $800(3/5,\\ 4/5) = (480, 640)$; the sums are $0$ and $1000$ — exact integers throughout.',
                'The force triangle satisfies $600^2 + 800^2 = 1000^2$ — right-angled where the two tensions meet head-to-tail, the load as hypotenuse.',
              ],
              answer: '$T_A = 600$ N and $T_B = 800$ N; the force triangle is right-angled, $600^2 + 800^2 = 1000^2$',
              figures: [
                {
                  caption: 'The force triangle of Exercise 10: the tensions 600 N and 800 N close head-to-tail with the 1000 N load. The cable directions (−4, 3) and (3, 4) are perpendicular, so the triangle is right-angled with the load as hypotenuse — 600² + 800² = 1000², the (3, 4, 5) triple scaled by 200.',
                  svg: mech1CTriangle({
                    aria: 'The force triangle of Exercise 10: a 600 newton tension and an 800 newton tension closing head-to-tail with a 1000 newton load as the hypotenuse, a right angle marked where the two tensions meet.',
                    k: 0.28,
                    ax: 480, ay: 360, bx: 480, by: 640,
                    aLab: 'Tᴬ = 600 N',
                    bLab: 'Tᴮ = 800 N',
                    wLab: 'W = 1000 N',
                    bottom: '600² + 800² = 1000² — a (3, 4, 5) triangle scaled by 200',
                    title: 'Exercise 10 — the (−4, 3)/(3, 4) force triangle',
                  }),
                },
              ],
            },
            {
              q: 'A 480 N load hangs from a ring. Cable 1 runs along direction $(2, 3, 6)/7$ and cable 2 along $(-2, -3, 6)/7$. Find both tensions.',
              solution: [
                'Sol. Cable 2 is cable 1 mirrored in both x and y — the load sits on the symmetry line, so expect equal tensions $T_1 = T_2 = T$.',
                'Components: cable 1 pulls with $T(2, 3, 6)/7$, cable 2 with $T(-2, -3, 6)/7$.',
                'The x and y equations close by cancellation: $2T/7 - 2T/7 = 0$ and $3T/7 - 3T/7 = 0$.',
                'The z-equation: $6T/7 + 6T/7 = 480$, so $12T/7 = 480$ and $T = 280$ N.',
                'Verify in integers: $280(2, 3, 6)/7 = (80, 120, 240)$ and $280(-2, -3, 6)/7 = (-80, -120, 240)$; the sum is $(0, 0, 480)$ — the load exactly.',
              ],
              answer: '$T_1 = T_2 = 280$ N, with components $(80, 120, 240)$ and $(-80, -120, 240)$ summing to $(0, 0, 480)$',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'A force $\\vec F$ of 210 N acts along direction $(2, 3, 6)/7$. A second force $\\vec G = (-60, -90, -60)$ N also acts on the same particle. What third force keeps the particle in equilibrium?',
              solution: [
                'Sol. Resolve $\\vec F$ first: $\\vec F = 210 \\times (2, 3, 6)/7 = (60, 90, 180)$ — integers by design.',
                'Add $\\vec G$: $\\vec F + \\vec G = (60 - 60,\\ 90 - 90,\\ 180 - 60) = (0, 0, 120)$.',
                'The balance must cancel this sum exactly: $\\vec B = (0, 0, -120)$.',
                'Its magnitude is $120$ N, directed straight down the z-axis.',
                'Receipt: all three together give $(0, 0, 0)$ — equilibrium verified componentwise, no rounding anywhere.',
              ],
              answer: 'the balance is $(0, 0, -120)$ — magnitude 120 N directed down the z-axis',
            },
            {
              q: 'A 900 N load hangs from three cables: cable 1 along $(1, 0, 2)/\\sqrt{5}$, cable 2 along $(0, 1, 2)/\\sqrt{5}$, cable 3 along $(-1, -1, 2)/\\sqrt{6}$. Find all three tensions.',
              solution: [
                'Sol. Cables 1 and 2 each own one horizontal axis and are otherwise identical, so they carry equal tension $a$; write cable 3’s tension as $c$.',
                'Components: $a(1, 0, 2)/\\sqrt{5} + a(0, 1, 2)/\\sqrt{5} + c(-1, -1, 2)/\\sqrt{6}$ must balance $(0, 0, -900)$.',
                'The x-equation gives $a/\\sqrt{5} = c/\\sqrt{6}$; the z-equation reads $4a/\\sqrt{5} + 2c/\\sqrt{6} = 900$.',
                'Substitute the first into the second: $4a/\\sqrt{5} + 2a/\\sqrt{5} = 6a/\\sqrt{5} = 900$, so $a = 150\\sqrt{5} = 335.410197$ N.',
                'Then $c = a\\sqrt{6}/\\sqrt{5} = 150\\sqrt{6} = 367.423461$ N.',
                'Integer receipt: the components are $(150, 0, 300)$, $(0, 150, 300)$ and $(-150, -150, 300)$ — summing to $(0, 0, 900)$ exactly.',
              ],
              answer: 'cables 1 and 2 carry $a = 150\\sqrt{5} = 335.410197$ N each; cable 3 carries $c = 150\\sqrt{6} = 367.423461$ N',
              figures: [
                {
                  caption: 'The 3D cable cage of Exercise 13: three cables leave the ceiling plane z = 2 — two along (1, 0, 2)/√5 and (0, 1, 2)/√5 carrying 335.410197 N each, one along (−1, −1, 2)/√6 carrying 367.423461 N — and their components (150, 0, 300), (0, 150, 300), (−150, −150, 300) sum to (0, 0, 900), the load exactly.',
                  svg: mech1CCage({
                    aria: 'The three-dimensional cable cage of Exercise 13: a ring hangs below a ceiling plane bearing a 900 newton load, with three cables — two carrying 335.410197 newtons and one carrying 367.423461 newtons — meeting at the ring.',
                    t1: 'T₁ = 335.410197 N',
                    t2: 'T₂ = 335.410197 N',
                    t3: 'T₃ = 367.423461 N',
                    wLab: 'W = 900 N',
                    note: 'anchors (1, 0, 2), (0, 1, 2), (−1, −1, 2) at z = 2',
                  }),
                },
              ],
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'An 840 N load hangs from a ring. Cable 1 runs along $(2, 3, 6)/7$, cable 2 along $(-2, 3, 6)/7$, and a horizontal tie rope anchors the ring in the direction $(0, -1, 0)$. Find all three tensions.',
              solution: [
                'Sol. The two cables are mirror images across the yz-plane — $(2, 3, 6)$ versus $(-2, 3, 6)$ — so their x-parts cancel when the tensions are equal: write both as $p$.',
                'Components: cable 1 gives $p(2, 3, 6)/7$, cable 2 gives $p(-2, 3, 6)/7$, the tie gives $r(0, -1, 0)$, and the load is $(0, 0, -840)$.',
                'The x-equation closes by the mirror: $2p/7 - 2p/7 = 0$.',
                'The y-equation: $3p/7 + 3p/7 - r = 0$, so $r = 6p/7$.',
                'The z-equation: $6p/7 + 6p/7 = 840$, so $12p/7 = 840$ and $p = 490$ N.',
                'Then $r = 6 \\times 490/7 = 420$ N. Receipt: $490(2, 3, 6)/7 = (140, 210, 420)$, $490(-2, 3, 6)/7 = (-140, 210, 420)$, and the tie contributes $(0, -420, 0)$ — the sum is $(0, 0, 840)$, the load exactly.',
              ],
              answer: 'both cables carry $p = 490$ N and the tie carries $r = 420$ N — components $(140, 210, 420)$, $(-140, 210, 420)$ and $(0, -420, 0)$',
            },
            {
              q: 'For the lesson’s 600 N witness — cable A along $(-3, 4)$, cable B along $(4, 3)$ — verify Lami’s theorem: show that each force divided by the sine of the angle between the other two forces gives the same constant.',
              solution: [
                'Sol. Lami’s theorem: three concurrent forces in equilibrium satisfy $T_A/\\sin\\beta = T_B/\\sin\\alpha = W/\\sin\\gamma$, where each angle sits between the other two forces.',
                'The angles at the ring: $126.869898°$ between $T_B$ and $W$, $143.130102°$ between $T_A$ and $W$, and $90°$ between the two tensions.',
                'The sines come out exact: $\\sin 126.869898° = 4/5$, $\\sin 143.130102° = 3/5$ and $\\sin 90° = 1$ — the (3, 4, 5) triple hiding inside the angles.',
                'The ratios: $T_A/(4/5) = 480/(4/5) = 600$, $T_B/(3/5) = 360/(3/5) = 600$, and $W/1 = 600/1 = 600$ — one constant across all three.',
                'Hence Lami certifies the witness: 480 N, 360 N and 600 N are locked to the sines 4/5, 3/5 and 1 by the single ratio 600.',
              ],
              answer: 'all three Lami ratios equal 600 N: $480/(4/5) = 360/(3/5) = 600/1 = 600$',
            },
          ],
        },
      ],
    },
  ],
}
