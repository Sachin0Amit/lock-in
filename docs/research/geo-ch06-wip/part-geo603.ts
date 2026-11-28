import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — c31's structure     */
/* hue-shifted to the rose polygon family, rose ink)                   */
/* ------------------------------------------------------------------ */
const c63 = {
  ink: '#881337', // primary text — deep rose ink
  mid: '#be123c', // mid text — rose
  teal: '#0f766e', // captions, light strokes, secondary structure
  amber: '#d97706', // angle marks, connectors, ticks
  orange: '#ea580c', // accent — highlights, key values
  red: '#dc2626', // refusal / negative verdict
  green: '#16a34a', // surviving structure strokes
  panel: '#ffe4e6', // rose tinted fill
  panel2: '#fef3c7', // amber tinted fill
  sep: '#fecdd3', // light separators
  faint: '#fda4af', // faint candidate lines, grids
  white: '#ffffff',
  paper: '#fff1f2',
}
const f63 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* geo63 SVG helpers (plain text only — no $, minus is U+2212)         */
/* ------------------------------------------------------------------ */
const geo63Txt = (
  x: number, y: number, s: string,
  size = 13, color = c63.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f63}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const geo63Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c63.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo63Dot = (x: number, y: number, color = c63.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const geo63Open = (x: number, y: number, color = c63.red, r = 5): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${c63.white}" stroke="${color}" stroke-width="2"/>`

const geo63Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo63Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4,
): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"/>`

const geo63Path = (
  pts: Array<[number, number]>, color: string, w = 2.2, dash = '',
): string =>
  `<polyline points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo63Circle = (cx: number, cy: number, r: number, color: string, w = 2.4, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo63Head = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1], u[0]]
  const p1 = [x - u[0] * s + v[0] * s * 0.6, y - u[1] * s + v[1] * s * 0.6]
  const p2 = [x - u[0] * s - v[0] * s * 0.6, y - u[1] * s - v[1] * s * 0.6]
  return `<polygon points="${x},${y} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="${color}"/>`
}

const geo63Arrow = (
  x1: number, y1: number, x2: number, y2: number, color = c63.amber, w = 2,
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return geo63Line(x1, y1, x2, y2, color, w) + geo63Head(x2, y2, a, color, 8)
}

/** arc on a circle (screen coords: 0 = east, positive = downward on screen) */
const geo63Arc = (
  cx: number, cy: number, r: number, a0: number, a1: number, color: string, w = 2, dash = '',
): string => {
  const x1 = cx + r * Math.cos(a0), y1 = cy + r * Math.sin(a0)
  const x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1)
  const ccw = a1 < a0
  const big = Math.abs(a1 - a0) > Math.PI ? 1 : 0
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${big} ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

