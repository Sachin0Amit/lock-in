import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — amber/orange        */
/* metric family, the cg102 hue family per the master plan)            */
/* ------------------------------------------------------------------ */
const c102 = {
  ink: '#7c2d12', // primary text — deep umber ink
  mid: '#c2410c', // burnt orange — second-level labels, computed values
  amber: '#d97706', // bright amber — key pinned values, connectors
  gold: '#b45309', // dark amber — structure strokes, the axes themselves
  orange: '#ea580c', // vivid orange — points, moving elements, accents
  red: '#dc2626', // vivid red — right angles, warnings, verdicts
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  panel3: '#fff7ed', // palest orange fill — negative/subtracted strips
  sep: '#fde68a', // amber-200 separators
  faint: '#fcd34d', // amber-300 faint grids, dashed guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const f102 = 'Segoe UI, Helvetica Neue, Arial, sans-serif'

/* ------------------------------------------------------------------ */
/* cg102 SVG helpers (plain text only — no $, minus is U+2212; the     */
/* halo variant strokes white BEHIND the glyph via paint-order, never  */
/* white fill + white stroke on the same text)                         */
/* ------------------------------------------------------------------ */
const cg102Txt = (
  x: number, y: number, s: string,
  size = 13, color = c102.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f102}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cg102Halo = (
  x: number, y: number, s: string,
  size = 11, color = c102.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f102}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="${c102.white}" stroke-width="3.5" paint-order="stroke">${s}</text>`

const cg102Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c102.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg102Dot = (x: number, y: number, color = c102.ink, r = 4): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}"/>`

const cg102Ring = (x: number, y: number, color = c102.orange, r = 6): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${c102.white}" stroke="${color}" stroke-width="2.6"/>`

const cg102Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg102Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4, dash = '',
): string =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cg102Circ = (cx: number, cy: number, r: number, color = c102.amber, w = 2.6, dash = ''): string =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** arc from screen-angle a1 to a2 (degrees, y-down screen coords);      */
/** sweep 1 = clockwise on screen, ccw = true flips to counterclockwise  */
const cg102Arc = (
  cx: number, cy: number, r: number, a1: number, a2: number,
  color = c102.amber, w = 1.8, ccw = false,
): string => {
  const p = (a: number): [number, number] => [
    cx + r * Math.cos((a * Math.PI) / 180),
    cy + r * Math.sin((a * Math.PI) / 180),
  ]
  const [x1, y1] = p(a1)
  const [x2, y2] = p(a2)
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 0 ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"/>`
}

/** badge — the badge law: disc r >= 17, text >= 10.5, dark text,       */
/** colour carried by the RING, never by the glyph                      */
const cg102Badge = (x: number, y: number, s: string, ring = c102.amber): string =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="17" fill="${c102.white}" stroke="${ring}" stroke-width="3"/>` +
  `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" font-family="${f102}" font-size="11.5" fill="#1c1917" text-anchor="middle" font-weight="700">${s}</text>`

const cg102RA = (
  cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 13, color = c102.red,
): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

