import type { Chapter, Lesson } from '../../../types'

/**
 * Geometry — chapter 6 "Quadrilaterals and Polygons" (CLOSED COMPLETE by
 * RUN 133, 2026-11-29 — the maths lane, whole-chapter cadence, v9.2
 * protocol; the RE-AUTHOR the pointer ordered after run 132's uncommitted
 * artifacts were destroyed — the three PROVEN re-banked specs were
 * re-executed exactly, identical pins and quiz keys).
 *
 * The three seats: 6.1 'Parallelograms and Their Family Tree' (geo601
 * 82/82 — 36 engine + 46 pins); 6.2 'The Midpoint Theorem and the
 * Trapezium' (geo602 71/71 — 26 + 45); 6.3 'Polygons: Vertex, Side,
 * Angle Sums, Convexity' (geo603 71/71 — 24 + 47, the chapter-closing
 * seat). The master pin set: scripts/pin_check_geo132.py 58/58.
 *
 * PROVENANCE: ground = the reference-scan-first pass (v9.2 amendment 9,
 * banked in docs/research/GEO_CH06_MASTER_PLAN.md + SOURCE_LOG's run-132
 * block): the Common Core HSG-CO.C.11 / G-CO.C.10 / G-CO.A.3 standards
 * (thecorestandards.org, fetched verbatim), NCERT class-8 Mathematics
 * ch. 3 'Understanding Quadrilaterals' and class-9 'Quadrilaterals' /
 * Ganita Prakash (real books, web-grounded: the Th 8.1-8.10 arc, the
 * midpoint theorem + converse, the exemplar's Varignon), the trapezium
 * midsegment web canon (M = 1/2 (b1 + b2)), the polygon canon (diagonals
 * n(n-3)/2, exterior sum 360, regular interior/exterior), Illustrative
 * Mathematics Geometry 2.2.13, and S.L. Loney's Plane Trigonometry ch. XVI
 * (the Drive library's real book) as the ground-check — plus the sibling
 * geometry chapters 3-5 (the congruence engine, similarity/BPT, the
 * symmetry re-reads). STUDY-NEVER-REPRODUCE absolute: every roster,
 * witness, figure, exercise and quiz item below is OUR OWN, engine-pinned
 * in scripts/verify-book5-ch06.ts (which re-runs the verify-first
 * harnesses against THIS file and closes with the CLOSED chapter census).
 */
/* ================================================================== */
/* lesson 6.1 — from docs/research/geo-ch06-wip/part-geo601.ts              */
/* ================================================================== */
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
  `<text x="${x}" y="${y}" font-family="${f61}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${s}</text>`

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
  u: number, ox: number, oy: number, step = 2, top = 30,
): string => {
  // `top` is the first pixel row the grid may occupy: every grid line,
  // axis and tick above it is suppressed so the figure header stays clean.
  const yTop = Math.max(oy - y1 * u, top)
  let s = ''
  for (let x = x0; x <= x1; x++) s += geo61Line(ox + x * u, yTop, ox + x * u, oy - y0 * u, c61.faint, 1.2)
  for (let y = y0; y <= y1; y++) if (oy - y * u >= top) s += geo61Line(ox + x0 * u, oy - y * u, ox + x1 * u, oy - y * u, c61.faint, 1.2)
  s += geo61Line(ox + x0 * u, oy, ox + x1 * u, oy, c61.mid, 2)
  s += geo61Line(ox, yTop, ox, oy - y0 * u, c61.mid, 2)
  for (let x = Math.ceil(x0 / step) * step; x <= x1; x += step) if (x !== 0) s += geo61Txt(ox + x * u, oy + 16, g61num(x), 11, c61.teal)
  for (let y = Math.ceil(y0 / step) * step; y <= y1; y += step) if (y !== 0 && oy - y * u >= top) s += geo61Txt(ox - 8, oy - y * u + 4, g61num(y), 11, c61.teal, 'end')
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
  parts.push(geo61Txt(px(1) - 10, py(1) + 32, 'A (1, 1)', 12.5, c61.ink, 'end'))
  parts.push(geo61Txt(px(7) + 10, py(1) + 32, 'B (7, 1)', 12.5, c61.ink, 'start'))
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
  parts.push(geo61Txt(px(1) - 10, py(1) + 32, 'A (1, 1)', 12.5, c61.ink, 'end'))
  parts.push(geo61Txt(px(7) + 10, py(1) + 32, 'B (7, 1)', 12.5, c61.ink, 'start'))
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
  parts.push(geo61Txt(409.2, 119.7, '70°', 12.5, c61.orange, 'start', '700'))
  parts.push(geo61Txt(219.9, 130.2, '110°', 12.5, c61.orange, 'middle', '700'))
  parts.push(geo61Dot(px(0), py(0), c61.ink, 4.5))
  parts.push(geo61Dot(px(5), py(0), c61.ink, 4.5))
  parts.push(geo61Dot(R[0], R[1], c61.ink, 4.5))
  parts.push(geo61Dot(S[0], S[1], c61.ink, 4.5))
  parts.push(geo61Txt(px(0) - 12, py(0) + 32, 'P (0, 0)', 12.5, c61.ink, 'end'))
  parts.push(geo61Txt(px(5) + 12, py(0) + 32, 'Q (5, 0)', 12.5, c61.ink, 'start'))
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
  parts.push(geo61Txt(px(1) - 10, py(1) + 32, 'A (1, 1)', 12.5, c61.ink, 'end'))
  parts.push(geo61Txt(px(7) + 10, py(1) + 32, 'B (7, 1)', 12.5, c61.ink, 'start'))
  parts.push(geo61Txt(px(9) + 8, py(5) - 12, 'C (9, 5)', 12.5, c61.ink, 'start'))
  parts.push(geo61Txt(px(3) - 8, py(5) - 12, 'D (3, 5)', 12.5, c61.ink, 'end'))
  parts.push(geo61Txt(462.7, 134.6, 'AO = OC = √20 ≈ 4.4721', 12, c61.amber, 'start'))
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
    parts.push(geo61Txt(333.4, 85.0, 'parallelogram', 11.5, c61.green, 'middle', '700'))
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
  parts.push(geo61Txt(px(0) - 12, py(0) + 32, 'A (0, 0)', 12.5, c61.ink, 'end'))
  parts.push(geo61Txt(px(4) + 12, py(0) + 18, 'B (4, 0)', 12.5, c61.ink, 'start'))
  parts.push(geo61Txt(px(5) + 12, py(3) - 2, 'C (5, 3)', 12.5, c61.ink, 'start'))
  parts.push(geo61Txt(px(1) - 12, py(4) - 14, 'D (1, 4)', 12.5, c61.ink, 'end'))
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
  parts.push(geo61Txt(29.5, 61.9, 'QUADRILATERALS', 13, c61.ink, 'start', '700'))
  parts.push(geo61Txt(155, 62, '— every four-sided figure', 11.5, c61.teal, 'start'))
  parts.push(geo61Txt(60, 102, 'TRAPEZIUMS (inclusive)', 12.5, c61.green, 'start', '700'))
  parts.push(geo61Txt(235, 102, '— at least one pair parallel', 11.5, c61.ink, 'start'))
  parts.push(geo61Txt(71.0, 141.9, 'PARALLELOGRAMS', 12.5, c61.mid, 'start', '700'))
  parts.push(geo61Txt(198, 142, '— both pairs parallel', 11.5, c61.ink, 'start'))
  parts.push(geo61Txt(186, 182, 'RECTANGLES', 12.5, c61.teal, 'middle', '700'))
  parts.push(geo61Txt(186, 202, 'diagonals', 11.5, c61.teal))
  parts.push(geo61Txt(186, 220, 'equal', 11.5, c61.teal))
  parts.push(geo61Txt(370, 182, 'RHOMBUSES', 12.5, c61.orange, 'middle', '700'))
  parts.push(geo61Txt(370, 202, 'diagonals', 11.5, c61.orange))
  parts.push(geo61Txt(370, 220, 'perpendicular', 11.5, c61.orange))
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
  parts.push(geo61Txt(px(0) - 12, py(0) + 32, 'A (0, 0)', 12.5, c61.ink, 'end'))
  parts.push(geo61Txt(px(8) + 12, py(0) + 32, 'B (8, 0)', 12.5, c61.ink, 'start'))
  parts.push(geo61Txt(px(8) + 12, py(5) - 8, 'C (8, 5)', 12.5, c61.ink, 'start'))
  parts.push(geo61Txt(px(0) - 12, py(5) - 8, 'D (0, 5)', 12.5, c61.ink, 'end'))
  parts.push(geo61Txt(467.2, 134.6, 'AC = BD = √89 ≈ 9.4340', 12, c61.amber, 'start'))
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
  parts.push(geo61Txt(320, 14, 'THE RHOMBUS FROM DIAGONALS 10 AND 24: SIDE √(5² + 12²) = 13', 13, c61.ink, 'middle', '700'))
  parts.push(geo61Grid(-6, 6, -12, 12, u, ox, oy))
  parts.push(geo61Poly([[px(-5), py(0)], [px(0), py(12)], [px(5), py(0)], [px(0), py(-12)]], c61.panel, 0.35, c61.mid, 3))
  parts.push(geo61Line(px(-5), py(0), px(5), py(0), c61.amber, 2.6, '8 6'))
  parts.push(geo61Line(px(0), py(12), px(0), py(-12), c61.orange, 2.6, '8 6'))
  parts.push(geo61Ticks(px(2.5), py(0), 1, 0, c61.amber, 1))
  parts.push(geo61Ticks(px(-2.5), py(0), 1, 0, c61.amber, 1))
  parts.push(geo61Ticks(px(0), py(6), 0, 1, c61.orange, 2))
  parts.push(geo61Ticks(px(0), py(-6), 0, 1, c61.orange, 2))
  parts.push(geo61RA(px(0), py(0), 1, 0, 0, 1, 13, c61.red))
  parts.push(geo61Txt(240.0, 232.5, '5', 11.5, c61.amber))
  parts.push(geo61Txt(156.5, 233.1, '5', 11.5, c61.amber))
  parts.push(geo61Txt(212, 320, '12', 11.5, c61.orange, 'start'))
  parts.push(geo61Txt(212, 110, '12', 11.5, c61.orange, 'start'))
  parts.push(geo61Txt(255, 112, '13', 11.5, c61.ink, 'start'))
  parts.push(geo61Dot(px(-5), py(0), c61.ink, 4.5))
  parts.push(geo61Dot(px(5), py(0), c61.ink, 4.5))
  parts.push(geo61Dot(px(0), py(12), c61.ink, 4.5))
  parts.push(geo61Dot(px(0), py(-12), c61.ink, 4.5))
  parts.push(geo61Txt(px(-5) - 12, py(0) + 34, 'L (−5, 0)', 11.5, c61.ink, 'end'))
  parts.push(geo61Txt(px(5) + 12, py(0) + 34, 'R (5, 0)', 11.5, c61.ink, 'start'))
  parts.push(geo61Txt(px(0) + 12, 44, 'T (0, 12)', 11.5, c61.ink, 'start'))
  parts.push(geo61Txt(px(0) + 14, 416, 'B (0, −12)', 11.5, c61.ink, 'start'))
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
  parts.push(geo61Txt(px(1) - 10, py(1) + 32, 'A (1, 1)', 12.5, c61.ink, 'end'))
  parts.push(geo61Txt(px(7) + 10, py(1) + 32, 'B (7, 1)', 12.5, c61.ink, 'start'))
  parts.push(geo61Txt(px(9) - 8, py(5) - 12, 'C (9, 5)', 12.5, c61.ink, 'end'))
  parts.push(geo61Txt(px(3) - 8, py(5) - 12, 'D (3, 5)', 12.5, c61.ink, 'end'))
  parts.push(geo61Txt(460.6, 121.5, 'A + C = (1, 1) + (9, 5)', 11.5, c61.amber, 'start'))
  parts.push(geo61Txt(450, 148, '= (10, 6) = B + D', 11.5, c61.orange, 'start'))
  parts.push(geo61Txt(450, 163.5, 'half the sum: O (5, 3)', 11.5, c61.ink, 'start'))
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
  parts.push(geo61Txt(px(0) - 12, py(0) + 32, 'A (0, 0)', 11.5, c61.ink, 'end'))
  parts.push(geo61Txt(px(4) + 12, py(0) + 32, 'B (4, 0)', 11.5, c61.ink, 'start'))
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
  parts.push(geo61Txt(px(5) + 12, py(0) + 34, 'R (5, 0)', 11.5, c61.ink, 'start'))
  parts.push(geo61Txt(px(-5) - 12, py(0) + 34, 'L (−5, 0)', 11.5, c61.ink, 'end'))
  parts.push(geo61Txt(px(0) + 12, 44, 'T (0, 12)', 11.5, c61.ink, 'start'))
  parts.push(geo61Txt(px(0) + 14, 416, 'B (0, −12)', 11.5, c61.ink, 'start'))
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
  parts.push(geo61Txt(px(0) - 12, py(0) + 34, 'A (0, 0)', 11.5, c61.ink, 'end'))
  parts.push(geo61Txt(px(6) + 12, py(0) + 34, 'B (6, 0)', 11.5, c61.ink, 'start'))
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

/* ================================================================== */
/* lesson 6.2 — from docs/research/geo-ch06-wip/part-geo602.ts              */
/* ================================================================== */
/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — the indigo family,  */
/* hue-shifted one step off c51's teal and c52's emerald)              */
/* ------------------------------------------------------------------ */
const c62 = {
  ink: '#312e81', // primary text — deep indigo ink
  mid: '#4338ca', // mid text — indigo
  teal: '#0e7490', // structure strokes — cyan-teal
  amber: '#d97706', // connectors, ticks, hop arrows
  orange: '#ea580c', // accent — key values, images, verdicts
  red: '#dc2626', // refusal / wrong-turn / collision
  green: '#16a34a', // mirrors, parallels, structure strokes
  panel: '#e0e7ff', // indigo tinted fill
  panel2: '#fef3c7', // amber tinted fill
  sep: '#c7d2fe', // light separators
  faint: '#a5b4fc', // faint dots, grids
  white: '#ffffff',
  paper: '#eef2ff',
}
const f62 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

type Pt = [number, number]

/* ------------------------------------------------------------------ */
/* geo62 SVG helpers (plain text only — no $, minus is U+2212)          */
/* ------------------------------------------------------------------ */
const geo62Txt = (
  x: number, y: number, s: string,
  size = 13, color = c62.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f62}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${s}</text>`

const geo62Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c62.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo62Dot = (x: number, y: number, color = c62.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`

const geo62Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo62Rect = (
  x: number, y: number, w: number, h: number,
  fill: string, fillOp: number, stroke: string, sw = 2.4,
): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}" rx="6"/>`

const geo62Head = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1], u[0]]
  const p1 = [x - u[0] * s + v[0] * s * 0.6, y - u[1] * s + v[1] * s * 0.6]
  const p2 = [x - u[0] * s - v[0] * s * 0.6, y - u[1] * s - v[1] * s * 0.6]
  return `<polygon points="${x},${y} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="${color}"/>`
}

const geo62Arrow = (
  x1: number, y1: number, x2: number, y2: number, color = c62.amber, w = 2, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return geo62Line(x1, y1, x2, y2, color, w, dash) + geo62Head(x2, y2, a, color, 8)
}

const geo62Arc = (
  cx: number, cy: number, r: number, a0: number, a1: number, color: string, w = 2, dash = '',
): string => {
  const x1 = cx + r * Math.cos(a0), y1 = cy + r * Math.sin(a0)
  const x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1)
  const ccw = a1 < a0
  const big = Math.abs(a1 - a0) > Math.PI ? 1 : 0
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${big} ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

const geo62Svg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/** math-to-screen mapper: y up, so screen y = oy − s·y */
const geo62Map = (ox: number, oy: number, s: number) => (p: Pt): [number, number] =>
  [ox + s * p[0], oy - s * p[1]]

