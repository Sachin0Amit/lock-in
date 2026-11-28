import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — emerald hues,       */
/* c51's teal family hue-shifted to the quadrilateral family)          */
/* ------------------------------------------------------------------ */
const c61 = {
  ink: '#14532d', // primary text — deep emerald ink
  mid: '#15803d', // mid green — axes, primary structure strokes
  teal: '#0f766e', // teal — captions, light strokes, secondary structure
  amber: '#d97706', // connectors, diagonals, motion arrows
  orange: '#ea580c', // accent — highlights, key values
  red: '#dc2626', // refusal / centres / marked points
  green: '#16a34a', // verdict strokes — polygons, green light
  panel: '#dcfce7', // emerald tinted fill
  panel2: '#fef3c7', // amber tinted fill
  sep: '#bbf7d0', // light separators (bar fills)
  faint: '#86efac', // faint dots, grids
  white: '#ffffff',
  paper: '#f0fdf4',
}
const f61 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* geo61 SVG helpers (plain text only — no $, minus is U+2212)         */
/* ------------------------------------------------------------------ */
const geo61Txt = (
  x: number, y: number, s: string,
  size = 13, color = c61.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f61}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const geo61Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c61.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo61Dot = (x: number, y: number, color = c61.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`

const geo61Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo61Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4,
): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}"/>`

const geo61RA = (cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 14, color = c61.ink): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

const geo61Head = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1], u[0]]
  const p1 = [x - u[0] * s + v[0] * s * 0.6, y - u[1] * s + v[1] * s * 0.6]
  const p2 = [x - u[0] * s - v[0] * s * 0.6, y - u[1] * s - v[1] * s * 0.6]
  return `<polygon points="${x},${y} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="${color}"/>`
}

const geo61Arrow = (
  x1: number, y1: number, x2: number, y2: number, color = c61.amber, w = 2,
  dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return geo61Line(x1, y1, x2, y2, color, w, dash) + geo61Head(x2, y2, a, color, 8)
}

/** arc on a circle (screen coords: 0 = east, positive = downward on screen) */
const geo61Arc = (
  cx: number, cy: number, r: number, a0: number, a1: number, color: string, w = 2, dash = '',
): string => {
  const x1 = cx + r * Math.cos(a0), y1 = cy + r * Math.sin(a0)
  const x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1)
  const ccw = a1 < a0
  const big = Math.abs(a1 - a0) > Math.PI ? 1 : 0
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${big} ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

/** n small ticks across a segment at point (x,y), perpendicular to unit direction (ux,uy) */
const geo61Ticks = (
  x: number, y: number, ux: number, uy: number, color: string, n = 1, s = 5.5, gap = 5.5,
): string => {
  const px = -uy, py = ux
  let out = ''
  for (let i = 0; i < n; i++) {
    const off = (i - (n - 1) / 2) * gap
    const bx = x + ux * off, by = y + uy * off
    out += geo61Line(bx - px * s, by - py * s, bx + px * s, by + py * s, color, 2)
  }
  return out
}

/** chevron (arrow-style parallel mark) at (x,y) pointing along unit direction (ux,uy) */
const geo61Chevron = (x: number, y: number, ux: number, uy: number, color: string): string => {
  const px = -uy, py = ux
  const tipx = x + ux * 4.5, tipy = y + uy * 4.5
  const bx = x - ux * 4.5, by = y - uy * 4.5
  return (
    geo61Line(bx + px * 5.5, by + py * 5.5, tipx, tipy, color, 2) +
    geo61Line(bx - px * 5.5, by - py * 5.5, tipx, tipy, color, 2)
  )
}

/** n radial tick marks across an arc of radius r at angle aDeg (screen degrees) */
const geo61ArcTicks = (cx: number, cy: number, r: number, aDeg: number, color: string, n = 1): string => {
  let out = ''
  for (let i = 0; i < n; i++) {
    const a = ((aDeg + (i - (n - 1) / 2) * 7) * Math.PI) / 180
    const ux = Math.cos(a), uy = Math.sin(a)
    out += geo61Line(cx + (r - 5) * ux, cy + (r - 5) * uy, cx + (r + 5) * ux, cy + (r + 5) * uy, color, 2)
  }
  return out
}

const geo61Svg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/** number with the U+2212 minus for SVG text */
const g61num = (n: number): string => (n < 0 ? `−${Math.abs(n)}` : String(n))