const geo63Svg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/** regular n-gon points (math orientation on screen: vertex 0 at the top) */
const geo63Reg = (n: number, cx: number, cy: number, r: number, rotDeg = 90): Array<[number, number]> =>
  Array.from({ length: n }, (_, k) => {
    const t = ((rotDeg + (360 / n) * k) * Math.PI) / 180
    return [cx + r * Math.cos(t), cy - r * Math.sin(t)] as [number, number]
  })

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the polygon zoo: convex, the dart, the impostor    */
/* ------------------------------------------------------------------ */
const geo63Zoo = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo63Txt(460, 24, 'THE POLYGON ZOO: WHAT QUALIFIES, WHAT FAILS', 13.5, c63.ink, 'middle', '700'))
  // panel 1 — convex pentagon, all diagonals inside
  parts.push(geo63Txt(155, 52, 'CONVEX', 13, c63.green, 'middle', '700'))
  parts.push(geo63Txt(155, 70, 'every diagonal stays inside', 12, c63.mid, 'middle', '600'))
  const pent = geo63Reg(5, 155, 168, 78)
  parts.push(geo63Poly(pent, c63.panel, 0.55, c63.ink, 2.8))
  for (let i = 0; i < 5; i++) for (let j = i + 2; j < 5; j++) {
    if (i === 0 && j === 4) continue
    parts.push(geo63Line(pent[i][0], pent[i][1], pent[j][0], pent[j][1], c63.green, 1.4))
  }
  pent.forEach((p) => parts.push(geo63Dot(p[0], p[1], c63.ink, 3.6)))
  parts.push(geo63Txt(155, 288, '5 diagonals, all inside', 12, c63.teal, 'middle', '600'))
  // panel 2 — the dart (true-to-scale: A(0,0) B(4,0) C(1,1) D(0,4))
  parts.push(geo63Txt(450, 52, 'CONCAVE — THE DART', 13, c63.red, 'middle', '700'))
  parts.push(geo63Txt(450, 70, 'one diagonal escapes', 12, c63.mid, 'middle', '600'))
  const sx = (x: number): number => 360 + x * 45
  const sy = (y: number): number => 268 - y * 45
  const A: [number, number] = [sx(0), sy(0)], B: [number, number] = [sx(4), sy(0)]
  const C: [number, number] = [sx(1), sy(1)], D: [number, number] = [sx(0), sy(4)]
  parts.push(geo63Poly([A, B, C, D], c63.panel, 0.55, c63.ink, 2.8))
  parts.push(geo63Line(B[0], B[1], D[0], D[1], c63.red, 2, '6 4'))
  parts.push(geo63Line(A[0], A[1], C[0], C[1], c63.green, 1.6))
  parts.push(geo63Dot(C[0], C[1], c63.red, 4))
  parts.push(geo63Txt(C[0] - 22, C[1] - 10, 'C', 12.5, c63.red, 'middle', '700'))
  parts.push(geo63Txt(A[0] - 16, A[1] + 4, 'A', 12, c63.ink, 'middle', '700'))
  parts.push(geo63Txt(B[0] + 14, B[1] + 4, 'B', 12, c63.ink, 'middle', '700'))
  parts.push(geo63Txt(350, 92, 'D', 12, c63.ink, 'end', '700'))
  parts.push(geo63Txt(490, 108, 'BD: x + y = 4', 12, c63.red, 'middle', '700'))
  parts.push(geo63Txt(510, 148, 'C sits at x + y = 2', 12, c63.mid, 'middle', '600'))
  parts.push(geo63Txt(450, 288, 'the notch at C pushes BD out', 12, c63.teal, 'middle', '600'))
  // panel 3 — the bowtie impostor
  parts.push(geo63Txt(748, 52, 'NOT A POLYGON', 13, c63.red, 'middle', '700'))
  parts.push(geo63Txt(748, 70, 'the sides cross — not simple', 12, c63.mid, 'middle', '600'))
  parts.push(geo63Path([[648, 100], [848, 228], [648, 228], [848, 100], [648, 100]], c63.mid, 2.8))
  parts.push(geo63Txt(748, 196, '✕', 16, c63.red, 'middle', '700'))
  parts.push(geo63Txt(748, 288, 'a crossed chain is no polygon', 12, c63.teal, 'middle', '600'))
  return geo63Svg(900, 306, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the naming census strip, n = 3 .. 12               */
/* ------------------------------------------------------------------ */
const geo63NameStrip = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo63Txt(460, 24, 'THE NAMING CENSUS: n = 3 TO 12', 13.5, c63.ink, 'middle', '700'))
  parts.push(geo63Txt(460, 46, 'the census names the first ten; beyond 12 the honest name is simply n-gon', 12, c63.mid, 'middle', '600'))
  const names = ['triangle (3)', 'quadrilateral (4)', 'pentagon (5)', 'hexagon (6)', 'heptagon (7)', 'octagon (8)', 'nonagon (9)', 'decagon (10)', '11-gon (honest)', 'dodecagon (12)']
  names.forEach((nm, k) => {
    const cx = 55 + 88 * k
    const pts = geo63Reg(3 + k, cx, 140, 30)
    parts.push(geo63Poly(pts, k % 2 === 0 ? c63.panel : c63.panel2, 0.6, c63.mid, 2))
    parts.push(geo63Txt(cx, 145, String(3 + k), 11.5, c63.ink, 'middle', '700'))
    parts.push(geo63Txt(cx, k % 2 === 0 ? 212 : 236, nm, 11.5, k >= 8 ? c63.orange : c63.ink, 'middle', '600'))
  })
  return geo63Svg(920, 262, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the every-diagonal-inside convexity test           */
/* ------------------------------------------------------------------ */
const geo63ConvexTest = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo63Txt(460, 24, 'THE CONVEXITY TEST: WALK EVERY DIAGONAL', 13.5, c63.ink, 'middle', '700'))
  // panel 1 — convex pentagon passes
  parts.push(geo63Txt(150, 48, 'the convex witness', 12.5, c63.mid, 'middle', '700'))
  const pent = geo63Reg(5, 150, 166, 78)
  parts.push(geo63Poly(pent, c63.panel, 0.55, c63.ink, 2.8))
  for (let i = 0; i < 5; i++) for (let j = i + 2; j < 5; j++) {
    if (i === 0 && j === 4) continue
    parts.push(geo63Line(pent[i][0], pent[i][1], pent[j][0], pent[j][1], c63.green, 1.4))
  }
  pent.forEach((p) => parts.push(geo63Dot(p[0], p[1], c63.ink, 3.4)))
  parts.push(geo63Txt(150, 290, 'all 5 inside → CONVEX', 12, c63.green, 'middle', '700'))
  // panel 2 — the dart fails (true-to-scale)
  parts.push(geo63Txt(472, 48, 'the dart witness', 12.5, c63.mid, 'middle', '700'))
  parts.push(geo63Txt(472, 66, 'A(0,0), B(4,0), C(1,1), D(0,4)', 12, c63.mid, 'middle', '600'))
  const sx = (x: number): number => 380 + x * 46
  const sy = (y: number): number => 252 - y * 46
  const A: [number, number] = [sx(0), sy(0)], B: [number, number] = [sx(4), sy(0)]
  const C: [number, number] = [sx(1), sy(1)], D: [number, number] = [sx(0), sy(4)]
  parts.push(geo63Poly([A, B, C, D], c63.panel, 0.55, c63.ink, 2.8))
  parts.push(geo63Line(B[0], B[1], D[0], D[1], c63.red, 2, '6 4'))
  parts.push(geo63Line(A[0], A[1], C[0], C[1], c63.green, 1.6))
  parts.push(geo63Open((B[0] + D[0]) / 2, (B[1] + D[1]) / 2, c63.red, 4.5))
  parts.push(geo63Txt(466, 150, '(2,2) is outside', 12, c63.red, 'start', '700'))
  parts.push(geo63Line(C[0] + 6, C[1] - 6, C[0] + 22, C[1] - 14, c63.mid, 1.2))
  parts.push(geo63Txt(C[0] + 29, C[1] - 16, 'C', 12.5, c63.red, 'middle', '700'))
  parts.push(geo63Txt(A[0] - 16, A[1] + 4, 'A', 12, c63.ink, 'middle', '700'))
  parts.push(geo63Txt(B[0] + 14, B[1] + 4, 'B', 12, c63.ink, 'middle', '700'))
  parts.push(geo63Txt(368, 72, 'D', 12, c63.ink, 'end', '700'))
  parts.push(geo63Txt(450, 290, 'BD fails — its midpoint sits outside', 12, c63.red, 'middle', '700'))
  // panel 3 — the contrast square passes
  parts.push(geo63Txt(790, 48, 'the contrast square', 12.5, c63.mid, 'middle', '700'))
  const sq: Array<[number, number]> = [[736, 220], [844, 220], [844, 112], [736, 112]]
  parts.push(geo63Poly(sq, c63.panel, 0.55, c63.ink, 2.8))
  parts.push(geo63Line(736, 220, 844, 112, c63.green, 1.4))
  parts.push(geo63Line(844, 220, 736, 112, c63.green, 1.4))
  sq.forEach((p) => parts.push(geo63Dot(p[0], p[1], c63.ink, 3.4)))
  parts.push(geo63Txt(790, 290, 'both inside → passes', 12, c63.green, 'middle', '700'))
  return geo63Svg(900, 306, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the 9-gon triangulation fan (7 triangles)          */
/* ------------------------------------------------------------------ */
const geo63TriFan = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo63Txt(460, 24, 'THE TRIANGULATION FAN: 9-GON → 7 TRIANGLES', 13.5, c63.ink, 'middle', '700'))
  const v = geo63Reg(9, 280, 170, 112)
  parts.push(geo63Poly(v, c63.paper, 0.9, c63.ink, 2.8))
  for (let k = 2; k <= 7; k++) parts.push(geo63Line(v[0][0], v[0][1], v[k][0], v[k][1], c63.mid, 1.6))
  const shade = (i: number, j: number, k: number, fill: string): void => {
    parts.push(`<polygon points="${v[i].map((x) => x.toFixed(1)).join(',')},${v[j].map((x) => x.toFixed(1)).join(',')},${v[k].map((x) => x.toFixed(1)).join(',')}" fill="${fill}" fill-opacity="0.55" stroke="none"/>`)
  }
  for (let k = 1; k <= 7; k++) shade(0, k, k + 1, k % 2 === 0 ? c63.panel : c63.panel2)
  parts.push(geo63Poly(v, 'none', 0, c63.ink, 2.8))
  for (let k = 2; k <= 7; k++) parts.push(geo63Line(v[0][0], v[0][1], v[k][0], v[k][1], c63.mid, 1.6))
  v.forEach((p) => parts.push(geo63Dot(p[0], p[1], c63.ink, 3.4)))
  parts.push(geo63Txt(v[0][0], v[0][1] - 12, 'V0', 12, c63.orange, 'middle', '700'))
  for (let k = 1; k <= 7; k++) {
    const g: [number, number] = [
      (v[0][0] + v[k][0] + v[k + 1][0]) / 3,
      (v[0][1] + v[k][1] + v[k + 1][1]) / 3,
    ]
    parts.push(geo63Txt(g[0], g[1] + 4, `T${k}`, 11.5, c63.teal, 'middle', '700'))
  }
  const notes: Array<[string, number]> = [
    ['the fan from one vertex V0', 85],
    ['6 diagonals cut out n − 2 = 7 triangles', 115],
    ['each triangle carries exactly 180° (FM 8.4)', 145],
    ['so the 9-gon sums 7 × 180° = 1260°', 175],
    ['the law: (n − 2) × 180°', 205],
  ]
  notes.forEach(([s, y]) => parts.push(geo63Txt(490, y, s, 12.5, s.startsWith('the law') ? c63.orange : c63.ink, 'start', s.startsWith('the law') ? '700' : '600')))
  return geo63Svg(900, 320, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — THE walking pentagon (five 72° exterior turns)     */
/* ------------------------------------------------------------------ */
const geo63WalkPent = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo63Txt(460, 28, 'THE WALKING PENTAGON: FIVE EXTERIOR TURNS OF 72°', 13.5, c63.ink, 'middle', '700'))
  const v = geo63Reg(5, 450, 185, 105)
  parts.push(geo63Poly(v, c63.panel, 0.45, 'none', 1.4))
  for (let k = 0; k < 5; k++) {
    const a = v[k], b = v[(k + 1) % 5]
    const ang = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI
    parts.push(geo63Line(a[0], a[1], b[0], b[1], c63.ink, 2.6))
    parts.push(geo63Head(b[0], b[1], ang, c63.ink, 9))
  }
  for (let k = 0; k < 5; k++) {
    const p = v[k], q = v[(k + 4) % 5], r = v[(k + 1) % 5]
    const tin = (Math.atan2(p[1] - q[1], p[0] - q[0]) * 180) / Math.PI
    const tout = (Math.atan2(r[1] - p[1], r[0] - p[0]) * 180) / Math.PI
    parts.push(geo63Arc(p[0], p[1], 22, (tin * Math.PI) / 180, (tout * Math.PI) / 180, c63.amber, 2.2))
    const bis = (((tin + tout) / 2) * Math.PI) / 180
    parts.push(geo63Txt(p[0] + 40 * Math.cos(bis), p[1] + 40 * Math.sin(bis), '72°', 11.5, c63.amber, 'middle', '700'))
  }
  v.forEach((p) => parts.push(geo63Dot(p[0], p[1], c63.ink, 3.6)))
  parts.push(geo63Txt(v[0][0], v[0][1] - 14, 'V0', 12, c63.ink, 'middle', '700'))
  parts.push(geo63Txt(v[1][0] + 25, v[1][1] - 2, 'V1', 12, c63.ink, 'middle', '700'))
  parts.push(geo63Txt(v[2][0] + 18, v[2][1] + 18, 'V2', 12, c63.ink, 'middle', '700'))
  parts.push(geo63Txt(v[3][0] - 18, v[3][1] + 18, 'V3', 12, c63.ink, 'middle', '700'))
  parts.push(geo63Txt(v[4][0] - 24, v[4][1] - 2, 'V4', 12, c63.ink, 'middle', '700'))
  parts.push(geo63Txt(450, 320, '5 × 72° = 360° — one full turn', 13, c63.orange, 'middle', '700'))
  return geo63Svg(900, 340, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the octagon's 20 diagonals                         */
/* ------------------------------------------------------------------ */
const geo63OctDiag = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo63Txt(460, 28, 'THE OCTAGON’S DIAGONALS: n(n − 3)/2 = 8 × 5/2 = 20', 13.5, c63.ink, 'middle', '700'))
  const v = geo63Reg(8, 450, 170, 118)
  for (let i = 0; i < 8; i++) for (let j = i + 1; j < 8; j++) {
    const skip = (j - i + 8) % 8 === 1 || (i - j + 8) % 8 === 1 || (j - i + 8) % 8 === 7
    if (!skip) parts.push(geo63Line(v[i][0], v[i][1], v[j][0], v[j][1], i === 0 ? c63.amber : c63.teal, i === 0 ? 2 : 1.3))
  }
  parts.push(geo63Poly(v, 'none', 0, c63.ink, 2.8))
  v.forEach((p, i) => parts.push(geo63Dot(p[0], p[1], i === 0 ? c63.orange : c63.ink, i === 0 ? 4.5 : 3.4)))
  parts.push(geo63Txt(516, 44, '5 diagonals from V0', 12, c63.amber, 'start', '700'))
  parts.push(geo63Txt(450, 318, '8 sides + 20 diagonals = 28 pairs — every non-adjacent pair counted once', 12.5, c63.teal, 'middle', '600'))
  return geo63Svg(900, 335, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the grand census grid (SVG table)                  */
/* ------------------------------------------------------------------ */
const geo63CensusGrid = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo63Txt(460, 26, 'THE GRAND CENSUS, n = 3..12: SUMS, DIAGONALS, REGULAR ANGLES', 13.5, c63.ink, 'middle', '700'))
  const cols = [95, 265, 415, 585, 735]
  const heads = ['n-gon', 'interior sum', 'diagonals', 'regular interior', 'regular exterior']
  heads.forEach((h, i) => parts.push(geo63Txt(cols[i], 62, h, 12.5, c63.mid, 'middle', '700')))
  const names = ['triangle', 'quadrilateral', 'pentagon', 'hexagon', 'heptagon', 'octagon', 'nonagon', 'decagon', '11-gon', 'dodecagon']
  names.forEach((nm, k) => {
    const n = 3 + k
    const y = 95 + 33 * k
    const sum = (n - 2) * 180
    const diag = (n * (n - 3)) / 2
    const ri = (180 * (n - 2)) / n
    const re = 360 / n
    parts.push(geo63Txt(cols[0], y, `${n} · ${nm}`, 12, c63.ink, 'middle', '700'))
    parts.push(geo63Txt(cols[1], y, `${sum}°`, 12, c63.ink, 'middle', '600'))
    parts.push(geo63Txt(cols[2], y, String(diag), 12, n === 8 ? c63.orange : c63.ink, 'middle', n === 8 ? '700' : '600'))
    parts.push(geo63Txt(cols[3], y, `${Number.isInteger(ri) ? ri : ri.toFixed(1)}°`, 12, c63.ink, 'middle', '600'))
    parts.push(geo63Txt(cols[4], y, `${Number.isInteger(re) ? re : re.toFixed(1)}°`, 12, c63.teal, 'middle', '600'))
  })
  for (let k = 0; k <= 10; k++) parts.push(geo63Line(30, 78 + 33 * k, 870, 78 + 33 * k, c63.sep, 1.2))
  for (const x of [170, 340, 500, 660]) parts.push(geo63Line(x, 48, x, 408, c63.sep, 1.2))
  parts.push(geo63Rect(30, 48, 840, 360, 'none', 0, c63.mid, 1.4))
  return geo63Svg(900, 428, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the hexagon as six equilateral triangles           */
/* ------------------------------------------------------------------ */
const geo63HexSix = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo63Txt(460, 24, 'THE HEXAGON AS SIX EQUILATERAL TRIANGLES (s = 4)', 13.5, c63.ink, 'middle', '700'))
  const v = geo63Reg(6, 240, 160, 98)
  const ctr: [number, number] = [240, 160]
  for (let k = 0; k < 6; k++) {
    const a = v[k], b = v[(k + 1) % 6]
    parts.push(`<polygon points="${ctr.map((x) => x.toFixed(1)).join(',')},${a.map((x) => x.toFixed(1)).join(',')},${b.map((x) => x.toFixed(1)).join(',')}" fill="${k % 2 === 0 ? c63.panel : c63.panel2}" fill-opacity="0.75" stroke="none"/>`)
  }
  parts.push(geo63Poly(v, 'none', 0, c63.ink, 2.8))
  parts.push(geo63Line(v[0][0], v[0][1], v[3][0], v[3][1], c63.teal, 1.6))
  parts.push(geo63Line(v[1][0], v[1][1], v[4][0], v[4][1], c63.teal, 1.6))
  parts.push(geo63Line(v[2][0], v[2][1], v[5][0], v[5][1], c63.teal, 1.6))
  parts.push(geo63Dot(240, 160, c63.ink, 3.6))
  const a0 = Math.atan2(v[0][1] - 160, v[0][0] - 240)
  const a1 = Math.atan2(v[1][1] - 160, v[1][0] - 240)
  parts.push(geo63Arc(240, 160, 26, a0, a1, c63.amber, 2.2))
  const bis = (a0 + a1) / 2
  parts.push(geo63Txt(240 + 42 * Math.cos(bis), 160 + 42 * Math.sin(bis), '60°', 11.5, c63.amber, 'middle', '700'))
  parts.push(geo63Txt(298, 74, 's = 4', 11.5, c63.mid, 'middle', '700'))
  const notes: Array<[string, number, string]> = [
    ['the three long diagonals cut 6 slices', 80, c63.ink],
    ['each slice: equilateral, side s = 4', 112, c63.ink],
    ['one slice: (√3/4) × s² = 4√3', 144, c63.ink],
    ['six slices: 6 × 4√3 = 24√3', 176, c63.ink],
    ['≈ 41.5692 — the hexagon’s fill', 208, c63.orange],
  ]
  notes.forEach(([s, y, col]) => parts.push(geo63Txt(430, y, s, 12.5, col, 'start', col === c63.orange ? '700' : '600')))
  return geo63Svg(900, 300, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F9 — the pentagon symmetry re-read (5 mirrors + 72°)    */
/* ------------------------------------------------------------------ */
const geo63PentSym = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo63Txt(460, 24, 'THE PENTAGON’S SYMMETRY CENSUS (RE-READ FROM LESSON 5.3)', 13.5, c63.ink, 'middle', '700'))
  const cx = 240, cy = 155, R = 100, ap = R * Math.cos(Math.PI / 5)
  const v = geo63Reg(5, cx, cy, R)
  parts.push(geo63Poly(v, c63.panel, 0.5, 'none', 1.4))
  v.forEach((p) => {
    const th = Math.atan2(cy - p[1], p[0] - cx)
    parts.push(geo63Line(p[0], p[1], cx - ap * Math.cos(th), cy + ap * Math.sin(th), c63.amber, 1.6, '6 4'))
  })
  parts.push(geo63Poly(v, 'none', 0, c63.ink, 2.8))
  v.forEach((p) => parts.push(geo63Dot(p[0], p[1], c63.ink, 3.4)))
  parts.push(geo63Dot(cx, cy, c63.ink, 3.4))
  parts.push(geo63Arc(cx, cy, 28, (18 * Math.PI) / 180, (90 * Math.PI) / 180, c63.mid, 2))
  parts.push(geo63Head(cx + 28 * Math.cos((90 * Math.PI) / 180), cy + 28 * Math.sin((90 * Math.PI) / 180), 90, c63.mid, 8))
  parts.push(geo63Txt(300, 203, '72°', 12, c63.mid, 'middle', '700'))
  parts.push(geo63Txt(240, 285, '5 mirrors, order 5, angle 72°', 12.5, c63.orange, 'middle', '700'))
  const notes: Array<[string, number]> = [
    ['each mirror: vertex to opposite midpoint', 75],
    ['odd n: one mirror per vertex', 105],
    ['the turn: 360/5 = 72° per vertex-step', 135],
    ['5 positions in one full turn — order 5', 165],
    ['G-CO.A.3: name the maps that work', 195],
  ]
  notes.forEach(([s, y]) => parts.push(geo63Txt(480, y, s, 12.5, c63.ink, 'start', '600')))
  return geo63Svg(900, 300, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F10 — the limit ladder (interior angles → 180°)         */
/* ------------------------------------------------------------------ */
const geo63Ladder = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo63Txt(460, 24, 'THE LIMIT LADDER: REGULAR INTERIOR ANGLES CLIMB TOWARD 180°', 13.5, c63.ink, 'middle', '700'))
  parts.push(geo63Txt(640, 45, 'chapter 7: the circle waits there', 12, c63.mid, 'middle', '600'))
  const py = (a: number): number => 300 - (a - 50) * (230 / 135)
  parts.push(geo63Line(100, 78.5, 810, 78.5, c63.red, 1.6, '7 5'))
  parts.push(geo63Txt(640, 68, 'the limit: 180°', 12, c63.red, 'middle', '700'))
  parts.push(geo63Line(100, 300, 800, 300, c63.teal, 1.4))
  parts.push(geo63Line(112, 60, 112, 310, c63.teal, 1.4))
  for (const a of [60, 90, 120, 150, 180]) parts.push(geo63Txt(106, py(a) + 4, `${a}°`, 11, c63.teal, 'end', '600'))
  const pts: Array<[number, number]> = []
  for (let n = 3; n <= 12; n++) {
    const x = 120 + (n - 3) * 73.3
    const a = (180 * (n - 2)) / n
    pts.push([x, py(a)])
  }
  parts.push(geo63Path(pts, c63.faint, 1.6))
  pts.forEach(([x, y], k) => {
    const a = (180 * (3 + k - 2)) / (3 + k)
    const label = `${Number.isInteger(a) ? a : a.toFixed(1)}°`
    parts.push(geo63Dot(x, y, c63.orange, 4))
    parts.push(geo63Txt(x, y - 13, label, 11, c63.ink, 'middle', '700'))
    parts.push(geo63Txt(x, 316, String(3 + k), 11, c63.mid, 'middle', '600'))
  })
  parts.push(geo63Txt(460, 335, 'each extra side buys less: the ladder flattens toward the circle’s 180°', 12, c63.teal, 'middle', '600'))
  return geo63Svg(900, 350, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the missing-angle engine (Exercise 3)          */
/* ------------------------------------------------------------------ */
const geo63SolMissing = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo63Txt(320, 26, 'THE MISSING-ANGLE ENGINE', 13.5, c63.ink, 'middle', '700'))
  const v: Array<[number, number]> = [[100, 240], [375, 240], [397.5, 112], [285, 47], [117, 144]]
  parts.push(geo63Poly(v, c63.panel, 0.55, c63.ink, 2.6))
  v.forEach((p) => parts.push(geo63Dot(p[0], p[1], c63.ink, 3.4)))
  parts.push(geo63Txt(100, 258, '?', 13, c63.orange, 'middle', '700'))
  parts.push(geo63Txt(375, 258, '100°', 11.5, c63.ink, 'middle', '600'))
  parts.push(geo63Txt(440, 116, '110°', 11.5, c63.ink, 'start', '600'))
  parts.push(geo63Txt(270, 36, '120°', 11.5, c63.ink, 'end', '600'))
  parts.push(geo63Txt(105, 148, '130°', 11.5, c63.ink, 'end', '600'))
  parts.push(geo63Txt(500, 150, '540 − 460 = 80°', 12.5, c63.orange, 'middle', '700'))
  parts.push(geo63Txt(500, 180, 'the ? vertex: 80°', 12, c63.mid, 'middle', '600'))
  return geo63Svg(640, 280, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the decagon diagonal check (Exercise 6)        */
/* ------------------------------------------------------------------ */
const geo63SolDiag = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo63Txt(320, 26, 'THE DECAGON DIAGONAL CHECK', 13.5, c63.ink, 'middle', '700'))
  const v = geo63Reg(10, 170, 145, 90)
  parts.push(geo63Poly(v, 'none', 0, c63.ink, 2.4))
  for (let k = 2; k <= 8; k++) parts.push(geo63Line(v[0][0], v[0][1], v[k][0], v[k][1], c63.amber, 1.8))
  v.forEach((p) => parts.push(geo63Dot(p[0], p[1], c63.ink, 3.2)))
  parts.push(geo63Dot(v[0][0], v[0][1], c63.orange, 4.2))
  const notes: Array<[string, number, string]> = [
    ['one vertex fans to n − 3 = 7 partners', 60, c63.ink, '600'],
    ['10 vertices × 7 fan lines = 70 ends', 90, c63.ink, '600'],
    ['each diagonal owns two ends', 120, c63.ink, '600'],
    ['70 / 2 = 35 diagonals', 150, c63.orange, '700'],
    ['check: 35 + 10 sides = C(10,2) = 45', 180, c63.teal, '600'],
  ]
  notes.forEach(([s, y, col, w]) => parts.push(geo63Txt(330, y, s, 12.5, col, 'start', w)))
  return geo63Svg(640, 280, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the 144° solve-back (Exercise 7)               */
/* ------------------------------------------------------------------ */
const geo63Sol144 = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo63Txt(320, 26, 'THE 144° SOLVE-BACK', 13.5, c63.ink, 'middle', '700'))
  const v = geo63Reg(10, 170, 145, 90)
  parts.push(geo63Poly(v, c63.panel, 0.5, c63.ink, 2.4))
  const V0 = v[0], V1 = v[9], V2 = v[8]
  const tin = Math.atan2(V1[1] - V0[1], V1[0] - V0[0])
  const tout = Math.atan2(V2[1] - V1[1], V2[0] - V1[0])
  parts.push(geo63Arc(V1[0], V1[1], 22, tin, tout, c63.amber, 2.2))
  parts.push(geo63Arc(V1[0], V1[1], 16, tout, tout + Math.PI * 0.8, c63.mid, 2))
  const eb = (tin + tout) / 2
  parts.push(geo63Txt(V1[0] + 38 * Math.cos(eb), V1[1] + 38 * Math.sin(eb), '36°', 11.5, c63.amber, 'middle', '700'))
  const ib = tout + (Math.PI * 0.8) / 2
  parts.push(geo63Txt(V1[0] + 32 * Math.cos(ib), V1[1] + 32 * Math.sin(ib), '144°', 11.5, c63.mid, 'middle', '700'))
  v.forEach((p) => parts.push(geo63Dot(p[0], p[1], c63.ink, 3.2)))
  const notes: Array<[string, number, string]> = [
    ['the interior angle reads 144°', 70, c63.mid],
    ['exterior = 180 − 144 = 36°', 100, c63.amber],
    ['n = 360 / 36 = 10 — a decagon', 130, c63.orange],
    ['10 × 144 = 1440 = 8 × 180', 160, c63.teal],
  ]
  notes.forEach(([s, y, col]) => parts.push(geo63Txt(330, y, s, 12.5, col, 'start', col === c63.orange ? '700' : '600')))
  return geo63Svg(640, 280, aria, parts)
}