/** arrowhead triangle at (x,y) pointing along unit (ux,uy) */
const cg102Head = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const bx = x - 9 * ux, by = y - 9 * uy
  const px = -uy, py = ux
  const p1x = bx + 3.4 * px, p1y = by + 3.4 * py
  const p2x = bx - 3.4 * px, p2y = by - 3.4 * py
  return `<polygon points="${x.toFixed(1)},${y.toFixed(1)} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

/** arrow line with head at the far end (both = a head at the near end too) */
const cg102Arrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = c102.orange, w = 2.2, dash = '', both = false,
): string => {
  const len = Math.hypot(x2 - x1, y2 - y1)
  const ux = (x2 - x1) / len, uy = (y2 - y1) / len
  const sx = both ? x1 + 9 * ux : x1, sy = both ? y1 + 9 * uy : y1
  const ex = x2 - 9 * ux, ey = y2 - 9 * uy
  return cg102Line(sx, sy, ex, ey, color, w, dash) + cg102Head(x2, y2, ux, uy, color) +
    (both ? cg102Head(x1, y1, -ux, -uy, color) : '')
}

/** svg wrapper: role="img" + aria-label + <title> + <desc>, minus = U+2212 */
const cg102Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the axis-corner right triangle behind the distance */
/* formula: A(−2,3), B(6,−1), corner C(6,3); legs 8 and 4, AB=√80;     */
/* O (250,210), u = 40                                                 */
/* ------------------------------------------------------------------ */
const cg102F1 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 250, OY = 210, u = 40
  const pt = (a: number, b: number): [number, number] => [OX + a * u, OY - b * u]
  const A = pt(-2, 3), B = pt(6, -1), C = pt(6, 3)
  parts.push(cg102Txt(380, 16, 'THE AXIS-CORNER TRIANGLE — EVERY DISTANCE IS A HYPOTENUSE (TRUE TO SCALE, u = 40 px)', 13, c102.ink, 'middle', '700'))
  // axes
  parts.push(cg102Line(80, OY, 700, OY, c102.gold, 2.8))
  parts.push(cg102Head(704, OY, 1, 0, c102.gold))
  parts.push(cg102Line(OX, 380, OX, 60, c102.gold, 2.8))
  parts.push(cg102Head(OX, 56, 0, -1, c102.gold))
  parts.push(cg102Txt(710, OY + 5, 'X', 12.5, c102.ink, 'start', '700'))
  parts.push(cg102Txt(68, OY + 20, 'X′', 12.5, c102.ink, 'start', '700'))
  parts.push(cg102Txt(258, 66, 'Y', 12.5, c102.ink, 'start', '700'))
  parts.push(cg102Txt(258, 378, 'Y′', 12.5, c102.ink, 'start', '700'))
  parts.push(cg102Dot(OX, OY, c102.ink, 4.5))
  parts.push(cg102Txt(240, OY + 20, 'O', 12.5, c102.ink, 'end', '700'))
  // ticks
  for (const k of [-2, -1, 1, 2, 3, 4, 5, 6]) {
    const tx = OX + k * u
    parts.push(cg102Line(tx, OY - 5, tx, OY + 5, c102.faint, 1.6))
    parts.push(cg102Txt(k === 6 ? tx + 12 : tx, OY + 22, k < 0 ? `−${-k}` : `${k}`, 10.5, c102.mid, 'middle'))
  }
  for (const k of [-1, 1, 2, 3]) {
    const ty = OY - k * u
    parts.push(cg102Line(OX - 5, ty, OX + 5, ty, c102.faint, 1.6))
    parts.push(cg102Txt(OX - 12, k === 3 ? ty - 6 : ty + 4, k < 0 ? `−${-k}` : `${k}`, 10.5, c102.mid, 'end'))
  }
  // the corner legs + hypotenuse
  parts.push(cg102Poly([A, C, B], c102.panel, 0.55, c102.amber, 2.4))
  parts.push(cg102Line(A[0], A[1], B[0], B[1], c102.orange, 3.2))
  parts.push(cg102RA(C[0], C[1], -1, 0, 0, 1, 11, c102.red))
  parts.push(cg102Ring(A[0], A[1], c102.orange), cg102Ring(B[0], B[1], c102.orange), cg102Dot(C[0], C[1], c102.ink, 4.5))
  // labels
  parts.push(cg102Txt(A[0] - 12, A[1] - 8, 'A(−2, 3)', 12, c102.ink, 'end', '700'))
  parts.push(cg102Txt(B[0] + 12, B[1] + 16, 'B(6, −1)', 12, c102.ink, 'start', '700'))
  parts.push(cg102Txt(C[0] + 12, C[1] - 6, 'C(6, 3) — the axis-corner', 12, c102.ink, 'start', '700'))
  parts.push(cg102Txt(A[0] + 86, C[1] + 16, 'horizontal leg |Δx| = |6−(−2)| = 8', 11.5, c102.amber, 'start', '700'))
  parts.push(cg102Txt(C[0] + 12, (C[1] + B[1]) / 2, 'vertical leg |Δy| = 4', 11.5, c102.amber, 'start', '700'))
  parts.push(cg102Halo(330, 186, 'AB = √80 = 4√5 ≈ 8.9442719', 12.5, c102.orange, 'middle', '700'))
  // footnotes
  parts.push(cg102Txt(380, 404, 'the corner C(6, 3) is manufactured from the two addresses: run Δx = 8 along the axis, drop Δy = −4 — the legs are 8 and 4, the signs dead in the squares', 10.5, c102.ink, 'middle'))
  parts.push(cg102Txt(380, 420, 'Pythagoras (Geometry 4.4) closes the corner: AB² = 8² + 4² = 64 + 16 = 80, so AB = √80 = 4√5 ≈ 8.9442719 — irrational, and honest about it', 10.5, c102.ink, 'middle'))
  parts.push(cg102Txt(380, 436, 'the formula never asks which quadrant anyone is in — A above the axis, B below, and the corner still lands in the two legs', 10.5, c102.mid, 'middle'))
  return cg102Svg(760, 452, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — the similar-triangles derivation of the section    */
/* formula: A(0,0), P(2,3) internal 1:2, B(6,9); drops PM, BN;         */
/* △APM ~ △ANB with ratio 1 : 3. O (150,350), u = 30                   */
/* ------------------------------------------------------------------ */
const cg102F2 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 150, OY = 350, u = 30
  const pt = (a: number, b: number): [number, number] => [OX + a * u, OY - b * u]
  const A = pt(0, 0), P = pt(2, 3), B = pt(6, 9), M = pt(2, 0), N = pt(6, 0)
  parts.push(cg102Txt(380, 16, 'THE SECTION FORMULA FROM SIMILAR TRIANGLES — THE PINNED 1 : 2 SPLIT OF A(0, 0) AND B(6, 9)', 13, c102.ink, 'middle', '700'))
  // axes
  parts.push(cg102Line(60, OY, 360, OY, c102.gold, 2.6))
  parts.push(cg102Head(364, OY, 1, 0, c102.gold))
  parts.push(cg102Line(OX, 372, OX, 56, c102.gold, 2.6))
  parts.push(cg102Head(OX, 52, 0, -1, c102.gold))
  parts.push(cg102Txt(372, OY + 5, 'X', 12.5, c102.ink, 'start', '700'))
  parts.push(cg102Txt(OX + 8, 62, 'Y', 12.5, c102.ink, 'start', '700'))
  parts.push(cg102Dot(OX, OY, c102.ink, 4.5))
  parts.push(cg102Txt(142, OY + 18, 'A(0, 0)', 12, c102.ink, 'end', '700'))
  // the segment with its 1:2 point, and the two drops
  parts.push(cg102Poly([A, P, M], c102.panel, 0.7, c102.amber, 2))
  parts.push(cg102Poly([A, B, N], c102.panel2, 0.4, c102.amber, 2))
  parts.push(cg102Line(A[0], A[1], B[0], B[1], c102.orange, 3))
  parts.push(cg102Line(P[0], P[1], M[0], M[1], c102.gold, 2, '5 4'))
  parts.push(cg102Line(B[0], B[1], N[0], N[1], c102.gold, 2, '5 4'))
  parts.push(cg102RA(M[0], M[1], -1, 0, 0, -1, 9, c102.red))
  parts.push(cg102RA(N[0], N[1], -1, 0, 0, -1, 9, c102.red))
  parts.push(cg102Ring(P[0], P[1], c102.orange), cg102Ring(B[0], B[1], c102.orange))
  parts.push(cg102Dot(M[0], M[1], c102.gold, 4), cg102Dot(N[0], N[1], c102.gold, 4))
  // labels
  parts.push(cg102Txt(P[0] - 10, P[1] - 8, 'P(2, 3)', 12, c102.ink, 'end', '700'))
  parts.push(cg102Txt(B[0] + 6, B[1] - 8, 'B(6, 9)', 12, c102.ink, 'start', '700'))
  parts.push(cg102Txt(M[0] + 4, OY + 18, 'M(2, 0)', 10.5, c102.gold, 'start', '700'))
  parts.push(cg102Txt(N[0] + 4, OY + 18, 'N(6, 0)', 10.5, c102.gold, 'start', '700'))
  parts.push(cg102Txt(M[0] - 8, (M[1] + P[1]) / 2 - 40, 'MP = 3', 11, c102.mid, 'end', '700'))
  parts.push(cg102Txt(N[0] - 8, (N[1] + B[1]) / 2 + 40, 'NB = 9', 11, c102.mid, 'end', '700'))
  // the right-hand derivation panel
  parts.push(cg102Rect(392, 60, 344, 250, c102.panel3, 0.9, c102.faint, 1.4))
  parts.push(cg102Txt(564, 88, '△APM ~ △ANB — AA: the drops are both', 11.5, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(564, 106, 'perpendicular to the axis, the angle at A shared', 11.5, c102.ink, 'middle'))
  parts.push(cg102Txt(564, 136, 'AM : AN = 2 : 6 = 1 : 3', 12, c102.amber, 'middle', '700'))
  parts.push(cg102Txt(564, 158, 'MP : NB = 3 : 9 = 1 : 3', 12, c102.amber, 'middle', '700'))
  parts.push(cg102Txt(564, 180, 'AP : AB = 1 : 3 — so AP : PB = 1 : 2', 12, c102.amber, 'middle', '700'))
  parts.push(cg102Txt(564, 210, 'the ratio m : n passes from hypotenuse to feet:', 11, c102.mid, 'middle'))
  parts.push(cg102Txt(564, 230, 'AM = 3·AP means x-P = (1·6 + 2·0)/3 = 2', 11.5, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(564, 250, 'MP = 3·PB … y-P = (1·9 + 2·0)/3 = 3', 11.5, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(564, 292, 'P(2, 3) — the pinned internal witness', 12, c102.orange, 'middle', '700'))
  // footnotes
  parts.push(cg102Txt(380, 400, 'two right triangles under one shared angle: the similarity walks the ratio m : n from the segment onto the drops and the feet', 10.5, c102.ink, 'middle'))
  parts.push(cg102Txt(380, 416, 'with A off the origin the same picture needs three drops — AL, PM, BN — and hands over Equation (1.6), the section formula', 10.5, c102.ink, 'middle'))
  parts.push(cg102Txt(380, 432, 'check by distance: AP = √13 ≈ 3.6055513 and PB = 2√13 ≈ 7.2111026 — the ratio is real, not just claimed', 10.5, c102.mid, 'middle'))
  return cg102Svg(760, 448, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — internal vs external division on one line:         */
/* A(0,0), P(2,3), B(6,9), E(−6,−9) = mirror of B in A;                */
/* O (380,235), u = 18                                                 */
/* ------------------------------------------------------------------ */
const cg102F3 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 380, OY = 235, u = 18
  const pt = (a: number, b: number): [number, number] => [OX + a * u, OY - b * u]
  const A = pt(0, 0), P = pt(2, 3), B = pt(6, 9), E = pt(-6, -9)
  parts.push(cg102Txt(380, 16, 'ONE LINE, TWO MACHINES — INTERNAL P(2, 3) AND EXTERNAL E(−6, −9) ON THE SEGMENT A(0, 0) — B(6, 9)', 13, c102.ink, 'middle', '700'))
  // axes (faint — the line is the star)
  parts.push(cg102Line(90, OY, 500, OY, c102.faint, 2))
  parts.push(cg102Line(OX, 430, OX, 56, c102.faint, 2))
  parts.push(cg102Txt(506, OY + 5, 'X', 12, c102.ink, 'start', '700'))
  parts.push(cg102Txt(OX + 8, 64, 'Y', 12, c102.ink, 'start', '700'))
  parts.push(cg102Dot(OX, OY, c102.ink, 3.5))
  // the full line through E, A, P, B with faint extensions
  parts.push(cg102Line(E[0] - 26, E[1] + 39, B[0] + 26, B[1] - 39, c102.faint, 2, '4 5'))
  parts.push(cg102Line(E[0], E[1], B[0], B[1], c102.gold, 2.6))
  // points
  parts.push(cg102Ring(A[0], A[1], c102.ink))
  parts.push(cg102Ring(P[0], P[1], c102.amber))
  parts.push(cg102Ring(B[0], B[1], c102.orange))
  parts.push(cg102Ring(E[0], E[1], c102.mid))
  // ratio badges
  parts.push(cg102Badge(P[0] + 30, P[1] - 6, '1:2', c102.amber))
  parts.push(cg102Badge(E[0] - 28, E[1] + 10, '1:2', c102.orange))
  // labels
  parts.push(cg102Txt(A[0] + 10, A[1] + 18, 'A(0, 0)', 12, c102.ink, 'start', '700'))
  parts.push(cg102Txt(P[0] - 12, P[1] + 6, 'P(2, 3)', 12, c102.ink, 'end', '700'))
  parts.push(cg102Txt(B[0] + 8, B[1] - 10, 'B(6, 9)', 12, c102.ink, 'start', '700'))
  parts.push(cg102Txt(E[0] - 6, E[1] - 14, 'E(−6, −9)', 12, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(P[0] + 100, P[1] - 38, 'internal — P between A and B', 11, c102.amber, 'end', '700'))
  parts.push(cg102Txt(E[0] + 6, E[1] - 34, 'external — E outside, beyond A', 11, c102.mid, 'start', '700'))
  // right-hand distance panel
  parts.push(cg102Rect(524, 96, 218, 216, c102.panel3, 0.9, c102.faint, 1.4))
  parts.push(cg102Txt(633, 122, 'THE DISTANCE LEDGER', 11.5, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(536, 148, 'AP = √13 ≈ 3.6055513', 11.5, c102.amber, 'start', '700'))
  parts.push(cg102Txt(536, 170, 'PB = 2√13 ≈ 7.2111026', 11.5, c102.amber, 'start', '700'))
  parts.push(cg102Txt(536, 192, 'AE = 3√13 ≈ 10.8166538', 11.5, c102.mid, 'start', '700'))
  parts.push(cg102Txt(536, 214, 'EB = 6√13 ≈ 21.6333077', 11.5, c102.mid, 'start', '700'))
  parts.push(cg102Txt(536, 244, 'AE : EB = 3√13 : 6√13 = 1 : 2', 11, c102.ink, 'start'))
  parts.push(cg102Txt(536, 266, 'AE : AP : PB = 3 : 1 : 2 —', 11, c102.ink, 'start'))
  parts.push(cg102Txt(536, 284, 'one √13 ruler measures all three', 11, c102.ink, 'start'))
  parts.push(cg102Txt(536, 304, 'E = mirror of B in A', 11.5, c102.orange, 'start', '700'))
  // footnotes
  parts.push(cg102Txt(380, 452, 'internal division solves for the point between (denominator m + n); external division solves outside it (denominator m − n)', 10.5, c102.ink, 'middle'))
  parts.push(cg102Txt(380, 470, 'the external 1:2 witness is a reflection in disguise: E(−6, −9) = 2A − B, with A the midpoint of EB — every value engine-pinned', 10.5, c102.ink, 'middle'))
  return cg102Svg(760, 490, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the trapezium decomposition proof of the shoelace: */
/* A(1,2), B(3,7) apex, C(5,4); drops AL, BM, CN; traps 9 + 11 − 12;   */
/* O (190,330), u = 38                                                 */
/* ------------------------------------------------------------------ */
const cg102F4 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 190, OY = 330, u = 38
  const pt = (a: number, b: number): [number, number] => [OX + a * u, OY - b * u]
  const A = pt(1, 2), B = pt(3, 7), C = pt(5, 4)
  const L = pt(1, 0), M = pt(3, 0), N = pt(5, 0)
  parts.push(cg102Txt(380, 16, 'THE TRAPEZIUM DECOMPOSITION — THE SHOELACE PROVED UNDER THREE DROPS (TRUE TO SCALE, u = 38 px)', 13, c102.ink, 'middle', '700'))
  // axes
  parts.push(cg102Line(100, OY, 460, OY, c102.gold, 2.6))
  parts.push(cg102Head(464, OY, 1, 0, c102.gold))
  parts.push(cg102Line(OX, 344, OX, 76, c102.faint, 1.8))
  parts.push(cg102Txt(178, 348, 'O', 11, c102.ink, 'end', '700'))
  // the subtracted trapezium (outline only) and the two counted strips
  parts.push(cg102Poly([A, L, N, C], c102.panel3, 0.85, c102.mid, 2, '6 4'))
  parts.push(cg102Poly([A, L, M, B], c102.panel, 0.65, c102.amber, 2.2))
  parts.push(cg102Poly([B, M, N, C], c102.panel2, 0.65, c102.amber, 2.2))
  parts.push(cg102Poly([A, B, C], 'none', 0, c102.orange, 3.2))
  parts.push(cg102RA(L[0], L[1], 1, 0, 0, -1, 8, c102.red))
  parts.push(cg102RA(M[0], M[1], -1, 0, 0, -1, 8, c102.red))
  parts.push(cg102RA(N[0], N[1], -1, 0, 0, -1, 8, c102.red))
  // point labels
  parts.push(cg102Txt(A[0] - 10, A[1] - 6, 'A(1, 2)', 12, c102.ink, 'end', '700'))
  parts.push(cg102Txt(B[0], B[1] - 8, 'B(3, 7)', 12, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(C[0] + 10, C[1] + 4, 'C(5, 4)', 12, c102.ink, 'start', '700'))
  parts.push(cg102Txt(L[0], OY + 18, 'L', 11, c102.gold, 'middle', '700'))
  parts.push(cg102Txt(M[0], OY + 18, 'M', 11, c102.gold, 'middle', '700'))
  parts.push(cg102Txt(N[0], OY + 18, 'N', 11, c102.gold, 'middle', '700'))
  parts.push(cg102Txt(L[0] - 8, (A[1] + OY) / 2, 'AL = 2', 11, c102.mid, 'end', '700'))
  parts.push(cg102Halo(M[0] - 8, 190, 'BM = 7', 11, c102.mid, 'end', '700'))
  parts.push(cg102Txt(N[0] + 8, (C[1] + OY) / 2, 'CN = 4', 11, c102.mid, 'start', '700'))
  // strip verdict labels
  parts.push(cg102Halo(248, 300, '+9', 13, c102.amber, 'middle', '700'))
  parts.push(cg102Halo(356, 296, '+11', 13, c102.amber, 'middle', '700'))
  parts.push(cg102Halo(300, 244, '−12', 13, c102.mid, 'middle', '700'))
  // right-hand derivation panel
  parts.push(cg102Rect(452, 60, 296, 216, c102.panel3, 0.9, c102.faint, 1.4))
  parts.push(cg102Txt(600, 86, 'Area(ABC) = ALMB + BMNC − ALNC', 11.5, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(600, 112, 'ALMB: ½(2 + 7)·2 = 9', 11.5, c102.amber, 'middle', '700'))
  parts.push(cg102Txt(600, 136, 'BMNC: ½(7 + 4)·2 = 11', 11.5, c102.amber, 'middle', '700'))
  parts.push(cg102Txt(600, 160, 'ALNC: ½(2 + 4)·4 = 12', 11.5, c102.mid, 'middle', '700'))
  parts.push(cg102Txt(600, 186, 'Area = 9 + 11 − 12 = 8', 12.5, c102.orange, 'middle', '700'))
  parts.push(cg102Txt(600, 214, 'expand — the drops cancel:', 11, c102.mid, 'middle'))
  parts.push(cg102Txt(600, 234, 'Area = ½|x₁(y₂−y₃) + x₂(y₃−y₁)', 11.5, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(600, 252, '+ x₃(y₁−y₂)| — the shoelace (1.8)', 11.5, c102.ink, 'middle', '700'))
  // footnotes
  parts.push(cg102Txt(380, 374, 'three trapezia under the drops: the two under the rising edges count positive, the dashed one under the closing edge counts negative — 9 + 11 − 12 = 8', 10.5, c102.ink, 'middle'))
  parts.push(cg102Txt(380, 390, 'every drop and every width dies in the expansion: what survives is one alternating sum of cross-products — the shoelace', 10.5, c102.ink, 'middle'))
  parts.push(cg102Txt(380, 406, 'the trapezium is Geometry 6.2\u2019s old friend, now doing coordinate work: area = mean of the parallel sides × the gap between the feet', 10.5, c102.mid, 'middle'))
  return cg102Svg(760, 422, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the pentagon shoelace walk: (1,1),(4,1),(6,3),     */
/* (4,5),(1,4); down 60, up 31, area 14.5. O (170,300), u = 52         */
/* ------------------------------------------------------------------ */
const cg102F5 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 170, OY = 300, u = 52
  const pt = (a: number, b: number): [number, number] => [OX + a * u, OY - b * u]
  const V1 = pt(1, 1), V2 = pt(4, 1), V3 = pt(6, 3), V4 = pt(4, 5), V5 = pt(1, 4)
  parts.push(cg102Txt(380, 16, 'THE PENTAGON SHOELACE WALK — FIVE VERTICES, FIVE CROSS-PRODUCTS, ONE SUBTRACTION (u = 52 px)', 13, c102.ink, 'middle', '700'))
  // axes
  parts.push(cg102Line(100, OY, 502, OY, c102.gold, 2.4))
  parts.push(cg102Head(506, OY, 1, 0, c102.gold))
  parts.push(cg102Line(OX, 318, OX, 58, c102.gold, 2.4))
  parts.push(cg102Head(OX, 54, 0, -1, c102.gold))
  parts.push(cg102Txt(512, OY + 5, 'X', 12, c102.ink, 'start', '700'))
  parts.push(cg102Txt(OX + 8, 48, 'Y', 12, c102.ink, 'start', '700'))
  for (const k of [1, 2, 3, 4, 5, 6]) parts.push(cg102Txt(OX + k * u, OY + 18, `${k}`, 10.5, c102.mid, 'middle'))
  // the polygon with walk arrows
  parts.push(cg102Poly([V1, V2, V3, V4, V5], c102.panel2, 0.6, c102.gold, 2.8))
  parts.push(cg102Arrow(285, 248, 315, 248, c102.amber, 2))
  parts.push(cg102Arrow(412, 214, 436, 190, c102.amber, 2))
  parts.push(cg102Arrow(448, 110, 424, 86, c102.amber, 2))
  parts.push(cg102Arrow(318, 58, 289, 68, c102.amber, 2))
  parts.push(cg102Arrow(222, 150, 222, 180, c102.amber, 2))
  // vertices + walk badges
  const V = [V1, V2, V3, V4, V5]
  for (const v of V) parts.push(cg102Ring(v[0], v[1], c102.orange))
  parts.push(cg102Badge(196, 272, '1', c102.amber))
  parts.push(cg102Badge(402, 272, '2', c102.amber))
  parts.push(cg102Badge(500, 136, '3', c102.amber))
  parts.push(cg102Badge(404, 48, '4', c102.amber))
  parts.push(cg102Badge(196, 72, '5', c102.amber))
  // the shoelace panel
  parts.push(cg102Rect(516, 56, 232, 232, c102.panel3, 0.9, c102.faint, 1.4))
  parts.push(cg102Txt(632, 82, 'THE WALK (counterclockwise)', 11.5, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(632, 102, '1(1, 1) → 2(4, 1) → 3(6, 3)', 11, c102.ink, 'middle'))
  parts.push(cg102Txt(632, 120, '→ 4(4, 5) → 5(1, 4) → back', 11, c102.ink, 'middle'))
  parts.push(cg102Txt(632, 152, 'down: 1·1 + 4·3 + 6·5', 11.5, c102.amber, 'middle', '700'))
  parts.push(cg102Txt(632, 170, '+ 4·4 + 1·1 = 60', 11.5, c102.amber, 'middle', '700'))
  parts.push(cg102Txt(632, 200, 'up: 4·1 + 6·1 + 4·3', 11.5, c102.mid, 'middle', '700'))
  parts.push(cg102Txt(632, 218, '+ 1·5 + 1·4 = 31', 11.5, c102.mid, 'middle', '700'))
  parts.push(cg102Txt(632, 248, 'area = |60 − 31| ÷ 2 = 29 ÷ 2', 11.5, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(632, 270, '= 14.5 — the pinned pentagon', 12, c102.orange, 'middle', '700'))
  // footnotes
  parts.push(cg102Txt(380, 338, 'no base, no height, no decomposition into triangles: the shoelace multiplies each abscissa by the NEXT ordinate', 10.5, c102.ink, 'middle'))
  parts.push(cg102Txt(380, 356, 'on the walk, then each ordinate by the next abscissa', 10.5, c102.ink, 'middle'))
  parts.push(cg102Txt(380, 374, 'the pinned walk lands 14.5 exactly — a half unit, because the boundary cuts grid squares; the walking order decides the sign of the 29', 10.5, c102.ink, 'middle'))
  return cg102Svg(760, 390, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the parallelogram/rectangle diagonal test:         */
/* (1,2),(7,2),(9,6),(3,6) vs (0,0),(6,0),(6,4),(0,4); two panels      */
/* ------------------------------------------------------------------ */
const cg102F6 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(cg102Txt(380, 16, 'THE DIAGONAL TESTS — SHARED MIDPOINT PROVES THE PARALLELOGRAM, EQUAL LENGTHS ADD THE RECTANGLE', 13, c102.ink, 'middle', '700'))
  parts.push(cg102Line(390, 34, 390, 336, c102.faint, 1.6, '4 5'))
  // left panel — the parallelogram (u = 30, O (80,260))
  const p = (a: number, b: number): [number, number] => [80 + a * 30, 260 - b * 30]
  const P1 = p(1, 2), P2 = p(7, 2), P3 = p(9, 6), P4 = p(3, 6)
  parts.push(cg102Txt(230, 46, 'THE PARALLELOGRAM', 12, c102.ink, 'middle', '700'))
  parts.push(cg102Poly([P1, P2, P3, P4], c102.panel, 0.6, c102.gold, 2.6))
  parts.push(cg102Line(P1[0], P1[1], P3[0], P3[1], c102.orange, 2.6))
  parts.push(cg102Line(P2[0], P2[1], P4[0], P4[1], c102.amber, 2.6))
  parts.push(cg102Dot(230, 140, c102.ink, 4.5))
  parts.push(cg102Halo(230, 124, '(5, 4) — BOTH midpoints', 11.5, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(85, 240, '√80 = 8.9442719', 11, c102.orange, 'middle', '700'))
  parts.push(cg102Txt(330, 240, '√32 = 5.6568542', 11, c102.amber, 'middle', '700'))
  parts.push(cg102Txt(P1[0] - 8, P1[1] + 16, '(1, 2)', 10.5, c102.ink, 'end'))
  parts.push(cg102Txt(P2[0] + 8, P2[1] + 16, '(7, 2)', 10.5, c102.ink, 'start'))
  parts.push(cg102Txt(P3[0] + 8, P3[1] - 6, '(9, 6)', 10.5, c102.ink, 'start'))
  parts.push(cg102Txt(P4[0] - 8, P4[1] - 6, '(3, 6)', 10.5, c102.ink, 'end'))
  parts.push(cg102Txt(230, 316, 'midpoints (5, 4) = (5, 4) → parallelogram', 11.5, c102.ink, 'middle'))
  parts.push(cg102Txt(230, 334, '8.9442719 ≠ 5.6568542 → NOT a rectangle', 12, c102.red, 'middle', '700'))
  // right panel — the rectangle (u = 30, O (470,260))
  const r = (a: number, b: number): [number, number] => [470 + a * 30, 260 - b * 30]
  const R1 = r(0, 0), R2 = r(6, 0), R3 = r(6, 4), R4 = r(0, 4)
  parts.push(cg102Txt(560, 46, 'THE RECTANGLE', 12, c102.ink, 'middle', '700'))
  parts.push(cg102Poly([R1, R2, R3, R4], c102.panel2, 0.6, c102.gold, 2.6))
  parts.push(cg102Line(R1[0], R1[1], R3[0], R3[1], c102.orange, 2.6))
  parts.push(cg102Line(R2[0], R2[1], R4[0], R4[1], c102.amber, 2.6))
  parts.push(cg102Dot(560, 200, c102.ink, 4.5))
  parts.push(cg102Halo(560, 184, '(3, 2) — BOTH midpoints', 11.5, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(500, 296, '√52 = 7.2111026', 11, c102.orange, 'middle', '700'))
  parts.push(cg102Txt(620, 296, '√52 = 7.2111026', 11, c102.amber, 'middle', '700'))
  parts.push(cg102Txt(R1[0] - 8, R1[1] + 16, '(0, 0)', 10.5, c102.ink, 'end'))
  parts.push(cg102Txt(R2[0] + 8, R2[1] + 16, '(6, 0)', 10.5, c102.ink, 'start'))
  parts.push(cg102Txt(R3[0] + 8, R3[1] - 6, '(6, 4)', 10.5, c102.ink, 'start'))
  parts.push(cg102Txt(R4[0] - 8, R4[1] - 6, '(0, 4)', 10.5, c102.ink, 'end'))
  parts.push(cg102RA(R1[0], R1[1], 1, 0, 0, -1, 9, c102.red))
  parts.push(cg102RA(R2[0], R2[1], -1, 0, 0, -1, 9, c102.red))
  parts.push(cg102Txt(560, 316, 'midpoints (3, 2) = (3, 2) → parallelogram', 11.5, c102.ink, 'middle'))
  parts.push(cg102Txt(560, 334, '7.2111026 = 7.2111026 → rectangle indeed', 12, c102.amber, 'middle', '700'))
  // footnote
  parts.push(cg102Txt(380, 364, 'two computations per quadrilateral — the midpoints of the two diagonals, then their two lengths: equality up-grades the verdict, inequality refuses it', 10.5, c102.ink, 'middle'))
  return cg102Svg(760, 380, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — the Apollonius placement machine: A(1,3),          */
/* B(−2,0), C(2,0), D(0,0) = midpoint of BC; AB²+AC² = 28 = 2(10+4);   */
/* O (400,280), u = 55                                                 */
/* ------------------------------------------------------------------ */
const cg102F7 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 400, OY = 280, u = 55
  const pt = (a: number, b: number): [number, number] => [OX + a * u, OY - b * u]
  const A = pt(1, 3), B = pt(-2, 0), C = pt(2, 0), D = pt(0, 0)
  parts.push(cg102Txt(380, 16, 'THE APOLLONIUS PLACEMENT MACHINE — D AT THE ORIGIN, B AND C SYMMETRIC (TRUE TO SCALE, u = 55 px)', 13, c102.ink, 'middle', '700'))
  // axes
  parts.push(cg102Line(150, OY, 540, OY, c102.gold, 2.6))
  parts.push(cg102Head(544, OY, 1, 0, c102.gold))
  parts.push(cg102Line(OX, 300, OX, 90, c102.gold, 2.6))
  parts.push(cg102Head(OX, 86, 0, -1, c102.gold))
  parts.push(cg102Txt(544, OY + 38, 'X', 12, c102.ink, 'end', '700'))
  parts.push(cg102Txt(OX + 8, 96, 'Y', 12, c102.ink, 'start', '700'))
  for (const k of [-2, -1, 1, 2]) parts.push(cg102Txt(OX + k * u, OY + 20, k < 0 ? `−${-k}` : `${k}`, 10.5, c102.mid, 'middle'))
  for (const k of [1, 2, 3]) parts.push(cg102Txt(OX - 12, OY - k * u + 4, `${k}`, 10.5, c102.mid, 'end'))
  // triangle, base, median
  parts.push(cg102Poly([A, B, C], c102.panel, 0.5, c102.gold, 2.4))
  parts.push(cg102Arrow(A[0], A[1], D[0], D[1], c102.amber, 2.6))
  parts.push(cg102Ring(A[0], A[1], c102.orange), cg102Ring(B[0], B[1], c102.mid), cg102Ring(C[0], C[1], c102.mid))
  parts.push(cg102Dot(D[0], D[1], c102.ink, 5))
  // midpoint ticks on BD and DC
  parts.push(cg102Line(345, OY - 5, 345, OY + 5, c102.ink, 1.8))
  parts.push(cg102Line(455, OY - 5, 455, OY + 5, c102.ink, 1.8))
  // labels
  parts.push(cg102Txt(A[0] + 10, A[1] - 8, 'A(1, 3)', 12, c102.ink, 'start', '700'))
  parts.push(cg102Txt(B[0] - 8, OY + 20, 'B(−2, 0)', 12, c102.ink, 'end', '700'))
  parts.push(cg102Txt(C[0] + 8, OY + 20, 'C(2, 0)', 12, c102.ink, 'start', '700'))
  parts.push(cg102Txt(D[0], OY + 34, 'D(0, 0) — the midpoint', 11.5, c102.ink, 'middle', '700'))
  parts.push(cg102Halo(372, 195, 'AB² = 18', 11, c102.mid, 'middle', '700'))
  parts.push(cg102Halo(492, 195, 'AC² = 10', 11, c102.mid, 'middle', '700'))
  parts.push(cg102Halo(345, 242, 'AD² = 10', 11, c102.amber, 'middle', '700'))
  parts.push(cg102Halo(345, 268, 'BD = 2', 10.5, c102.ink, 'middle', '700'))
  parts.push(cg102Halo(455, 268, 'DC = 2', 10.5, c102.ink, 'middle', '700'))
  // placement panel
  parts.push(cg102Rect(556, 76, 192, 202, c102.panel3, 0.9, c102.faint, 1.4))
  parts.push(cg102Txt(652, 102, 'THE PLACEMENT', 11.5, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(652, 122, 'D at the origin,', 11, c102.ink, 'middle'))
  parts.push(cg102Txt(652, 140, 'B(−k, 0), C(k, 0), A = (u, v)', 11, c102.ink, 'middle'))
  parts.push(cg102Txt(652, 170, 'AB² = (u+k)² + v²', 11.5, c102.mid, 'middle', '700'))
  parts.push(cg102Txt(652, 192, 'AC² = (u−k)² + v²', 11.5, c102.mid, 'middle', '700'))
  parts.push(cg102Txt(652, 220, 'sum = 2u² + 2v² + 2k²', 11.5, c102.amber, 'middle', '700'))
  parts.push(cg102Txt(652, 242, '= 2(AD² + BD²)', 12, c102.amber, 'middle', '700'))
  parts.push(cg102Txt(652, 268, 'u, k, v all cancel —', 10.5, c102.mid, 'middle'))
  // footnotes
  parts.push(cg102Txt(380, 352, 'the pinned verdict: AB² + AC² = 18 + 10 = 28 = 2(AD² + BD²) = 2(10 + 4) — Apollonius certified at the symmetric placement', 10.5, c102.ink, 'middle'))
  parts.push(cg102Txt(380, 370, 'D is the midpoint of BC: the theorem prices the two sides against the median and the half-base — no special triangle, only squared distances', 10.5, c102.ink, 'middle'))
  return cg102Svg(760, 380, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the reflection optimization: P(1,3), Q(7,1),       */
/* mirror x-axis, Q′(7,−1), straight line through R(5.5,0);            */
/* min = √52 = 7.2111026, max = √40 = 6.3245553. O (130,240), u = 52   */
/* ------------------------------------------------------------------ */
const cg102F8 = (title: string, desc: string): string => {
  const parts: string[] = []
  const OX = 130, OY = 240, u = 52
  const pt = (a: number, b: number): [number, number] => [OX + a * u, OY - b * u]
  const P = pt(1, 3), Q = pt(7, 1), Q2 = pt(7, -1), Rs = pt(5.5, 0), R0 = pt(3, 0), Rx = pt(10, 0)
  parts.push(cg102Txt(380, 16, 'THE REFLECTION MACHINE — P(1, 3), Q(7, 1), THE MIRROR X-AXIS, AND THE STRAIGHT LINE THROUGH Q′(7, −1)', 13, c102.ink, 'middle', '700'))
  // the mirror
  parts.push(cg102Line(60, OY, 700, OY, c102.gold, 3))
  parts.push(cg102Txt(64, OY - 10, 'x-axis — the mirror', 11.5, c102.gold, 'start', '700'))
  for (const k of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) {
    parts.push(cg102Line(OX + k * u, OY - 4, OX + k * u, OY + 4, c102.faint, 1.4))
    if (k % 2 === 0 || k === 7 || k === 5) parts.push(cg102Txt(OX + k * u, OY + 18, `${k}`, 10.5, c102.mid, 'middle'))
  }
  // the fold Q → Q′
  parts.push(cg102Line(Q[0], Q[1], Q2[0], Q2[1], c102.mid, 2, '5 4'))
  parts.push(cg102Txt(Q2[0] - 8, OY - 16, 'the fold: Q → Q′', 11, c102.mid, 'end', '700'))
  // the losing bent path through R₀
  parts.push(cg102Line(P[0], P[1], R0[0], R0[1], c102.faint, 2, '6 4'))
  parts.push(cg102Line(R0[0], R0[1], Q[0], Q[1], c102.faint, 2, '6 4'))
  // the straight winner P → Q′
  parts.push(cg102Arrow(P[0], P[1], Q2[0], Q2[1], c102.orange, 3))
  // P → Q and the collinear extension to R(10, 0)
  parts.push(cg102Line(P[0], P[1], Q[0], Q[1], c102.mid, 2.2))
  parts.push(cg102Line(Q[0], Q[1], Rx[0], Rx[1], c102.mid, 2, '5 4'))
  // points
  parts.push(cg102Ring(P[0], P[1], c102.orange), cg102Ring(Q[0], Q[1], c102.orange), cg102Ring(Q2[0], Q2[1], c102.mid))
  parts.push(cg102Dot(Rs[0], Rs[1], c102.amber, 5.5), cg102Dot(R0[0], R0[1], c102.ink, 4.5), cg102Dot(Rx[0], Rx[1], c102.mid, 4.5))
  // labels
  parts.push(cg102Txt(P[0] - 10, P[1] - 6, 'P(1, 3)', 12, c102.ink, 'end', '700'))
  parts.push(cg102Txt(Q[0] + 10, Q[1] - 8, 'Q(7, 1)', 12, c102.ink, 'start', '700'))
  parts.push(cg102Txt(Q2[0] + 10, Q2[1] + 6, 'Q′(7, −1) — the reflection', 12, c102.ink, 'start', '700'))
  parts.push(cg102Txt(Rs[0] - 4, Rs[1] + 38, 'R(5.5, 0)', 12, c102.amber, 'middle', '700'))
  parts.push(cg102Txt(R0[0] - 2, R0[1] + 38, 'R₀(3, 0)', 11, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(Rx[0] - 4, Rx[1] + 38, 'R(10, 0)', 11, c102.mid, 'middle', '700'))
  parts.push(cg102Halo(306, 140, 'the straight line P → Q′ — the shortest of all bent paths', 11, c102.orange, 'middle', '700'))
  // the ledger box
  parts.push(cg102Rect(500, 318, 248, 118, c102.panel3, 0.9, c102.faint, 1.4))
  parts.push(cg102Txt(512, 338, 'reflect Q in the mirror: Q′(7, −1)', 11, c102.ink, 'start'))
  parts.push(cg102Txt(512, 358, 'PR + RQ = PR + RQ′ ≥ PQ′', 11, c102.ink, 'start', '700'))
  parts.push(cg102Txt(512, 378, 'equality: P, R, Q′ collinear →', 11, c102.ink, 'start'))
  parts.push(cg102Txt(512, 398, 'R(5.5, 0), min = √52 = 7.2111026', 11, c102.amber, 'start', '700'))
  parts.push(cg102Txt(512, 418, 'max |PR − RQ| = √40 = 6.3245553', 11, c102.mid, 'start', '700'))
  // footnotes
  parts.push(cg102Txt(380, 452, 'the mirror buys a straight line: PR + RQ = PR + RQ′ always, and among all bent paths the straight', 10.5, c102.ink, 'middle'))
  parts.push(cg102Txt(380, 470, 'one P → Q′ is shortest — the pinned min √52 = 7.2111026', 10.5, c102.ink, 'middle'))
  parts.push(cg102Txt(380, 488, 'the difference machine needs no mirror: |PR − RQ| ≤ PQ with equality exactly when P, R, Q are', 10.5, c102.ink, 'middle'))
  parts.push(cg102Txt(380, 506, 'collinear — R(10, 0) pays the full √40 = 6.3245553', 10.5, c102.ink, 'middle'))
  return cg102Svg(760, 516, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the four pinned distance witnesses as corner   */
/* triangles: 5, 5, √80 = 8.9442719, 17; four panels, own scales       */
/* ------------------------------------------------------------------ */
const cg102S1 = (): string => {
  const parts: string[] = []
  parts.push(cg102Txt(380, 16, 'S1 — THE PINNED DISTANCE CENSUS: FOUR CORNER TRIANGLES, EACH TRUE TO SCALE AT ITS OWN u', 13, c102.ink, 'middle', '700'))
  for (const dx of [190, 380, 570]) parts.push(cg102Line(dx, 36, dx, 300, c102.faint, 1.4, '3 5'))
  // panel 1 — (0,0) → (3,4), u = 20
  parts.push(cg102Poly([[95, 250], [155, 250], [155, 170]], c102.panel, 0.6, c102.amber, 2.2))
  parts.push(cg102RA(155, 250, -1, 0, 0, -1, 7, c102.red))
  parts.push(cg102Dot(95, 250, c102.ink, 4), cg102Dot(155, 170, c102.orange, 4.5), cg102Dot(155, 250, c102.gold, 3.5))
  parts.push(cg102Txt(95, 56, '(0, 0) → (3, 4)', 12, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(125, 244, '3', 10.5, c102.gold, 'middle', '700'))
  parts.push(cg102Txt(162, 214, '4', 10.5, c102.gold, 'start', '700'))
  parts.push(cg102Halo(112, 206, '5', 11.5, c102.orange, 'middle', '700'))
  parts.push(cg102Txt(95, 290, '3² + 4² = 25 = 5²', 10.5, c102.ink, 'middle'))
  parts.push(cg102Txt(95, 308, 'd = 5 — the 3-4-5', 11, c102.amber, 'middle', '700'))
  // panel 2 — (1,2) → (4,6), u = 17
  parts.push(cg102Poly([[250, 170], [301, 170], [301, 102]], c102.panel, 0.6, c102.amber, 2.2))
  parts.push(cg102RA(301, 170, -1, 0, 0, -1, 7, c102.red))
  parts.push(cg102Dot(250, 170, c102.orange, 4.5), cg102Dot(301, 102, c102.orange, 4.5), cg102Dot(301, 170, c102.gold, 3.5))
  parts.push(cg102Txt(285, 56, '(1, 2) → (4, 6)', 12, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(244, 174, '(1, 2)', 10.5, c102.ink, 'end'))
  parts.push(cg102Txt(308, 100, '(4, 6)', 10.5, c102.ink, 'start'))
  parts.push(cg102Txt(275, 164, '3', 10.5, c102.gold, 'middle', '700'))
  parts.push(cg102Txt(308, 140, '4', 10.5, c102.gold, 'start', '700'))
  parts.push(cg102Halo(262, 128, '5', 11.5, c102.orange, 'middle', '700'))
  parts.push(cg102Txt(285, 290, 'Δx = 3, Δy = 4 again', 10.5, c102.ink, 'middle'))
  parts.push(cg102Txt(285, 308, 'd = 5 — the triple travels', 11, c102.amber, 'middle', '700'))
  // panel 3 — (−2,3) → (6,−1), u = 13
  parts.push(cg102Poly([[371, 160], [475, 160], [475, 212]], c102.panel2, 0.6, c102.amber, 2.2))
  parts.push(cg102RA(475, 160, -1, 0, 0, 1, 7, c102.red))
  parts.push(cg102Dot(371, 160, c102.orange, 4.5), cg102Dot(475, 212, c102.orange, 4.5), cg102Dot(475, 160, c102.gold, 3.5))
  parts.push(cg102Txt(475, 56, '(−2, 3) → (6, −1)', 12, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(365, 156, '(−2, 3)', 10.5, c102.ink, 'end'))
  parts.push(cg102Txt(482, 216, '(6, −1)', 10.5, c102.ink, 'start'))
  parts.push(cg102Txt(482, 154, '(6, 3)', 10.5, c102.ink, 'start'))
  parts.push(cg102Txt(423, 154, '8', 10.5, c102.gold, 'middle', '700'))
  parts.push(cg102Txt(482, 190, '4', 10.5, c102.gold, 'start', '700'))
  parts.push(cg102Halo(420, 122, '√80', 11.5, c102.orange, 'middle', '700'))
  parts.push(cg102Txt(475, 290, 'Δx = 8, Δy = −4 — signs die', 10.5, c102.ink, 'middle'))
  parts.push(cg102Txt(475, 308, 'd = √80 = 4√5', 11, c102.amber, 'middle', '700'))
  parts.push(cg102Txt(475, 324, '8.9442719 — no triple', 10.5, c102.mid, 'middle'))
  // panel 4 — (0,0) → (8,15), u = 7.2
  parts.push(cg102Poly([[665, 265], [722.6, 265], [722.6, 157]], c102.panel, 0.6, c102.amber, 2.2))
  parts.push(cg102RA(722.6, 265, -1, 0, 0, -1, 7, c102.red))
  parts.push(cg102Dot(665, 265, c102.ink, 4), cg102Dot(722.6, 157, c102.orange, 4.5), cg102Dot(722.6, 265, c102.gold, 3.5))
  parts.push(cg102Txt(665, 56, '(0, 0) → (8, 15)', 12, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(658, 268, '(0, 0)', 10.5, c102.ink, 'end'))
  parts.push(cg102Txt(728, 154, '(8, 15)', 10.5, c102.ink, 'start'))
  parts.push(cg102Txt(694, 259, '8', 10.5, c102.gold, 'middle', '700'))
  parts.push(cg102Txt(727, 215, '15', 10.5, c102.gold, 'start', '700'))
  parts.push(cg102Halo(682, 205, '17', 11.5, c102.orange, 'middle', '700'))
  parts.push(cg102Txt(665, 290, '8² + 15² = 289 = 17²', 10.5, c102.ink, 'middle'))
  parts.push(cg102Txt(665, 308, 'd = 17 — the 8-15-17', 11, c102.amber, 'middle', '700'))
  // footnotes
  parts.push(cg102Txt(380, 344, 'the pinned census: 5, 5, √80 = 8.9442719 — no triple, so the radical stays — and 17, the 8-15-17 landing on a perfect square', 10.5, c102.ink, 'middle'))
  parts.push(cg102Txt(380, 360, 'two legs in, one hypotenuse out: the formula never asks the quadrant — the signs are dead before the squares begin', 10.5, c102.mid, 'middle'))
  return cg102Svg(760, 376, 'The four pinned distance witnesses drawn as corner triangles: the two 3-4-5 landings at distance 5, the 8-by-4 corner at sqrt(80) and the 8-15-17 corner at distance 17', 'Four panels separated by faint rules, each holding a shaded right triangle built at the axis corner between two addresses: the legs labelled with their differences, the hypotenuses 5, 5, sqrt(80) about 8.9442719 and 17 marked in orange, and beneath each panel the Pythagoras arithmetic or the difference reading that produced it.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the isosceles witness (0,0),(6,0),(3,4):       */
/* sides 6, 5, 5; area 12 by shoelace and by base-height;              */
/* O (280,300), u = 55                                                 */
/* ------------------------------------------------------------------ */
const cg102S2 = (): string => {
  const parts: string[] = []
  const OX = 280, OY = 300, u = 55
  const pt = (a: number, b: number): [number, number] => [OX + a * u, OY - b * u]
  const A = pt(0, 0), B = pt(6, 0), C = pt(3, 4)
  parts.push(cg102Txt(380, 16, 'S2 — THE ISOSCELES WITNESS: SIDES 6, 5, 5 AND AREA 12, CHECKED TWO WAYS (u = 55 px)', 13, c102.ink, 'middle', '700'))
  parts.push(cg102Line(180, OY, 680, OY, c102.gold, 2.4))
  parts.push(cg102Poly([A, B, C], c102.panel, 0.55, c102.gold, 2.6))
  parts.push(cg102Line(C[0], C[1], C[0], OY, c102.mid, 2, '5 4'))
  parts.push(cg102RA(C[0], OY, 1, 0, 0, -1, 8, c102.red))
  parts.push(cg102Ring(A[0], A[1], c102.orange), cg102Ring(B[0], B[1], c102.orange), cg102Ring(C[0], C[1], c102.orange))
  parts.push(cg102Dot(C[0], OY, c102.mid, 4))
  parts.push(cg102Txt(A[0] - 8, OY + 18, 'A(0, 0)', 11.5, c102.ink, 'end', '700'))
  parts.push(cg102Txt(B[0] + 8, OY + 18, 'B(6, 0)', 11.5, c102.ink, 'start', '700'))
  parts.push(cg102Txt(C[0], C[1] - 12, 'C(3, 4)', 12, c102.ink, 'middle', '700'))
  parts.push(cg102Halo(352, 190, 'AC = 5', 11.5, c102.gold, 'middle', '700'))
  parts.push(cg102Halo(538, 190, 'BC = 5', 11.5, c102.gold, 'middle', '700'))
  parts.push(cg102Txt(452, 190, 'the height drop = 4', 11, c102.mid, 'start', '700'))
  parts.push(cg102Txt(C[0], OY - 10, 'M(3, 0) — the foot, and the midpoint of AB', 10.5, c102.mid, 'middle'))
  parts.push(cg102Txt(445, 342, 'AB = 6 — the base', 11.5, c102.amber, 'middle', '700'))
  // the verdict lines
  parts.push(cg102Txt(380, 368, 'AC = √(3² + 4²) = √25 = 5 and BC = √(3² + 4²) = 5 — twin legs over the midpoint of the base', 11, c102.ink, 'middle'))
  parts.push(cg102Txt(380, 390, 'shoelace: ½|0·(0−4) + 6·(4−0) + 3·(0−0)| = ½|24| = 12', 11.5, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(380, 412, 'base-height: ½ · 6 · 4 = 12 — the two machines agree exactly', 11.5, c102.amber, 'middle', '700'))
  // footnotes
  parts.push(cg102Txt(380, 440, 'the pinned verdict: sides 6, 5, 5 — an isosceles triangle with the apex directly over the midpoint of AB, which the twin distances guarantee', 10.5, c102.ink, 'middle'))
  parts.push(cg102Txt(380, 456, 'area 12 both ways: the shoelace never needs the height, but the height is there anyway — C sits at (3, 4), three units along, four up', 10.5, c102.mid, 'middle'))
  return cg102Svg(760, 472, 'The isosceles triangle at (0, 0), (6, 0), (3, 4) with computed sides 6, 5 and 5, the height drop of 4 to the midpoint of the base, and the area 12 verified by both the shoelace and the base-height formula', 'A shaded triangle over a gold axis with vertices at the origin, six units along and the apex three units along and four up. The twin legs are labelled AC = 5 and BC = 5, the base AB = 6, a dashed teal drop marks the height 4 with a red right angle at its foot M(3, 0), and three verdict lines below verify the sides by Pythagoras and the area 12 by shoelace and base-height alike.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the external 1:2 ruler: E, A, P, B collinear   */
/* with AE : AP : PB = 3 : 1 : 2, all in √13 units; honest m = n flag  */
/* ------------------------------------------------------------------ */
const cg102S3 = (): string => {
  const parts: string[] = []
  parts.push(cg102Txt(380, 16, 'S3 — THE EXTERNAL 1:2 RULER: E, A, P, B ON ONE LINE, EVERY PIECE A MULTIPLE OF √13', 13, c102.ink, 'middle', '700'))
  // the ruler line with its four stations
  parts.push(cg102Line(60, 190, 700, 190, c102.gold, 2.6))
  parts.push(cg102Ring(80, 190, c102.mid), cg102Ring(350, 190, c102.ink), cg102Ring(440, 190, c102.amber), cg102Ring(620, 190, c102.orange))
  parts.push(cg102Txt(80, 168, 'E(−6, −9)', 11.5, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(350, 168, 'A(0, 0)', 11.5, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(440, 168, 'P(2, 3)', 11.5, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(620, 168, 'B(6, 9)', 11.5, c102.ink, 'middle', '700'))
  // brace row 1: AE, AP, PB
  for (const [x1, x2] of [[80, 350], [350, 440], [440, 620]] as Array<[number, number]>) {
    parts.push(cg102Line(x1, 206, x2, 206, c102.faint, 1.6))
    parts.push(cg102Line(x1, 202, x1, 210, c102.faint, 1.6))
    parts.push(cg102Line(x2, 202, x2, 210, c102.faint, 1.6))
  }
  parts.push(cg102Txt(215, 234, 'AE = 3√13 ≈ 10.8166538', 10.5, c102.mid, 'middle', '700'))
  parts.push(cg102Txt(395, 234, 'AP = √13 ≈ 3.6055513', 10.5, c102.amber, 'middle', '700'))
  parts.push(cg102Txt(530, 234, 'PB = 2√13 ≈ 7.2111026', 10.5, c102.amber, 'middle', '700'))
  // brace row 2: EB
  parts.push(cg102Line(80, 260, 620, 260, c102.faint, 1.6))
  parts.push(cg102Line(80, 256, 80, 264, c102.faint, 1.6))
  parts.push(cg102Line(620, 256, 620, 264, c102.faint, 1.6))
  parts.push(cg102Txt(350, 284, 'EB = 6√13 ≈ 21.6333077 — ratio AE : EB = 1 : 2, externally', 11.5, c102.orange, 'middle', '700'))
  // the formula lines
  parts.push(cg102Txt(380, 322, 'E = (m·B − n·A)/(m − n) = (1·(6, 9) − 2·(0, 0))/(1 − 2) = (−6, −9)', 11.5, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(380, 344, 'the check: AE = AB = 3√13 — E mirrors B in A, with A itself the midpoint of EB', 11, c102.ink, 'middle'))
  parts.push(cg102Txt(380, 366, 'm = n honest flag: the denominator m − n = 0 — no finite external point exists for a 1 : 1 external demand', 11, c102.mid, 'middle'))
  // footnote
  parts.push(cg102Txt(380, 398, 'the exercise verdict: external division of A(0, 0), B(6, 9) in the ratio 1 : 2 is E(−6, −9) — AE : AP : PB = 3 : 1 : 2, one √13 ruler for the whole line', 10.5, c102.ink, 'middle'))
  return cg102Svg(760, 414, 'The external division ruler for the pinned witness: E(−6, −9), A(0, 0), P(2, 3) and B(6, 9) on one line with the pieces AE = 3√13, AP = √13, PB = 2√13 and EB = 6√13, plus the honest m = n flag', 'A horizontal gold ruler carrying four ringed stations labelled with their addresses, braced below in three pieces with their sqrt(13) lengths and again as the whole EB span, with the external division formula and its (−6, −9) landing, the reflection check, and the warning that a 1 to 1 external ratio divides by zero.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S4 — the collinearity parameter: (1,1),(3,2),(9,5)  */
/* on y = (x+1)/2; the determinant test gives k = 9;                   */
/* O (130,290), u = 40                                                 */
/* ------------------------------------------------------------------ */
const cg102S4 = (): string => {
  const parts: string[] = []
  const OX = 130, OY = 290, u = 40
  const pt = (a: number, b: number): [number, number] => [OX + a * u, OY - b * u]
  parts.push(cg102Txt(380, 16, 'S4 — THE COLLINEARITY PARAMETER: ONE LINE y = (x+1)/2, ONE DETERMINANT, k = 9 (u = 40 px)', 13, c102.ink, 'middle', '700'))
  // axes
  parts.push(cg102Line(80, OY, 600, OY, c102.gold, 2.4))
  parts.push(cg102Head(604, OY, 1, 0, c102.gold))
  parts.push(cg102Line(OX, 302, OX, 72, c102.gold, 2.4))
  parts.push(cg102Head(OX, 68, 0, -1, c102.gold))
  for (const k of [1, 2, 3, 4, 5, 6, 7, 8, 9]) parts.push(cg102Txt(OX + k * u, OY + 18, `${k}`, 10.5, c102.mid, 'middle'))
  for (const k of [1, 2, 3, 4, 5]) parts.push(cg102Txt(OX - 12, OY - k * u + 4, `${k}`, 10.5, c102.mid, 'end'))
  // the carrier line
  parts.push(cg102Line(122, 274, 552, 62, c102.amber, 2.8))
  parts.push(cg102Halo(330, 158, 'slope = ½ throughout', 11, c102.amber, 'middle', '700'))
  // the three collinear points
  const P1 = pt(1, 1), P2 = pt(3, 2), P3 = pt(9, 5)
  parts.push(cg102Ring(P1[0], P1[1], c102.orange), cg102Ring(P2[0], P2[1], c102.orange), cg102Ring(P3[0], P3[1], c102.orange))
  parts.push(cg102Txt(P1[0] + 8, P1[1] + 18, '(1, 1)', 11, c102.ink, 'start', '700'))
  parts.push(cg102Txt(P2[0] + 8, P2[1] + 18, '(3, 2)', 11, c102.ink, 'start', '700'))
  parts.push(cg102Txt(P3[0] + 8, P3[1] - 10, '(9, 5) — k = 9', 11.5, c102.orange, 'start', '700'))
  // the determinant panel
  parts.push(cg102Rect(556, 86, 192, 150, c102.panel3, 0.9, c102.faint, 1.4))
  parts.push(cg102Txt(652, 110, 'AREA ZERO ⇔ COLLINEAR', 11.5, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(568, 136, '(3−1)(5−1) − (k−1)(2−1) = 0', 11, c102.ink, 'start', '700'))
  parts.push(cg102Txt(568, 160, '8 − (k − 1) = 0', 11, c102.ink, 'start'))
  parts.push(cg102Txt(568, 184, 'k = 9 — the pinned answer', 11, c102.amber, 'start', '700'))
  parts.push(cg102Txt(652, 218, 'y = (x+1)/2 carries all three', 10.5, c102.mid, 'middle'))
  // footnotes
  parts.push(cg102Txt(380, 322, 'the verdict: k = 9 — the third point must land on the line through (1, 1) and (3, 2), and (9, 5) does exactly', 10.5, c102.ink, 'middle'))
  parts.push(cg102Txt(380, 338, 'one determinant, three points, one line: area zero is the fastest collinearity certificate in the plane', 10.5, c102.mid, 'middle'))
  return cg102Svg(760, 352, 'The collinearity witness: the line y = (x+1)/2 carrying (1, 1), (3, 2) and the found point (9, 5), with the determinant computation (3−1)(5−1) − (k−1)(2−1) = 0 giving k = 9', 'Gold axes with a solid amber carrier line of slope one half through the plane; three ringed orange points sit exactly on it, labelled with their addresses and the answer k = 9; a pale panel on the right runs the area-zero determinant step by step, and notes below restate the verdict and the certificate.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S5 — the reflection race: three candidates on the   */
/* mirror for min(PR+RQ), plus the max machine at R(10,0);             */
/* O (110,230), u = 45                                                 */
/* ------------------------------------------------------------------ */
const cg102S5 = (): string => {
  const parts: string[] = []
  const OX = 110, OY = 230, u = 45
  const pt = (a: number, b: number): [number, number] => [OX + a * u, OY - b * u]
  const P = pt(1, 3), Q = pt(7, 1), Q2 = pt(7, -1)
  const R1 = pt(2, 0), R2 = pt(5.5, 0), R3 = pt(8, 0), Rx = pt(10, 0)
  parts.push(cg102Txt(380, 16, 'S5 — THE REFLECTION RACE: THREE CANDIDATES ON THE MIRROR, ONE WINNER AT R(5.5, 0)', 13, c102.ink, 'middle', '700'))
  // mirror and fold
  parts.push(cg102Line(60, OY, 600, OY, c102.gold, 3))
  parts.push(cg102Line(Q[0], Q[1], Q2[0], Q2[1], c102.mid, 2, '5 4'))
  // the losing bent paths
  parts.push(cg102Line(P[0], P[1], R1[0], R1[1], c102.faint, 2, '6 4'))
  parts.push(cg102Line(R1[0], R1[1], Q[0], Q[1], c102.faint, 2, '6 4'))
  parts.push(cg102Line(P[0], P[1], R3[0], R3[1], c102.faint, 2, '3 5'))
  parts.push(cg102Line(R3[0], R3[1], Q[0], Q[1], c102.faint, 2, '3 5'))
  // the winner and the max-machine line
  parts.push(cg102Arrow(P[0], P[1], Q2[0], Q2[1], c102.orange, 3))
  parts.push(cg102Line(P[0], P[1], Q[0], Q[1], c102.mid, 2.2))
  parts.push(cg102Line(Q[0], Q[1], Rx[0], Rx[1], c102.mid, 2, '5 4'))
  // points
  parts.push(cg102Ring(P[0], P[1], c102.orange), cg102Ring(Q[0], Q[1], c102.orange), cg102Ring(Q2[0], Q2[1], c102.mid))
  parts.push(cg102Dot(R1[0], R1[1], c102.ink, 4.5), cg102Dot(R2[0], R2[1], c102.amber, 5.5), cg102Dot(R3[0], R3[1], c102.ink, 4.5), cg102Dot(Rx[0], Rx[1], c102.mid, 4.5))
  // labels
  parts.push(cg102Txt(P[0] - 8, P[1] - 8, 'P(1, 3)', 11.5, c102.ink, 'end', '700'))
  parts.push(cg102Txt(Q[0] + 8, Q[1] - 8, 'Q(7, 1)', 11.5, c102.ink, 'start', '700'))
  parts.push(cg102Txt(Q2[0] + 8, Q2[1] + 6, 'Q′(7, −1)', 11.5, c102.ink, 'start', '700'))
  parts.push(cg102Txt(R1[0] - 4, R1[1] + 22, 'R₁(2, 0)', 10.5, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(R2[0], R2[1] + 24, 'R₂(5.5, 0) — the winner', 11, c102.amber, 'middle', '700'))
  parts.push(cg102Txt(R3[0] - 2, R3[1] + 40, 'R₃(8, 0)', 10.5, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(Rx[0] - 4, Rx[1] + 40, 'R(10, 0)', 10.5, c102.mid, 'middle', '700'))
  // the race table
  parts.push(cg102Rect(572, 84, 176, 146, c102.panel3, 0.9, c102.faint, 1.4))
  parts.push(cg102Txt(660, 106, 'THE RACE (PR + RQ)', 11.5, c102.ink, 'middle', '700'))
  parts.push(cg102Txt(584, 130, 'R₁: √10 + √26 = 8.2612972', 11, c102.ink, 'start'))
  parts.push(cg102Txt(584, 152, 'R₂: √52 = 7.2111026', 11, c102.amber, 'start', '700'))
  parts.push(cg102Txt(584, 174, 'R₃: √58 + √2 = 9.0299867', 11, c102.ink, 'start'))
  parts.push(cg102Txt(584, 198, 'max |PR − RQ| = √40', 11, c102.mid, 'start', '700'))
  parts.push(cg102Txt(584, 216, '= 6.3245553 at R(10, 0)', 11, c102.mid, 'start'))
  // footnotes
  parts.push(cg102Txt(380, 320, 'three candidates race: the straight-line reflection point wins at 7.2111026 — the bent paths pay 8.2612972 and 9.0299867', 10.5, c102.ink, 'middle'))
  parts.push(cg102Txt(380, 336, 'the max machine at the far end: |PR − RQ| peaks at PQ = √40 = 6.3245553, paid exactly when P, R, Q are collinear', 10.5, c102.ink, 'middle'))
  return cg102Svg(760, 352, 'The reflection race for the pinned minimum: two bent dashed paths through R(2, 0) and R(8, 0) lose against the straight orange line from P(1, 3) through R(5.5, 0) to the reflected point Q′(7, −1), with the totals 8.2612972, 7.2111026 and 9.0299867 tabulated and the maximum difference machine paying 6.3245553 at R(10, 0)', 'A gold mirror axis with P and Q ringed above it and Q′ ringed below. Dashed faint bent paths through two candidate points on the mirror lose to the solid straight orange winner crossing at R(5.5, 0); a dashed burnt line runs from P through Q out to R(10, 0) for the difference machine, and a pale table lists the three race totals plus the maximum difference value.', parts)
}

/* ------------------------------------------------------------------ */
/* export — the lesson 1.2 identity (spec §1, verbatim)                */
/* ------------------------------------------------------------------ */
export const lessonCg102: Lesson = {
  id: 'cg-distance-section-and-the-area-of-a-polygon',
  number: '1.2',
  title: 'Distance, Section and the Area of a Polygon',
  concepts: ['the distance formula', 'the section formula', 'internal division', 'external division', 'the lambda form', 'shoelace area', 'collinearity test', 'Apollonius in coordinates'],
  objectives: [
    'Prove the distance formula from Pythagoras (Geometry 4.4) by building the axis-corner right triangle between two addresses, then run it on the pinned witnesses 5, 5, sqrt(80) = 8.9442719 and 17 — spotting the triples 3-4-5, 5-12-13 and 8-15-17 before any root is evaluated',
    'Classify triangles by their computed sides — the isosceles (6, 5, 5) witness at (0, 0), (6, 0), (3, 4), the right 5-12-13 witness at (2, 2), (7, 2), (2, 14) and the scalene witness at C(−0.25, 2.9895652) — and prove the equilateral impossibility: rational vertices force a rational shoelace area, while (sqrt(3)/4)a² is irrational for every nonzero rational side',
    'Prove the section formula by the similar-triangle perpendiculars, then compute internal divisions: the pinned 1:2 split of (0, 0) and (6, 9) landing at (2, 3) with AP = sqrt(13) = 3.6055513 and PB = 2sqrt(13) = 7.2111026, the midpoint as the 1:1 case at (3, 4.5), the two trisection points (1, 2) and (2, 4), and the ratio in which a line cuts a segment',
    'Run the external division machine — proved by the route that makes B divide AP internally in (m−n) : n — land the pinned witness (−6, −9), operate the lambda form with lambda > 0 internal and lambda < 0 external, and flag honestly the case m = n where the denominator dies and no external point exists',
    'Compute areas by the shoelace: prove the triangle formula by the trapezium decomposition, respect the walking order and signed area, certify collinearity as area zero (the near-miss 1 against the exact 0), measure the pinned pentagon at 14.5, and test parallelograms and rectangles by their diagonals 8.9442719 versus 5.6568542 and the shared 7.2111026',
    'Deploy the two optimization machines: Apollonius proved by placement (D at the origin, B(−k, 0), C(k, 0)) and certified at 28 = 2(10 + 4), and the reflection machines pricing min(PR + RQ) at 7.2111026 and max |PR − RQ| at 6.3245553 — closing with the parameter-free area that ignores its parameter t entirely',
  ],
  prerequisites: ['cg-axes-quadrants-and-the-address-of-a-point', 'geo-pythagoras-proved-the-theorem-earned', 'geo-the-midpoint-theorem-and-the-trapezium'],
  sources: ['cg-ch01-cengage-m3-01', 'cg-ch01-web-ground'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 0. opening — the three metric questions                         */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'Lesson 1.1 installed an instrument; this lesson points it at the three questions the plane exists to answer. How FAR apart are two points? In WHAT RATIO does a point split the segment between two others? What AREA does a ring of points enclose? Every schoolroom answer to all three is a formula, and every formula here is priced from the same raw material: two addresses. No rulers, no protractors, no measurement of any kind — the abscissa and the ordinate of two ordered pairs contain, between them, every distance, every ratio and every polygon area in the plane. That is the promise of this lesson, and it is not rhetoric: each of the three metric formulas below will be PROVED from the frame of 1.1 — the distance formula from Pythagoras itself, exactly as Geometry 4.4 earned it; the section formula from the similar-triangle perpendiculars that the drop machinery builds for free; the shoelace from the trapezium areas that Geometry 6.2 already taught the book to love. The coordinate frame is not a picture of geometry; after this lesson it is the ENGINE of it.',
    },
    {
      kind: 'para',
      text: 'The plan is five moves and a curiosity. First, the distance formula: the axis-corner right triangle, the triple-spotting discipline that lands exact answers (3-4-5, 5-12-13, 8-15-17), the triangle-type checks that let three computed sides name a triangle isosceles, right or scalene — and the equilateral impossibility, a genuine little theorem proving that no nondegenerate equilateral triangle can have all-rational vertices. Second, the fold section on INTERNAL DIVISION: the section formula proved by parallel perpendiculars, the midpoint as its 1:1 case, the trisection points, the lambda form that compresses the whole machine into one parameter, and the ratio in which a line cuts a segment. Third, the fold section on EXTERNAL DIVISION: the m−n formula proved by a route that reuses the internal machine, the witness that turns out to be a reflection, and the honest flag for the case m = n where the formula\u2019s denominator dies and no external point exists. Fourth, the shoelace: the trapezium-decomposition proof, signed area and walking order, collinearity as area zero, the pentagon that lands on a half-unit, and the diagonal tests that certify parallelograms and rectangles from coordinates alone. Fifth, two optimization machines: Apollonius\u2019 median theorem proved by a placement trick, and the reflection machines that price the shortest bent path and the longest difference. Then the curiosity: a triangle whose area is 4 no matter what its parameter t is — and the exam shapes that dress all of it for the paper. Every number below was computed by the chapter\u2019s pin engine before this prose existed; the figures are drawn from the arithmetic, never the other way round.',
    },

    /* -------------------------------------------------------------- */
    /* 1. the distance formula, proved at the corner                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Distance Formula' },
    {
      kind: 'para',
      text: 'Lesson 1.1 could measure only a privileged distances: from a point to the two axes (the drops, |x| and |y|) and from a point to the origin (Pythagoras at the drop foot). Every one of those ran to an AXIS. The question that makes this lesson a lesson is the general one: what is the distance between two arbitrary points A(x₁, y₁) and B(x₂, y₂) — neither of which owes anything to an axis? The answer is already sitting inside the frame, and the trick for seeing it is one construction old enough to have a name: build the CORNER. From A run horizontally until you stand on the same vertical as B; from B run vertically until you stand on the same horizontal as A. The two short runs meet at a point C — the axis-corner — and they meet, by construction, at a right angle. The frame of 1.1 manufactures right triangles between any two addresses whatsoever, and Geometry 4.4 already proved the only theorem a right triangle needs. The distance formula is Pythagoras wearing coordinates — nothing more, and, as the derivation now shows, nothing less.',
    },
    {
      kind: 'derivation',
      title: 'The distance formula, proved from Pythagoras',
      statement: 'Claim: the distance between A(x₁, y₁) and B(x₂, y₂) equals the square root of (x₂ − x₁)² + (y₂ − y₁)² — computed from the addresses alone, in every quadrant, with no measurement.',
      steps: [
        {
          label: 'Build the axis-corner',
          formula: 'C = (x_2,\\ y_1), \\qquad AC \\text{ horizontal}, \\quad CB \\text{ vertical}',
          explanation: 'From A(x₁, y₁) run horizontally to the vertical line through B: that lands exactly at (x₂, y₁) — the point C. The leg AC is horizontal, the leg CB is vertical, and a horizontal line meets a vertical line at a right angle: the corner is a genuine right triangle, built for free by the frame, in whatever quadrant the points happen to live.',
        },
        {
          label: 'Name the two legs',
          formula: 'AC = |x_2 - x_1|, \\qquad CB = |y_2 - y_1|',
          explanation: 'Each leg is a single-coordinate distance — the kind 1.1 already certified. AC is the signed gap between the two abscissas; CB is the signed gap between the two ordinates; the absolute values are the honest lengths. The pinned witness of Figure F1: A(−2, 3), B(6, −1) gives legs 8 and 4 — and notice B sits BELOW the axis while A sits above it, which costs the construction nothing.',
        },
        {
          label: 'Apply Pythagoras at the corner',
          formula: 'AB^{2} = AC^{2} + CB^{2} = (x_2 - x_1)^{2} + (y_2 - y_1)^{2}',
          explanation: 'Geometry 4.4 earned this step: the square on the hypotenuse equals the squares on the legs, at the right angle C. The absolute values square to the same things the signed differences do — the signs die here, which is why the formula never asks which quadrant anyone is in.',
        },
        {
          label: 'Take the positive root',
          formula: 'd(A, B) = \\sqrt{(x_2 - x_1)^{2} + (y_2 - y_1)^{2}}',
          explanation: 'Distance is a length, so it is the NONNEGATIVE root. The square root of a sum of squares is symmetric in A and B — swapping the two points flips both differences\u2019 signs and changes nothing — so d(A, B) = d(B, A) falls out of the formula rather than being assumed.',
        },
        {
          label: 'Audit on the pinned witnesses',
          formula: 'd((0,0), (3,4)) = 5, \\quad d((1,2), (4,6)) = 5, \\quad d((-2,3), (6,-1)) = \\sqrt{80}, \\quad d((0,0), (8,15)) = 17',
          explanation: 'Four witnesses, two of them triples: 3-4-5 twice (the second shifted, proving the formula travels — distance is translation-blind), then the 8-by-4 corner landing on the square root of 80, then 8-15-17 landing exactly on 17. The census of the next block reads these four again, slowly.',
        },
      ],
      result: 'The distance formula is Pythagoras at the axis-corner, and it inherits everything Pythagoras earned in Geometry 4.4: validity in every quadrant, symmetry in the two points, and exactness — the formula computes what IS, radical or integer, without a single measurement.',
    },
    {
      kind: 'equation',
      latex: 'd(A, B) = \\sqrt{(x_2 - x_1)^{2} + (y_2 - y_1)^{2}} \\;\\ge\\; 0, \\qquad d(A, B) = d(B, A) \\tag{1.5}',
      note: 'The distance law of the frame: subtract in the same order inside each square, add the squares, root, keep the nonnegative value. Witness of Figure F1: A(−2, 3) to B(6, −1) — legs 8 and 4, distance the square root of 80 = 4√5 ≈ 8.9442719, irrational and exact at once. The formula is quadrant-blind: only the two drops decide.',
    },
    {
      kind: 'figure',
      caption: 'The axis-corner right triangle behind the distance formula, true to scale at 40 pixels per unit. From A(−2, 3) the horizontal leg runs 8 units to the corner C(6, 3); from C the vertical leg drops 4 units to B(6, −1) — crossing the x-axis on the way down, which troubles nothing. Pythagoras at the red right angle prices the hypotenuse: 8² + 4² = 80, so AB = √80 = 4√5 ≈ 8.9442719. One point above the axis, one below, and the corner still lands in the two legs — the formula never asks the quadrant.',
      svg: cg102F1(
        'The axis-corner right triangle behind the distance formula: A(−2, 3) and B(6, −1) joined by the hypotenuse, the corner built at C(6, 3) with legs 8 and 4, and the distance sqrt(80) = 4√5 ≈ 8.9442719',
        'A gold coordinate frame with unit ticks. An orange hypotenuse joins A(−2, 3) to B(6, −1); an amber shaded right triangle fills the corner with legs 8 along the axis direction and 4 down, the right angle marked red at C(6, 3). Labels read the horizontal leg, the vertical leg, and AB = sqrt(80) = 4√5 ≈ 8.9442719, with footnotes explaining that the corner is manufactured from the two addresses and that signs die in the squares.',
      ),
    },
    {
      kind: 'para',
      text: 'The formula is five moves, and the moves deserve to be run as a discipline rather than admired as a display — because the exam pays for speed with accuracy, and the discipline is where the speed comes from. Subtract in ONE order (both differences from the same point to the same point), square (the order stops mattering the instant you do), add, root, and — the move that separates the efficient from the merely correct — SPOT THE TRIPLE before reaching for the root. A sum of two squares that lands on a perfect square is the exam\u2019s fingerprint: the question was built so the answer comes out exact, and the three triples that carry most of the load are 3-4-5, 5-12-13 and 8-15-17. When no triple lands — the square root of 80 in the pinned witness — the honest answer is the radical itself, simplified if it simplifies: 80 = 16 · 5, so the distance is 4√5, and 8.9442719 is an APPROXIMATION to it, never a replacement. The list below is the discipline; the illustrations run it at full length.',
    },
    {
      kind: 'list',
      marker: 'decimal',
      items: [
        'Subtract once, in one fixed order: x₂ − x₁ and y₂ − y₁, both differences travelling the same way — reversed pairs give the same squares, but a habit with one order catches sign slips before they happen.',
        'Square both differences: the signs die here — (−4)² and 4² are the same 16, which is why the formula is quadrant-blind and why |Δx|, |Δy| can replace the signed differences whenever the eye prefers lengths.',
        'Add the squares and AUDIT the sum: 9 + 16, 25 + 144, 64 + 225 — each is a perfect square (25, 169, 289), and each announces a Pythagorean triple: 3-4-5, 5-12-13, 8-15-17.',
        'If a triple lands, take the integer root and move on — exactness is the point. If none lands, simplify the radical by the largest square factor (√80 = 4√5) and leave it there.',
        'Refuse the decimal as a final answer: 8.9442719 is seven-decimal evidence about 4√5, not the value itself — quotes of it belong to prose and captions, the radical belongs in the answer.',
      ],
    },
    {
      kind: 'para',
      text: 'The triple census deserves its Illustration, because running the four pinned witnesses side by side shows the discipline working in four different registers: an origin triple, a travelling triple, an irrational that refuses the root, and a large triple that lands clean. Figure S1, drawn with the exercises below, lays all four corner triangles out to scale.',
    },
    {
      kind: 'example',
      title: 'Illustration 1 — the pinned distance census, four corners in a row',
      steps: [
        'Take (0, 0) to (3, 4): the corner sits at (3, 0); legs 3 and 4; 3² + 4² = 9 + 16 = 25 = 5² — the 3-4-5 triple, distance 5 exactly.',
        'Take (1, 2) to (4, 6): differences 3 and 4 again — the SAME triple one unit right and two up; 25 = 5², distance 5. Distance is translation-blind: the formula counts gaps, not addresses.',
        'Take (−2, 3) to (6, −1): differences 8 and −4; 64 + 16 = 80. No triple — 80 = 16 · 5, so the distance is √80 = 4√5 ≈ 8.9442719, kept in radicals as the exact value.',
        'Take (0, 0) to (8, 15): 64 + 225 = 289 = 17² — the 8-15-17 triple, distance 17, the largest of the pinned witnesses.',
        'Check the symmetry clause on the irrational witness: running the subtraction the other way gives differences −8 and 4, squares unchanged — d(A, B) = d(B, A) without a second computation.',
      ],
      answer: 'The pinned census reads 5, 5, √80 = 4√5 ≈ 8.9442719, and 17 — two exact triples, one honest radical, and the symmetry clause verified on the worst case.',
    },
    {
      kind: 'para',
      text: 'Three computed sides do more than measure a triangle — they NAME it. The distance formula turns any three addresses into three side lengths, and the side lengths decide the type with no diagram and no doubt: two equal sides say isosceles, all three equal say equilateral, and the squares hold the right-angle test of Geometry 4.4 — a right angle lives exactly where the two shorter squares sum to the largest. The witnesses in the table below are the ones this lesson and its exercises will keep returning to: the isosceles family with sides 6, 5, 5; the right triangle carrying the full 5-12-13; and the scalene triangle whose third vertex C(−0.25, 2.9895652) sits on the radius-3 circle about the origin — two sides clean (2 and 3), the third the square root of 14 ≈ 3.7416574, no two equal, no square sum: scalene through and through.',
    },
    {
      kind: 'table',
      caption: 'Triangle-type witnesses: three addresses in, three side lengths out, one verdict each — every row engine-pinned.',
      head: ['Triangle', 'Vertices', 'Sides computed', 'Verdict'],
      rows: [
        ['isosceles', 'A(0, 0), B(6, 0), C(3, 4)', 'AB = 6, AC = √(9 + 16) = 5, BC = √(9 + 16) = 5', 'isosceles — twin legs 5, 5 on base 6; area 12 (census of the shoelace section)'],
        ['right', 'A(2, 2), B(7, 2), C(2, 14)', 'AB = 5, AC = 12, BC = √(25 + 144) = 13', 'right at A — 5² + 12² = 25 + 144 = 169 = 13², the 5-12-13 witness'],
        ['scalene', 'A(0, 0), B(2, 0), C(−0.25, 2.9895652)', 'AB = 2, AC = 3, BC = √14 ≈ 3.7416574', 'scalene — 2, 3, √14: no two equal, and 4 + 9 = 13 ≠ 14, no right angle'],
        ['equilateral attempt', 'A(0, 0), B(4, 0), C(2, 2√3)', 'AB = 4, AC = BC = √(4 + 12) = 4 — but the ordinate 2√3 = 3.4641016 is irrational', 'all sides 4, yet the third vertex is OFF the rational grid — see the impossibility below'],
      ],
    },
    {
      kind: 'para',
      text: 'The last row of the table is the door to a small theorem with a large moral. Suppose someone hands you three RATIONAL addresses — every coordinate a fraction — and claims they form an equilateral triangle. Two things are now simultaneously true and incompatible. First, the area: the shoelace formula of the later section computes area from the coordinates by subtracting, multiplying and halving — all rational operations — so the area of a rational-vertex triangle is a RATIONAL number, no matter how ugly. Second, the equilateral demand: an equilateral triangle of side a has area (√3/4)a² — and if a is rational and nonzero, that quantity is irrational, because √3 is irrational and no rational multiple of an irrational is rational. Rational area versus irrational area: the two cannot both hold, so the triangle cannot exist. The attempt in the table shows the escape hatch honestly — the third vertex C(2, 2√3) has to climb OFF the rational grid, its ordinate 3.4641016 irrational, before the three sides can all equal 4, and the area then lands at 4√3 = 6.9282032, irrational exactly as predicted.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The equilateral impossibility',
      text: 'No nondegenerate equilateral triangle has all three vertices at rational points. Proof in one breath: rational vertices make the shoelace area rational (it is built from the coordinates by rational operations); an equilateral triangle of rational side a ≠ 0 has area (√3/4)a², irrational since √3 is irrational; one area cannot be both. The witness (0, 0), (4, 0), (2, 2√3) pays the price openly: the third ordinate 2√3 = 3.4641016 leaves the grid, and the area 4√3 = 6.9282032 stays irrational — the impossibility visible in the arithmetic. The theorem is this book\u2019s first piece of honest NO: the frame is powerful, and the power has edges worth knowing.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The decimal is evidence, not the answer',
      text: 'The commonest distance-formula sin on a script: writing 8.9442719 (or worse, 8.94) where √80 = 4√5 belongs. The seven-decimal string is a certificate that the radical was EVALUATED; it is not the value. Unless the question demands a decimal — some applied ones do, and then say so — the exact radical is the answer, simplified by the largest square factor: √80 = 4√5, √52 = 2√13, √117 = 3√13. Keep the pinned seven-decimal forms for CHECKING (√80 ≈ 8.9442719, √52 ≈ 7.2111026, √13 ≈ 3.6055513) and for captions, never as the terminal value. Every exercise below that lands on a radical expects the radical.',
    },

    /* -------------------------------------------------------------- */
    /* 2. THE FOLD — internal division                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Internal Division' },
    {
      kind: 'para',
      text: 'The distance formula answered HOW FAR. The second metric question of the opening — in WHAT RATIO? — is the business of this fold, and it begins from a picture every geometer trusts: a point P sitting on the segment from A to B, with the two pieces it leaves behind in a fixed ratio AP : PB = m : n. The claim of the section formula is that the ratio alone pins P\u2019s address — no measuring of AP or PB required, only the four coordinates of the two ends and the two integers m, n. The proof is the proof the reference text built its section on, and this book will run it honestly: the same perpendicular drops that read addresses in 1.1 make two similar right triangles, the ratio climbs from the segment onto the drops and the feet, and the formula falls out. The pinned witness throughout is the 1:2 split of A(0, 0) and B(6, 9), which lands at P(2, 3) — the address Figure F2 draws and the derivation verifies by distance at the end.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Internal division',
      text: 'A point P is said to divide the segment joining A(x₁, y₁) and B(x₂, y₂) INTERNALLY in the ratio m : n when P lies on the segment AB and the lengths satisfy AP : PB = m : n. (Internal means strictly between: m, n > 0 and the walk from A to B passes through P, never past it.) The section formula computes the address: $P = \\left(\\dfrac{m x_2 + n x_1}{m + n},\\; \\dfrac{m y_2 + n y_1}{m + n}\\right)$ — Equation (1.6). The pinned witness: A(0, 0), B(6, 9) in the ratio 1 : 2 gives $P = \\left(\\tfrac{1 \\cdot 6 + 2 \\cdot 0}{3},\\; \\tfrac{1 \\cdot 9 + 2 \\cdot 0}{3}\\right) = (2, 3)$.',
    },
    {
      kind: 'figure',
      caption: 'The similar-triangles derivation at the pinned witness, true to scale at 30 pixels per unit. The orange segment runs from A(0, 0) to B(6, 9); the internal point P(2, 3) splits it 1 : 2. The perpendicular drops PM and BN land at M(2, 0) and N(6, 0) with red right angles, and because both drops are perpendicular to the same axis while the angle at A is shared, the small triangle APM is similar to the large triangle ANB — ratio 1 : 3 on every pair of sides: AM : AN = 2 : 6, MP : NB = 3 : 9, AP : AB = 1 : 3. The same 1 : 3 that governs the hypotenuses governs the feet and the drops, which is precisely why the ratio m : n can be read straight onto the coordinates.',
      svg: cg102F2(
        'The section formula derived from similar triangles: the pinned 1 : 2 split of A(0, 0) and B(6, 9) landing at P(2, 3), with the drops PM and BN making triangle APM similar to triangle ANB in the ratio 1 : 3',
        'A gold frame carrying an orange segment from the origin to B(6, 9) with the amber ratio badge 1:2 at P(2, 3). Dashed gold drops fall from P and B to the axis at M(2, 0) and N(6, 0) with red right angles; the small triangle APM is shaded amber and the large triangle ANB faintly shaded. A derivation panel on the right lists the similarity, the three 1 : 3 ratios, and the coordinate arithmetic x = (1·6 + 2·0)/3 = 2, y = (1·9 + 2·0)/3 = 3.',
      ),
    },
    {
      kind: 'derivation',
      title: 'The section formula, proved by the parallel drops',
      statement: 'Claim: if P divides A(x₁, y₁), B(x₂, y₂) internally in the ratio m : n, then x-P = (m x₂ + n x₁)/(m + n) and y-P = (m y₂ + n y₁)/(m + n).',
      steps: [
        {
          label: 'Drop the perpendiculars',
          formula: 'AL \\perp X\'OX, \\quad PM \\perp X\'OX, \\quad BN \\perp X\'OX',
          explanation: 'Drop AL, PM and BN to the x-axis from all three stations. The three drops are parallel — each is perpendicular to the same axis — and the feet sit at the abscissas: L at x₁, M at the unknown x-P, N at x₂. This is the machinery of 1.1 doing new work: the drops are the only measuring sticks the proof will ever need.',
        },
        {
          label: 'Meet the drops with the horizontal through A',
          formula: '\\triangle APM \\sim \\triangle ABN, \\qquad \\text{ratio } \\frac{AP}{AB} = \\frac{m}{m+n}',
          explanation: 'The horizontal line through A meets the P-drop and the B-drop extended, building the two right triangles of Figure F2 — right angles at the shared horizontals, and the angle at A common to both. AA similarity hands over the ratio: since AP : PB = m : n, the whole is AB = AP + PB and AP/AB = m/(m + n).',
        },
        {
          label: 'Climb the ratio onto the feet',
          formula: '\\frac{x_P - x_1}{x_2 - x_1} = \\frac{m}{m + n} \\;\\Rightarrow\\; x_P = \\frac{m x_2 + n x_1}{m + n}',
          explanation: 'In the similar triangles the horizontal legs correspond: the gap from x₁ to the unknown x-P is the m/(m+n) part of the gap from x₁ to x₂. Solve the one linear equation: multiply out, carry the x₁ term across, and the abscissa formula appears — B weighted by m, A weighted by n, over m + n.',
        },
        {
          label: 'Repeat on the vertical side',
          formula: '\\frac{y_P - y_1}{y_2 - y_1} = \\frac{m}{m + n} \\;\\Rightarrow\\; y_P = \\frac{m y_2 + n y_1}{m + n}',
          explanation: 'The corresponding vertical legs — the drops themselves — carry the same ratio, and the same one linear equation gives the ordinate. Nothing in either argument used where the points sat: the formula is quadrant-blind, like the distance formula before it.',
        },
        {
          label: 'Verify the witness by distance',
          formula: 'AP = \\sqrt{13} \\approx 3.6055513, \\qquad PB = 2\\sqrt{13} \\approx 7.2111026',
          explanation: 'The formula claimed (2, 3) for the 1 : 2 split of (0, 0) and (6, 9); the distance formula now audits the claim: AP = the square root of 4 + 9 = √13 ≈ 3.6055513 and PB = the square root of 16 + 36 = √52 = 2√13 ≈ 7.2111026 — and 3.6055513 : 7.2111026 is exactly 1 : 2. Two formulas agreeing is the strongest certificate the frame can issue.',
        },
      ],
      result: 'The section formula (Equation (1.6)) is proved: the ratio m : n travels along the segment onto the drops and the feet by similarity, and the address of the dividing point is a weighted average of the two ends — B weighted by m, A weighted by n, the denominators simply m + n.',
    },
    {
      kind: 'equation',
      latex: 'P = \\left( \\frac{m x_2 + n x_1}{m + n},\\; \\frac{m y_2 + n y_1}{m + n} \\right) \\quad \\text{for } AP : PB = m : n, \\;\\; m, n > 0 \\tag{1.6}',
      note: 'The internal section formula. Read the weights honestly: m multiplies B, the FAR end; n multiplies A, the NEAR end — the coefficients cross. Family: m = n = 1 is the midpoint; 1 : 2 and 2 : 1 are the two trisection points. Witness: (0, 0) and (6, 9) split 1 : 2 land at (2, 3) with AP = √13 ≈ 3.6055513 and PB = 2√13 ≈ 7.2111026 — Figure F2.',
    },
    {
      kind: 'para',
      text: 'Two special ratios are worth naming before the family table collects them, because they carry most of the practical traffic. The MIDPOINT is the 1 : 1 case: m = n = 1 collapses the formula to the half-sums ((x₁ + x₂)/2, (y₁ + y₂)/2) — the most-used formula in all of coordinate geometry, and here it is not a separate memorized item but a clause of Equation (1.6). Its pinned witness: (0, 0) and (6, 9) have midpoint (3, 4.5). The TRISECTION points are the 1 : 2 and 2 : 1 cases: on the segment from (0, 0) to (3, 6), the 1 : 2 division lands at (1, 2) and the 2 : 1 division at (2, 4) — two points cutting the segment into three equal pieces, each one third of the whole. Notice the pairing: swapping m and n reflects the point through the midpoint, because swapping the weights swaps which end gets which weight, and (1, 2) with (2, 4) do indeed balance about (1.5, 3).',
    },
    {
      kind: 'table',
      caption: 'The section-formula family: every division machine is a costume of Equation (1.6) — with its pinned or computed witness.',
      head: ['Division', 'Ratio / parameter', 'Machine', 'Witness'],
      rows: [
        ['midpoint', 'm : n = 1 : 1', 'half-sums ((x₁+x₂)/2, (y₁+y₂)/2)', '(0, 0), (6, 9) → (3, 4.5)'],
        ['trisection, nearer A', '1 : 2', 'P = (B + 2A)/3', '(0, 0), (3, 6) → (1, 2)'],
        ['trisection, nearer B', '2 : 1', 'P = (2B + A)/3', '(0, 0), (3, 6) → (2, 4)'],
        ['internal m : n', 'm, n > 0', 'Equation (1.6)', '(0, 0), (6, 9) split 1 : 2 → (2, 3)'],
        ['external m : n', 'm ≠ n, point outside', 'Equation (1.7) — the next fold', '(0, 0), (6, 9) split 1 : 2 → (−6, −9)'],
        ['lambda, internal', 'λ > 0', 'P = (A + λB)/(1 + λ)', 'λ = 2 on (1, 2) → (4, 6): (3, 4.6666667)'],
        ['lambda, external', 'λ < 0, λ ≠ −1', 'same formula, λ negative', 'λ = −2 on (1, 2) → (4, 6): (7, 10)'],
        ['a line cuts a segment', 'ratio found backwards', 'solve for the cut point, then read AP : PB', 'x + y = 4 cuts (1, 1)–(5, 5) at (2, 2) in 1 : 3'],
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The coefficient cross — m weights B, n weights A',
      text: 'The single most expensive slip of the section: reading AP : PB = m : n as \u201cm weights A\u201d. It does not. In Equation (1.6) the coefficient of the FAR point B is m — the ratio label attached to the NEAR piece AP — and n lands on A. Check it on the witness: the 1 : 2 split of (0, 0) and (6, 9) gives (1·6 + 2·0)/3 = 2, which is NEARER A, exactly as a 1 : 2 demand requires — P has walked only one of the three parts. Had the coefficients not crossed, (2, 3) would have come out (4, 6) and the audit AP = √13, PB = 2√13 would have caught it. Every exercise answer below survives a distance audit; let the audit judge the order.',
    },
    {
      kind: 'para',
      text: 'The lambda form is the same machine with the ratio compressed into a single dial. Write the demand as AP : PB = λ : 1 — one parameter λ instead of two integers — and Equation (1.6) folds up to P = (A + λB)/(1 + λ): the endpoint A plus λ shares of the endpoint B, divided by the total weight 1 + λ. The dial has three regions worth knowing cold. λ > 0 is INTERNAL division — positive weights keep P between A and B, and λ = 1 is the midpoint again. λ = 0 is a degenerate special case worth a glance: P = A itself, zero parts of B. λ < 0, λ ≠ −1, is EXTERNAL division — P jumps off the segment — and that region belongs to the next fold, where it will be priced properly; one preview here: λ = −2 on the segment from (1, 2) to (4, 6) lands at (7, 10), beyond B, with the distances still in the 2 : 1 demand. And λ = −1 is the honest death of the dial: denominator 1 + λ = 0, no finite point — the external 1 : 1 impossibility, exactly the m = n flag of the next section wearing its other costume.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — the lambda dial at λ = 2 and λ = −2',
      steps: [
        'Set the segment: A(1, 2), B(4, 6), and the demand AP : PB = λ : 1 with λ = 2 — P should sit two parts from A, one part from B.',
        'Run the lambda machine: P = (A + λB)/(1 + λ) = ((1, 2) + 2(4, 6))/3 = ((1 + 8)/3, (2 + 12)/3) = (3, 14/3) — the pinned landing (3, 4.6666667).',
        'Audit by distance: AP = the square root of 4 + 64/9 = 10/3, PB = the square root of 1 + 16/9 = 5/3 — ratio 2 : 1, exactly the demand; two formulas agree.',
        'Now the negative dial: λ = −2 gives P = ((1, 2) − 2(4, 6))/(−1) = (−7, −10)/(−1) = (7, 10) — off the segment, beyond B: the external region.',
        'Audit the external landing too: AP = the square root of 36 + 64 = 10, PB = the square root of 9 + 16 = 5 — ratio 2 : 1 preserved, with P outside. Same dial, two regions, one denominator that dies at λ = −1.',
      ],
      answer: 'λ = 2 lands internally at (3, 14/3) = (3, 4.6666667); λ = −2 lands externally at (7, 10); both audited at 2 : 1 by the distance formula — and λ = −1 is the death of the dial (denominator zero).',
    },
    {
      kind: 'para',
      text: 'The section formula also runs BACKWARDS, and the backwards run is a standard exam move: when a LINE cuts a segment at an unknown ratio, find the cut point first, then read the ratio from the two distances — or better, verify the ratio by running Equation (1.6) forwards and watching it reproduce the cut point. The pinned witness: the line x + y = 4 cuts the segment from (1, 1) to (5, 5). Both points lie on y = x, so the cut point satisfies x + x = 4: it is (2, 2) — and it is genuinely ON the segment, its coordinates between the ends\u2019. Now the distances: AP = the square root of 1 + 1 = √2 ≈ 1.4142136 and PB = the square root of 9 + 9 = 3√2 ≈ 4.2426407 — the ratio √2 : 3√2 = 1 : 3. The forward check: Equation (1.6) with m : n = 1 : 3 gives (1·5 + 3·1)/4 = 2 and (1·5 + 3·1)/4 = 2 — the cut point (2, 2) again, the circle closed. Illustration 3 walks it.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — the ratio in which a line cuts a segment',
      steps: [
        'Set the players: the segment from A(1, 1) to B(5, 5) — both ends on y = x — and the cutting line x + y = 4.',
        'Find the cut point: on y = x the line demands x + x = 4, so x = 2 and the cut lands at P(2, 2); check it lies between the ends: 1 ≤ 2 ≤ 5 on both coordinates.',
        'Measure the two pieces: AP = √((2−1)² + (2−1)²) = √2 ≈ 1.4142136; PB = √((5−2)² + (5−2)²) = √18 = 3√2 ≈ 4.2426407.',
        'Read the ratio: AP : PB = √2 : 3√2 = 1 : 3 — the line cuts the segment in the ratio 1 : 3, P much nearer A.',
        'Close the circle forwards: the section formula with m : n = 1 : 3 returns ((1·5 + 3·1)/4, (1·5 + 3·1)/4) = (2, 2) — the cut point again, the backwards reading certified.',
      ],
      answer: 'The line x + y = 4 cuts the segment (1, 1)–(5, 5) at (2, 2) in the ratio 1 : 3 — measured as √2 : 3√2 and certified by running the section formula forwards to the same point.',
    },

    /* -------------------------------------------------------------- */
    /* 3. THE FOLD — external division                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'External Division' },
    {
      kind: 'para',
      text: 'The second fold lifts the restriction that P must sit between A and B. A point E divides the segment AB EXTERNALLY in the ratio m : n when E lies on the LINE through A and B — outside the segment, on one side or the other — with AE : EB = m : n. There are two outside positions, and the ratio decides which: when m < n the ratio demands the near piece smaller, so E sits beyond A (as with the pinned 1 : 2 witness, where the whole EB is twice the piece AE); when m > n, E sits beyond B. What is surprising is not that such points exist but that the ADDRESS is again forced by the four coordinates and the two integers — a second machine, Equation (1.7), whose denominator is m − n instead of m + n. And the derivation is not a new argument at all: it is the internal machine run on a cleverly renamed segment, which is the kind of economy this book exists to display.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'External division',
      text: 'A point E is said to divide the segment joining A(x₁, y₁) and B(x₂, y₂) EXTERNALLY in the ratio m : n when E lies on the line AB but outside the segment, with AE : EB = m : n and m ≠ n. The external section formula computes the address: $E = \\left(\\dfrac{m x_2 - n x_1}{m - n},\\; \\dfrac{m y_2 - n y_1}{m - n}\\right)$ — Equation (1.7). The pinned witness: A(0, 0), B(6, 9) divided externally 1 : 2 gives $E = \\left(\\tfrac{1 \\cdot 6 - 2 \\cdot 0}{1 - 2},\\; \\tfrac{1 \\cdot 9 - 2 \\cdot 0}{1 - 2}\\right) = (-6, -9)$ — the reflection of B in A.',
    },
    {
      kind: 'derivation',
      title: 'The external formula, proved by the internal route',
      statement: 'Claim: if E divides A(x₁, y₁), B(x₂, y₂) externally in the ratio m : n (m ≠ n), then E = ((m x₂ − n x₁)/(m − n), (m y₂ − n y₁)/(m − n)) — proved by making B an internal divider of a longer segment.',
      steps: [
        {
          label: 'Rename the segment (the case m > n, E beyond B)',
          formula: 'AE : EB = m : n, \\quad PB = EB, \\quad AP = AB + EB',
          explanation: 'E sits beyond B on the line. Look at the LONGER segment from A to E: it contains B as an honest internal point. Its pieces are AB and BP = EB, so whatever the external ratio says about AE and EB also says, internally, where B sits on AE. The external problem has become an internal one with different ends.',
        },
        {
          label: 'Convert the ratio',
          formula: 'AB : BP = (m - n) : n',
          explanation: 'From AE : EB = m : n write EB = (n/m)·AE, so AB = AE − EB = AE·(m − n)/m; hence AB : BP = (m − n)/m : n/m = (m − n) : n. B now divides the segment from A to E INTERNALLY in the ratio (m − n) : n — exactly the route the spec of this fold promised.',
        },
        {
          label: 'Run the internal machine on the renamed ends',
          formula: 'B = \\frac{(m - n)\\,E + n\\,A}{(m - n) + n} = \\frac{(m - n)\\,E + n\\,A}{m}',
          explanation: 'Equation (1.6), applied with ends A and E and ratio (m − n) : n, expresses the KNOWN point B in terms of the unknown E and the known A. The internal machine is being read backwards — no new formula, only new names.',
        },
        {
          label: 'Solve for E',
          formula: 'm\\,B = (m - n)\\,E + n\\,A \\;\\Rightarrow\\; E = \\frac{m\\,B - n\\,A}{m - n}',
          explanation: 'One linear move: multiply by m, isolate the (m − n)E term, divide. The external formula appears with its minus-sign structure in full view — the same weights m, n as the internal formula, but subtracted, over m − n. For m < n (E beyond A) the mirror argument makes A the internal divider of EB in the ratio (n − m) : m, and the algebra lands on the identical formula — so the machine is general, as the witness will now confirm from the other side.',
        },
      ],
      result: 'The external section formula (Equation (1.7)) is proved by reusing the internal one: the point outside is solved for by making the inner endpoint an internal divider of the extended segment. Internal and external division are one machine with two signs — plus for between, minus for outside.',
    },
    {
      kind: 'equation',
      latex: 'E = \\left( \\frac{m x_2 - n x_1}{m - n},\\; \\frac{m y_2 - n y_1}{m - n} \\right) \\quad \\text{for } AE : EB = m : n, \\;\\; m \\ne n \\tag{1.7}',
      note: 'The external section formula — Equation (1.6) with minus signs and the denominator m − n. The lambda dial of the previous fold is the same machine: P = (A + λB)/(1 + λ) with λ < 0. Witness: A(0, 0), B(6, 9) externally 1 : 2 lands at E(−6, −9), the mirror of B in A, with AE = 3√13 ≈ 10.8166538 and EB = 6√13 ≈ 21.6333077 — Figure F3.',
    },
    {
      kind: 'figure',
      caption: 'Internal and external division on one line, true to scale at 18 pixels per unit. The line through A(0, 0) and B(6, 9) carries the internal point P(2, 3) between them — ratio AP : PB = 1 : 2, denominator m + n = 3 — and the external point E(−6, −9) beyond A — ratio AE : EB = 1 : 2, denominator m − n = −1. The distance ledger on the right prices every piece in the same unit: AP = √13 ≈ 3.6055513, PB = 2√13 ≈ 7.2111026, AE = 3√13 ≈ 10.8166538, EB = 6√13 ≈ 21.6333077 — so AE : AP : PB = 3 : 1 : 2, one √13 ruler for the whole line. And the external landing is a reflection in disguise: E = 2A − B, with A itself the midpoint of EB.',
      svg: cg102F3(
        'One line, two machines: the internal 1 : 2 division of A(0, 0) and B(6, 9) landing at P(2, 3) between them, and the external 1 : 2 division landing at E(−6, −9) beyond A, with the distance ledger in multiples of sqrt(13)',
        'Faint axes behind a gold line running from E(−6, −9) up through A(0, 0) and P(2, 3) to B(6, 9), with faint dashed extensions at both ends. Ratio badges 1:2 hang at P (amber) and E (orange), the four points are ringed in their own colors, and a ledger panel on the right lists the four distances in sqrt(13) units with the reflection verdict E = mirror of B in A.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 4 — the pinned external witness, fully audited',
      steps: [
        'State the demand: E divides A(0, 0), B(6, 9) externally with AE : EB = 1 : 2 — the near piece smaller, so E should sit beyond A.',
        'Run Equation (1.7): E = ((1·6 − 2·0)/(1 − 2), (1·9 − 2·0)/(1 − 2)) = (6/(−1), 9/(−1)) = (−6, −9) — the pinned landing, in the expected region beyond A.',
        'Read the structure: E = 2A − B — the mirror of B in A. The external 1 : 2 demand ALWAYS reflects B across A, whatever the segment.',
        'Audit by distance: AE = √(36 + 81) = √117 = 3√13 ≈ 10.8166538; EB = √(144 + 324) = √468 = 6√13 ≈ 21.6333077; the ratio 10.8166538 : 21.6333077 is exactly 1 : 2.',
        'Audit the mirror route too: A should divide EB internally in (n − m) : m = 1 : 1 — the midpoint of E(−6, −9) and B(6, 9) is ((−6 + 6)/2, (−9 + 9)/2) = (0, 0) = A. Three machines, one point, zero gaps.',
      ],
      answer: 'The external 1 : 2 division of A(0, 0) and B(6, 9) is E(−6, −9) — the reflection of B in A, audited by distances 3√13 ≈ 10.8166538 and 6√13 ≈ 21.6333077 and by the midpoint route; Figure S3 lays the whole ruler out.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'When the denominator dies — the m = n flag',
      text: 'Set m = n in Equation (1.7) and the machine divides by zero: there is NO finite point that divides a segment externally in the ratio 1 : 1. The honest reading: AE : EB = 1 : 1 outside the segment would demand AE = EB from a point off the segment — impossible, since a point equidistant from A and B lies on the perpendicular bisector, and the only one of those ON the line AB is the midpoint itself, which is internal. The lambda dial flags it the same way at λ = −1. If an exam question asks for the external 1 : 1 division point, the correct answer is that none exists — and any option that supplies a finite address has already lost. The frame is honest about its edges; so should the reader be.',
    },

    /* -------------------------------------------------------------- */
    /* 4. the shoelace and the area of a polygon                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Shoelace and the Area of a Polygon' },
    {
      kind: 'para',
      text: 'The third metric question — WHAT AREA? — has the most surprising answer of the three, because the surprise is how little machinery it needs. To price a polygon, the shoelace asks only for a WALK: list the vertices in order around the boundary, cross each abscissa with the next ordinate, cross each ordinate with the next abscissa, subtract the two totals, halve. No base, no height, no decomposition into triangles, no trigonometry — one alternating sum, valid for a triangle, a pentagon, or any simple polygon with any number of sides, convex or not. And like everything in this lesson the formula is not an incantation: it is the trapezium arithmetic of Geometry 6.2 wearing coordinates, and the proof below runs it honestly — two strips of area counted on the way out, one strip subtracted on the way back, and every drop cancelling in the expansion.',
    },
    {
      kind: 'figure',
      caption: 'The trapezium-decomposition proof of the shoelace, true to scale at 38 pixels per unit. The triangle A(1, 2), B(3, 7), C(5, 4) is walked with B the apex; the three drops AL, BM, CN (feet at the abscissas 1, 3, 5) raise three trapezia: ALMB with parallel sides 2 and 7 over the gap 2 (area 9), BMNC with sides 7 and 4 over the gap 2 (area 11), and ALNC with sides 2 and 4 over the gap 4 (area 12) — the dashed one, under the closing edge C→A, which must be SUBTRACTED. The two rising strips together cover the triangle plus the dashed strip, so Area = 9 + 11 − 12 = 8. Expanding kills every drop and every width and leaves one alternating sum of cross-products: the shoelace.',
      svg: cg102F4(
        'The trapezium decomposition proof of the shoelace: triangle A(1, 2), B(3, 7), C(5, 4) under three drops to the x-axis, with trapezia ALMB = 9 and BMNC = 11 counted positive and ALNC = 12 subtracted, giving area 8',
        'A gold x-axis with a pale vertical axis; three dashed perpendicular drops from A, B and C land at L, M and N. Two amber-tinted trapezia sit under the rising edges with plus labels 9 and 11; a dashed orange trapezium under the closing edge carries the minus 12; the triangle itself is outlined in bold orange. A derivation panel on the right prices the three trapezia, sums them to 8, and states the expanded cross-product form — the shoelace of Equation (1.8).',
      ),
    },
    {
      kind: 'derivation',
      title: 'The shoelace proved by the trapezium decomposition',
      statement: 'Claim: for a triangle walked A(x₁, y₁), B(x₂, y₂), C(x₃, y₃) with x₁ ≤ x₂ ≤ x₃ and B above AC, the area equals ½[x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)] — one alternating sum, sign set by the walking direction.',
      steps: [
        {
          label: 'Drop and strip',
          formula: 'AL \\perp X\'OX, \\quad BM \\perp X\'OX, \\quad CN \\perp X\'OX',
          explanation: 'Drop AL, BM, CN from the three vertices to the x-axis, feet at the abscissas. The two rising edges AB and BC, the closing edge CA, and the three drops carve the region between the triangle and the axis into three trapezia — Geometry 6.2\u2019s staple figure, mean of parallel sides times the gap.',
        },
        {
          label: 'Two strips count, one strip subtracts',
          formula: '\\text{Area}(ABC) = [ALMB] + [BMNC] - [ALNC]',
          explanation: 'The strips under the two rising edges together cover BOTH the triangle and the strip under the closing edge — so subtracting the closing strip leaves exactly the triangle. On the witness of Figure F4: 9 + 11 − 12 = 8, and the witness triangle\u2019s shoelace will confirm 8 at the end of the derivation.',
        },
        {
          label: 'Price each trapezium',
          formula: '\\tfrac12 (y_1 + y_2)(x_2 - x_1) + \\tfrac12 (y_2 + y_3)(x_3 - x_2) - \\tfrac12 (y_1 + y_3)(x_3 - x_1)',
          explanation: 'Each strip is mean of parallel sides times width: on the witness that is ½(2 + 7)·2 = 9, ½(7 + 4)·2 = 11, and ½(2 + 4)·4 = 12. Keep the sign structure — the closing edge\u2019s strip carries its minus because it is walked backwards.',
        },
        {
          label: 'Expand — everything cancels',
          formula: '\\text{Area} = \\tfrac12 \\left[ x_2 y_1 - x_1 y_2 + x_3 y_2 - x_2 y_3 + x_1 y_3 - x_3 y_1 \\right]',
          explanation: 'Multiply the three means by the three widths and watch the drops and widths annihilate: the products with equal indices (x₁y₁, x₂y₂, x₃y₃) cancel pairwise, leaving six cross-products — each vertex\u2019s coordinates crossed with a neighbour\u2019s. This is the shoelace\u2019s engine room: nothing but products of coordinates survives.',
        },
        {
          label: 'Reorder and certify on the witness',
          formula: '\\text{Area} = \\tfrac12 \\left| x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2) \\right|',
          explanation: 'Regrouping by vertex gives the standard form — each x multiplied by the difference of the two neighbouring y\u2019s. On the witness: ½|1(7 − 4) + 3(4 − 2) + 5(2 − 7)| = ½|3 + 6 − 25| = ½|−16| = 8 — the same 8 the trapezia paid, two routes one answer.',
        },
      ],
      result: 'The shoelace is the trapezium decomposition with the scaffolding removed: for the triangle it is one bracketed alternating sum, and the absolute value forgives the walking direction while the SIGN remembers it — counterclockwise walks pay plus, clockwise walks pay minus.',
    },
    {
      kind: 'equation',
      latex: 'A = \\frac{1}{2} \\left| \\sum_{i=1}^{n} \\left( x_i y_{i+1} - x_{i+1} y_i \\right) \\right|, \\qquad (x_{n+1}, y_{n+1}) = (x_1, y_1) \\tag{1.8}',
      note: 'The shoelace area of any simple polygon whose vertices are walked in order and closed (the first vertex repeated at the end). Triangle form: A = ½|x₁(y₂ − y₃) + x₂(y₃ − y₁) + x₃(y₁ − y₂)|. Signed area: the sum inside is +2A for a counterclockwise walk, −2A for clockwise. Witnesses: the right triangle (0, 0), (6, 0), (0, 9) pays 27; the rectangle 24; the isosceles 12; the pentagon 14.5; the collinear triple exactly 0 — Figure F5.',
    },
    {
      kind: 'para',
      text: 'The walking order is not decoration — it is the difference between an area and a lie, and the discipline is four lines. Walk the vertices IN ORDER around the boundary, each connected to the next, the last back to the first: skipping, shuffling or zig-zagging produces a number, but the number prices the wrong polygon. Counterclockwise walks make the inside sum positive; clockwise walks make it negative; the absolute value forgives the choice, but the sign is worth reading anyway, because it is a free orientation detector — and in later lessons the signed form is the one that generalizes. Reversing the walk flips the sign and nothing else: the same polygon, the same area. And the walk must be CLOSED — either the first vertex repeated at the end of the list or the wrap-around implied by the cyclic subscript y(n+1) = y₁ in Equation (1.8); an unclosed walk is the classic silent error, the one that costs marks without ever producing a wrong-looking number. The census table below prices every witness this lesson has promised, by one machine, in one pass.',
    },
    {
      kind: 'table',
      caption: 'The shoelace census: every area this lesson pinned, priced by Equation (1.8) in a single pass.',
      head: ['Region', 'Walk', 'Cross-product columns', 'Area'],
      rows: [
        ['right triangle', '(0, 0), (6, 0), (0, 9)', 'down 0·0 + 6·9 + 0·0 = 54; up 6·0 + 0·0 + 0·9 = 0', '½|54 − 0| = 27'],
        ['rectangle', '(0, 0), (6, 0), (6, 4), (0, 4)', 'down 48; up 0', '½|48| = 24'],
        ['isosceles triangle', '(0, 0), (6, 0), (3, 4)', 'down 24; up 0', '½|24| = 12 — matches ½ · 6 · 4'],
        ['near-miss triangle', '(1, 2), (3, 4), (5, 7)', 'down 35; up 33', '½|35 − 33| = 1'],
        ['collinear triple', '(1, 2), (3, 4), (5, 6)', 'down 32; up 32', '½|32 − 32| = 0 — exactly collinear'],
        ['pentagon', '(1, 1), (4, 1), (6, 3), (4, 5), (1, 4)', 'down 60; up 31', '½|60 − 31| = 14.5'],
      ],
    },
    {
      kind: 'example',
      title: 'Illustration 5 — the near-miss and the exact zero',
      steps: [
        'Walk the near-miss triangle (1, 2), (3, 4), (5, 7): down-column 1·4 + 3·7 + 5·2 = 4 + 21 + 10 = 35; up-column 3·2 + 5·4 + 1·7 = 6 + 20 + 7 = 33.',
        'Price it: ½|35 − 33| = 1 — the pinned near-miss, a triangle one square unit thin, surviving by a margin of 2 in the raw columns.',
        'Walk the cousin (1, 2), (3, 4), (5, 6): down 1·4 + 3·6 + 5·2 = 32; up 3·2 + 5·4 + 1·6 = 32.',
        'Price it: ½|32 − 32| = 0 — exact zero, and exact zero means EXACT collinearity: the third point sits on the line through the first two (the line y = x + 1).',
        'Read the moral: one unit of x-step changed the columns from equal to unequal by 2 — the shoelace is a collinearity detector with a built-in sensitivity scale, and area zero is the fastest three-point certificate the plane owns.',
      ],
      answer: 'The near-miss triangle (1, 2), (3, 4), (5, 7) has area 1; its collinear cousin (1, 2), (3, 4), (5, 6) has area exactly 0 — the same walk, a two-unit column gap between them.',
    },
    {
      kind: 'para',
      text: 'Collinearity as area zero generalizes to the parameter hunt, and it is a standard exam costume: given two fixed points and a third with an unknown coordinate k, set the shoelace to zero and solve — one linear equation, one answer. The pinned witness: for which k are (1, 1), (3, 2), (k, 5) collinear? The determinant test (twice the signed area) gives (3 − 1)(5 − 1) − (k − 1)(2 − 1) = 8 − (k − 1) = 0, so k = 9 — and indeed the line through (1, 1) and (3, 2) has slope ½ and equation y = (x + 1)/2, which (9, 5) satisfies exactly. Figure S4, drawn with the exercises, walks the carrier line and the determinant panel together. Note what the test does NOT do: area zero is necessary and sufficient for three points on one line, but for four or more points the pairwise structure needs more care — the shoelace prices polygons, and a zero-area quadrilateral is a different conversation (one the exercises skirt honestly).',
    },
    {
      kind: 'figure',
      caption: 'The pentagon shoelace walk at the pinned witness, true to scale at 52 pixels per unit. The walk 1(1, 1) → 2(4, 1) → 3(6, 3) → 4(4, 5) → 5(1, 4) → back to 1 runs counterclockwise — the amber arrows show it — so the inside sum is positive. The down-column totals 1·1 + 4·3 + 6·5 + 4·4 + 1·1 = 60; the up-column totals 4·1 + 6·1 + 4·3 + 1·5 + 1·4 = 31; the area is |60 − 31| ÷ 2 = 29 ÷ 2 = 14.5 — a half unit, because the boundary cuts grid squares. Five vertices, five cross-products, one subtraction: no base, no height, no triangular decomposition anywhere in the computation.',
      svg: cg102F5(
        'The pinned pentagon (1, 1), (4, 1), (6, 3), (4, 5), (1, 4) walked counterclockwise with numbered badges, the walk arrows, and the shoelace columns 60 and 31 giving the area 14.5',
        'A gold frame holding the amber-filled pentagon with its five vertices ringed and badged one to five in walking order and small arrows marking the counterclockwise direction on each edge. A panel on the right lists the walk, the down-column sum 60, the up-column sum 31, and the division 29 ÷ 2 = 14.5, with footnotes on the half-unit landing and the walking order deciding the sign.',
      ),
    },
    {
      kind: 'para',
      text: 'Polygons of more than three sides are where the shoelace leaves every classical formula behind: the pentagon above has no neat base and height, and dissecting it into triangles would take three diagonals and three shoelaces anyway — the walk does all five vertices in one pass and the same six lines of arithmetic. The ONLY hypotheses are that the polygon is simple (its edges do not cross) and that the walk visits the vertices in true boundary order. Grant those, and Equation (1.8) prices n-gons of any shape; break them — walk the vertices out of order, or let the boundary self-intersect — and the machine returns a number, but the number is the algebraic measure of the walk, not the area of anything drawn. That honesty matters in the exercises, where one question deliberately walks a quadrilateral in the wrong order and asks what went wrong.',
    },
    {
      kind: 'para',
      text: 'The shoelace also powers the coordinate tests for the special quadrilaterals, and the cleanest of them runs on the DIAGONALS. Take the four vertices of the pinned parallelogram (1, 2), (7, 2), (9, 6), (3, 6). The two diagonals join (1, 2)–(9, 6) and (7, 2)–(3, 6); their midpoints — two half-sum machine calls — are ((1+9)/2, (2+6)/2) = (5, 4) and ((7+3)/2, (2+6)/2) = (5, 4): the SAME point. One shared midpoint, and the quadrilateral is certified a parallelogram — that is the midpoint test, and it is conclusive on its own. The second computation asks for more: the diagonal LENGTHS are the square root of 64 + 16 = √80 ≈ 8.9442719 and the square root of 16 + 16 = √32 ≈ 5.6568542 — unequal, so the upgrade to rectangle FAILS. The pinned rectangle (0, 0), (6, 0), (6, 4), (0, 4) passes both: midpoints (3, 2) and (3, 2), and both diagonals the square root of 52 = 2√13 ≈ 7.2111026. Figure F6 prices both verdicts side by side.',
    },
    {
      kind: 'figure',
      caption: 'The parallelogram and the rectangle under the diagonal tests, each true to scale at 30 pixels per unit. Left: the parallelogram (1, 2), (7, 2), (9, 6), (3, 6) — its two diagonals cross at the shared midpoint (5, 4), certifying the parallelogram, but their lengths √80 ≈ 8.9442719 and √32 ≈ 5.6568542 disagree, refusing the rectangle upgrade. Right: the rectangle (0, 0), (6, 0), (6, 4), (0, 4) — midpoints (3, 2) shared AND both diagonals √52 = 2√13 ≈ 7.2111026, with the red right angles confirming what the lengths already knew. Two computations per quadrilateral: the midpoints decide the family, the lengths decide the rank.',
      svg: cg102F6(
        'The diagonal tests: the parallelogram (1, 2), (7, 2), (9, 6), (3, 6) passes the shared-midpoint test at (5, 4) but fails the equal-lengths test with sqrt(80) versus sqrt(32), while the rectangle (0, 0), (6, 0), (6, 4), (0, 4) passes both with midpoints (3, 2) and both diagonals sqrt(52)',
        'Two panels divided by a faint rule. The left panel draws the amber parallelogram with its orange and amber diagonals crossing at the ink dot labelled (5, 4) — both midpoints — and prints the unequal diagonal lengths with the red NOT-a-rectangle verdict. The right panel draws the orange-tinted rectangle with red right angles at two corners, its two diagonals crossing at (3, 2), both labelled sqrt(52) = 7.2111026, and the amber rectangle verdict.',
      ),
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The diagonal tests, coordinate edition',
      text: 'A quadrilateral, vertices known: (1) if the two diagonals have the same midpoint, the quadrilateral is a PARALLELOGRAM — one half-sum computation per diagonal, and the pinned witness (1, 2), (7, 2), (9, 6), (3, 6) certifies at (5, 4) = (5, 4). (2) if the diagonals ALSO have equal lengths, the parallelogram is a RECTANGLE — the pinned witness passes with both diagonals √52 = 2√13 ≈ 7.2111026, while the pinned parallelogram fails honestly at √80 ≈ 8.9442719 versus √32 ≈ 5.6568542. (For the record, the side route agrees: adjacent sides (6, 0) and (2, 4) have dot product 12 ≠ 0, no right angle — two machines, one verdict.) Equal midpoints are the parallelogram\u2019s certificate; equal midpoints plus equal lengths are the rectangle\u2019s.',
    },

    /* -------------------------------------------------------------- */
    /* 5. two optimization machines                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Two Optimization Machines' },
    {
      kind: 'para',
      text: 'Everything so far has computed what IS. The last section computes what is BEST: two machines that price an optimum — a smallest sum and a largest difference — over every point of a line, and both run on coordinates alone. The first, Apollonius\u2019 median theorem, is a statement about ANY triangle: the two sides through a vertex, squared and summed, equal twice the median-square plus the half-base-square. Its proof here is not the classical synthetic one but the placement trick the reference course teaches and this chapter can now justify: put the midpoint at the origin and the two base vertices symmetric about it, and the general theorem collapses to two binomial squares. The second machine is the reflection principle: to find the point of a line that minimizes a bent path, FOLD one leg of the path across the line and draw straight. Both machines earn their keep on pinned witnesses — 28 = 2(10 + 4) for the median, √52 = 7.2111026 for the shortest bent path.',
    },
    {
      kind: 'figure',
      caption: 'The Apollonius placement machine at the pinned witness, true to scale at 55 pixels per unit. The base vertices B(−2, 0) and C(2, 0) sit symmetric about the origin — the placement puts the midpoint D(0, 0) at the origin and the base on the x-axis — and the vertex A(1, 3) is wherever it likes. The median AD (amber arrow) runs from the vertex to the midpoint; the squared sides read AB² = 18 and AC² = 10, the median square AD² = 10, the half-base square BD² = 4 — and the theorem\u2019s verdict: 18 + 10 = 28 = 2(10 + 4). The panel on the right runs the general placement: B(−k, 0), C(k, 0), A = (u, v), and the two binomial squares collapse to 2u² + 2v² + 2k², in which every parameter dies.',
      svg: cg102F7(
        'The Apollonius witness placed for proof: B(−2, 0) and C(2, 0) symmetric about the origin, the median AD from A(1, 3) to the midpoint D(0, 0), and the squared verdict AB² + AC² = 28 = 2(AD² + BD²) = 2(10 + 4)',
        'A gold frame with the base on the x-axis, the triangle shaded pale amber, the median drawn as an amber arrow to the ink midpoint dot with equal ticks on the two half-base pieces. Halo labels price AB² = 18, AC² = 10, AD² = 10 and the half-base 2 and 2, and a placement panel on the right derives the general case with B(−k, 0), C(k, 0) and A = (u, v).',
      ),
    },
    {
      kind: 'derivation',
      title: 'Apollonius proved by placement',
      statement: 'Claim: in any triangle ABC with D the midpoint of BC, the squares satisfy AB² + AC² = 2(AD² + BD²) — the median theorem, proved by placing D at the origin.',
      steps: [
        {
          label: 'Make the placement',
          formula: 'D = (0, 0), \\quad B = (-k, 0), \\quad C = (k, 0), \\quad A = (u, v)',
          explanation: 'Every distance in the theorem survives a rigid move — the translation machine of 1.1 plus a rotation — so the proof may PLACE the triangle wherever computation is easiest. Put the midpoint D at the origin and the base on the x-axis: the symmetry of the midpoint then forces B and C to the mirror positions (−k, 0) and (k, 0), while the vertex A keeps the general address (u, v). Nothing is lost: k, u, v still range over every triangle.',
        },
        {
          label: 'Square the two sides',
          formula: 'AB^{2} = (u + k)^{2} + v^{2}, \\qquad AC^{2} = (u - k)^{2} + v^{2}',
          explanation: 'Two distance-formula calls from Equation (1.5): from A(u, v) to B(−k, 0) the differences are u + k and v; to C(k, 0) they are u − k and v. The two expressions differ ONLY in the sign of k — the symmetry the placement bought is already visible in the algebra.',
        },
        {
          label: 'Sum and watch the cross-terms die',
          formula: 'AB^{2} + AC^{2} = 2u^{2} + 2v^{2} + 2k^{2}',
          explanation: 'Expand both binomial squares and add: the ±2uk cross-terms cancel — one plus, one minus, the mirror signature of the placement — leaving twice the squared distance AD² = u² + v² and twice the half-base square BD² = k², each with a factor 2 ready-made.',
        },
        {
          label: 'Recognize the median terms',
          formula: 'AB^{2} + AC^{2} = 2\\left(AD^{2} + BD^{2}\\right)',
          explanation: 'AD is the median from A to the midpoint D: AD² = u² + v². BD is half the base: BD² = k². The collapsed sum is exactly twice their sum — the median theorem, with no synthetic machinery anywhere in sight: two distance calls, one expansion, one cancellation.',
        },
        {
          label: 'Certify on the pinned witness',
          formula: 'AB^{2} + AC^{2} = 18 + 10 = 28 = 2(10 + 4)',
          explanation: 'The witness triangle A(1, 3), B(−2, 0), C(2, 0) already sits in the placed position: AB² = 9 + 9 = 18, AC² = 1 + 9 = 10, AD² = 1 + 9 = 10, BD² = 4 — and 28 = 2(14) on both sides. The witness needed no translation at all; the placement was chosen so the pinned numbers would land in it natively.',
        },
      ],
      result: 'Apollonius in coordinates — Equation (1.9): the median theorem is the statement that (u+k)² + (u−k)² = 2u² + 2k² — the mirror cancellation of the symmetric placement, dressed as a theorem about any triangle. Placement is the proof.',
    },
    {
      kind: 'equation',
      latex: 'AB^{2} + AC^{2} = 2\\left(AD^{2} + BD^{2}\\right), \\qquad D = \\text{the midpoint of } BC \\tag{1.9}',
      note: 'Apollonius\u2019 median theorem: the two sides through a vertex, squared and summed, price twice the median-square plus twice the half-base-square. Pinned witness: A(1, 3), B(−2, 0), C(2, 0), D(0, 0) — AB² + AC² = 18 + 10 = 28 = 2(AD² + BD²) = 2(10 + 4) — Figure F7. Placement edition: B(−k, 0), C(k, 0), A = (u, v), and the cross-terms ±2uk cancel.',
    },
    {
      kind: 'example',
      title: 'Illustration 6 — the median theorem audited at the pinned witness',
      steps: [
        'Read the placement: A(1, 3), B(−2, 0), C(2, 0) — the midpoint of BC is ((−2 + 2)/2, (0 + 0)/2) = (0, 0), so D(0, 0) is already at the origin and the base already symmetric.',
        'Square the sides: AB² = (1 + 2)² + 3² = 9 + 9 = 18; AC² = (1 − 2)² + 3² = 1 + 9 = 10. Sum: 28.',
        'Square the median and the half-base: AD² = 1² + 3² = 10; BD² = (−2)² = 4. Twice their sum: 2(10 + 4) = 28.',
        'Compare: 28 = 2(10 + 4) — the theorem holds to the unit, with every square an integer, no radicals anywhere.',
        'Run one more triangle through the same machine to see the placement earn its keep: A(4, 2), B(−1, 0), C(3, 0) has midpoint D(1, 0); square the sides AB² = 5² + 2² = 29 and AC² = 1² + 2² = 5, sum 34; square the median AD² = 3² + 2² = 13 and the half-base BD² = 2² = 4, twice their sum 2(13 + 4) = 34 — the theorem again, this time on a triangle the placement had to translate first.',
      ],
      answer: 'At the pinned witness the median theorem reads 18 + 10 = 28 = 2(10 + 4) exactly, and our own second witness pays 29 + 5 = 34 = 2(13 + 4) — the placement machine general, both audits integer-clean.',
    },
    {
      kind: 'para',
      text: 'The second machine is older than coordinates — the reflection principle — and the frame executes it beautifully. The problem: P(1, 3) and Q(7, 1) sit on the same side of the x-axis, and R may be ANY point of the x-axis; what choice of R makes the bent path PR + RQ as SHORT as possible? The answer is a fold. Reflect Q in the x-axis to Q′(7, −1) — the machine of 1.1, flip the ordinate. For every R on the axis the fold makes RQ = RQ′ (the mirror is the perpendicular bisector of QQ′), so PR + RQ = PR + RQ′ — a bent path to a fixed pair P, Q′. But a bent path between two fixed points is never shorter than the straight one, with equality EXACTLY when R sits on the segment: the straight line from P(1, 3) to Q′(7, −1) crosses the x-axis where 3 − 4·(x − 1)/6 = 0, at x = 5.5 — the winning point R(5.5, 0), and the minimum is PQ′ itself: the square root of 36 + 16 = √52 = 7.2111026, the pinned value. Figure F8 draws the fold, the straight winner, and one losing bent path; Figure S5, with the exercises, races three candidates and prints their totals.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the mirror buys a straight line',
      text: 'The whole machine is the triangle inequality plus one reflection. PR + RQ = PR + RQ′ because the mirror kills the kink: every point of the mirror is equidistant from Q and Q′ (it is the perpendicular bisector — the locus lesson of this chapter will chase that line again). Then PR + RQ′ ≥ PQ′ is the triangle inequality in the triangle P-R-Q′, with equality if and only if P, R, Q′ are COLLINEAR — which pins R uniquely as the crossing of the mirror with the segment PQ′, here (5.5, 0). The same inequality run the other way prices the MAX machine: |PR − RQ| ≤ PQ for every R, with equality when P, R, Q are collinear and R outside the segment — the pinned maximum √40 = 6.3245553 paid at R(10, 0). One inequality, two optima, and the equality conditions are the whole exam answer.',
    },
    {
      kind: 'figure',
      caption: 'The reflection optimization at the pinned witness, true to scale at 52 pixels per unit. The gold x-axis is the mirror; P(1, 3) and Q(7, 1) sit above it; the dashed fold drops Q to its reflection Q′(7, −1). The solid orange straight line P → Q′ is the shortest of all bent paths and crosses the mirror at the winner R(5.5, 0) — the minimum PR + RQ = PQ′ = √52 = 7.2111026. The faint dashed bent path through R₀(3, 0) loses (the ledger box prices it), and the dashed burnt line from P through Q extended to R(10, 0) is the max machine: |PR − RQ| peaks there at PQ = √40 = 6.3245553, the pinned maximum.',
      svg: cg102F8(
        'The reflection machine: P(1, 3) and Q(7, 1) above the mirror x-axis, Q folded to Q′(7, −1), the straight orange path through the winner R(5.5, 0) giving the minimum sqrt(52) = 7.2111026, and the collinear extension to R(10, 0) giving the maximum difference sqrt(40) = 6.3245553',
        'A gold mirror axis with tick marks one to ten; ringed points P and Q above, Q′ below with a dashed vertical fold; a solid orange arrow from P through R(5.5, 0) to Q′ marking the shortest path; faint dashed bent paths through R₀(3, 0); a burnt dashed line from P through Q out to R(10, 0) for the difference machine; a ledger box listing the reflection inequality, the equality condition and both pinned values.',
      ),
    },
    {
      kind: 'example',
      title: 'Illustration 7 — both machines priced at the pinned witnesses',
      steps: [
        'Set up the min machine: P(1, 3), Q(7, 1), R free on the x-axis. Reflect: Q′(7, −1). For every R: PR + RQ = PR + RQ′ ≥ PQ′.',
        'Find the equality point: the line from P(1, 3) to Q′(7, −1) has slope −2/3 and meets y = 0 at x = 5.5 — R(5.5, 0), the unique winner.',
        'Price the minimum: PQ′ = √((7 − 1)² + (−1 − 3)²) = √(36 + 16) = √52 = 2√13 ≈ 7.2111026 — the pinned minimum.',
        'Set up the max machine: |PR − RQ| ≤ PQ by the triangle inequality, equality when P, R, Q are collinear with R beyond the segment — the line PQ meets the axis at x = 10.',
        'Price the maximum: PQ = √(36 + 4) = √40 = 2√10 ≈ 6.3245553, paid at R(10, 0) — and Figure S5\u2019s race shows the losers paying 8.2612972 and 9.0299867 for their bends.',
      ],
      answer: 'Min(PR + RQ) = √52 = 2√13 ≈ 7.2111026 at R(5.5, 0); max |PR − RQ| = √40 = 2√10 ≈ 6.3245553 at R(10, 0) — one reflection, one inequality, both optima pinned.',
    },

    /* -------------------------------------------------------------- */
    /* 6. the close — the parameter-free curiosity and the exam shape  */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'The close belongs to a curiosity that could only be discovered by a machine: a triangle whose vertices move with a parameter t, yet whose area ignores t completely. Walk the shoelace on the triangle (t, t − 2), (t + 2, t + 2), (t + 3, t) — three points that slide bodily along the plane as t changes. At t = 1 the vertices are (1, −1), (3, 3), (4, 1) and the shoelace columns pay 2 and 10 for a signed sum of −8, area 4. At t = 5 the vertices are (5, 3), (7, 7), (8, 5) and the columns pay 94 and 102 — the same signed sum −8, the same area 4. Two witnesses, one coincidence? No: the derivation block below runs the walk symbolically and the parameter cancels term by term — the area is 4 for EVERY t, because the triangle does not change shape as it slides; the parameter moves it, and area is a shape question, not a location question. Translation-invariance, which the distance formula showed in Illustration 1, returns here at the level of area.',
    },
    {
      kind: 'derivation',
      title: 'The parameter-free area, walked symbolically',
      statement: 'Claim: for every real t, the triangle (t, t − 2), (t + 2, t + 2), (t + 3, t) has area exactly 4 — the parameter cancels in the shoelace.',
      steps: [
        {
          label: 'Walk the three cross-products',
          formula: 't(t + 2) - (t + 2)(t - 2) + (t + 2)t - (t + 3)(t + 2) + (t + 3)(t - 2) - t \\cdot t',
          explanation: 'The shoelace sum of Equation (1.8) with the parameterized vertices in walking order: each vertex crossed with the next, three times, closed back to the first. Every entry is a product of two t-expressions, so every entry expands to quadratics in t.',
        },
        {
          label: 'Expand each pair',
          formula: '(t^{2} + 2t) - (t^{2} - 4) + (t^{2} + 2t) - (t^{2} + 5t + 6) + (t^{2} + t - 6) - t^{2}',
          explanation: 'Four quadratics and two linears — and now the t² arithmetic announces itself: two of the expanded products carry +t², four carry −t² when the subtraction distributes. Count them: the t² terms are 1 − 1 + 1 − 1 + 1 − 1 = 0 — three plus, three minus. All six die.',
        },
        {
          label: 'Watch t cancel with it',
          formula: '(2t + 4) + (-3t - 6) + (t - 6) = -8',
          explanation: 'What survives is linear in t: 2t − 3t + t = 0 — the parameter cancels with the quadratics — leaving the constant 4 − 6 − 6 = −8. The signed sum is −8 independent of t: negative because the walk as parameterized runs clockwise, magnitude 8 because the shape never changes.',
        },
        {
          label: 'Halve and verify at the pinned witnesses',
          formula: 'A = \\tfrac{|{-8}|}{2} = 4 \\quad \\text{at } t = 1 \\text{ and at } t = 5',
          explanation: 'Area 4, for every t — and the engine\u2019s two witnesses confirm it numerically: at t = 1 the walk pays 2 − 10 = −8; at t = 5 it pays 94 − 102 = −8; both halve to 4. The curiosity is a theorem: a translating triangle\u2019s area cannot hear the translation.',
        },
      ],
      result: 'Area 4 for every t — the parameter-free triangle. The shoelace did not just compute the area; it PROVED the invariance, which is what happens when a formula is strong enough to carry symbols instead of numbers.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The exam shape of this lesson, with the pinned numbers',
      text: 'The paper asks five costumes. (1) DISTANCE with triple-spotting: run the corner, audit the sum of squares — 3-4-5 lands 5, 5-12-13 lands 13, 8-15-17 lands 17, and no triple means the simplified radical (√80 = 4√5, never the bare decimal 8.9442719). (2) SECTION FORMULA, internal: weights cross — the 1 : 2 split of (0, 0) and (6, 9) is (2, 3) with AP = √13 ≈ 3.6055513 and PB = 2√13 ≈ 7.2111026; the midpoint clause at (3, 4.5) and the trisection pair (1, 2), (2, 4) ride the same formula. (3) EXTERNAL and lambda: minus signs and the m − n denominator — the 1 : 2 external of the same segment is (−6, −9), λ = 2 on (1, 2) → (4, 6) lands (3, 4.6666667), and m = n has NO point. (4) SHOELACE and collinearity: the near-miss (1, 2), (3, 4), (5, 7) pays 1, the collinear cousin pays 0, the parameter hunt (1, 1), (3, 2), (k, 5) gives k = 9, and parallelogram/rectangle verdicts run on shared midpoints (5, 4) plus diagonal equality (√80 vs √32 refuses; √52 = 7.2111026 twice confirms). (5) THE MACHINES: Apollonius 28 = 2(10 + 4), reflection min √52 = 7.2111026 and max √40 = 6.3245553. Before any keystroke, run the pinned witnesses from this callout — every one was computed before this lesson was written.',
    },
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The distance between (−2, 3) and (6, −1) is √80. Its exact simplified form is',
          options: [
            '8 — the horizontal leg carries the distance; the vertical leg 4 is direction, not length',
            '12 — the legs 8 and 4 walked in succession',
            '√89 — the corner misread at (6, 2), making the legs 8 and 5',
            '2√20 — the standard form keeps the smallest square factor inside',
            '4√5 — since 80 = 16 · 5; the decimal 8.9442719 is only a check, never the answer',
          ],
          answer: 4,
          explain: 'Run the corner honestly: differences 8 and −4, squares 64 and 16, sum 80. Then simplify by the LARGEST square factor: 80 = 16 · 5, so √80 = 4√5 — option (e). Option (a) confuses a leg with the hypotenuse: the vertical drop is a real leg, and Pythagoras forbids discarding it. Option (b) adds the legs as if the path bent at the corner instead of cutting straight — the walking distance, not the distance. Option (c) builds the corner at the wrong point: the corner of (−2, 3) and (6, −1) is (6, 3), with legs 8 and 4, and 64 + 16 = 80, not 89. Option (d) half-does the simplification — 20 = 4 · 5 still hides a square factor, so 2√20 is unsimplified; the exam\u2019s standard is the largest square out: 4√5. The decimal 8.9442719 belongs in prose and captions as a check, exactly as the warn box ruled.',
        },
        {
          q: 'P divides A(0, 0) and B(6, 9) internally in the ratio AP : PB = 1 : 2. Where does P land?',
          options: [
            '(2, 3) — the section formula weights B by m = 1 and A by n = 2, over 3',
            '(4, 6) — the weights applied without crossing: B by 2, A by 1',
            '(3, 4.5) — the midpoint, where every internal split begins',
            '(1, 2) — a trisection point of some segment, though not of this one',
            '(−6, −9) — the external division of the same segment in the same ratio',
          ],
          answer: 0,
          explain: 'The coefficients CROSS: AP : PB = m : n weights the far end B by m = 1 and the near end A by n = 2 — P = ((1·6 + 2·0)/3, (1·9 + 2·0)/3) = (2, 3), option (a). The distance audit certifies it: AP = √13 ≈ 3.6055513 and PB = 2√13 ≈ 7.2111026, exactly 1 : 2. Option (b) is the coefficient-cross slip priced in the warn box — (4, 6) is the 2 : 1 landing, twice as far from A as the demand allows. Option (c) answers a different question: (3, 4.5) is the 1 : 1 midpoint. Option (d) is the trisection witness of the segment (0, 0)–(3, 6), not of this one — right machine, wrong segment. Option (e) is the external machine\u2019s answer: (−6, −9) divides the SAME segment in the SAME ratio but externally, beyond A — the distinction this lesson spent a whole fold earning.',
        },
        {
          q: 'E divides A(x₁, y₁) and B(x₂, y₂) externally in the ratio AE : EB = m : n, with m ≠ n. The external section formula is',
          options: [
            '((m x₂ + n x₁)/(m + n), (m y₂ + n y₁)/(m + n)) — the internal formula; external division needs no new machine',
            '((n x₂ + m x₁)/(m + n), (n y₂ + m y₁)/(m + n)) — the internal formula with the weights swapped',
            '((m x₂ − n x₁)/(m + n), (m y₂ − n y₁)/(m + n)) — minus signs, but the internal denominator kept',
            '((n x₂ − m x₁)/(m − n), (n y₂ − m y₁)/(m − n)) — the weights swapped as well as the signs',
            '((m x₂ − n x₁)/(m − n), (m y₂ − n y₁)/(m − n)) — the internal weights, minus signs, and the m − n denominator',
          ],
          answer: 4,
          explain: 'The external formula is Equation (1.7): the same crossed weights as the internal case — m on the far end B, n on the near end A — but SUBTRACTED, over m − n: option (e). The derivation earned exactly that shape by the internal route: B divides the extended segment AE internally in (m − n) : n, and solving the internal machine for E produces the minus signs and the new denominator together. Option (a) is the internal machine — it always lands BETWEEN the ends, never outside. Option (b) swaps the weights, which changes the ratio demanded, not the region. Option (c) gets the minus signs but keeps m + n below — the hybrid that every audit catches: on the pinned witness it returns ((6 − 0)/3, (9 − 0)/3) = (2, 3), the INTERNAL point, not the external (−6, −9). Option (d) swaps the weights on top of the signs — the mirror error. Check every external answer against the witness: A(0, 0), B(6, 9) externally 1 : 2 must land (−6, −9), with AE = 3√13 ≈ 10.8166538 and EB = 6√13 ≈ 21.6333077.',
        },
        {
          q: 'The shoelace area of the triangle (1, 2), (3, 4), (5, 7) is',
          options: [
            '0 — the three points are collinear, so the walk pays nothing',
            '1 — half of |35 − 33|: the near-miss that survives by two column units',
            '2 — the raw difference of the columns, the halving forgotten',
            '33 — the up-column total, mistaken for the area itself',
            '68 — the two columns added instead of subtracted',
          ],
          answer: 1,
          explain: 'Walk the columns: down, x₁y₂ + x₂y₃ + x₃y₁ = 1·4 + 3·7 + 5·2 = 35; up, x₂y₁ + x₃y₂ + x₁y₃ = 3·2 + 5·4 + 1·7 = 33. The area is half the DIFFERENCE: ½|35 − 33| = 1 — option (b), the pinned near-miss: a genuine triangle, one square unit thin. Option (a) describes the cousin (1, 2), (3, 4), (5, 6), whose columns tie at 32 — collinear, area exactly 0; this triangle\u2019s columns do not tie. Option (c) forgets the ½ — the raw difference 2 is TWICE the area, the most common shoelace slip on a script. Option (d) mistakes one column for the answer; neither column alone is anything at all — only their difference is. Option (e) adds the columns, an operation the formula never requests: 68 is not twice anything here (2 · 33 ≠ 68, 2 · 35 ≠ 68). The near-miss is the whole moral: two units of column gap, one unit of area — the sensitivity scale the collinearity test runs on.',
        },
        {
          q: 'Which single computation certifies that a quadrilateral is a parallelogram?',
          options: [
            'the two diagonals share one midpoint — (5, 4) = (5, 4) on the pinned witness',
            'the two diagonals have equal lengths — √52 = √52 on the rectangle witness',
            'the four sides are all unequal — scalene sides force the opposite sides parallel',
            'one diagonal is longer than both diagonals of the pinned rectangle',
            'the shoelace area is a half-integer — every parallelogram cuts grid squares',
          ],
          answer: 0,
          explain: 'The midpoint test decides the family: if the two diagonals have the same midpoint, each diagonal bisects the other, and that is exactly the parallelogram\u2019s defining property — option (a), certified on the pinned witness (1, 2), (7, 2), (9, 6), (3, 6), whose diagonal midpoints are both (5, 4). Option (b) prices the RANK, not the family: equal diagonals upgrade a parallelogram to a rectangle (the pinned rectangle\u2019s √52 = 2√13 ≈ 7.2111026 twice), but unequal diagonals do not stop the pinned witness from being a parallelogram — its diagonals are √80 ≈ 8.9442719 and √32 ≈ 5.6568542, and it is one anyway. Option (c) is backwards: equal OPPOSITE sides (or parallel opposite sides) make the parallelogram; scalene sides prove nothing. Option (d) invents a test no theorem states. Option (e) confuses a possible CONSEQUENCE of nice coordinates with a certificate — half-integer areas appear wherever boundaries cut grid squares, parallelogram or not. Two computations, two ranks: shared midpoints for the parallelogram, shared midpoints plus equal lengths for the rectangle.',
        },
      ],
    },

    {
      kind: 'exercises',
      title: 'Exercises 1.2',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Find the distance between (2, 3) and (7, 15).',
              solution: [
                'Split the differences: run x₂ − x₁ = 7 − 2 = 5, rise y₂ − y₁ = 15 − 3 = 12.',
                'Now, apply the distance formula: d = sqrt(5² + 12²) = sqrt(25 + 144) = sqrt(169).',
                'Check the triple-spotting discipline: 5-12-13 is a Pythagorean triple, so the hypotenuse is a whole number — no radicals survive.',
                'Hence d((2, 3), (7, 15)) = 13.',
              ],
              answer: '13',
            },
            {
              q: 'State the midpoint of the segment joining (−2, 3) and (6, −1).',
              solution: [
                'Take the midpoint clause of Equation (1.6): the 1 : 1 case, half-sums of each coordinate.',
                'Split the sums: x = (−2 + 6)/2 = 4/2 = 2, y = (3 + (−1))/2 = 2/2 = 1.',
                'So, the midpoint is (2, 1) — each coordinate the average of the two ends, exactly as the weights m = n = 1 demand.',
                'Hence the midpoint is (2, 1).',
              ],
              answer: '(2, 1)',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Find the point that divides the segment from (0, 0) to (5, 10) internally in the ratio 2 : 3.',
              solution: [
                'Split the section formula (Equation (1.6)) open: m = 2, n = 3, the crossed weights — B weighted by m, A by n.',
                'Now, compute the abscissa: x = (2·5 + 3·0)/(2 + 3) = 10/5 = 2.',
                'Take the ordinate: y = (2·10 + 3·0)/5 = 20/5 = 4.',
                'Check the ratio honestly: AP = sqrt(2² + 4²) = sqrt(20) = 2·sqrt(5); PB = sqrt(3² + 6²) = sqrt(45) = 3·sqrt(5) — the ratio is 2 : 3 as demanded.',
                'Hence the dividing point is (2, 4).',
              ],
              answer: '(2, 4)',
            },
            {
              q: 'Compute the shoelace area of the triangle (0, 0), (8, 0), (0, 6).',
              solution: [
                'Walk the shoelace down: x₁y₂ + x₂y₃ + x₃y₁ = 0·0 + 8·6 + 0·0 = 48.',
                'Take the up-column: x₂y₁ + x₃y₂ + x₁y₃ = 8·0 + 0·6 + 0·0 = 0.',
                'Now, the area is half the difference: ½|48 − 0| = 24.',
                'Check against the right-triangle shortcut: legs 8 and 6 along the axes, area = ½ · 8 · 6 = 24 — the machines agree.',
                'Hence the area is 24 square units.',
              ],
              answer: '24 square units',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Find the point that divides the segment from A(2, 3) to B(8, 12) EXTERNALLY in the ratio 1 : 2, and verify the ratio with distances.',
              solution: [
                'Split Equation (1.7) open: external 1 : 2 means m = 1, n = 2, denominator m − n = −1 — the point lands beyond A.',
                'Now, compute: x = (1·8 − 2·2)/(1 − 2) = (8 − 4)/(−1) = −4; y = (1·12 − 2·3)/(−1) = 6/(−1) = −6.',
                'Take the distance audit: AE = sqrt((−4 − 2)² + (−6 − 3)²) = sqrt(36 + 81) = sqrt(117) = 3·sqrt(13) ≈ 10.8166538.',
                'Check the far leg: EB = sqrt((8 + 4)² + (12 + 6)²) = sqrt(144 + 324) = sqrt(468) = 6·sqrt(13) ≈ 21.6333077.',
                'So, AE : EB = 3·sqrt(13) : 6·sqrt(13) = 1 : 2 exactly — the external ratio certified.',
                'Hence the external division point is (−4, −6), with the ratio 1 : 2 verified by distances.',
              ],
              answer: '(−4, −6), ratio verified AE : EB = 1 : 2',
              figures: [
                {
                  caption: 'The external division witness for Exercise L3-1, true to scale: A(2, 3) and B(8, 12) on the line of slope 1.5, with the external point E(−4, −6) lying beyond A. The legs read AE = 3·sqrt(13) ≈ 10.8166538 and EB = 6·sqrt(13) ≈ 21.6333077 — the demanded ratio 1 : 2, certified by distances.',
                  svg: cg102Svg(760, 260, 'External division 1 : 2 of the segment A(2, 3) to B(8, 12): the point E(−4, −6) beyond A',
                    'A line of slope 1.5 carrying three marked points: E(−4, −6) far left, A(2, 3) in the middle, B(8, 12) upper right. The segment from E to A is labeled AE, the segment from A to B is labeled AB, and a note states AE : EB = 1 : 2 with AE = 3·sqrt(13) and EB = 6·sqrt(13).',
                    [
                      cg102Line(60, 232.5, 500, 1.5, c102.gold, 2.6),
                      cg102Head(505, -0.5, 1, -1.5 / 1.8027756, c102.gold),
                      cg102Poly([[88, 216], [256, 117], [424, 18]], 'none', 0, 'none', 0),
                      cg102Dot(88, 216, c102.orange, 5.5),
                      cg102Dot(256, 117, c102.ink, 5.5),
                      cg102Dot(424, 18, c102.orange, 5.5),
                      cg102Halo(64, 240, 'E (−4, −6) — beyond A', 11.5, c102.mid, 'middle', '700'),
                      cg102Halo(238, 136, 'A (2, 3)', 11.5, c102.ink, 'end', '700'),
                      cg102Halo(430, 14, 'B (8, 12)', 11.5, c102.mid, 'start', '700'),
                      cg102Halo(150, 186, 'AE = 3·sqrt(13) ≈ 10.8166538', 11.5, c102.mid, 'middle', '600'),
                      cg102Halo(330, 62, 'AB continues', 11.5, c102.gold, 'middle', '600'),
                      cg102Rect(480, 40, 226, 64, c102.panel, 0.85, c102.amber, 2),
                      cg102Txt(593, 66, 'AE : EB = 1 : 2 exactly', 12, c102.ink, 'middle', '700'),
                      cg102Txt(593, 90, 'EB = 6·sqrt(13) ≈ 21.6333077', 11.5, c102.mid, 'middle', '600'),
                    ]),
                },
              ],
            },
            {
              q: 'Find the value of k for which the points (1, 2), (3, 4) and (k, 9) are collinear.',
              solution: [
                'Split the slope of the first pair: m = (4 − 2)/(3 − 1) = 2/2 = 1.',
                'Now, collinearity demands the second pair carry the same slope: (9 − 2)/(k − 1) = 1.',
                'Take the algebra straight: 9 − 2 = k − 1, so k = 8.',
                'Check with the shoelace instead: ½|1·4 + 3·9 + 8·2 − 3·2 − 8·4 − 1·9| = ½|4 + 27 + 16 − 6 − 32 − 9| = ½|0| = 0 — collinear confirmed.',
                'Hence k = 8.',
              ],
              answer: 'k = 8',
            },
            {
              q: 'The lambda form: find the point dividing (2, 1) to (6, 5) internally with lambda = 2.',
              solution: [
                'Split the lambda reading: lambda = 2 means AP : PB = 2 : 1, so the point sits twice as far from A as from B.',
                'Now, weight by the lambda machine: x = (2·6 + 1·2)/(2 + 1) = 14/3, y = (2·5 + 1·1)/3 = 11/3.',
                'Take the decimals: (14/3, 11/3) = (4.6666667, 3.6666667).',
                'Check the ratio: AP = sqrt((14/3 − 2)² + (11/3 − 1)²) = sqrt((8/3)² + (8/3)²) = (8/3)·sqrt(2); PB = sqrt((6 − 14/3)² + (5 − 11/3)²) = (4/3)·sqrt(2) — the ratio is 2 : 1 exactly.',
                'Hence the dividing point is (14/3, 11/3) = (4.6666667, 3.6666667).',
              ],
              answer: '(14/3, 11/3) = (4.6666667, 3.6666667)',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Classify the triangle A(3, 7), B(3, 1), C(11, 1) by its sides and angles, and compute its area by the shoelace.',
              solution: [
                'Split the three distances: AB = sqrt((3 − 3)² + (7 − 1)²) = 6; BC = sqrt((11 − 3)² + (1 − 1)²) = 8; CA = sqrt((3 − 11)² + (7 − 1)²) = sqrt(64 + 36) = 10.',
                'Now, spot the triple: 6-8-10 is the 3-4-5 family doubled — the triangle is RIGHT-ANGLED, and the corner sits at B: AB is vertical (x = 3 throughout), BC horizontal (y = 1 throughout), so the angle at B is ninety degrees.',
                'Take the shoelace: down-column 3·1 + 3·1 + 11·7 = 3 + 3 + 77 = 83; up-column 3·7 + 11·1 + 3·1 = 21 + 11 + 3 = 35.',
                'So, area = ½|83 − 35| = ½ · 48 = 24.',
                'Check against the legs: ½ · 6 · 8 = 24 — the machines agree.',
                'Hence right-angled at B with sides 6, 8, 10 and area 24 square units.',
              ],
              answer: 'right-angled at B, sides 6-8-10, area 24 square units',
              figures: [
                {
                  caption: 'The 6-8-10 corner for Exercise L4-1, true to scale: A(3, 7) above B(3, 1), C(11, 1) to the right, the right angle marked at B. AB = 6 vertical, BC = 8 horizontal, CA = 10 the hypotenuse; the shoelace and the leg formula agree on 24 square units.',
                  svg: cg102Svg(760, 260, 'The triangle A(3, 7), B(3, 1), C(11, 1): right angle at B, sides 6-8-10, area 24',
                    'A filled right triangle with vertices A(3, 7) top left, B(3, 1) bottom left, C(11, 1) bottom right, the right angle marked at B, sides labeled 6, 8 and 10, and a badge carrying the area 24.',
                    [
                      cg102Poly([[120, 20], [120, 200], [360, 200]], c102.panel, 0.9, c102.gold, 3),
                      cg102RA(120, 200, 0, -1, 1, 0, 14, c102.red),
                      cg102Dot(120, 20, c102.orange, 5.5),
                      cg102Dot(120, 200, c102.orange, 5.5),
                      cg102Dot(360, 200, c102.orange, 5.5),
                      cg102Txt(100, 12, 'A (3, 7)', 11.5, c102.ink, 'end', '700'),
                      cg102Txt(120, 222, 'B (3, 1) — the right angle', 11.5, c102.ink, 'middle', '700'),
                      cg102Txt(372, 204, 'C (11, 1)', 11.5, c102.ink, 'start', '700'),
                      cg102Txt(102, 110, 'AB = 6', 12, c102.mid, 'end', '700'),
                      cg102Txt(240, 220, 'BC = 8', 12, c102.mid, 'middle', '700'),
                      cg102Txt(258, 96, 'CA = 10 — the triple family, doubled', 12, c102.gold, 'middle', '700'),
                      cg102Badge(560, 70, '24', c102.amber),
                      cg102Txt(560, 110, 'area = ½ · 6 · 8', 12, c102.ink, 'middle', '600'),
                    ]),
                },
              ],
            },
            {
              q: 'Verify Apollonius in coordinates: A(2, 4), B(−1, 1), C(5, 1), with D the midpoint of BC. Confirm AB² + AC² = 2(AD² + BD²).',
              solution: [
                'Split the placement machine: B(−1, 1) and C(5, 1) have midpoint D = (2, 1) — the median from A drops straight down (A and D share x = 2).',
                'Now, the squares: AB² = (2 + 1)² + (4 − 1)² = 9 + 9 = 18; AC² = (2 − 5)² + (4 − 1)² = 9 + 9 = 18.',
                'Take the sum: AB² + AC² = 18 + 18 = 36.',
                'Check the right side: AD² = (2 − 2)² + (4 − 1)² = 9; BD² = (−1 − 2)² + 0² = 9; so 2(AD² + BD²) = 2 · 18 = 36.',
                'So, both sides carry 36 — Apollonius certified on the symmetric placement, where the isosceles shape makes every square a 3-3 pair.',
                'Hence AB² + AC² = 36 = 2(AD² + BD²) = 2(9 + 9) — the same law the pinned witness A(1, 3), B(−2, 0), C(2, 0) carries as 28 = 2(10 + 4).',
              ],
              answer: '36 = 2(9 + 9), verified',
            },
            {
              q: 'P(2, 9) and Q(8, 1) are given. For a point R on the x-axis, find the minimum of PR + RQ and state where the minimum walks.',
              solution: [
                'Split the reflection machine: the x-axis is the mirror, so reflect Q(8, 1) in it — the mirror twin Q′(8, −1).',
                'Now, the straight-line certificate: PR + RQ is minimum exactly when R lies on the straight walk from P to Q′, because PR + RQ = PR + RQ′ and the shortest path between P and Q′ is the line.',
                'Take the distance: min(PR + RQ) = PQ′ = sqrt((8 − 2)² + (−1 − 9)²) = sqrt(36 + 100) = sqrt(136) ≈ 11.6619038.',
                'Check the walking point: the line from P(2, 9) to Q′(8, −1) has slope −10/6 = −5/3; it crosses y = 0 when 0 − 9 = −5/3 · (x − 2), so x − 2 = 27/5, R = (6.4, 0).',
                'Hence the minimum is sqrt(136) ≈ 11.6619038, walked at R = (6.4, 0).',
              ],
              answer: 'sqrt(136) ≈ 11.6619038 at R = (6.4, 0)',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Prove the impossibility theorem for side 2: no equilateral triangle of side 2 has all three vertices on rational coordinates.',
              solution: [
                'Split the supposition: suppose all three vertices carry rational coordinates, and the side is 2.',
                'Now, the shoelace law: every polygon with rational vertices has a RATIONAL area — the shoelace formula adds and multiplies rationals and halves the result, never leaving the rational field.',
                'Take the equilateral demand: an equilateral triangle of side 2 has altitude sqrt(3) (Pythagoras: height² = 4 − 1 = 3), so its area is ½ · 2 · sqrt(3) = sqrt(3) ≈ 1.7320508.',
                'Check the field conflict: sqrt(3) is IRRATIONAL — no rational squared gives 3 — so the demanded area cannot live in the rational field the shoelace builds.',
                'So, the supposition dies: at least one vertex must carry an irrational coordinate.',
                'Hence no equilateral triangle of side 2 stands on three rational vertices — the rational-vertices-rational-area law meets the irrational sqrt(3) and loses.',
              ],
              answer: 'impossible: rational vertices force rational area, but the area would be sqrt(3), irrational',
            },
            {
              q: 'The line 2x + y = 10 cuts the segment from (1, 1) to (7, 7). Find the cutting point and the ratio in which it divides the segment.',
              solution: [
                'Split the segment into parameters: every point of the segment walks (1 + 6t, 1 + 6t), t from 0 to 1 — the segment lies on y = x.',
                'Now, feed the line: 2(1 + 6t) + (1 + 6t) = 10 gives 3 + 18t = 10, so t = 7/18.',
                'Take the point: (1 + 6 · 7/18, 1 + 6 · 7/18) = (1 + 7/3, 1 + 7/3) = (10/3, 10/3).',
                'Check the ratio by distances: AP = sqrt(2) · (10/3 − 1) = sqrt(2) · 7/3; PB = sqrt(2) · (7 − 10/3) = sqrt(2) · 11/3 — the ratio is 7 : 11.',
                'Hence the line cuts the segment at (10/3, 10/3) in the ratio 7 : 11.',
              ],
              answer: '(10/3, 10/3), ratio 7 : 11',
            },
            {
              q: 'Compute the area of the pentagon (2, 1), (6, 1), (8, 4), (5, 8), (1, 5) by the shoelace walk.',
              solution: [
                'Split the down-column: x₁y₂ + x₂y₃ + x₃y₄ + x₄y₅ + x₅y₁ = 2·1 + 6·4 + 8·8 + 5·5 + 1·1 = 2 + 24 + 64 + 25 + 1 = 116.',
                'Now, the up-column: x₂y₁ + x₃y₂ + x₄y₃ + x₅y₄ + x₁y₅ = 6·1 + 8·1 + 5·4 + 1·8 + 2·5 = 6 + 8 + 20 + 8 + 10 = 52.',
                'Take the difference: 116 − 52 = 64.',
                'So, the area is half: ½ · 64 = 32.',
                'Check the walking order: the vertices were listed counterclockwise, so the difference is positive — reversing the order would flip the sign, not the area.',
                'Hence the pentagon covers 32 square units.',
              ],
              answer: '32 square units',
              figures: [
                {
                  caption: 'The shoelace walk for Exercise L5-3, true to scale: the pentagon (2, 1), (6, 1), (8, 4), (5, 8), (1, 5) walked counterclockwise. The columns read 116 down and 52 up, difference 64, area 32 square units.',
                  svg: cg102Svg(760, 260, 'The pentagon (2, 1), (6, 1), (8, 4), (5, 8), (1, 5): area 32 square units',
                    'A filled orange pentagon walked counterclockwise through its five labeled vertices, with a badge carrying the area 32 and a note giving the shoelace columns 116 and 52.',
                    [
                      cg102Poly([[80, 200], [184, 200], [236, 122], [156, 18], [54, 122]], c102.panel2, 0.9, c102.orange, 3),
                      cg102Dot(80, 200, c102.orange, 5),
                      cg102Dot(184, 200, c102.orange, 5),
                      cg102Dot(236, 122, c102.orange, 5),
                      cg102Dot(156, 18, c102.orange, 5),
                      cg102Dot(54, 122, c102.orange, 5),
                      cg102Txt(80, 218, '(2, 1)', 11.5, c102.ink, 'middle', '700'),
                      cg102Txt(196, 218, '(6, 1)', 11.5, c102.ink, 'middle', '700'),
                      cg102Txt(258, 126, '(8, 4)', 11.5, c102.ink, 'start', '700'),
                      cg102Txt(140, 10, '(5, 8)', 11.5, c102.ink, 'end', '700'),
                      cg102Txt(46, 126, '(1, 5)', 11.5, c102.ink, 'end', '700'),
                      cg102Badge(560, 70, '32', c102.orange),
                      cg102Txt(560, 110, '½ |116 − 52| = 32', 12, c102.ink, 'middle', '600'),
                      cg102Txt(560, 140, 'counterclockwise walk', 11.5, c102.mid, 'middle', '600'),
                    ]),
                },
              ],
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'A triangle has sides AB = 4, AC = 3, BC = 2, placed with A(0, 0) and B(4, 0). Compute the exact coordinates of C, and the area of the triangle to seven decimals.',
              solution: [
                'Split the two-circle placement: C satisfies x² + y² = AC² = 9 and (x − 4)² + y² = BC² = 4.',
                'Now, subtract the circles: (x − 4)² − x² = 4 − 9 gives −8x + 16 = −5, so x = 21/8 = 2.625.',
                'Take the altitude: y² = 9 − (21/8)² = (576 − 441)/64 = 135/64, so y = sqrt(135)/8 ≈ 1.4523688 — the scalene 2-3-4 triangle has no nice vertex, exactly as the impossibility theorem predicts.',
                'Check by Heron: s = (3 + 4 + 2)/2 = 4.5, and area = sqrt(4.5 · 1.5 · 0.5 · 2.5) = sqrt(8.4375) ≈ 2.9047375.',
                'So, the shoelace agrees: ½ · base 4 · height sqrt(135)/8 = sqrt(135)/4 ≈ 2.9047375.',
                'Hence C = (21/8, sqrt(135)/8) = (2.625, 1.4523688) and the area is sqrt(135)/4 ≈ 2.9047375 square units.',
              ],
              answer: 'C = (2.625, 1.4523688), area ≈ 2.9047375',
            },
            {
              q: 'Prove that no point E divides a segment AB externally in the ratio 1 : 1 — and say precisely where the algebra dies.',
              solution: [
                'Split the formula: external 1 : 1 feeds m = n = 1 into Equation (1.7), and the denominator m − n = 0 dies.',
                'Now, ask the geometry what the algebra refused: AE = EB with E on the LINE through A and B, outside the segment.',
                'Take the locus reading: AE = EB places E on the perpendicular bisector of AB.',
                'Check the intersection: the perpendicular bisector meets the LINE through A and B exactly once — at the midpoint, which is INSIDE the segment.',
                'So, an external point with AE = EB cannot exist: the perpendicular bisector never touches the line again, and the external branch of the line carries no equal-distance point.',
                'Hence external 1 : 1 division is impossible — the denominator-zero flag is the algebra\u2019s honest picture of a genuine geometric impossibility, not a machine failure.',
              ],
              answer: 'impossible: AE = EB forces E onto the perpendicular bisector, which meets the line AB only at the internal midpoint',
            },
          ],
        },
      ],
    },

    {
      kind: 'formula',
      name: 'The distance formula',
      latex: 'd(A, B) = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}',
      note: 'Pythagoras priced at the axis corner: run and rise are the two legs, the distance is the hypotenuse. Spot the triples — 3-4-5, 5-12-13, 8-15-17 — before reaching for decimals.',
    },
    {
      kind: 'formula',
      name: 'The internal section formula (Equation (1.6))',
      latex: 'P = \\left( \\frac{m x_2 + n x_1}{m + n},\\; \\frac{m y_2 + n y_1}{m + n} \\right), \\quad AP : PB = m : n',
      note: 'The weights CROSS: the far end B is weighted by m, the near end A by n. Midpoint = the 1 : 1 clause; trisection = the 1 : 2 and 2 : 1 clauses.',
    },
    {
      kind: 'formula',
      name: 'The external section formula (Equation (1.7))',
      latex: 'E = \\left( \\frac{m x_2 - n x_1}{m - n},\\; \\frac{m y_2 - n y_1}{m - n} \\right), \\quad m \\ne n',
      note: 'Minus signs and the m − n denominator travel together — earned by the internal route (B divides AE in (m − n) : n). At m = n the formula dies: no external point exists.',
    },
    {
      kind: 'formula',
      name: 'The shoelace for a triangle (Equation (1.8))',
      latex: '\\text{Area} = \\tfrac{1}{2} \\left| x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2) \\right|',
      note: 'Half the absolute difference of the two columns. Collinearity = the difference exactly zero; a rational-vertex area is always rational.',
    },
    {
      kind: 'formula',
      name: 'The shoelace for any polygon',
      latex: '\\text{Area} = \\tfrac{1}{2} \\left| \\sum_{i=1}^{n} (x_i y_{i+1} - x_{i+1} y_i) \\right|',
      note: 'The walk closes the loop (i + 1 wraps to 1). Counterclockwise walks pay positive; the order flips the sign, never the area.',
    },
    {
      kind: 'formula',
      name: 'Apollonius in coordinates',
      latex: 'AB^2 + AC^2 = 2\\left(AD^2 + BD^2\\right), \\quad D = \\text{the midpoint of } BC',
      note: 'The median\u2019s square bookkeeping — proved by placing D at the origin and B, C at (−k, 0), (k, 0). The Apollonius sum is always even.',
    },

    {
      kind: 'terms',
      items: [
        { term: 'the distance formula', def: 'The Pythagoras machine on two addresses: d(A, B) = sqrt((x₂ − x₁)² + (y₂ − y₁)²) — Equation (1.5). Symmetric, non-negative, and at its most honest when a Pythagorean triple lets the radical die whole. Pinned witnesses: 5, 5, sqrt(80) = 8.9442719 = 4·sqrt(5), and 17 on the 8-15-17 triple.' },
        { term: 'Pythagorean triple', def: 'A whole-number leg-leg-hypotenuse family — 3-4-5, 5-12-13, 8-15-17 — that lets a distance computation finish without a radical. The triple-spotting discipline: difference the addresses first, THEN look for the triple, and only compute the decimal as a last-resort check.' },
        { term: 'internal division', def: 'A point P on segment AB with AP : PB = m : n, both weights positive — P strictly between the ends. The address is the crossed-weight average ((m x₂ + n x₁)/(m + n), (m y₂ + n y₁)/(m + n)) — Equation (1.6) — proved by the similar-triangle perpendiculars.' },
        { term: 'the section formula', def: 'The one machine behind every ratio-point problem: crossed weights over the weight sum internally (Equation (1.6)), crossed weights minus, over the weight difference, externally (Equation (1.7)). The midpoint is the 1 : 1 clause; the trisection points are the 1 : 2 and 2 : 1 clauses.' },
        { term: 'external division', def: 'A point E on the LINE through A and B, outside the segment, with AE : EB = m : n. Its formula carries minus signs and the denominator m − n (Equation (1.7)); at m = n the machine dies because no external equal-distance point exists — the algebra\u2019s honest picture of a geometric impossibility.' },
        { term: 'the lambda form', def: 'The section formula re-parametrized by lambda = m/n: the point dividing A to B with AP : PB = lambda : 1 carries the address ((lambda·x_B + x_A)/(1 + lambda), (lambda·y_B + y_A)/(1 + lambda)). Lambda > 0 is internal; lambda < 0 is external (the signs re-cross on the negative branch); lambda = −1 is the forbidden denominator-zero — the external 1 : 1 impossibility priced in the fold. Pinned witness: lambda = 2 on (1, 2) to (4, 6) lands (3, 4.6666667).' },
        { term: 'the shoelace formula', def: 'The area machine: half the absolute difference of the two column sums x_i·y_(i+1) and x_(i+1)·y_i walked around the polygon\u2019s vertices in order — Equation (1.8) for the triangle, the closed-loop sum for any polygon. Proved for the triangle by the trapezium decomposition; generalized by triangulation.' },
        { term: 'signed area', def: 'The half-difference BEFORE the absolute value: positive on a counterclockwise walk, negative on a clockwise one. Reversing the walking order flips the sign, never the magnitude — the shoelace audits the walk you chose while the area stays put.' },
        { term: 'the collinearity test', def: 'Three points are collinear exactly when their shoelace area is ZERO — the down-column and up-column tie. The near-miss matters as much as the zero: (1, 2), (3, 4), (5, 7) has columns 35 and 33, area 1 — one square unit of genuine triangle from two column units of gap.' },
        { term: 'Apollonius\u2019s theorem', def: 'The median\u2019s law: AB² + AC² = 2(AD² + BD²) with D the midpoint of BC — proved by placing D at the origin with B(−k, 0), C(k, 0). Pinned witness: A(1, 3), B(−2, 0), C(2, 0): 18 + 10 = 28 = 2(10 + 4). The sum of the squares to the two ends is always even.' },
      ],
    },

    {
      kind: 'para',
      text: 'The lesson, walked one last time. The distance formula priced every gap in the plane from two addresses — Pythagoras at the axis corner, the triples dying whole, the triangle-type checks sorting isosceles from right from scalene, and the impossibility theorem forbidding the equilateral family from rational ground. The section formula earned its two costumes: internal division as the crossed-weight average, proved by the similar-triangle perpendiculars, with the midpoint and the trisection as its 1 : 1 and 1 : 2 clauses; external division as the minus-signed machine over m − n, proved by the internal route, its denominator-zero death named honestly as the 1 : 1 impossibility. The shoelace measured every region — triangle proved by trapeziums, polygons by the closed walk, collinearity as the exact zero, the near-miss 1 as the sensitivity scale — and the diagonal midpoints sorted parallelograms from rectangles. The optimization machines closed the metric: Apollonius by placement, the reflection principle by the straight-line certificate. Chapter 1.3 takes this metric to the triangle\u2019s centres: centroid, circumcentre, orthocentre and incentre, each one a section-formula or a perpendicular-machine answer, each one priced in coordinates.',
    },
  ],
}