/** coordinate grid + axes + tick labels: math point (x, y) sits at pixel (ox + x*u, oy − y*u) */
const geo61Grid = (
  x0: number, x1: number, y0: number, y1: number,
  u: number, ox: number, oy: number, step = 2,
): string => {
  let s = ''
  for (let x = x0; x <= x1; x++) s += geo61Line(ox + x * u, oy - y1 * u, ox + x * u, oy - y0 * u, c61.faint, 1.2)
  for (let y = y0; y <= y1; y++) s += geo61Line(ox + x0 * u, oy - y * u, ox + x1 * u, oy - y * u, c61.faint, 1.2)
  s += geo61Line(ox + x0 * u, oy, ox + x1 * u, oy, c61.mid, 2)
  s += geo61Line(ox, oy - y1 * u, ox, oy - y0 * u, c61.mid, 2)
  for (let x = Math.ceil(x0 / step) * step; x <= x1; x += step) if (x !== 0) s += geo61Txt(ox + x * u, oy + 14, g61num(x), 11, c61.teal)
  for (let y = Math.ceil(y0 / step) * step; y <= y1; y += step) if (y !== 0) s += geo61Txt(ox - 8, oy - y * u + 4, g61num(y), 11, c61.teal, 'end')
  s += geo61Txt(ox - 10, oy + 14, 'O', 11, c61.ink, 'end')
  return s
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the running parallelogram ABCD, both pairs marked  */
/* ------------------------------------------------------------------ */
const geo61Run = (aria: string): string => {
  const parts: string[] = []
  const u = 40, ox = 100, oy = 300
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  parts.push(geo61Txt(320, 22, 'THE RUNNING PARALLELOGRAM ABCD: BOTH PAIRS OF OPPOSITE SIDES PARALLEL', 13, c61.ink, 'middle', '700'))
  parts.push(geo61Grid(-1, 11, -1, 6, u, ox, oy))
  parts.push(geo61Poly([[px(1), py(1)], [px(7), py(1)], [px(9), py(5)], [px(3), py(5)]], c61.panel, 0.35, c61.mid, 3))
  // equality marks: single ticks on the AB/DC pair, double ticks on the AD/BC pair
  parts.push(geo61Ticks(px(4), py(1), 1, 0, c61.ink, 1))
  parts.push(geo61Ticks(px(6), py(5), 1, 0, c61.ink, 1))
  parts.push(geo61Ticks(px(2), py(3), 0.447, -0.894, c61.ink, 2))
  parts.push(geo61Ticks(px(8), py(3), 0.447, -0.894, c61.ink, 2))
  parts.push(geo61Txt(260, 278, 'slope 0 (both)', 12, c61.ink))
  parts.push(geo61Txt(340, 86, 'slope 0 (both)', 12, c61.ink))
  parts.push(geo61Txt(156, 168, 'slope 2 (both)', 12, c61.ink, 'end'))
  parts.push(geo61Txt(443, 194, 'slope 2 (both)', 12, c61.ink, 'start'))
  parts.push(geo61Dot(px(1), py(1), c61.ink, 4.5))
  parts.push(geo61Dot(px(7), py(1), c61.ink, 4.5))
  parts.push(geo61Dot(px(9), py(5), c61.ink, 4.5))
  parts.push(geo61Dot(px(3), py(5), c61.ink, 4.5))
  parts.push(geo61Txt(px(1) - 10, py(1) + 18, 'A (1, 1)', 12.5, c61.ink, 'end'))
  parts.push(geo61Txt(px(7) + 10, py(1) + 18, 'B (7, 1)', 12.5, c61.ink, 'start'))
  parts.push(geo61Txt(px(9) + 8, py(5) - 12, 'C (9, 5)', 12.5, c61.ink, 'start'))
  parts.push(geo61Txt(px(3) - 8, py(5) - 12, 'D (3, 5)', 12.5, c61.ink, 'end'))
  parts.push(geo61Txt(320, 395, 'AB = DC = 6 and AD = BC = 2√5 ≈ 4.4721', 12.5, c61.teal))
  parts.push(geo61Txt(320, 415, 'both pairs parallel: AB ∥ DC (slope 0), AD ∥ BC (slope 2)', 12.5, c61.teal))
  return geo61Svg(640, 430, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — one diagonal, two congruent triangles (ASA ticks)  */
/* ------------------------------------------------------------------ */
const geo61Split = (aria: string): string => {
  const parts: string[] = []
  const u = 40, ox = 100, oy = 300
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  parts.push(geo61Txt(320, 22, 'ONE DIAGONAL SPLITS ABCD INTO TWO CONGRUENT TRIANGLES (ASA)', 13, c61.ink, 'middle', '700'))
  parts.push(geo61Grid(-1, 11, -1, 6, u, ox, oy))
  parts.push(geo61Poly([[px(1), py(1)], [px(7), py(1)], [px(9), py(5)]], c61.panel, 0.35, c61.mid, 2.8))
  parts.push(geo61Poly([[px(9), py(5)], [px(3), py(5)], [px(1), py(1)]], c61.panel2, 0.45, c61.amber, 2.8))
  parts.push(geo61Line(px(1), py(1), px(9), py(5), c61.orange, 2.8, '8 6'))
  // angle arcs: one tick = the BAC/DCA pair, two ticks = the DAC/BCA pair
  parts.push(geo61Arc(px(1), py(1), 30, -26.57 * Math.PI / 180, 0, c61.orange, 2))
  parts.push(geo61ArcTicks(px(1), py(1), 30, -13.3, c61.orange, 1))
  parts.push(geo61Arc(px(1), py(1), 40, -63.43 * Math.PI / 180, -26.57 * Math.PI / 180, c61.teal, 2))
  parts.push(geo61ArcTicks(px(1), py(1), 40, -45, c61.teal, 2))
  parts.push(geo61Arc(px(9), py(5), 30, 153.43 * Math.PI / 180, 180, c61.orange, 2))
  parts.push(geo61ArcTicks(px(9), py(5), 30, 166.7, c61.orange, 1))
  parts.push(geo61Arc(px(9), py(5), 40, 206.57 * Math.PI / 180, 243.43 * Math.PI / 180, c61.teal, 2))
  parts.push(geo61ArcTicks(px(9), py(5), 40, 225, c61.teal, 2))
  parts.push(geo61Txt(316, 200, 'AC shared', 12, c61.orange, 'start'))
  parts.push(geo61Txt(334.7, 222.7, 'ΔABC', 13, c61.mid, 'middle', '700'))
  parts.push(geo61Txt(257, 121, 'ΔCDA', 13, c61.amber, 'middle', '700'))
  parts.push(geo61Dot(px(1), py(1), c61.ink, 4.5))
  parts.push(geo61Dot(px(7), py(1), c61.ink, 4.5))
  parts.push(geo61Dot(px(9), py(5), c61.ink, 4.5))
  parts.push(geo61Dot(px(3), py(5), c61.ink, 4.5))
  parts.push(geo61Txt(px(1) - 10, py(1) + 18, 'A (1, 1)', 12.5, c61.ink, 'end'))
  parts.push(geo61Txt(px(7) + 10, py(1) + 18, 'B (7, 1)', 12.5, c61.ink, 'start'))
  parts.push(geo61Txt(px(9) + 8, py(5) - 12, 'C (9, 5)', 12.5, c61.ink, 'start'))
  parts.push(geo61Txt(px(3) - 8, py(5) - 12, 'D (3, 5)', 12.5, c61.ink, 'end'))
  parts.push(geo61Txt(320, 395, 'one tick: angle BAC = angle DCA (alternate interior)', 12, c61.orange))
  parts.push(geo61Txt(320, 415, 'two ticks: angle DAC = angle BCA — plus AC shared: ASA congruence', 12, c61.teal))
  return geo61Svg(640, 430, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — the angle cascade witness: 70, 110, 70, 110        */
/* ------------------------------------------------------------------ */
const geo61Cascade70 = (aria: string): string => {
  const parts: string[] = []
  const u = 46, ox = 140, oy = 230
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  const t = (70 * Math.PI) / 180
  const S: [number, number] = [px(3 * Math.cos(t)), py(3 * Math.sin(t))]
  const R: [number, number] = [px(5 + 3 * Math.cos(t)), py(3 * Math.sin(t))]
  parts.push(geo61Txt(320, 22, 'THE ANGLE CASCADE WITNESS: 70°, 110°, 70°, 110°', 13, c61.ink, 'middle', '700'))
  parts.push(geo61Grid(-1, 8, -1, 4, u, ox, oy))
  parts.push(geo61Poly([[px(0), py(0)], [px(5), py(0)], R, S], c61.panel, 0.35, c61.mid, 3))
  parts.push(geo61Ticks(px(2.5), py(0), 1, 0, c61.ink, 1))
  parts.push(geo61Ticks(px(6.5), py(2.8191), 1, 0, c61.ink, 1))
  parts.push(geo61Ticks(px(1.5), py(1.4095), Math.cos(t), -Math.sin(t), c61.ink, 2))
  parts.push(geo61Ticks(px(6.5), py(1.4095), Math.cos(t), -Math.sin(t), c61.ink, 2))
  parts.push(geo61Arc(px(0), py(0), 26, -70 * Math.PI / 180, 0, c61.orange, 2.2))
  parts.push(geo61Arc(px(5), py(0), 26, -180 * Math.PI / 180, -110 * Math.PI / 180, c61.orange, 2.2))
  parts.push(geo61Arc(R[0], R[1], 26, 110 * Math.PI / 180, 180 * Math.PI / 180, c61.orange, 2.2))
  parts.push(geo61Arc(S[0], S[1], 26, 0, 110 * Math.PI / 180, c61.orange, 2.2))
  parts.push(geo61Txt(180, 206, '70°', 12.5, c61.orange, 'middle', '700'))
  parts.push(geo61Txt(347, 197, '110°', 12.5, c61.orange, 'middle', '700'))
  parts.push(geo61Txt(402, 125, '70°', 12.5, c61.orange, 'start', '700'))
  parts.push(geo61Txt(216, 128, '110°', 12.5, c61.orange, 'middle', '700'))
  parts.push(geo61Dot(px(0), py(0), c61.ink, 4.5))
  parts.push(geo61Dot(px(5), py(0), c61.ink, 4.5))
  parts.push(geo61Dot(R[0], R[1], c61.ink, 4.5))
  parts.push(geo61Dot(S[0], S[1], c61.ink, 4.5))
  parts.push(geo61Txt(px(0) - 12, py(0) + 18, 'P (0, 0)', 12.5, c61.ink, 'end'))
  parts.push(geo61Txt(px(5) + 12, py(0) + 18, 'Q (5, 0)', 12.5, c61.ink, 'start'))
  parts.push(geo61Txt(R[0] + 12, R[1] - 6, 'R', 12.5, c61.ink, 'start'))
  parts.push(geo61Txt(S[0] - 12, S[1] - 6, 'S', 12.5, c61.ink, 'end'))
  parts.push(geo61Txt(320, 298, 'adjacent angles are supplementary (70 + 110 = 180); opposite angles are equal', 12.5, c61.teal))
  return geo61Svg(640, 320, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the diagonals bisect each other at O (5, 3)        */
/* ------------------------------------------------------------------ */
const geo61Bisect = (aria: string): string => {
  const parts: string[] = []
  const u = 40, ox = 100, oy = 300
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  parts.push(geo61Txt(320, 22, 'THE DIAGONALS BISECT EACH OTHER: O (5, 3) DIVIDES BOTH IN HALF', 13, c61.ink, 'middle', '700'))
  parts.push(geo61Grid(-1, 11, -1, 6, u, ox, oy))
  parts.push(geo61Poly([[px(1), py(1)], [px(7), py(1)], [px(9), py(5)], [px(3), py(5)]], c61.panel, 0.3, c61.mid, 3))
  parts.push(geo61Line(px(1), py(1), px(9), py(5), c61.amber, 2.6, '8 6'))
  parts.push(geo61Line(px(7), py(1), px(3), py(5), c61.orange, 2.6, '8 6'))
  parts.push(geo61Ticks(px(3), py(2), 0.894, -0.447, c61.amber, 1))
  parts.push(geo61Ticks(px(7), py(4), 0.894, -0.447, c61.amber, 1))
  parts.push(geo61Ticks(px(6), py(2), 0.707, 0.707, c61.orange, 2))
  parts.push(geo61Ticks(px(4), py(4), 0.707, 0.707, c61.orange, 2))
  parts.push(geo61Dot(px(5), py(3), c61.red, 5.5))
  parts.push(geo61Txt(369, 191, 'O (5, 3)', 12, c61.red, 'start', '700'))
  parts.push(geo61Dot(px(1), py(1), c61.ink, 4.5))
  parts.push(geo61Dot(px(7), py(1), c61.ink, 4.5))
  parts.push(geo61Dot(px(9), py(5), c61.ink, 4.5))
  parts.push(geo61Dot(px(3), py(5), c61.ink, 4.5))
  parts.push(geo61Txt(px(1) - 10, py(1) + 18, 'A (1, 1)', 12.5, c61.ink, 'end'))
  parts.push(geo61Txt(px(7) + 10, py(1) + 18, 'B (7, 1)', 12.5, c61.ink, 'start'))
  parts.push(geo61Txt(px(9) + 8, py(5) - 12, 'C (9, 5)', 12.5, c61.ink, 'start'))
  parts.push(geo61Txt(px(3) - 8, py(5) - 12, 'D (3, 5)', 12.5, c61.ink, 'end'))
  parts.push(geo61Txt(460, 140, 'AO = OC = √20 ≈ 4.4721', 12, c61.amber, 'start'))
  parts.push(geo61Txt(460, 158, 'BO = OD = 2√2 ≈ 2.8284', 12, c61.orange, 'start'))
  parts.push(geo61Txt(460, 176, 'O divides BOTH diagonals', 11.5, c61.ink, 'start'))
  parts.push(geo61Txt(460, 194, 'in half — G-CO.C.11', 11.5, c61.ink, 'start'))
  parts.push(geo61Txt(320, 395, 'AC = 4√5 ≈ 8.9443 and BD = 4√2 ≈ 5.6569 — unequal, yet equally divided', 12.5, c61.teal))
  parts.push(geo61Txt(320, 415, 'the diagonals bisect each other: O (5, 3) is the midpoint of BOTH', 12.5, c61.teal))
  return geo61Svg(640, 430, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — the three converses, three panels                  */
/* ------------------------------------------------------------------ */
const geo61Converse = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo61Txt(320, 22, 'THE THREE CONVERSES: EACH CONDITION FORCES THE PARALLELOGRAM', 13, c61.ink, 'middle', '700'))
  // panel 1 — both pairs of opposite sides equal
  {
    const A: [number, number] = [68, 157], B: [number, number] = [146, 157], C: [number, number] = [172, 105], D: [number, number] = [94, 105]
    parts.push(geo61Poly([A, B, C, D], c61.panel, 0.4, c61.mid, 2.8))
    parts.push(geo61Ticks(107, 157, 1, 0, c61.ink, 1))
    parts.push(geo61Ticks(133, 105, 1, 0, c61.ink, 1))
    parts.push(geo61Ticks(81, 131, 0.447, -0.894, c61.ink, 2))
    parts.push(geo61Ticks(159, 131, 0.447, -0.894, c61.ink, 2))
    parts.push(geo61Txt(120, 88, 'parallelogram', 11.5, c61.green, 'middle', '700'))
    parts.push(geo61Txt(120, 232, 'equal opposite sides', 11.5, c61.ink))
    parts.push(geo61Txt(120, 250, 'in BOTH pairs', 11.5, c61.teal))
  }
  // panel 2 — ONE pair equal AND parallel
  {
    const A: [number, number] = [278, 157], B: [number, number] = [356, 157], C: [number, number] = [382, 105], D: [number, number] = [304, 105]
    parts.push(geo61Poly([A, B, C, D], c61.panel, 0.4, c61.mid, 2.8))
    parts.push(geo61Ticks(317, 157, 1, 0, c61.ink, 1))
    parts.push(geo61Ticks(343, 105, 1, 0, c61.ink, 1))
    parts.push(geo61Chevron(300, 166, 1, 0, c61.amber))
    parts.push(geo61Chevron(326, 96, 1, 0, c61.amber))
    parts.push(geo61Txt(330, 88, 'parallelogram', 11.5, c61.green, 'middle', '700'))
    parts.push(geo61Txt(330, 232, 'one pair equal AND', 11.5, c61.ink))
    parts.push(geo61Txt(330, 250, 'parallel', 11.5, c61.teal))
  }
  // panel 3 — diagonals bisect each other
  {
    const A: [number, number] = [488, 157], B: [number, number] = [566, 157], C: [number, number] = [592, 105], D: [number, number] = [514, 105]
    parts.push(geo61Poly([A, B, C, D], c61.panel, 0.4, c61.mid, 2.8))
    parts.push(geo61Line(A[0], A[1], C[0], C[1], c61.amber, 2.2, '6 5'))
    parts.push(geo61Line(B[0], B[1], D[0], D[1], c61.orange, 2.2, '6 5'))
    parts.push(geo61Ticks(526, 143, 0.894, -0.447, c61.amber, 1))
    parts.push(geo61Ticks(554, 119, 0.894, -0.447, c61.amber, 1))
    parts.push(geo61Ticks(553, 143, 0.707, 0.707, c61.orange, 1))
    parts.push(geo61Ticks(527, 119, 0.707, 0.707, c61.orange, 1))
    parts.push(geo61Dot(540, 131, c61.red, 4))
    parts.push(geo61Txt(540, 88, 'parallelogram', 11.5, c61.green, 'middle', '700'))
    parts.push(geo61Txt(540, 232, 'diagonals bisect', 11.5, c61.ink))
    parts.push(geo61Txt(540, 250, 'each other', 11.5, c61.teal))
  }
  return geo61Svg(640, 300, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the trap: a quadrilateral that is NOT one          */
/* ------------------------------------------------------------------ */
const geo61Trap = (aria: string): string => {
  const parts: string[] = []
  const u = 44, ox = 110, oy = 330
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  parts.push(geo61Txt(320, 22, 'THE TRAP: FOUR POINTS, FOUR SIDES — BUT NOT A PARALLELOGRAM', 13, c61.ink, 'middle', '700'))
  parts.push(geo61Grid(-1, 7, 0, 5, u, ox, oy))
  parts.push(geo61Poly([[px(0), py(0)], [px(4), py(0)], [px(5), py(3)], [px(1), py(4)]], c61.panel2, 0.4, c61.red, 3))
  parts.push(geo61Dot(px(2.5), py(1.5), c61.teal, 5))
  parts.push(geo61Dot(px(2.5), py(2), c61.orange, 5))
  parts.push(geo61Txt(232, 268, 'M₁', 11.5, c61.teal, 'start'))
  parts.push(geo61Txt(232, 246, 'M₂', 11.5, c61.orange, 'start'))
  parts.push(geo61Txt(196, 254, '0.5 apart', 11, c61.red, 'end'))
  parts.push(geo61Txt(238, 158, 'slope −1/4', 11.5, c61.red))
  parts.push(geo61Txt(198, 314, 'slope 0', 11.5, c61.red))
  parts.push(geo61Dot(px(0), py(0), c61.ink, 4.5))
  parts.push(geo61Dot(px(4), py(0), c61.ink, 4.5))
  parts.push(geo61Dot(px(5), py(3), c61.ink, 4.5))
  parts.push(geo61Dot(px(1), py(4), c61.ink, 4.5))
  parts.push(geo61Txt(px(0) - 12, py(0) + 18, 'A (0, 0)', 12.5, c61.ink, 'end'))
  parts.push(geo61Txt(px(4) + 12, py(0) + 18, 'B (4, 0)', 12.5, c61.ink, 'start'))
  parts.push(geo61Txt(px(5) + 12, py(3) - 2, 'C (5, 3)', 12.5, c61.ink, 'start'))
  parts.push(geo61Txt(px(1) - 12, py(4) - 6, 'D (1, 4)', 12.5, c61.ink, 'end'))
  parts.push(geo61Txt(370, 70, 'vertex law: A + C = (5, 3)', 12, c61.ink, 'start'))
  parts.push(geo61Txt(370, 88, 'but B + D = (5, 4)', 12, c61.orange, 'start'))
  parts.push(geo61Txt(370, 106, 'the diagonal midpoints', 11.5, c61.teal, 'start'))
  parts.push(geo61Txt(370, 124, 'DISAGREE: (2.5, 1.5) vs (2.5, 2)', 12, c61.red, 'start'))
  parts.push(geo61Txt(320, 372, 'two strikes — and the vertex law already convicted it in ten seconds', 12.5, c61.teal))
  return geo61Svg(640, 390, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — THE family tree (nested containers, square meet)   */
/* ------------------------------------------------------------------ */
const geo61Tree = (aria: string): string => {
  const parts: string[] = []
  parts.push(geo61Txt(320, 22, 'THE FAMILY TREE: EACH BOX LIVES INSIDE THE ONE ABOVE IT', 13, c61.ink, 'middle', '700'))
  parts.push(geo61Rect(30, 40, 580, 350, c61.white, 0.6, c61.ink, 2.4))
  parts.push(geo61Rect(50, 80, 540, 290, c61.sep, 0.5, c61.green, 2.4))
  parts.push(geo61Rect(70, 120, 400, 230, c61.panel, 0.8, c61.mid, 2.6))
  parts.push(geo61Rect(90, 160, 210, 170, c61.white, 0.8, c61.teal, 2.6))
  parts.push(geo61Rect(230, 160, 210, 170, c61.white, 0.8, c61.orange, 2.6))
  parts.push(geo61Rect(230, 160, 70, 170, c61.sep, 0.85, c61.green, 2.4))
  parts.push(geo61Txt(40, 62, 'QUADRILATERALS', 13, c61.ink, 'start', '700'))
  parts.push(geo61Txt(155, 62, '— every four-sided figure', 11.5, c61.teal, 'start'))
  parts.push(geo61Txt(60, 102, 'TRAPEZIUMS (inclusive)', 12.5, c61.green, 'start', '700'))
  parts.push(geo61Txt(235, 102, '— at least one pair parallel', 11.5, c61.ink, 'start'))
  parts.push(geo61Txt(80, 142, 'PARALLELOGRAMS', 12.5, c61.mid, 'start', '700'))
  parts.push(geo61Txt(198, 142, '— both pairs parallel', 11.5, c61.ink, 'start'))
  parts.push(geo61Txt(186, 182, 'RECTANGLES', 12.5, c61.teal, 'middle', '700'))
  parts.push(geo61Txt(186, 202, 'diagonals', 11.5, c61.teal))
  parts.push(geo61Txt(186, 220, 'equal', 11.5, c61.teal))
  parts.push(geo61Txt(340, 182, 'RHOMBUSES', 12.5, c61.orange, 'middle', '700'))
  parts.push(geo61Txt(340, 202, 'diagonals', 11.5, c61.orange))
  parts.push(geo61Txt(352, 220, 'perpendicular', 11.5, c61.orange))
  parts.push(geo61Txt(265, 250, 'SQUARES', 12.5, c61.red, 'middle', '700'))
  parts.push(geo61Txt(265, 268, 'BOTH', 11.5, c61.red))
  parts.push(geo61Txt(265, 286, 'families', 11.5, c61.red))
  parts.push(geo61Txt(532, 160, 'other trapeziums', 11.5, c61.green, 'middle'))
  parts.push(geo61Txt(532, 180, 'live here too —', 11.5, c61.green, 'middle'))
  parts.push(geo61Txt(532, 198, 'one pair only', 11.5, c61.green, 'middle'))
  parts.push(geo61Txt(320, 412, 'the square is the MEET: both a rectangle AND a rhombus', 12.5, c61.teal))
  parts.push(geo61Txt(320, 430, 'every parallelogram is a trapezium under the inclusive convention', 12.5, c61.teal))
  return geo61Svg(640, 440, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the rectangle: equal diagonals witnessed           */
/* ------------------------------------------------------------------ */
const geo61RectDiag = (aria: string): string => {
  const parts: string[] = []
  const u = 40, ox = 120, oy = 300
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  parts.push(geo61Txt(320, 22, 'THE RECTANGLE 8×5: ONE RIGHT ANGLE — AND THE DIAGONALS COME OUT EQUAL', 13, c61.ink, 'middle', '700'))
  parts.push(geo61Grid(-1, 10, -1, 6, u, ox, oy))
  parts.push(geo61Poly([[px(0), py(0)], [px(8), py(0)], [px(8), py(5)], [px(0), py(5)]], c61.panel, 0.35, c61.mid, 3))
  parts.push(geo61RA(px(0), py(0), 1, 0, 0, -1, 13, c61.red))
  parts.push(geo61RA(px(8), py(0), -1, 0, 0, -1, 13, c61.red))
  parts.push(geo61RA(px(8), py(5), -1, 0, 0, 1, 13, c61.red))
  parts.push(geo61RA(px(0), py(5), 1, 0, 0, 1, 13, c61.red))
  parts.push(geo61Line(px(0), py(0), px(8), py(5), c61.amber, 2.4, '8 6'))
  parts.push(geo61Line(px(8), py(0), px(0), py(5), c61.orange, 2.4, '8 6'))
  parts.push(geo61Dot(px(4), py(2.5), c61.red, 5))
  parts.push(geo61Txt(292, 190, 'O (4, 2.5)', 12, c61.red, 'start'))
  parts.push(geo61Dot(px(0), py(0), c61.ink, 4.5))
  parts.push(geo61Dot(px(8), py(0), c61.ink, 4.5))
  parts.push(geo61Dot(px(8), py(5), c61.ink, 4.5))
  parts.push(geo61Dot(px(0), py(5), c61.ink, 4.5))
  parts.push(geo61Txt(px(0) - 12, py(0) + 18, 'A (0, 0)', 12.5, c61.ink, 'end'))
  parts.push(geo61Txt(px(8) + 12, py(0) + 18, 'B (8, 0)', 12.5, c61.ink, 'start'))
  parts.push(geo61Txt(px(8) + 12, py(5) - 8, 'C (8, 5)', 12.5, c61.ink, 'start'))
  parts.push(geo61Txt(px(0) - 12, py(5) - 8, 'D (0, 5)', 12.5, c61.ink, 'end'))
  parts.push(geo61Txt(460, 140, 'AC = BD = √89 ≈ 9.4340', 12, c61.amber, 'start'))
  parts.push(geo61Txt(460, 158, 'midpoint (4, 2.5) shared', 11.5, c61.ink, 'start'))
  parts.push(geo61Txt(460, 176, 'equal diagonals:', 11.5, c61.teal, 'start'))
  parts.push(geo61Txt(460, 194, 'the rectangle tell', 11.5, c61.teal, 'start'))
  parts.push(geo61Txt(320, 372, 'one right angle forces them all — and the diagonals come out equal', 12.5, c61.teal))
  return geo61Svg(640, 400, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F9 — the rhombus: perpendicular bisecting diagonals     */
/* ------------------------------------------------------------------ */
const geo61Rhombus10 = (aria: string): string => {
  const parts: string[] = []
  const u = 16, ox = 200, oy = 215
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  parts.push(geo61Txt(320, 22, 'THE RHOMBUS FROM DIAGONALS 10 AND 24: SIDE √(5² + 12²) = 13', 13, c61.ink, 'middle', '700'))
  parts.push(geo61Grid(-6, 6, -12, 12, u, ox, oy))
  parts.push(geo61Poly([[px(-5), py(0)], [px(0), py(12)], [px(5), py(0)], [px(0), py(-12)]], c61.panel, 0.35, c61.mid, 3))
  parts.push(geo61Line(px(-5), py(0), px(5), py(0), c61.amber, 2.6, '8 6'))
  parts.push(geo61Line(px(0), py(12), px(0), py(-12), c61.orange, 2.6, '8 6'))
  parts.push(geo61Ticks(px(2.5), py(0), 1, 0, c61.amber, 1))
  parts.push(geo61Ticks(px(-2.5), py(0), 1, 0, c61.amber, 1))
  parts.push(geo61Ticks(px(0), py(6), 0, 1, c61.orange, 2))
  parts.push(geo61Ticks(px(0), py(-6), 0, 1, c61.orange, 2))
  parts.push(geo61RA(px(0), py(0), 1, 0, 0, 1, 13, c61.red))
  parts.push(geo61Txt(240, 231, '5', 11.5, c61.amber))
  parts.push(geo61Txt(160, 231, '5', 11.5, c61.amber))
  parts.push(geo61Txt(212, 320, '12', 11.5, c61.orange, 'start'))
  parts.push(geo61Txt(212, 110, '12', 11.5, c61.orange, 'start'))
  parts.push(geo61Txt(255, 112, '13', 11.5, c61.ink, 'start'))
  parts.push(geo61Dot(px(-5), py(0), c61.ink, 4.5))
  parts.push(geo61Dot(px(5), py(0), c61.ink, 4.5))
  parts.push(geo61Dot(px(0), py(12), c61.ink, 4.5))
  parts.push(geo61Dot(px(0), py(-12), c61.ink, 4.5))
  parts.push(geo61Txt(px(-5) - 12, py(0) + 4, 'L (−5, 0)', 11.5, c61.ink, 'end'))
  parts.push(geo61Txt(px(5) + 12, py(0) + 4, 'R (5, 0)', 11.5, c61.ink, 'start'))
  parts.push(geo61Txt(px(0) + 12, py(12) - 4, 'T (0, 12)', 11.5, c61.ink, 'start'))
  parts.push(geo61Txt(px(0) + 12, py(-12) + 4, 'B (0, −12)', 11.5, c61.ink, 'start'))
  parts.push(geo61Txt(320, 100, 'side = √(5² + 12²) = 13', 12, c61.ink, 'start'))
  parts.push(geo61Txt(320, 120, 'area = ½ · 10 · 24 = 120', 12, c61.green, 'start'))
  parts.push(geo61Txt(320, 140, 'diagonals ⊥, bisecting', 11.5, c61.teal, 'start'))
  parts.push(geo61Txt(320, 433, 'the diagonals meet at 90° and cut each other in half — every rhombus', 12.5, c61.teal))
  return geo61Svg(640, 440, aria, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F10 — the vertex law: A + C = B + D                     */
/* ------------------------------------------------------------------ */
const geo61VertexLaw = (aria: string): string => {
  const parts: string[] = []
  const u = 36, ox = 90, oy = 310
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  parts.push(geo61Txt(320, 22, 'THE VERTEX LAW: A + C = B + D — ONE SENTENCE, WHOLE BISECTION', 13, c61.ink, 'middle', '700'))
  parts.push(geo61Grid(-1, 11, -1, 6, u, ox, oy))
  parts.push(geo61Poly([[px(1), py(1)], [px(7), py(1)], [px(9), py(5)], [px(3), py(5)]], c61.panel, 0.35, c61.mid, 3))
  parts.push(geo61Line(px(1), py(1), px(9), py(5), c61.amber, 2.4, '8 6'))
  parts.push(geo61Line(px(7), py(1), px(3), py(5), c61.orange, 2.4, '8 6'))
  parts.push(geo61Dot(px(5), py(3), c61.red, 5.5))
  parts.push(geo61Txt(280, 147, 'O (5, 3)', 12, c61.red))
  parts.push(geo61Dot(px(1), py(1), c61.ink, 4.5))
  parts.push(geo61Dot(px(7), py(1), c61.ink, 4.5))
  parts.push(geo61Dot(px(9), py(5), c61.ink, 4.5))
  parts.push(geo61Dot(px(3), py(5), c61.ink, 4.5))
  parts.push(geo61Txt(px(1) - 10, py(1) + 18, 'A (1, 1)', 12.5, c61.ink, 'end'))
  parts.push(geo61Txt(px(7) + 10, py(1) + 18, 'B (7, 1)', 12.5, c61.ink, 'start'))
  parts.push(geo61Txt(px(9) - 8, py(5) - 12, 'C (9, 5)', 12.5, c61.ink, 'end'))
  parts.push(geo61Txt(px(3) - 8, py(5) - 12, 'D (3, 5)', 12.5, c61.ink, 'end'))
  parts.push(geo61Txt(450, 130, 'A + C = (1, 1) + (9, 5)', 11.5, c61.amber, 'start'))
  parts.push(geo61Txt(450, 148, '= (10, 6) = B + D', 11.5, c61.orange, 'start'))
  parts.push(geo61Txt(450, 166, 'half the sum: O (5, 3)', 11.5, c61.ink, 'start'))
  parts.push(geo61Txt(450, 184, 'both diagonals agree', 11.5, c61.teal, 'start'))
  parts.push(geo61Txt(280, 372, 'one sentence reads the bisection: A + C = B + D', 12.5, c61.teal))
  return geo61Svg(640, 400, aria, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES                                                    */
/* ------------------------------------------------------------------ */
const geo61SolTrap = (aria: string): string => {
  const parts: string[] = []
  const u = 40, ox = 90, oy = 280
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  parts.push(geo61Grid(-1, 7, 0, 5, u, ox, oy))
  parts.push(geo61Poly([[px(0), py(0)], [px(4), py(0)], [px(5), py(3)], [px(1), py(4)]], c61.panel2, 0.4, c61.red, 3))
  parts.push(geo61Dot(px(2.5), py(1.5), c61.teal, 5))
  parts.push(geo61Dot(px(2.5), py(2), c61.orange, 5))
  parts.push(geo61Txt(202, 224, 'M₁', 11.5, c61.teal, 'start'))
  parts.push(geo61Txt(202, 204, 'M₂', 11.5, c61.orange, 'start'))
  parts.push(geo61Txt(206, 124, 'slope −1/4', 11.5, c61.red))
  parts.push(geo61Txt(170, 264, 'slope 0', 11.5, c61.red))
  parts.push(geo61Dot(px(0), py(0), c61.ink, 4.5))
  parts.push(geo61Dot(px(4), py(0), c61.ink, 4.5))
  parts.push(geo61Dot(px(5), py(3), c61.ink, 4.5))
  parts.push(geo61Dot(px(1), py(4), c61.ink, 4.5))
  parts.push(geo61Txt(px(0) - 12, py(0) + 16, 'A (0, 0)', 11.5, c61.ink, 'end'))
  parts.push(geo61Txt(px(4) + 12, py(0) + 16, 'B (4, 0)', 11.5, c61.ink, 'start'))
  parts.push(geo61Txt(px(5) + 12, py(3) - 4, 'C (5, 3)', 11.5, c61.ink, 'start'))
  parts.push(geo61Txt(px(1) - 12, py(4) - 8, 'D (1, 4)', 11.5, c61.ink, 'end'))
  parts.push(geo61Txt(260, 340, 'the would-be midpoints miss by 0.5: NOT a parallelogram', 12, c61.teal))
  return geo61Svg(520, 360, aria, parts)
}

const geo61SolRhombus = (aria: string): string => {
  const parts: string[] = []
  const u = 15, ox = 170, oy = 215
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  parts.push(geo61Grid(-6, 6, -12, 12, u, ox, oy))
  parts.push(geo61Poly([[px(-5), py(0)], [px(0), py(12)], [px(5), py(0)], [px(0), py(-12)]], c61.panel, 0.3, c61.mid, 2.6))
  parts.push(geo61Poly([[px(0), py(0)], [px(5), py(0)], [px(0), py(12)]], c61.panel2, 0.5, c61.amber, 3))
  parts.push(geo61RA(px(0), py(0), 1, 0, 0, 1, 12, c61.red))
  parts.push(geo61Txt(207, 231, '5', 11.5, c61.amber))
  parts.push(geo61Txt(180, 129, '12', 11.5, c61.orange, 'start'))
  parts.push(geo61Txt(224, 118, '13', 11.5, c61.ink, 'start'))
  parts.push(geo61Dot(px(-5), py(0), c61.ink, 4))
  parts.push(geo61Dot(px(5), py(0), c61.ink, 4))
  parts.push(geo61Dot(px(0), py(12), c61.ink, 4))
  parts.push(geo61Dot(px(0), py(-12), c61.ink, 4))
  parts.push(geo61Dot(px(0), py(0), c61.red, 4))
  parts.push(geo61Txt(px(5) + 12, py(0) + 4, 'R (5, 0)', 11.5, c61.ink, 'start'))
  parts.push(geo61Txt(px(-5) - 12, py(0) + 4, 'L (−5, 0)', 11.5, c61.ink, 'end'))
  parts.push(geo61Txt(px(0) + 12, py(12) - 5, 'T (0, 12)', 11.5, c61.ink, 'start'))
  parts.push(geo61Txt(px(0) + 12, py(-12) + 4, 'B (0, −12)', 11.5, c61.ink, 'start'))
  parts.push(geo61Txt(320, 80, 'side² = 5² + 12² = 169', 12, c61.amber, 'start'))
  parts.push(geo61Txt(320, 100, 'side = √169 = 13', 12, c61.ink, 'start'))
  parts.push(geo61Txt(320, 120, 'area = ½ · 10 · 24 = 120', 12, c61.green, 'start'))
  parts.push(geo61Txt(260, 433, 'the 5, 12, 13 right triangle hides in every rhombus', 12, c61.teal))
  return geo61Svg(520, 440, aria, parts)
}

const geo61SolCoord = (aria: string): string => {
  const parts: string[] = []
  const u = 36, ox = 80, oy = 250
  const px = (x: number): number => ox + x * u
  const py = (y: number): number => oy - y * u
  parts.push(geo61Grid(-1, 9, -1, 5, u, ox, oy))
  parts.push(geo61Poly([[px(0), py(0)], [px(6), py(0)], [px(8), py(4)], [px(2), py(4)]], c61.panel, 0.35, c61.mid, 3))
  parts.push(geo61Line(px(0), py(0), px(8), py(4), c61.amber, 2.2, '7 5'))
  parts.push(geo61Line(px(6), py(0), px(2), py(4), c61.orange, 2.2, '7 5'))
  parts.push(geo61Dot(px(4), py(2), c61.red, 5))
  parts.push(geo61Txt(236, 174, 'O (4, 2)', 11.5, c61.red, 'start'))
  parts.push(geo61Dot(px(0), py(0), c61.ink, 4.5))
  parts.push(geo61Dot(px(6), py(0), c61.ink, 4.5))
  parts.push(geo61Dot(px(8), py(4), c61.ink, 4.5))
  parts.push(geo61Dot(px(2), py(4), c61.ink, 4.5))
  parts.push(geo61Txt(px(0) - 12, py(0) + 18, 'A (0, 0)', 11.5, c61.ink, 'end'))
  parts.push(geo61Txt(px(6) + 12, py(0) + 18, 'B (6, 0)', 11.5, c61.ink, 'start'))
  parts.push(geo61Txt(px(8) + 10, py(4) - 6, 'C (8, 4)', 11.5, c61.ink, 'start'))
  parts.push(geo61Txt(px(2), py(4) - 10, 'D (2, 4)', 11.5, c61.ink))
  parts.push(geo61Txt(30, 42, 'A + C = (0, 0) + (8, 4) = (8, 4)', 11.5, c61.amber, 'start'))
  parts.push(geo61Txt(30, 58, 'B + D = (6, 0) + (2, 4) = (8, 4)', 11.5, c61.orange, 'start'))
  parts.push(geo61Txt(30, 74, 'equal sums: O (4, 2) bisects both', 11.5, c61.ink, 'start'))
  parts.push(geo61Txt(260, 320, 'three tests, one verdict — the ten-second coordinate diagnosis', 12, c61.teal))
  return geo61Svg(520, 340, aria, parts)
}

/* ------------------------------------------------------------------ */
/* lesson object                                                       */
/* ------------------------------------------------------------------ */
export const lessonGeo01: Lesson = {
  id: 'geo-parallelograms-and-their-family-tree',
  number: '6.1',
  title: 'Parallelograms and Their Family Tree',
  concepts: ['parallelogram', 'opposite sides', 'opposite angles', 'diagonal', 'vertex law', 'rectangle', 'rhombus', 'square'],
  objectives: [
    'State the definition under test — BOTH pairs of opposite sides parallel — and prove the angle-sum charter 360° from ONE diagonal',
    'Prove the diagnosis cascade: a diagonal splits a parallelogram into two congruent triangles, so opposite sides and opposite angles are equal and adjacent angles are supplementary',
    'Prove that the diagonals bisect each other by the vertical-angle SAS route (G-CO.C.11), and run all three converses as tests, with counterexample discipline',
    'Draw the family tree honestly: rectangle, rhombus and their meet, the square — each claim proved from diagonals or sides',
    'Use the vertex law A + C = B + D and the shoelace re-read as the 10-second coordinate diagnosis of any quadrilateral',
  ],
  prerequisites: ['geo-the-congruence-criteria-sas-asa-aas-sss-rhs', 'geo-rigid-motions-slides-flips-and-turns'],
  sources: ['geo-common-core-gco11-ground-132', 'geo-ncert9-quadrilaterals-ground-132'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. the quadrilateral charter                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The quadrilateral charter: four sides, four vertices, one diagonal' },
    {
      kind: 'para',
      text: 'Take any four points, no three on one line, and join them in order: what you get is a quadrilateral — the most general four-sided figure geometry allows. It carries four vertices, four sides, four interior angles, and two diagonals: the segments joining opposite vertices, the pairs the sides do not connect. The family this chapter serves — parallelograms, rectangles, rhombuses, squares — all live inside that general census, and every special claim we make about them will be proved from the general one. So the chapter opens with the charter: the one fact about EVERY quadrilateral that nothing later is allowed to contradict.',
    },
    {
      kind: 'para',
      text: 'The charter is the angle sum. Every quadrilateral has interior angles adding to exactly $360^\\circ$ — and the honest proof needs only ONE diagonal. Draw the diagonal $AC$ in a quadrilateral $ABCD$: it cuts the figure into two triangles, $ABC$ and $CDA$, and every angle of the quadrilateral is repackaged from the angles of those triangles — angle $A$ of the quadrilateral is angle $DAC$ plus angle $CAB$, angle $C$ is angle $BCA$ plus angle $ACD$, while angles $B$ and $D$ are carried across unchanged. Each triangle brings $180^\\circ$ by the angle-sum theorem of Chapter 2, so the total is $180^\\circ + 180^\\circ = 360^\\circ$. One cut, two triangle sums, one charter.',
    },
    {
      kind: 'derivation',
      title: 'The angle-sum charter: 360° from one diagonal',
      statement: 'Claim: the four interior angles of quadrilateral $ABCD$ sum to $360^\\circ$. The proof draws a single diagonal and lets Chapter 2 finish the job.',
      steps: [
        {
          label: 'Draw one diagonal',
          explanation: 'Join $A$ to $C$. The diagonal lies inside the quadrilateral (true for every convex quadrilateral — the sort this chapter studies) and splits it into triangles $ABC$ and $CDA$. Lesson 6.3 runs the full audit for every kind of quadrilateral, including the ones a diagonal can miss; here we say so plainly and proceed.',
        },
        {
          label: 'Sum each triangle',
          formula: '\\angle CAB + \\angle ABC + \\angle BCA = 180^\\circ,\\quad \\angle ACD + \\angle CDA + \\angle DAC = 180^\\circ',
          explanation: 'The angle-sum theorem applies to each triangle separately — two independent applications of one old result.',
        },
        {
          label: 'Repackage the angles',
          explanation: 'The quadrilateral’s angle at $A$ is exactly $\\angle DAC + \\angle CAB$, and its angle at $C$ is exactly $\\angle BCA + \\angle ACD$; angles $B$ and $D$ appear in the lists untouched. Nothing is created and nothing is destroyed by the cut.',
        },
        {
          label: 'Add the two sums',
          formula: '180^\\circ + 180^\\circ = 360^\\circ',
          explanation: 'The six triangle angles are the four quadrilateral angles counted without remainder, so the quadrilateral inherits exactly the combined total.',
        },
      ],
      result: 'Every (convex) quadrilateral has interior angle sum $360^\\circ$ — the charter that every later test of this chapter silently assumes.',
    },
    {
      kind: 'para',
      text: 'Now the definition under test — the sentence that builds the whole family. A quadrilateral is a parallelogram when BOTH pairs of opposite sides are parallel: side $AB$ parallel to side $DC$, and side $AD$ parallel to side $BC$. Every other property this lesson celebrates — equal opposite sides, equal opposite angles, supplementary neighbours, bisecting diagonals — must be EARNED from that sentence by proof. The definition gives parallelism and nothing else. A quadrilateral with only ONE pair of parallel sides is a trapezium, Lesson 6.2’s whole subject; the parallelogram demands both pairs, and the difference between “one pair” and “both pairs” is precisely the difference between those two lessons.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Parallelogram (the definition under test)',
      text: 'A parallelogram is a quadrilateral $ABCD$ in which $AB \\parallel DC$ AND $AD \\parallel BC$ — both pairs of opposite sides parallel. The words come with a fixed grammar: opposite sides are the pairs that share no vertex ($AB$ with $DC$, $AD$ with $BC$); opposite angles sit at opposite vertices ($\\angle A$ with $\\angle C$, $\\angle B$ with $\\angle D$); consecutive angles share a side ($\\angle A$ with $\\angle B$, and so on); the diagonals $AC$ and $BD$ join opposite vertices. Nothing in the definition mentions side LENGTHS or angles — every such fact is a theorem to be proved.',
    },
    {
      kind: 'para',
      text: 'Meet the running witness that earns every number in this lesson: the parallelogram $ABCD$ with $A(1, 1)$, $B(7, 1)$, $C(9, 5)$, $D(3, 5)$. The audit is two slope computations. Side $AB$ runs from $x = 1$ to $x = 7$ at constant height $y = 1$: slope $0$. Side $DC$ runs from $(3, 5)$ to $(9, 5)$: slope $0$ again — first pair parallel. Side $AD$ rises from $(1, 1)$ to $(3, 5)$: slope $(5 - 1)/(3 - 1) = 2$. Side $BC$ rises from $(7, 1)$ to $(9, 5)$: slope $(5 - 1)/(9 - 7) = 2$ again — second pair parallel. Both pairs check, so this quadrilateral IS a parallelogram by definition, and every distance you can see in Figure F1 — $AB = 6$, $AD = \\sqrt{20} = 2\\sqrt{5} \\approx 4.4721$ — is a coincidence of this witness until Section 3 proves it was no coincidence at all.',
    },
    {
      kind: 'figure',
      caption: 'Figure F1 — the running parallelogram ABCD, A(1, 1), B(7, 1), C(9, 5), D(3, 5). Single tick marks on AB and DC (slope 0 both), double ticks on AD and BC (slope 2 both): both pairs of opposite sides parallel, AB = DC = 6 and AD = BC = 2√5 ≈ 4.4721. The definition under test, drawn to scale.',
      svg: geo61Run('Coordinate diagram of the running parallelogram with vertices A at (1, 1), B at (7, 1), C at (9, 5) and D at (3, 5) on a grid, with single tick marks on the horizontal sides AB and DC of slope 0, double tick marks on the slanted sides AD and BC of slope 2, and the side lengths 6 and 2 root 5 marked.'),
    },
    {
      kind: 'para',
      text: 'Why insist that the definition is all we start with? Because the exam trap in this topic is precisely the smuggled assumption. Students “know” opposite sides of a parallelogram are equal, so they USE it in the very proof that is supposed to establish it — a perfect circle, worth zero marks. The discipline of this chapter is severe and simple: the definition grants parallelism; the diagonal turns parallelism into congruence; congruence pays out everything else. Keep the three-stage machine in view and no circle can form. The rest of this lesson runs the machine.',
    },

    /* -------------------------------------------------------------- */
    /* 2. the first diagnosis: the diagonal split                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The first diagnosis: one diagonal, two congruent triangles' },
    {
      kind: 'para',
      text: 'Here is the scalpel. Draw diagonal $AC$ in a parallelogram $ABCD$ — the segment from $A(1, 1)$ to $C(9, 5)$ in the running witness. It slices the parallelogram into two triangles: $ABC$ on one side, $CDA$ on the other. The claim of this section is that those two triangles are CONGRUENT — same three sides, same three angles — and the proof uses nothing but the definition and the parallel-line angle facts of Chapter 2. Once congruence is on the table, the entire property list of the parallelogram falls out at once, because congruent triangles have equal corresponding parts.',
    },
    {
      kind: 'para',
      text: 'The angles come in two Z-pairs. Since $AB \\parallel DC$ with transversal $AC$, the alternate interior angles $\\angle BAC$ and $\\angle DCA$ are equal — in the running witness each measures $26.5650^\\circ$ by the coordinate audit. Since $AD \\parallel BC$ with the same transversal $AC$, the other alternate pair $\\angle DAC$ and $\\angle BCA$ are equal — each $36.8700^\\circ$ in the witness. And the side $AC$ is shared: both triangles use the very same segment, so it is equal to itself. Two angle pairs and the enclosed side: that is the ASA congruence criterion of Lesson 3.2, exactly as staged.',
    },
    {
      kind: 'derivation',
      title: 'A diagonal divides a parallelogram into two congruent triangles',
      statement: 'Claim: in parallelogram $ABCD$, diagonal $AC$ makes triangle $ABC$ and triangle $CDA$ congruent. The proof is ASA running on the definition.',
      steps: [
        {
          label: 'Angle pair 1 (Z-pair on AB ∥ DC)',
          explanation: '$AB \\parallel DC$ is the definition’s first clause, and $AC$ cuts both lines, so the alternate interior angles agree: $\\angle BAC = \\angle DCA$. Witness value: $26.5650^\\circ$ each.',
        },
        {
          label: 'Angle pair 2 (Z-pair on AD ∥ BC)',
          explanation: '$AD \\parallel BC$ is the second clause, cut by the same transversal: $\\angle DAC = \\angle BCA$. Witness value: $36.8700^\\circ$ each.',
        },
        {
          label: 'The enclosed side is shared',
          explanation: 'Segment $AC$ is a side of BOTH triangles — the same segment, hence equal to itself. Two angles with the side between them: the ASA setup is complete.',
        },
        {
          label: 'Run ASA',
          formula: '\\triangle ABC \\cong \\triangle CDA \\text{ by ASA}',
          explanation: 'Angle, enclosed side, angle — Lesson 3.2’s criterion applies verbatim. No lengths were assumed anywhere in the argument; only parallelism and the shared segment.',
        },
      ],
      result: 'Triangle $ABC \\cong$ triangle $CDA$ by ASA: one diagonal always cuts a parallelogram into two congruent triangles, proved from the definition alone.',
    },
    {
      kind: 'figure',
      caption: 'Figure F2 — the diagonal split. Diagonal AC (orange, dashed) cuts the running parallelogram into triangle ABC and triangle CDA. One-tick arcs: angle BAC = angle DCA = 26.5650° (alternate interior on AB ∥ DC); two-tick arcs: angle DAC = angle BCA = 36.8700°; AC is the shared enclosed side — ASA congruence, witnessed.',
      svg: geo61Split('Coordinate diagram of the running parallelogram cut by diagonal AC into triangles ABC and CDA, with one-tick angle arcs marking the equal alternate interior angles BAC and DCA of 26.57 degrees, two-tick arcs marking angles DAC and BCA of 36.87 degrees, and the diagonal marked as the shared side for ASA.'),
    },
    {
      kind: 'para',
      text: 'Congruence is a cheque the moment it is signed: every corresponding part is equal, and the corresponding parts here are exactly the opposite sides and opposite angles of the parallelogram. Side $AB$ corresponds to $DC$; side $BC$ corresponds to $DA$; angle $B$ corresponds to angle $D$; the angles at $A$ and $C$ pair up piece by piece. The next section cashes that cheque line by line — the cascade — and Figure F2’s tick marks are the receipts: the one-tick angles are the first Z-pair, the two-tick angles the second, and the orange dashed segment the shared side that closes ASA.',
    },

    /* -------------------------------------------------------------- */
    /* 3. the cascade                                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The diagnosis cascade: what the congruence pays out' },
    {
      kind: 'para',
      text: 'Read the congruence $\\triangle ABC \\cong \\triangle CDA$ as a parts list and the whole property census of the parallelogram arrives in one stroke. Corresponding sides first: $AB = DC$ and $BC = DA$ — opposite sides are EQUAL. In the running witness that reads $AB = DC = 6$ and $AD = BC = \\sqrt{20} = 2\\sqrt{5} \\approx 4.4721$: the two lengths Figure F1 displayed were not luck but law. Corresponding angles next: $\\angle ABC = \\angle CDA$ — opposite angles are EQUAL, a full $63.4350^\\circ$ at each of $A$ and $C$ in the witness, $116.5650^\\circ$ at each of $B$ and $D$. And the neighbours: $\\angle A$ and $\\angle B$ sit between the same two parallel sides $AD$ and $BC$, so they are co-interior angles and sum to $180^\\circ$ — ADJACENT angles are supplementary. Three rows of the census, one congruence.',
    },
    {
      kind: 'para',
      text: 'The supplementary row deserves its own witness because examiners love it. Build the angle witness: base $PQ$ of length $5$ along the x-axis, slant side $PS$ of length $3$ rising at exactly $70^\\circ$. Close the figure to $R$ and $S$ and you hold a parallelogram — its construction forces $QR$ parallel to $PS$ and $SR$ parallel to $PQ$. Its angles read $70^\\circ, 110^\\circ, 70^\\circ, 110^\\circ$ around the figure: opposite angles equal in pairs, and every adjacent pair summing to $70^\\circ + 110^\\circ = 180^\\circ$. Given ANY one angle of a parallelogram you now own all four: the neighbour is its supplement, and the one across is its copy.',
    },
    {
      kind: 'figure',
      caption: 'Figure F3 — the angle cascade witness. Parallelogram PQRS built on a base of 5 with a slant side of 3 at 70°: the angles run 70°, 110°, 70°, 110° — opposite angles equal, adjacent angles supplementary (70 + 110 = 180). One right answer fans out to all four corners.',
      svg: geo61Cascade70('Coordinate diagram of parallelogram P Q R S built on a horizontal base of length 5 with a slanted side of length 3 at 70 degrees, showing interior angle arcs labelled 70, 110, 70 and 110 degrees, with equal tick marks on opposite sides.'),
    },
    {
      kind: 'para',
      text: 'The full cascade, collected. Each row below is a THEOREM — proved once, from the definition, via the diagonal split of Section 2 — and the witness column shows the running parallelogram paying each claim in real numbers. This is the table to memorise, but memorise it as a proof-chain, not a chant: if anyone challenges a row, you can re-derive it in three moves.',
    },
    {
      kind: 'table',
      caption: 'The diagnosis cascade of the parallelogram, with the running witness A(1, 1), B(7, 1), C(9, 5), D(3, 5) paying every row.',
      head: ['Row', 'Theorem', 'Witness on ABCD'],
      rows: [
        ['1', 'opposite sides are equal', 'AB = DC = 6 and AD = BC = 2√5 ≈ 4.4721'],
        ['2', 'opposite angles are equal', 'angle A = angle C = 63.4350° and angle B = angle D = 116.5650°'],
        ['3', 'consecutive angles are supplementary', '63.4350° + 116.5650° = 180° at every side'],
        ['4', 'the diagonals bisect each other (Section 4)', 'both midpoints coincide at O (5, 3)'],
      ],
    },
    {
      kind: 'example',
      title: 'Illustration 1 — one angle fans out to all four',
      steps: [
        'A parallelogram has one angle of $70^\\circ$. Find the other three, citing the row of the cascade used at each step.',
        'Split: let $\\angle P = 70^\\circ$ in parallelogram $PQRS$, and take the neighbour $\\angle Q$.',
        'Row 3 (adjacent supplementary): $PQ$ and $SR$ are parallel with $PS$ a transversal, so $\\angle P + \\angle Q = 180^\\circ$: $\\angle Q = 110^\\circ$.',
        'Row 2 (opposite equal): $\\angle R = \\angle P = 70^\\circ$ and $\\angle S = \\angle Q = 110^\\circ$.',
        'Check: the four angles $70 + 110 + 70 + 110 = 360$ — the charter of Section 1 holds, as it must.',
        'Now, ∴ the angles are $110^\\circ$, $70^\\circ$ and $110^\\circ$ — one given angle, three earned ones.',
      ],
      answer: 'the remaining angles are $110^\\circ$, $70^\\circ$ and $110^\\circ$',
    },


    /* -------------------------------------------------------------- */
    /* 4. the diagonals bisect each other                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The diagonals bisect each other: the crossing at O' },
    {
      kind: 'para',
      text: 'The school geometry standard G-CO.C.11 says it verbatim: “Prove theorems about parallelograms. Theorems include: opposite sides are congruent, opposite angles are congruent, the diagonals of a parallelogram bisect each other, and conversely.” Rows one and two are Sections 2 and 3; this section earns row three — the most useful diagonal fact in the chapter. Draw BOTH diagonals of the running witness: $AC$ from $(1, 1)$ to $(9, 5)$ and $BD$ from $(7, 1)$ to $(3, 5)$. They cross at $O$, and the claim is that $O$ is the midpoint of each: $OA = OC$ and $OB = OD$. The coordinates already whisper it — $O$ should sit at $(5, 3)$, halfway along each diagonal — and the proof below turns the whisper into a theorem.',
    },
    {
      kind: 'para',
      text: 'The proof is a two-stage congruence, and the hinge is the vertical angle. Where the two diagonals cross at $O$, four angles form, and the opposite pair $\\angle AOB$ and $\\angle COD$ are VERTICAL angles: they are equal because they are the same two crossing lines seen from opposite sides — in the witness, $108.4350^\\circ$ each. Vertical angles cost nothing to state; they are free congruent parts. The other ingredients come from the cascade: opposite sides $AB = CD$, and the Z-pairs the diagonals create as transversals across $AB \\parallel DC$.',
    },
    {
      kind: 'derivation',
      title: 'The diagonals of a parallelogram bisect each other (G-CO.C.11, row three)',
      statement: 'Claim: the diagonals $AC$ and $BD$ of parallelogram $ABCD$ meet at a point $O$ with $OA = OC$ and $OB = OD$. Witness: $O = (5, 3)$, with $OA = OC = \\sqrt{20} \\approx 4.4721$ and $OB = OD = \\sqrt{8} = 2\\sqrt{2} \\approx 2.8284$.',
      steps: [
        {
          label: 'Stage 1 — SAS on the shared diagonal',
          formula: 'AB = CD,\\ \\angle ABD = \\angle CDB,\\ BD = DB',
          explanation: 'The side pair $AB = CD$ is cascade row 1; the angle pair is alternate interior ($AB \\parallel DC$ cut by the diagonal $BD$ — both measure $45^\\circ$ in the witness); $BD$ is the shared segment. Side, angle, side: SAS gives $\\triangle ABD \\cong \\triangle CDB$.',
        },
        {
          label: 'Stage 2 — harvest a second Z-pair',
          explanation: 'CPCTC hands over $\\angle ADB = \\angle CBD$. Since $O$ lies on $BD$, these are $\\angle ADO$ and $\\angle CBO$ — an alternate-interior pair for $AD \\parallel BC$ cut by $BD$, now re-earned rather than assumed.',
        },
        {
          label: 'Stage 3 — the vertical angle at O',
          explanation: 'The diagonals are two crossing lines, so $\\angle AOD = \\angle COB$ — vertical angles, equal by definition, $108.4350^\\circ$ each in the witness. One crossing, four angles, the opposite pair free.',
        },
        {
          label: 'Stage 4 — the second congruence closes it',
          formula: '\\triangle AOD \\cong \\triangle COB',
          explanation: 'Side $AD = CB$ (row 1) with $\\angle ADO = \\angle CBO$ and $\\angle AOD = \\angle COB$: side, angle, angle — AAS, with the vertical angle supplying the second angle honestly. CPCTC pays out $OA = OC$ and $OD = OB$ — each diagonal is cut into two equal halves at $O$.',
        },
      ],
      result: 'The diagonals bisect each other: $OA = OC = \\sqrt{20} \\approx 4.4721$ and $OB = OD = 2\\sqrt{2} \\approx 2.8284$, both halves meeting at $O (5, 3)$ — G-CO.C.11’s third theorem, proved.',
    },
    {
      kind: 'figure',
      caption: 'Figure F4 — the diagonal bisection. Both diagonals of the running parallelogram cross at O(5, 3): single ticks on the OA/OC halves (√20 ≈ 4.4721 each), double ticks on the OB/OD halves (2√2 ≈ 2.8284 each). The diagonals themselves are unequal — AC = 4√5 ≈ 8.9443, BD = 4√2 ≈ 5.6569 — yet each is cut exactly in half.',
      svg: geo61Bisect('Coordinate diagram of the running parallelogram with both diagonals drawn, crossing at the marked point O at (5, 3), with single tick marks showing OA and OC both equal to root 20 and double tick marks showing OB and OD both equal to 2 root 2, and the diagonal lengths root 80 and root 32 noted.'),
    },
    {
      kind: 'para',
      text: 'Two warnings keep this theorem sharp. First, BISECTION IS NOT EQUALITY: the witness diagonals measure $\\sqrt{80} = 4\\sqrt{5} \\approx 8.9443$ and $\\sqrt{32} = 4\\sqrt{2} \\approx 5.6569$ — badly unequal, yet perfectly divided. Students who read “bisect each other” as “are equal” will misdiagnose every non-rectangle in sight; equality of diagonals is the RECTANGLE’s private property, earned in Section 6. Second, the bisection is a property, not a definition: you may not USE it to prove a quadrilateral is a parallelogram until the converses of the next section clear that direction of the road. Properties flow one way until the logic is explicitly reversed.',
    },

    /* -------------------------------------------------------------- */
    /* 5. the converses                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The converses: three conditions that force a parallelogram' },
    {
      kind: 'para',
      text: 'Reverse the arrow. Sections 2 to 4 took “parallelogram” as input and produced properties; the converses take the PROPERTIES as input and demand the parallelogram as output. They are the working conditions — the tests you run on an unnamed quadrilateral to certify it. Three earn their place on the list, and each is a genuine theorem needing proof, not a restatement: (C1) if BOTH pairs of opposite sides are equal, the quadrilateral is a parallelogram; (C2) if ONE pair of opposite sides is both equal AND parallel, it is a parallelogram; (C3) if the diagonals bisect each other, it is a parallelogram. Figure F5 shows all three at work.',
    },
    {
      kind: 'figure',
      caption: 'Figure F5 — the three converses as tests. Panel 1: equal marks on both pairs of opposite sides force the parallelogram. Panel 2: ONE pair marked equal AND parallel (ticks plus the parallel chevrons) — the cheapest sufficient condition. Panel 3: diagonals drawn with all four halves ticked equal at the shared midpoint. Each condition, run forward, forces the figure.',
      svg: geo61Converse('Three-panel diagram of the converse conditions for a parallelogram: a quadrilateral with both pairs of opposite sides ticked equal, a quadrilateral with one pair ticked equal and arrow-marked parallel, and a quadrilateral whose diagonals cross with all four halves ticked equal at the crossing point; each panel verdicts parallelogram.'),
    },
    {
      kind: 'para',
      text: 'C2 is the exam workhorse, so it gets the full proof — and notice it is the SAME SAS-with-shared-diagonal move that powered Section 4, now run in reverse. The witness quad for the whole section is $A(0, 0)$, $B(5, 0)$, $C(6, 3)$, $D(1, 3)$: one pair, $AB$ and $DC$, measures $5$ and $5$ with slope $0$ and $0$ — equal AND parallel. Watch that single pair drag the other pair into line.',
    },
    {
      kind: 'derivation',
      title: 'Converse C2: one pair of opposite sides equal AND parallel forces the parallelogram',
      statement: 'Claim: in quadrilateral $ABCD$, if $AB = DC$ and $AB \\parallel DC$, then $ABCD$ is a parallelogram. Witness: $A(0,0)$, $B(5,0)$, $C(6,3)$, $D(1,3)$ — after the proof, $AD = BC = \\sqrt{10}$ with slope $3$ on both.',
      steps: [
        {
          label: 'Draw the transversal',
          explanation: 'Join $B$ to $D$ — the diagonal that cuts across the given parallel pair. Every angle we need will hang on this shared segment.',
        },
        {
          label: 'Harvest the alternate angle',
          explanation: '$AB \\parallel DC$ cut by transversal $BD$ gives the alternate interior pair $\\angle ABD = \\angle CDB$ — the Z-pair at $B$ and $D$.',
        },
        {
          label: 'Run SAS on the shared segment',
          formula: 'AB = DC,\\ \\angle ABD = \\angle CDB,\\ BD = DB',
          explanation: 'Side (given equal), angle (Z-pair), side (shared): $\\triangle ABD \\cong \\triangle CDB$ by SAS — the exact move of Section 4, stage 1, with the roles of given and proved swapped.',
        },
        {
          label: 'Cash both payouts',
          explanation: 'CPCTC gives $AD = CB$ — the SECOND pair of opposite sides is now equal — and $\\angle ADB = \\angle CBD$, which are alternate interior angles for the lines $AD$ and $CB$ cut by $BD$; equality of that Z-pair forces $AD \\parallel CB$.',
        },
        {
          label: 'Read the definition off',
          explanation: 'Both pairs of opposite sides are now parallel ($AB \\parallel DC$ was given; $AD \\parallel CB$ was just earned) and both pairs equal. The definition is satisfied on either clause — the quadrilateral is a parallelogram. Witness: $AD = BC = \\sqrt{10}$, slopes $3$ and $3$.',
        },
      ],
      result: 'One pair of opposite sides equal AND parallel is sufficient: the shared-diagonal SAS congruence manufactures the second pair, equal and parallel at once. Area check on the witness: $5 \\times 3 = 15$.',
    },
    {
      kind: 'para',
      text: 'The other two converses are sketches now that the pattern is set. C1 (both pairs of opposite sides equal): draw $BD$; triangles $ABD$ and $CDB$ carry $AB = DC$, $AD = CB$ and the shared $BD$ — SSS congruence — so $\\angle ABD = \\angle CDB$, and that Z-pair forces $AB \\parallel DC$; the definition follows. C3 (diagonals bisect each other): let the diagonals meet at $O$ with $OA = OC$ and $OB = OD$ given; the vertical pair $\\angle AOB = \\angle COD$ is free, so SAS runs DIRECTLY on triangles $AOB$ and $COD$ — side, angle (vertical), side — yielding $AB = CD$ and the Z-pair $\\angle OAB = \\angle OCD$, hence $AB \\parallel DC$; the mirror congruence $\\triangle AOD \\cong \\triangle COB$ does the same for the other pair. Here the vertical-angle SAS is not decoration but the engine: the two given half-diagonals are the two sides. In Section 4 the same three ingredients ran with only ONE side known, which is why stage 1 needed the shared-diagonal SAS first — the direction of the given facts decides the shape of the proof.',
    },
    {
      kind: 'example',
      title: 'Illustration 2 — one quadrilateral, three diagnoses',
      steps: [
        'The candidate: $A(0, 0)$, $B(5, 0)$, $C(6, 3)$, $D(1, 3)$. Certify or refuse it — three independent ways.',
        'Route 1 (C2): $AB = 5$ and $DC = 5$, both slope $0$ — one pair equal AND parallel: certified, no further work needed.',
        'Route 2 (C1): $AD = \\sqrt{1 + 9} = \\sqrt{10}$ and $BC = \\sqrt{1 + 9} = \\sqrt{10}$ — both pairs of opposite sides equal: certified.',
        'Route 3 (C3): midpoint of $AC$ is $\\bigl(\\tfrac{0+6}{2}, \\tfrac{0+3}{2}\\bigr) = (3, 1.5)$; midpoint of $BD$ is $\\bigl(\\tfrac{5+1}{2}, \\tfrac{0+3}{2}\\bigr) = (3, 1.5)$ — the same point, so the diagonals bisect each other: certified.',
        'The three routes agree because the converses are true theorems, not heuristics. Any ONE of them is a complete proof; running two is an audit.',
        'Now, ∴ $ABCD$ is a parallelogram (area $5 \\times 3 = 15$), certified three ways.',
      ],
      answer: 'a parallelogram by all three converses — one pair equal AND parallel, both pairs equal, bisecting diagonals',
    },
    {
      kind: 'para',
      text: 'Every sufficient condition casts a shadow: conditions that look similar but fail. The counterexample discipline is the other half of the converses — for any condition NOT on the certified list, one explicit quadrilateral that obeys the condition without being a parallelogram retires it forever. The star witness is $A(0, 0)$, $B(4, 0)$, $C(5, 3)$, $D(1, 4)$: a perfectly respectable quadrilateral that squints like a parallelogram. The vertex law fails first — $A + C = (5, 3)$ but $B + D = (5, 4)$, so the diagonal midpoints $(2.5, 1.5)$ and $(2.5, 2)$ disagree. The slopes convict independently: $AB$ has slope $0$ while $DC$ has slope $-\\tfrac{1}{4}$ — one pair not even parallel. The side pairs seal it: $AB = 4$ against $DC = \\sqrt{17} \\approx 4.1231$, and $AD = \\sqrt{17}$ against $BC = \\sqrt{10}$ — neither pair equal. Three independent refusals, one figure; remember it whenever a condition seems “good enough”.',
    },
    {
      kind: 'figure',
      caption: 'Figure F6 — the trap counterexample. A(0, 0), B(4, 0), C(5, 3), D(1, 4): the would-be diagonal midpoints M₁ (2.5, 1.5) and M₂ (2.5, 2) sit 0.5 apart; DC carries slope −1/4 against AB’s slope 0; the vertex law reads A + C = (5, 3) but B + D = (5, 4). Not a parallelogram — three strikes.',
      svg: geo61Trap('Coordinate diagram of quadrilateral A at (0, 0), B at (4, 0), C at (5, 3), D at (1, 4) outlined in red, with the two diagonal midpoints M1 at (2.5, 1.5) and M2 at (2.5, 2) marked as different points, the slope of AB given as 0 and of DC as minus one quarter, and the vertex-law sums (5, 3) and (5, 4) displayed.'),
    },
    {
      kind: 'table',
      caption: 'The converse register: three certified conditions, one retired impostor.',
      head: ['Condition', 'Verdict', 'The reason in one line'],
      rows: [
        ['both pairs of opposite sides equal', 'parallelogram', 'SSS on the shared diagonal forces a Z-pair, hence parallelism'],
        ['one pair equal AND parallel', 'parallelogram', 'the shared-diagonal SAS congruence manufactures the second pair'],
        ['diagonals bisect each other', 'parallelogram', 'vertical-angle SAS on the half-diagonals runs twice'],
        ['one pair equal but NOT parallel', 'no verdict', 'an isosceles trapezium obeys this and is not a parallelogram'],
      ],
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam habits for the converses',
      text: 'State the condition by its exact name before using it — “one pair of opposite sides equal and parallel”, not “two sides equal” — because the name IS the hypothesis, and half-marks die in vague statements. On coordinates, run the ten-second vertex law first ($A + C$ against $B + D$); on figures, name the diagonal you draw and the congruence you intend. Never answer a converse with a property from the forward list: “opposite angles are equal” is a diagnosis, not a certification, unless you prove it forces parallelism. Typical mark scheme: naming the condition earns a mark; the congruence (SAS/SSS/ASA with named ingredients) earns the core; the concluding sentence quoting the definition earns the finish.',
    },

    /* -------------------------------------------------------------- */
    /* 6. the family tree                                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The family tree: rectangle, rhombus, and the meet' },
    {
      kind: 'para',
      text: 'A parallelogram that acquires one extra property stops being generic and joins a sub-family — and the two classic acquisitions define the two classic children. Add ONE right angle and you hold a RECTANGLE (the cascade forces all four: a right angle plus supplementary neighbours is contagious). Make ALL FOUR sides equal and you hold a RHOMBUS. Let both acquisitions land on the same figure and you hold the SQUARE — the meet of the two families, a rectangle AND a rhombus at once. The inclusion chain runs one way and is never revoked: every rectangle is a parallelogram, every rhombus is a parallelogram, every square is both. Figure F7 draws the tree as nested boxes, and the honesty clause at the bottom — every parallelogram is also a trapezium under the inclusive convention (at least one pair of parallel sides) — is stated, not hidden: conventions differ between textbooks, and this book says which one it flies.',
    },
    {
      kind: 'figure',
      caption: 'Figure F7 — the family tree as nested containers. Quadrilaterals contain trapeziums (inclusive: at least one pair parallel); trapeziums contain parallelograms (both pairs); parallelograms split into rectangles (equal diagonals) and rhombuses (perpendicular diagonals); the square is the shaded overlap — BOTH families at once, the meet of the tree.',
      svg: geo61Tree('Nested-box family tree diagram: an outer quadrilaterals box containing a trapeziums box, which contains a parallelograms box, which contains a rectangles box and a rhombuses box overlapping in a shaded square region labelled both families, with notes that other trapeziums live outside the parallelogram box.'),
    },
    {
      kind: 'para',
      text: 'Each child carries a diagonal fingerprint, and each fingerprint is a theorem. The rectangle’s tell is EQUAL diagonals; the rhombus’s tell is PERPENDICULAR diagonals (which, by Section 4, always bisect each other anyway). Prove both, then the tree is not a slogan but a chain of checkpoints: measure two diagonals and you can sort a parallelogram into rectangle, rhombus, square or none of those — no angle chasing required.',
    },
    {
      kind: 'derivation',
      title: 'The rectangle theorem: one right angle makes the diagonals equal',
      statement: 'Claim: in a parallelogram with one right angle, the diagonals are equal. Witness: the $8 \\times 5$ rectangle $A(0,0)$, $B(8,0)$, $C(8,5)$, $D(0,5)$ — both diagonals $\\sqrt{89} \\approx 9.4340$, both cut at the shared midpoint $(4, 2.5)$.',
      steps: [
        {
          label: 'One right angle infects all four',
          explanation: 'Consecutive angles are supplementary (cascade row 3): a $90^\\circ$ neighbour of a $90^\\circ$ angle stays $90^\\circ$, and opposite angles are equal (row 2). So every corner is a right angle.',
        },
        {
          label: 'Set up the two triangles',
          explanation: 'Compare triangle $ABC$ (angle $B$ between sides $BA$ and $BC$) with triangle $BAD$ (angle $A$ between sides $AB$ and $AD$). Each contains one diagonal as its third side.',
        },
        {
          label: 'Run SAS',
          formula: 'AB = BA,\\ \\angle ABC = \\angle BAD = 90^\\circ,\\ BC = AD',
          explanation: 'The shared side $AB$; the right angles are equal; $BC = AD$ is cascade row 1 (opposite sides of a parallelogram). Side, angle, side — the congruence is $\\triangle ABC \\cong \\triangle BAD$.',
        },
        {
          label: 'Read the diagonal payout',
          explanation: 'CPCTC: the third sides are equal — $AC = BD$. The witness pays $\\sqrt{8^2 + 5^2} = \\sqrt{89} \\approx 9.4340$ on BOTH diagonals, cut in half at $(4, 2.5)$ by the Section 4 theorem they inherit for free.',
        },
      ],
      result: 'A parallelogram is a rectangle if and only if its diagonals are equal: one right angle forces all four, and SAS forces $AC = BD = \\sqrt{89} \\approx 9.4340$ on the witness.',
    },
    {
      kind: 'figure',
      caption: 'Figure F8 — the rectangle witness. The 8×5 rectangle with right-angle marks at all four corners and both diagonals drawn: AC = BD = √89 ≈ 9.4340, cut in half at the shared midpoint O (4, 2.5). Equal diagonals are the rectangle’s fingerprint; the parallelogram bisection comes along at no extra cost.',
      svg: geo61RectDiag('Coordinate diagram of the 8 by 5 rectangle with vertices at (0, 0), (8, 0), (8, 5) and (0, 5), right-angle marks in every corner, and both diagonals crossing at O at (4, 2.5), both measuring root 89.'),
    },
    {
      kind: 'para',
      text: 'The rhombus tells a different story because its extra property lives in the SIDES, not the angles. Give a parallelogram four equal sides and the diagonals acquire a sharper habit: they cross at right angles. The proof is a chapter-3 classic wearing new clothes — an isosceles triangle with a known median.',
    },
    {
      kind: 'derivation',
      title: 'The rhombus theorem: equal sides make the diagonals perpendicular',
      statement: 'Claim: in a rhombus, the diagonals are perpendicular bisectors of each other. Witness: the rhombus built on diagonals $10$ and $24$ — half-diagonals $5$ and $12$, side $\\sqrt{5^2 + 12^2} = 13$, area $\\tfrac{1}{2} \\cdot 10 \\cdot 24 = 120$.',
      steps: [
        {
          label: 'Recruit the bisection theorem',
          explanation: 'Section 4 applies to every parallelogram, rhombuses included: the diagonals meet at $O$ with $OB = OD$ — so $AO$ is a MEDIAN of triangle $ABD$.',
        },
        {
          label: 'Recruit the equal sides',
          explanation: 'Rhombus means $AB = AD$: triangle $ABD$ is isosceles with apex $A$ and base $BD$.',
        },
        {
          label: 'Run the isosceles median theorem',
          explanation: 'Chapter 3: in an isosceles triangle, the median to the base is also the altitude and the angle bisector. So $AO$ stands at $90^\\circ$ to $BD$ — that is, diagonal $AC$ meets diagonal $BD$ at a right angle.',
        },
        {
          label: 'Read the witness through the half-diagonals',
          formula: 'AC \\perp BD,\\ \\bigl(\\tfrac{d_1}{2}\\bigr)^2 + \\bigl(\\tfrac{d_2}{2}\\bigr)^2 = \\text{side}^2',
          explanation: 'Each half-diagonal is a leg of a right triangle whose hypotenuse is a side: half-diagonals $5$ and $12$ give side $\\sqrt{25 + 144} = 13$; the area formula $\\tfrac{1}{2} d_1 d_2$ gives $120$. Both numbers re-verified by the shoelace audit.',
        },
      ],
      result: 'Every rhombus has perpendicular bisecting diagonals: half-diagonal legs $5$ and $12$ force side $13$, and $\\tfrac{1}{2} \\cdot 10 \\cdot 24 = 120$ — the diagonal law in full.',
    },
    {
      kind: 'figure',
      caption: 'Figure F9 — the rhombus witness. The rhombus built on perpendicular bisecting diagonals of 10 (horizontal) and 24 (vertical): half-diagonals 5 and 12 are the legs of the shaded right triangle whose hypotenuse is a side of 13; area ½ · 10 · 24 = 120. Perpendicular bisection is the rhombus’s fingerprint.',
      svg: geo61Rhombus10('Coordinate diagram of the rhombus with vertices at (minus 5, 0), (0, 12), (5, 0) and (0, minus 12), diagonals of lengths 10 and 24 crossing at right angles at the centre, half-diagonals 5 and 12 marked, and the shaded right triangle showing the side of 13 as hypotenuse.'),
    },
    {
      kind: 'para',
      text: 'Now the meet, and the honest census. A square passes BOTH fingerprint tests — its diagonals are equal AND perpendicular — and conversely a parallelogram passing both is a square. The census cuts both ways, which is what makes it honest: the $8 \\times 5$ rectangle has equal diagonals but sides $8 \\neq 5$, so it FAILS the rhombus test and is not a square; the 10-24 rhombus has perpendicular diagonals but diagonal lengths $10 \\neq 24$, so it FAILS the rectangle test and is not a square. The square is precisely the overlap in Figure F7 — reachable through either door, resident in both rooms. And the inclusion chain closes with the convention statement: under the INCLUSIVE definition (a trapezium has at least one pair of parallel sides), every parallelogram is a trapezium, every rectangle and rhombus too, and the family tree nests cleanly; books using the EXCLUSIVE definition (exactly one pair) eject parallelograms from the trapezium box, and nothing in the mathematics cares — but your answer sheet must match your book’s convention, so this book states its own plainly.',
    },
    {
      kind: 'example',
      title: 'Illustration 3 — sorting the square through both doors',
      steps: [
        'The candidate: the square $S$ with vertices $(0, 0)$, $(2, 0)$, $(2, 2)$, $(0, 2)$. Sort it into the tree.',
        'It is a parallelogram: opposite sides run slope $0$ and $\\infty$ in pairs — both pairs parallel (or one sweep of the vertex law: $A + C = (2, 2) = B + D$).',
        'Rectangle door: all four corner angles are $90^\\circ$ (horizontal meets vertical), and the diagonals agree: $\\sqrt{2^2 + 2^2} = \\sqrt{8} = 2\\sqrt{2} \\approx 2.8284$ on both. Pass.',
        'Rhombus door: all four sides measure $2$, and the diagonals are perpendicular — directions $(2, 2)$ and $(-2, 2)$ have dot product $0$. Pass.',
        'Both doors open, so the figure sits in the overlap: it is a rectangle AND a rhombus — a square, the meet.',
        'Now, ∴ the square is the unique family member that is both a rectangle and a rhombus.',
      ],
      answer: 'a square: parallelogram, rectangle (equal diagonals $2\\sqrt{2} \\approx 2.8284$) and rhombus (perpendicular diagonals) at once',
    },


    /* -------------------------------------------------------------- */
    /* 7. coordinates and the vertex law                               */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Coordinates and the vertex law: the 10-second diagnosis' },
    {
      kind: 'para',
      text: 'Put the whole lesson on a grid and it compresses into one sentence. Parallelism is a slope computation; equal sides are distance computations; bisection is a midpoint computation — every diagnosis of Sections 2 to 6 has a coordinate translation. But the bisection translation is so clean it deserves billing as a law of its own, the VERTEX LAW: a quadrilateral $ABCD$ is a parallelogram exactly when $A + C = B + D$, where the vertices are read as position vectors. The reason is one line long: $O$ bisects both diagonals means the midpoint of $AC$ equals the midpoint of $BD$; midpoint means half the vector sum; and halving both sides of $\\tfrac{A + C}{2} = \\tfrac{B + D}{2}$ gives the law. On the running witness: $A + C = (1, 1) + (9, 5) = (10, 6)$ and $B + D = (7, 1) + (3, 5) = (10, 6)$ — the same sum, and half of it, $(5, 3)$, is precisely the crossing point $O$ of Figure F10.',
    },
    {
      kind: 'figure',
      caption: 'Figure F10 — the vertex law witnessed. A + C = (1, 1) + (9, 5) = (10, 6) and B + D = (7, 1) + (3, 5) = (10, 6): equal sums, and half the sum is O (5, 3), the shared midpoint of both diagonals. One addition sentence reads the whole bisection story.',
      svg: geo61VertexLaw('Coordinate diagram of the running parallelogram with both diagonals meeting at O at (5, 3), and the vertex-law computation A plus C equals (10, 6) equal to B plus D displayed, half the sum giving O.'),
    },
    {
      kind: 'para',
      text: 'The vertex law is also an area shortcut waiting to happen. The shoelace computation on the four vertices in order — $\\tfrac{1}{2}|x_A y_B + x_B y_C + x_C y_D + x_D y_A - x_B y_A - x_C y_B - x_D y_C - x_A y_D|$ — returns the area of ANY polygon directly. On the running parallelogram it returns $24$, which is exactly base $6$ times height $4$: the bottom side runs at $y = 1$, the top at $y = 5$, so the height is $4$ and the area is $6 \\times 4 = 24$. The shoelace re-read doubles as a checksum: run the triangle $ABC$ alone and it returns $12$ — half the parallelogram, because the diagonal splits the area exactly as it splits the congruence. Every quadrilateral area in this chapter can be earned twice — geometry first, shoelace second — and they had better agree.',
    },
    {
      kind: 'para',
      text: 'Here is the 10-second discipline, the fastest honest test in school geometry. Given four points: FIRST compute $A + C$ and $B + D$. If they differ, stop — the figure is not a parallelogram, and the trap quad shows how fast the refusal lands: $A + C = (5, 3)$ against $B + D = (5, 4)$, refused before any slope is touched. If they agree, you may still spend one more second confirming with a slope pair (a shared value across $AB$ and $DC$), because equal sums certify a parallelogram but say nothing about which KIND — the rectangle, rhombus and square tell-tales of Section 6 are separate questions with separate answers. On the fresh candidate $A(0, 0)$, $B(6, 0)$, $C(8, 4)$, $D(2, 4)$: $A + C = (8, 4)$ and $B + D = (8, 4)$ — certified, in one breath.',
    },
    {
      kind: 'para',
      text: 'Five cards collect the chapter in revision form: the cascade, the vertex law, the family inclusions, the rhombus diagonal law and the area pair. Each card carries its witness numbers — the same numbers the verification engine recomputed before this prose was allowed to stand.',
    },
    {
      kind: 'formula',
      name: 'The parallelogram cascade (the four diagnosis theorems)',
      latex: 'AB = DC,\\quad AD = BC,\\quad \\angle A = \\angle C,\\quad \\angle B = \\angle D,\\quad \\angle A + \\angle B = 180^\\circ,\\quad OA = OC,\\ OB = OD',
      note: 'all proved from the definition via ONE diagonal and ASA (G-CO.C.11); witnesses on $A(1,1)$, $B(7,1)$, $C(9,5)$, $D(3,5)$: sides $6$ and $2\\sqrt{5} \\approx 4.4721$, angles $63.4350^\\circ$ and $116.5650^\\circ$, bisection point $O(5,3)$',
    },
    {
      kind: 'formula',
      name: 'The vertex law: the coordinate diagnosis',
      latex: 'ABCD \\text{ is a parallelogram} \\iff A + C = B + D',
      note: 'witness: $(10, 6)$ on both sides, half-sum $O(5, 3)$; the trap quad fails instantly: $(5, 3) \\neq (5, 4)$ — the 10-second refusal',
    },
    {
      kind: 'formula',
      name: 'The family inclusions (the tree in one breath)',
      latex: '\\text{rectangle} = \\text{parallelogram} + 1\\text{ right angle};\\quad \\text{rhombus} = \\text{parallelogram} + 4 \\text{ equal sides};\\quad \\text{square} = \\text{rectangle} \\cap \\text{rhombus} \\subseteq \\text{parallelogram} \\subseteq \\text{trapezium (inclusive)}',
      note: 'equal diagonals certify the rectangle ($\\sqrt{89} \\approx 9.4340$ twice on the 8 by 5); perpendicular bisecting diagonals certify the rhombus; the square passes BOTH tests while the 8 by 5 rectangle fails the rhombus test ($8 \\neq 5$) and the 10-24 rhombus fails the rectangle test ($10 \\neq 24$)',
    },
    {
      kind: 'formula',
      name: 'The rhombus diagonal law',
      latex: '\\text{side}^2 = \\Bigl(\\tfrac{d_1}{2}\\Bigr)^2 + \\Bigl(\\tfrac{d_2}{2}\\Bigr)^2,\\qquad \\text{area} = \\tfrac{1}{2}\\, d_1 d_2',
      note: 'witness: diagonals $10$ and $24$ give half-legs $5$ and $12$, side $13$, area $120$; the diagonals are perpendicular bisectors of each other in every rhombus',
    },

    /* -------------------------------------------------------------- */
    /* 8. terms                                                        */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'parallelogram', def: 'A quadrilateral with BOTH pairs of opposite sides parallel ($AB \\parallel DC$ and $AD \\parallel BC$). The definition grants parallelism alone; every other property is a theorem proved from it.' },
        { term: 'diagonal', def: 'A segment joining two opposite vertices of a quadrilateral ($AC$ and $BD$). One diagonal cuts any parallelogram into two congruent triangles; both together always cross at the bisection point $O$.' },
        { term: 'opposite sides and opposite angles', def: 'The side pairs that share no vertex ($AB$ with $DC$, $AD$ with $BC$) and the angle pairs at opposite vertices ($\\angle A$ with $\\angle C$, $\\angle B$ with $\\angle D$). In any parallelogram both sides of each pair are equal — the cascade’s first two rows.' },
        { term: 'consecutive angles', def: 'Two angles of the parallelogram sharing a side, such as $\\angle A$ and $\\angle B$. They are always supplementary: $\\angle A + \\angle B = 180^\\circ$ — co-interior angles between the parallels.' },
        { term: 'the diagnosis cascade', def: 'The four proved theorems: opposite sides equal, opposite angles equal, consecutive angles supplementary, diagonals bisect each other. Witnesses on $A(1,1)$, $B(7,1)$, $C(9,5)$, $D(3,5)$: sides $6$ and $2\\sqrt{5}$, angles $63.4350^\\circ$ and $116.5650^\\circ$, crossing $O(5,3)$.' },
        { term: 'the vertex law', def: 'The coordinate form of bisection: $ABCD$ is a parallelogram exactly when $A + C = B + D$ as position vectors. Witness sum $(10, 6)$, half-sum $O(5,3)$; the trap quad fails it at once, $(5,3) \\neq (5,4)$.' },
        { term: 'converse', def: 'A property run backwards as a certification. Three are proved: both pairs of opposite sides equal; one pair equal AND parallel; diagonals bisect each other. Each forces the quadrilateral to be a parallelogram.' },
        { term: 'counterexample discipline', def: 'A condition not on the certified list is retired by ONE explicit quadrilateral obeying it that is not a parallelogram. The star witness: $A(0,0)$, $B(4,0)$, $C(5,3)$, $D(1,4)$ — vertex law $(5,3) \\neq (5,4)$, slope $0$ against $-\\tfrac{1}{4}$, side pairs $4$ vs $\\sqrt{17}$ and $\\sqrt{17}$ vs $\\sqrt{10}$.' },
        { term: 'rectangle', def: 'A parallelogram with (hence all) right angles. Fingerprint: equal diagonals — $\\sqrt{89} \\approx 9.4340$ twice on the $8 \\times 5$, cut at the shared midpoint $(4, 2.5)$.' },
        { term: 'rhombus', def: 'A parallelogram with all four sides equal. Fingerprint: diagonals that are perpendicular bisectors of each other; half-diagonals $5$ and $12$ force side $\\sqrt{5^2 + 12^2} = 13$ and area $\\tfrac{1}{2} \\cdot 10 \\cdot 24 = 120$.' },
        { term: 'square', def: 'The meet of the family: a rectangle AND a rhombus at once, so its diagonals are equal AND perpendicular. The $2 \\times 2$ square carries diagonals $2\\sqrt{2} \\approx 2.8284$ and passes both fingerprint tests.' },
        { term: 'trapezium (inclusive convention)', def: 'Under the convention this book flies: a quadrilateral with at least one pair of parallel sides. Every parallelogram therefore qualifies as a trapezium; books using the exclusive convention (exactly one pair) disagree — match the convention your answer sheet expects.' },
        { term: 'shoelace area', def: 'The coordinate formula $\\tfrac{1}{2}|\\sum (x_i y_{i+1} - x_{i+1} y_i)|$ for a polygon’s area read from its vertices in order. Returns $24$ on the running parallelogram ($6 \\times 4$) and $12$ on triangle $ABC$ — half, as the diagonal split promises.' },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 9. quiz (key [2,4,0,3,1] — PINNED)                              */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The single condition that DEFINES a parallelogram is —',
          options: [
            'a quadrilateral whose four sides are all equal',
            'a quadrilateral with at least one pair of parallel sides',
            'a quadrilateral whose BOTH pairs of opposite sides are parallel — the definition, nothing more',
            'a quadrilateral whose diagonals are equal',
          ],
          answer: 2,
          explain: 'The definition is exactly both pairs of opposite sides parallel; equal sides, right angles and equal diagonals are all THEOREMS that certain sub-families earn later, never part of the entry test. Option (a) describes a rhombus — a parallelogram with an extra property, so it proves too much. Option (b) is the trapezium’s inclusive condition, one pair short of the definition. Option (d) is the rectangle’s diagonal fingerprint, a consequence of right angles, not a defining sentence. Option (c) quotes the definition verbatim — and every other property in this lesson is proved FROM it, which is why the direction matters.',
        },
        {
          q: 'In the running parallelogram A(1, 1), B(7, 1), C(9, 5), D(3, 5), the diagonals AC = 4√5 ≈ 8.9443 and BD = 4√2 ≈ 5.6569 —',
          options: [
            'are equal in length, since all parallelogram diagonals are equal',
            'cross at right angles, since all parallelogram diagonals are perpendicular',
            'never actually meet, since they run in different directions',
            'have different midpoints, (5, 3) and (5, 4)',
            'bisect each other: both midpoints are (5, 3), so each diagonal is cut exactly in half',
          ],
          answer: 4,
          explain: 'The bisection theorem (G-CO.C.11, row three) says the diagonals cut each other in half — the witness pays: midpoint of AC is ((1+9)/2, (1+5)/2) = (5, 3) and midpoint of BD is ((7+3)/2, (1+5)/2) = (5, 3), the same point O. Option (a) is the rectangle’s property — these diagonals are badly unequal (√80 against √32). Option (b) is the rhombus’s property — direction (8, 4) dot (−4, 4) = −32 + 16 = −16, not zero. Option (c) is impossible: two segments joining opposite vertices of a convex quadrilateral always cross. Option (d) miscomputes the second midpoint — (7+3)/2 is 5, not 5 plus a fake offset; only (e) survives the arithmetic.',
        },
        {
          q: 'The quadrilateral A(0, 0), B(4, 0), C(5, 3), D(1, 4) is NOT a parallelogram. The fastest honest refusal is —',
          options: [
            'the vertex law: A + C = (5, 3) but B + D = (5, 4) — the diagonal midpoints disagree',
            'its angle sum is not 360°',
            'its four sides are not all equal',
            'a parallelogram must contain a right angle',
          ],
          answer: 0,
          explain: 'One addition sentence settles it: A + C = (0+5, 0+3) = (5, 3) while B + D = (4+1, 0+4) = (5, 4) — unequal sums, so the diagonal midpoints (2.5, 1.5) and (2.5, 2) disagree and the figure is refused in ten seconds. Option (b) is false on its face: EVERY quadrilateral has angle sum 360° by the charter of Section 1. Option (c) proves nothing — all sides equal is the rhombus’s extra property, not a requirement; a generic parallelogram has two different side lengths. Option (d) invents a right-angle requirement that no parallelogram carries — the 70°/110° witness has none. Only (a) runs a certified converse in reverse, quickly and legally.',
        },
        {
          q: 'A quadrilateral whose diagonals bisect each other at right angles is —',
          options: [
            'necessarily a rectangle, since bisecting diagonals mean equal angles',
            'necessarily a square, since right angles are involved',
            'necessarily just a parallelogram — the right angle adds nothing',
            'a rhombus: bisecting diagonals make it a parallelogram, and the right angle at the crossing makes it a rhombus',
          ],
          answer: 3,
          explain: 'Read the two facts as two theorems in sequence. Bisecting diagonals are converse C3: the figure is a parallelogram. Adding the right angle at the crossing promotes it: in a parallelogram, perpendicular diagonals force all four sides equal (the rhombus theorem of Section 6 run backwards), so the figure is a rhombus. Option (a) confuses perpendicular with equal — the rectangle needs EQUAL diagonals, and nothing here says the halves match across diagonals. Option (b) stacks the error: a square needs equal AND perpendicular; a 10-24 rhombus has perpendicular bisecting diagonals and is no square. Option (c) throws away information — the right angle is exactly what lifts parallelogram to rhombus. Only (d) names both steps in order.',
        },
        {
          q: 'The vertex law A + C = B + D, read as a geometric sentence, says —',
          options: [
            'the area of the quadrilateral equals base times height',
            'the two diagonal midpoints coincide — the diagonals bisect each other, which is exactly the parallelogram condition (converse C3 in one line)',
            'the quadrilateral must be a rectangle',
            'opposite angles are supplementary',
          ],
          answer: 1,
          explain: 'Half of $A + C$ is the midpoint of diagonal $AC$; half of $B + D$ is the midpoint of $BD$; equal sums mean equal midpoints, and a shared midpoint is precisely “the diagonals bisect each other” — converse C3, so the figure is a parallelogram. Option (a) drags in the area formula, a different job the shoelace does. Option (c) over-claims: the vertex law certifies a parallelogram and says nothing about angles — the 70°/110° witness satisfies it with no right angle anywhere. Option (d) describes cascade row 3, a consequence of parallel sides, unrelated to the vector sum. Only (b) reads the law for what it encodes.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 10. graded exercises (15, L1-L6, full step solutions)           */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — the parallelogram machines and their audits',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'For the running parallelogram $A(1, 1)$, $B(7, 1)$, $C(9, 5)$, $D(3, 5)$, compute all four side lengths and verify that both pairs of opposite sides are equal.',
              solution: [
                'Sol. Split: distance formula on each side, in order.',
                '$AB = \\sqrt{(7-1)^2 + (1-1)^2} = \\sqrt{36} = 6$; $DC = \\sqrt{(9-3)^2 + (5-5)^2} = \\sqrt{36} = 6$ — the first pair agrees.',
                '$AD = \\sqrt{(3-1)^2 + (5-1)^2} = \\sqrt{4 + 16} = \\sqrt{20} = 2\\sqrt{5} \\approx 4.4721$.',
                '$BC = \\sqrt{(9-7)^2 + (5-1)^2} = \\sqrt{20} = 2\\sqrt{5} \\approx 4.4721$ — the second pair agrees.',
                'Now, ∴ $AB = DC = 6$ and $AD = BC = 2\\sqrt{5} \\approx 4.4721$: cascade row 1, witnessed in coordinates.',
              ],
              answer: '$AB = DC = 6$ and $AD = BC = 2\\sqrt{5} \\approx 4.4721$',
            },
            {
              q: 'A parallelogram $PQRS$ has $\\angle P = 70^\\circ$. Find the other three angles, citing the cascade row used at each step, and check the total against the quadrilateral charter.',
              solution: [
                'Sol. Split: neighbour first, then the opposites.',
                'Row 3 (consecutive angles supplementary): $PQ \\parallel SR$ with $PS$ a transversal, so $\\angle P + \\angle Q = 180^\\circ$ — $\\angle Q = 110^\\circ$.',
                'Row 2 (opposite angles equal): $\\angle R = \\angle P = 70^\\circ$ and $\\angle S = \\angle Q = 110^\\circ$.',
                'Charter check: $70 + 110 + 70 + 110 = 360$ — the angle-sum charter of Section 1 holds.',
                'Now, ∴ the angles are $\\angle Q = 110^\\circ$, $\\angle R = 70^\\circ$, $\\angle S = 110^\\circ$ — the 70/110 cascade witnessed.',
              ],
              answer: '$\\angle Q = 110^\\circ$, $\\angle R = 70^\\circ$, $\\angle S = 110^\\circ$; total 360',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Use the vertex law to sort the three candidates: (i) $P(0,0)$, $Q(6,0)$, $R(8,4)$, $S(2,4)$; (ii) $P(0,0)$, $Q(4,0)$, $R(5,3)$, $S(1,4)$; (iii) $P(1,2)$, $Q(6,2)$, $R(8,5)$, $S(3,5)$.',
              solution: [
                'Sol. Split: compute $P + R$ and $Q + S$ for each candidate.',
                '(i) $P + R = (8, 4)$ and $Q + S = (8, 4)$ — equal sums: a parallelogram.',
                '(ii) $P + R = (5, 3)$ and $Q + S = (5, 4)$ — the y-coordinates differ: NOT a parallelogram (the trap quad, recognised on sight).',
                '(iii) $P + R = (9, 7)$ and $Q + S = (9, 7)$ — equal sums: a parallelogram.',
                'Now, ∴ (i) and (iii) are parallelograms; (ii) is refused because $(5, 3) \\neq (5, 4)$.',
              ],
              answer: '(i) and (iii) are parallelograms; (ii) is not — $(5, 3) \\neq (5, 4)$',
            },
            {
              q: 'For $A(0, 0)$, $B(5, 0)$, $C(6, 3)$, $D(1, 3)$, compute the midpoints of both diagonals and state what the result certifies. Cross-check with converse C2.',
              solution: [
                'Sol. Split: midpoint of $AC$, midpoint of $BD$, compare.',
                'Midpoint of $AC$: $\\bigl(\\tfrac{0+6}{2}, \\tfrac{0+3}{2}\\bigr) = (3, 1.5)$.',
                'Midpoint of $BD$: $\\bigl(\\tfrac{5+1}{2}, \\tfrac{0+3}{2}\\bigr) = (3, 1.5)$ — the same point, so the diagonals bisect each other.',
                'Converse C3 certifies a parallelogram. Cross-check (C2): $AB = 5 = DC$ with slopes $0$ and $0$ — one pair equal AND parallel, the same verdict.',
                'Now, ∴ both diagonal midpoints are $(3, 1.5)$ and the quadrilateral is a parallelogram.',
              ],
              answer: 'both midpoints $(3, 1.5)$ — the diagonals bisect each other, so the figure is a parallelogram',
            },
            {
              q: 'Compute all four slopes of $P(0, 0)$, $Q(5, 0)$, $R(6, 3)$, $S(1, 3)$ and decide by the definition. Then run the same audit on the trap quad $A(0, 0)$, $B(4, 0)$, $C(5, 3)$, $D(1, 4)$.',
              solution: [
                'Sol. Split: slopes of the two opposite pairs, in turn.',
                'Candidate 1: $PQ$ slope $0$; $SR$ slope $(3-3)/(6-1) = 0$ — pair 1 parallel. $PS$ slope $(3-0)/(1-0) = 3$; $QR$ slope $(3-0)/(6-5) = 3$ — pair 2 parallel.',
                'Both pairs parallel by the definition: a parallelogram.',
                'Trap: $AB$ slope $0$, but $DC$ slope $(3-4)/(5-1) = -\\tfrac{1}{4}$ — the first pair already fails, so no parallelogram.',
                'Now, ∴ candidate 1 is a parallelogram (slopes $0, 0$ and $3, 3$); the trap is refused on slope $0$ against $-\\tfrac{1}{4}$.',
              ],
              answer: 'candidate 1: parallelogram (slopes 0, 0 and 3, 3); trap: refused — slope 0 against $-\\tfrac{1}{4}$',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Disqualify the trap quadrilateral $A(0, 0)$, $B(4, 0)$, $C(5, 3)$, $D(1, 4)$ completely: vertex law, diagonal midpoints, slopes and all four side lengths.',
              solution: [
                'Sol. Split: three independent audits, one verdict.',
                'Vertex law: $A + C = (5, 3)$ but $B + D = (5, 4)$ — unequal, refused.',
                'Diagonal midpoints: midpoint of $AC$ is $(2.5, 1.5)$; midpoint of $BD$ is $(2.5, 2)$ — $0.5$ apart, the miss made visible.',
                'Slopes: $AB$ has slope $0$; $DC$ has slope $(3-4)/(5-1) = -\\tfrac{1}{4}$ — the first pair is not even parallel.',
                'Side lengths: $AB = 4$, $DC = \\sqrt{(5-1)^2 + (3-4)^2} = \\sqrt{17} \\approx 4.1231$; $AD = \\sqrt{17} \\approx 4.1231$, $BC = \\sqrt{(5-4)^2 + (3-0)^2} = \\sqrt{10} \\approx 3.1623$ — neither pair equal.',
                'Now, ∴ not a parallelogram: $(5, 3) \\neq (5, 4)$, slope $0$ against $-\\tfrac{1}{4}$, and side pairs $4$ vs $\\sqrt{17}$, $\\sqrt{17}$ vs $\\sqrt{10}$ — three strikes.',
              ],
              answer: 'not a parallelogram: $(5, 3) \\neq (5, 4)$; slope $0$ against $-\\tfrac{1}{4}$; sides $4$ vs $\\sqrt{17} \\approx 4.1231$ and $\\sqrt{17}$ vs $\\sqrt{10}$',
              figures: [
                {
                  caption: 'The trap disproof for this exercise: the two would-be diagonal midpoints M₁ (2.5, 1.5) and M₂ (2.5, 2) sit 0.5 apart, and DC carries slope −1/4 against AB’s slope 0 — the visual core of the refusal.',
                  svg: geo61SolTrap('Solution diagram of quadrilateral A at (0, 0), B at (4, 0), C at (5, 3), D at (1, 4) with the two diagonal midpoints M1 and M2 marked as distinct points and the failing slopes 0 and minus one quarter displayed.'),
                },
              ],
            },
            {
              q: 'Certify $A(0, 0)$, $B(5, 0)$, $C(6, 3)$, $D(1, 3)$ by converse C2, name the second pair it forces, and compute the area two ways.',
              solution: [
                'Sol. Split: the given pair first, the forced pair second.',
                'C2 given: $AB = 5$ and $DC = 5$ with slopes $0$ and $0$ — one pair equal AND parallel.',
                'The C2 congruence (shared diagonal $BD$, SAS) forces $AD = BC = \\sqrt{1 + 9} = \\sqrt{10}$ with slopes $3$ and $3$ — the second pair, equal AND parallel.',
                'Area, geometry first: base $AB = 5$, height $3$ (the top edge sits at $y = 3$): area $= 5 \\times 3 = 15$.',
                'Area, shoelace second: $\\tfrac{1}{2}|0 \\cdot 0 + 5 \\cdot 3 + 6 \\cdot 3 + 1 \\cdot 0 - 0 - 0 - 3 - 0| = \\tfrac{1}{2}(30) = 15$ — agreement.',
                'Now, ∴ a parallelogram with $AD = BC = \\sqrt{10}$ and area $15$, certified and double-checked.',
              ],
              answer: 'a parallelogram: the second pair is $AD = BC = \\sqrt{10}$, area $15$ by base-times-height and by shoelace',
            },
            {
              q: 'The rectangle $A(0, 0)$, $B(8, 0)$, $C(8, 5)$, $D(0, 5)$: compute both diagonals, their shared midpoint, and confirm the rectangle fingerprint.',
              solution: [
                'Sol. Split: diagonal $AC$, diagonal $BD$, then the midpoints.',
                '$AC = \\sqrt{8^2 + 5^2} = \\sqrt{64 + 25} = \\sqrt{89} \\approx 9.4340$.',
                '$BD = \\sqrt{(8-0)^2 + (0-5)^2} = \\sqrt{64 + 25} = \\sqrt{89} \\approx 9.4340$ — the same surd: equal diagonals.',
                'Midpoints: $\\bigl(\\tfrac{0+8}{2}, \\tfrac{0+5}{2}\\bigr) = (4, 2.5)$ for BOTH — the bisection every parallelogram owes.',
                'Equal diagonals are the rectangle’s fingerprint (Section 6), and here they are witnessed.',
                'Now, ∴ $AC = BD = \\sqrt{89} \\approx 9.4340$, shared midpoint $(4, 2.5)$ — the fingerprint confirmed.',
              ],
              answer: '$AC = BD = \\sqrt{89} \\approx 9.4340$, shared midpoint $(4, 2.5)$',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'A rhombus has diagonals of length 10 and 24, bisecting each other at right angles. Find the side length and the area, and state the law each computation uses.',
              solution: [
                'Sol. Split: the half-diagonals first — they are the legs of a right triangle.',
                'The diagonals bisect each other (every rhombus is a parallelogram), so the half-diagonals are $10/2 = 5$ and $24/2 = 12$.',
                'Rhombus law: the diagonals are perpendicular, so each side is the hypotenuse of a right triangle with legs 5 and 12: $\\text{side}^2 = 5^2 + 12^2 = 25 + 144 = 169$.',
                'Side $= \\sqrt{169} = 13$.',
                'Diagonal area law: $\\text{area} = \\tfrac{1}{2} \\cdot d_1 \\cdot d_2 = \\tfrac{1}{2} \\cdot 10 \\cdot 24 = 120$.',
                'Now, ∴ side $13$, area $120$ — the 5-12-13 right triangle hiding inside the rhombus.',
              ],
              answer: 'side $13$, area $120$',
              figures: [
                {
                  caption: 'The 5-12-13 construction for this exercise: the half-diagonals 5 and 12 are the legs of the shaded right triangle whose hypotenuse is a side of 13; area ½ · 10 · 24 = 120.',
                  svg: geo61SolRhombus('Solution diagram of the rhombus built on diagonals 10 and 24 with the shaded right triangle showing legs 5 and 12 and hypotenuse 13, the right angle marked at the centre.'),
                },
              ],
            },
            {
              q: 'Prove converse C2 in full: if one pair of opposite sides of a quadrilateral is both equal and parallel, the quadrilateral is a parallelogram.',
              solution: [
                'Sol. Split: name the given, draw the helper segment, run one congruence, cash two payouts.',
                'Given: in quadrilateral $ABCD$, $AB = DC$ and $AB \\parallel DC$. Draw diagonal $BD$.',
                'Z-pair: $AB \\parallel DC$ cut by transversal $BD$ gives the alternate interior angles $\\angle ABD = \\angle CDB$.',
                'SAS on the shared segment: $AB = DC$ (given), $\\angle ABD = \\angle CDB$ (Z-pair), $BD = DB$ (identity) — so $\\triangle ABD \\cong \\triangle CDB$.',
                'Cash payout 1: CPCTC gives $AD = CB$ — the second pair of opposite sides is equal. Cash payout 2: CPCTC gives $\\angle ADB = \\angle CBD$, a Z-pair forcing $AD \\parallel CB$.',
                'Both pairs parallel ($AB \\parallel DC$ given, $AD \\parallel CB$ earned): the definition is met.',
                'Now, ∴ $ABCD$ is a parallelogram — the shared-diagonal SAS congruence manufactures the second pair, equal and parallel at once.',
              ],
              answer: '$ABCD$ is a parallelogram — SAS on the shared diagonal earns the second pair equal AND parallel',
            },
            {
              q: 'Diagnose $A(0, 0)$, $B(6, 0)$, $C(8, 4)$, $D(2, 4)$ three ways — vertex law, slopes, side pairs — and compute the area.',
              solution: [
                'Sol. Split: three audits, then the area.',
                'Vertex law: $A + C = (8, 4)$ and $B + D = (8, 4)$ — equal sums: certified (the shared midpoint is $(4, 2)$).',
                'Slopes: $AB$ slope $0$ and $DC$ slope $(4-4)/(8-2) = 0$; $AD$ slope $(4-0)/(2-0) = 2$ and $BC$ slope $(4-0)/(8-6) = 2$ — both pairs parallel, the definition met directly.',
                'Side pairs: $AB = 6 = DC$; $AD = \\sqrt{4 + 16} = \\sqrt{20} = 2\\sqrt{5} \\approx 4.4721$ and $BC = \\sqrt{4 + 16} = 2\\sqrt{5} \\approx 4.4721$ — both pairs equal (C1 route).',
                'Area: base $6$, height $4$ — $24$; the shoelace agrees.',
                'Now, ∴ a parallelogram three ways over, with area $24$.',
              ],
              answer: 'a parallelogram — vertex law $(8, 4) = (8, 4)$, slopes $0, 0$ and $2, 2$, sides $6$ and $2\\sqrt{5} \\approx 4.4721$; area $24$',
              figures: [
                {
                  caption: 'The coordinate diagnosis check for this exercise: the vertex-law sums A + C and B + D both read (8, 4), and the shared midpoint O (4, 2) sits on both diagonals — the ten-second test drawn out.',
                  svg: geo61SolCoord('Solution diagram of quadrilateral A at (0, 0), B at (6, 0), C at (8, 4), D at (2, 4) with both diagonals crossing at O at (4, 2) and the vertex-law sums both equal to (8, 4) displayed.'),
                },
              ],
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Prove: a parallelogram with one right angle is a rectangle, and its diagonals are equal. Witness the proof on the $8 \\times 5$ rectangle.',
              solution: [
                'Sol. Split: angles first, diagonals second.',
                'Let $\\angle A = 90^\\circ$ in parallelogram $ABCD$. Consecutive angles are supplementary (row 3): $\\angle B = 90^\\circ$ and $\\angle D = 90^\\circ$; opposite angles are equal (row 2): $\\angle C = 90^\\circ$ — all four corners are right angles.',
                'Compare triangles $ABC$ and $BAD$: side $AB$ shared; $\\angle ABC = \\angle BAD = 90^\\circ$; side $BC = AD$ (cascade row 1).',
                'SAS: $\\triangle ABC \\cong \\triangle BAD$ — the included right angles match.',
                'CPCTC: the third sides agree — $AC = BD$. Witness: both read $\\sqrt{8^2 + 5^2} = \\sqrt{89} \\approx 9.4340$, cut in half at $(4, 2.5)$.',
                'Now, ∴ one right angle forces all four, and SAS forces equal diagonals: the figure is a rectangle, fingerprint and all.',
              ],
              answer: 'a rectangle: all four angles $90^\\circ$, diagonals equal ($\\sqrt{89} \\approx 9.4340$ on the witness)',
            },
            {
              q: 'Prove the vertex law in both directions: $ABCD$ is a parallelogram if and only if $A + C = B + D$, with the vertices read as position vectors. Witness on the running parallelogram.',
              solution: [
                'Sol. Split: forward direction, reverse direction, witness.',
                'Forward: if $ABCD$ is a parallelogram, its diagonals bisect each other (G-CO.C.11), so the midpoint of $AC$ equals the midpoint of $BD$: $\\tfrac{A + C}{2} = \\tfrac{B + D}{2}$. Multiply by 2: $A + C = B + D$.',
                'Reverse: if $A + C = B + D$, halve both sides: the midpoints of the two diagonals coincide — one point $O$ sits at the middle of both segments, which is exactly “the diagonals bisect each other”.',
                'Converse C3 then certifies the parallelogram. The law is the bisection theorem wearing vector clothes.',
                'Witness: $A + C = (1, 1) + (9, 5) = (10, 6)$ and $B + D = (7, 1) + (3, 5) = (10, 6)$; the half-sum $(5, 3)$ is the crossing point $O$.',
                'Now, ∴ $A + C = B + D$ exactly when the diagonals bisect each other — witness $(10, 6)$, half-sum $O(5, 3)$.',
              ],
              answer: '$A + C = B + D$ if and only if the diagonals bisect each other — witness $(10, 6)$, half-sum $O(5, 3)$',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'The inclusive trapezium debate. State the inclusive convention, prove that every parallelogram is a trapezium under it, exhibit a trapezium that is not a parallelogram, and classify the square through the full tree.',
              solution: [
                'Sol. Split: the convention, the inclusion, the strictness witness, the square.',
                'Convention (stated, not hidden): a trapezium is a quadrilateral with at least one pair of parallel sides.',
                'Inclusion: a parallelogram has BOTH pairs of opposite sides parallel — in particular at least one pair — so every parallelogram (and every rectangle, rhombus and square) is a trapezium under this convention.',
                'Strictness witness: a quadrilateral with $AB \\parallel DC$ but $AD$ not parallel to $BC$ (an isosceles trapezium, say) satisfies the convention and fails the parallelogram definition — the inclusion is strict on that side.',
                'The square $2 \\times 2$: parallelogram (both pairs parallel); rectangle (diagonals $2\\sqrt{2} \\approx 2.8284$ equal, all angles $90^\\circ$); rhombus (sides all $2$, diagonals perpendicular); trapezium (inclusive clause).',
                'Now, ∴ parallelogram $\\subseteq$ trapezium (inclusive), strictly; and square $=$ rectangle $\\cap$ rhombus $\\subseteq$ parallelogram — the whole tree, honestly nested.',
              ],
              answer: 'every parallelogram is a trapezium under the inclusive convention (strictly); the square is a rectangle and a rhombus at once, diagonals $2\\sqrt{2} \\approx 2.8284$',
            },
            {
              q: 'The charter audit. Prove the angle sum $360^\\circ$ with ONE diagonal, re-derive it with the OTHER diagonal, and witness both on the running parallelogram’s angle list $63.4350^\\circ, 116.5650^\\circ, 63.4350^\\circ, 116.5650^\\circ$. State honestly what the argument assumes.',
              solution: [
                'Sol. Split: the first cut, the second cut, the witness, the honesty clause.',
                'First cut: diagonal $AC$ (inside the convex quadrilateral) splits $ABCD$ into triangles $ABC$ and $CDA$; the quadrilateral’s angles are the two triangle angle sums repackaged with nothing lost: $180^\\circ + 180^\\circ = 360^\\circ$.',
                'Second cut: diagonal $BD$ splits it into triangles $ABD$ and $CDB$ — the same four angles repackaged differently, so the sum reads $360^\\circ$ again. The charter does not care which scalpel you use.',
                'Witness: the running parallelogram carries angles $63.4350^\\circ + 116.5650^\\circ + 63.4350^\\circ + 116.5650^\\circ = 360^\\circ$, and each adjacent pair sums to $180^\\circ$ — row 3 of the cascade, consistent to six decimal places.',
                'Honesty clause: the argument assumes the diagonal lies inside the figure — true for every convex quadrilateral. Lesson 6.3 extends the audit to every species of quadrilateral, including the ones a diagonal can escape.',
                'Now, ∴ $360^\\circ$ by either diagonal — the charter, witnessed at $63.4350^\\circ$ and $116.5650^\\circ$.',
              ],
              answer: '$360^\\circ$ by either diagonal — witnessed at $63.4350^\\circ$ and $116.5650^\\circ$, convexity assumed',
            },
          ],
        },
      ],
    },

    /* -- APPEND TAIL (sections land above this line) -- */
  ],
}