export const lessonGeo03: Lesson = {
  id: 'geo-polygons-vertex-side-angle-sums-convexity',
  number: '6.3',
  title: 'Polygons: Vertex, Side, Angle Sums, Convexity',
  concepts: ['polygon', 'interior angle sum', 'exterior angle sum', 'convex', 'concave', 'diagonal', 'regular polygon', 'triangulation'],
  objectives: [
    'State the polygon charter — a simple closed chain of straight sides — and run the naming census from triangle to dodecagon, with the honest n-gon beyond',
    'Apply the every-diagonal-inside test for convexity, using the dart A(0,0), B(4,0), C(1,1), D(0,4) as the standing witness of failure',
    'Prove the interior angle sum (n − 2) × 180° by triangulation from one vertex and run the census from 180° up to 1800°',
    'Prove the exterior angle sum 360° by the walking argument, keeping ONE exterior angle per vertex, and solve back from an angle to n',
    'Count diagonals as n(n − 3)/2 by double counting, verify the octagon’s 20, and re-read regular polygons through interior angle 180(n − 2)/n, exterior angle 360/n and n-fold symmetry',
    'Preview chapter 7: the circle as the limit the polygon ladder climbs toward',
  ],
  prerequisites: ['fm-triangles-and-the-angle-sum', 'geo-line-and-rotational-symmetry', 'geo-parallelograms-and-their-family-tree'],
  sources: ['geo-ncert8-polygons-ground-132', 'geo-polygon-canon-132', 'loney-trig-ch16-ground-132'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. the polygon charter                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The polygon charter: a simple closed chain of straight sides' },
    {
      kind: 'para',
      text: 'Chapter 6 has spent two lessons inside the four-sided world: the parallelogram family tree of Lesson 6.1 and the midpoint machinery of Lesson 6.2. This closing lesson steps back and takes the census of EVERY-sided worlds at once. A POLYGON is a closed chain of straight sides — technically, a SIMPLE CLOSED POLYLINE: a sequence of points $P_1, P_2, \\ldots, P_n$ joined by straight segments, the last joined back to the first, with two disciplines attached. First, SIMPLE: the chain never crosses itself — the bowtie in the figure below is a closed chain of four straight sides and it fails this clause, which is why it is not a polygon at all. Second, CLOSED: the walk ends where it began, with no gap. Every clause does real work; drop either and the shape stops being a polygon.',
    },
    {
      kind: 'para',
      text: 'The charter hands us the lesson’s vocabulary. Each point $P_i$ is a VERTEX; each segment joining neighbours is a SIDE; the angle inside the chain at a vertex — between the two sides that meet there, measured through the region the polygon encloses — is an INTERIOR ANGLE. And one derived object will matter so much that we give it a full section later: a DIAGONAL is a segment joining two vertices that are NOT adjacent — a chord of the polygon that skips at least one vertex on its way. A triangle has no diagonals (every pair of vertices is adjacent); a quadrilateral has exactly two; and the count grows fast enough to need its own law. Three numbers hang on every polygon: the sum of its interior angles, the sum of its exterior angles, and its diagonal count. This lesson derives all three laws and reads them back.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The polygon charter (the working definitions)',
      text: 'A POLYGON is a simple closed polyline: straight sides, a closed chain, no self-crossing. A polygon with $n$ sides is an n-gon. Its VERTEX count, SIDE count and interior-angle count all equal $n$ — one of each per corner, which is why the naming census names a polygon by its corner count. A DIAGONAL joins two non-adjacent vertices. The polygon is CONVEX when every diagonal lies entirely inside (equivalently, every interior angle is below $180^\\circ$) and CONCAVE otherwise — at least one diagonal escapes through the exterior, and at least one interior angle is REFLEX, above $180^\\circ$.',
    },
    {
      kind: 'para',
      text: 'The zoo in Figure F1 makes the charter concrete. The convex pentagon passes the diagonal test without effort: draw every chord between non-adjacent vertices and each one stays inside. The dart is the chapter’s standing counterexample — four sides, simple, closed, and yet concave, because the notch at vertex C pushes the long diagonal BD clean outside the region. Notice what the dart still keeps: its interior angles still sum to $360^\\circ$ like any quadrilateral’s (one of them, at C, is the reflex angle $233.13^\\circ$), and the engine behind this lesson walked its boundary and confirmed it. Concavity costs diagonals, not angle sums. The bowtie loses everything: it is not simple, so it is not a polygon, and none of this lesson’s laws apply to it.',
    },
    {
      kind: 'figure',
      caption: 'Figure F1 — the polygon zoo. Left: a convex pentagon with all five diagonals drawn — every one stays inside, the convexity test passed. Centre: the dart A(0,0), B(4,0), C(1,1), D(0,4) drawn true to scale — the long diagonal BD (the line x + y = 4) escapes outside because C sits at x + y = 2, so the dart is concave with a reflex angle at C. Right: a crossed bowtie chain — closed and straight-sided but NOT simple, so not a polygon at all.',
      svg: geo63Zoo('Three panels: a convex pentagon with its five green diagonals all inside; a concave dart with vertices A, B, C, D where the red dashed diagonal BD escapes outside while the short diagonal AC stays inside; and a self-crossing bowtie marked as not a polygon.'),
    },
    {
      kind: 'para',
      text: 'The naming census is pure bookkeeping, but honest bookkeeping: a polygon is named by its side count, and the first ten counts have earned proper names. Three through ten are the classical run — triangle, quadrilateral, pentagon, hexagon, heptagon, octagon, nonagon, decagon — and eleven and twelve close the list with hendecagon and dodecagon. Beyond 12 the classical names fragment into Latin-Greek hybrids that nobody agrees on, and mathematics does the honest thing: it says 15-gon, 20-gon, n-gon. The engine of this lesson computes every census value — angle sums, diagonal counts, regular angles — for $n = 3$ through $12$ and beyond, and the generic-n formulas it proves make the special names merely cosmetic. When an exam says dodecagon, read n = 12 and compute; when it says 24-gon, the honesty is already built in.',
    },
    {
      kind: 'figure',
      caption: 'Figure F2 — the naming census strip: the regular n-gons for n = 3 through 12, each drawn with its corner count inside. Ten shapes earn census names, from triangle (3) through dodecagon (12); the 11-gon wears its honest name, the pattern all polygons follow beyond the strip.',
      svg: geo63NameStrip('A strip of ten regular polygons from triangle to dodecagon, each with its side count inside and its census name below — triangle, quadrilateral, pentagon, hexagon, heptagon, octagon, nonagon, decagon, then the honest 11-gon and dodecagon.'),
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Euclid’s polygons, and NCERT’s class-8 census',
      text: 'Euclid’s Elements handles polygons triangle-first: Book I builds the triangle theory, Book IV constructs the regular pentagon and hexagon, and the general n-gon waits for the angle-sum engine of I.32 — the exterior angle result this lesson re-walks in Section 4. The commentary tradition (Proclus, quoting the sum-of-interiors as a corollary of I.32) is where the (n − 2) × 180° law was read explicitly. NCERT’s class-8 treatment runs the same census with modern machinery: define the polygon, name the census, then triangulate from one vertex to count the angle sum, and close with the exterior-angle walking argument. The vocabulary of this lesson — vertex, side, diagonal, convex, regular, the census names — is NCERT’s; the proofs are Euclid’s, re-derived here on coordinates the engine can check.',
    },

    /* -------------------------------------------------------------- */
    /* 2. convexity                                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Convexity: the every-diagonal-inside test' },
    {
      kind: 'para',
      text: 'Before the angle sums can be proved, the census needs a quality control on its shapes, and the test is geometric rather than numerical. A polygon is CONVEX when EVERY diagonal lies entirely inside it; otherwise — if even one diagonal escapes through the exterior — the polygon is CONCAVE. The test is decisive because a diagonal is a whole segment, not just its endpoints: the dart passes the endpoint inspection (both B and D are honest vertices) and still fails, because the OPEN MIDDLE of BD hangs outside in the notch. The engine runs the test the honest way on coordinates: it casts a ray from each diagonal midpoint and counts boundary crossings — odd means inside. On the convex pentagon every midpoint reports inside; on the dart the midpoint of BD reports outside while the midpoint of the short diagonal AC reports inside. One escaped diagonal, and the verdict flips to concave.',
    },
    {
      kind: 'para',
      text: 'The engine also carries a second, numerical witness of the same verdict, because it generalizes better: the CROSS PRODUCT walk. Walk the boundary in order and at each vertex compute the cross product of the incoming side with the outgoing side. On a convex polygon walked counterclockwise, every cross product is positive — on the contrast square $(0,0)$, $(4,0)$, $(4,4)$, $(0,4)$ all four reads are $+16$. On the dart $A(0,0)$, $B(4,0)$, $C(1,1)$, $D(0,4)$ the walk reads $+16$, $+4$, $-8$, $+4$ at $A$, $B$, $C$, $D$: exactly ONE negative value, and it sits at C — the reflex vertex, where the interior angle measures $233.13^\\circ$, above the $180^\\circ$ line. One negative cross product is the fingerprint of concavity. The same walk recorded as TURN ANGLES reads $+90^\\circ$, $+161.5651^\\circ$, $-53.1301^\\circ$, $+161.5651^\\circ$ at $A$, $B$, $C$, $D$ — and they total exactly $360^\\circ$, the walking fact Section 4 will turn into a law for every polygon, convex or not.',
    },
    {
      kind: 'figure',
      caption: 'Figure F3 — the convexity test run on three witnesses. Left: the convex pentagon — all five diagonals stay inside. Centre: the dart drawn true to scale — the dashed diagonal BD fails the test because its midpoint (2,2) lies outside the region, while the short diagonal AC passes. Right: the contrast square — both diagonals inside, the verdict every quadrilateral of Lesson 6.1’s parallelogram family earns.',
      svg: geo63ConvexTest('Three panels: a convex pentagon with five green diagonals inside; the dart with vertices A, B, C, D where the dashed red diagonal BD escapes and its midpoint (2,2) is marked outside; and a square with both diagonals green inside.'),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The honest convex-only note (read before the proofs)',
      text: 'The angle-sum proof of the next section triangulates from one vertex, and that fan is only GUARANTEED to stay inside for a convex polygon — one reflex vertex can hide a fan diagonal outside the region, which is exactly what BD does to the dart. So the proof below is stated for convex polygons and flagged as such. The RESULT is bigger than the proof: the sum law $(n-2) \\times 180^\\circ$ holds for every simple polygon, convex or not — the dart, for all its concavity, still posts an interior ledger of $360^\\circ$ ($90^\\circ + 18.43^\\circ + 233.13^\\circ + 18.43^\\circ$). The general case is rescued by ear decomposition: every simple polygon has at least two ears — triangles cut off by diagonals that DO stay inside — and inducting on ears recovers the law. This lesson keeps the convex fan for the proof and quotes the dart for the caveat; the exam syllabus does the same.',
    },

    /* -------------------------------------------------------------- */
    /* 3. the interior angle sum                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The interior angle sum: (n − 2) × 180°' },
    {
      kind: 'para',
      text: 'Here is the first law of the census, and the argument that earns it is one line of bookkeeping on top of a fact you already own. THEOREM: a convex $n$-gon’s interior angles sum to $(n-2) \\times 180^\\circ$. Pick one vertex — call it $V_0$ — and draw the fan: the diagonals from $V_0$ to every non-adjacent vertex. Convexity licenses the fan (every fan diagonal stays inside, as Figure F3 promised), and a fan of $n-3$ diagonals slices the polygon into exactly $n-2$ triangles. Each triangle carries the triangle angle sum of FM 8.4 — $180^\\circ$ — and every interior angle of the polygon is assembled from triangle angles that meet at its edges: the sum counts each polygon angle exactly once, plus nothing else, because the fan’s interior angles around $V_0$ tile the full angle there. So the ledger is $n-2$ triangles at $180^\\circ$ each.',
    },
    {
      kind: 'derivation',
      title: 'The triangulation proof, step by step',
      statement: 'A convex $n$-gon has interior angle sum $(n-2) \\times 180^\\circ$. The proof triangulates from one vertex and hands everything to the triangle angle sum.',
      steps: [
        {
          label: 'Choose the fan centre',
          explanation: 'Fix a vertex $V_0$. The diagonals from $V_0$ to $V_2, V_3, \\ldots, V_{n-2}$ — there are $n-3$ of them, none adjacent to $V_0$’s two neighbours — are all inside the polygon BECAUSE it is convex. This is the one step where convexity is load-bearing (see the warn callout above for the concave rescue).',
        },
        {
          label: 'Count the triangles',
          formula: 'n - 3 \\text{ diagonals} \\Rightarrow n - 2 \\text{ triangles}',
          explanation: 'The fan slices the $n$-gon into triangles $V_0V_1V_2$, $V_0V_2V_3$, …, $V_0V_{n-2}V_{n-1}$ — one per remaining vertex pair. The 9-gon of Figure F4 shows the count honestly: $9-2 = 7$ triangles, $T_1$ through $T_7$.',
        },
        {
          label: 'Hand each triangle its 180°',
          formula: 'T_k = 180^\\circ \\quad (k = 1, \\ldots, n-2)',
          explanation: 'Each fan triangle is a triangle, and the triangle angle sum is $180^\\circ$ — banked at FM 8.4 and proved by Euclid at I.32 via the parallel-line machinery. No new geometry is needed here, only bookkeeping.',
        },
        {
          label: 'Assemble the ledger without double counting',
          formula: '(n-2) \\times 180^\\circ',
          explanation: 'Every interior angle of the polygon is carved into fan-triangle angles: angles at $V_1, \\ldots, V_{n-1}$ appear once, and the angles at $V_0$ tile around the vertex without gap or overlap. So the polygon’s sum is exactly the triangles’ total — the fan adds no extra angle of its own.',
        },
        {
          label: 'Let the engine verify the geometry',
          explanation: 'The engine builds a regular 9-gon on coordinates, runs the same fan, and checks the arithmetic two ways: the 7 triangle areas (by the shoelace formula) sum to the polygon’s area, $46.2807$ square units — the dissection is exact, no sliver lost — and the measured interior angles (law of cosines, vertex by vertex) sum to $1260^\\circ$ within $10^{-6}$.',
        },
      ],
      result: 'A convex n-gon’s interior angles sum to $(n-2) \\times 180^\\circ$ — the triangle angle sum, multiplied by the fan’s triangle count.',
    },
    {
      kind: 'figure',
      caption: 'Figure F4 — the triangulation fan on a regular 9-gon: the 6 diagonals from vertex V0 cut the polygon into exactly 7 triangles T1–T7 (shaded alternately), each carrying 180°. The 9-gon’s interior ledger is 7 × 180° = 1260°, and the engine’s shoelace check confirms the dissection loses no area.',
      svg: geo63TriFan('A regular 9-gon triangulated by six diagonals from the top vertex V0 into seven shaded triangles labelled T1 to T7, with margin notes reading the count n minus 2 equals 7 and the sum 7 times 180 degrees equals 1260 degrees.'),
    },
    {
      kind: 'para',
      text: 'The lineage of the argument is worth one honest paragraph. Euclid proves the triangle angle sum at I.32 by the parallel-line construction, and states the exterior-angle corollary there too; the polygon generalization was read from I.32 by his commentators — Proclus explicitly derives the sum for rectilineal figures by the same triangulation this lesson runs — and NCERT’s class-8 text reinstates exactly that derivation as the standard proof. What this lesson adds is the engine layer: every cell of the census table below is computed twice, once by the formula and once by measuring the angles of a coordinate polygon, and the two columns agree to six decimal places before the table is allowed to print. Provenance is part of the proof.',
    },
    {
      kind: 'table',
      caption: 'The interior angle sum census, n = 3..12 — the formula column and the measured column (coordinate polygons, angles read vertex by vertex) agree within 10⁻⁶',
      head: ['n-gon', 'Sides n', 'Sum (n − 2) × 180°', 'Measured sum', 'Per-side growth'],
      rows: [
        ['triangle', '3', '$180^\\circ$', '$180^\\circ$', '—'],
        ['quadrilateral', '4', '$360^\\circ$', '$360^\\circ$', '+$180^\\circ$'],
        ['pentagon', '5', '$540^\\circ$', '$540^\\circ$', '+$180^\\circ$'],
        ['hexagon', '6', '$720^\\circ$', '$720^\\circ$', '+$180^\\circ$'],
        ['heptagon', '7', '$900^\\circ$', '$900^\\circ$', '+$180^\\circ$'],
        ['octagon', '8', '$1080^\\circ$', '$1080^\\circ$', '+$180^\\circ$'],
        ['nonagon', '9', '$1260^\\circ$', '$1260^\\circ$', '+$180^\\circ$'],
        ['decagon', '10', '$1440^\\circ$', '$1440^\\circ$', '+$180^\\circ$'],
        ['11-gon', '11', '$1620^\\circ$', '$1620^\\circ$', '+$180^\\circ$'],
        ['dodecagon', '12', '$1800^\\circ$', '$1800^\\circ$', '+$180^\\circ$'],
      ],
    },
    {
      kind: 'para',
      text: 'Read the table as an arithmetic progression, because that is what the proof makes it: every side you add comes with exactly one new vertex and exactly one new fan triangle, so the sum grows by a flat $180^\\circ$ per side. Two rows deserve a second look. The triangle row is the seed — $n=3$ gives $1 \\times 180^\\circ$, the FM 8.4 fact itself, and the formula correctly refuses to predict anything below it. The quadrilateral row is $360^\\circ$, which Lesson 6.1 spent a whole lesson using: every parallelogram’s opposite angles were supplementary because the four-angle ledger totals $360^\\circ$, and — as the dart in Section 2 just demonstrated — the row holds for concave quadrilaterals too. From here the census is mechanical: pentagon $540^\\circ$, hexagon $720^\\circ$, on up to the dodecagon’s $1800^\\circ$; and the solve-back direction (a given angle sum, find n) is Exercise work this chapter closes with.',
    },
    {
      kind: 'formula',
      name: 'The interior angle sum law',
      latex: '(n-2) \\times 180^\\circ',
      note: 'For any simple n-gon — proved by the convex fan, rescued for concave shapes by ears. Census: 180°, 360°, 540°, 720°, 900°, 1080°, 1260°, 1440°, 1620°, 1800° at n = 3..12.',
    },

    /* -------------------------------------------------------------- */
    /* 4. the exterior angle sum                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The exterior angle sum: 360°, earned by walking' },
    {
      kind: 'para',
      text: 'The interior law needed convexity and a fan; the second law needs only legs. Stand at a vertex of a polygon and walk its boundary, keeping the polygon on one side. At every corner you TURN — the direction you face changes by the angle between the side you were on and the side you take. That turn angle is the polygon’s EXTERIOR ANGLE at the vertex, and the convention of this lesson is strict: ONE exterior angle per vertex, the one the walker executes, measured between the extension of the incoming side and the outgoing side. When the walk ends and you stand at the start facing the direction you began with, the turns have cancelled every which way — you have turned through exactly ONE FULL TURN, $360^\\circ$. That is the whole proof: the exterior angles sum to $360^\\circ$ because walking a closed loop is a full turn. The pentagon of Figure F5 executes it five times at $72^\\circ$ each, and the dart of Section 2 — no convexity to lean on — executed it in four unequal turns ($+90^\\circ$, $+161.5651^\\circ$, $-53.1301^\\circ$, $+161.5651^\\circ$) that still totalled $360^\\circ$.',
    },
    {
      kind: 'figure',
      caption: 'Figure F5 — THE walking pentagon: the boundary walked edge by edge (arrowheads mark the direction of travel), with the exterior turn arc drawn amber at each vertex. Five turns of 72° make one full turn — 5 × 72° = 360°, the exterior angle sum for n = 5.',
      svg: geo63WalkPent('A regular pentagon walked edge by edge with arrowheads on the sides, five amber exterior-turn arcs each labelled 72 degrees at the vertices V0 through V4, and the caption 5 times 72 degrees equals 360 degrees.'),
    },
    {
      kind: 'derivation',
      title: 'The walking proof of the exterior angle sum',
      statement: 'Every simple polygon — convex or not — has exterior angle sum $360^\\circ$, one turn per vertex, oriented along the walk.',
      steps: [
        {
          label: 'Equip the walker',
          explanation: 'Place a walker on the boundary facing along one side. The walker keeps two numbers: the direction it faces, and the angle it turns at each vertex. By the ONE-per-vertex convention, the turn at a vertex is the change of heading from the incoming side to the outgoing side — the signed exterior angle.',
        },
        {
          label: 'Turn, vertex by vertex',
          formula: 'E_1 + E_2 + \\cdots + E_n = \\text{(total change of heading)}',
          explanation: 'The turns add exactly because heading is a running quantity: after vertex k the walker faces the initial direction plus $E_1 + \cdots + E_k$. For a convex polygon every turn has the same sign; for a concave one (the dart) the reflex vertex contributes a NEGATIVE turn — the walker steers the other way — and the algebra keeps going.',
        },
        {
          label: 'Close the loop',
          formula: 'E_1 + E_2 + \\cdots + E_n = 360^\\circ',
          explanation: 'When the walker arrives home it faces its starting heading — the polygon is closed, so the final side delivers it back aligned as it began. The total change of heading over any closed loop is one full turn: $360^\\circ$. No convexity was invoked; the engine re-walked all ten regular witnesses n = 3..12 plus a scalene convex pentagon plus the dart, and every walk totalled $360^\\circ$ to six decimals.',
        },
        {
          label: 'Reconcile with the interior law',
          formula: 'I_k + E_k = 180^\\circ \\Rightarrow \\sum I_k = 180^\\circ n - 360^\\circ = (n-2)\\times 180^\\circ',
          explanation: 'At each vertex the interior and the (walk) exterior angle sit on a straight line — the side extended — so they are supplementary. Summing $n$ supplementary pairs recovers the interior law from the walking law: the two census laws are one fact in two costumes.',
        },
      ],
      result: 'The exterior angles of any simple polygon sum to $360^\\circ$ — one full turn — and the interior law falls out of the supplementary pairing.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The two-at-a-vertex trap (the exam’s favourite ambush)',
      text: 'At every vertex there are TWO exterior angles, not one: extend either side of the corner and you get an exterior angle — the two are vertical-angle twins, equal in size. Taking BOTH per vertex double-counts the census: the pentagon would post $5 \\times 2 \\times 72^\\circ = 720^\\circ$, twice the truth. The convention that keeps the law honest: ONE exterior angle per vertex, the walker’s turn, oriented along the walk. Watch also the reflex twist — at a concave vertex the walker’s turn is negative (the dart’s $-53.1301^\\circ$ at C), which is precisely how the sum still lands on $360^\\circ$. Exam items phrase the trap as “the exterior angles of a polygon” with a diagram showing both twins marked; the safe reflex is to divide by n only after confirming one angle per vertex.',
    },
    {
      kind: 'para',
      text: 'The walking law is the strongest SOLVE-BACK engine in the chapter, because the exterior angle is the quantity that knows n directly. For a REGULAR n-gon the n turns are equal, so each is $360^\\circ/n$ — an exterior angle of $30^\\circ$ forces $n = 360/30 = 12$, the dodecagon; $45^\\circ$ gives the octagon ($n = 8$); $22.5^\\circ$ gives $n = 16$. Through the supplementary pairing the interior version runs the same engine: a regular interior angle $I$ gives exterior $180^\\circ - I$, hence $n = 360/(180^\\circ - I)$. The pinned solve-backs: interior $144^\\circ$ → exterior $36^\\circ$ → $n = 10$; interior $150^\\circ$ → $n = 12$; interior $140^\\circ$ → $n = 9$; interior $165^\\circ$ → exterior $15^\\circ$ → $n = 24$. Every one of these is re-derived in the engine before it prints here, and Exercises 7, 10 and 11 drill the reflex until it is one-line arithmetic.',
    },
    {
      kind: 'formula',
      name: 'The exterior angle sum law',
      latex: 'E_1 + E_2 + \\cdots + E_n = 360^\\circ',
      note: 'One exterior angle per vertex, the walker’s turn. Regular n-gon: each exterior is 360°/n. Holds for concave polygons too — reflex vertices turn negative.',
    },

    /* -------------------------------------------------------------- */
    /* 5. the diagonal count                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Counting diagonals: n(n − 3)/2 by double counting' },
    {
      kind: 'para',
      text: 'The third census law is pure combinatorics, and its engine is DOUBLE COUNTING — the same trick that counts handshakes in a room. From any one vertex of an n-gon, a diagonal may run to every vertex except itself and its two neighbours: $n - 3$ choices. There are $n$ vertices, each fanning $n-3$ diagonals, for a raw count of $n(n-3)$ — but every diagonal has TWO ends and was counted at both, so the honest census is $n(n-3)/2$. The octagon shows the arithmetic at its cleanest: $8 \\times 5/2 = 20$ diagonals, with Figure F6 drawing every one of them — 5 amber fan lines from $V_0$ and 15 teal lines among the rest, 20 all told. No convexity clause is needed for the COUNT (a 24-gon has 252 diagonals whether fat or pinched), though Section 2 taught us the count says nothing about WHERE the diagonals live: the dart also has 2 diagonals, and one of them is outside.',
    },
    {
      kind: 'figure',
      caption: 'Figure F6 — the octagon’s diagonal census: all 20 diagonals drawn, the 5 from vertex V0 highlighted amber and the remaining 15 teal. From any vertex: n − 3 = 5 fan lines; over 8 vertices: 8 × 5 = 40 ends; each diagonal owns two ends: 40/2 = 20 — and the handshake check 28 pairs = 8 sides + 20 diagonals closes the count.',
      svg: geo63OctDiag('A regular octagon with all twenty diagonals drawn, the five from the top vertex V0 highlighted amber and the rest teal, annotated with the count 5 diagonals from V0 and the caption 8 sides plus 20 diagonals equals 28 pairs.'),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The handshake analogy (why double counting is honest)',
      text: 'Put n people in a room and everyone shakes hands with everyone else once: $C(n,2) = n(n-1)/2$ handshakes. Now seat them around a polygonal table and split the handshakes by neighbourhood — handshakes between SEAT NEIGHBOURS are the polygon’s sides ($n$ of them, the pairs that are adjacent), and handshakes between NON-neighbours are the diagonals. So $n(n-1)/2 = n +$ diagonals, and the diagonal count falls out as $C(n,2) - n = n(n-1)/2 - n = n(n-3)/2$ — the same law from a second direction, which is exactly what makes double counting trustworthy: two independent tallies agreeing. The engine runs the identity for every n from 3 to 12: for the decagon, $C(10,2) = 45 = 10$ sides $+ 35$ diagonals, and Exercise 6 verifies the split by hand.',
    },
    {
      kind: 'table',
      caption: 'The diagonal census, n = 3..12 — the fan column (n − 3 from one vertex), the double count n(n−3)/2, and the handshake check C(n,2) − n; the octagon row carries the pinned 8 × 5/2 = 20',
      head: ['n-gon', 'From one vertex (n − 3)', 'Total n(n − 3)/2', 'Handshake check C(n,2) − n'],
      rows: [
        ['triangle (3)', '0', '0', '3 − 3 = 0'],
        ['quadrilateral (4)', '1', '$4 × 1/2 = 2$', '6 − 4 = 2'],
        ['pentagon (5)', '2', '$5 × 2/2 = 5$', '10 − 5 = 5'],
        ['hexagon (6)', '3', '$6 × 3/2 = 9$', '15 − 6 = 9'],
        ['heptagon (7)', '4', '$7 × 4/2 = 14$', '21 − 7 = 14'],
        ['octagon (8)', '5', '$8 × 5/2 = 20$', '28 − 8 = 20'],
        ['nonagon (9)', '6', '$9 × 6/2 = 27$', '36 − 9 = 27'],
        ['decagon (10)', '7', '$10 × 7/2 = 35$', '45 − 10 = 35'],
        ['11-gon', '8', '$11 × 8/2 = 44$', '55 − 11 = 44'],
        ['dodecagon (12)', '9', '$12 × 9/2 = 54$', '66 − 12 = 54'],
      ],
    },
    {
      kind: 'formula',
      name: 'The diagonal count law',
      latex: 'D = \\frac{n(n-3)}{2}',
      note: 'n − 3 diagonals per vertex, two ends each — equivalently C(n,2) − n by the handshake split. Census: 0, 2, 5, 9, 14, 20, 27, 35, 44, 54 at n = 3..12; the octagon’s 20 is the exam favourite.',
    },

    /* -------------------------------------------------------------- */
    /* 6. regular polygons                                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Regular polygons: the census closes, and the ladder climbs' },
    {
      kind: 'para',
      text: 'A polygon is REGULAR when it is equilateral AND equiangular — all sides equal, all angles equal — and regularity is the census’ home stretch, because with every angle equal, the two big laws divide cleanly. The interior angles of a regular n-gon split the $(n-2)\\times 180^\\circ$ ledger into $n$ equal parts: each interior angle is $180(n-2)/n$ degrees. The exterior angles split the walking law: each is $360^\\circ/n$. The two answers are supplementary — $180(n-2)/n + 360/n = (180n - 360 + 360)/n = 180^\\circ$ exactly, for every $n$ from 3 to 20 and beyond, which the engine verifies row by row. The pinned census: interiors $60^\\circ$, $90^\\circ$, $108^\\circ$, $120^\\circ$, $135^\\circ$, $140^\\circ$, $144^\\circ$, $150^\\circ$ at $n = 3, 4, 5, 6, 8, 9, 10, 12$, with exteriors $120^\\circ$, $90^\\circ$, $72^\\circ$, $60^\\circ$, $45^\\circ$, $40^\\circ$, $36^\\circ$, $30^\\circ$ — and the honest decimals $128.6^\\circ$/$51.4^\\circ$ at the heptagon, $147.3^\\circ$/$32.7^\\circ$ at the 11-gon.',
    },
    {
      kind: 'table',
      caption: 'The regular-polygon census, n = 3..12 — interior angle 180(n−2)/n and exterior angle 360/n, supplementary in every row (their sum is exactly 180°)',
      head: ['Regular n-gon', 'Interior angle', 'Exterior angle', 'Interior + exterior', 'Diagonals'],
      rows: [
        ['equilateral triangle (n = 3)', '$60^\\circ$', '$120^\\circ$', '$180^\\circ$', '0'],
        ['square (n = 4)', '$90^\\circ$', '$90^\\circ$', '$180^\\circ$', '2'],
        ['regular pentagon (n = 5)', '$108^\\circ$', '$72^\\circ$', '$180^\\circ$', '5'],
        ['regular hexagon (n = 6)', '$120^\\circ$', '$60^\\circ$', '$180^\\circ$', '9'],
        ['regular heptagon (n = 7)', '$128.6^\\circ$', '$51.4^\\circ$', '$180^\\circ$', '14'],
        ['regular octagon (n = 8)', '$135^\\circ$', '$45^\\circ$', '$180^\\circ$', '20'],
        ['regular nonagon (n = 9)', '$140^\\circ$', '$40^\\circ$', '$180^\\circ$', '27'],
        ['regular decagon (n = 10)', '$144^\\circ$', '$36^\\circ$', '$180^\\circ$', '35'],
        ['11-gon', '$147.3^\\circ$', '$32.7^\\circ$', '$180^\\circ$', '44'],
        ['regular dodecagon (n = 12)', '$150^\\circ$', '$30^\\circ$', '$180^\\circ$', '54'],
      ],
    },
    {
      kind: 'figure',
      caption: 'Figure F7 — the grand census as one grid: for every n from 3 to 12, the interior sum (the (n−2)×180° column), the diagonal count n(n−3)/2, and the regular interior/exterior angles — the octagon’s pinned 20 diagonals highlighted. Three laws, one table, every cell engine-computed twice.',
      svg: geo63CensusGrid('A ten-row census grid with columns for the polygon name, interior angle sum from 180 to 1800 degrees, diagonal count from 0 to 54, and the regular interior and exterior angles, with the octagon row highlighted.'),
    },
    {
      kind: 'para',
      text: 'The regular hexagon deserves its own panel because it is the one polygon that decomposes with no waste. Its central angle — the angle at the centre between two neighbouring vertices — is $360^\\circ/6 = 60^\\circ$, so the triangle cut off by two radii and a side is isosceles with apex $60^\\circ$: equilateral, with side EQUAL to the circumradius. Drawing all three long diagonals slices the hexagon into six such triangles, and the area arithmetic closes exactly. For side $s = 4$: one equilateral triangle carries $(\\sqrt{3}/4)s^2 = 4\\sqrt{3}$, so the hexagon’s fill is $6 \\times 4\\sqrt{3} = 24\\sqrt{3} \\approx 41.5692$ square units — a number the engine confirms independently by the shoelace formula on coordinate vertices. The same 6-triangle picture is why hexagons tile the plane and why the honeycomb is hexagonal: $60^\\circ$ angles pack without gaps.',
    },
    {
      kind: 'figure',
      caption: 'Figure F8 — the hexagon as 6 equilateral triangles: the three long diagonals through the centre cut it into six slices, each with side s = 4 and area 4√3; the central angle 60° is marked. Total fill: 6 × 4√3 = 24√3 ≈ 41.5692.',
      svg: geo63HexSix('A regular hexagon of side 4 divided by its three long diagonals into six alternately shaded equilateral triangles, with the 60-degree central angle marked at the centre and margin notes reading one slice as 4√3 and the total as 24√3, about 41.5692.'),
    },
    {
      kind: 'para',
      text: 'Lesson 5.3’s symmetry census re-reads regular polygons in one line, and the Common Core standard G-CO.A.3 asks for exactly this identification. A regular n-gon carries $n$ mirror lines and rotational symmetry of order $n$ with angle $360^\\circ/n$ — for the pentagon, five mirrors (each running from a vertex to the midpoint of the opposite side, the odd-n pattern) and five 72° turns. Figure F9 draws the full census. The connection to this lesson’s laws is not decorative: regularity is precisely the condition that makes the ANGLE census and the SYMMETRY census agree — equal angles are what let the n mirrors exist, and the 360/n turn is the exterior angle worn as a rotation. The exam phrasing “name all the symmetries of the regular hexagon” is this lesson’s table plus Lesson 5.3’s vocabulary.',
    },
    {
      kind: 'figure',
      caption: 'Figure F9 — the pentagon’s symmetry census, re-read from Lesson 5.3: five dashed mirror lines (vertex to opposite side midpoint, the odd-n pattern) and the order-5 rotation, 360°/5 = 72° per step, marked by the arc and arrow at the centre. G-CO.A.3: the maps that carry the figure onto itself, named and counted.',
      svg: geo63PentSym('A regular pentagon with five dashed mirror lines from each vertex to the opposite side midpoint, a rotation arc with arrow at the centre labelled 72 degrees, and the caption five mirrors, order 5.'),
    },
    {
      kind: 'para',
      text: 'And now the re-read the whole chapter has been climbing toward — the LIMIT re-read. Plot the regular interior angle against n and the points form a ladder that flattens: $60^\\circ$, $90^\\circ$, $108^\\circ$, $120^\\circ$, then the increments shrink — $+30^\\circ$ from triangle to square, $+18^\\circ$, $+12^\\circ$, $+8.6^\\circ$, $+6.4^\\circ$, $+5^\\circ$, $+4^\\circ$, $+3.3^\\circ$, $+2.7^\\circ$ — every step smaller than the last. The ladder’s ceiling is the dashed line at $180^\\circ$: algebraically, $180(n-2)/n = 180 - 360/n$ is forever BELOW $180^\\circ$ and forever approaching it. A regular polygon with a huge n is visually a circle — equal sides so short they bend, every angle so close to straight — and that is not a coincidence to wave at but the doorstep of chapter 7: the circle is the limit of the regular polygon ladder, its chords are the diagonals’ limit, its central angles are the exterior angles’ home. Chapter 6’s census ends by pointing at chapter 7’s entire world.',
    },
    {
      kind: 'figure',
      caption: 'Figure F10 — the limit ladder: the regular interior angle plotted against n from 3 to 12, each rung labelled (60°, 90°, 108°, 120°, 128.6°, 135°, 140°, 144°, 147.3°, 150°), with the dashed red ceiling at 180° — the circle’s interior angle, the limit 180 − 360/n approaches forever and never reaches. Chapter 7 waits on that line.',
      svg: geo63Ladder('A plot of the regular polygon interior angle against the number of sides from 3 to 12, orange points labelled 60 through 150 degrees connected by a flattening path, a dashed red ceiling line at 180 degrees labelled as the limit, and the note that chapter 7 waits there.'),
    },
    {
      kind: 'formula',
      name: 'The regular interior angle law',
      latex: 'I = \\frac{180(n-2)}{n} = 180^\\circ - \\frac{360^\\circ}{n}',
      note: 'Splits the (n−2)×180° ledger into n equal angles. Census at n = 3, 4, 5, 6, 8, 9, 10, 12: 60°, 90°, 108°, 120°, 135°, 140°, 144°, 150°.',
    },
    {
      kind: 'formula',
      name: 'The regular exterior angle law',
      latex: 'E = \\frac{360^\\circ}{n}, \\qquad I + E = 180^\\circ',
      note: 'The walking law split into n equal turns; supplementary to the interior angle in every row of the census, n = 3..20 verified.',
    },
    {
      kind: 'formula',
      name: 'The solve-back law (find n from an angle)',
      latex: 'n = \\frac{360^\\circ}{E} = \\frac{360^\\circ}{180^\\circ - I}',
      note: 'Interior 144° → n = 10; 150° → 12; 140° → 9; 165° → 24. Exterior 22.5° → 16; 36° → 10; 30° → 12; 45° → 8. Whole and at least 3, or the angle was no regular polygon’s.',
    },

    /* -------------------------------------------------------------- */
    /* 7. why this matters: the arc closes                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Why this matters: the census closes the chapter' },
    {
      kind: 'para',
      text: 'Step back and look at what chapter 6 has built. Lesson 6.1 proved the parallelogram family from triangle congruence; Lesson 6.2 turned that structure into the midpoint theorem; this lesson took the census of ALL polygons — the charter, the convexity test, and three laws that hold for every honest n. And the machinery was never new: the interior sum is the triangle angle sum multiplied and booked; the exterior sum is the supplementary pairing on a straight line; the diagonal count is a handshake count. Every polygon law is a first-chapter law wearing n costumes — that is the lesson’s deepest habit, and it is exactly the habit the exam tests.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The exam corner: five pinned question shapes',
      text: 'The census laws power five recurring exam items. (1) THE MISSING ANGLE: one angle of an n-gon hidden — sum the given angles, subtract from $(n-2)\\times 180^\\circ$ (pentagon: $540 - 460 = 80^\\circ$). (2) THE INTERIOR SOLVE-BACK: a regular polygon’s interior angle given — $n = 360/(180 - I)$: $144^\\circ$ gives 10, $150^\\circ$ gives 12, $140^\\circ$ gives 9, $165^\\circ$ gives 24. (3) THE EXTERIOR SOLVE-BACK: $n = 360/E$: $22.5^\\circ$ gives 16, $36^\\circ$ gives 10, $30^\\circ$ gives 12, $45^\\circ$ gives 8. (4) THE DIAGONAL COUNT: $n(n-3)/2$ forwards (octagon: 20) or back-solved from a count ($54$ diagonals: $n^2 - 3n - 108 = 0$, $n = 12$). (5) THE REGULAR AREA: hexagon by six equilateral triangles ($24\\sqrt{3}$ at $s = 4$). Answer format discipline: state the law, substitute, simplify, and CHECK that n is a whole number at least 3 — a fractional n is the exam telling you the angle was impossible.',
    },
    {
      kind: 'para',
      text: 'And the census ends by opening the next world. Every limit in this lesson pointed one way: the interior ladder flattens toward $180^\\circ$, the exterior angles shrink toward $0^\\circ$ while their SUM stays pinned at $360^\\circ$, and a regular polygon with enormous n is — for every drawing purpose — a CIRCLE. Chapter 7 takes that object seriously: the chord (the diagonal’s limit), the central angle (the exterior angle’s natural home), the inscribed angle, the tangent — a new census for the shape the ladder was always climbing toward. When chapter 7 says “the angle at the centre is twice the angle at the circumference”, you will recognize the machinery: equal triangles, supplementary ledgers, a walking proof. The polygons hand the baton to the circle; the circle runs with it.',
    },

    { kind: 'heading', text: 'The census at work: three worked chains' },
    {
      kind: 'example',
      title: 'Example 1 — the 15-gon ledger (the fan does the counting)',
      steps: [
        'Sol. A convex 15-gon: the fan from one vertex runs $n - 3 = 12$ diagonals and cuts $n - 2 = 13$ triangles.',
        'Take each triangle at its FM 8.4 value: $13 \\times 180^\\circ = 2340^\\circ$.',
        'Now, ' + 'check the growth: the dodecagon posted $1800^\\circ$, and three extra sides add $3 \\times 180^\\circ = 540^\\circ$: $1800 + 540 = 2340$. ✓',
        'Hence the 15-gon’s interior ledger is $2340^\\circ$ — 13 fan triangles, each carrying exactly $180^\\circ$.',
      ],
      answer: 'the 15-gon’s interior angles sum to $2340^\\circ$',
    },
    {
      kind: 'example',
      title: 'Example 2 — the exterior-24° detective (solve back to n, then finish the census)',
      steps: [
        'Sol. A regular polygon has exterior angle $24^\\circ$. Split the walking law: $n = 360/24 = 15$ — a 15-gon.',
        'Now, ' + 'the interior partner: $180 - 24 = 156^\\circ$ (the supplementary pairing — engine-verified for every n).',
        'Cross-check the interior ledger: $(15-2) \\times 180^\\circ = 2340^\\circ$, and $15 \\times 156^\\circ = 2340^\\circ$ — the two routes agree.',
        'Finish the census: diagonals $15 \\times 12/2 = 90$; symmetry order 15 with angle $24^\\circ$ — the exterior angle worn as a rotation.',
        'Hence $n = 15$, interior $156^\\circ$, sum $2340^\\circ$, 90 diagonals, symmetry order 15 at $24^\\circ$.',
      ],
      answer: '$n = 15$; interior $156^\\circ$; sum $2340^\\circ$; 90 diagonals; order 15 at $24^\\circ$',
    },
    {
      kind: 'example',
      title: 'Example 3 — the dart walks home (the exterior law with no convexity)',
      steps: [
        'Sol. Walk the dart $A(0,0) \\to B(4,0) \\to C(1,1) \\to D(0,4) \\to A$: the engine’s turns are $+90^\\circ$, $+161.5651^\\circ$, $-53.1301^\\circ$, $+161.5651^\\circ$.',
        'So, ' + 'the reflex vertex turns NEGATIVE — $-53.1301^\\circ$ at C is the walker steering back outward — and the sum runs regardless.',
        'Add: $90 + 161.5651 - 53.1301 + 161.5651 = 360.0000^\\circ$ — one full turn, no convexity needed.',
        'Interior re-read: $90^\\circ + 18.4349^\\circ + 233.1301^\\circ + 18.4349^\\circ = 360^\\circ$ — the concave quadrilateral still posts the full $360^\\circ$ ledger.',
        'Hence the dart’s exterior walk totals exactly $360^\\circ$ and its interior ledger stays $360^\\circ$ — the laws are stronger than the convexity clause in the proof.',
      ],
      answer: 'dart exterior walk $+90^\\circ + 161.5651^\\circ - 53.1301^\\circ + 161.5651^\\circ = 360^\\circ$; interior ledger $360^\\circ$',
    },
    { kind: 'heading', text: 'The collected terms of the lesson' },
    {
      kind: 'terms',
      items: [
        { term: 'polygon', def: 'A simple closed polyline: straight sides, a closed chain, no self-crossing. Named by its side count — the charter every law in this lesson assumes.' },
        { term: 'n-gon', def: 'A polygon with $n$ sides; the honest name beyond the census dozen (triangle through dodecagon), and the form every formula in the lesson is written in.' },
        { term: 'convex', def: 'A polygon EVERY diagonal of which lies inside it — equivalently, every interior angle below $180^\\circ$. The licence the triangulation proof needs.' },
        { term: 'concave / reflex', def: 'A polygon with at least one escaped diagonal; it carries a REFLEX interior angle above $180^\\circ$, and the walk turns negative there. The dart is the standing witness.' },
        { term: 'interior angle', def: 'The angle inside the polygon at a vertex, between its two sides. Census: $(n-2)\\times 180^\\circ$ in total; $180(n-2)/n$ each for a regular polygon.' },
        { term: 'exterior angle', def: 'The walker’s turn at a vertex — between the extended incoming side and the outgoing side, ONE per vertex. Sum: $360^\\circ$ for any simple polygon; $360^\\circ/n$ for a regular one.' },
        { term: 'diagonal', def: 'A segment joining two non-adjacent vertices. Count: $n(n-3)/2$ — or $C(n,2) - n$ by the handshake split. The dart shows a diagonal can live outside.' },
        { term: 'regular polygon', def: 'Equilateral AND equiangular: interior $180(n-2)/n$, exterior $360^\\circ/n$, $n$ mirror lines, rotational order $n$ — the angle census and the symmetry census agreeing.' },
        { term: 'triangulation', def: 'Cutting a polygon into triangles by non-crossing diagonals. The fan from one vertex gives $n-2$ triangles — the engine of the interior angle sum.' },
      ],
    },
    { kind: 'heading', text: 'Self-check quiz' },
    {
      kind: 'quiz',
      title: 'Five questions on the census — answers hide nothing',
      items: [
        {
          q: 'A convex nonagon’s ($n = 9$) interior angles sum to…',
          options: [
            '$900^\\circ$ — as if six fan triangles sufficed',
            '$1080^\\circ$ — the octagon’s ledger, one row short',
            '$1440^\\circ$ — that is the decagon’s row',
            '$1620^\\circ$ — one row too far',
            '$(9-2) \\times 180^\\circ = 1260^\\circ$ — seven fan triangles at $180^\\circ$ each',
          ],
          answer: 4,
          explain: 'The interior law is $(n-2)\\times 180^\\circ$: a 9-gon fans into $9-2 = 7$ triangles, each worth $180^\\circ$, so the ledger is $7 \\times 180^\\circ = 1260^\\circ$. The distractors are neighbouring census rows: $900^\\circ$ is the heptagon’s, $1080^\\circ$ the octagon’s, $1440^\\circ$ the decagon’s, $1620^\\circ$ the 11-gon’s — each off by one or two fan triangles. Count the triangles, not the vibes.',
        },
        {
          q: 'Why do the exterior angles of ANY simple polygon total $360^\\circ$?',
          options: [
            'Because walking the boundary once is exactly one full turn of heading — the walker comes home facing where it started',
            'Because each exterior angle is $180^\\circ$ and there are two per vertex',
            'Because the interior sum is $(n-2)\\times 180^\\circ$ and the two totals split evenly',
            'Because only convex polygons close up, and equal sides force equal turns',
          ],
          answer: 0,
          explain: 'The walking proof needs no convexity: heading is a running quantity, each vertex turn changes it by the (signed) exterior angle, and closure forces the net change to be one full turn — $360^\\circ$. The trap options: two-per-vertex double-counts (that is the 720° ambush), the interior sum never “splits evenly” with the exterior (their pairing is per-vertex supplementary, not a 50/50 of totals), and convexity is simply not needed — the dart’s walk, reflex turn and all, still totals exactly $360^\\circ$.',
        },
        {
          q: 'A regular polygon has exterior angle $40^\\circ$. Which polygon is it?',
          options: [
            'A regular octagon ($360/8 = 45^\\circ$ per turn)',
            'A regular decagon ($36^\\circ$ per turn)',
            'A regular dodecagon ($30^\\circ$ per turn)',
            'A regular nonagon: $n = 360/40 = 9$ sides, interior $140^\\circ$',
          ],
          answer: 3,
          explain: 'For a regular polygon each exterior angle is $360^\\circ/n$, so $n = 360/40 = 9$ — the nonagon, interior $180 - 40 = 140^\\circ$. The distractors are the neighbours whose exteriors bracket $40^\\circ$: the octagon at $45^\\circ$, the decagon at $36^\\circ$, the dodecagon at $30^\\circ$. Solve by division, then confirm the interior pairing $(140 + 40 = 180)$ closes.',
        },
        {
          q: 'How many diagonals has an octagon?',
          options: [
            '16 — eight vertices, two diagonals each',
            '20 — $8 \\times 5/2$: five fan diagonals per vertex, halved for double counting',
            '24 — eight vertices choosing three each',
            '40 — $8 \\times 5$ with no halving',
          ],
          answer: 1,
          explain: 'From each of the 8 vertices a diagonal skips the vertex itself and its two neighbours: $8 - 3 = 5$ fan lines. Eight fans give $8 \\times 5 = 40$ ends, and every diagonal owns two ends, so the count is $40/2 = 20$. The handshake check closes it: $C(8,2) = 28$ pairs $= 8$ sides $+ 20$ diagonals. Forgetting the halving (option 40) is the classic double-counting slip; “two per vertex” invents a formula that happens to halve to the right answer here but fails everywhere else.',
        },
        {
          q: 'A regular polygon has interior angle $144^\\circ$. How many sides does it have?',
          options: [
            '8 — the octagon’s interior is $135^\\circ$',
            '9 — the nonagon’s interior is $140^\\circ$',
            '10 — exterior $36^\\circ$, and $360/36 = 10$',
            '12 — the dodecagon’s interior is $150^\\circ$',
          ],
          answer: 2,
          explain: 'Run the supplementary pairing first: exterior $= 180 - 144 = 36^\\circ$, then the walking law: $n = 360/36 = 10$ — a regular decagon. Equivalently $n = 360/(180 - I) = 360/36 = 10$. Check: $(10-2)\\times 180^\\circ = 1440^\\circ$ and $10 \\times 144^\\circ = 1440^\\circ$ — the ledger closes. The neighbours fail their own pairings: $135+45$, $140+40$, $150+30$ are the octagon, nonagon and dodecagon rows, none of which read $144^\\circ$.',
        },
      ],
    },
  ],
}