/* ------------------------------------------------------------------ */
/* BODY FIGURE F1 — the witness triangle with MN and BC                 */
/* ------------------------------------------------------------------ */
const geo62Witness = (aria: string): string => {
  const p: string[] = []
  const M = geo62Map(110, 240, 30)
  const A = M([0, 0]), B = M([8, 0]), C = M([2, 6]), Mp = M([4, 0]), Np = M([1, 3])
  p.push(geo62Txt(320, 24, 'THE WITNESS TRIANGLE: MN JOINS THE MIDPOINTS', 13, c62.ink, 'middle', '700'))
  p.push(geo62Poly([A, B, C], c62.panel, 0.45, c62.ink, 2.6))
  p.push(geo62Line(B[0], B[1], C[0], C[1], c62.teal, 3.4))
  p.push(geo62Line(Mp[0], Mp[1], Np[0], Np[1], c62.orange, 4.2))
  p.push(geo62Dot(A[0], A[1], c62.ink, 4.5))
  p.push(geo62Dot(B[0], B[1], c62.ink, 4.5))
  p.push(geo62Dot(C[0], C[1], c62.ink, 4.5))
  p.push(geo62Dot(Mp[0], Mp[1], c62.orange, 5))
  p.push(geo62Dot(Np[0], Np[1], c62.orange, 5))
  p.push(geo62Txt(A[0], A[1] + 22, 'A (0, 0)', 11.5, c62.ink))
  p.push(geo62Txt(B[0], B[1] + 22, 'B (8, 0)', 11.5, c62.ink))
  p.push(geo62Txt(C[0], C[1] - 16, 'C (2, 6)', 11.5, c62.ink))
  p.push(geo62Txt(Mp[0], Mp[1] + 24, 'M (4, 0)', 11.5, c62.orange))
  p.push(geo62Txt(128, 146, 'N (1, 3)', 11.5, c62.orange, 'end'))
  p.push(geo62Txt(255, 192, 'MN = 4.24', 11.5, c62.orange, 'middle', '700'))
  p.push(geo62Txt(300, 120, 'BC = 8.49', 11.5, c62.teal, 'middle', '700'))
  p.push(geo62Txt(320, 300, 'MN joins the midpoints of AB and AC — parallel to BC at exactly half its length', 12, c62.mid))
  p.push(geo62Txt(320, 322, 'BC = 6√2 ≈ 8.4853 while MN = 3√2 ≈ 4.2426 — the half law, witnessed', 12, c62.mid))
  return geo62Svg(640, 340, aria, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F2 — proof one: double-and-extend construction           */
/* ------------------------------------------------------------------ */
const geo62DoubleExtend = (aria: string): string => {
  const p: string[] = []
  const M = geo62Map(160, 250, 28)
  const A = M([0, 0]), B = M([8, 0]), C = M([2, 6]), Mp = M([4, 0]), Np = M([1, 3]), Pp = M([-2, 6])
  p.push(geo62Txt(320, 24, 'PROOF ONE: DOUBLE MN, THEN CLOSE THE PARALLELOGRAM', 13, c62.ink, 'middle', '700'))
  p.push(geo62Poly([Mp, B, C, Pp], c62.panel2, 0.55, c62.orange, 2.4))
  p.push(geo62Poly([A, B, C], c62.panel, 0.4, c62.ink, 2.6))
  p.push(geo62Line(C[0], C[1], Pp[0], Pp[1], c62.amber, 2.2, '6 5'))
  p.push(geo62Line(Pp[0], Pp[1], B[0], B[1], c62.amber, 2.2, '6 5'))
  p.push(geo62Line(Mp[0], Mp[1], Pp[0], Pp[1], c62.orange, 4.2))
  p.push(geo62Dot(A[0], A[1], c62.ink, 4.5))
  p.push(geo62Dot(B[0], B[1], c62.ink, 4.5))
  p.push(geo62Dot(C[0], C[1], c62.ink, 4.5))
  p.push(geo62Dot(Mp[0], Mp[1], c62.orange, 5))
  p.push(geo62Dot(Np[0], Np[1], c62.ink, 5))
  p.push(geo62Dot(Pp[0], Pp[1], c62.orange, 5))
  p.push(geo62Txt(104, 66, 'P (−2, 6)', 11.5, c62.orange, 'middle', '700'))
  p.push(geo62Txt(A[0], A[1] + 22, 'A (0, 0)', 11.5, c62.ink))
  p.push(geo62Txt(B[0], B[1] + 22, 'B (8, 0)', 11.5, c62.ink))
  p.push(geo62Txt(C[0], C[1] - 16, 'C (2, 6)', 11.5, c62.ink))
  p.push(geo62Txt(Mp[0], Mp[1] + 24, 'M (4, 0)', 11.5, c62.orange))
  p.push(geo62Txt(168, 162, 'N (1, 3)', 11.5, c62.ink, 'end'))
  p.push(geo62Txt(115, 135, 'MN = NP', 11.5, c62.orange, 'middle', '700'))
  p.push(geo62Txt(320, 300, 'MBCP is a parallelogram: MB = PC = (4, 0), so BC = MP = 2 × MN', 12, c62.mid))
  p.push(geo62Txt(320, 322, 'CP = AM = MB closes the sandwich — MN = ½BC and MN ∥ BC', 12, c62.mid))
  return geo62Svg(640, 340, aria, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F3 — proof two: the coordinate vector chase              */
/* ------------------------------------------------------------------ */
const geo62CoordProof = (aria: string): string => {
  const p: string[] = []
  const M = geo62Map(200, 240, 24)
  const A = M([0, 0]), B = M([8, 0]), C = M([2, 6]), Mp = M([4, 0]), Np = M([1, 3])
  p.push(geo62Txt(320, 24, 'PROOF TWO: THE COORDINATE CHASE, VECTOR BY VECTOR', 13, c62.ink, 'middle', '700'))
  p.push(geo62Poly([A, B, C], c62.panel, 0.4, c62.ink, 2.6))
  p.push(geo62Line(C[0], C[1], 392, 96, c62.faint, 1.5, '5 5'))
  p.push(geo62Line(392, 96, B[0], B[1], c62.faint, 1.5, '5 5'))
  p.push(geo62Arrow(Mp[0], Mp[1], Np[0], Np[1], c62.amber, 4))
  p.push(geo62Arrow(B[0], B[1], C[0], C[1], c62.orange, 3.4))
  p.push(geo62Dot(A[0], A[1], c62.ink, 4.5))
  p.push(geo62Dot(B[0], B[1], c62.ink, 4.5))
  p.push(geo62Dot(C[0], C[1], c62.ink, 4.5))
  p.push(geo62Dot(Mp[0], Mp[1], c62.amber, 5))
  p.push(geo62Dot(Np[0], Np[1], c62.amber, 5))
  p.push(geo62Txt(320, 86, '−6 in x', 11.5, c62.faint))
  p.push(geo62Txt(404, 168, '−6 in y', 11.5, c62.faint, 'start'))
  p.push(geo62Txt(180, 140, 'vector MN = (−3, 3)', 11.5, c62.amber, 'end', '700'))
  p.push(geo62Txt(212, 164, 'N (1, 3)', 11.5, c62.ink, 'end'))
  p.push(geo62Txt(A[0], A[1] + 22, 'A (0, 0)', 11.5, c62.ink))
  p.push(geo62Txt(B[0], B[1] + 22, 'B (8, 0)', 11.5, c62.ink))
  p.push(geo62Txt(C[0], C[1] - 12, 'C (2, 6)', 11.5, c62.ink))
  p.push(geo62Txt(Mp[0], Mp[1] + 22, 'M (4, 0)', 11.5, c62.amber))
  p.push(geo62Txt(320, 282, 'vector BC = (−6, 6) = 2 × MN', 12.5, c62.orange, 'middle', '700'))
  p.push(geo62Txt(320, 312, 'the engine checks BC = 2 × MN component for component: (−6, 6) = 2 × (−3, 3)', 12, c62.mid))
  p.push(geo62Txt(320, 334, 'same direction, double the length: |BC| = 6√2 ≈ 8.4853 = 2 × 4.2426', 12, c62.mid))
  return geo62Svg(640, 348, aria, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F4 — the converse: one parallel, one meeting point       */
/* ------------------------------------------------------------------ */
const geo62Converse = (aria: string): string => {
  const p: string[] = []
  const M = geo62Map(180, 250, 28)
  const A = M([0, 0]), B = M([8, 0]), C = M([2, 6]), Mp = M([4, 0]), Np = M([1, 3])
  p.push(geo62Txt(320, 24, 'THE CONVERSE: ONE PARALLEL THROUGH M, ONE MEETING POINT', 13, c62.ink, 'middle', '700'))
  p.push(geo62Poly([A, B, C], c62.panel, 0.4, c62.ink, 2.6))
  p.push(geo62Line(152, 110, Mp[0], Mp[1], c62.green, 2.6, '8 6'))
  p.push(`<circle cx="${Np[0]}" cy="${Np[1]}" r="7" fill="none" stroke="${c62.green}" stroke-width="2.2"/>`)
  p.push(geo62Dot(A[0], A[1], c62.ink, 4.5))
  p.push(geo62Dot(B[0], B[1], c62.ink, 4.5))
  p.push(geo62Dot(C[0], C[1], c62.ink, 4.5))
  p.push(geo62Dot(Mp[0], Mp[1], c62.orange, 5))
  p.push(geo62Dot(Np[0], Np[1], c62.green, 5))
  p.push(geo62Txt(150, 140, 'parallel to BC', 11.5, c62.green, 'end', '700'))
  p.push(geo62Txt(188, 162, 'N (1, 3)', 11.5, c62.green, 'end'))
  p.push(geo62Txt(A[0], A[1] + 22, 'A (0, 0)', 11.5, c62.ink))
  p.push(geo62Txt(B[0], B[1] + 22, 'B (8, 0)', 11.5, c62.ink))
  p.push(geo62Txt(C[0], C[1] - 16, 'C (2, 6)', 11.5, c62.ink))
  p.push(geo62Txt(Mp[0], Mp[1] + 24, 'M (4, 0)', 11.5, c62.orange))
  p.push(geo62Txt(320, 300, 'uniqueness of parallels: only ONE line through M runs parallel to BC', 12, c62.mid))
  p.push(geo62Txt(320, 322, 'so it must meet AC at the midpoint N: the converse, witnessed at t = 1/2', 12, c62.mid))
  return geo62Svg(640, 340, aria, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F5 — THE Varignon figure                                 */
/* ------------------------------------------------------------------ */
const geo62Varignon = (aria: string): string => {
  const p: string[] = []
  const M = geo62Map(100, 280, 26)
  const A = M([0, 0]), B = M([10, 0]), C = M([8, 6]), D = M([2, 7])
  const P = M([5, 0]), Q = M([9, 3]), R = M([5, 6.5]), S = M([1, 3.5])
  p.push(geo62Txt(320, 24, 'VARIGNON: JOIN THE FOUR MIDPOINTS OF ANY QUADRILATERAL', 13, c62.ink, 'middle', '700'))
  p.push(geo62Poly([A, B, C, D], c62.panel, 0.4, c62.ink, 2.6))
  p.push(geo62Line(A[0], A[1], C[0], C[1], c62.faint, 1.5, '6 6'))
  p.push(geo62Line(B[0], B[1], D[0], D[1], c62.faint, 1.5, '6 6'))
  p.push(geo62Poly([P, Q, R, S], c62.panel2, 0.6, c62.orange, 2.6))
  for (const v of [A, B, C, D]) p.push(geo62Dot(v[0], v[1], c62.ink, 4.5))
  for (const v of [P, Q, R, S]) p.push(geo62Dot(v[0], v[1], c62.orange, 5))
  p.push(geo62Txt(A[0], A[1] + 22, 'A (0, 0)', 11.5, c62.ink))
  p.push(geo62Txt(B[0], B[1] + 22, 'B (10, 0)', 11.5, c62.ink))
  p.push(geo62Txt(318, 112, 'C (8, 6)', 11.5, c62.ink, 'start'))
  p.push(geo62Txt(D[0], D[1] - 14, 'D (2, 7)', 11.5, c62.ink))
  p.push(geo62Txt(P[0], P[1] + 22, 'P (5, 0)', 11.5, c62.orange))
  p.push(geo62Txt(346, 198, 'Q (9, 3)', 11.5, c62.orange, 'start'))
  p.push(geo62Txt(R[0], R[1] - 14, 'R (5, 6.5)', 11.5, c62.orange))
  p.push(geo62Txt(114, 185, 'S (1, 3.5)', 11.5, c62.orange, 'end'))
  p.push(geo62Txt(136, 240, 'AC', 11.5, c62.faint))
  p.push(geo62Txt(321, 228, 'BD', 11.5, c62.faint))
  p.push(geo62Rect(400, 64, 200, 92, c62.paper, 0.95, c62.sep, 2))
  p.push(geo62Txt(500, 88, 'THE VARIGNON PARALLELOGRAM', 11.5, c62.ink, 'middle', '700'))
  p.push(geo62Txt(500, 110, 'each side is a midsegment', 11.5, c62.mid))
  p.push(geo62Txt(500, 128, 'of a diagonal triangle:', 11.5, c62.mid))
  p.push(geo62Txt(500, 146, 'PQ = 5 = AC/2, QR = BD/2', 11.5, c62.orange))
  p.push(geo62Txt(320, 318, 'two applications of the midpoint theorem build PQRS inside ANY quadrilateral', 12, c62.mid))
  p.push(geo62Txt(320, 334, 'AC = 10 and BD ≈ 10.6301; Varignon sides PQ = 5, QR ≈ 5.3151 are exactly half', 12, c62.mid))
  p.push(geo62Txt(320, 350, 'areas: 52 for ABCD, 26 for PQRS — the half-area law', 12, c62.mid))
  return geo62Svg(640, 360, aria, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F6 — the trapezium with midsegment 9                     */
/* ------------------------------------------------------------------ */
const geo62TrapeziumMid = (aria: string): string => {
  const p: string[] = []
  const M = geo62Map(90, 260, 28)
  const A = M([0, 0]), B = M([12, 0]), C = M([9, 4]), D = M([3, 4])
  const E = M([1.5, 2]), F = M([10.5, 2])
  p.push(geo62Txt(320, 24, 'THE TRAPEZIUM AND ITS MIDSEGMENT: THE AVERAGE MADE VISIBLE', 13, c62.ink, 'middle', '700'))
  p.push(geo62Poly([A, B, C, D], c62.panel, 0.4, c62.ink, 2.6))
  p.push(geo62Line(E[0], E[1], F[0], F[1], c62.orange, 4.2))
  for (const v of [A, B, C, D]) p.push(geo62Dot(v[0], v[1], c62.ink, 4.5))
  for (const v of [E, F]) p.push(geo62Dot(v[0], v[1], c62.orange, 5))
  p.push(geo62Txt(A[0], A[1] + 22, 'A (0, 0)', 11.5, c62.ink))
  p.push(geo62Txt(B[0], B[1] + 22, 'B (12, 0)', 11.5, c62.ink))
  p.push(geo62Txt(334, 134, 'C (9, 4)', 11.5, c62.ink, 'end'))
  p.push(geo62Txt(166, 134, 'D (3, 4)', 11.5, c62.ink, 'end'))
  p.push(geo62Txt(120, 204, 'E (1.5, 2)', 11.5, c62.orange, 'end'))
  p.push(geo62Txt(396, 204, 'F (10.5, 2)', 11.5, c62.orange, 'start'))
  p.push(geo62Txt(258, 190, 'EF = 9 = ½(12 + 6)', 11.5, c62.orange, 'middle', '700'))
  p.push(geo62Txt(258, 284, 'AB = 12', 11.5, c62.teal))
  p.push(geo62Txt(258, 168, 'DC = 6', 11.5, c62.teal))
  p.push(geo62Txt(320, 316, 'the midsegment joins the legs\u2019 midpoints: EF = 9, dead parallel to both bases', 12, c62.mid))
  p.push(geo62Txt(320, 334, 'EF = ½(12 + 6) = 9, and 6 &lt; 9 &lt; 12 — the average fact, witnessed', 12, c62.mid))
  return geo62Svg(640, 340, aria, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F7 — extend the legs: the 4:7 / 4:3 split                */
/* ------------------------------------------------------------------ */
const geo62ExtendLegs = (aria: string): string => {
  const p: string[] = []
  const M = geo62Map(240, 60, 30)
  const O = M([0, 0]), D = M([-4, -4]), C = M([4, -4]), A = M([-7, -7]), B = M([7, -7])
  const E = M([-5.5, -5.5]), F = M([5.5, -5.5])
  p.push(geo62Txt(320, 24, 'EXTEND THE LEGS: SIMILAR TRIANGLES DO THE WORK', 13, c62.ink, 'middle', '700'))
  p.push(geo62Line(O[0], O[1], D[0], D[1], c62.amber, 2, '6 5'))
  p.push(geo62Line(O[0], O[1], C[0], C[1], c62.amber, 2, '6 5'))
  p.push(geo62Poly([A, B, C, D], c62.panel, 0.4, c62.ink, 2.6))
  p.push(geo62Line(D[0], D[1], C[0], C[1], c62.teal, 3.2))
  p.push(geo62Line(A[0], A[1], B[0], B[1], c62.teal, 3.2))
  p.push(geo62Line(E[0], E[1], F[0], F[1], c62.orange, 3.6, '9 6'))
  for (const v of [O, A, B, C, D, E, F]) p.push(geo62Dot(v[0], v[1], v === O || v === E || v === F ? c62.orange : c62.ink, v === O ? 5.5 : 4.5))
  p.push(geo62Txt(224, 64, 'the apex O', 11.5, c62.orange, 'end'))
  p.push(geo62Txt(108, 170, 'D (−4, 4)', 11.5, c62.ink, 'end'))
  p.push(geo62Txt(372, 170, 'C (4, 4)', 11.5, c62.ink, 'start'))
  p.push(geo62Txt(14, 290, 'A (−7, 7)', 11.5, c62.ink, 'start'))
  p.push(geo62Txt(B[0], B[1] + 20, 'B (7, 7)', 11.5, c62.ink))
  p.push(geo62Txt(63, 229, 'E', 11.5, c62.orange, 'end'))
  p.push(geo62Txt(421, 229, 'F', 11.5, c62.orange, 'start'))
  p.push(geo62Txt(240, 211, 'EF = 11 = ½(8 + 14)', 11.5, c62.orange, 'middle', '700'))
  p.push(geo62Txt(240, 168, 'DC = 8', 11.5, c62.teal))
  p.push(geo62Txt(240, 292, 'AB = 14', 11.5, c62.teal))
  p.push(geo62Txt(95, 120, 'OD : DA = 4 : 3', 11.5, c62.amber))
  p.push(geo62Txt(480, 110, 'similarity ratio 4 : 7', 11.5, c62.amber))
  p.push(geo62Txt(320, 346, 'extend the legs to the apex O: BPT splits each leg OD : DA = 4 : 3', 12, c62.mid))
  p.push(geo62Txt(320, 364, 'bases 8 : 14 = 4 : 7 by similarity; midsegment EF = 11 = ½(8 + 14)', 12, c62.mid))
  return geo62Svg(640, 380, aria, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F8 — the isosceles trapezium and its mirror              */
/* ------------------------------------------------------------------ */
const geo62IsoMirror = (aria: string): string => {
  const p: string[] = []
  const M = geo62Map(100, 250, 32)
  const A = M([0, 0]), B = M([10, 0]), C = M([8, 4]), D = M([2, 4])
  p.push(geo62Txt(320, 24, 'THE ISOSCELES TRAPEZIUM FOLDS ONTO ITSELF', 13, c62.ink, 'middle', '700'))
  p.push(geo62Poly([A, B, C, D], c62.panel, 0.4, c62.ink, 2.6))
  p.push(geo62Line(260, 60, 260, 285, c62.green, 3))
  p.push(geo62Arc(A[0], A[1], 30, 0, -1.107, c62.amber, 2.2))
  for (const v of [A, B, C, D]) p.push(geo62Dot(v[0], v[1], c62.ink, 4.5))
  p.push(geo62Txt(260, 50, 'mirror x = 5', 11.5, c62.green, 'middle', '700'))
  p.push(geo62Txt(A[0], A[1] + 22, 'A (0, 0)', 11.5, c62.ink))
  p.push(geo62Txt(B[0], B[1] + 22, 'B (10, 0)', 11.5, c62.ink))
  p.push(geo62Txt(366, 116, 'C (8, 4)', 11.5, c62.ink, 'start'))
  p.push(geo62Txt(164, 108, 'D (2, 4)', 11.5, c62.ink))
  p.push(geo62Txt(300, 110, 'DC = 6', 11.5, c62.teal))
  p.push(geo62Txt(146, 240, '63.43°', 11.5, c62.amber))
  p.push(geo62Txt(88, 180, '√20 ≈ 4.47', 11.5, c62.amber, 'end'))
  p.push(geo62Txt(432, 180, '√20 ≈ 4.47', 11.5, c62.amber, 'start'))
  p.push(geo62Txt(320, 312, 'the mirror x = 5 carries A to B and D to C — equal legs, equal base angles', 12, c62.mid))
  p.push(geo62Txt(320, 330, 'legs AD = BC = √20 ≈ 4.4721; base angles atan(4/2) = 63.4349°', 12, c62.mid))
  return geo62Svg(640, 340, aria, p)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE F9 — the equal-diagonals figure                          */
/* ------------------------------------------------------------------ */
const geo62IsoDiagonals = (aria: string): string => {
  const p: string[] = []
  const M = geo62Map(100, 250, 32)
  const A = M([0, 0]), B = M([10, 0]), C = M([8, 4]), D = M([2, 4])
  p.push(geo62Txt(320, 24, 'EQUAL DIAGONALS: THE ISOSCELES SIGNATURE', 13, c62.ink, 'middle', '700'))
  p.push(geo62Poly([A, B, C, D], c62.panel, 0.4, c62.ink, 2.6))
  p.push(geo62Line(A[0], A[1], C[0], C[1], c62.amber, 3))
  p.push(geo62Line(B[0], B[1], D[0], D[1], c62.teal, 3))
  p.push(geo62Dot(260, 170, c62.orange, 4))
  for (const v of [A, B, C, D]) p.push(geo62Dot(v[0], v[1], c62.ink, 4.5))
  p.push(geo62Txt(145, 242, 'AC', 11.5, c62.amber, 'start', '700'))
  p.push(geo62Txt(365, 242, 'BD', 11.5, c62.teal, 'end', '700'))
  p.push(geo62Txt(A[0], A[1] + 22, 'A (0, 0)', 11.5, c62.ink))
  p.push(geo62Txt(B[0], B[1] + 22, 'B (10, 0)', 11.5, c62.ink))
  p.push(geo62Txt(366, 116, 'C (8, 4)', 11.5, c62.ink, 'start'))
  p.push(geo62Txt(164, 108, 'D (2, 4)', 11.5, c62.ink))
  p.push(geo62Txt(320, 312, 'the diagonals cross on the mirror line — AC and BD are EQUAL', 12, c62.mid))
  p.push(geo62Txt(320, 330, 'AC = BD = √80 ≈ 8.9443 — triangle ABD lands on triangle BAC by SAS', 12, c62.mid))
  return geo62Svg(640, 340, aria, p)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the Varignon half-area diagram                  */
/* ------------------------------------------------------------------ */
const geo62VarignonHalf = (aria: string): string => {
  const p: string[] = []
  const M = geo62Map(100, 280, 26)
  const A = M([0, 0]), B = M([10, 0]), C = M([8, 6]), D = M([2, 7])
  const P = M([5, 0]), Q = M([9, 3]), R = M([5, 6.5]), S = M([1, 3.5])
  p.push(geo62Txt(320, 24, 'THE HALF-AREA DIAGRAM: 26 INSIDE 52', 13, c62.ink, 'middle', '700'))
  p.push(geo62Poly([A, B, C, D], c62.panel, 0.35, c62.ink, 2.4))
  p.push(geo62Poly([P, Q, R, S], c62.panel2, 0.65, c62.orange, 2.6))
  for (const v of [A, B, C, D]) p.push(geo62Dot(v[0], v[1], c62.ink, 4))
  for (const v of [P, Q, R, S]) p.push(geo62Dot(v[0], v[1], c62.orange, 4.5))
  p.push(geo62Txt(A[0], A[1] + 22, 'A (0, 0)', 11.5, c62.ink))
  p.push(geo62Txt(B[0], B[1] + 22, 'B (10, 0)', 11.5, c62.ink))
  p.push(geo62Txt(318, 112, 'C (8, 6)', 11.5, c62.ink, 'start'))
  p.push(geo62Txt(D[0], D[1] - 14, 'D (2, 7)', 11.5, c62.ink))
  p.push(geo62Txt(P[0], P[1] + 18, 'P', 11.5, c62.orange))
  p.push(geo62Txt(342, 206, 'Q', 11.5, c62.orange, 'start'))
  p.push(geo62Txt(R[0], R[1] - 12, 'R', 11.5, c62.orange))
  p.push(geo62Txt(114, 185, 'S', 11.5, c62.orange, 'end'))
  p.push(geo62Txt(90, 160, 'ABCD = 52', 11.5, c62.ink, 'end', '700'))
  p.push(geo62Txt(136, 252, '26', 12, c62.orange, 'middle', '700'))
  p.push(geo62Txt(320, 320, 'the four outside triangles pair off inside the Varignon parallelogram', 12, c62.mid))
  p.push(geo62Txt(320, 338, 'area 26 = 52/2 — the half-area law, exact on the pinned quadrilateral', 12, c62.mid))
  return geo62Svg(640, 344, aria, p)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the midsegment round-trip                       */
/* ------------------------------------------------------------------ */
const geo62RoundTrip = (aria: string): string => {
  const p: string[] = []
  const M = geo62Map(90, 240, 24)
  const A = M([0, 0]), B = M([12, 0]), C = M([9, 4]), D = M([3, 4])
  const E = M([1.5, 2]), F = M([10.5, 2])
  p.push(geo62Txt(320, 24, 'THE MIDSEGMENT ROUND-TRIP: FROM m AND ONE BASE TO THE OTHER', 13, c62.ink, 'middle', '700'))
  p.push(geo62Poly([A, B, C, D], c62.panel, 0.4, c62.ink, 2.6))
  p.push(geo62Line(E[0], E[1], F[0], F[1], c62.orange, 4))
  for (const v of [A, B, C, D]) p.push(geo62Dot(v[0], v[1], c62.ink, 4))
  for (const v of [E, F]) p.push(geo62Dot(v[0], v[1], c62.orange, 4.5))
  p.push(geo62Txt(234, 180, 'EF = 9', 11.5, c62.orange, 'middle', '700'))
  p.push(geo62Txt(234, 262, 'AB = 12', 11.5, c62.teal))
  p.push(geo62Txt(234, 120, 'DC = 2 × 9 − 12 = 6', 11.5, c62.teal, 'middle', '700'))
  p.push(geo62Txt(114, 196, 'E', 11.5, c62.orange, 'end'))
  p.push(geo62Txt(354, 196, 'F', 11.5, c62.orange, 'start'))
  p.push(geo62Txt(316, 138, 'C (9, 4)', 11.5, c62.ink, 'start'))
  p.push(geo62Txt(152, 138, 'D (3, 4)', 11.5, c62.ink, 'end'))
  p.push(geo62Txt(320, 296, 'round-trip: the midsegment m and one base give the other — DC = 2 × 9 − 12 = 6', 12, c62.mid))
  p.push(geo62Txt(320, 312, 'then check the order: 6 &lt; 9 &lt; 12 — the average sits strictly between', 12, c62.mid))
  return geo62Svg(640, 320, aria, p)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the isosceles diagonal check                    */
/* ------------------------------------------------------------------ */
const geo62IsoDiagCheck = (aria: string): string => {
  const p: string[] = []
  const M = geo62Map(80, 240, 24)
  const A = M([0, 0]), B = M([10, 0]), C = M([8, 4]), D = M([2, 4])
  p.push(geo62Txt(320, 24, 'THE ISOSCELES DIAGONAL CHECK: TWO ROUTES, ONE VALUE', 13, c62.ink, 'middle', '700'))
  p.push(geo62Poly([A, B, C, D], c62.panel, 0.4, c62.ink, 2.4))
  p.push(geo62Line(A[0], A[1], C[0], C[1], c62.amber, 3))
  p.push(geo62Line(B[0], B[1], D[0], D[1], c62.teal, 3))
  p.push(geo62Dot(200, 192, c62.orange, 4))
  for (const v of [A, B, C, D]) p.push(geo62Dot(v[0], v[1], c62.ink, 4))
  p.push(geo62Txt(A[0], A[1] + 22, 'A (0, 0)', 11.5, c62.ink))
  p.push(geo62Txt(356, 262, 'B (10, 0)', 11.5, c62.ink, 'end'))
  p.push(geo62Txt(330, 138, 'C (8, 4)', 11.5, c62.ink, 'start'))
  p.push(geo62Txt(118, 138, 'D (2, 4)', 11.5, c62.ink, 'end'))
  p.push(geo62Rect(420, 60, 190, 180, c62.paper, 0.95, c62.sep, 2))
  p.push(geo62Txt(515, 86, 'DIAGONAL CHECK', 12, c62.ink, 'middle', '700'))
  p.push(geo62Txt(515, 112, 'AC = √(8² + 4²) = √80', 11.5, c62.amber))
  p.push(geo62Txt(515, 134, 'BD = √((−8)² + 4²) = √80', 11.5, c62.teal))
  p.push(geo62Txt(515, 160, 'BOTH = √80 ≈ 8.9443', 11.5, c62.ink))
  p.push(geo62Txt(515, 186, 'EQUAL', 12.5, c62.green, 'middle', '700'))
  p.push(geo62Txt(515, 214, 'SAS via the mirror', 11.5, c62.mid))
  p.push(geo62Txt(320, 300, 'the mirror forces the diagonals onto each other — equal legs close the SAS chase', 12, c62.mid))
  p.push(geo62Txt(320, 316, 'AC = BD = √80 ≈ 8.9443 — two different computations, one verdict', 12, c62.mid))
  return geo62Svg(640, 320, aria, p)
}

/* FIGURES ABOVE — later figures insert before this line */

export const lessonGeo02: Lesson = {
  id: 'geo-the-midpoint-theorem-and-the-trapezium',
  number: '6.2',
  title: 'The Midpoint Theorem and the Trapezium',
  concepts: ['midpoint theorem', 'converse of the midpoint theorem', 'Varignon parallelogram', 'trapezium midsegment', 'isosceles trapezium', 'half-area law', 'midpoint as average', 'midsegment'],
  objectives: [
    'Compute midpoints as coordinate averages and state the midpoint theorem: the segment joining the midpoints of two sides of a triangle is parallel to the third side and half its length',
    'Prove the theorem twice — by the double-and-extend congruence construction (SAS chase into a parallelogram) and by coordinates (vector BC = 2 × vector MN) — and prove its converse through uniqueness of parallels',
    'Build Varignon\u2019s parallelogram inside any quadrilateral, prove it with two midpoint-theorem applications, and establish the half-area law: 26 against 52 on the pinned quadrilateral',
    'State and prove the trapezium midsegment law m = ½(b₁ + b₂) — by extending the legs into similar triangles (the 4:7 / 4:3 split) and by coordinates — and read it as the average of the bases',
    'Derive the isosceles trapezium\u2019s four signature facts — equal legs, equal base angles, the mirror line x = 5, equal diagonals √80 — and apply them in the exam corner',
  ],
  prerequisites: ['geo-the-congruence-criteria-sas-asa-aas-sss-rhs', 'geo-the-basic-proportionality-theorem-thales', 'geo-line-and-rotational-symmetry'],
  sources: ['geo-ncert9-midpoint-ground-132', 'geo-midsegment-web-canon-132'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. midpoints as averages: the theorem stated                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Midpoints as averages: the theorem takes its stand' },
    {
      kind: 'para',
      text: 'Every theorem in this lesson grows out of one small computational act: taking an average. The midpoint of a segment is the point whose coordinates are the averages of the endpoints\u2019 coordinates — nothing more mystical than adding and halving. On this lesson\u2019s witness triangle, with $A = (0,0)$, $B = (8,0)$ and $C = (2,6)$, the midpoint of $AB$ is $M = \\left(\\frac{0+8}{2}, \\frac{0+0}{2}\\right) = (4,0)$ and the midpoint of $AC$ is $N = \\left(\\frac{0+2}{2}, \\frac{0+6}{2}\\right) = (1,3)$. Two averages, two new points, and — the whole lesson will show — a bridge between them that carries half of everything the third side has: its direction and, at exactly half strength, its length.',
    },
    {
      kind: 'para',
      text: 'Before anything is built on the average law, audit it as a claim about DISTANCE, not just coordinates. A midpoint ought to be halfway in the metric sense: the two halves of the segment must measure equally. On the witness, from $A(0,0)$ to $M(4,0)$ measures $\\sqrt{4^2 + 0^2} = 4$, and from $M(4,0)$ to $B(8,0)$ measures $\\sqrt{(8-4)^2 + 0^2} = 4$ — equal halves on the base, first audit passed. The slanted side is the sterner test, because the eye is unreliable on a slope: $|AN| = \\sqrt{1^2 + 3^2} = \\sqrt{10} \\approx 3.1623$ and $|NC| = \\sqrt{(2-1)^2 + (6-3)^2} = \\sqrt{10} \\approx 3.1623$ — equal again. So “middle of the picture” is not a definition; equal halves are. Coordinates proposed $M$ and $N$, distances confirmed them, and only then does the lesson stake its theorems on those two points.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Midpoint as average (the coordinate law)',
      text: 'If $P = (x_1, y_1)$ and $Q = (x_2, y_2)$, the midpoint of $PQ$ is $\\left(\\frac{x_1 + x_2}{2}, \\frac{y_1 + y_2}{2}\\right)$ — each coordinate is the average of the two endpoints\u2019 matching coordinates. The definition needs no ruler and no compass: it is arithmetic you can check. On the witness triangle it produces $M = (4,0)$ on side $AB$ and $N = (1,3)$ on side $AC$, and every claim this lesson makes about $M$ and $N$ is verified against those two exact points.',
    },
    {
      kind: 'figure',
      caption: 'Figure F1 — the witness triangle. M = (4, 0) and N = (1, 3) are the midpoints of AB and AC, computed as coordinate averages. The segment MN runs parallel to BC and measures 3√2 ≈ 4.2426 against BC = 6√2 ≈ 8.4853 — exactly half, dead parallel.',
      svg: geo62Witness('A triangle with vertices A (0, 0), B (8, 0) and C (2, 6). Orange dots mark the midpoints M (4, 0) on the base and N (1, 3) on the left side, joined by a thick orange segment labelled MN = 4.24, while the third side BC is labelled 8.49. Captions state MN is parallel to BC at exactly half its length.'),
    },
    {
      kind: 'para',
      text: 'Now the theorem itself — the load-bearing result of the whole lesson, and one of the most reused facts in school geometry. Join the midpoints of two sides of a triangle. The segment you get (a natural name: a midsegment) refuses to behave like an ordinary chord: it is PARALLEL to the third side, and its length is EXACTLY HALF the third side\u2019s length. On the witness: the vector from $M(4,0)$ to $N(1,3)$ is $(−3,3)$, the vector from $B(8,0)$ to $C(2,6)$ is $(−6,6)$ — the second is exactly twice the first, so the directions agree perfectly and the lengths stand in ratio $1:2$: $|MN| = \\sqrt{18} = 3\\sqrt{2} \\approx 4.2426$ and $|BC| = \\sqrt{72} = 6\\sqrt{2} \\approx 8.4853$. The Common Core writing of the same fact (G-CO.C.10) deserves its acknowledgement here: the midsegment of a triangle is half as long as the parallel side it mirrors — a wording this lesson adopts and then earns.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The midpoint theorem',
      text: 'In a triangle, the segment joining the midpoints of two sides is parallel to the third side and equal to half of it: if $M$ and $N$ are the midpoints of $AB$ and $AC$, then $MN \\parallel BC$ and $MN = \\frac{1}{2}BC$. Witness: $MN = (−3,3)$ against $BC = (−6,6) = 2 \\times (−3,3)$; lengths $3\\sqrt{2} \\approx 4.2426$ and $6\\sqrt{2} \\approx 8.4853$. Two proofs follow — one by congruence, one by coordinates — because reasons come in different currencies, and this theorem pays in both.',
    },
    {
      kind: 'para',
      text: 'The theorem pays an immediate dividend inside the witness triangle itself. Draw all three midsegments at once: $MN$ between the midpoints of $AB$ and $AC$, plus the joins from $M(4,0)$ and $N(1,3)$ to the midpoint of $BC$ at $\\left(\\frac{8+2}{2}, \\frac{0+6}{2}\\right) = (5,3)$. The three midsegments cut $ABC$ into four small triangles, and each is a half-scale copy of the whole — take $AMN$: its sides are $AM = 4$, $AN = \\sqrt{10} \\approx 3.1623$ and $MN = 3\\sqrt{2} \\approx 4.2426$, exactly the original sides $AB$, $AC$ and $BC$ at scale $\\frac{1}{2}$. Scale $\\frac{1}{2}$ on lengths means scale $\\frac{1}{4}$ on areas, so each small triangle holds a quarter of the witness\u2019s area: $24/4 = 6$ apiece, four times over. One theorem, applied three times, decomposes any triangle into four shrunken replicas — the first hint that midpoints are a partitioning instrument, not merely a labelling convenience.',
    },
    {
      kind: 'para',
      text: 'Why give two proofs of one small theorem? Because each proof teaches a different discipline. Proof one is a construction chase: double the segment, close a parallelogram, and let the congruence criteria of Lesson 3.2 do the gripping — it shows the theorem as a CONSEQUENCE of SAS and the parallelogram\u2019s definition, the classical route every examination requires you to reproduce. Proof two is a coordinate audit: place the triangle on axes, compute the two vectors, and watch the factor 2 fall out of the arithmetic — it shows the theorem as a CHECKABLE COMPUTATION, the route a programmer or an engineer would trust. The witness triangle serves both proofs unchanged, which is exactly the point: one pinned triangle, two independent confirmations, no room for slippage. After the theorem stands, its converse takes the stage, then the theorem\u2019s great application — Varignon\u2019s parallelogram inside every quadrilateral — and finally the trapezium, where the same midpoint idea meets a pair of parallel sides and produces the most useful average in school geometry.',
    },

    /* -------------------------------------------------------------- */
    /* 2. proof one: the congruence construction                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Proof one: double the segment, close the parallelogram' },
    {
      kind: 'para',
      text: 'The classical proof begins with one audacious move: run the midsegment PAST its own endpoint. Extend $MN$ beyond $N$ to a new point $P$ with $MN = NP$ — in coordinates, $P = 2N − M = (2·1−4,\\; 2·3−0) = (−2,6)$, and the engine confirms $MN = NP = 3\\sqrt{2}$ exactly. Why double? Because halving is hard to undo directly, but doubling creates a segment ($MP = 2\\,MN$) whose length we can FORCE to match $BC$ — and then the whole game becomes showing that the doubled segment and the third side are locked together as opposite sides of a parallelogram. The construction point $P$ sits outside the triangle, above $AC$; the figure makes the plan visible before a single congruence is claimed.',
    },
    {
      kind: 'figure',
      caption: 'Figure F2 — proof one. MN is extended beyond N to P = (−2, 6) with MN = NP. Triangles ANM and CNP come congruent by SAS (AN = CN = √10, MN = NP, vertical angles at N), so CP = AM = MB and CP runs parallel to AB: quadrilateral MBCP closes into a parallelogram, forcing BC = MP = 2 × MN and BC ∥ MN.',
      svg: geo62DoubleExtend('The witness triangle with the orange midsegment MN extended beyond N to the point P (minus 2, 6), with MN equal to NP. Dashed construction segments join C to P and P to B, and the quadrilateral MBCP is shaded as a parallelogram. Captions state MB equals PC, BC equals MP equals 2 times MN, and MN equals half BC parallel to BC.'),
    },
    {
      kind: 'derivation',
      title: 'The SAS chase into the parallelogram',
      statement: 'Claim: $MN \\parallel BC$ and $MN = \\frac{1}{2}BC$. The chase: construct $P$ beyond $N$ with $MN = NP$, prove $\\triangle ANM \\cong \\triangle CNP$, and finish inside the parallelogram $MBCP$.',
      steps: [
        {
          label: 'The SAS pairing',
          formula: 'AN = CN = \\sqrt{10}, \\quad MN = NP = 3\\sqrt{2}, \\quad \\angle ANM = \\angle CNP',
          explanation: 'The two small triangles $ANM$ and $CNP$ share the vertex $N$, where the segments $AC$ and $MP$ cross: the angles $\u2220ANM$ and $\u2220CNP$ are vertical angles, hence equal. Around those angles, $AN = CN$ because $N$ is the midpoint of $AC$ (each is $\\sqrt{1^2+3^2} = \\sqrt{10} \\approx 3.1623$), and $MN = NP$ by the construction. Two sides and the included angle: SAS from Lesson 3.2 closes the congruence.',
        },
        {
          label: 'Harvest the congruence',
          formula: 'CP = AM = 4, \\quad \\angle CPN = \\angle AMN',
          explanation: 'Congruent triangles deliver equal corresponding parts: $CP = AM = 4$ (the engine checks $|CP| = |C−P| = |(4,0)| = 4$), and the angle $\u2220AMN$ lands on $\u2220CPN$. That second fact is the valuable one: equal alternate angles mean the lines $CP$ and $AB$ are PARALLEL — the congruence has manufactured a parallel.',
        },
        {
          label: 'Close the parallelogram',
          formula: 'CP = AM = MB \\; \\text{and} \\; CP \\parallel MB \\; \\Rightarrow \\; MBCP \\text{ is a parallelogram}',
          explanation: 'Now stack the harvest against the midpoint: $M$ is the midpoint of $AB$, so $AM = MB = 4$. Combine: $CP = MB$ AND $CP \\parallel MB$ — one pair of opposite sides equal and parallel is precisely the certificate that $MBCP$ is a parallelogram (the vector check: $\\vec{MB} = (4,0) = \\vec{PC}$ and $\\vec{BC} = (−6,6) = \\vec{MP}$).',
        },
        {
          label: 'Read off the theorem',
          formula: 'BC = MP = 2 \\cdot MN \\; \\text{and} \\; BC \\parallel MP \\parallel MN',
          explanation: 'In a parallelogram, opposite sides are equal and parallel: $BC = MP$ and $BC \\parallel MP$. But $MP$ is the doubled segment — $M$, $N$, $P$ are collinear with $MN = NP$, so $MP = 2\\,MN$. Therefore $BC = 2\\,MN$ and $BC$ runs along $MN$’s direction: $MN \\parallel BC$ and $MN = \\frac{1}{2}BC$, exactly as pinned ($|BC| = |MP| = 6\\sqrt{2} \\approx 8.4853$ against $|MN| = 3\\sqrt{2} \\approx 4.2426$).',
        },
      ],
      result: 'The midsegment theorem holds: $MN \\parallel BC$ and $MN = \\frac{1}{2}BC$ — won by one construction, one SAS congruence, and one parallelogram closing the sandwich.',
    },
    {
      kind: 'para',
      text: 'The construction point $P$ also rewards an algebraic glance, because it is the average law running in reverse. To place $P$ beyond $N$ at exactly one midsegment\u2019s distance, the proof doubles and subtracts: $P = 2N − M = (2 \\cdot 1 − 4,\\; 2 \\cdot 3 − 0) = (−2,6)$ — the same undo-move that recovers an endpoint from a midpoint, the one Exercise 3 rehearses in isolation. The doubled segment then measures $|MP| = \\sqrt{(−2−4)^2 + (6−0)^2} = \\sqrt{36+36} = 6\\sqrt{2} \\approx 8.4853$, which is $|BC|$ to the last digit — precisely what the parallelogram\u2019s opposite-side law will demand of $MP$ and $BC$. Every length the construction guessed, the distance formula then confirmed: the chase\u2019s arithmetic never drifts from its drawing.',
    },
    {
      kind: 'para',
      text: 'Read the proof again for its mechanics, because this shape of argument recurs across all of geometry. The move was: create the LENGTH you want ($MP = 2\\,MN$), then buy the DIRECTION you need ($CP \\parallel AB$, manufactured free by the SAS congruence), then let the parallelogram\u2019s definition invoice the balance. Nothing in the chase used the witness triangle\u2019s special numbers — swap in any triangle and the identical wording runs verbatim, which is what makes this a proof and not a lucky audit. It is also worth noticing what the proof did NOT need: no coordinates, no area, no similar triangles. The congruence machinery of Chapter 3, already in your hands, was sufficient — a reminder that the oldest tools still carry the heaviest beams.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why doubling is the natural inverse of halving',
      text: 'The construction $P$ with $MN = NP$ is the geometric version of running a halving argument backwards: instead of trying to prove directly that something is HALF of something else, double the small object and prove the doubled version equals the big one. Equal-and-parallel is the cheapest certificate geometry issues for a parallelogram, and doubling the midsegment is exactly what makes that certificate obtainable. Watch the same doubling trick return in the trapezium midsegment proof (Section 6), where extending the legs past the trapezium converts the average formula $m = \\frac{1}{2}(b_1 + b_2)$ into a similarity statement about one big triangle.',
    },

    /* -------------------------------------------------------------- */
    /* 3. proof two: coordinates                                      */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Proof two: coordinates, vector by vector' },
    {
      kind: 'para',
      text: 'The second proof refuses all constructions and simply computes. Place the witness triangle on the axes — it already lives there: $A = (0,0)$, $B = (8,0)$, $C = (2,6)$ — and compute the three vectors that matter. The midsegment vector: $\\vec{MN} = N − M = (1−4,\\; 3−0) = (−3,3)$. The third-side vector: $\\vec{BC} = C − B = (2−8,\\; 6−0) = (−6,6)$. Now compare, component by component: $(−6,6) = (2·(−3),\\; 2·3) = 2\\vec{MN}$. Multiplying a vector by $2$ stretches its length by exactly $2$ and leaves its direction untouched — so $|BC| = 2|MN|$ and $BC \\parallel MN$ in one breath. The engine verifies the parallelism numerically too: the cross product $\\vec{MN} \\times \\vec{BC} = (−3)(6) − (3)(−6) = −18 + 18 = 0$, the algebraic signature of two vectors pointing along one line.',
    },
    {
      kind: 'figure',
      caption: 'Figure F3 — proof two. On the axes, vector MN = (−3, 3) from M (4, 0) to N (1, 3) and vector BC = (−6, 6) from B (8, 0) to C (2, 6): the second is exactly twice the first, component for component. Cross product zero certifies the parallelism; the lengths come out 3√2 ≈ 4.2426 and 6√2 ≈ 8.4853.',
      svg: geo62CoordProof('The witness triangle on coordinate axes with an amber arrow for vector MN = (minus 3, 3) and an orange arrow for vector BC = (minus 6, 6), dashed component legs labelled minus 6 in x and minus 6 in y outside the triangle. Captions state BC equals 2 times MN component for component, with cross product 0 and lengths 6 root 2 against 3 root 2.'),
    },
    {
      kind: 'derivation',
      title: 'The coordinate proof, written out in full',
      statement: 'With $A = (0,0)$, $B = (8,0)$, $C = (2,6)$: the midpoints are $M = (4,0)$ and $N = (1,3)$. Claim: $\\vec{BC} = 2\\vec{MN}$, hence $MN \\parallel BC$ and $MN = \\frac{1}{2}BC$.',
      steps: [
        {
          label: 'Average the endpoints',
          formula: 'M = \\left(\\tfrac{0+8}{2}, \\tfrac{0+0}{2}\\right) = (4,0), \\quad N = \\left(\\tfrac{0+2}{2}, \\tfrac{0+6}{2}\\right) = (1,3)',
          explanation: 'The midpoint law of Section 1 produces both midpoints as pure averages — no geometry has happened yet, only arithmetic on the pinned coordinates.',
        },
        {
          label: 'Form the two vectors',
          formula: '\\vec{MN} = (1-4,\\; 3-0) = (-3,3), \\quad \\vec{BC} = (2-8,\\; 6-0) = (-6,6)',
          explanation: 'A vector between two points is endpoint minus start. Both vectors are computed from the same pinned coordinates the figures use, so prose and picture cannot drift apart.',
        },
        {
          label: 'Compare component-wise',
          formula: '\\vec{BC} = (-6,6) = 2 \\cdot (-3,3) = 2\\,\\vec{MN}',
          explanation: 'Each component of $\\vec{BC}$ is exactly twice the matching component of $\\vec{MN}$. Scalar multiplication by $2$ doubles length and preserves direction, so both conclusions — the half-length and the parallelism — arrive simultaneously.',
        },
        {
          label: 'Verify the direction independently',
          formula: '\\vec{MN} \\times \\vec{BC} = (-3)(6) - (3)(-6) = 0',
          explanation: 'The cross product of parallel vectors is zero; here it evaluates to $−18 + 18 = 0$ exactly. The engine also reports the lengths: $|MN| = 3\\sqrt{2} \\approx 4.2426$, $|BC| = 6\\sqrt{2} \\approx 8.4853$, ratio $8.4853 / 4.2426 = 2.0000$ to four decimals.',
        },
      ],
      result: '$\\vec{BC} = 2\\vec{MN}$ component for component: the midsegment is parallel to the third side and exactly half its length — the theorem, re-certified by arithmetic alone.',
    },
    {
      kind: 'para',
      text: 'An honest word about what this second proof proves. Coordinates on ONE pinned triangle verify the theorem THERE, with zero approximation and zero visual guesswork — every number above is exact. The generality, the claim that the theorem holds for EVERY triangle on the plane, is carried by proof one, whose wording never touched the witness\u2019s special coordinates. The two proofs are therefore not rivals but a team: proof one earns the generality, proof two earns the trust. And there is a practical dividend. When you doubt a midsegment claim in an exercise — an angle, a length, a midpoint you suspect — the coordinate method converts the doubt into subtraction and halving: compute the two vectors, compare components, done. Several exercises at the end of this lesson are deliberately set up for exactly that move.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Parallel and half — but NOT a bisector of the third side',
      text: 'The two properties in the theorem travel together, but neither implies more than it says. $MN$ is parallel to $BC$ and half its LENGTH; $MN$ does not touch $BC$ at all, so it cannot bisect it. Students also overreach in the other direction: from $MN = \\frac{1}{2}BC$ alone they imagine the parallelism, or from a picture they assume the midsegment of $AB$ and $AC$ also cuts the median from $A$ in half (it does — but that is Varignon territory, Section 5, and it needs its own two-line proof). Keep the claims atomic: parallel, half, and nothing else until proven.',
    },

    /* -------------------------------------------------------------- */
    /* 4. the converse                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The converse: one parallel through a midpoint' },
    {
      kind: 'para',
      text: 'The theorem runs from midpoints to a parallel half-length segment. The converse runs backwards, and it is the version you will actually use most often in constructions: draw a line through the midpoint of one side, parallel to a second side — then that line MUST exit through the midpoint of the third side. On the witness: through $M(4,0)$ there is exactly ONE line parallel to $BC$ (uniqueness of parallels — through a point not on a line, precisely one parallel exists; this is the ground floor of Euclid\u2019s fifth postulate, and Lesson 4.2\u2019s Basic Proportionality Theorem stands on the same floor). That unique line has $BC$’s direction $(−1,1)$, so its points look like $(4−t,\\; t)$. Where does it meet $AC$, whose points look like $(2s,\\; 6s)$? Solve: $4 − t = 2s$ and $t = 6s$ give $4 − 6s = 2s$, so $8s = 4$ and $s = \\frac{1}{2}$ EXACTLY — the meeting point is $(1,3)$, which is $N$ itself, the midpoint of $AC$. The parameter $s = \\frac{1}{2}$ is the whole converse in one fraction: the line through a midpoint, parallel to a side, cuts the third side at parameter one half.',
    },
    {
      kind: 'figure',
      caption: 'Figure F4 — the converse. Through M (4, 0) exactly one line runs parallel to BC (dashed green). Solving its intersection with AC forces the parameter t = 1/2 exactly: the meeting point is (1, 3), the midpoint N itself. Uniqueness of parallels does all the work.',
      svg: geo62Converse('The witness triangle with a dashed green line through M (4, 0) parallel to side BC, meeting side AC at the midpoint N (1, 3), which carries a green ring. A label reads parallel to BC. Captions state that uniqueness of parallels forces the meeting point to be the midpoint, witnessed at parameter t = one half.'),
    },
    {
      kind: 'derivation',
      title: 'The converse on coordinates, and why uniqueness is the engine',
      statement: 'Claim: the line through $M(4,0)$ parallel to $BC$ meets $AC$ at exactly $(1,3)$, the midpoint of $AC$ — the intersection parameter is $t = \\frac{1}{2}$, not approximately, exactly.',
      steps: [
        {
          label: 'One parallel, no more',
          formula: '\\text{line through } M \\text{ with direction } (-1,1): \\; (x,y) = (4 - t,\\; t)',
          explanation: 'Through a point off a line there is EXACTLY one parallel (Euclid I.31; the engine swept candidate slopes $−1, 0.5, 2, 3$ through $M$ and found cross product zero only for the $BC$ direction $(−6,6)$, i.e. slope $−1$). So the converse\u2019s line is not chosen — it is FORCED.',
        },
        {
          label: 'Intersect with the third side',
          formula: '(4 - t,\\; t) = (2s,\\; 6s) \\; \\Rightarrow \\; 4 - 6s = 2s \\; \\Rightarrow \\; s = \\tfrac{1}{2}',
          explanation: 'Substituting the second equation into the first collapses the system to one linear equation in the side parameter $s$: $8s = 4$. No approximation, no case analysis — the parameter is exactly one half.',
        },
        {
          label: 'Name the meeting point',
          formula: '(2s,\\; 6s) = (1,\\, 3) = N',
          explanation: 'Parameter $\\frac{1}{2}$ on segment $AC$ IS the midpoint by the average law of Section 1. The converse is thus witnessed end to end: forced parallel in, midpoint out.',
        },
        {
          label: 'Re-derive it with BPT',
          explanation: 'Lesson 4.2’s Basic Proportionality Theorem says a parallel to one side cuts the other two sides proportionally: $AN/NC = AM/MB$. Here $AM/MB = 1$ (M is the midpoint!), so $AN/NC = 1$ and $N$ is the midpoint of $AC$. Same converse, second engine — proportions instead of coordinates, as the exam will often demand.',
        },
      ],
      result: 'Through the midpoint of one side, the parallel to a second side bisects the third: the meeting parameter is exactly $t = \\frac{1}{2}$ — by uniqueness of parallels, confirmed independently by BPT.',
    },
    {
      kind: 'para',
      text: 'Now run the converse once as a working application, the way a construction actually unfolds — data first, drawing last. The datum: $M(4,0)$, the midpoint of $AB$. The instruction: through $M$, parallel to $BC$. Prediction precedes any drawing: the unique parallel carries $BC$\u2019s direction $(−1,1)$, so it travels as $(4−t,\\; t)$, while the third side $AC$ travels as $(2s,\\; 6s)$; equating the parametrisations gives $4 − t = 2s$ with $t = 6s$, hence $8s = 4$ and $s = \\frac{1}{2}$ exactly. Only now is the exit named: $(2 \\cdot \\tfrac{1}{2},\\; 6 \\cdot \\tfrac{1}{2}) = (1,3)$ — the point where the forced line meets $AC$ is $N$ itself, the very midpoint Section 1 built. That is the converse\u2019s practical power in the field: one parallel exists (uniqueness of parallels), one intersection is therefore forced, and parameter one half certifies the exit as a midpoint before any compass moves. The application certifies; it never estimates.',
    },
    {
      kind: 'para',
      text: 'Keep the logical directions sorted, because this is where examinations collect their tolls. The THEOREM says: midpoints in, parallel half-segment out. The CONVERSE says: a parallel through a midpoint, third side bisected out. They are different statements with different hypotheses, and neither substitutes for the other in a proof. The classic error is quoting the theorem when the hypothesis actually gives you a parallel and asks for a midpoint — that situation is the converse’s jurisdiction, and its proof (uniqueness of parallels, or BPT with equal ratios) must be cited, not assumed. The exercises will make you run both directions on the same witness triangle until the difference is reflexive.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The converse is a bisector-finder',
      text: 'In practical terms the converse is a machine for FINDING midpoints without measuring: whenever a line through one midpoint runs parallel to a side, you may immediately declare the far intersection a midpoint. This is exactly how the trapezium\u2019s midsegment will be certified in Section 6 (the line through the legs’ midpoints, parallel to the bases, must cut whatever it meets in half) and how Varignon’s parallelogram keeps its sides honest in Section 5. One fraction — parameter one half — powers the whole chapter.',
    },

    /* -------------------------------------------------------------- */
    /* 5. Varignon's parallelogram                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Varignon\u2019s parallelogram: the midpoint theorem goes quadrilateral' },
    {
      kind: 'para',
      text: 'Now the theorem\u2019s most spectacular dividend. Take ANY quadrilateral — not a special one, any four points in order — and join its four midpoints in order. What comes out is, always, a parallelogram. On the pinned quadrilateral $A(0,0)$, $B(10,0)$, $C(8,6)$, $D(2,7)$, the four midpoints are $P = (5,0)$, $Q = (9,3)$, $R = (5, 6.5)$ and $S = (1, 3.5)$ — each one a coordinate average, computed and verified by the engine. The claim has two layers: first, $PQRS$ is always a parallelogram; second, its area is always EXACTLY HALF the area of the host quadrilateral — here $52$ for $ABCD$ and $26$ for $PQRS$, to the last decimal. A theorem about triangles, applied twice, eats an entire quadrilateral.',
    },
    {
      kind: 'figure',
      caption: 'Figure F5 — the Varignon figure. The midpoints P (5, 0), Q (9, 3), R (5, 6.5), S (1, 3.5) of quadrilateral A (0, 0), B (10, 0), C (8, 6), D (2, 7) form the shaded parallelogram PQRS. Each Varignon side is a midsegment of a diagonal triangle: PQ = 5 = AC/2 and QR ≈ 5.3151 = BD/2 (BD = √113 ≈ 10.6301). Areas: 52 outside, 26 inside.',
      svg: geo62Varignon('Quadrilateral A (0, 0), B (10, 0), C (8, 6), D (2, 7) with dashed diagonals AC and BD, and the shaded Varignon parallelogram PQRS joining the four midpoints. A side panel explains that each side of PQRS is a midsegment of a diagonal triangle, with PQ = 5 = AC over 2 and QR = BD over 2. Captions give areas 52 for ABCD and 26 for PQRS, the half-area law.'),
    },
    {
      kind: 'derivation',
      title: 'Two applications of the midpoint theorem, then the half-area law',
      statement: 'Claim: for ANY quadrilateral $ABCD$ with side midpoints $P, Q, R, S$ in order, $PQRS$ is a parallelogram with $PQ = SR = \\frac{1}{2}AC$ and $QR = PS = \\frac{1}{2}BD$, and its area is exactly half of $ABCD$’s.',
      steps: [
        {
          label: 'First application: the AC triangles',
          formula: 'PQ \\parallel AC, \\; PQ = \\tfrac{1}{2}AC \\; \\text{and} \\; SR \\parallel AC, \\; SR = \\tfrac{1}{2}AC',
          explanation: 'In triangle $ABC$, $P$ and $Q$ are the midpoints of $AB$ and $BC$, so the midpoint theorem gives $PQ \\parallel AC$ and $PQ = \\frac{1}{2}AC$. In triangle $ADC$, $S$ and $R$ are the midpoints of $DA$ and $CD$, so $SR \\parallel AC$ and $SR = \\frac{1}{2}AC$. Witness numbers: $\\vec{PQ} = (4,3)$ and $\\vec{SR} = (4,3)$ — identical vectors, against $\\vec{AC} = (8,6)$, exactly double.',
        },
        {
          label: 'Second application: the BD triangles',
          formula: 'QR \\parallel BD, \\; QR = \\tfrac{1}{2}BD \\; \\text{and} \\; PS = \\tfrac{1}{2}BD',
          explanation: 'The same move in triangles $BCD$ and $BAD$ (midpoints of $BC, CD$ and of $AB, AD$): the other pair of opposite sides matches too. Witness: $\\vec{QR} = \\vec{PS} = (−4, 3.5)$, against $\\vec{BD} = (−8,7)$, exactly double — $|QR| = \\sqrt{28.25} \\approx 5.3151$ against $|BD| = \\sqrt{113} \\approx 10.6301$.',
        },
        {
          label: 'Conclude the parallelogram',
          formula: 'PQ = SR \\; \\text{and} \\; PQ \\parallel SR \\; \\Rightarrow \\; PQRS \\text{ is a parallelogram}',
          explanation: 'One pair of opposite sides equal AND parallel certifies a parallelogram — the same certificate proof one used. Note what the argument never used: no convexity, no special shape. ANY four points, no exceptions.',
        },
        {
          label: 'The half-area law',
          formula: 'area(PQRS) = \\tfrac{1}{2} \\, area(ABCD): \\; 26 = \\tfrac{52}{2}',
          explanation: 'A diagonal splits $ABCD$ into two triangles; in each triangle, the Varignon side chops off a corner triangle similar-at-half scale, and the midsegment-triangle area accounting gives area of the parallelogram as exactly half the total (the engine\u2019s shoelace audit: $52$ and $26$, ratio $0.5000$; and a four-quadrilateral sweep — areas $22.5 \\to 11.25$, $12 \\to 6$, $18.5 \\to 9.25$, $30 \\to 15$ — ratio exactly $\\frac{1}{2}$ every time).',
        },
      ],
      result: 'Varignon\u2019s theorem: the four side-midpoints of any quadrilateral form a parallelogram whose sides are half the DIAGONALS ($PQ = \\frac{1}{2}AC$, $QR = \\frac{1}{2}BD$) and whose area is exactly half the quadrilateral\u2019s.',
    },
    {
      kind: 'para',
      text: 'The half-area law deserves a second look, because \u2018exactly half\u2019 is a strong claim to make about an arbitrary shape. The accounting works like this: draw one diagonal, say $AC$. It cuts $ABCD$ into triangles $ABC$ and $ACD$. In triangle $ABC$, the midsegment $PQ$ cuts off corner triangle $BPQ$, whose area is one QUARTER of $ABC$’s (same angle at $B$, both legs halved — a dilation with scale $\\frac{1}{2}$, area scale $\\frac{1}{4}$). Diagonal $BD$ books the same quarter-scale corners at $A$ and $C$ from the other diagonal\u2019s triangles. Adding the two books: the four corner triangles together hold exactly $\\frac{1}{2} \\, area(ABCD)$ — and the shoelace engine confirms the ledger to the cent: $26$ inside $52$.',
    },
    {
      kind: 'para',
      text: 'The half-area law was audited by shoelace; the SIDES of $PQRS$ deserve their own audit, because the claim “half the diagonals” can be earned by the distance formula. From $A(0,0)$ to $C(8,6)$: $|AC| = \\sqrt{8^2 + 6^2} = \\sqrt{100} = 10$, so the Varignon sides running parallel to $AC$ should measure $\\frac{1}{2} \\cdot 10 = 5$ — and indeed $|PQ| = \\sqrt{4^2 + 3^2} = 5$, exact. From $B(10,0)$ to $D(2,7)$: $|BD| = \\sqrt{8^2 + 7^2} = \\sqrt{113} \\approx 10.6301$, so the other pair should measure $\\frac{1}{2}\\sqrt{113} \\approx 5.3151$ — and indeed $|QR| = \\sqrt{16 + 12.25} = \\sqrt{28.25} \\approx 5.3151$. The two diagonals are close but not equal — $10$ against $10.6301$ — so $PQRS$ is a genuine parallelogram and NOT a rhombus. Had the host\u2019s diagonals been equal, the Varignon parallelogram would have been forced into a rhombus; hold that thought for the isosceles trapezium of Section 7, whose equal diagonals $\\sqrt{80}$ make exactly that happen.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Pierre Varignon, 1654\u20131722',
      text: 'The parallelogram bears the name of the French mathematician Pierre Varignon (1654\u20131722), a Jesuit priest and friend of the Bernoulli brothers who won early fame in mechanics and calculus before settling into geometry at the Coll\u00e8ge Mazarin. The result appeared in his \u00c9lemens de mathematique, published posthumously in 1731 — the theorem thus outlived its author by nine years and has outlived every geometry syllabus since. The history is honest here: Varignon\u2019s book presents the construction for quadrilaterals in general, and the half-area corollary is the standard modern reading of it. We give the result his name because the literature does, and we prove it ourselves with the two-application chase above, so nothing rests on authority.',
    },
    {
      kind: 'para',
      text: 'Two practical readings of Varignon make it worth the ink. First, as a LENGTH machine: the Varignon sides are half the DIAGONALS of the host — so measuring a quadrilateral\u2019s diagonals measures the little parallelogram\u2019s sides for free ($PQ = \\frac{1}{2}AC = 5$, $QR = \\frac{1}{2}BD \\approx 5.3151$ on the witness). Second, as a SHAPE machine: since the Varignon sides run parallel to the diagonals, the midpoints\u2019 parallelogram reveals the diagonal geometry at a glance — host diagonals equal give a rhombus (wait for the isosceles trapezium in Section 7), host diagonals perpendicular give a rectangle. The exercises will make you build Varignon parallelograms and read both machines off them.',
    },
    {
      kind: 'example',
      title: 'Illustration — building Varignon on a fresh quadrilateral',
      steps: [
        'Sol. Take the quadrilateral $(0,0)$, $(6,0)$, $(5,4)$, $(1,5)$ — nothing special about it, which is the point.',
        'Average the endpoints, side by side: midpoints $(3,0)$, $(5.5,2)$, $(3,4.5)$, $(0.5,2.5)$ — call them $P, Q, R, S$ in order.',
        'Check the parallelogram certificate: $\\vec{PQ} = (2.5,2)$ and $\\vec{SR} = (2.5,2)$ — equal and parallel: certified.',
        'Check the diagonal law: $\\vec{AC} = (5,4)$ and $\\vec{PQ} = (2.5,2) = \\frac{1}{2}\\vec{AC}$ — the Varignon side is exactly the halved diagonal.',
        'Areas by shoelace: host $22.5$, Varignon $11.25$ — the half-area law holds on the fresh quadrilateral too, ratio exactly $\\frac{1}{2}$.',
        'Hence the pattern is not a property of the pinned shape: any four points yield a parallelogram at half the area.',
      ],
      answer: 'midpoints $(3,0)$, $(5.5,2)$, $(3,4.5)$, $(0.5,2.5)$; $\\vec{PQ} = \\vec{SR} = (2.5,2) = \\frac{1}{2}\\vec{AC}$; areas $22.5$ and $11.25$',
    },

    /* -------------------------------------------------------------- */
    /* 6. the trapezium and its midsegment                            */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The trapezium: a midsegment that is an average' },
    {
      kind: 'para',
      text: 'A trapezium is a quadrilateral with a pair of parallel sides — and here this book owes you an honest conventions note, because the word\u2019s usage is genuinely divided. The INCLUSIVE school convention (adopted in this book and stated here so every later use is unambiguous): a trapezium has AT LEAST one pair of parallel sides; the two parallel sides are the BASES and the other two are the LEGS. Under this convention every parallelogram is a trapezium (both pairs parallel) — a family tree decision Lesson 6.1 already made for the parallelogram side. The EXCLUSIVE convention, common in older British usage, demands EXACTLY one pair, which would evict parallelograms; transatlantically the words also swap roles (\u2018trapezoid\u2019 in American usage for the same shape). Nothing mathematical depends on the choice — the theorems hold for every shape with a parallel pair — but an examination paper\u2019s wording does, so we adopt the inclusive convention explicitly and uniformly.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The convention, stated once and stuck to',
      text: 'In this book: trapezium = quadrilateral with at least one pair of parallel sides; bases = that parallel pair (the pinned trapezium has $AB = 12$ below and $DC = 6$ above); legs = the other two sides; midsegment = the segment joining the legs\u2019 midpoints. If your examination board uses the exclusive convention, translate the theorems unchanged — they never distinguish the two readings, because parallelograms simply satisfy them with $b_1 = b_2$. What IS dangerous is mixing conventions mid-solution: decide which one you are speaking and stay in it.',
    },
    {
      kind: 'figure',
      caption: 'Figure F6 — the trapezium midsegment. Trapezium A (0, 0), B (12, 0), C (9, 4), D (3, 4): bases AB = 12 and DC = 6, legs\u2019 midpoints E (1.5, 2) and F (10.5, 2). The midsegment EF runs parallel to both bases and measures exactly 9 = ½(12 + 6) — the average of the bases, with 6 < 9 < 12.',
      svg: geo62TrapeziumMid('Trapezium with vertices A (0, 0), B (12, 0), C (9, 4), D (3, 4), bases labelled 12 and 6, and the legs\u2019 midpoints E (1.5, 2) and F (10.5, 2) joined by a thick orange midsegment labelled EF = 9 = half of 12 plus 6. Captions state EF is parallel to both bases and sits strictly between them in length.'),
    },
    {
      kind: 'derivation',
      title: 'The midsegment law by coordinates: m = ½(b₁ + b₂)',
      statement: 'Claim: the trapezium\u2019s midsegment is parallel to the bases and its length is the AVERAGE of the bases: $m = \\frac{1}{2}(b_1 + b_2)$. Witness trapezium: $A(0,0)$, $B(12,0)$, $C(9,4)$, $D(3,4)$.',
      steps: [
        {
          label: 'Midpoint the legs',
          formula: 'E = \\left(\\tfrac{0+3}{2}, \\tfrac{0+4}{2}\\right) = (1.5, 2), \\quad F = \\left(\\tfrac{12+9}{2}, \\tfrac{0+4}{2}\\right) = (10.5, 2)',
          explanation: 'Four averages produce the legs\u2019 midpoints — and the $y$-coordinates agree ($2 = 2$), which is already the parallelism: both points sit halfway up the legs, on the line $y = 2$, parallel to the horizontal bases.',
        },
        {
          label: 'Measure the midsegment',
          formula: 'EF = 10.5 - 1.5 = 9 = \\tfrac{1}{2}(12 + 6)',
          explanation: 'On the shared line $y = 2$ the length is a subtraction: $9$. The bases are $b_1 = AB = 12$ and $b_2 = DC = 9 − 3 = 6$, and their average is $(12+6)/2 = 9$ — equality, exact.',
        },
        {
          label: 'Run it symbolically',
          formula: 'A(0,0),\\; B(b,0),\\; D(d,h),\\; C(c,h): \\; E = \\left(\\tfrac{d}{2}, \\tfrac{h}{2}\\right), \\; F = \\left(\\tfrac{b+c}{2}, \\tfrac{h}{2}\\right)',
          explanation: 'General trapezium, bases $b$ and $c − d$: the midpoints share $y = \\frac{h}{2}$ (parallel to the bases, automatic) and $EF = \\frac{b+c}{2} − \\frac{d}{2} = \\frac{b + (c−d)}{2} = \\frac{1}{2}(b_1 + b_2)$. The engine swept three further shapes — $(b,c−d,h) = (10,5,3)$ giving $7.5$, $(14,5,5)$ giving $9.5$, and the pinned $(12,6,4)$ giving $9$ — the formula never blinked.',
        },
        {
          label: 'Check the order fact',
          formula: 'b_2 = 6 \\; < \\; m = 9 \\; < \\; b_1 = 12',
          explanation: 'The average of two distinct numbers lies strictly between them: $6 < 9 < 12$. The midsegment is longer than the short base and shorter than the long one — a fact examiners love to test and diagrams love to lie about.',
        },
      ],
      result: 'The trapezium midsegment law: $m = \\frac{1}{2}(b_1 + b_2)$, parallel to both bases, strictly between them in length — witnessed at $EF = 9$ on the pinned trapezium.',
    },
    {
      kind: 'para',
      text: 'Coordinates are one proof; the classical one extends the legs and lets similarity sing. Extend the legs $AD$ and $BC$ upward until they meet at an apex $O$ — the pinned 8-and-14 witness for this proof: apex $O(0,0)$, top base $DC = 8$ from $(−4,4)$ to $(4,4)$, bottom base $AB = 14$ from $(−7,7)$ to $(7,7)$. The two parallel bases now cut the big triangle $OAB$: triangle $ODC$ sits on top, trapezium $ABCD$ below. By the Basic Proportionality Theorem the bases must stand in the same ratio as the leg segments from the apex: $OD/OA = DC/AB = 8/14 = 4/7$. Measure the legs: $OD = \\sqrt{32} = 4\\sqrt{2} \\approx 5.6569$ and $DA = \\sqrt{18} = 3\\sqrt{2} \\approx 4.2426$ — the apex swallows the leg in ratio $OD : DA = 4 : 3$, and indeed $4\\sqrt{2}/(4\\sqrt{2}+3\\sqrt{2}) = 4/7$. The midpoint line through $E$ and $F$ then sits at HALF the trapezium leg from the bases: distance $4\\sqrt{2} + 1.5\\sqrt{2} = 5.5\\sqrt{2}$ from the apex, out of $7\\sqrt{2}$ total — similarity scales the base by $5.5/7$, and the midsegment measures $14 \\times \\frac{5.5}{7} = 11 = \\frac{1}{2}(8+14)$. The average formula falls out of pure proportion.',
    },
    {
      kind: 'figure',
      caption: 'Figure F7 — extend the legs. The legs of the trapezium (bases 8 and 14) meet at the apex O above it. BPT splits each leg OD : DA = 4 : 3, similarity fixes the base ratio 8 : 14 = 4 : 7, and the midsegment through E and F lands at EF = 11 = ½(8 + 14).',
      svg: geo62ExtendLegs('Two dashed amber legs rise from the apex O above a trapezium with top base DC = 8 and bottom base AB = 14. The leg split is labelled OD : DA = 4 : 3 on the left and the similarity ratio 4 : 7 on the right, with the dashed orange midsegment EF labelled 11 = half of 8 plus 14. Captions state BPT and similarity deliver the midsegment.'),
    },
    {
      kind: 'para',
      text: 'The 8-and-14 witness rewards one more reading: it is a member of a family, and the membership is what makes the proof general. Slice any triangle with two parallel lines and a trapezium appears; the pinned witness is the triangle with apex $O(0,0)$ and legs running along the lines $y = −x$ and $y = x$, sliced at heights $4$ and $7$ — top base $DC = 8$ between $(−4,4)$ and $(4,4)$, bottom base $AB = 14$ between $(−7,7)$ and $(7,7)$. Every member of the family obeys the same proportion law: the bases stand in the ratio of their slicing heights, $8 : 14 = 4 : 7$, and the Basic Proportionality Theorem forces the legs to split in the complementary ratio $OD : DA = 4 : 3$ — the same $4$ and $7$ repurposed, since $4 : 7$ shares the leg as $4 : (7−4)$. The midsegment then rides the average leg-distance $4\\sqrt{2} + 1.5\\sqrt{2} = 5.5\\sqrt{2}$ out of $7\\sqrt{2}$ — an average again, just as its length $11$ is the average of $8$ and $14$ — and similarity scales the bottom base by $\\frac{5.5}{7}$ to land on $14 \\times \\frac{5.5}{7} = 11$. Split, ratio and midsegment are one proportion read three ways; that is why the formula $m = \\frac{1}{2}(b_1 + b_2)$ does not care which proof delivers it.',
    },
    {
      kind: 'para',
      text: 'The average fact deserves its own sentence, because it is the formula\u2019s soul: the midsegment of a trapezium is the ARITHMETIC MEAN of the bases. Not the geometric mean ($\\sqrt{12 \\times 6} \\approx 8.49$, close here but not equal), not the difference ($6$), the AVERAGE — and it inherits every intuition averages carry: it sits strictly between the bases ($6 < 9 < 12$), it equals a base when the trapezium degenerates toward a parallelogram ($b_1 = b_2$ gives $m = b_1$, and indeed a parallelogram\u2019s \u2018midsegment\u2019 parallel to the bases is just another base), and it makes the round-trip easy: knowing $m$ and one base hands you the other, $b_2 = 2m − b_1$. The solution figure at Exercise 11 runs that round trip on the pinned trapezium: from $m = 9$ and $AB = 12$ back to $DC = 6$.',
    },
    {
      kind: 'para',
      text: 'Make the average fact concrete on the pinned 12-and-6 trapezium, because an average is best trusted through its gap arithmetic. The midsegment measures $9$: it exceeds the short base by $9 − 6 = 3$ and falls short of the long base by $12 − 9 = 3$ — equal gaps on both sides, the definition of “average” wearing geometry. The doubling check agrees from above: $2 \\times 9 = 18 = 12 + 6$, the doubled midsegment rebuilds the base sum, and each base sits the same $3$ from the meeting point. The height bookkeeping averages too: the legs\u2019 midpoints $E(1.5,2)$ and $F(10.5,2)$ sit at height $2$, exactly halfway up legs that climb from $y = 0$ to $y = 4$ — the average of the bases rides the average of the heights. And the round trip stays inside the picture: from $m = 9$ and $AB = 12$, the other base returns as $DC = 2 \\times 9 − 12 = 6$, no new measurement needed — one base and the midsegment already determine the shape\u2019s whole width profile.',
    },
    {
      kind: 'para',
      text: 'One honest note on naming, in the inclusive convention this book adopts: the trapezium\u2019s midsegment is also its MIDLINE — the segment that halves both legs — and the two names stay synonymous across the whole trapezium family, parallelograms included. On the pinned shape the midsegment joins the legs\u2019 midpoints $E(1.5,2)$ and $F(10.5,2)$: it halves both legs by construction, runs parallel to both bases by the coordinate audit, and measures their average. Under the inclusive convention a parallelogram is a trapezium with $b_1 = b_2$, and the law degrades gracefully instead of breaking: $m = \\frac{1}{2}(b + b) = b$ — the midline of a parallelogram is itself a base-length segment, parallel to the bases. The exclusive convention, which evicts parallelograms, never meets this case — one quiet reason the inclusive reading gives the cleaner theory. The midpoint coordinates close the loop: the midline\u2019s endpoints are averages of leg endpoints, its own midpoint is the average of those two averages — and in any parallelogram that centre point is exactly where the diagonals cross, the fact Lesson 6.1 already proved. Midsegment, midline, average: three names, one segment, and no member of the family where the theorem falls silent.',
    },
    {
      kind: 'example',
      title: 'Illustration — the converse finds a midpoint on a fresh triangle',
      steps: [
        'Sol. Triangle $A(0,0)$, $B(10,0)$, $C(4,8)$; the midpoint of $AB$ is $M = (5,0)$ by the average law.',
        'Draw through $M$ the line parallel to $BC$: direction $\\vec{BC} = (−6,8)$, so the line is $(5−6t,\\; 8t)$.',
        'Intersect with $AC$, whose points are $(4s, 8s)$: from $8t = 8s$ get $t = s$; then $5 − 6s = 4s$ gives $10s = 5$, so $s = \\frac{1}{2}$ exactly.',
        'The meeting point is $(2,4)$ — the midpoint of $AC$, by the converse: one parallel through a midpoint bisects the third side.',
        'Confirm by averaging: $\\frac{1}{2}(0+4, 0+8) = (2,4)$ — the converse\u2019s promise, checked against the average law.',
      ],
      answer: 'the parallel through $M(5,0)$ meets $AC$ at $(2,4)$ with parameter $s = \\frac{1}{2}$ — the midpoint of $AC$',
    },

    /* -------------------------------------------------------------- */
    /* 7. the isosceles trapezium: the exam corner                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The isosceles trapezium: equal legs, equal angles, equal diagonals' },
    {
      kind: 'para',
      text: 'One subfamily of the trapezium earns special treatment, because its symmetries make it the examination favourite: the ISOSCELES trapezium, whose legs are EQUAL. The pinned witness: $A(0,0)$, $B(10,0)$, $C(8,4)$, $D(2,4)$ — bases $10$ and $6$, legs $AD = \\sqrt{2^2 + 4^2} = \\sqrt{20} \\approx 4.4721$ and $BC = \\sqrt{(10-8)^2 + 4^2} = \\sqrt{20}$ — equal, as advertised. Everything special about this shape flows from one geometric fact: the perpendicular bisector of the bases, here the vertical line $x = 5$ (it passes through the base midpoints $(5,0)$ and $(5,4)$), is a genuine MIRROR of the whole figure. Reflect in it: $(0,0) \\to (10,0) = B$, $(2,4) \\to (8,4) = C$ — vertex for vertex, the trapezium folds onto itself. Lesson 5.3\u2019s line symmetry, applied with intent.',
    },
    {
      kind: 'figure',
      caption: 'Figure F8 — the isosceles trapezium and its mirror. The line x = 5 through the midpoints of the bases is the figure\u2019s mirror: A lands on B and D lands on C. Consequences: equal legs √20 ≈ 4.4721 on both sides and equal base angles — atan(4/2) = 63.4349° at A and at B.',
      svg: geo62IsoMirror('Isosceles trapezium A (0, 0), B (10, 0), C (8, 4), D (2, 4) with a green vertical mirror line x = 5 through the base midpoints, an amber base-angle arc at A labelled 63.43 degrees, and equal leg labels root 20 = 4.47 on both sides. Captions state the mirror carries A to B and D to C, forcing equal legs and equal base angles.'),
    },
    {
      kind: 'para',
      text: 'The mirror pays out three theorems at once. Equal BASE ANGLES: reflection preserves angles, and the angle the mirror-swapped leg $AD$ makes with the base equals the angle $BC$ makes — at $A$ and $B$ the base angles both measure $\\arctan(4/2) = 63.4349^\\circ$ (the engine reports both to four decimals, equal). Equal legs are the hypothesis, but the mirror also forces the converse reading: if the legs ARE equal, the base midpoints\u2019 perpendicular is automatically the mirror. And the crown jewel, EQUAL DIAGONALS: $AC = \\sqrt{8^2 + 4^2} = \\sqrt{80} \\approx 8.9443$ and $BD = \\sqrt{(10-2)^2 + 4^2} = \\sqrt{80} \\approx 8.9443$ — same value, and not by luck. The congruence chase: triangles $ABD$ and $BAC$ share side $AB$; $AD = BC$ (equal legs); and the included angles $\u2220DAB = \u2220CBA$ (equal base angles). SAS hands $\\triangle ABD \\cong \\triangle BAC$, and the third sides — the diagonals — must match: $BD = AC = \\sqrt{80}$.',
    },
    {
      kind: 'figure',
      caption: 'Figure F9 — the equal-diagonals figure. Both diagonals of the isosceles trapezium are drawn: AC in amber and BD in teal, crossing on the mirror line x = 5. The SAS chase (common AB, equal legs, equal base angles) forces AC = BD = √80 ≈ 8.9443 — the isosceles signature.',
      svg: geo62IsoDiagonals('Isosceles trapezium A (0, 0), B (10, 0), C (8, 4), D (2, 4) with diagonal AC in amber and diagonal BD in teal crossing on the mirror line. Captions state the SAS chase through triangles ABD and BAC forces AC = BD = root 80 = 8.9443.'),
    },
    {
      kind: 'para',
      text: 'The four facts pack into a chain you should be able to quote in either direction, because examinations hand you random subsets and demand the rest: equal legs $\\Leftrightarrow$ one mirror line through the base midpoints $\\Rightarrow$ equal base angles $\\Rightarrow$ equal diagonals — and equal diagonals in a trapezium force isosceles in return (the converse holds: if $AC = BD$, triangles $ACD$ and $BDC$ share $CD$, stand on equal diagonals, and a short chase returns equal legs). The full converse chase is Exercise 15\u2019s jurisdiction; here, memorise the hub-and-spokes shape of the network: every property connects to every other through the mirror, and the mirror is why an isosceles trapezium feels like a triangle wearing a flat top.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The exam corner: the isosceles trapezium\u2019s four signature facts',
      text: 'What examinations actually ask, and the pinned witness answers: (1) find the legs — $AD = BC = \\sqrt{20} \\approx 4.4721$ by the distance formula; (2) find the base angles — $\\arctan(4/2) = 63.4349^\\circ$, and quote the equal-angle theorem, not just the number; (3) prove the diagonals equal — cite $\\triangle ABD \\cong \\triangle BAC$ by SAS (common side $AB$, equal legs, equal included angles), then $AC = BD = \\sqrt{80} \\approx 8.9443$; (4) the midsegment still applies — $m = \\frac{1}{2}(10 + 6) = 8$ on this witness, with the midsegment running parallel to the bases at height $2$, bisected by the mirror line $x = 5$. Marks die in the gap between computing and justifying: always name the theorem beside the number.',
    },
    {
      kind: 'table',
      caption: 'The pinned census of Lesson 6.2 — every number the engine verified, in one table.',
      head: ['Witness', 'Quantity', 'Pinned value'],
      rows: [
        ['Triangle (0,0), (8,0), (2,6)', 'midpoints M, N', 'M = (4, 0), N = (1, 3)'],
        ['Triangle (0,0), (8,0), (2,6)', 'MN against BC', 'BC = 2 × MN: 6√2 ≈ 8.4853 vs 3√2 ≈ 4.2426'],
        ['Triangle (0,0), (8,0), (2,6)', 'triangle area', '24'],
        ['Converse through M (4,0)', 'meet with AC', 'exactly (1, 3), parameter t = 1/2'],
        ['Quadrilateral (0,0), (10,0), (8,6), (2,7)', 'Varignon midpoints', 'P (5,0), Q (9,3), R (5,6.5), S (1,3.5)'],
        ['Quadrilateral (0,0), (10,0), (8,6), (2,7)', 'areas: host, Varignon', '52 then 26 — exactly half'],
        ['Quadrilateral (0,0), (10,0), (8,6), (2,7)', 'Varignon sides vs diagonals', 'PQ = 5 = AC/2; QR ≈ 5.3151 = BD/2'],
        ['Trapezium (0,0), (12,0), (9,4), (3,4)', 'midsegment', 'EF = 9 = ½(12 + 6), with 6 < 9 < 12'],
        ['Extend-the-legs witness', 'base ratio, leg split', '8 : 14 = 4 : 7; OD : DA = 4 : 3; midsegment 11'],
        ['Isosceles trapezium (0,0), (10,0), (8,4), (2,4)', 'legs', 'AD = BC = √20 ≈ 4.4721'],
        ['Isosceles trapezium (0,0), (10,0), (8,4), (2,4)', 'base angles, mirror', '63.4349° at A and B; mirror x = 5'],
        ['Isosceles trapezium (0,0), (10,0), (8,4), (2,4)', 'diagonals', 'AC = BD = √80 ≈ 8.9443'],
      ],
    },

    /* -------------------------------------------------------------- */
    /* 8. the term census                                             */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'midpoint (as average)', def: 'The point whose coordinates are the averages of the endpoints\u2019: $M = \\left(\\frac{x_1+x_2}{2}, \\frac{y_1+y_2}{2}\\right)$. The atomic operation of this lesson; everything else is built from it.' },
        { term: 'midpoint theorem', def: 'The segment joining the midpoints of two sides of a triangle is parallel to the third side and half its length. Witness: $MN = (−3,3)$ against $BC = (−6,6) = 2\\,\\vec{MN}$; $3\\sqrt{2} \\approx 4.2426$ against $6\\sqrt{2} \\approx 8.4853$.' },
        { term: 'converse of the midpoint theorem', def: 'Through the midpoint of one side, the line parallel to a second side bisects the third: forced by uniqueness of parallels, witnessed at meeting parameter exactly $t = \\frac{1}{2}$ on the witness triangle.' },
        { term: 'midsegment of a triangle', def: 'Any segment joining midpoints of two sides; a triangle has three, each parallel to and half of its third side, and together they cut the triangle into four half-scale copies.' },
        { term: 'Varignon parallelogram', def: 'The parallelogram formed by the four side-midpoints of ANY quadrilateral, in order. Its sides are half the diagonals of the host ($PQ = \\frac{1}{2}AC$, $QR = \\frac{1}{2}BD$) and its area is exactly half the host\u2019s: 26 inside 52 on the pinned quadrilateral.' },
        { term: 'half-area law', def: 'area(Varignon) = ½ area(host), exact for every quadrilateral — the shoelace audit gives 52 \u2192 26 on the pinned witness and ratio exactly ½ on a four-shape sweep.' },
        { term: 'trapezium (inclusive convention)', def: 'A quadrilateral with AT LEAST one pair of parallel sides; the parallel pair are the bases, the other two sides the legs. This book adopts the inclusive convention and says so; the exclusive (exactly one pair) reading changes no theorem.' },
        { term: 'midsegment of a trapezium', def: 'The segment joining the legs\u2019 midpoints: parallel to both bases, with length the average of the bases, $m = \\frac{1}{2}(b_1 + b_2)$ — witnessed at $EF = 9 = \\frac{1}{2}(12+6)$, strictly between 6 and 12.' },
        { term: 'extend-the-legs proof', def: 'The classical midsegment proof: extend the legs to an apex, read the base ratio by BPT (8 : 14 = 4 : 7) and the leg split (OD : DA = 4 : 3), and let similarity scale the midsegment to $m = \\frac{1}{2}(b_1+b_2)$.' },
        { term: 'isosceles trapezium', def: 'A trapezium with equal legs — which forces one mirror line through the base midpoints (x = 5 on the witness), equal base angles ($63.4349^\\circ$ at A and B), and equal diagonals ($AC = BD = \\sqrt{80} \\approx 8.9443$).' },
        { term: 'base angles', def: 'The angles a trapezium\u2019s legs make with a base. In an isosceles trapezium each base\u2019s pair is equal, and the two bases\u2019 angles are supplementary — consequences of the mirror, proved by reflection, not by eyeballing.' },
        { term: 'uniqueness of parallels', def: 'Through a point not on a line there is EXACTLY one parallel. It is the engine of the converse (one forced parallel through M must hit N) and the ground the Basic Proportionality Theorem stands on.' },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 9. formula cards                                               */
    /* -------------------------------------------------------------- */
    { kind: 'formula', name: 'Midpoint (average) law', latex: 'M = \\left(\\frac{x_1 + x_2}{2},\\; \\frac{y_1 + y_2}{2}\\right)', note: 'Each coordinate of a midpoint is the average of the matching endpoint coordinates — the atomic move behind every result in this lesson.' },
    { kind: 'formula', name: 'Midpoint theorem', latex: 'MN = \\tfrac{1}{2}\\,BC \\;\\text{and}\\; MN \\parallel BC', note: 'For M, N the midpoints of AB and AC of a triangle. Proved by the double-and-extend SAS chase and re-proved by vectors: BC = 2·MN component-wise.' },
    { kind: 'formula', name: 'Converse of the midpoint theorem', latex: 'M \\text{ midpoint of } AB,\\; MN \\parallel BC \\;\\Rightarrow\\; N \\text{ bisects } AC', note: 'The line through a midpoint, parallel to a side, is unique — so it must meet the third side at parameter exactly ½; BPT returns the same verdict by ratios.' },
    { kind: 'formula', name: 'Trapezium midsegment law', latex: 'm = \\tfrac{1}{2}\\,(b_1 + b_2)', note: 'The legs\u2019 midpoints segment is parallel to the bases and equals their average: EF = ½(12 + 6) = 9, strictly between the bases. Round trip: b₂ = 2m − b₁.' },
    { kind: 'formula', name: 'Varignon half-area law', latex: 'area(PQRS) = \\tfrac{1}{2}\\, area(ABCD)', note: 'The four side-midpoints of any quadrilateral form a parallelogram (sides half the diagonals) at exactly half the area: 26 inside 52 on the pinned witness.' },

    /* -------------------------------------------------------------- */
    /* exercises — fifteen questions across L1–L6, full step solutions */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — midpoints, midsegments and the average law',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Compute the two midpoints this lesson hangs everything on: the midpoint $M$ of the segment from $A(0,0)$ to $B(8,0)$, and the midpoint $N$ of the segment from $A(0,0)$ to $C(2,6)$. State the average law at each step, then audit both answers by distance — the two halves of each segment must measure equally.',
              solution: [
                'Sol. The average law: the midpoint of $(x_1, y_1)$ and $(x_2, y_2)$ is $\\left(\\frac{x_1 + x_2}{2},\\ \\frac{y_1 + y_2}{2}\\right)$ — add matching coordinates, halve the sums.',
                'M: $\\left(\\frac{0+8}{2},\\ \\frac{0+0}{2}\\right) = (4, 0)$; N: $\\left(\\frac{0+2}{2},\\ \\frac{0+6}{2}\\right) = (1, 3)$.',
                'Distance audit on the base: from $A(0,0)$ to $M(4,0)$ measures $4$, and from $M(4,0)$ to $B(8,0)$ measures $4$ — equal halves.',
                'Distance audit on the slope: $|AN| = \\sqrt{1^2 + 3^2} = \\sqrt{10} \\approx 3.1623$ and $|NC| = \\sqrt{(2-1)^2 + (6-3)^2} = \\sqrt{10} \\approx 3.1623$ — equal again.',
                'Hence $M = (4, 0)$ and $N = (1, 3)$: two averages, each confirmed from both sides.',
              ],
              answer: 'M = (4, 0) and N = (1, 3), with halves 4 and 4 on AB and √10 ≈ 3.1623 and √10 ≈ 3.1623 on AC',
            },
            {
              q: 'On the witness triangle compute $|MN|$ from $M(4,0)$ to $N(1,3)$ and $|BC|$ from $B(8,0)$ to $C(2,6)$, as exact surds and four-decimal decimals, and confirm the half-length claim through the ratio.',
              solution: [
                'Sol. Distance formula: $|PQ| = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$.',
                '$|MN| = \\sqrt{(1-4)^2 + (3-0)^2} = \\sqrt{9 + 9} = \\sqrt{18} = 3\\sqrt{2} \\approx 4.2426$.',
                '$|BC| = \\sqrt{(2-8)^2 + (6-0)^2} = \\sqrt{36 + 36} = \\sqrt{72} = 6\\sqrt{2} \\approx 8.4853$.',
                'Ratio: $\\sqrt{72} = \\sqrt{4 \\times 18} = 2\\sqrt{18}$, so $|BC| = 2|MN|$ exactly — and numerically $8.4853 / 4.2426 = 2.0000$ to four decimals.',
                'Hence $|MN| = 3\\sqrt{2} \\approx 4.2426$ and $|BC| = 6\\sqrt{2} \\approx 8.4853$: the midsegment is exactly half the third side.',
              ],
              answer: '$|MN| = 3\\sqrt{2} \\approx 4.2426$ against $|BC| = 6\\sqrt{2} \\approx 8.4853$ — ratio exactly 2',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'The average law runs backwards by doubling and subtracting: from a midpoint $M$ and one endpoint $P$, the other endpoint is $2M - P$. One segment has endpoint $A(0,0)$ and midpoint $M(4,0)$; another has endpoint $C(2,6)$ and midpoint $N(1,3)$. Recover the two missing endpoints, and audit each recovery by distance.',
              solution: [
                'Sol. Rearrange $M = \\frac{P + Q}{2}$ component-wise: $Q = 2M - P$.',
                'First segment: $B = 2M - A = 2(4, 0) - (0, 0) = (8, 0)$ — the witness triangle\u2019s own $B$.',
                'Second segment: $A = 2N - C = 2(1, 3) - (2, 6) = (0, 0)$ — the witness\u2019s own $A$, recovered from the other side.',
                'Audit: the halves of the base are $4$ and $4$ (from $(0,0)$ to $(4,0)$ to $(8,0)$), and the halves of the slope are $\\sqrt{10} \\approx 3.1623$ and $\\sqrt{10} \\approx 3.1623$ (from $(0,0)$ to $(1,3)$ to $(2,6)$) — both midpoint claims verified.',
                'Hence the missing endpoints are $(8, 0)$ and $(0, 0)$: doubling the midpoint and subtracting the known endpoint undoes the average exactly.',
              ],
              answer: 'B = 2M − A = (8, 0) and A = 2N − C = (0, 0), with halves 4 and 4, and √10 ≈ 3.1623 and √10 ≈ 3.1623',
            },
            {
              q: 'The pinned trapezium has $A(0,0)$, $B(12,0)$, $C(9,4)$, $D(3,4)$. Compute the legs\u2019 midpoints $E$ and $F$, the midsegment length $EF$, and verify both the parallelism and the strict order fact.',
              solution: [
                'Sol. The legs are $AD$ (from $(0,0)$ to $(3,4)$) and $BC$ (from $(12,0)$ to $(9,4)$).',
                'Averages: $E = \\left(\\frac{0+3}{2},\\ \\frac{0+4}{2}\\right) = (1.5, 2)$ and $F = \\left(\\frac{12+9}{2},\\ \\frac{0+4}{2}\\right) = (10.5, 2)$.',
                'The $y$-coordinates agree ($2 = 2$), so $EF$ runs on the line $y = 2$, parallel to the horizontal bases; its length is $10.5 - 1.5 = 9$.',
                'Bases: $AB = 12$ and $DC = 9 - 3 = 6$; the average is $\\frac{1}{2}(12 + 6) = 9$ — $EF$ equals it exactly.',
                'Order fact: $6 < 9 < 12$ — the midsegment sits strictly between the bases, as an average must.',
              ],
              answer: 'E = (1.5, 2), F = (10.5, 2), EF = 9 = ½(12 + 6), with 6 < 9 < 12',
            },
            {
              q: 'Join the four side-midpoints of the pinned quadrilateral $A(0,0)$, $B(10,0)$, $C(8,6)$, $D(2,7)$, in order: $P$ on $AB$, $Q$ on $BC$, $R$ on $CD$, $S$ on $DA$. Compute all four, and close the parallelogram certificate by showing one pair of opposite sides equal AND parallel.',
              solution: [
                'Sol. Four averages, in order: $P = (5, 0)$, $Q = (9, 3)$, $R = (5, 6.5)$, $S = (1, 3.5)$.',
                'Vectors: $\\vec{PQ} = (9-5,\\ 3-0) = (4, 3)$ and $\\vec{SR} = (5-1,\\ 6.5-3.5) = (4, 3)$.',
                '$\\vec{PQ} = \\vec{SR}$: one pair of opposite sides equal and parallel — the parallelogram certificate closes.',
                'Cross-check the other pair: $\\vec{QR} = (5-9,\\ 6.5-3) = (−4, 3.5)$ and $\\vec{PS} = (1-5,\\ 3.5-0) = (−4, 3.5)$ — equal and parallel too.',
                'Hence $P(5,0)$, $Q(9,3)$, $R(5,6.5)$, $S(1,3.5)$ form the Varignon parallelogram of the pinned quadrilateral.',
              ],
              answer: 'P (5, 0), Q (9, 3), R (5, 6.5), S (1, 3.5), with PQ = SR = (4, 3) and QR = PS = (−4, 3.5)',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Apply the converse on the witness triangle: through $M(4,0)$, the midpoint of $AB$, draw the unique line parallel to $BC$ (direction $(−1,1)$). Intersect it with $AC$, whose points take the form $(2s, 6s)$, and show that the meeting parameter is $s = \\frac{1}{2}$ exactly. Name the meeting point.',
              solution: [
                'Sol. The line through $M(4,0)$ with direction $(−1,1)$ travels as $(4 - t,\\ t)$ — and it is unique, by uniqueness of parallels.',
                'Intersect with $AC$: set $4 - t = 2s$ and $t = 6s$.',
                'Substitute the second equation into the first: $4 - 6s = 2s$, so $8s = 4$ and $s = \\frac{1}{2}$ exactly — one solution, no approximation.',
                'The meeting point: $(2 \\cdot \\tfrac{1}{2},\\ 6 \\cdot \\tfrac{1}{2}) = (1, 3)$ — which is $N$, the midpoint of $AC$.',
                'Hence the converse delivers a midpoint without measuring: the parallel through $M(4,0)$ meets $AC$ at $(1,3)$, parameter exactly $\\frac{1}{2}$.',
              ],
              answer: 'the parallel through M (4, 0) meets AC at (1, 3) — the midpoint N — with parameter s = 1/2 exactly',
            },
            {
              q: 'Compute the diagonals of the pinned quadrilateral — $AC$ from $(0,0)$ to $(8,6)$ and $BD$ from $(10,0)$ to $(2,7)$ — and verify that the Varignon sides $\\vec{PQ} = (4,3)$ and $\\vec{QR} = (−4,3.5)$ are exactly half of them, as vectors and as lengths.',
              solution: [
                'Sol. $\\vec{AC} = (8, 6)$, so $|AC| = \\sqrt{64 + 36} = \\sqrt{100} = 10$. $\\vec{BD} = (2-10,\\ 7-0) = (−8, 7)$, so $|BD| = \\sqrt{64 + 49} = \\sqrt{113} \\approx 10.6301$.',
                'Half of $\\vec{AC}$: $\\frac{1}{2}(8, 6) = (4, 3) = \\vec{PQ}$ — exact, component for component.',
                'Half of $\\vec{BD}$: $\\frac{1}{2}(−8, 7) = (−4, 3.5) = \\vec{QR}$ — exact again.',
                'Lengths: $|PQ| = \\sqrt{16 + 9} = 5 = \\frac{1}{2} \\cdot 10$ exactly, and $|QR| = \\sqrt{16 + 12.25} = \\sqrt{28.25} \\approx 5.3151 = \\frac{1}{2} \\cdot 10.6301$.',
                'Hence each Varignon side is the halved diagonal: $PQ = 5 = \\frac{1}{2}AC$ and $QR \\approx 5.3151 = \\frac{1}{2}BD$.',
              ],
              answer: 'AC = 10 with PQ = 5 = AC/2; BD = √113 ≈ 10.6301 with QR ≈ 5.3151 = BD/2',
            },
            {
              q: 'Audit the half-area law by shoelace on the pinned quadrilateral: compute $area(ABCD)$ for $A(0,0)$, $B(10,0)$, $C(8,6)$, $D(2,7)$ and $area(PQRS)$ for its Varignon parallelogram $P(5,0)$, $Q(9,3)$, $R(5,6.5)$, $S(1,3.5)$, then compare the two areas.',
              solution: [
                'Sol. Shoelace on $ABCD$, vertices in order: cross-terms $0$, $10 \\times 6 - 8 \\times 0 = 60$, $8 \\times 7 - 2 \\times 6 = 44$, $0$; total $104$, so $area(ABCD) = \\frac{104}{2} = 52$.',
                'Shoelace on $PQRS$: cross-terms $5 \\times 3 - 9 \\times 0 = 15$, $9 \\times 6.5 - 5 \\times 3 = 43.5$, $5 \\times 3.5 - 1 \\times 6.5 = 11$, $1 \\times 0 - 5 \\times 3.5 = -17.5$; total $52$, so $area(PQRS) = \\frac{52}{2} = 26$.',
                'Compare: $26 = \\frac{52}{2}$ exactly — the ratio is $0.5000$ to four decimals.',
                'The ledger balances to the last decimal: the parallelogram holds half the area, and the four corner triangles hold the other half.',
                'Hence $area(ABCD) = 52$ and $area(PQRS) = 26 = \\frac{1}{2} \\times 52$ — the half-area law, audited by hand and witnessed by the solution figure.',
              ],
              answer: 'area(ABCD) = 52, area(PQRS) = 26 — exactly half, ratio 0.5000',
              figures: [
                {
                  caption: 'Solution figure — the Varignon half-area diagram for Exercise 8: the pinned quadrilateral ABCD (area 52) with the orange Varignon parallelogram PQRS (area 26) shaded inside it; the four corner triangles pair off inside PQRS and the ledger closes at 26 = 52/2 — the half-area law, drawn true to scale.',
                  svg: geo62VarignonHalf('Solution diagram: quadrilateral A (0, 0), B (10, 0), C (8, 6), D (2, 7) with area 52 and, shaded inside it, the orange Varignon parallelogram P (5, 0), Q (9, 3), R (5, 6.5), S (1, 3.5) with area 26, exactly half — the half-area law drawn true to scale.'),
                },
              ],
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'The pinned isosceles trapezium has $A(0,0)$, $B(10,0)$, $C(8,4)$, $D(2,4)$. Compute both legs and confirm the defining property; then confirm which pair of sides is parallel, and report the two bases.',
              solution: [
                'Sol. Leg $AD$: $\\sqrt{(2-0)^2 + (4-0)^2} = \\sqrt{4 + 16} = \\sqrt{20} \\approx 4.4721$.',
                'Leg $BC$: $\\sqrt{(8-10)^2 + (4-0)^2} = \\sqrt{4 + 16} = \\sqrt{20} \\approx 4.4721$ — equal to $AD$, as the name isosceles demands.',
                'Bases: $AB$ runs from $(0,0)$ to $(10,0)$ on the line $y = 0$, and $DC$ runs from $(2,4)$ to $(8,4)$ on the line $y = 4$ — both horizontal, hence parallel, with $AB = 10$ and $DC = 6$.',
                'The legs are not parallel ($AD$ has slope $2$, $BC$ has slope $-2$), so the parallel pair — the bases — is $AB$ and $DC$.',
                'Hence $AD = BC = \\sqrt{20} \\approx 4.4721$: isosceles, with bases $10$ and $6$.',
              ],
              answer: 'AD = BC = √20 ≈ 4.4721; the bases are AB = 10 and DC = 6',
            },
            {
              q: 'Extend-the-legs witness: the legs of a trapezium with top base $DC = 8$ and bottom base $AB = 14$ meet at the apex $O(0,0)$, with $D(−4,4)$, $C(4,4)$, $A(−7,7)$, $B(7,7)$. Compute the leg split $OD : DA$ and the base ratio, show the two agree through BPT, and finish with the midsegment length.',
              solution: [
                'Sol. Legs from the apex: $OD = \\sqrt{(−4)^2 + 4^2} = \\sqrt{32} = 4\\sqrt{2} \\approx 5.6569$ and $DA = \\sqrt{(−3)^2 + 3^2} = \\sqrt{18} = 3\\sqrt{2} \\approx 4.2426$, so $OD : DA = 4 : 3$.',
                'Base ratio: $DC : AB = 8 : 14 = 4 : 7$.',
                'BPT agreement: $OA = OD + DA = 4\\sqrt{2} + 3\\sqrt{2} = 7\\sqrt{2}$, so $OD : OA = 4\\sqrt{2} : 7\\sqrt{2} = 4 : 7$ — the same ratio the bases show, exactly as the Basic Proportionality Theorem demands.',
                'Consistency: $4 : 7$ shares the leg as $4 : (7 - 4) = 4 : 3$ — the split already computed.',
                'Midsegment: the legs\u2019 midpoints sit $4\\sqrt{2} + 1.5\\sqrt{2} = 5.5\\sqrt{2}$ from the apex, out of $7\\sqrt{2}$; similarity scales the bottom base by $\\frac{5.5}{7}$: $14 \\times \\frac{5.5}{7} = 11 = \\frac{1}{2}(8 + 14)$.',
                'Hence leg split $4 : 3$, base ratio $4 : 7$, midsegment $11$ — one proportion read three ways.',
              ],
              answer: 'OD : DA = 4 : 3 and base ratio 8 : 14 = 4 : 7, agreeing through BPT; midsegment EF = 11 = ½(8 + 14)',
            },
            {
              q: 'The round trip: on the pinned trapezium you are handed the midsegment $m = 9$ and the bottom base $AB = 12$, but the top base has been smudged out. Recover it from the midsegment law, verify the recovery by running the law forwards, and check the strict order fact.',
              solution: [
                'Sol. The midsegment law: $m = \\frac{1}{2}(b_1 + b_2)$; doubling both sides gives $b_1 + b_2 = 2m$.',
                'Recover the top base: $DC = 2m - AB = 2 \\times 9 - 12 = 18 - 12 = 6$.',
                'Run the law forwards to verify: $\\frac{1}{2}(12 + 6) = 9$ — back where the law started; the trip is closed.',
                'Order fact: $6 < 9 < 12$ — the recovered base is the short one, and the average sits strictly between the bases.',
                'Hence $DC = 6$: one base and the midsegment determine the other, $b_2 = 2m - b_1$, with no new measurement taken.',
              ],
              answer: 'DC = 2 × 9 − 12 = 6, verified forwards as ½(12 + 6) = 9, with 6 < 9 < 12',
              figures: [
                {
                  caption: 'Solution figure — the midsegment round-trip for Exercise 11: from m = 9 and AB = 12 the midsegment law runs backwards to DC = 2 × 9 − 12 = 6, and the order check 6 &lt; 9 &lt; 12 closes the trip on the pinned trapezium A (0, 0), B (12, 0), C (9, 4), D (3, 4).',
                  svg: geo62RoundTrip('Solution diagram: the trapezium A (0, 0), B (12, 0), C (9, 4), D (3, 4) with the orange midsegment EF = 9 joining the legs midpoints, bottom base AB = 12 and recovered top base DC = 2 times 9 minus 12 = 6, order check 6 &lt; 9 &lt; 12 captioned below.'),
                },
              ],
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'The exam corner\u2019s fourth fact: compute the midsegment of the pinned isosceles trapezium, whose bases are $10$ and $6$; give the midpoints $E$ and $F$, the height it runs at, and explain how the mirror line $x = 5$ treats it.',
              solution: [
                'Sol. Midsegment law: $m = \\frac{1}{2}(10 + 6) = 8$.',
                'Midpoints: $E = \\left(\\frac{0+2}{2},\\ \\frac{0+4}{2}\\right) = (1, 2)$ and $F = \\left(\\frac{10+8}{2},\\ \\frac{0+4}{2}\\right) = (9, 2)$.',
                'Both sit at height $y = 2$, halfway up legs that climb from $y = 0$ to $y = 4$ — so the midsegment runs parallel to the bases at height $2$, and indeed $9 - 1 = 8$.',
                'The mirror $x = 5$ bisects it: the midpoint of $EF$ is $(5, 2)$, which lies on the mirror, and reflection swaps $E(1, 2)$ with $F(9, 2)$.',
                'Hence $m = \\frac{1}{2}(10 + 6) = 8$, running at height $2$, cut exactly in two by the mirror $x = 5$.',
              ],
              answer: 'm = ½(10 + 6) = 8, running at height y = 2, bisected by the mirror x = 5',
            },
            {
              q: 'Two routes to one verdict on the pinned isosceles trapezium $A(0,0)$, $B(10,0)$, $C(8,4)$, $D(2,4)$: compute both diagonals by the distance formula, and then prove $AC = BD$ again by the SAS chase through triangles $ABD$ and $BAC$ — common side, equal legs $\\sqrt{20}$, equal base angles $\\arctan(4/2) = 63.4349^\\circ$.',
              solution: [
                'Sol. Route one, coordinates: $AC = \\sqrt{(8-0)^2 + (4-0)^2} = \\sqrt{64 + 16} = \\sqrt{80} \\approx 8.9443$.',
                '$BD = \\sqrt{(2-10)^2 + (4-0)^2} = \\sqrt{64 + 16} = \\sqrt{80} \\approx 8.9443$ — the same value from the other corner.',
                'Route two, congruence: triangles $ABD$ and $BAC$ share side $AB = 10$; the legs $AD = BC = \\sqrt{20} \\approx 4.4721$ are equal; and the included base angles are equal, $\\angle DAB = \\angle CBA = \\arctan(4/2) = 63.4349^\\circ$.',
                'SAS closes $\\triangle ABD \\cong \\triangle BAC$, so the third sides must match: $BD = AC = \\sqrt{80}$ — the congruence route agrees with the coordinate route to the last digit.',
                'Hence $AC = BD = \\sqrt{80} \\approx 8.9443$ two independent ways: computation and congruence, one verdict.',
              ],
              answer: 'AC = BD = √80 ≈ 8.9443 by both routes — the distance formula and the SAS chase',
              figures: [
                {
                  caption: 'Solution figure — the isosceles diagonal check for Exercise 13: both diagonals of A (0, 0), B (10, 0), C (8, 4), D (2, 4) computed as √80 ≈ 8.9443, with the mirror-driven SAS chase returning the same verdict — two routes, one value.',
                  svg: geo62IsoDiagCheck('Solution diagram: the isosceles trapezium A (0, 0), B (10, 0), C (8, 4), D (2, 4) with diagonal AC in amber and diagonal BD in teal, both measuring root 80 = 8.9443, and a check panel concluding both are equal through the mirror and the SAS chase.'),
                },
              ],
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Prove the mirror claim on the pinned witness: with $A(0,0)$, $B(10,0)$, $C(8,4)$, $D(2,4)$ and $AD = BC = \\sqrt{20}$, show that the line $x = 5$ — the perpendicular bisector of both bases — reflects $A$ onto $B$ and $D$ onto $C$, and conclude that the base angles at $A$ and $B$ are equal, each $\\arctan(4/2) = 63.4349^\\circ$.',
              solution: [
                'Sol. The bases lie on $y = 0$ and $y = 4$ with midpoints $(5, 0)$ and $(5, 4)$; the line through them, $x = 5$, is perpendicular to both horizontal bases — the perpendicular bisector of each.',
                'Reflection in $x = 5$ is the map $(x, y) \\mapsto (10 - x,\\ y)$: same height, mirrored across.',
                'Apply the map: $A(0,0) \\mapsto (10, 0) = B$ and $D(2,4) \\mapsto (8, 4) = C$ — vertex for vertex, the trapezium folds onto itself.',
                'Reflection preserves distance, so the legs map onto each other: $|AD| = |BC| = \\sqrt{20} \\approx 4.4721$ — the equal-legs property is the mirror\u2019s doing.',
                'Reflection preserves angles, so the angle $AD$ makes with the base at $A$ lands exactly on the angle $BC$ makes at $B$: both measure $\\arctan(4/2) = 63.4349^\\circ$ — equal base angles, mirror-guaranteed.',
                'Hence $x = 5$ is a genuine mirror: $A$ to $B$, $D$ to $C$, legs $\\sqrt{20}$ kept, base angles $63.4349^\\circ$ equal.',
              ],
              answer: 'x = 5 reflects A (0, 0) to B (10, 0) and D (2, 4) to C (8, 4); legs √20 kept; base angles 63.4349° equal',
            },
            {
              q: 'The converse chase the exam corner promised: a trapezium has $A(0,0)$, $B(10,0)$, top base $DC = 6$ on the line $y = 4$ with $D(d,4)$ and $C(d+6,4)$, and EQUAL diagonals $AC = BD = \\sqrt{80} \\approx 8.9443$. Determine $d$, prove the legs are equal, and name the trapezium you land on.',
              solution: [
                'Sol. Compute both diagonals from the unknown $d$: $AC^2 = (d + 6)^2 + 16$ (from $(0,0)$ to $(d+6, 4)$).',
                '$BD^2 = (10 - d)^2 + 16$ (from $B(10,0)$ to $D(d, 4)$).',
                'Equal diagonals: $(d + 6)^2 + 16 = (10 - d)^2 + 16$, so $(d + 6)^2 = (10 - d)^2$.',
                'Expand and cancel $d^2$: $12d + 36 = 100 - 20d$, so $32d = 64$ and $d = 2$ — a unique solution.',
                'Then $D = (2, 4)$, $C = (8, 4)$, and the legs: $AD = \\sqrt{2^2 + 4^2} = \\sqrt{20} \\approx 4.4721$ and $BC = \\sqrt{(8-10)^2 + 4^2} = \\sqrt{20} \\approx 4.4721$ — equal.',
                'Hence equal diagonals forced $d = 2$ and the pinned isosceles trapezium itself: the converse holds, $AC = BD$ gives $AD = BC = \\sqrt{20}$.',
              ],
              answer: 'd = 2, giving D (2, 4) and C (8, 4) with AD = BC = √20 ≈ 4.4721 — the trapezium is isosceles',
            },
          ],
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* 10. self-check quiz (key [0,3,1,4,2] — PINNED)                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'The midpoint of the segment from $P(x_1, y_1)$ to $Q(x_2, y_2)$ is best computed as —',
          options: [
            'the average of the endpoints, coordinate by coordinate: $\\left(\\frac{x_1+x_2}{2}, \\frac{y_1+y_2}{2}\\right)$ — the law that produced M (4, 0) and N (1, 3) on the witness triangle',
            'the point where the segment crosses the line y = x',
            'the point two-fifths of the way from P to Q, by the BPT ratio',
            'the foot of the perpendicular from the origin to the segment',
          ],
          answer: 0,
          explain: 'The midpoint is the average: add the coordinates, halve the sums — that is the whole definition, and it is exactly what produced $M = (4,0)$ and $N = (1,3)$ on the witness triangle. Option (b) invents a line the segment need not cross at all. Option (c) misremembers BPT, which governs parallel cut-offs, not midpoints — and the ratio is wrong besides. Option (d) describes a perpendicular foot, which in general is nowhere near the midpoint (only on segments symmetric about the origin). Every result in this lesson — the theorem, its converse, Varignon, the trapezium average — is built from this averaging operation.',
        },
        {
          q: 'In triangle $ABC$, $M$ and $N$ are the midpoints of $AB$ and $AC$. The segment $MN$ is —',
          options: [
            'equal to BC and parallel to it',
            'perpendicular to BC and half its length',
            'half of BC but generally NOT parallel to it',
            'parallel to BC and exactly half its length — the witness runs MN = (−3, 3) against BC = (−6, 6), lengths 3√2 ≈ 4.2426 against 6√2 ≈ 8.4853',
          ],
          answer: 3,
          explain: 'The midpoint theorem delivers BOTH properties together: $MN \\parallel BC$ and $MN = \\frac{1}{2}BC$ — on the witness, $(−3,3)$ against $(−6,6) = 2 \\times (−3,3)$, so the directions agree and the lengths stand at $3\\sqrt{2} \\approx 4.2426$ vs $6\\sqrt{2} \\approx 8.4853$. Option (a) gets the parallelism but forgets the halving. Option (b) invents perpendicularity from nowhere. Option (c) is the classic half-truth: from a numeric accident on one diagram students infer the directions differ — but the cross product $\\vec{MN} \\times \\vec{BC} = 0$ exactly, always.',
        },
        {
          q: 'Through the midpoint $M$ of $AB$, a line is drawn parallel to side $BC$; it meets $AC$ at a point $X$. Then —',
          options: [
            'X depends on the triangle\u2019s shape and generally is not special',
            'X is exactly the midpoint of AC: the meeting parameter is t = 1/2 — the converse, forced by uniqueness of parallels',
            'X coincides with C',
            'X lies twice as far from A as N does',
          ],
          answer: 1,
          explain: 'The converse of the midpoint theorem: through a midpoint, the parallel to one side bisects the third. On the witness the forced line through $M(4,0)$ with $BC$’s direction meets $AC$ at parameter $s = \\frac{1}{2}$ EXACTLY — the point $(1,3)$, which is $N$. Option (a) is refuted by the computation: $8s = 4$ has the unique solution $s = \\frac{1}{2}$, no shape-dependence. Option (c) would need the parallel to pass through $C$ — it cannot, since it runs parallel to $BC$ through a point off that line. Option (d) scrambles the theorem and its converse. The engine of the proof is uniqueness of parallels: exactly one line through $M$ is parallel to $BC$, so its meeting point is not a choice.',
        },
        {
          q: 'The midsegment of a trapezium joins the legs\u2019 midpoints. Its length is —',
          options: [
            'the difference of the bases, b₁ − b₂',
            'the longer base, b₁',
            'the geometric mean of the bases, √(b₁ · b₂)',
            'half the shorter base',
            'half the SUM of the bases: m = ½(b₁ + b₂) — the average: EF = ½(12 + 6) = 9 on the pinned trapezium, with 6 < 9 < 12',
          ],
          answer: 4,
          explain: 'The trapezium midsegment law: $m = \\frac{1}{2}(b_1 + b_2)$ — the arithmetic average, witnessed at $EF = 9 = \\frac{1}{2}(12+6)$, running parallel to both bases and strictly between them: $6 < 9 < 12$. Option (a) computes $6$ — that is the short base here, not the midsegment. Option (b) collapses the trapezium into its own base. Option (c) gives $\\sqrt{72} \\approx 8.4853$ — close on THIS witness (a numerical coincidence engineered to trap calculators), but not the law, and exactly wrong on other trapeziums. Option (d) halves the wrong quantity. The formula is an average, proved by coordinates ($EF = \\frac{b+c-d}{2}$) and by extending the legs into similar triangles (ratios 4 : 7 and 4 : 3).',
        },
        {
          q: 'Joining the midpoints of the four sides of ANY quadrilateral, in order, produces —',
          options: [
            'a quadrilateral similar to the original',
            'a trapezium, always',
            'Varignon\u2019s parallelogram — sides half the diagonals, area exactly half the host: 26 inside 52 on the pinned quadrilateral',
            'a rectangle, always',
          ],
          answer: 2,
          explain: 'Varignon\u2019s theorem: the four side-midpoints of ANY quadrilateral form a parallelogram, by two applications of the midpoint theorem ($PQ = SR = \\frac{1}{2}AC$ from the $AC$ triangles, $QR = PS = \\frac{1}{2}BD$ from the $BD$ triangles). On the pinned quadrilateral the area audit gives $52$ outside, $26$ inside — the half-area law, exact. Option (a) invents similarity, which would need equal ANGLES — the host\u2019s angles generally change. Option (b) is falsified by the pinned witness itself: $\\vec{PQ} = (4,3)$ and $\\vec{QR} = (−4, 3.5)$ are not parallel. Option (d) needs perpendicular host diagonals — true only for the special subfamily. The theorem needs NO hypothesis on the quadrilateral: convex or not, special or not.',
        },
      ],
    },

/* -- APPEND TAIL (sections land above this line) -- */
  ],
}

/* ================================================================== */
/* lesson 6.3 — from docs/research/geo-ch06-wip/part-geo603.ts              */
/* ================================================================== */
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
  `<text x="${x}" y="${y}" font-family="${f63}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${s}</text>`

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
  parts.push(geo63Txt(748, 196, '✕', 14.5, c63.red, 'middle', '700'))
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
  parts.push(geo63Txt(v[0][0], v[0][1] - 26, 'V0', 12, c63.ink, 'middle', '700'))
  parts.push(geo63Txt(v[1][0] + 32, v[1][1] - 2, 'V1', 12, c63.ink, 'middle', '700'))
  parts.push(geo63Txt(v[2][0] - 24, v[2][1] + 32, 'V2', 12, c63.ink, 'middle', '700'))
  parts.push(geo63Txt(v[3][0] - 24, v[3][1] + 24, 'V3', 12, c63.ink, 'middle', '700'))
  parts.push(geo63Txt(v[4][0] - 32, v[4][1] - 2, 'V4', 12, c63.ink, 'middle', '700'))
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
  parts.push(geo63Txt(270.7, 41.9, '120°', 11.5, c63.ink, 'end', '600'))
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
  const notes: Array<[string, number, string, string]> = [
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
      kind: 'para',
      text: 'Before any law can be proved, the census needs one piece of counting discipline, and it is worth doing by hand exactly once. Walk the boundary of any polygon and keep three tallies: corners passed, sides walked, angles turned through inside. The tallies come home equal — every side ends at a vertex, every vertex joins exactly two sides, and the closed chain forbids loose ends — so an $n$-gon owns $n$ vertices, $n$ sides and $n$ interior angles, one of each per corner. That equality is why a single letter $n$ carries the whole census: the name, the fan’s triangle count $n - 2$, the handshake pool $C(n, 2)$ and the diagonal law all read off one number. It also explains why the census never runs out of work: name any $n$ from 3 upward and the charter admits the shape, even when no classical name does — the 11-gon in Figure F2 wears its count because honesty beats etymology.',
    },
    {
      kind: 'para',
      text: 'The charter is deliberately thin, and the thinness is the generality. It promises straight sides, closure and no self-crossing — nothing about side lengths (equal or not), nothing about angles (equal or not), nothing about fatness (convex or not). Every special case therefore has to be earned by a separate hypothesis: the parallelogram family of Lesson 6.1 earned its structure from parallel sides; the regular polygons of Section 6 will earn theirs from equal sides and equal angles; the dart earned nothing and stays in the zoo as the honest counterexample. But the two big laws ahead — the interior sum and the exterior sum — need no further licence at all: they hold for every simple polygon the charter admits, fat or pinched, regular or wild. When an exam problem says only “pentagon”, the safe reading is the charter’s: five straight sides, closed, simple — and every law that demands no extra hypothesis applies as it stands.',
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
      kind: 'para',
      text: 'Nothing in the test is too deep to compute by hand, so compute it once. On the dart, the side vectors in walk order run $AB = (4, 0)$, $BC = (-3, 1)$, $CD = (-1, 3)$, $DA = (0, -4)$, and the cross product of consecutive vectors $u \\times v$ reads $u_1 v_2 - u_2 v_1$ — the signed area of the parallelogram they span: positive for a left steer, negative for a right. At $A$: $(0, -4)$ against $(4, 0)$ gives $0 \\cdot 0 - (-4) \\cdot 4 = +16$. At $B$: $(4, 0)$ against $(-3, 1)$ gives $4 \\cdot 1 - 0 \\cdot (-3) = +4$. At $C$: $(-3, 1)$ against $(-1, 3)$ gives $-9 + 1 = -8$ — the right steer, precisely at the reflex corner. At $D$: $(-1, 3)$ against $(0, -4)$ gives $+4$. One negative among four: concave, and the negative sits exactly where the notch is. The square runs the same audit and reads $+16$ at every corner — $(4, 0)$ against $(0, 4)$ gives $16$, and its three siblings repeat the value — no right steer anywhere, so both diagonals stay inside and the verdict is convex. Four small multiplications per polygon, and they never disagree with the diagonal test: one negative cross, one escaped diagonal, one reflex angle — three readings of a single fact.',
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
      caption: 'The interior angle sum census, n = 3..12 — the formula column and the measured column (coordinate polygons, angles read vertex by vertex) agree within 10⁻⁶; the diagonal census n(n − 3)/2 rides alongside (derived in Section 5) so the two laws share one grid, as in Figure F7',
      head: ['n-gon', 'Sides n', 'Sum (n − 2) × 180°', 'Measured sum', 'Per-side growth', 'Diagonals n(n − 3)/2'],
      rows: [
        ['triangle', '3', '$180^\\circ$', '$180^\\circ$', '—', '0'],
        ['quadrilateral', '4', '$360^\\circ$', '$360^\\circ$', '+$180^\\circ$', '2'],
        ['pentagon', '5', '$540^\\circ$', '$540^\\circ$', '+$180^\\circ$', '5'],
        ['hexagon', '6', '$720^\\circ$', '$720^\\circ$', '+$180^\\circ$', '9'],
        ['heptagon', '7', '$900^\\circ$', '$900^\\circ$', '+$180^\\circ$', '14'],
        ['octagon', '8', '$1080^\\circ$', '$1080^\\circ$', '+$180^\\circ$', '20'],
        ['nonagon', '9', '$1260^\\circ$', '$1260^\\circ$', '+$180^\\circ$', '27'],
        ['decagon', '10', '$1440^\\circ$', '$1440^\\circ$', '+$180^\\circ$', '35'],
        ['11-gon', '11', '$1620^\\circ$', '$1620^\\circ$', '+$180^\\circ$', '44'],
        ['dodecagon', '12', '$1800^\\circ$', '$1800^\\circ$', '+$180^\\circ$', '54'],
      ],
    },
    {
      kind: 'para',
      text: 'Read the table as an arithmetic progression, because that is what the proof makes it: every side you add comes with exactly one new vertex and exactly one new fan triangle, so the sum grows by a flat $180^\\circ$ per side. Two rows deserve a second look. The triangle row is the seed — $n=3$ gives $1 \\times 180^\\circ$, the FM 8.4 fact itself, and the formula correctly refuses to predict anything below it. The quadrilateral row is $360^\\circ$, which Lesson 6.1 spent a whole lesson using: every parallelogram’s opposite angles were supplementary because the four-angle ledger totals $360^\\circ$, and — as the dart in Section 2 just demonstrated — the row holds for concave quadrilaterals too. From here the census is mechanical: pentagon $540^\\circ$, hexagon $720^\\circ$, on up to the dodecagon’s $1800^\\circ$; and the solve-back direction (a given angle sum, find n) is Exercise work this chapter closes with.',
    },
    {
      kind: 'para',
      text: 'The table also runs backwards, and the backward direction is its own solve-back family: given the SUM, find $n$. Set $(n-2) \\times 180^\\circ$ equal to the printed total and divide. A polygon whose interior angles total $2340^\\circ$ gives $n - 2 = 2340/180 = 13$, so $n = 15$ — the 15-gon of Example 1 below, where the fan is counted out triangle by triangle. A polygon summing $1080^\\circ$ gives $n - 2 = 6$: the octagon. The guard that keeps the family honest: divide first and require a whole number — a total like $2000^\\circ$ gives $2000/180 \\approx 11.11$, not a whole fan count, so NO polygon has interior sum $2000^\\circ$; the legal sums are exactly the multiples of $180^\\circ$ from $180^\\circ$ upward. Every angle-sum question is therefore a two-step read: is the given total a legal census row at all, and if so, which $n$ owns it.',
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
          explanation: 'The turns add exactly because heading is a running quantity: after vertex k the walker faces the initial direction plus $E_1 + \\cdots + E_k$. For a convex polygon every turn has the same sign; for a concave one (the dart) the reflex vertex contributes a NEGATIVE turn — the walker steers the other way — and the algebra keeps going.',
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
      text: 'Marking exterior angles on paper deserves its own minute, because the exam diagram is where the convention lives or dies. To construct the walker’s turn at a vertex: extend the INCOMING side past the vertex, in the direction of travel, and measure from that extension to the outgoing side — the angle between extension and new side is the exterior angle, one per vertex, sitting outside the polygon on the walker’s side, except at a reflex vertex where the arc bends the other way: the signed, negative turn the dart executed at C. The vertical twin (extend the OUTGOING side instead) is congruent — vertical angles are equal — so the SIZE reads the same either way on a convex polygon; what changes is which arc you draw. The discipline is to mark exactly one arc per vertex, all taken on the same walk side, and those marked angles are the $360^\\circ$ the walker executes. Mark both twins at even one vertex and the ledger double-counts; mark arcs on opposite sides at different vertices and the signs tangle. The safest habit: draw the walk arrows first, let the extensions follow the arrows, then the arcs — the finished picture is the walking proof, already drawn.',
    },
    {
      kind: 'para',
      text: 'The walking law is the strongest SOLVE-BACK engine in the chapter, because the exterior angle is the quantity that knows n directly. For a REGULAR n-gon the n turns are equal, so each is $360^\\circ/n$ — an exterior angle of $30^\\circ$ forces $n = 360/30 = 12$, the dodecagon; $45^\\circ$ gives the octagon ($n = 8$); $22.5^\\circ$ gives $n = 16$. Through the supplementary pairing the interior version runs the same engine: a regular interior angle $I$ gives exterior $180^\\circ - I$, hence $n = 360/(180^\\circ - I)$. The pinned solve-backs: interior $144^\\circ$ → exterior $36^\\circ$ → $n = 10$; interior $150^\\circ$ → $n = 12$; interior $140^\\circ$ → $n = 9$; interior $165^\\circ$ → exterior $15^\\circ$ → $n = 24$. Every one of these is re-derived in the engine before it prints here, and Exercises 7, 9 and 11 drill the interior reflex while 8 and 13 drill the exterior one until each is one-line arithmetic.',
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
      kind: 'para',
      text: 'Run the analogy once, fully concrete. Seat eight people around an octagonal table and shake every pair exactly once: $C(8, 2) = 8 \\times 7/2 = 28$ handshakes. Split the pool by neighbourhood. Each person shakes exactly two seat-neighbours, and walking the table counts eight neighbour-pairs — the octagon’s sides. Every other handshake joins people separated by at least one seat — the across-the-table and skip-one pairs — and those are the diagonals: $28 - 8 = 20$, the octagon’s pinned count, drawn in full in Figure F6. The same audit on ten seats gives $C(10, 2) = 45 = 10 + 35$, the decagon split that Exercise 6 verifies line by line. The picture explains the formula’s shape and not merely its value: $C(n, 2)$ counts every pair of vertices exactly once, so the halving is built in before the subtraction ever starts, and subtracting $n$ removes exactly the neighbour-pairs. Two independent tallies, one agreement — that is what makes double counting trustworthy rather than lucky.',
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
      kind: 'para',
      text: 'The diagonal law also runs backwards, and the back-solve is a genuinely different family from the angle solve-backs: the halving makes it quadratic. Given $54$ diagonals, the law reads $n(n-3)/2 = 54$, so $n^2 - 3n - 108 = 0$. The discriminant is $9 + 432 = 441 = 21^2$, and the roots are $(3 \\pm 21)/2$: $n = 12$ or $n = -9$. The charter refuses the negative root outright — a polygon has at least 3 sides — so the answer is the dodecagon, and substitution confirms it: $12 \\times 9/2 = 54$. The same machine at the larger witness: $252$ diagonals gives $n^2 - 3n - 504 = 0$, discriminant $9 + 2016 = 2025 = 45^2$, roots $24$ and $-21$, hence the 24-gon — the same polygon Exercise 11 reaches from an interior angle of $165^\\circ$, arriving by a different door. Notice what the quadratic shape buys and costs: diagonal counts grow roughly as $n^2/2$, twice as fast as the angle sums’ steady $180^\\circ$ per side, which is why the diagonal back-solve needs the quadratic formula while the sum back-solve needs only a division.',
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
      text: 'Read the exterior column of the census as a budget, because that is what the walking law makes it: every regular polygon spends the same total — one full turn, $360^\\circ$ — on its exterior angles, and the per-vertex share shrinks as more vertices line up for the money. Triangle: $120^\\circ$ each, three turns of a third of a circle. Square: $90^\\circ$. Pentagon $72^\\circ$, hexagon $60^\\circ$, octagon $45^\\circ$, nonagon $40^\\circ$, decagon $36^\\circ$, dodecagon $30^\\circ$. The interior column climbs by exactly what the exterior column loses — supplementary in every row, the pair pinned to $180^\\circ$ — so the two columns are one story told twice: the more sides a regular polygon has, the less steering each corner needs and the straighter each corner looks. That is the ladder of Figure F10 seen from the walking side, and it is why the exterior angle, not the interior, is the exam’s key to $n$: one division into the fixed $360^\\circ$ budget names the polygon.',
    },
    {
      kind: 'para',
      text: 'Two rows of the table wear decimals, and they deserve their own honesty note. The heptagon’s interior angle is $180 \\times 5/7 = 128.5714\\ldots^\\circ$, printed $128.6^\\circ$, with exterior $360/7 = 51.4285\\ldots^\\circ$, printed $51.4^\\circ$; the 11-gon’s is $147.2727\\ldots^\\circ$, printed $147.3^\\circ$, with exterior $32.7272\\ldots^\\circ$, printed $32.7^\\circ$. The decimals are not rounding errors — 7 and 11 simply do not divide $360^\\circ$ or the angle sums evenly, and the census prints what the arithmetic delivers. The pairing still closes exactly: per-angle, $900/7 + 360/7 = 1260/7 = 180^\\circ$ before printing, and $1620/11 + 360/11 = 1980/11 = 180^\\circ$ exactly, as the engine verifies at full precision on every row, rounding only at the display. The exam discipline follows: work with the exact fraction or the full decimal and round once, at the end — a heptagon angle quoted as $128.6^\\circ$ and then re-multiplied by 7 drifts off the true $900^\\circ$ by $0.2^\\circ$, which is the rounding misbehaving, never the law.',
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
      text: 'The census also explains the tiling facts that Figure F8 sets up. At a vertex of a tiling, the meeting angles must fill $360^\\circ$ exactly. Squares manage it: four corners of $90^\\circ$ make $4 \\times 90^\\circ = 360^\\circ$, which is the grid. Hexagons manage it too: three interior angles of $120^\\circ$ make $3 \\times 120^\\circ = 360^\\circ$ — which is why the honeycomb is hexagonal and why the six-equilateral-triangles picture matters beyond one polygon. Regular pentagons fail the same test: three corners of $108^\\circ$ make $324^\\circ$, leaving a $36^\\circ$ gap, and a fourth corner overshoots to $432^\\circ$ — the regular pentagon cannot tile the plane by angle arithmetic alone. That is exactly how the census was meant to be used: compute the angles, compare the combinations with $360^\\circ$, and let the verdict fall where the arithmetic puts it.',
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
      text: 'One habit runs through every section of this lesson and is worth carrying out of it: each law was confirmed by two independent routes before it was trusted. The angle sums were computed by the formula AND measured from coordinates; the diagonal counts were fanned AND handshaken; the exterior walks were taken on every regular witness, on a scalene pentagon AND on the dart; the solve-backs were divided AND multiplied back into the ledger. The habit scales down to exam size: answer by the fastest route, then confirm by a second — the interior ledger against the exterior pairing, the count against the handshake pool, the solve-back against substitution. When the two routes agree, the answer is not merely written, it is witnessed; when they disagree, one of them is wrong, and the disagreement surfaced at your desk rather than at the examiner’s. Chapter 7 will ask for the same double reading on every circle fact, beginning with the chord that the diagonals of this lesson were always becoming.',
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
    { kind: 'heading', text: 'Graded exercises: the census drilled' },
    {
      kind: 'exercises',
      title: 'Exercises — the polygon census, drilled end to end',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Name the polygons with 5, 8 and 10 sides, and state each one’s interior angle sum.',
              solution: [
                'Sol. The naming census reads off the names: five sides → a pentagon, eight → an octagon, ten → a decagon.',
                'Take each sum from the fan law $(n-2) \\times 180^\\circ$: the pentagon fans into $5 - 2 = 3$ triangles, so $3 \\times 180^\\circ = 540^\\circ$.',
                'The octagon: $8 - 2 = 6$ triangles → $6 \\times 180^\\circ = 1080^\\circ$.',
                'The decagon: $10 - 2 = 8$ triangles → $8 \\times 180^\\circ = 1440^\\circ$.',
                'Hence pentagon $540^\\circ$, octagon $1080^\\circ$, decagon $1440^\\circ$.',
              ],
              answer: 'pentagon $540^\\circ$; octagon $1080^\\circ$; decagon $1440^\\circ$',
            },
            {
              q: 'Three angles of a quadrilateral measure $85^\\circ$, $110^\\circ$ and $95^\\circ$. Find the fourth angle, and state why the same answer would hold for a concave quadrilateral.',
              solution: [
                'Sol. Split the quadrilateral ledger: every simple quadrilateral’s interior angles total $360^\\circ$.',
                'Take the three given angles together: $85 + 110 + 95 = 290^\\circ$.',
                'So the fourth angle is $360 - 290 = 70^\\circ$.',
                'Check by re-adding: $290 + 70 = 360$ — the ledger closes.',
                'Why the same answer for a concave quadrilateral: the sum law is stronger than convexity — the dart posts $90^\\circ + 18.4349^\\circ + 233.1301^\\circ + 18.4349^\\circ = 360^\\circ$ with a reflex angle in the middle, so a concave quadrilateral’s ledger totals $360^\\circ$ the same way.',
                'Hence the fourth angle is $70^\\circ$, convex or concave alike.',
              ],
              answer: 'the fourth angle is $70^\\circ$, convex or concave alike',
            },
            {
              q: 'Four angles of a pentagon measure $100^\\circ$, $110^\\circ$, $120^\\circ$ and $130^\\circ$. Find the fifth angle.',
              solution: [
                'Sol. Split the pentagon ledger: $(5-2) \\times 180^\\circ = 540^\\circ$.',
                'Take the four given angles together: $100 + 110 + 120 + 130 = 460^\\circ$.',
                'So the fifth angle is $540 - 460 = 80^\\circ$.',
                'Check: $460 + 80 = 540$ — the ledger closes, and the engine confirms the same subtraction on the coordinate pentagon.',
                'Hence the fifth angle measures $80^\\circ$.',
              ],
              answer: 'the fifth angle is $80^\\circ$',
              figures: [
                {
                  caption: 'The missing-angle engine for Exercise 3: the pentagon’s ledger reads 540°, the four given angles total 460°, so the fifth vertex carries 540 − 460 = 80°.',
                  svg: geo63SolMissing('A pentagon with four interior angles labelled 100 degrees, 110 degrees, 120 degrees and 130 degrees, the fifth vertex marked with a question mark, and the margin reading 540 minus 460 equals 80 degrees.'),
                },
              ],
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Walking a pentagon, four of the exterior turns read $70^\\circ$, $80^\\circ$, $90^\\circ$ and $60^\\circ$. Find the fifth turn, and give the interior angle at that vertex.',
              solution: [
                'Sol. Split the walking ledger: one exterior angle per vertex, and the five turns total $360^\\circ$.',
                'Take the four given turns together: $70 + 80 + 90 + 60 = 300^\\circ$.',
                'So the fifth turn is $360 - 300 = 60^\\circ$.',
                'The interior partner at that vertex: $180 - 60 = 120^\\circ$ (the supplementary pairing on the extended side).',
                'Hence the fifth exterior turn is $60^\\circ$ and the interior angle there is $120^\\circ$.',
              ],
              answer: 'the fifth exterior turn is $60^\\circ$; the interior angle there is $120^\\circ$',
            },
            {
              q: 'Count the diagonals of a hexagon two independent ways — by the fan ($n - 3$ per vertex, halved for two ends) and by the handshake check — and confirm the two counts agree.',
              solution: [
                'Sol. Fan route: from one vertex of a hexagon, a diagonal skips the vertex itself and its two neighbours, giving $6 - 3 = 3$ partners.',
                'Six vertices fan $6 \\times 3 = 18$ line-ends, and every diagonal owns two ends: $18/2 = 9$ diagonals.',
                'Handshake route: $C(6, 2) = 15$ vertex-pairs, of which 6 are the hexagon’s sides, leaving $15 - 6 = 9$ diagonals.',
                'The two routes agree — the double count was honest.',
                'Hence a hexagon has 9 diagonals.',
              ],
              answer: '9 diagonals — fan $18/2$ and handshake $15 - 6$ agree',
            },
            {
              q: 'Verify by two independent routes that a decagon has 35 diagonals, and close the audit with the handshake identity.',
              solution: [
                'Sol. Fan route: from one vertex of a decagon, $10 - 3 = 7$ fan lines run to non-adjacent vertices.',
                'Ten vertices fan $10 \\times 7 = 70$ ends; each diagonal owns two ends, so the count is $70/2 = 35$.',
                'Handshake route: $C(10, 2) = 45$ vertex-pairs; 10 of them are the decagon’s sides; diagonals $45 - 10 = 35$.',
                'The routes agree, and the identity closes the audit: $45 = 10 + 35$ — every pair of vertices is either a side or a diagonal, never both.',
                'Hence a decagon has 35 diagonals, witnessed two ways.',
              ],
              answer: '35 diagonals by both routes; the handshake identity closes at $45 = 10 + 35$',
              figures: [
                {
                  caption: 'The decagon diagonal check for Exercise 6: one vertex fans to 7 partners, 10 vertices give 70 ends, halved to 35 diagonals — and the handshake audit closes at 45 = 10 sides + 35 diagonals.',
                  svg: geo63SolDiag('A regular decagon with the seven fan diagonals from the top vertex drawn in amber, and margin notes reading 10 vertices times 7 fan lines equals 70 ends, halved to 35 diagonals, with the handshake check 45 equals 10 plus 35.'),
                },
              ],
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'A regular polygon has interior angle $144^\\circ$. Solve back for $n$, then finish the census: exterior angle, interior sum, symmetry order and angle.',
              solution: [
                'Sol. Split the supplementary pairing first: the exterior angle is $180 - 144 = 36^\\circ$.',
                'Now the walking law names $n$: each exterior angle of a regular n-gon is $360^\\circ/n$, so $n = 360/36 = 10$ — a decagon.',
                'Check the interior ledger: $10 \\times 144 = 1440$ and $(10-2) \\times 180^\\circ = 1440^\\circ$ — the two routes agree.',
                'Finish the census: symmetry order 10, turn $360/10 = 36^\\circ$ — the exterior angle worn as a rotation.',
                'Hence $n = 10$: exterior $36^\\circ$, interior sum $1440^\\circ$, symmetry order 10 at $36^\\circ$.',
              ],
              answer: '$n = 10$ (a decagon); exterior $36^\\circ$; interior sum $1440^\\circ$; symmetry order 10 at $36^\\circ$',
              figures: [
                {
                  caption: 'The 144° solve-back for Exercise 7: exterior = 180 − 144 = 36°, then n = 360/36 = 10 — a decagon, whose ledger 10 × 144° = 1440° closes the check.',
                  svg: geo63Sol144('A regular decagon with the interior angle 144 degrees and the exterior turn 36 degrees marked at one vertex, and margin notes reading exterior 180 minus 144 equals 36 degrees and n equals 360 divided by 36 equals 10.'),
                },
              ],
            },
            {
              q: 'A regular polygon has exterior angle $45^\\circ$. Identify the polygon and compute its interior angle, interior sum and diagonal count.',
              solution: [
                'Sol. The walking law divides the full turn: $n = 360/45 = 8$ — the octagon.',
                'The interior partner: $180 - 45 = 135^\\circ$.',
                'The interior ledger: $8 \\times 135 = 1080$, and the fan law agrees: $(8-2) \\times 180^\\circ = 1080^\\circ$.',
                'The diagonal count: $8 \\times 5/2 = 20$ — the octagon’s pinned census row, drawn in full in Figure F6.',
                'Hence a regular octagon: interior $135^\\circ$, sum $1080^\\circ$, 20 diagonals.',
              ],
              answer: 'a regular octagon: interior $135^\\circ$, sum $1080^\\circ$, 20 diagonals',
            },
            {
              q: 'A regular polygon has interior angle $150^\\circ$. Solve back for $n$ and verify the ledger from both laws.',
              solution: [
                'Sol. Exterior partner: $180 - 150 = 30^\\circ$.',
                'Walking law: $n = 360/30 = 12$ — the dodecagon.',
                'Interior route: $n = 360/(180 - 150) = 360/30 = 12$ — the same division, one step earlier.',
                'Ledger check: $12 \\times 150 = 1800$ and $(12-2) \\times 180^\\circ = 1800^\\circ$ — closed.',
                'Hence $n = 12$: exterior $30^\\circ$, interior sum $1800^\\circ$.',
              ],
              answer: '$n = 12$ (the dodecagon); exterior $30^\\circ$; interior sum $1800^\\circ$',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Audit the pentagon $A(0,0)$, $B(6,0)$, $C(6,6)$, $D(2,2)$, $E(0,6)$ for convexity by cross products, find the reflex angle, and confirm the interior ledger still totals $540^\\circ$.',
              solution: [
                'Sol. Walk the boundary and cross the incoming side against the outgoing at each vertex: at $A$, $(0,-6)$ against $(6,0)$ gives $0 \\cdot 0 - (-6) \\cdot 6 = 36$.',
                'At $B$ the same read gives $36$; at $C$, $(0,6)$ against $(-4,-4)$ gives $0 \\cdot (-4) - 6 \\cdot (-4) = 24$.',
                'At $D$: $(-4,-4)$ against $(-2,4)$ gives $-16 - 8 = -24$ — the only negative; at $E$, $(-2,4)$ against $(0,-6)$ gives $12$.',
                'The reads $[36, 36, 24, -24, 12]$ show exactly one negative, at $D$: the pentagon is concave, reflex at $D$.',
                'The non-reflex angle at $D$ measures $71.5651^\\circ$, so the reflex interior is $360 - 71.5651 = 288.4349^\\circ$.',
                'The ledger: $90 + 90 + 45 + 288.4349 + 26.5651 = 540^\\circ$ — the concave pentagon still posts the full sum.',
                'Hence concave (one negative cross, at $D$), reflex interior $288.4349^\\circ$, sum $540^\\circ$.',
              ],
              answer: 'concave — one negative cross ($-24$ at $D$); reflex interior $288.4349^\\circ$; sum $540^\\circ$',
            },
            {
              q: 'A regular polygon has interior angle $165^\\circ$. Solve back for $n$, and finish the census: exterior angle, interior sum, diagonal count.',
              solution: [
                'Sol. Exterior partner: $180 - 165 = 15^\\circ$.',
                'Walking law: $n = 360/15 = 24$ — a 24-gon, beyond the drawn census but every formula still answers.',
                'Interior ledger: $24 \\times 165 = 3960$, and the fan law agrees: $(24-2) \\times 180^\\circ = 22 \\times 180^\\circ = 3960^\\circ$.',
                'Diagonals: $24 \\times 21/2 = 252$.',
                'Hence $n = 24$: exterior $15^\\circ$, interior sum $3960^\\circ$, 252 diagonals.',
              ],
              answer: '$n = 24$; exterior $15^\\circ$; interior sum $3960^\\circ$; 252 diagonals',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'A polygon has 54 diagonals. Back-solve the diagonal law to find $n$, refuse the impossible root, and verify by substitution and by the handshake identity.',
              solution: [
                'Sol. The law reads $n(n-3)/2 = 54$, so $n^2 - 3n - 108 = 0$.',
                'Discriminant: $9 + 4 \\times 108 = 441 = 21^2$.',
                'Roots: $n = (3 \\pm 21)/2$ — that is, $n = 12$ or $n = -9$.',
                'Refuse $-9$: the charter demands at least 3 sides, so $n = 12$ — the dodecagon.',
                'Verify: $12 \\times 9/2 = 54$, and the handshake identity closes it: $C(12, 2) = 66 = 12 + 54$.',
                'Hence $n = 12$: the dodecagon carries exactly 54 diagonals.',
              ],
              answer: '$n = 12$ — the dodecagon: $12 \\times 9/2 = 54$ and $C(12, 2) = 66 = 12 + 54$',
            },
            {
              q: 'A regular polygon has exterior angle $22.5^\\circ$. Solve back for $n$, compute the interior angle, and confirm the interior sum by two routes.',
              solution: [
                'Sol. The walking law: $n = 360/22.5 = 16$ — a 16-gon.',
                'Interior partner: $180 - 22.5 = 157.5^\\circ$.',
                'Route 1 for the sum: $16 \\times 157.5 = 2520^\\circ$.',
                'Route 2: the fan law, $(16-2) \\times 180^\\circ = 14 \\times 180^\\circ = 2520^\\circ$ — the routes agree exactly.',
                'Hence $n = 16$: interior $157.5^\\circ$, interior sum $2520^\\circ$.',
              ],
              answer: '$n = 16$; interior $157.5^\\circ$; interior sum $2520^\\circ = 14 \\times 180^\\circ$',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Prove that a regular hexagon of side 4 decomposes into six equilateral triangles, and compute its area exactly and to four decimal places.',
              solution: [
                'Sol. The central angle between neighbouring vertices is $360/6 = 60^\\circ$.',
                'The triangle cut off by two radii and a side is isosceles (two radii) with apex $60^\\circ$, so its base angles are $(180 - 60)/2 = 60^\\circ$ — equilateral, and the side equals the circumradius.',
                'So side = radius = 4, and the three long diagonals slice the hexagon into six copies of that triangle.',
                'One slice: $(\\sqrt{3}/4) \\times 4^2 = 4\\sqrt{3}$.',
                'Six slices: $6 \\times 4\\sqrt{3} = 24\\sqrt{3} \\approx 41.5692$, and the engine’s shoelace check on the coordinate hexagon returns the same $41.5692$.',
                'Hence the hexagon is six equilateral triangles and its area is $24\\sqrt{3} \\approx 41.5692$.',
              ],
              answer: 'six equilateral triangles of side 4; area $24\\sqrt{3} \\approx 41.5692$',
            },
            {
              q: 'Run the full convexity audit on the dart $A(0,0)$, $B(4,0)$, $C(1,1)$, $D(0,4)$ and on the contrast square $(0,0)$, $(4,0)$, $(4,4)$, $(0,4)$: cross products at every vertex, the diagonal test on the dart’s $BD$, and the two verdicts.',
              solution: [
                'Sol. Side vectors of the dart, in walk order: $AB = (4, 0)$, $BC = (-3, 1)$, $CD = (-1, 3)$, $DA = (0, -4)$.',
                'Cross incoming against outgoing: at $A$, $(0,-4)$ against $(4,0)$ gives $16$; at $B$, $(4,0)$ against $(-3,1)$ gives $4$.',
                'At $C$: $(-3,1)$ against $(-1,3)$ gives $-9 + 1 = -8$; at $D$, $(-1,3)$ against $(0,-4)$ gives $4$. The reads $[16, 4, -8, 4]$ show one negative, at $C$ — concave.',
                'Diagonal test: $BD$ runs on the line $x + y = 4$ and its midpoint $(2,2)$ lies outside the region — $C$ sits at $x + y = 2$, so the midpoint of $BD$ hangs across the notch, and the ray cast confirms it; the short diagonal $AC$ stays inside.',
                'The square: every corner reads $+16$ (for instance $(4, 0)$ against $(0, 4)$ gives $16$), so no right steer exists, both diagonals stay inside, and the verdict is convex.',
                'Hence the dart is concave (reflex at $C$, $BD$ escapes) and the square is convex — one negative cross, one escaped diagonal, one reflex angle, the same fact three ways.',
              ],
              answer: 'dart: crosses $[16, 4, -8, 4]$, concave — $BD$ escapes (midpoint outside); square: all four $+16$, convex',
            },
          ],
        },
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

    /* -- APPEND TAIL (sections land above this line) -- */
  ],
}

export const chapter6: Chapter = {
  number: 6,
  slug: 'quadrilaterals-and-polygons',
  title: 'Quadrilaterals and Polygons',
    summary:
      'The parallelogram family — parallelogram, rectangle, rhombus, square, trapezium — with its diagnoses proved from triangle congruence. The midpoint theorem (and its converse) as the classic consequence, and polygons in general: interior/exterior angle sums, regular polygons, diagonals. The trapezium midsegment closes the chapter as similarity\u2019s first application.',
  status: 'complete',
  lessons: [lessonGeo01, lessonGeo02, lessonGeo03],
  plannedLessons: [],
}
