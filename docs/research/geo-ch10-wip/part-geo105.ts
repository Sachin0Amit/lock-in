import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — mid blue family,    */
/* hue-shifted to the solid-angle close of the solids chapter)         */
/* ------------------------------------------------------------------ */
const c105 = {
  ink: '#4c1d95', // primary text — deep violet ink
  mid: '#1d4ed8', // mid blue — axes, angles, structure
  teal: '#0f766e', // captions, secondary structure, sibling units
  amber: '#b45309', // sums, motion arrows, connectors
  orange: '#c2410c', // ticks, highlights, key values
  red: '#b91c1c', // centres, right angles, the trap ✗
  green: '#15803d', // verdicts, EXACT flags, the honest yes
  panel: '#dbeafe', // blue tinted fill
  panel2: '#ede9fe', // violet tinted fill
  sep: '#bfdbfe', // light separators (bar fills, arcs)
  faint: '#93c5fd', // faint arcs, grids
  white: '#ffffff',
  paper: '#eff6ff',
} // mid blue — axes, angles, structure
const f105 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* geo105 SVG helpers (plain text only — no $, minus is U+2212;        */
/* every figure ships role="img" + <title> + <desc>)                   */
/* ------------------------------------------------------------------ */
const geo105Txt = (
  x: number, y: number, s: string,
  size = 13, color = c105.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f105}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const geo105Line = (
  x1: number, y1: number, x2: number, y2: number,
  color = c105.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo105Dot = (x: number, y: number, color = c105.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`

const geo105Poly = (
  pts: Array<[number, number]>, fill: string, fillOp: number,
  stroke: string, w = 2.6, dash = '',
): string =>
  `<polygon points="${pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** ellipse (the 3-D disc: cone bases, beam cross-sections, cap rims) */
const geo105Ell = (
  cx: number, cy: number, rx: number, ry: number,
  fill: string, fillOp: number, stroke: string, w = 2.4, dash = '',
): string =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo105Circ = (cx: number, cy: number, r: number, color = c105.mid, w = 2.6, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

/** arc on a circle (screen coords: 0 = east, positive = downward on screen) */
const geo105Arc = (
  cx: number, cy: number, r: number, a0: number, a1: number, color: string, w = 2, dash = '',
): string => {
  const x1 = cx + r * Math.cos(a0), y1 = cy + r * Math.sin(a0)
  const x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1)
  const ccw = a1 < a0
  const big = Math.abs(a1 - a0) > Math.PI ? 1 : 0
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${big} ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

const geo105Head = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1], u[0]]
  const p1 = [x - u[0] * s + v[0] * s * 0.6, y - u[1] * s + v[1] * s * 0.6]
  const p2 = [x - u[0] * s - v[0] * s * 0.6, y - u[1] * s - v[1] * s * 0.6]
  return `<polygon points="${x},${y} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="${color}"/>`
}

const geo105RA = (cx: number, cy: number, ux: number, uy: number, vx: number, vy: number, s = 14, color = c105.ink): string =>
  `<path d="M ${(cx + ux * s).toFixed(1)} ${(cy + uy * s).toFixed(1)} L ${(cx + (ux + vx) * s).toFixed(1)} ${(cy + (uy + vy) * s).toFixed(1)} L ${(cx + vx * s).toFixed(1)} ${(cy + vy * s).toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.6"/>`

/** filled sector: math angles m0..m1 in degrees, anticlockwise positive */
const geo105Sector = (
  cx: number, cy: number, r: number, m0: number, m1: number,
  fill: string, fillOp: number,
): string => {
  const p = (m: number): [number, number] => [cx + r * Math.cos((m * Math.PI) / 180), cy - r * Math.sin((m * Math.PI) / 180)]
  const [x0, y0] = p(m0), [x1, y1] = p(m1)
  const sweep = m1 > m0 ? 0 : 1
  const big = Math.abs(m1 - m0) > 180 ? 1 : 0
  return `<path d="M ${cx} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${big} ${sweep} ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${fill}" fill-opacity="${fillOp}"/>`
}

const geo105Svg = (w: number, h: number, title: string, desc: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" xmlns="http://www.w3.org/2000/svg"><title>${title}</title><desc>${desc}</desc>${Array.isArray(body) ? body.join('') : body}</svg>`

/** number with the U+2212 minus for SVG text */
const g105num = (n: number): string => (n < 0 ? `−${Math.abs(n)}` : String(n))

/* ------------------------------------------------------------------ */
/* BODY FIGURE B1 — the apex right triangle (6-8-10, true to scale)    */
/* scale: u = 30 px/unit → h = 240 px, r = 180 px, l = 300 px          */
/* (180² + 240² = 90000 = 300² — the screen triangle IS the 6-8-10)    */
/* ------------------------------------------------------------------ */
const geo105B1 = (title: string, desc: string): string => {
  const parts: string[] = []
  const ax = 320, ay = 60, bx = 320, by = 300, lx = 140, rx = 500
  parts.push(geo105Txt(320, 24, 'THE APEX RIGHT TRIANGLE OF THE CONE (r = 6, h = 8, l = 10)', 13, c105.ink, 'middle', '700'))
  // the cone: back rim dashed, front rim solid, sides to the apex
  parts.push(geo105Ell(bx, by, 180, 34, c105.panel, 0.35, c105.faint, 1.6, '5 5'))
  parts.push(`<path d="M ${lx} ${by} A 180 34 0 0 0 ${rx} ${by}" fill="none" stroke="${c105.mid}" stroke-width="2.8"/>`)
  parts.push(geo105Line(ax, ay, lx, by, c105.ink, 2.6))
  parts.push(geo105Line(ax, ay, rx, by, c105.ink, 2.6))
  // the through-axis cross-section: shaded triangle apex–diameter
  parts.push(geo105Poly([[ax, ay], [lx, by], [rx, by]], c105.panel, 0.5, c105.mid, 2.8))
  // axis (dashed) and radius, with the right angle at the base centre
  parts.push(geo105Line(ax, ay, bx, by, c105.teal, 2.2, '6 5'))
  parts.push(geo105Line(bx, by, rx, by, c105.mid, 2.6))
  parts.push(geo105RA(bx, by, 0, -1, 1, 0, 13, c105.red))
  // half-angle arcs at the apex: axis is screen 90°, right slant is 53.130°
  parts.push(geo105Arc(ax, ay, 100, (53.13 * Math.PI) / 180, Math.PI / 2, c105.orange, 2.6))
  parts.push(geo105Arc(ax, ay, 100, Math.PI / 2, (126.87 * Math.PI) / 180, c105.faint, 1.8, '4 4'))
  parts.push(geo105Txt(392, 138, 'θ/2 = 36.8698976°', 12.5, c105.orange, 'start', '700'))
  // labels
  parts.push(geo105Txt(420, 186, 'l = 10 (slant)', 12, c105.ink, 'start'))
  parts.push(geo105Txt(410, 322, 'r = 6 (base radius)', 12, c105.mid, 'middle'))
  parts.push(geo105Txt(320, 184, 'h = 8', 12, c105.teal, 'start'))
  parts.push(geo105Dot(ax, ay, c105.red, 4.5), geo105Dot(bx, by, c105.ink, 4), geo105Dot(rx, by, c105.mid, 4))
  parts.push(geo105Txt(332, 62, 'apex', 11.5, c105.red, 'start'))
  parts.push(geo105Txt(338, 294, 'base centre', 11, c105.ink, 'start'))
  // the three ratios, derived from this one triangle
  parts.push(geo105Line(150, 344, 490, 344, c105.sep, 1.6))
  parts.push(geo105Txt(320, 366, 'sin(θ/2) = r/l = 6/10 = 0.6      cos(θ/2) = h/l = 8/10 = 0.8      tan(θ/2) = r/h = 6/8 = 0.75', 12, c105.ink))
  parts.push(geo105Txt(320, 388, 'r² + h² = l²:  36 + 64 = 100 — Pythagoras, re-earned in the cone', 12, c105.teal))
  return geo105Svg(640, 410, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B2 — the 5-12-13 flashlight cone (true to scale,        */
/* half-angle 22.6198649°). u = 24 px/unit: h = 288, r = 120, l = 312  */
/* (288² + 120² = 97344 = 312² — the drawn beam IS the 5-12-13)        */
/* ------------------------------------------------------------------ */
const geo105B2 = (title: string, desc: string): string => {
  const parts: string[] = []
  const ax = 100, ay = 200, ex = 388, ey = 200, top = 80, bot = 320
  parts.push(geo105Txt(320, 24, 'THE 5-12-13 FLASHLIGHT CONE — TRUE TO SCALE AT 22.6198649°', 13, c105.ink, 'middle', '700'))
  // the torch body
  parts.push(`<rect x="54" y="176" width="46" height="48" rx="7" fill="${c105.panel}" stroke="${c105.ink}" stroke-width="2.4"/>`)
  parts.push(geo105Line(100, 184, 100, 216, c105.ink, 3))
  parts.push(geo105Txt(76, 244, 'torch', 11, c105.ink))
  // the beam wedge (panel fill) and its two edge rays
  parts.push(geo105Poly([[ax, ay], [ex, top], [ex, bot]], c105.panel2, 0.5, c105.amber, 2.8))
  // the axis (dashed) and the beam disc at distance 12
  parts.push(geo105Line(ax, ay, ex, ey, c105.teal, 2, '6 5'))
  parts.push(geo105Ell(ex, ey, 14, 120, c105.panel, 0.6, c105.mid, 2.6))
  parts.push(geo105Line(ex, top, ex, bot, c105.mid, 2.4))
  // half-angle arc (upper) and mirror arc (lower, fainter)
  parts.push(geo105Arc(ax, ay, 96, (-22.62 * Math.PI) / 180, 0, c105.orange, 2.6))
  parts.push(geo105Arc(ax, ay, 96, 0, (22.62 * Math.PI) / 180, c105.faint, 1.8, '4 4'))
  parts.push(geo105Txt(204, 152, 'half-angle = 22.6198649°', 12.5, c105.orange, 'start', '700'))
  // labels
  parts.push(geo105Txt(230, 114, 'l = 13 (edge ray)', 12, c105.ink, 'middle'))
  parts.push(geo105Txt(244, 220, 'h = 12 (throw)', 12, c105.teal, 'middle'))
  parts.push(geo105Txt(408, 196, 'beam disc r = 5', 12, c105.mid, 'start'))
  parts.push(geo105Dot(ax, ay, c105.red, 4.5))
  parts.push(geo105Txt(108, 160, 'apex', 11.5, c105.red, 'start'))
  // the three ratios, at the bottom
  parts.push(geo105Line(120, 336, 520, 336, c105.sep, 1.6))
  parts.push(geo105Txt(320, 356, 'sin(θ/2) = 5/13 = 0.3846154      cos(θ/2) = 12/13 = 0.9230769      tan(θ/2) = 5/12 = 0.4166667', 12, c105.ink))
  parts.push(geo105Txt(320, 374, '25 + 144 = 169 = 13² — doubled, the apex angle is θ = 45.2397299°, the field of view', 12, c105.teal))
  return geo105Svg(640, 396, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B3 — the radian memory and the steradian sibling        */
/* (two panels; both drawn to scale: arc s = rθ on r = 110 px circle,  */
/* cap boundary at colatitude 60° on the r = 110 px sphere)            */
/* ------------------------------------------------------------------ */
const geo105B3 = (title: string, desc: string): string => {
  const parts: string[] = []
  parts.push(geo105Txt(320, 24, 'THE RADIAN AND THE STERADIAN — ONE IDEA, TWO DIMENSIONS', 13, c105.ink, 'middle', '700'))
  // LEFT: the radian — arc = rθ on a circle of radius 110 centred (170, 220)
  const cxL = 170, cyL = 220, rL = 110
  parts.push(geo105Txt(170, 60, 'THE RADIAN: PLANE ANGLE', 12.5, c105.mid, 'middle', '700'))
  parts.push(geo105Circ(cxL, cyL, rL, c105.faint, 1.6))
  // the arc subtending θ = 60° (from screen −60° to 0°), thick amber
  parts.push(geo105Arc(cxL, cyL, rL, (-60 * Math.PI) / 180, 0, c105.amber, 4))
  parts.push(geo105Line(cxL, cyL, cxL + rL, cyL, c105.ink, 2.2))
  parts.push(geo105Line(cxL, cyL, cxL + rL * Math.cos((-60 * Math.PI) / 180), cyL + rL * Math.sin((-60 * Math.PI) / 180), c105.ink, 2.2))
  parts.push(geo105Arc(cxL, cyL, 36, (-60 * Math.PI) / 180, 0, c105.red, 2.2))
  parts.push(geo105Txt(210, 210, 'θ rad', 11.5, c105.red, 'start'))
  parts.push(geo105Txt(232, 240, 'r', 12, c105.mid, 'middle'))
  parts.push(geo105Txt(296, 152, 'arc s = rθ', 12, c105.amber, 'start', '700'))
  parts.push(geo105Dot(cxL, cyL, c105.ink, 4))
  parts.push(geo105Txt(170, 356, 'a full turn carries θ = 2π rad ≈ 6.2831853', 11.5, c105.teal))
  // RIGHT: the steradian — cap A = ω r² on a sphere of radius 110 centred (470, 220)
  const cxR = 470, cyR = 220, rR = 110
  const poleY = cyR - rR
  const bndY = cyR - rR * Math.cos((60 * Math.PI) / 180) // 165
  const bndRx = rR * Math.sin((60 * Math.PI) / 180) // 95.3
  const ryE = 20
  const xLr = cxR - bndRx, xRr = cxR + bndRx
  parts.push(geo105Txt(470, 60, 'THE STERADIAN: SOLID ANGLE', 12.5, c105.mid, 'middle', '700'))
  parts.push(geo105Circ(cxR, cyR, rR, c105.faint, 1.6))
  parts.push(geo105Ell(cxR, cyR, rR, 22, 'none', 0, c105.faint, 1.4, '4 5'))
  // the cap patch: pole → sphere rim (right) → boundary ellipse front (back to left) → sphere rim (up to pole)
  parts.push(`<path d="M ${cxR} ${poleY} A ${rR} ${rR} 0 0 1 ${xRr.toFixed(1)} ${bndY} A ${bndRx.toFixed(1)} ${ryE} 0 0 1 ${xLr.toFixed(1)} ${bndY} A ${rR} ${rR} 0 0 1 ${cxR} ${poleY} Z" fill="${c105.panel2}" fill-opacity="0.6" stroke="none"/>`)
  parts.push(`<path d="M ${xLr.toFixed(1)} ${bndY} A ${bndRx.toFixed(1)} ${ryE} 0 0 0 ${xRr.toFixed(1)} ${bndY}" fill="none" stroke="${c105.faint}" stroke-width="1.4" stroke-dasharray="4 4"/>`)
  parts.push(`<path d="M ${xLr.toFixed(1)} ${bndY} A ${bndRx.toFixed(1)} ${ryE} 0 0 1 ${xRr.toFixed(1)} ${bndY}" fill="none" stroke="${c105.mid}" stroke-width="2.2"/>`)
  // axis to the pole, radius to the rim, the half-angle α at the centre
  parts.push(geo105Line(cxR, cyR, cxR, poleY, c105.teal, 2, '6 5'))
  parts.push(geo105Line(cxR, cyR, xRr, bndY, c105.ink, 2.2))
  parts.push(geo105Line(515, 114, 490, 145, c105.amber, 1.6))
  parts.push(geo105Txt(600, 112, 'cap A = ω r²', 12, c105.amber, 'end', '700'))
  parts.push(geo105Arc(cxR, cyR, 46, (-90 * Math.PI) / 180, (-30 * Math.PI) / 180, c105.red, 2.2))
  parts.push(geo105Txt(495, 168, 'α = 60°', 11.5, c105.red, 'start'))
  parts.push(geo105Txt(524, 196, 'r', 12, c105.mid, 'start'))
  parts.push(geo105Dot(cxR, cyR, c105.ink, 4))
  parts.push(geo105Txt(470, 356, 'a full sphere carries ω = 4π sr ≈ 12.5663706', 11.5, c105.teal))
  // the sibling line
  parts.push(geo105Line(120, 376, 520, 376, c105.sep, 1.6))
  parts.push(geo105Txt(320, 394, 'siblings: arc = rθ on the circle · cap A = ω r² on the sphere — both are ratio units of the SI register', 12, c105.ink))
  return geo105Svg(640, 414, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B4 — the unit sphere with the α = 60° cap (A = π)       */
/* r = 130 px; boundary ellipse at colatitude 60°: y = 185, rx = 112.6 */
/* ------------------------------------------------------------------ */
const geo105B4 = (title: string, desc: string): string => {
  const parts: string[] = []
  const cx = 320, cy = 250, r = 130
  const poleY = cy - r // 120
  const bndY = cy - r * Math.cos((60 * Math.PI) / 180) // 185
  const bndRx = r * Math.sin((60 * Math.PI) / 180) // 112.58
  const ryE = 26
  const xLr = cx - bndRx, xRr = cx + bndRx
  parts.push(geo105Txt(320, 24, 'THE UNIT SPHERE IS THE SOLID-ANGLE RULER — α = 60° CUTS A = π', 13, c105.ink, 'middle', '700'))
  parts.push(geo105Circ(cx, cy, r, c105.faint, 1.6))
  parts.push(geo105Ell(cx, cy, r, ryE, 'none', 0, c105.faint, 1.4, '4 5'))
  // the cap patch
  parts.push(`<path d="M ${cx} ${poleY} A ${r} ${r} 0 0 1 ${xRr.toFixed(1)} ${bndY} A ${bndRx.toFixed(1)} ${ryE} 0 0 1 ${xLr.toFixed(1)} ${bndY} A ${r} ${r} 0 0 1 ${cx} ${poleY} Z" fill="${c105.panel2}" fill-opacity="0.65" stroke="none"/>`)
  parts.push(`<path d="M ${xLr.toFixed(1)} ${bndY} A ${bndRx.toFixed(1)} ${ryE} 0 0 0 ${xRr.toFixed(1)} ${bndY}" fill="none" stroke="${c105.faint}" stroke-width="1.4" stroke-dasharray="4 4"/>`)
  parts.push(`<path d="M ${xLr.toFixed(1)} ${bndY} A ${bndRx.toFixed(1)} ${ryE} 0 0 1 ${xRr.toFixed(1)} ${bndY}" fill="none" stroke="${c105.mid}" stroke-width="2.4"/>`)
  // axis, radius, half-angle at the centre (true scale: 60° between them)
  parts.push(geo105Line(cx, cy, cx, poleY, c105.teal, 2, '6 5'))
  parts.push(geo105Line(cx, cy, xRr, bndY, c105.ink, 2.4))
  parts.push(geo105Arc(cx, cy, 58, (-90 * Math.PI) / 180, (-30 * Math.PI) / 180, c105.orange, 2.6))
  parts.push(geo105Txt(302, 204, 'α = 60°', 12.5, c105.orange, 'end', '700'))
  parts.push(geo105Txt(446, 180, 'r = 1 (unit sphere)', 12, c105.ink, 'start'))
  parts.push(geo105Txt(cx, 94, 'cap A = π', 12.5, c105.amber, 'middle', '700'))
  parts.push(geo105Txt(252, 234, 'cap rim', 10.5, c105.mid))
  parts.push(geo105Dot(cx, cy, c105.red, 4.5))
  parts.push(geo105Txt(340, 282, 'centre = the cone’s apex', 11, c105.red, 'start'))
  parts.push(geo105Line(120, 382, 520, 382, c105.sep, 1.6))
  parts.push(geo105Txt(320, 402, 'on the unit sphere (r = 1) the cap area IS the solid angle: Ω = A/r² = π/1² = π sr ≈ 3.1415927', 12, c105.ink))
  parts.push(geo105Txt(320, 420, 'at r = 2 the SAME cone cuts 4π — the area grows, the solid angle does not (Section 5)', 12, c105.teal))
  return geo105Svg(640, 440, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B5 — the Ω(α) machine curve with the three witnesses    */
/* x: α 0..90° at 4.9 px/degree; y: Ω 0..2π at 46 px per sr            */
/* ------------------------------------------------------------------ */
const geo105B5 = (title: string, desc: string): string => {
  const parts: string[] = []
  const x0 = 90, y0 = 360, sx = 4.9, sy = 46
  const px = (aDeg: number): number => x0 + aDeg * sx
  const py = (om: number): number => y0 - om * sy
  parts.push(geo105Txt(320, 24, 'THE Ω(α) MACHINE — SOLID ANGLE AGAINST HALF ANGLE', 13, c105.ink, 'middle', '700'))
  // gridlines at π and 2π
  parts.push(geo105Line(x0, py(Math.PI), 560, py(Math.PI), c105.faint, 1.2, '3 6'))
  parts.push(geo105Line(x0, py(2 * Math.PI), 560, py(2 * Math.PI), c105.faint, 1.2, '3 6'))
  parts.push(geo105Txt(82, py(Math.PI) + 4, 'π', 12, c105.teal, 'end'))
  parts.push(geo105Txt(82, py(2 * Math.PI) + 4, '2π', 12, c105.teal, 'end'))
  // axes
  parts.push(geo105Line(x0, y0, 566, y0, c105.ink, 2.4))
  parts.push(geo105Head(566, y0, 0, c105.ink))
  parts.push(geo105Line(x0, y0, x0, 56, c105.ink, 2.4))
  parts.push(geo105Head(x0, 56, -90, c105.ink))
  parts.push(geo105Txt(320, 392, 'α — the half angle, in degrees', 12, c105.ink))
  parts.push(geo105Txt(40, 64, 'Ω (sr)', 12, c105.ink, 'start'))
  // the curve: Ω(α) = 2π(1 − cos α), sampled every 5°
  const pts: string[] = []
  for (let a = 0; a <= 90; a += 5) {
    const om = 2 * Math.PI * (1 - Math.cos((a * Math.PI) / 180))
    pts.push(`${px(a).toFixed(1)},${py(om).toFixed(1)}`)
  }
  parts.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${c105.mid}" stroke-width="3"/>`)
  // witnesses at 30, 60, 90
  const wit: Array<[number, number, string]> = [
    [30, 2 * Math.PI * (1 - Math.cos(Math.PI / 6)), '0.8417872'],
    [60, Math.PI, 'π = 3.1415927'],
    [90, 2 * Math.PI, '2π = 6.2831853'],
  ]
  for (const [a, om] of wit) {
    parts.push(geo105Line(px(a), py(om), px(a), y0, c105.faint, 1.4, '4 4'))
    parts.push(geo105Line(x0, py(om), px(a), py(om), c105.faint, 1.4, '4 4'))
    parts.push(geo105Dot(px(a), py(om), c105.orange, 5))
  }
  parts.push(geo105Txt(px(30) + 10, py(wit[0][1]) + 16, '30° → 0.8417872', 12, c105.orange, 'start', '700'))
  parts.push(geo105Txt(px(60) + 10, py(Math.PI) + 30, '60° → π = 3.1415927', 12, c105.orange, 'start', '700'))
  parts.push(geo105Txt(px(90) - 10, py(2 * Math.PI) - 8, '90° → 2π = 6.2831853', 12, c105.orange, 'end', '700'))
  for (const a of [30, 60, 90]) parts.push(geo105Txt(px(a), y0 + 16, `${a}°`, 11.5, c105.ink))
  parts.push(geo105Line(120, 404, 520, 404, c105.sep, 1.6))
  parts.push(geo105Txt(320, 420, 'Ω(α) = 2π(1 − cos α) — Simpson-verified (n = 64): every witness within 1e-6 of the machine', 12, c105.teal))
  return geo105Svg(640, 440, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B6 — the inverse-square pair (same cone at r and 2r)    */
/* apex (320, 60); cone edges at screen 60°/120°; arcs r = 75, 150 px  */
/* ------------------------------------------------------------------ */
const geo105B6 = (title: string, desc: string): string => {
  const parts: string[] = []
  const ax = 320, ay = 60
  const eL = 60, eR = 120 // screen angles of the two edges (±30° off the down-axis)
  const r1 = 75, r2 = 150
  const p = (r: number, m: number): [number, number] => [ax + r * Math.cos((m * Math.PI) / 180), ay + r * Math.sin((m * Math.PI) / 180)]
  parts.push(geo105Txt(320, 24, 'ONE CONE, ONE SOLID ANGLE — THE PATCH GROWS AS r²', 13, c105.ink, 'middle', '700'))
  // big sector first (panel2), then the near sector (panel) on top
  parts.push(geo105Sector(ax, ay, r2, -eL, -eR, c105.panel2, 0.5))
  parts.push(geo105Sector(ax, ay, r1, -eL, -eR, c105.panel, 0.65))
  // edges + axis
  parts.push(geo105Line(ax, ay, p(210, eR)[0], p(210, eR)[1], c105.ink, 2.6))
  parts.push(geo105Line(ax, ay, p(210, eL)[0], p(210, eL)[1], c105.ink, 2.6))
  parts.push(geo105Line(ax, ay, ax, ay + 218, c105.teal, 1.8, '6 5'))
  // the two cap arcs (the caps sit on spheres centred at the apex)
  parts.push(geo105Arc(ax, ay, r2, (eR * Math.PI) / 180, (eL * Math.PI) / 180, c105.amber, 3))
  parts.push(geo105Arc(ax, ay, r1, (eR * Math.PI) / 180, (eL * Math.PI) / 180, c105.mid, 3))
  // labels at the arc endpoints (the endpoints ride the cone edges)
  parts.push(geo105Txt(365, 118, 'r = 1', 11.5, c105.mid, 'start'))
  parts.push(geo105Txt(405, 182, 'r = 2', 11.5, c105.amber, 'start'))
  parts.push(geo105Txt(300, 120, 'A = π', 11.5, c105.ink, 'middle', '700'))
  parts.push(geo105Txt(300, 174, 'A = 4π', 11.5, c105.ink, 'middle', '700'))
  parts.push(geo105Txt(352, 76, 'Ω = π sr at BOTH distances', 11.5, c105.teal, 'start'))
  parts.push(geo105Dot(ax, ay, c105.red, 4.5))
  parts.push(geo105Txt(330, 58, 'apex', 11, c105.red, 'start'))
  parts.push(geo105Line(120, 330, 520, 330, c105.sep, 1.6))
  parts.push(geo105Txt(320, 352, 'the same solid angle Ω wraps a cap of area A = Ω r²: double the distance and the patch QUADRUPLES (π → 4π)', 12, c105.ink))
  parts.push(geo105Txt(320, 372, 'triple it and the patch NINE-folds (π → 9π = 28.2743339) — the inverse-square law, born in pure geometry', 12, c105.teal))
  parts.push(geo105Txt(320, 392, 'light, sound and signal strength all fall as 1/r² because the same cone must paint a bigger sphere', 12, c105.amber))
  return geo105Svg(640, 414, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* BODY FIGURE B7 — the lighthouse sweep: half-angle 10°, azimuth      */
/* fan 20° wide, drawn true to scale. Beam edges lean exactly 10° off  */
/* the horizontal axis (tan 10° = 0.1763270); patch arcs at 150 px     */
/* (3 km) and 300 px (6 km) ride the fan edges at r : 2r               */
/* ------------------------------------------------------------------ */
const geo105B7 = (title: string, desc: string): string => {
  const parts: string[] = []
  const lx = 150, ly = 186 // the lamp (beam origin)
  const r1 = 150, r2 = 300 // screen distances for the 3 km and 6 km patches
  const aRad = (10 * Math.PI) / 180
  const fanR = 440
  const drop = (r: number): number => r * Math.tan(aRad) // fan half-width at distance r
  parts.push(geo105Txt(320, 24, 'THE LIGHTHOUSE SWEEP — HALF-ANGLE 10°, FAN 20° WIDE', 13, c105.ink, 'middle', '700'))
  // the fan (elevation cross-section, true to scale) and its edge rays
  parts.push(geo105Sector(lx, ly, fanR, -10, 10, c105.panel2, 0.5))
  parts.push(geo105Line(lx, ly, lx + fanR, ly - drop(fanR), c105.amber, 2.6))
  parts.push(geo105Line(lx, ly, lx + fanR, ly + drop(fanR), c105.amber, 2.6))
  parts.push(geo105Line(lx, ly, lx + fanR, ly, c105.teal, 2, '6 5'))
  // the two patch arcs (endpoints ride the fan edges): 3 km inner, 6 km outer
  parts.push(geo105Arc(lx, ly, r1, -aRad, aRad, c105.mid, 2.8))
  parts.push(geo105Arc(lx, ly, r2, -aRad, aRad, c105.orange, 2.8))
  parts.push(geo105Txt(lx + r1 + 8, ly - 14, '3 km: ≈ 47,728 m²', 11.5, c105.mid, 'start', '700'))
  parts.push(geo105Txt(lx + r2 + 8, ly - 30, '6 km: ≈ 190,911 m²', 11.5, c105.orange, 'start', '700'))
  // the half angle between axis and upper edge
  parts.push(geo105Arc(lx, ly, 84, -aRad, 0, c105.red, 2.4))
  parts.push(geo105Txt(lx + 96, ly - 22, 'α = 10°', 12, c105.red, 'start', '700'))
  parts.push(geo105Txt(404, ly + 22, 'the beam axis (sea level)', 11, c105.teal))
  parts.push(geo105Txt(320, ly - 96, 'the instant fan: azimuth Φ = 20°, elevation ±10°', 11.5, c105.amber, 'middle', '700'))
  // the lighthouse: lantern room on a tower, below the beam origin
  parts.push(geo105Poly([[lx - 12, ly + 10], [lx + 12, ly + 10], [lx + 22, ly + 160], [lx - 22, ly + 160]], c105.panel, 0.9, c105.ink, 2.4))
  parts.push(`<rect x="${lx - 15}" y="${ly - 16}" width="30" height="26" rx="4" fill="${c105.amber}" fill-opacity="0.85" stroke="${c105.ink}" stroke-width="2.2"/>`)
  parts.push(geo105Dot(lx, ly - 3, c105.red, 4.5))
  parts.push(geo105Txt(lx - 30, ly + 4, 'lamp', 10.5, c105.red, 'end'))
  parts.push(geo105Txt(lx, ly + 180, 'the tower turns; the fan sweeps the sea', 10.5, c105.ink))
  // summary: the pinned sweep numbers
  parts.push(geo105Line(120, 374, 520, 374, c105.sep, 1.6))
  parts.push(geo105Txt(320, 392, 'the full sweep (all azimuths): Ω = 2π(1 − cos 10°) = 0.0954557 sr — 0.7596% of the sky', 12, c105.ink))
  parts.push(geo105Txt(320, 409, 'the instant fan: Ω = Φ(1 − cos α) = 0.3490659 × 0.0151922469 = 0.0053031 sr', 12, c105.teal))
  parts.push(geo105Txt(320, 426, 'the patch paints A = Ω r²: at 3 km ≈ 47,728 m², at 6 km ≈ 190,911 m² — the ratio is exactly 4', 12, c105.amber))
  return geo105Svg(640, 444, title, desc, parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the half-angle triangle for Exercise L2-4      */
/* (r = 9, h = 12, l = 15). u = 16 px: h = 192, r = 144, l = 240       */
/* (144² + 192² = 57600 = 240² — the drawn triangle IS the 9-12-15)    */
/* ------------------------------------------------------------------ */
const geo105S1 = (): string => {
  const parts: string[] = []
  const ax = 300, ay = 76, bx = 300, by = 268, lx = 156, rx = 444
  const slantDeg = (Math.atan2(by - ay, rx - ax) * 180) / Math.PI // screen angle of the slant
  parts.push(geo105Txt(320, 24, 'EXERCISE: THE APEX RIGHT TRIANGLE OF THE 9-12-15 CONE', 13, c105.ink, 'middle', '700'))
  parts.push(geo105Ell(bx, by, 144, 28, c105.panel, 0.35, c105.faint, 1.6, '5 5'))
  parts.push(`<path d="M ${lx} ${by} A 144 28 0 0 0 ${rx} ${by}" fill="none" stroke="${c105.mid}" stroke-width="2.6"/>`)
  parts.push(geo105Poly([[ax, ay], [lx, by], [rx, by]], c105.panel, 0.5, c105.mid, 2.6))
  parts.push(geo105Line(ax, ay, bx, by, c105.teal, 2.2, '6 5'))
  parts.push(geo105Line(bx, by, rx, by, c105.mid, 2.6))
  parts.push(geo105RA(bx, by, 0, -1, 1, 0, 13, c105.red))
  parts.push(geo105Arc(ax, ay, 88, (slantDeg * Math.PI) / 180, Math.PI / 2, c105.orange, 2.6))
  parts.push(geo105Txt(ax + 100, ay + 66, 'θ/2 = 36.8698976°', 12.5, c105.orange, 'start', '700'))
  parts.push(geo105Txt(rx + 10, (ay + by) / 2 + 4, 'l = 15', 12, c105.ink, 'start'))
  parts.push(geo105Txt((bx + rx) / 2, by + 22, 'r = 9', 12, c105.mid, 'middle'))
  parts.push(geo105Txt(ax + 8, (ay + by) / 2, 'h = 12', 12, c105.teal, 'start'))
  parts.push(geo105Dot(ax, ay, c105.red, 4.5), geo105Dot(bx, by, c105.ink, 4), geo105Dot(rx, by, c105.mid, 4))
  parts.push(geo105Line(150, 310, 490, 310, c105.sep, 1.6))
  parts.push(geo105Txt(320, 330, 'l = √(9² + 12²) = √(81 + 144) = √225 = 15      sin(θ/2) = 9/15 = 0.6      cos(θ/2) = 12/15 = 0.8      tan(θ/2) = 0.75', 11.5, c105.ink))
  parts.push(geo105Txt(320, 350, 'Ω = 2π(1 − cos θ/2) = 2π(1 − 0.8) = 0.4π ≈ 1.2566371 sr — the 6-8-10 shape at three-halves scale', 11.5, c105.teal))
  return geo105Svg(640, 372, 'The apex right triangle of a cone with base radius 9, height 12 and slant 15, drawn true to scale', 'A cone cross-section with shaded through-axis triangle: the dashed height axis of length 12 drops from the apex to the base centre, the radius of length 9 runs to the rim at a red right angle, the slant of length 15 completes the right triangle, the orange half-angle arc is labelled 36.8698976 degrees, and the ratios 0.6, 0.8, 0.75 with the solid angle 0.4 pi are listed below.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the cap-area machine for Exercise L3-9         */
/* (α = 45° cone on the r = 5 sphere). R = 110 px; boundary at         */
/* colatitude 45°: y = cy − 110·cos 45°, rx = 110·sin 45°              */
/* ------------------------------------------------------------------ */
const geo105S2 = (): string => {
  const parts: string[] = []
  const cx = 320, cy = 210, R = 110, ryE = 18
  const bndY = cy - R * Math.cos(Math.PI / 4)
  const bndRx = R * Math.sin(Math.PI / 4)
  const xLr = cx - bndRx, xRr = cx + bndRx
  parts.push(geo105Txt(320, 24, 'EXERCISE: THE α = 45° CAP ON THE r = 5 SPHERE', 13, c105.ink, 'middle', '700'))
  parts.push(geo105Circ(cx, cy, R, c105.faint, 1.6))
  parts.push(geo105Ell(cx, cy, R, ryE, 'none', 0, c105.faint, 1.4, '4 5'))
  parts.push(`<path d="M ${cx} ${cy - R} A ${R} ${R} 0 0 1 ${xRr.toFixed(1)} ${bndY.toFixed(1)} A ${bndRx.toFixed(1)} ${ryE} 0 0 1 ${xLr.toFixed(1)} ${bndY.toFixed(1)} A ${R} ${R} 0 0 1 ${cx} ${cy - R} Z" fill="${c105.panel2}" fill-opacity="0.65" stroke="none"/>`)
  parts.push(`<path d="M ${xLr.toFixed(1)} ${bndY.toFixed(1)} A ${bndRx.toFixed(1)} ${ryE} 0 0 0 ${xRr.toFixed(1)} ${bndY.toFixed(1)}" fill="none" stroke="${c105.faint}" stroke-width="1.4" stroke-dasharray="4 4"/>`)
  parts.push(`<path d="M ${xLr.toFixed(1)} ${bndY.toFixed(1)} A ${bndRx.toFixed(1)} ${ryE} 0 0 1 ${xRr.toFixed(1)} ${bndY.toFixed(1)}" fill="none" stroke="${c105.mid}" stroke-width="2.4"/>`)
  parts.push(geo105Line(cx, cy, cx, cy - R, c105.teal, 2, '6 5'))
  parts.push(geo105Line(cx, cy, xRr, bndY, c105.ink, 2.4))
  parts.push(geo105Arc(cx, cy, 52, -Math.PI / 2, -Math.PI / 4, c105.orange, 2.6))
  parts.push(geo105Txt(cx + 14, cy - 62, 'α = 45°', 12.5, c105.orange, 'start', '700'))
  parts.push(geo105Txt(cx + 60, (cy + bndY) / 2, 'r = 5', 12, c105.ink, 'start'))
  parts.push(geo105Txt(cx, cy - R + 22, 'cap A = 46.0075592', 12.5, c105.amber, 'middle', '700'))
  parts.push(geo105Dot(cx, cy, c105.red, 4.5))
  parts.push(geo105Txt(cx + 10, cy + 18, 'centre = the cone’s apex', 11, c105.red, 'start'))
  parts.push(geo105Line(140, 336, 500, 336, c105.sep, 1.6))
  parts.push(geo105Txt(320, 354, 'step 1 (machine): Ω = 2π(1 − cos 45°) = 2π(1 − 0.7071068) = 1.8403024 sr', 12, c105.ink))
  parts.push(geo105Txt(320, 371, 'step 2 (cap area): A = Ω r² = 1.8403024 × 5² = 46.0075592 — the machine then the definition', 12, c105.teal))
  return geo105Svg(640, 392, 'A sphere of radius 5 with the spherical cap cut by a cone of half angle 45 degrees', 'A sphere drawn as a circle with dashed equator; a shaded cap around the top pole bounded by a small dashed circle at colatitude 45 degrees; the dashed axis from centre to pole and the solid radius to the rim make a true 45-degree angle marked orange; the cap is labelled A = 46.0075592 and the two worked steps are listed below.', parts)
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the inverse-square ladder for Exercise L4-11   */
/* (the α = 60° cone at r = 1, 2, 3). Apex (320, 60); edges at screen  */
/* 60°/120°; arcs at r = 70, 140, 210 px — true 1 : 2 : 3 spacing      */
/* ------------------------------------------------------------------ */
const geo105S3 = (): string => {
  const parts: string[] = []
  const ax = 320, ay = 60
  const rads = [70, 140, 210]
  const cols = [c105.mid, c105.amber, c105.orange]
  const areas = ['A = π = 3.1415927', 'A = 4π = 12.5663706', 'A = 9π = 28.2743339']
  const rLabels = ['r = 1', 'r = 2', 'r = 3']
  parts.push(geo105Txt(320, 24, 'EXERCISE: ONE CONE, THREE SPHERES — THE PATCH GROWS AS r²', 13, c105.ink, 'middle', '700'))
  parts.push(geo105Sector(ax, ay, 210, -60, -120, c105.panel2, 0.45))
  parts.push(geo105Line(ax, ay, ax + 218, ay + 218, c105.ink, 2.6))
  parts.push(geo105Line(ax, ay, ax - 218, ay + 218, c105.ink, 2.6))
  parts.push(geo105Line(ax, ay, ax, ay + 228, c105.teal, 1.8, '6 5'))
  for (let i = 0; i < 3; i++) {
    const r = rads[i], ex = ax + r, ey = ay + r * Math.sin((60 * Math.PI) / 180)
    parts.push(geo105Arc(ax, ay, r, (60 * Math.PI) / 180, (120 * Math.PI) / 180, cols[i], 2.8))
    parts.push(geo105Txt(ex + 10, ey + 4, areas[i], 11.5, cols[i], 'start', '700'))
    parts.push(geo105Txt(ax - 12, ay + r * 0.55, rLabels[i], 11, c105.teal, 'end'))
  }
  parts.push(geo105Dot(ax, ay, c105.red, 4.5))
  parts.push(geo105Txt(ax + 10, ay + 16, 'apex', 11, c105.red, 'start'))
  parts.push(geo105Txt(ax + 12, ay + 96, 'Ω = π sr at ALL three distances', 11.5, c105.teal, 'start', '700'))
  parts.push(geo105Line(120, 316, 520, 316, c105.sep, 1.6))
  parts.push(geo105Txt(320, 336, 'the machine fixes Ω = 2π(1 − cos 60°) = π ≈ 3.1415927 sr once and for all', 12, c105.ink))
  parts.push(geo105Txt(320, 354, 'the definition wraps A = Ω r²: π → 4π → 9π — ratios exactly 1 : 4 : 9', 12, c105.teal))
  parts.push(geo105Txt(320, 372, 'the same steady light spread over 4×, then 9×, the area: brightness 100 → 25 → 11.1111111', 12, c105.amber))
  return geo105Svg(640, 392, 'One cone of half angle 60 degrees wrapping caps of area pi, 4 pi and 9 pi at radii 1, 2 and 3', 'A cone opening downward from an apex with a dashed vertical axis; three arcs spanning the cone at true 1:2:3 spacing, labelled A = pi, A = 4 pi and A = 9 pi with radii r = 1, 2, 3 along the axis; the note that the solid angle is pi steradians at all three distances and the brightness ladder 100, 25, 11.1111111.', parts)
}

/* -- FIGURE TAIL (figures land above this line) -- */

export const lessonGeo105: Lesson = {
  id: 'geo-half-angle-and-solid-angle-at-the-vertex',
  number: '10.5',
  title: 'Relation in Half Angle of Cone and Solid Angle at Vertex',
  concepts: ['half angle', 'apex right triangle', 'solid angle', 'steradian', 'spherical cap', 'the 2π(1−cos α) machine', 'SI derived unit'],
  objectives: [
    'Re-derive the apex right triangle r² + h² = l² from the through-axis cross-section and read off the three ratios of the half angle: sin(θ/2) = r/l, cos(θ/2) = h/l, tan(θ/2) = r/h — witnessed on the 6-8-10 and 5-12-13 cones',
    'Define solid angle and the steradian ω = A/r² as the sphere-side sibling of the radian’s arc = rθ, and census the full sphere (4π sr ≈ 12.5663706) and the hemisphere (2π sr ≈ 6.2831853)',
    'State the 2π(1−cos α) machine and VERIFY it by Simpson integration to within 1e-6 at α = 90°, 60° and 30° — with the honest flag that the exact antiderivative belongs to Integral Calculus',
    'Run the machine backwards (Ω = π forces α = 60°) and price the witness cones: the 6-8-10 cone at 0.4π ≈ 1.2566371 sr and the 5-12-13 flashlight at 2π/13 ≈ 0.4833219 sr',
    'Derive the inverse-square consequence A = Ω r² — the same cone at distance 2r covers 4A — and connect it to why light and signal strength fall as 1/r²',
    'Convert fluently among half angle, apex angle (field of view) and solid angle in exam-style beam and view-cone questions: the lighthouse sweep, the phone-camera FOV of ≈ 45.2°',
  ],
  prerequisites: ['geo-pyramids-cones-and-frustums', 'geo-spheres-hemispheres-and-combinations-of-solids', 'geo-cross-sections-and-solids-of-revolution'],
  sources: ['geo-ch10-master-plan'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. opening — two answers to one question                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Two answers to one question: how wide is a beam?' },
    {
      kind: 'para',
      text: 'Switch on a torch in a dark room and the light leaves the bulb as a cone — you can see the cone in the dust motes, a round patch on the far wall, brighter in the middle, fading at the rim. Now ask the question this lesson answers: how WIDE is that cone? Curiously, there are two good answers, and they are not the same answer. The first is the plane angle at the apex: the cone’s sides make some angle θ at the bulb, and half of it — the half angle θ/2 — says how far the beam’s rim leans off the axis. The second answer is stranger and stronger: the beam’s rim, extended, cuts a patch out of an imaginary sphere wrapped around the bulb, and the AREA of that patch, divided by the square of the sphere’s radius, is a new kind of angle — a solid angle, measured in steradians — that says how much of the whole sky the beam owns.',
    },
    {
      kind: 'para',
      text: 'The two answers are related, and the relation is the title of this lesson: a cone of half angle α owns a solid angle of exactly $2\\pi(1 - \\cos\\alpha)$ steradians. That machine — one line long, half of it the humble cosine — is the last formula of the solids chapter, and it is the hinge on which geometry swings outward. Plane angle told us how a circle bends at a point; solid angle tells us how a cone spreads through space. Engineers use it to rate loudspeakers and antennas; photographers use it when they quote a lens’s field of view; astronomers use it when they say the moon covers about 0.0006 sr of the sky. Every one of those numbers is this lesson’s machine wearing a different uniform.',
    },
    {
      kind: 'para',
      text: 'Everything we need is already on the table. Lesson 10.3 built the cone and its slant height; Lesson 10.4 priced the sphere and the hemisphere; and the circle work of Chapter 6 gave us the radian, the arc machine $s = r\\theta$. This lesson bolts the cone to the sphere at a common apex and lets the two machines shake hands. By the end you will price a torch beam, a lighthouse sweep and a phone camera’s field of view with the same one-line machine — and you will know precisely which parts are proved, which are verified, and which belong to the calculus course waiting down the corridor.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The last lesson of the solids chapter points outward',
      text: 'Chapter 10 began inside the solids: prisms, cylinders, pyramids, cones, spheres — measuring their skins and their flesh. This final lesson turns the family inside out: instead of asking how much SPACE a solid encloses, we stand at its apex and ask how much of the surrounding sky it commands. A cone is no longer a thing to be filled but an angle to be broadcast — the shape of a beam, a view, a broadcast, a threat. The solid angle is the natural unit of that broadcast, and it will meet you again in physics (flux, radiation, field of view) exactly where geometry leaves it here.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        '(i) The plane answer: the half angle θ/2 at the apex, read off the apex right triangle — sin(θ/2) = r/l, cos(θ/2) = h/l, tan(θ/2) = r/h.',
        '(ii) The space answer: the solid angle Ω in steradians, the cap area A that the cone cuts on a sphere of radius r about the apex, divided by r².',
        '(iii) The bridge: Ω = 2π(1 − cos α) — half angle in, solid angle out; verified by our own Simpson integration, owned honestly by calculus.',
      ],
    },

    /* -------------------------------------------------------------- */
    /* 2. the apex right triangle and the half angle                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The apex right triangle and the half angle' },
    {
      kind: 'para',
      text: 'Cut the cone with a plane through its apex and its axis. Lesson 10.3 already drew this slice; now we use it as a machine. The section is an isosceles triangle: its two equal sides are slant generators of length l, its base is a full diameter 2r of the base circle, and its altitude is the axis of height h. Because the axis stands perpendicular on the base plane, the radius to the rim, the axis, and any one generator form a right triangle — the apex right triangle — with legs r and h and hypotenuse l. Pythagoras, re-earned inside the cone: $r^{2} + h^{2} = l^{2}$. For the witness cone of radius 6 and height 8, the slant is 10 exactly: $36 + 64 = 100$. The same triangle in a 5-12-13 coat gives slant 13: $25 + 144 = 169$.',
    },
    {
      kind: 'figure',
      caption: 'The apex right triangle of the 6-8-10 cone, drawn true to scale (the screen triangle really has sides 180, 240, 300 pixels — the 6-8-10 triple times 30). The dashed teal axis drops from the apex to the base centre; the blue radius runs to the rim; the red square marks the right angle between them. The orange arc at the apex is the half angle θ/2 = 36.8698976°, and the three ratios 0.6, 0.8 and 0.75 are read straight off the triangle’s sides.',
      svg: geo105B1('The apex right triangle of a cone with base radius 6, height 8 and slant 10, drawn true to scale', 'A cone outline with its shaded through-axis cross-section: the dashed height axis of length 8 drops from the apex to the base centre, the radius of length 6 runs to the rim at a red right angle, the slant of length 10 completes the right triangle, and the orange half-angle arc at the apex is labelled 36.8698976 degrees with the ratios sin 0.6, cos 0.8 and tan 0.75 listed below.'),
    },
    {
      kind: 'para',
      text: 'The apex angle θ — the full opening of the cone between two opposite generators — is bisected by the axis, because the cross-section is isosceles and the altitude of an isosceles triangle bisects its apex angle. So the axis splits θ into two equal halves, and the half angle θ/2 lives inside the apex right triangle as the angle at the apex between the axis and one generator. Now the whole trigonometric story of the cone collapses into one triangle: θ/2 is opposite the radius r, adjacent to the height h, and backed by the slant l. The three ratios are not definitions to memorise but side-pairs to read: opposite over hypotenuse, adjacent over hypotenuse, opposite over adjacent.',
    },
    {
      kind: 'derivation',
      title: 'The three ratios of the half angle, derived from one triangle',
      statement: 'Claim: in a right circular cone of base radius r, height h and slant l, the half angle θ/2 at the apex satisfies $\\sin\\tfrac{\\theta}{2} = \\tfrac{r}{l}$, $\\cos\\tfrac{\\theta}{2} = \\tfrac{h}{l}$ and $\\tan\\tfrac{\\theta}{2} = \\tfrac{r}{h}$, with $r^{2} + h^{2} = l^{2}$. Every step is one glance at the apex right triangle.',
      steps: [
        {
          label: 'The cross-section through the axis',
          formula: '\\text{section} = \\triangle\\,\\text{apex} + \\text{diameter}; \\quad OA = OB = l',
          explanation: 'The plane through the apex and the axis cuts the cone in an isosceles triangle: the two equal sides are generators (all of length l — that is what makes the cone right circular), the base is a diameter 2r, the altitude is the axis h.',
        },
        {
          label: 'Pythagoras earns the slant',
          formula: 'l^{2} = r^{2} + h^{2}',
          explanation: 'The axis is perpendicular to the base plane, so radius, axis and generator form a right triangle at the base centre. Witness: r = 6, h = 8 give l = 10 exactly, since 36 + 64 = 100; and 25 + 144 = 169 gives l = 13 for the 5-12-13 cone.',
        },
        {
          label: 'The axis bisects the apex angle',
          formula: '\\angle(\\text{axis},\\text{generator}) = \\tfrac{\\theta}{2}',
          explanation: 'In the isosceles cross-section the altitude from the apex is also the angle bisector, so each generator makes the same half angle θ/2 with the axis. The half angle is therefore an angle OF the right triangle — opposite the leg r, adjacent to the leg h, hypotenuse l.',
        },
        {
          label: 'Read the ratios off the sides',
          formula: '\\sin\\tfrac{\\theta}{2} = \\tfrac{r}{l}, \\quad \\cos\\tfrac{\\theta}{2} = \\tfrac{h}{l}, \\quad \\tan\\tfrac{\\theta}{2} = \\tfrac{r}{h}',
          explanation: 'Opposite/hypotenuse pairs the radius with the slant; adjacent/hypotenuse pairs the height with the slant; opposite/adjacent pairs radius with height. Three ratios, one triangle, nothing asserted — each is a quotient of two sides you can point at.',
        },
        {
          label: 'The 6-8-10 witness, in decimals',
          formula: '\\sin\\tfrac{\\theta}{2} = 0.6, \\; \\cos\\tfrac{\\theta}{2} = 0.8, \\; \\tan\\tfrac{\\theta}{2} = 0.75',
          explanation: 'The engine inverts the sine: arcsin(0.6) = 36.8698976° to seven decimals, so the full apex angle is θ = 73.7397953°. Note the check that costs nothing: arctan(6/8) = arctan(0.75) returns the same 36.8698976° — two ratios, one angle, as the triangle promised.',
        },
      ],
      result: 'sin(θ/2) = r/l, cos(θ/2) = h/l, tan(θ/2) = r/h, with r² + h² = l²; the 6-8-10 cone gives 0.6, 0.8, 0.75 and half angle 36.8698976° (apex 73.7397953°) — all read off one right triangle.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Half angle is half the APEX angle — not half of anything else',
      text: 'The exam’s favourite trap in this topic is a swap of halves. θ/2 is half of the apex angle θ (the full opening between opposite generators). It is NOT half the height, NOT the angle at the base, and NOT the angle between a generator and the base plane. The chain that never fails: apex angle θ → bisect it → θ/2 sits in the apex right triangle → sin(θ/2) = r/l, cos(θ/2) = h/l, tan(θ/2) = r/h. If you ever compute an angle bigger than 90° for a cone’s half angle, stop — you have grabbed the wrong angle by the neck: a half angle of a cone is always less than 90°.',
    },
    {
      kind: 'para',
      text: 'Now aim the triangle at something that is not a diagram: a torch. A flashlight throws a cone of light, and its beam’s half angle is exactly this θ/2 — the angle the beam’s rim leans off the torch’s axis. Our witness is a beam whose bright disc has radius 5 on a wall 12 units away: the edge ray runs 13 (5-12-13, again), so $\\sin\\tfrac{\\theta}{2} = \\tfrac{5}{13} = 0.3846154$, $\\cos\\tfrac{\\theta}{2} = \\tfrac{12}{13} = 0.9230769$, $\\tan\\tfrac{\\theta}{2} = \\tfrac{5}{12} = 0.4166667$, and the half angle is 22.6198649° — a comfortably narrow beam, about as wide as a phone camera’s field of view, which is no coincidence: Illustration 2 will measure a phone lens with exactly this triangle. The full apex angle, doubled, is 45.2397299° — the beam’s field of view.',
    },
    {
      kind: 'figure',
      caption: 'The 5-12-13 flashlight cone, true to scale: the drawn beam really leans at 22.6198649° off its dashed axis (screen sides 120, 288, 312 pixels = 5-12-13 times 24). The amber wedge is the beam; the ellipse at distance 12 is the bright disc of radius 5; the orange arc is the half angle, and its faint mirror below completes the full apex angle θ = 45.2397299° — the field of view the beam sweeps at one instant.',
      svg: geo105B2('A flashlight beam drawn as a true-to-scale cone: half-width 5 at distance 12, edge ray 13, half-angle 22.6198649 degrees', 'A torch body on the left emits an amber wedge widening to the right; the dashed axis runs 12 units to a shaded elliptical beam disc of radius 5; the slanted edge ray measures 13; the orange half-angle arc is labelled 22.6198649 degrees and the full apex angle 45.2397299 degrees; the ratios 5/13, 12/13 and 5/12 are listed below.'),
    },

    /* -------------------------------------------------------------- */
    /* 3. from plane angle to solid angle: meet the steradian         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'From plane angle to solid angle: meet the steradian' },
    {
      kind: 'para',
      text: 'Before the sphere-side machine, recall the circle-side one — because solid angle is built on the same idea, one dimension up. The radian, met in the circle chapters, measures a plane angle as a RATIO: stand at the centre of a circle of radius r, let an angle θ cut an arc of length s, and define θ = s/r. Arc = rθ is the whole machine: a full turn cuts the circumference 2πr, so a full turn measures $2\\pi$ radians ≈ 6.2831853 rad; a right angle cuts arc πr/2 and measures π/2 rad. No units of length survive in the ratio — the radian is dimensionless, a pure number, which is exactly why calculus formulas in later courses use radians silently and without conversion factors.',
    },
    {
      kind: 'figure',
      caption: 'The two ratio machines, side by side. Left: the radian — an angle θ at the centre cuts an arc s = rθ on a circle (drawn with θ = 60°, the arc highlighted amber); a full turn is 2π rad ≈ 6.2831853. Right: the steradian — a cone of half angle α cuts a cap of area A = ω r² on a sphere (drawn with α = 60°); a full sphere is 4π sr ≈ 12.5663706. Same idea, one dimension up: both are length-ratios, both live in the SI register.',
      svg: geo105B3('Two-panel plate: the radian machine arc s = r theta on a circle, and the steradian machine cap A = omega r squared on a sphere', 'Left panel: a circle with a 60-degree central angle between two radii, the amber arc labelled s equals r theta, and the note that a full turn is 2 pi radians. Right panel: a sphere with a shaded spherical cap of half angle 60 degrees from the pole, the cap labelled A equals omega r squared via a leader, the radius r marked, and the note that a full sphere is 4 pi steradians.'),
    },
    {
      kind: 'para',
      text: 'Now the sphere-side sibling. Wrap an imaginary sphere of radius r around the cone’s apex, with the apex at the sphere’s centre. The cone’s rim — every generator, extended to the sphere’s surface — traces a patch on the sphere called a spherical cap: a bowl-shaped region like the skin of a cap or the top of a globe above a latitude circle. The cap has a genuine surface area A, and here is the definition that turns it into an angle: the solid angle of the cone is the ratio ω = A/r². The geometry guarantees the definition is fair: shrink or grow the sphere and BOTH numerator and denominator scale as r², so the ratio is the same number on every sphere about that apex — one cone, one solid angle, no matter where you measure the cap. The unit of solid angle is the steradian, abbreviated sr: the sister of the radian in the SI register you met in Foundation Physics, chapter 1 — a derived unit, dimensionless like the radian, defined by an area-over-area² ratio rather than a length-over-length one.',
    },
    {
      kind: 'equation',
      latex: '\\omega = \\tfrac{A}{r^{2}} \\tag{10.5}',
      note: 'the steradian definition — A is the cap area the cone cuts on a sphere of radius r centred at the apex; the ratio is independent of r, so it is a property of the cone’s opening alone',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Solid angle and the steradian (SI derived unit)',
      text: 'The solid angle ω subtended by a cone at its apex is ω = A/r², where A is the area of the spherical cap the cone cuts on a sphere of radius r centred at the apex. The unit is the steradian (symbol sr), the SI derived unit of solid angle — the sphere-side sibling of the radian. One steradian is the solid angle that cuts a cap of area r² on the sphere of radius r: on the unit sphere, one steradian cuts a cap of area exactly 1. The full sphere carries 4π sr ≈ 12.5663706 sr — the whole sky; a hemisphere carries 2π sr ≈ 6.2831853 sr — half the sky. Like the radian, the steradian is dimensionless: area divided by area, a pure number.',
    },
    {
      kind: 'para',
      text: 'The unit sphere — the sphere of radius r = 1 centred at the apex — is the natural RULER for solid angle, because on it the definition collapses: ω = A/1² = A. The cap area IS the solid angle, numerically, on the spot. So census the sky by cutting caps on the unit sphere. The whole sphere: area $4\\pi(1)^{2} = 4\\pi$, so the full solid angle is 4π ≈ 12.5663706 sr — this is the “whole sky” number that Section 5’s fractions will divide by. The hemisphere — the cap from the top pole down to the equator, half angle α = 90° — carries exactly half: 2π ≈ 6.2831853 sr. And a cone of half angle 60° cuts a cap whose area, by the machine of the next section, is exactly π ≈ 3.1415927 on the unit sphere: a quarter of the sky.',
    },
    {
      kind: 'figure',
      caption: 'The unit sphere as the solid-angle ruler: the cone of half angle α = 60°, standing at the sphere’s centre, cuts the shaded cap of area A = π ≈ 3.1415927 — and on the unit sphere the area IS the solid angle, π sr. The dashed small circle is the cap’s rim (the cone’s generators landing on the sphere); the orange arc at the centre marks the true 60° between the pole axis and the radius to the rim. One quarter of the sky, cut by one angle.',
      svg: geo105B4('A unit sphere with the spherical cap cut by a cone of half angle 60 degrees: cap area pi on the unit sphere', 'A sphere of radius 1 drawn as a circle with dashed equator; a shaded cap around the top pole bounded by a small dashed circle; the dashed axis from centre to pole and the solid radius to the rim make a true 60-degree angle marked orange; the cap is labelled A equals pi and the caption notes the unit-sphere area equals the solid angle.'),
    },
    {
      kind: 'para',
      text: 'Keep the census honest with the face-count habit of Lesson 10.4: the full sky is 4π sr, half the sky is 2π sr, a quarter is π sr — and the census figures below make the fractions visible. But a census of three friendly angles is not a MACHINE: we need the solid angle of a cone of ANY half angle α, and that is one formula — the subject of the next section, stated, assembled from Lesson 10.4’s band law, and then verified independently by our own numerical integration.',
    },

    /* -------------------------------------------------------------- */
    /* 4. the 2π(1−cos α) machine, stated and verified                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The 2π(1−cos α) machine, stated and verified' },
    {
      kind: 'para',
      text: 'Here is the machine, in full dress: a cone of half angle α, standing at the centre of a sphere of radius r, cuts a spherical cap whose solid angle is $\\Omega = 2\\pi(1 - \\cos\\alpha)$ steradians — independent of r, a property of the cone’s opening alone. One line; one cosine; everything. It is the last formula of the solids chapter and the only one that measures an angle in AREA, and every beam, view and broadcast question you will meet reduces to plugging into it. This section states it, assembles it honestly from a law you already own, verifies it numerically to six decimal places with our own integration, and then runs it backwards.',
    },
    {
      kind: 'para',
      text: 'The honest flag comes first, as it did in Lesson 10.4. The exact cap area — and therefore the exact machine — is a fact of Integral Calculus: the cap is a stack of infinitely many thin latitude rings, and adding them exactly needs the antiderivative of the sine. What THIS lesson does is the verify-and-name discipline: we assemble the machine from Lesson 10.4’s band law (whose deep proof was flagged to calculus there), we re-derive it as a ring census whose sum is the integral $2\\pi\\int_{0}^{\\alpha}\\sin\\theta\\, d\\theta$, we do NOT claim to evaluate that integral exactly — and then we verify it numerically: our own Simpson integration reproduces $2\\pi(1-\\cos\\alpha)$ at every witness to within 1e-6, and the convergence study in the exercises shows the error falling by a factor of about 16 with each doubling of panels, the signature of a correct fourth-order method agreeing with a correct formula. Call it: the machine is certified numerically here; its exact antiderivative is named for calculus, and never claimed.',
    },
    {
      kind: 'equation',
      latex: '\\Omega = 2\\pi\\,(1 - \\cos\\alpha) \\tag{10.6}',
      note: 'the solid angle of a cone of half angle α, in steradians — the machine of this lesson; certified by Simpson integration to 1e-6 at α = 90°, 60°, 30°; the exact antiderivative belongs to Integral Calculus',
    },
    {
      kind: 'derivation',
      title: 'Assembling the machine from the band law — then verifying it numerically',
      statement: 'Claim: a cone of half angle α cuts a solid angle $\\Omega = 2\\pi(1 - \\cos\\alpha)$ sr. The assembly uses only Lesson 10.4’s band law on a sphere of radius r; the verification is our own Simpson integration of the ring census.',
      steps: [
        {
          label: 'The cap is a band of known height',
          formula: 'h_{\\text{cap}} = r - r\\cos\\alpha = r(1 - \\cos\\alpha)',
          explanation: 'The cap runs from the top pole (colatitude 0) down to the rim circle at colatitude α. The rim sits a distance r·cos α above the centre, so the cap’s height — the distance from pole-plane to rim-plane — is r minus r cos α. On the unit sphere with α = 60°: height = 1 − 0.5 = 0.5.',
        },
        {
          label: 'Apply the band law of Lesson 10.4',
          formula: 'A = 2\\pi r\\, h_{\\text{cap}} = 2\\pi r^{2}(1 - \\cos\\alpha)',
          explanation: 'The band law said: curved area of any band of height h on a sphere of radius R is 2πRh — wherever the band sits. The cap is the band of height r(1 − cos α) starting at the pole, so its area is 2πr · r(1 − cos α). On the unit sphere at α = 60°: A = 2π · 0.5 = π — the cap of Figure B4, priced.',
        },
        {
          label: 'Divide by r² to get solid angle',
          formula: '\\Omega = \\tfrac{A}{r^{2}} = 2\\pi(1 - \\cos\\alpha)',
          explanation: 'The steradian definition does the rest: the r² cancels, and the machine reads half angle in, steradians out. Note what the formula gives at its boundary posts: α = 0 gives Ω = 0 (no cone, no angle) and α = 180° gives 2π(1 + 1) = 4π — the whole sky, the full sphere’s census. The machine starts at nothing and ends at everything.',
        },
        {
          label: 'The ring census (what calculus owns)',
          formula: '\\Omega = 2\\pi \\int_{0}^{\\alpha} \\sin\\theta\\, d\\theta',
          explanation: 'Slice the cap into thin latitude rings at colatitude θ: a ring of angular width dθ has circumference 2πr sinθ and slant width r dθ, so its area is 2πr² sinθ dθ; dividing by r², the solid angle is the sum 2π∫ sinθ dθ. The EXACT antiderivative of sinθ — the step that turns the sum into 2π(1 − cos α) — is Fundamental-Calculus material, and we flag it rather than use it.',
        },
        {
          label: 'Simpson verification (ours, honest)',
          formula: '\\Omega_{\\text{Simpson}}(n=64) - 2\\pi(1-\\cos\\alpha) < 10^{-6}',
          explanation: 'We integrate 2π∫₀ᵅ sinθ dθ by composite Simpson with 64 panels: at α = 90° the machine says 6.2831853 and Simpson returns 6.2831853198 — deviation 1.3e-8; at α = 60°, machine π = 3.1415927, Simpson 3.1415926548, deviation 1.3e-9; at α = 30°, machine 0.8417872, Simpson 0.8417872145, deviation 2.1e-11. Every witness agrees to well inside 1e-6: the numerics certify the machine.',
        },
      ],
      result: 'Ω = 2π(1 − cos α) sr: assembled from the band law + the steradian definition, re-derived as a ring census, verified by Simpson to 1e-6 at α = 90°, 60°, 30° — with the exact antiderivative honestly flagged to Integral Calculus.',
    },
    {
      kind: 'table',
      caption: 'The machine’s witness census: solid angle and share of the full sky (4π ≈ 12.5663706 sr) for four half angles. Every Ω is machine-exact; the α = 45° row uses cos 45° = 0.7071068. The engine recomputed each decimal, and Simpson with 64 panels reproduces each to better than 1e-6.',
      head: ['half angle α', 'cos α', 'Ω = 2π(1 − cos α)', 'sr (7 d.p.)', 'share of the full sky'],
      rows: [
        ['30°', '0.8660254', '2π(1 − √3/2)', '0.8417872', '6.6987% — a thin cone'],
        ['45°', '0.7071068', '2π(1 − √2/2)', '1.8403024', '14.6447% — a phone-camera cone'],
        ['60°', '0.5', '2π · ½ = π', '3.1415927', '25% exactly — a quarter of the sky'],
        ['90°', '0', '2π', '6.2831853', '50% exactly — half the sky (hemisphere)'],
      ],
    },
    {
      kind: 'figure',
      caption: 'The machine drawn as a curve: Ω against half angle α from 0° to 90°. The curve leaves zero flat and steepens — small cones are cheap in solid angle — then climbs to 2π = 6.2831853 at α = 90°, the hemisphere. The three pinned witnesses are dropped on with dashed guides: 30° → 0.8417872, 60° → π = 3.1415927, 90° → 2π = 6.2831853. The curve is the machine 2π(1 − cos α) sampled every 5°; Simpson integration (n = 64) reproduces every witness to within 1e-6.',
      svg: geo105B5('Graph of the solid-angle machine: Omega against half angle alpha from 0 to 90 degrees, with witnesses at 30, 60 and 90 degrees', 'Axes with Omega in steradians up to 2 pi and alpha in degrees up to 90; a smooth rising curve from the origin flattening none, steepening through the quarter-sky point pi at 60 degrees up to 2 pi at 90 degrees; dashed drop lines and orange dots mark the three witnesses with their machine values labelled.'),
    },
    {
      kind: 'para',
      text: 'Run the machine BACKWARDS and it becomes a finder of angles: given a solid angle, the half angle follows from $\\cos\\alpha = 1 - \\tfrac{\\Omega}{2\\pi}$. Ask for the cone that owns exactly π sr — a quarter of the sky — and the machine answers $\\cos\\alpha = 1 - \\tfrac{\\pi}{2\\pi} = \\tfrac{1}{2}$, so α = 60° exactly: the quarter-sky cone is the sixty-degree cone, no approximations. Ask for 0.4π sr and the answer is $\\cos\\alpha = 0.8$: α = 36.8698976°, and Section 2’s witness snaps into place — the 6-8-10 cone is the 0.4π cone, recognised from the other side. Ask for 2π/13 sr and $\\cos\\alpha = \\tfrac{12}{13}$: α = 22.6198649°, the 5-12-13 flashlight again. Every witness of Section 2 is a machine output wearing a triangle’s clothes, and that round trip — triangle to steradians to triangle — is the fluency the exam buys with this formula.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Degrees in the geometry, radians in the cosine',
      text: 'The machine eats an ANGLE, and your calculator eats a NUMBER — the mismatch is the classic silent killer. cos α in $2\\pi(1 - \\cos\\alpha)$ means the cosine of the angle α, so on a calculator α must be entered in the angle’s own measure: for α = 30°, that is cos 30° = 0.8660254 — the calculator’s degree mode — or equivalently cos(π/6) in radian mode, π/6 = 0.5235988. Punch cos(30) into a radian-mode calculator instead and you get 0.1542514 — the machine then returns 5.3139949 sr, 42.29% of the sky for a cone that is visibly a thin sliver. The self-check that never fails: run a WITNESS through the same keystrokes first — α = 60° must return π = 3.1415927, straight from the census table above; if it does not, the mode was wrong, and every following answer is worthless.',
    },

    /* -------------------------------------------------------------- */
    /* 5. pricing the witness cones; the inverse-square law           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Pricing the witness cones — and earning the inverse-square law' },
    {
      kind: 'para',
      text: 'Now the two triangles of Section 2 get their solid-angle price tags. The 6-8-10 cone: $\\cos\\tfrac{\\theta}{2} = 0.8$, so $\\Omega = 2\\pi(1 - 0.8) = 2\\pi \\times 0.2 = 0.4\\pi = \\tfrac{2\\pi}{5} \\approx 1.2566371$ sr — one tenth of the full sky, since $0.4\\pi$ over $4\\pi$ is exactly 1/10. The 5-12-13 flashlight: $\\cos\\tfrac{\\theta}{2} = \\tfrac{12}{13}$, so $\\Omega = 2\\pi(1 - \\tfrac{12}{13}) = 2\\pi \\times \\tfrac{1}{13} = \\tfrac{2\\pi}{13} \\approx 0.4833219$ sr — one twenty-sixth of the sky ($\\tfrac{2\\pi/13}{4\\pi} = \\tfrac{1}{26}$), about 3.8462%. Notice what the machine did NOT use: neither r, nor h, nor l, nor the absolute size of anything. The 3-4-5 cone — the 6-8-10 cone scaled by half — prices the SAME 1.2566371 sr, because similar cones share an apex angle and solid angle is a property of shape, not size. Double a cone’s every length and it lights the same fraction of the sky.',
    },
    {
      kind: 'table',
      caption: 'The witness-cone census: apex right triangle, half angle (7 d.p.), apex angle θ, and the machine’s solid-angle price, with the share of the full sky. The 3-4-5 row is the 6-8-10 row’s half-scale twin — same shape, same price. All decimals engine-recomputed; the two pinned witnesses are the 6-8-10 and the 5-12-13.',
      head: ['cone (r, h, l)', 'cos(θ/2) = h/l', 'half angle θ/2', 'apex angle θ', 'Ω (sr)', 'share of sky'],
      rows: [
        ['3-4-5 (half-scale twin)', '0.8', '36.8698976°', '73.7397953°', '0.4π = 2π/5 = 1.2566371', '1/10'],
        ['6-8-10 (witness)', '0.8', '36.8698976°', '73.7397953°', '0.4π = 2π/5 = 1.2566371', '1/10'],
        ['5-12-13 (flashlight)', '12/13 = 0.9230769', '22.6198649°', '45.2397299°', '2π/13 = 0.4833219', '1/26'],
        ['8-15-17', '15/17 = 0.8823529', '28.0724869°', '56.1449739°', '4π/17 = 0.7391983', '1/17'],
        ['12-35-37', '35/37 = 0.9459459', '18.9246444°', '37.8492888°', '4π/37 = 0.3396316', '1/37'],
        ['r = h (α = 45°)', '√2/2 = 0.7071068', '45.0000000°', '90.0000000°', '2π(1 − √2/2) = 1.8403024', '≈ 14.64%'],
      ],
    },
    {
      kind: 'para',
      text: 'One more consequence — the one that makes solid angle the physicist’s favourite angle. Keep the cone FIXED and let the sphere around its apex grow: the machine says Ω never changes, but the cap area it wraps is $A = \\Omega\\, r^{2}$. At r = 1 the α = 60° cone wraps A = π ≈ 3.1415927; at r = 2 the SAME cone wraps A = 4π ≈ 12.5663706; at r = 3, A = 9π ≈ 28.2743339. Double the distance and the patch QUADRUPLES; triple it and the patch NINE-folds — the patch grows as the SQUARE of the distance. Turn that around and you have the inverse-square law: the same beam’s energy, spread over an area growing as r², delivers per unit area an intensity falling as 1/r². A lamp that reads 100 units of brightness at 1 metre reads 25 at 2 metres and about 11.1 at 3 — not because the lamp weakens, but because the same solid angle must paint four times, then nine times, the sphere.',
    },
    {
      kind: 'figure',
      caption: 'The inverse-square pair, drawn to a common apex: the same α = 60° cone wraps a cap of area A = π at r = 1 (inner arc) and A = 4π at r = 2 (outer arc) — the solid angle Ω = π sr is identical at both distances, and the patch grew by the square of 2. The endpoints of both cap arcs ride the cone’s generators, true to scale for ±30° off the axis.',
      svg: geo105B6('One cone with two concentric cap arcs: the same solid angle Omega cuts area pi at radius 1 and area 4 pi at radius 2', 'A cone opening downward from an apex with a dashed axis; two arcs spanning the cone, the inner shaded blue labelled A equals pi at radius 1 and the outer shaded violet labelled A equals 4 pi at radius 2; labels r = 1 and r = 2 at the arc endpoints, with the note that Omega is pi steradians at both distances.'),
    },
    {
      kind: 'derivation',
      title: 'The inverse-square law, earned geometrically',
      statement: 'Claim: a fixed cone of solid angle Ω wraps a cap of area $A = \\Omega\\, r^{2}$ on the sphere of radius r — so areas go as r², and any fixed flux through the cone spreads per unit area as 1/r².',
      steps: [
        {
          label: 'The definition rearranged',
          formula: 'A = \\omega\\, r^{2}',
          explanation: 'The steradian definition ω = A/r² rearranges to A = ω r². With the cone fixed, ω is a constant of the cone — the machine of Equation (10.6) computed it once and for all.',
        },
        {
          label: 'Witness the squaring',
          formula: 'A(2r) = \\omega\\,(2r)^{2} = 4\\omega r^{2} = 4A',
          explanation: 'Distance doubles, the factor (2r)² = 4r² quadruples the area: the α = 60° witness runs π = 3.1415927 → 4π = 12.5663706, exactly 4×; tripling gives 9π = 28.2743339, exactly 9×. The ratio A(2r)/A(r) = 4 is exact, not approximate.',
        },
        {
          label: 'Same cone, thinner paint',
          formula: '\\text{intensity} \\propto \\tfrac{1}{A} \\propto \\tfrac{1}{r^{2}}',
          explanation: 'Whatever flows steadily through the cone per second — light, sound power, radio signal — is spread over the cap A. Per unit area it divides by r²: brightness 100 → 25 → 11.1111111 at r = 1, 2, 3 (100/9 = 11.1111111). Nothing decays; the paint just spreads.',
        },
        {
          label: 'Why lamps and routers agree',
          formula: 'E = \\dfrac{P_{\\Omega}}{A} = \\dfrac{P_{\\Omega}}{\\Omega\\, r^{2}} \\Rightarrow E \\propto \\dfrac{1}{r^{2}}',
          explanation: 'A source radiating power P into our cone delivers P per steradian of its beam; at distance r the beam’s cross-section is Ω r², so the power per unit area is P/A — falling as 1/r² with the cone’s Ω as the constant of proportionality. The inverse-square law of physics is this geometry, worn to work.',
        },
      ],
      result: 'A = Ω r²: same cone at 2r covers 4A (π → 4π exactly; → 9π at 3r); intensity per unit area falls as 1/r² — the inverse-square law is the steradian definition read at two distances.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Shape, not size — the deep reason solid angle is useful',
      text: 'Every formula in this lesson is scale-free: the ratios sin = r/l, cos = h/l, tan = r/h divide two lengths of the same triangle; the steradian ω = A/r² divides two areas of the same sphere; the machine 2π(1 − cos α) eats only an angle. Nothing remembers whether the cone is a torch on your desk or a lighthouse on a rock. That is why one table of witness cones prices every similar cone at once, why Illustration 1 can price a lighthouse with the same numbers as a torch, and why the exercises can shrink and grow cones freely without touching the solid angle. When a question hides the size and shows only the shape, solid angle still knows the answer.',
    },

    /* -------------------------------------------------------------- */
    /* 6. the aptitude register: beams, views and sweeps              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The aptitude register: beams, views and sweeps' },
    {
      kind: 'para',
      text: 'Examiners rarely announce the half angle; they bury it. The most common burial is inside a slant-height question: the paper gives a cone’s base radius and its slant height — r and l — and asks for the half angle, the apex angle, or this lesson’s solid angle, quietly skipping the height. The honest route is to rebuild the apex right triangle and let Pythagoras supply the missing side: $h = \\sqrt{l^{2} - r^{2}}$. But notice what the triangle then hands you without any further work: the half angle sits opposite the radius and backed by the slant, so $\\sin\\tfrac{\\theta}{2} = \\tfrac{r}{l}$ directly — the height is not even needed for the angle. Witness: r = 6, l = 10 gives $\\sin\\tfrac{\\theta}{2} = 0.6$ and the half angle 36.8698976° in one keystroke; the 5-12-13 beam gives $\\tfrac{5}{13} = 0.3846154$ and 22.6198649°. The rule is derived, not asserted: opposite over hypotenuse, read off a triangle the question itself constructed. If instead the paper gives r and h, use $\\tan\\tfrac{\\theta}{2} = \\tfrac{r}{h}$; if it gives h and l, use $\\cos\\tfrac{\\theta}{2} = \\tfrac{h}{l}$; and whichever pair you hold, the third side is one Pythagoras away. Three possible givens, three ratios, one angle — the exam cannot ask a half-angle question this lesson has not already answered.',
    },
    {
      kind: 'para',
      text: 'The same discipline, pointed at the view-cone register. A camera’s field of view is the apex angle of its imaging cone, so the exam’s “sensor half-width 5 at focal distance 12” is the 5-12-13 triangle wearing a lens cap: $\\sin\\tfrac{\\theta}{2} = \\tfrac{5}{13}$, half angle 22.6198649°, field of view $\\theta = 45.2397299^{\\circ}$ — the ≈ 45.2° a spec sheet would print. Then the register’s second half: price the view in steradians, $\\Omega = 2\\pi(1 - \\cos\\tfrac{\\theta}{2}) = 2\\pi(1 - \\tfrac{12}{13}) = \\tfrac{2\\pi}{13} \\approx 0.4833219$ sr, one twenty-sixth of the scene sphere. And the machine runs backwards there too: a lens quoted as covering 1/26 of the scene must have $\\cos\\tfrac{\\theta}{2} = 1 - \\tfrac{\\Omega}{2\\pi} = \\tfrac{12}{13}$ — the same 22.6198649° recovered from the other side. Beam, view, sweep: every question in the register is triangle-then-machine, and Illustrations 1 and 2 walk the full chain twice.',
    },
    {
      kind: 'para',
      text: 'The lighthouse is the register’s sweep archetype, and it adds one new idea that costs nothing: a fan. The lamp’s cone has half angle α = 10° — a narrow pencil — and as the tower turns, the beam sweeps around the horizon. At any INSTANT the lit region is not the full cone but a fan: 20° wide in azimuth (Φ = 20°), ±10° in elevation. The fan’s solid angle is the machine’s azimuth slice: $\\Omega_{\\text{fan}} = \\Phi(1 - \\cos\\alpha)$ with Φ in radians — and the check that makes it trustworthy is that Φ = 2π collapses the fan back to the full machine $2\\pi(1 - \\cos\\alpha)$. Priced honestly: the instant fan owns $0.3490659 \\times 0.0151922469 = 0.0053031$ sr, while the FULL sweep — all azimuths, what the lamp commands per revolution — is $2\\pi(1 - \\cos 10^{\\circ}) = 0.0954557$ sr, about 0.7596% of the sky. Figure B7 draws the fan true to scale and prices the sea patches at two distances; Illustration 1 does the arithmetic line by line.',
    },
    {
      kind: 'figure',
      caption: 'The lighthouse sweep, drawn true to scale: the beam’s edges lean exactly 10° above and below the dashed sea-level axis (the drawn wedge really is the elevation cross-section of the α = 10° pencil), and the fan is 20° wide in azimuth. The two patch arcs ride the beam’s edges at 3 km and 6 km — at true 1 : 2 distances — and carry the machine’s patch areas ≈ 47,728 m² and ≈ 190,911 m²: double the distance, four times the patch, the inverse-square law of Section 5 at work on the sea.',
      svg: geo105B7('A lighthouse beam of half angle 10 degrees sweeping a fan 20 degrees wide in azimuth, with patch arcs at 3 km and 6 km', 'A lighthouse tower at the left with an amber lantern room; the shaded beam wedge opens rightward, its edges leaning exactly 10 degrees above and below the dashed horizontal axis marked as sea level; an orange arc marks the 10-degree half angle; two arcs across the beam at true 1 to 2 distances are labelled 3 km with patch area about 47,728 square metres and 6 km with about 190,911 square metres; summary lines give the full sweep 0.0954557 steradians, 0.7596 percent of the sky, and the instant fan 0.0053031 steradians.'),
    },
    {
      kind: 'para',
      text: 'One table now carries the whole census into the exam hall — every beam-shaped witness of the lesson consolidated on a single card: the three ratios read off each apex right triangle, the half angle and apex angle to seven decimals, the machine’s solid-angle price, and the share of the full sky. The two pinned witnesses lead the table; the two cousins (met in the exercises) show the pattern generalising. Nothing here is new — every entry is a recomputation of Sections 2 and 5 — but consolidation is its own skill: in an exam you rebuild ONE row by the triangle-then-machine chain, then check the whole row against this shape.',
    },
    {
      kind: 'table',
      caption: 'The consolidated cone census — the three ratios, the half angle and apex angle (7 d.p.), the machine’s solid angle, and the share of the full sky (4π ≈ 12.5663706 sr). The 6-8-10 and 5-12-13 rows are the pinned witnesses; 8-15-17 and 12-35-37 are the exercise cousins. Every decimal is engine-recomputed, and each Ω lands on an exact fraction of π.',
      head: ['cone (r, h, l)', 'sin(θ/2) = r/l', 'cos(θ/2) = h/l', 'tan(θ/2) = r/h', 'half angle θ/2', 'apex angle θ', 'Ω (sr)', 'share of sky'],
      rows: [
        ['6-8-10 (witness)', '0.6', '0.8', '0.75', '36.8698976°', '73.7397953°', '0.4π = 2π/5 = 1.2566371', '1/10'],
        ['5-12-13 (flashlight)', '5/13 = 0.3846154', '12/13 = 0.9230769', '5/12 = 0.4166667', '22.6198649°', '45.2397299°', '2π/13 = 0.4833219', '1/26'],
        ['8-15-17 (cousin)', '8/17 = 0.4705882', '15/17 = 0.8823529', '8/15 = 0.5333333', '28.0724869°', '56.1449739°', '4π/17 = 0.7391983', '1/17'],
        ['12-35-37 (cousin)', '12/37 = 0.3243243', '35/37 = 0.9459459', '12/35 = 0.3428571', '18.9246444°', '37.8492888°', '4π/37 = 0.3396316', '1/37'],
      ],
    },
    {
      kind: 'para',
      text: 'Notice the family secret the table whispers: the solid angle depends ONLY on cos(θ/2) = h/l, and through the machine that collapses to a fraction of π — the 6-8-10 cone pays 2π/5, the 5-12-13 pays 2π/13, the 8-15-17 pays 4π/17, the 12-35-37 pays 4π/37. The denominator of the fraction is read straight off the triple: whichever leg pairs with the slant in cos(θ/2). So even before touching a calculator, a triple like 8-15-17 announces its price: cos(θ/2) = 15/17, hence Ω = 2π(1 − 15/17) = 4π/17 ≈ 0.7391983 sr and a 1/17 share of the sky. The exercises drill exactly this recognition — triangle, fraction, price — until the chain runs in one breath.',
    },

    /* -------------------------------------------------------------- */
    /* Illustration 1 — the lighthouse sweep, priced with the machine  */
    /* -------------------------------------------------------------- */
    {
      kind: 'example',
      title: 'Illustration 1 — the lighthouse sweep, priced with the machine',
      steps: [
        'Set-up: a lighthouse lamp emits a narrow pencil of half angle $\\alpha = 10^{\\circ}$, and the tower turns so the fan is $\\Phi = 20^{\\circ} = 0.3490659$ rad wide in azimuth. Every number below is the harness engine’s, recomputed before this lesson shipped.',
        'The full sweep (all azimuths): the machine of Equation (10.6) gives $\\Omega = 2\\pi(1 - \\cos 10^{\\circ}) = 2\\pi \\times 0.0151922469 = 0.0954557$ sr.',
        'The sweep’s share of the sky: $\\tfrac{0.0954557}{4\\pi} = \\tfrac{1 - \\cos 10^{\\circ}}{2} = 0.0075961$ — about 0.7596% of the full sphere. For scale, the 30° cone of the census owns 0.8417872 sr — nearly nine times the whole sweep.',
        'The instant fan: the azimuth slice of the machine, $\\Omega_{\\text{fan}} = \\Phi(1 - \\cos\\alpha) = 0.3490659 \\times 0.0151922469 = 0.0053031$ sr. Trust check: feeding $\\Phi = 2\\pi$ returns $2\\pi(1 - \\cos\\alpha)$ exactly — the fan law contains the machine as the full-turn case.',
        'The sea patches: $A = \\Omega_{\\text{fan}}\\, d^{2}$ (the steradian definition read at distance d). At 3 km: $0.0053031 \\times (3000)^{2} \\approx 47{,}728$ m². At 6 km: $0.0053031 \\times (6000)^{2} \\approx 190{,}911$ m² — and the ratio is exactly $4$, from $(6000/3000)^{2}$: double the distance, four times the patch, the inverse-square law of Section 5 painted on the sea (the rounded patches carry it: $190{,}911.4 / 47{,}727.9 = 4.0000$ to five significant figures).',
        'Answer, in one line: the lamp commands a sweep of 0.0954557 sr (0.7596% of the sky); at any instant the fan holds 0.0053031 sr; and the bright patch grows ≈ 47,728 m² → ≈ 190,911 m² as the beam travels 3 km → 6 km.',
      ],
      answer: 'sweep Ω = 0.0954557 sr (0.7596% of the sky); instant fan Ω = 0.0053031 sr; patches ≈ 47,728 m² at 3 km and ≈ 190,911 m² at 6 km — ratio exactly 4.',
    },

    /* -------------------------------------------------------------- */
    /* Illustration 2 — the phone-camera field of view                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'example',
      title: 'Illustration 2 — the phone-camera field of view',
      steps: [
        'Set-up: a phone camera’s sensor half-width is 5 units at focal distance 12 (our own honest numbers — the exam will hand you its pair). The imaging cone’s edge ray runs $\\sqrt{5^{2} + 12^{2}} = 13$: the 5-12-13 triangle, wearing a lens.',
        'The half angle: $\\sin\\tfrac{\\theta}{2} = \\tfrac{5}{13} = 0.3846154$, so $\\tfrac{\\theta}{2} = \\arcsin(0.3846154) = 22.6198649^{\\circ}$. Trust check with the second ratio: $\\tan\\tfrac{\\theta}{2} = \\tfrac{5}{12} = 0.4166667$ and $\\arctan(0.4166667)$ returns the same 22.6198649° — two ratios, one angle, as the triangle promised.',
        'The field of view is the full apex angle: $\\theta = 2 \\times 22.6198649^{\\circ} = 45.2397299^{\\circ}$ — the ≈ 45.2° a spec sheet prints.',
        'The view in steradians: $\\cos\\tfrac{\\theta}{2} = \\tfrac{12}{13}$, so the machine gives $\\Omega = 2\\pi\\left(1 - \\tfrac{12}{13}\\right) = \\tfrac{2\\pi}{13} \\approx 0.4833219$ sr — one twenty-sixth of the scene sphere ($\\tfrac{2\\pi/13}{4\\pi} = \\tfrac{1}{26} = 0.0384615$).',
        'The round trip, as the exam plays it: quoted a lens covering 1/26 of the scene, $\\cos\\tfrac{\\theta}{2} = 1 - \\tfrac{\\Omega}{2\\pi} = 1 - \\tfrac{1}{13} = \\tfrac{12}{13}$ — the same 22.6198649° recovered from the solid angle alone. Triangle → steradians → triangle: the fluency this lesson sells.',
      ],
      answer: 'half angle 22.6198649°; field of view θ = 45.2397299° ≈ 45.2°; the view cone owns 2π/13 ≈ 0.4833219 sr — 1/26 of the scene sphere.',
    },

    /* -------------------------------------------------------------- */
    /* 7. the exam shape of this lesson                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The exam shape of this lesson' },
    {
      kind: 'para',
      text: 'No board or aptitude paper asks for a theory of solid angle; it asks costumed questions, and every costume here is the triangle-then-machine chain in different clothes. The first costume hides the half angle in a slant-height question: r and l given, height never mentioned — answer with $\\sin\\tfrac{\\theta}{2} = \\tfrac{r}{l}$ and let Pythagoras rest. The second is the field of view: half-width and throw given, the 5-12-13 chain, the apex angle doubled and quoted to one decimal. The third is the sweep: a fan or beam priced by the machine, then a patch area pulled out by $A = \\Omega\\, r^{2}$ at one or two distances — the inverse-square arithmetic dressed as navigation. The fourth is the backwards machine: a share of the sky given as a fraction, and the half angle demanded — $\\cos\\alpha = 1 - \\tfrac{\\Omega}{2\\pi}$, then the census table recognises the triangle. All four are drilled in the exercises below, at six levels of climb.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The four costumes, with the witness numbers',
      text: '(1) Slant-height burial: “cone with r = 6, l = 10 — find the half angle.” No height given; none needed: sin(θ/2) = 6/10 = 0.6 → 36.8698976°, apex 73.7397953°. The same question on r = 9, l = 15 returns the identical angles — shape, not size. (2) Field of view: “sensor half-width 5 at throw 12.” sin(θ/2) = 5/13 = 0.3846154 → FOV = 45.2397299° ≈ 45.2°, and the beam owns 2π/13 ≈ 0.4833219 sr. (3) The sweep: lighthouse at α = 10°, fan Φ = 20°: sweep 0.0954557 sr, fan 0.0053031 sr, patch ≈ 47,728 m² at 3 km and ≈ 190,911 m² at 6 km. (4) Backwards machine: “a cone owns 1/10 of the sky.” Ω = 0.4π, cos α = 0.8, α = 36.8698976° — the 6-8-10 cone recognised from the other side. The recurring traps: returning the apex angle where the half angle is asked (73.7397953° for 36.8698976°), quoting the sky SHARE as a solid angle, and entering degrees into a radian-mode cosine — run the α = 60° witness (must return π = 3.1415927) before trusting any keystroke.',
    },

    /* -------------------------------------------------------------- */
    /* quiz (key [3,0,1,4,2] — PINNED, exact 30142)                    */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'A cone has base radius $r = 6$ and slant height $l = 10$. What is its half angle?',
          options: [
            '30.0000000° — the machine’s thinnest pinned witness',
            '53.1301024° — arccos(0.6), the complement of the right ratio',
            '73.7397953° — the full apex angle of this cone',
            '36.8698976° — arcsin(0.6), from sin(θ/2) = r/l = 6/10',
            '45.0000000° — the r = h cone’s half angle',
          ],
          answer: 3,
          explain: 'The apex right triangle puts the half angle opposite the radius and backed by the slant, so $\\sin\\tfrac{\\theta}{2} = \\tfrac{r}{l} = \\tfrac{6}{10} = 0.6$ and $\\tfrac{\\theta}{2} = \\arcsin(0.6) = 36.8698976^{\\circ}$ — no height required. Option (a) quotes the 30° machine witness from the census table; nothing here is 30°. Option (b) reads the complement: arccos(0.6) = 53.1301024° is the angle that would need $\\cos\\tfrac{\\theta}{2} = 0.6$, i.e. h/l = 0.6 — the ratios swapped. Option (c) forgets to bisect: 73.7397953° is the full apex angle θ = 2 × 36.8698976°, the classic trap this lesson’s warn callout exists for. Option (e) imports the r = h cone, whose half angle is 45.0000000° — but 6 ≠ 8 here, so the slant is not √2 times the height. Trust check: arctan would need h = 8, and √(100 − 36) = 8 indeed, giving tan(θ/2) = 0.75 → 36.8698976° again.',
        },
        {
          q: 'What solid angle does a cone of half angle $\\alpha = 90^{\\circ}$ own, and what fraction of the sky is that?',
          options: [
            '2π ≈ 6.2831853 sr — exactly half the sky (the hemisphere)',
            '4π ≈ 12.5663706 sr — the whole sky',
            'π ≈ 3.1415927 sr — a quarter of the sky',
            'π/2 ≈ 1.5707963 sr — an eighth of the sky',
            '2π/3 ≈ 2.0943951 sr — a sixth of the sky',
          ],
          answer: 0,
          explain: 'The machine reads $\\Omega = 2\\pi(1 - \\cos 90^{\\circ}) = 2\\pi(1 - 0) = 2\\pi \\approx 6.2831853$ sr, and $\\tfrac{2\\pi}{4\\pi} = \\tfrac{1}{2}$: a 90° half angle is the hemisphere, the census number of Section 3. Option (b) is the FULL sphere — that is α = 180°, not 90°; the machine reaches 4π only at the degenerate cone that swallows everything. Option (c) is the α = 60° cone’s price — the quarter-sky witness. Option (d) guesses the machine is linear in α, which it is not: $2\\pi(1 - \\cos\\alpha)$ starts flat and steepens, as Figure B5’s curve shows. Option (e) fabricates a sixth-sky entry; the census holds 1/10, 1/26, 1/17, 1/37, 1/4, 1/2 — and no 1/6.',
        },
        {
          q: 'The 5-12-13 flashlight beam: what solid angle does it own?',
          options: [
            '0.4π = 2π/5 ≈ 1.2566371 sr — the 6-8-10 cone’s price',
            '2π/13 ≈ 0.4833219 sr — from cos(θ/2) = 12/13',
            '16π/13 ≈ 3.8665756 sr — from cos(θ/2) = 5/13',
            '24π/13 ≈ 5.7998634 sr — from Ω = 2π cos(θ/2)',
            '1/26 sr — the beam’s share of the sky, quoted as a solid angle',
          ],
          answer: 1,
          explain: 'The beam’s half angle has $\\cos\\tfrac{\\theta}{2} = \\tfrac{h}{l} = \\tfrac{12}{13}$, so the machine gives $\\Omega = 2\\pi\\left(1 - \\tfrac{12}{13}\\right) = 2\\pi \\cdot \\tfrac{1}{13} = \\tfrac{2\\pi}{13} \\approx 0.4833219$ sr — one twenty-sixth of the sky. Option (a) prices the OTHER witness: 0.4π belongs to the 6-8-10 cone, whose cos(θ/2) is 0.8. Option (c) feeds the SINE 5/13 where the machine wants the COSINE — sin(θ/2) = r/l is a triangle ratio, but the machine’s food is cos(θ/2) = h/l; a cone with cos(θ/2) = 5/13 would be half angle 67.3801351°, wide and expensive. Option (d) drops the (1 − ·) and computes 2π × 12/13 ≈ 5.7998634 sr — that is the COMPLEMENT cone’s price exactly (2π − 2π/13 = 24π/13), everything outside the beam. Option (e) quotes the sky share 1/26 (a pure fraction) in steradian clothing; the exact share prices the beam: 1/26 × 4π = 2π/13 ≈ 0.4833219 — the same number with its units on straight.',
        },
        {
          q: 'A cone owns exactly one quarter of the full sky. What is its half angle?',
          options: [
            '30° — the thinnest machine witness',
            '36.8698976° — the 6-8-10 half angle',
            '45° — the r = h cone',
            '22.6198649° — the 5-12-13 half angle',
            '60° exactly — the machine read backwards',
          ],
          answer: 4,
          explain: 'One quarter of the sky is $\\Omega = \\tfrac{1}{4} \\cdot 4\\pi = \\pi$ sr. The machine inverted: $\\cos\\alpha = 1 - \\tfrac{\\Omega}{2\\pi} = 1 - \\tfrac{\\pi}{2\\pi} = \\tfrac{1}{2}$, so $\\alpha = 60^{\\circ}$ exactly — the quarter-sky cone IS the sixty-degree cone, no decimals needed. Option (a) confuses the share (1/4) with the thinnest witness angle; a 30° cone owns 0.8417872 sr, only 6.6987% of the sky. Option (b) is the 6-8-10 half angle, but that cone owns 1/10 of the sky (0.4π). Option (c) is the r = h cone, which owns 2π(1 − √2/2) ≈ 1.8403024 sr — 14.6447%, not 25%. Option (d) is the 5-12-13 half angle with its 1/26 share. The backwards machine plus the census table answers this question in one line — which is exactly why exams ask it.',
        },
        {
          q: 'The $\\alpha = 60^{\\circ}$ cone wraps a cap of area $\\pi \\approx 3.1415927$ on the sphere of radius 1. What area does the SAME cone wrap on the sphere of radius 3?',
          options: [
            '3π ≈ 9.4247780 — the area grows linearly with the distance',
            '6π ≈ 18.8495559 — twice the radius-1 area per extra unit',
            '9π ≈ 28.2743339 — A = Ω r² with r = 3',
            'π ≈ 3.1415927 — the solid angle and the area coincide',
            '12π ≈ 37.6991118 — the radius-2 area scaled by 3',
          ],
          answer: 2,
          explain: 'The cone is fixed, so Ω = π sr is its property; the definition $\\omega = \\tfrac{A}{r^{2}}$ rearranges to $A = \\Omega r^{2}$. At r = 3: $A = \\pi \\times 9 = 9\\pi \\approx 28.2743339$ — the L5 witness of Section 5. Option (a) grows the area linearly, but the cap area runs as the SQUARE of the distance: the same paint spreads over a sphere whose every patch swells as r². Option (b) adds π per unit of radius — the true law multiplies. Option (d) half-remembers the unit sphere, where A = ω coincides numerically; at r = 3 the area is 9π while the solid angle is still π — the coincidence was the unit sphere’s, not the law’s. Option (e) takes the correct radius-2 area 4π and scales it by 3 (linear again): the honest chain is 4π × (3/2)² = 4π × 9/4 = 9π — ratios of areas run as ratios of squared distances.',
        },
      ],
    },

    /* -------------------------------------------------------------- */
    /* exercises — 15 on the L1..L6 ladder                             */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — Triangle, Machine, Sweep',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Use the machine $\\Omega = 2\\pi(1 - \\cos\\alpha)$ to price a cone of half angle $\\alpha = 60^{\\circ}$, and give its share of the full sky.',
            solution: [
              'Take the machine at the witness: $\\cos 60^{\\circ} = 0.5$.',
              'So $\\Omega = 2\\pi(1 - 0.5) = 2\\pi \\cdot \\tfrac{1}{2} = \\pi \\approx 3.1415927$ sr.',
              'Share of the sky: $\\tfrac{\\pi}{4\\pi} = \\tfrac{1}{4}$ — exactly 25%.',
              'Hence Ω = π ≈ 3.1415927 sr, a quarter of the sky.',
            ],
            answer: 'Ω = π ≈ 3.1415927 sr; share 1/4 (25%) exactly.',
          },
          {
            q: 'Price the machine at $\\alpha = 30^{\\circ}$ and at $\\alpha = 90^{\\circ}$. Which of the two cones is the hemisphere, and what does each own?',
            solution: [
              'At $\\alpha = 30^{\\circ}$: $\\cos 30^{\\circ} = 0.8660254$, so $\\Omega = 2\\pi(1 - 0.8660254) = 2\\pi(1 - \\tfrac{\\sqrt{3}}{2}) \\approx 0.8417872$ sr — about 6.6987% of the sky.',
              'At $\\alpha = 90^{\\circ}$: $\\cos 90^{\\circ} = 0$, so $\\Omega = 2\\pi \\approx 6.2831853$ sr.',
              'The share at 90°: $\\tfrac{2\\pi}{4\\pi} = \\tfrac{1}{2}$ — the hemisphere, the Section 3 census number.',
              'Hence 30° owns ≈ 0.8417872 sr (a thin sliver of sky) and 90° owns 2π ≈ 6.2831853 sr — the hemisphere.',
            ],
            answer: '30°: Ω ≈ 0.8417872 sr; 90°: Ω = 2π ≈ 6.2831853 sr — the hemisphere.',
          },
          {
            q: 'A cone owns exactly one tenth of the full sky. What solid angle is that, and which witness cone has this shape?',
            solution: [
              'One tenth of the sky: $\\Omega = \\tfrac{1}{10} \\cdot 4\\pi = 0.4\\pi = \\tfrac{2\\pi}{5} \\approx 1.2566371$ sr.',
              'Run the machine backwards: $\\cos\\alpha = 1 - \\tfrac{\\Omega}{2\\pi} = 1 - \\tfrac{0.4\\pi}{2\\pi} = 1 - 0.2 = 0.8$.',
              'So $\\alpha = \\arccos(0.8) = 36.8698976^{\\circ}$ — the 6-8-10 cone’s apex half angle (its 3-4-5 twin wears the same shape).',
              'Hence Ω = 0.4π ≈ 1.2566371 sr, the price tag of the 6-8-10 cone.',
            ],
            answer: 'Ω = 0.4π = 2π/5 ≈ 1.2566371 sr — the 6-8-10 cone (and its 3-4-5 twin).',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'A cone has base radius $r = 9$ and height $h = 12$. Build the apex right triangle, read the three ratios, give the half angle and apex angle, and price the solid angle.',
            solution: [
              'Pythagoras first: $l = \\sqrt{9^{2} + 12^{2}} = \\sqrt{81 + 144} = \\sqrt{225} = 15$ — the 9-12-15 triangle.',
              'Read the ratios: $\\sin\\tfrac{\\theta}{2} = \\tfrac{9}{15} = 0.6$, $\\cos\\tfrac{\\theta}{2} = \\tfrac{12}{15} = 0.8$, $\\tan\\tfrac{\\theta}{2} = \\tfrac{9}{12} = 0.75$.',
              'Invert the sine: $\\tfrac{\\theta}{2} = \\arcsin(0.6) = 36.8698976^{\\circ}$; the apex angle is $\\theta = 73.7397953^{\\circ}$.',
              'Now the machine: $\\Omega = 2\\pi(1 - 0.8) = 2\\pi \\cdot 0.2 = 0.4\\pi \\approx 1.2566371$ sr.',
              'Hence half angle 36.8698976°, apex 73.7397953°, Ω = 0.4π ≈ 1.2566371 sr — the 6-8-10 shape at three-halves scale, same price.',
            ],
            answer: 'l = 15; ratios 0.6, 0.8, 0.75; half angle 36.8698976°, apex 73.7397953°; Ω = 0.4π ≈ 1.2566371 sr.',
            figures: [
              {
                caption: 'Solved on the figure: the 9-12-15 apex right triangle drawn true to scale (screen legs 144 and 192, hypotenuse 240 — the triple times 16), with the red right angle at the base centre, the orange half-angle arc at 36.8698976°, the three ratios 0.6, 0.8, 0.75, and the machine price 0.4π ≈ 1.2566371 sr.',
                svg: geo105S1(),
              },
            ],
          },
          {
            q: 'The 5-12-13 flashlight: read all three ratios of its half angle, give the half angle and the field of view, then price the beam in steradians and as a share of the sky.',
            solution: [
              'The ratios: $\\sin\\tfrac{\\theta}{2} = \\tfrac{5}{13} = 0.3846154$, $\\cos\\tfrac{\\theta}{2} = \\tfrac{12}{13} = 0.9230769$, $\\tan\\tfrac{\\theta}{2} = \\tfrac{5}{12} = 0.4166667$.',
              'Half angle: $\\arcsin(0.3846154) = 22.6198649^{\\circ}$; field of view: $\\theta = 45.2397299^{\\circ}$.',
              'Machine: $\\Omega = 2\\pi\\left(1 - \\tfrac{12}{13}\\right) = 2\\pi \\cdot \\tfrac{1}{13} = \\tfrac{2\\pi}{13} \\approx 0.4833219$ sr.',
              'Share: $\\tfrac{2\\pi/13}{4\\pi} = \\tfrac{1}{26} = 0.0384615$ — about 3.8462% of the scene sphere.',
              'Hence ratios 0.3846154 / 0.9230769 / 0.4166667, half angle 22.6198649°, FOV 45.2397299°, Ω = 2π/13 ≈ 0.4833219 sr (1/26 of the sky).',
            ],
            answer: 'ratios 0.3846154, 0.9230769, 0.4166667; half angle 22.6198649°; FOV 45.2397299°; Ω = 2π/13 ≈ 0.4833219 sr = 1/26 of the sky.',
          },
          {
            q: 'Run the machine backwards for $\\Omega = \\pi$ and for $\\Omega = 0.4\\pi$, give both half angles, and check each by running the machine forwards again.',
            solution: [
              'Backwards law: $\\cos\\alpha = 1 - \\tfrac{\\Omega}{2\\pi}$.',
              'For $\\Omega = \\pi$: $\\cos\\alpha = 1 - \\tfrac{\\pi}{2\\pi} = \\tfrac{1}{2}$, so $\\alpha = 60^{\\circ}$ exactly.',
              'Check: $2\\pi(1 - \\cos 60^{\\circ}) = 2\\pi \\cdot \\tfrac{1}{2} = \\pi$ ✓.',
              'For $\\Omega = 0.4\\pi$: $\\cos\\alpha = 1 - 0.2 = 0.8$, so $\\alpha = \\arccos(0.8) = 36.8698976^{\\circ}$.',
              'Check: $2\\pi(1 - 0.8) = 0.4\\pi \\approx 1.2566371$ ✓ — and 36.8698976° is the 6-8-10 apex half angle, recognised from the other side.',
              'Hence Ω = π forces α = 60°; Ω = 0.4π forces α = 36.8698976°.',
            ],
            answer: 'Ω = π → α = 60° exactly; Ω = 0.4π → α = 36.8698976° (the 6-8-10 cone).',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'A cone has $r = 6$ and $h = 8$. In two steps — triangle, then machine — find its half angle and its solid angle, and give its share of the sky.',
            solution: [
              'Step 1 (triangle): $l = \\sqrt{6^{2} + 8^{2}} = \\sqrt{36 + 64} = \\sqrt{100} = 10$; so $\\cos\\tfrac{\\theta}{2} = \\tfrac{h}{l} = \\tfrac{8}{10} = 0.8$ and $\\tfrac{\\theta}{2} = 36.8698976^{\\circ}$.',
              'Step 2 (machine): $\\Omega = 2\\pi(1 - 0.8) = 2\\pi \\cdot 0.2 = 0.4\\pi \\approx 1.2566371$ sr.',
              'Share: $\\tfrac{0.4\\pi}{4\\pi} = \\tfrac{1}{10}$ — one tenth of the sky.',
              'Hence half angle 36.8698976° and Ω = 0.4π ≈ 1.2566371 sr (1/10 of the sky).',
            ],
            answer: 'half angle 36.8698976°; Ω = 0.4π = 2π/5 ≈ 1.2566371 sr; share 1/10.',
          },
          {
            q: 'A torch paints a bright disc of radius 5 on a wall 12 units away. Find the beam’s field of view and the solid angle it owns.',
            solution: [
              'The edge ray runs $\\sqrt{5^{2} + 12^{2}} = 13$ — the 5-12-13 triangle with the disc as its base.',
              'Half angle: $\\sin\\tfrac{\\theta}{2} = \\tfrac{5}{13} = 0.3846154 \\Rightarrow \\tfrac{\\theta}{2} = 22.6198649^{\\circ}$.',
              'Field of view: $\\theta = 45.2397299^{\\circ}$.',
              'Machine: $\\cos\\tfrac{\\theta}{2} = \\tfrac{12}{13}$, so $\\Omega = 2\\pi\\left(1 - \\tfrac{12}{13}\\right) = \\tfrac{2\\pi}{13} \\approx 0.4833219$ sr.',
              'Hence FOV = 45.2397299° ≈ 45.2° and the beam owns 2π/13 ≈ 0.4833219 sr.',
            ],
            answer: 'FOV = 45.2397299°; Ω = 2π/13 ≈ 0.4833219 sr.',
          },
          {
            q: 'On a sphere of radius 5, a cone of half angle $\\alpha = 45^{\\circ}$ cuts a spherical cap. Price the cap’s solid angle, then its area.',
            solution: [
              'Machine first: $\\cos 45^{\\circ} = 0.7071068$, so $\\Omega = 2\\pi(1 - 0.7071068) = 2\\pi(1 - \\tfrac{\\sqrt{2}}{2}) \\approx 1.8403024$ sr.',
              'Then the definition: $A = \\Omega\\, r^{2} = 1.8403024 \\times 5^{2} = 1.8403024 \\times 25 = 46.0075592$.',
              'Share check: $\\tfrac{1.8403024}{12.5663706} \\approx 14.6447\\%$ of the sky — the census row for 45°.',
              'Hence Ω ≈ 1.8403024 sr and cap area ≈ 46.0075592 square units.',
            ],
            answer: 'Ω = 2π(1 − √2/2) ≈ 1.8403024 sr; A = 25Ω = 46.0075592.',
            figures: [
              {
                caption: 'Solved on the figure: the α = 45° cap on the r = 5 sphere, drawn true to scale (the orange radius really makes 45° with the pole axis), with the machine step Ω = 2π(1 − 0.7071068) = 1.8403024 sr and the cap-area step A = Ω r² = 46.0075592 listed under the sphere.',
                svg: geo105S2(),
              },
            ],
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'The 8-15-17 cone: verify the triple, read the three ratios, give the half angle and apex angle, and price the solid angle and its share of the sky.',
            solution: [
              'Verify: $8^{2} + 15^{2} = 64 + 225 = 289 = 17^{2}$ — a true triple, so $l = 17$ for $r = 8$, $h = 15$.',
              'Ratios: $\\sin\\tfrac{\\theta}{2} = \\tfrac{8}{17} = 0.4705882$, $\\cos\\tfrac{\\theta}{2} = \\tfrac{15}{17} = 0.8823529$, $\\tan\\tfrac{\\theta}{2} = \\tfrac{8}{15} = 0.5333333$.',
              'Half angle: $\\arcsin(0.4705882) = 28.0724869^{\\circ}$; apex: $56.1449739^{\\circ}$.',
              'Machine: $\\Omega = 2\\pi\\left(1 - \\tfrac{15}{17}\\right) = 2\\pi \\cdot \\tfrac{2}{17} = \\tfrac{4\\pi}{17} \\approx 0.7391983$ sr.',
              'Share: $\\tfrac{4\\pi/17}{4\\pi} = \\tfrac{1}{17}$ — one seventeenth of the sky.',
              'Hence ratios 0.4705882 / 0.8823529 / 0.5333333, half angle 28.0724869°, apex 56.1449739°, Ω = 4π/17 ≈ 0.7391983 sr (1/17).',
            ],
            answer: 'half angle 28.0724869°, apex 56.1449739°; Ω = 4π/17 ≈ 0.7391983 sr; share 1/17.',
          },
          {
            q: 'A lamp reads brightness 100 units at 1 metre. Take its beam to be the $\\alpha = 60^{\\circ}$ cone: give the cap areas at $r = 1, 2, 3$ metres, verify the ratio law, and read the brightness at 2 m and 3 m.',
            solution: [
              'The cone’s solid angle: $\\Omega = 2\\pi(1 - \\cos 60^{\\circ}) = \\pi \\approx 3.1415927$ sr.',
              'Cap areas from $A = \\Omega r^{2}$: at 1 m, $A = \\pi \\approx 3.1415927$; at 2 m, $A = 4\\pi \\approx 12.5663706$; at 3 m, $A = 9\\pi \\approx 28.2743339$.',
              'Ratio law: $4\\pi/\\pi = 4$ and $9\\pi/\\pi = 9$ — exact integers; areas run as $r^{2}$.',
              'The same flux through 4× the area delivers a quarter per unit area: brightness $100/4 = 25$ at 2 m; through 9× the area, $100/9 = 11.1111111$ at 3 m.',
              'Hence areas π, 4π, 9π (ratios 1 : 4 : 9) and brightness 25, then 11.1111111 — the inverse-square law.',
            ],
            answer: 'A = π, 4π ≈ 12.5663706, 9π ≈ 28.2743339 (ratios 1 : 4 : 9); brightness 25 at 2 m and 11.1111111 at 3 m.',
            figures: [
              {
                caption: 'Solved on the figure: the α = 60° cone with its three cap arcs at true 1 : 2 : 3 spacing, labelled A = π = 3.1415927, A = 4π = 12.5663706 and A = 9π = 28.2743339, with the note that Ω = π sr at all three distances — only the patch grows, as r².',
                svg: geo105S3(),
              },
            ],
          },
          {
            q: 'A camera’s view cone owns exactly one twenty-sixth of the scene sphere. Find its solid angle, its half angle, and name the right triangle it wears.',
            solution: [
              'Solid angle: $\\Omega = \\tfrac{1}{26} \\cdot 4\\pi = \\tfrac{4\\pi}{26} = \\tfrac{2\\pi}{13} \\approx 0.4833219$ sr.',
              'Backwards machine: $\\cos\\alpha = 1 - \\tfrac{\\Omega}{2\\pi} = 1 - \\tfrac{1}{13} = \\tfrac{12}{13}$.',
              'So $\\alpha = \\arccos\\left(\\tfrac{12}{13}\\right) = 22.6198649^{\\circ}$.',
              'The triangle: $\\cos\\tfrac{\\theta}{2} = \\tfrac{12}{13}$ with a leg-pair to match — the 5-12-13 triangle ($\\sin = \\tfrac{5}{13}$, $\\tan = \\tfrac{5}{12}$).',
              'Hence Ω = 2π/13 ≈ 0.4833219 sr, half angle 22.6198649°, the 5-12-13 triangle — the phone-camera cone of Illustration 2.',
            ],
            answer: 'Ω = 2π/13 ≈ 0.4833219 sr; half angle 22.6198649°; the 5-12-13 triangle.',
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'Build the consolidated census row for each of the 6-8-10 and 5-12-13 cones — all three ratios, both angles, Ω and the sky share — then verify BOTH rows by running the machine backwards.',
            solution: [
              '6-8-10 row: $l = 10$; $\\sin\\tfrac{\\theta}{2} = 0.6$, $\\cos\\tfrac{\\theta}{2} = 0.8$, $\\tan\\tfrac{\\theta}{2} = 0.75$; half angle 36.8698976°, apex 73.7397953°; $\\Omega = 0.4\\pi = \\tfrac{2\\pi}{5} \\approx 1.2566371$ sr; share $\\tfrac{1}{10}$.',
              '5-12-13 row: $\\sin\\tfrac{\\theta}{2} = 0.3846154$, $\\cos\\tfrac{\\theta}{2} = 0.9230769$, $\\tan\\tfrac{\\theta}{2} = 0.4166667$; half angle 22.6198649°, apex 45.2397299°; $\\Omega = \\tfrac{2\\pi}{13} \\approx 0.4833219$ sr; share $\\tfrac{1}{26}$.',
              'Backwards on row 1: $\\cos\\alpha = 1 - \\tfrac{0.4\\pi}{2\\pi} = 0.8 \\Rightarrow \\alpha = 36.8698976^{\\circ}$ ✓ — matches the forward half angle to all seven decimals.',
              'Backwards on row 2: $\\cos\\alpha = 1 - \\tfrac{1}{13} = \\tfrac{12}{13} \\Rightarrow \\alpha = 22.6198649^{\\circ}$ ✓ — matches again.',
              'Hence both census rows are machine-consistent: forward triangle → price, backwards price → triangle, no drift anywhere.',
            ],
            answer: 'rows as in the consolidated table (36.8698976°/0.4π and 22.6198649°/2π/13); both verified backwards: cos α = 0.8 and 12/13 return the pinned half angles.',
          },
          {
            q: 'A lighthouse lamp emits a pencil of half angle $\\alpha = 10^{\\circ}$ and its fan is $\\Phi = 20^{\\circ}$ wide in azimuth. Price the full sweep, the instant fan, and the sea patches at 3 km and 6 km; verify the patch ratio.',
            solution: [
              'Full sweep (all azimuths): $\\Omega = 2\\pi(1 - \\cos 10^{\\circ}) = 2\\pi \\times 0.0151922469 = 0.0954557$ sr — $0.7596\\%$ of the sky.',
              'Instant fan: $\\Omega_{\\text{fan}} = \\Phi(1 - \\cos\\alpha) = 0.3490659 \\times 0.0151922469 = 0.0053031$ sr (with $\\Phi = 20^{\\circ} = 0.3490659$ rad).',
              'Trust check: $\\Phi = 2\\pi$ returns $2\\pi(1 - \\cos\\alpha)$ — the fan law contains the machine.',
              'Patches: at 3 km, $A = 0.0053031 \\times 3000^{2} \\approx 47{,}728$ m²; at 6 km, $A = 0.0053031 \\times 6000^{2} \\approx 190{,}911$ m².',
              'Ratio: $(6000/3000)^{2} = 4$ exactly — the rounded patches carry it (190,911.4 / 47,727.9 = 4.0000); double the distance, four times the patch.',
              'Hence sweep 0.0954557 sr, fan 0.0053031 sr, patches ≈ 47,728 m² and ≈ 190,911 m², ratio 4.',
            ],
            answer: 'sweep 0.0954557 sr (0.7596% of the sky); fan 0.0053031 sr; patches ≈ 47,728 m² at 3 km and ≈ 190,911 m² at 6 km — ratio exactly 4.',
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'Certify the machine at $\\alpha = 60^{\\circ}$ by composite Simpson integration of $\\Omega = 2\\pi\\int_{0}^{\\pi/3} \\sin\\theta\\, d\\theta$: compute $\\Omega$ with $n = 4$, 8 and 16 panels, give each error against $\\pi$, state the convergence law, and say precisely what is certified and what stays flagged to calculus.',
            solution: [
              'Panels $n = 4$: $2\\pi \\cdot S_{4}(\\pi/3) = 3.1416753$ — error $8.27 \\times 10^{-5}$ against $\\pi = 3.1415927$.',
              'Panels $n = 8$: $3.1415978$ — error $5.13 \\times 10^{-6}$.',
              'Panels $n = 16$: $3.1415930$ — error $3.2 \\times 10^{-7}$.',
              'Convergence law: each doubling of panels divides the error by about 16 ($8.27 \\times 10^{-5}/5.13 \\times 10^{-6} \\approx 16.1$) — the order-4 signature of Simpson.',
              'At $n = 64$ the error falls below $10^{-6}$: the numerics agree with the machine $2\\pi(1 - \\cos\\alpha)$ at α = 60° (and equally at 90° and 30°) to within 1e-6.',
              'Hence certified here: the machine’s numerical truth at every witness, by our own integration. Flagged honestly: the EXACT step — the antiderivative of sin θ — is Fundamental-Calculus material, named but never claimed.',
            ],
            answer: 'n = 4: 3.1416753 (err 8.27e-5); n = 8: 3.1415978 (err 5.13e-6); n = 16: 3.1415930 (err 3.2e-7); error ÷16 per doubling; n = 64 lands inside 1e-6 of π — the machine is numerically certified, its exact antiderivative flagged to calculus.',
          },
        ] },
      ],
    },

    /* -------------------------------------------------------------- */
    /* formula cards + terms + closing                                 */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'The three ratios of the half angle',
      latex: '\\sin\\tfrac{\\theta}{2} = \\tfrac{r}{l}, \\quad \\cos\\tfrac{\\theta}{2} = \\tfrac{h}{l}, \\quad \\tan\\tfrac{\\theta}{2} = \\tfrac{r}{h}, \\quad r^{2} + h^{2} = l^{2}',
      note: 'read off the apex right triangle, not memorised; witnesses: 6-8-10 gives 0.6, 0.8, 0.75 → 36.8698976°; 5-12-13 gives 0.3846154, 0.9230769, 0.4166667 → 22.6198649°; given any two of r, h, l, Pythagoras supplies the third',
    },
    {
      kind: 'formula',
      name: 'The steradian (SI derived unit)',
      latex: '\\omega = \\tfrac{A}{r^{2}}',
      note: 'Equation (10.5): the cap area A a cone cuts on the sphere of radius r about its apex, divided by r²; on the unit sphere A = ω numerically; full sky 4π ≈ 12.5663706 sr, hemisphere 2π ≈ 6.2831853 sr',
    },
    {
      kind: 'formula',
      name: 'The solid-angle machine',
      latex: '\\Omega = 2\\pi\\,(1 - \\cos\\alpha)',
      note: 'Equation (10.6): half angle in, steradians out; witnesses 30° → 0.8417872, 45° → 1.8403024, 60° → π ≈ 3.1415927, 90° → 2π ≈ 6.2831853; certified by our own Simpson integration to 1e-6 at every witness; exact antiderivative flagged to Integral Calculus',
    },
    {
      kind: 'formula',
      name: 'The machine read backwards',
      latex: '\\cos\\alpha = 1 - \\tfrac{\\Omega}{2\\pi}',
      note: 'given a share of the sky, recover the cone: Ω = π → α = 60° exactly; Ω = 0.4π → α = 36.8698976° (the 6-8-10); Ω = 2π/13 → α = 22.6198649° (the 5-12-13)',
    },
    {
      kind: 'formula',
      name: 'Cap area and the inverse-square law',
      latex: 'A = \\Omega\\, r^{2}',
      note: 'same cone, same Ω, patch grows as r²: the α = 60° cone wraps π ≈ 3.1415927 at r = 1, 4π ≈ 12.5663706 at r = 2, 9π ≈ 28.2743339 at r = 3 — ratios exactly 1 : 4 : 9; steady flux per unit area falls as 1/r²',
    },
    {
      kind: 'formula',
      name: 'The instant fan (sweep register)',
      latex: '\\Omega_{\\text{fan}} = \\Phi\\,(1 - \\cos\\alpha)',
      note: 'an azimuth-limited fan of width Φ radians: the machine’s slice; Φ = 2π returns the machine; witness: lighthouse α = 10°, Φ = 20° → 0.0053031 sr, patch ≈ 47,728 m² at 3 km and ≈ 190,911 m² at 6 km',
    },
    {
      kind: 'terms',
      items: [
        { term: 'half angle', def: 'Half the apex angle θ of a cone: the angle θ/2 between the axis and any generator, living inside the apex right triangle. Derived ratios: sin(θ/2) = r/l, cos(θ/2) = h/l, tan(θ/2) = r/h. Always less than 90°; the 6-8-10 cone’s is 36.8698976°, the 5-12-13 beam’s is 22.6198649°.' },
        { term: 'apex angle (field of view)', def: 'The full opening θ of a cone between two opposite generators — twice the half angle, since the axis bisects the isosceles cross-section. In the beam register it is the field of view: the 5-12-13 flashlight’s is 45.2397299° ≈ 45.2°, the number a camera spec sheet prints.' },
        { term: 'apex right triangle', def: 'The right triangle formed by a base radius r, the axis h, and a slant generator l, with the right angle at the base centre and the half angle at the apex. Pythagoras re-earned inside the cone: r² + h² = l² (36 + 64 = 100 on the witness). Every half-angle question is one of these triangles in disguise.' },
        { term: 'solid angle', def: 'The space-angle ω = A/r² a cone subtends at its apex: the cap area A it cuts on a sphere of radius r about the apex, divided by r². Independent of r — a property of the cone’s opening alone, the sphere-side sibling of the plane angle’s arc = rθ.' },
        { term: 'steradian (sr)', def: 'The SI derived unit of solid angle: one steradian cuts a cap of area r² on the sphere of radius r — area over area, dimensionless like the radian. The full sky is 4π ≈ 12.5663706 sr; half of it, 2π ≈ 6.2831853 sr; a quarter, π ≈ 3.1415927 sr.' },
        { term: 'spherical cap', def: 'The bowl-shaped patch a cone’s generators trace on a sphere centred at the apex: the skin of the globe above a latitude circle. Its area carries the cone’s solid angle through ω = A/r², and the machine prices it exactly.' },
        { term: 'the 2π(1 − cos α) machine', def: 'The one-line law of this lesson: a cone of half angle α owns Ω = 2π(1 − cos α) steradians — zero at α = 0, 2π at α = 90° (hemisphere), 4π at α = 180° (whole sky). Assembled from the band law, certified by Simpson integration to 1e-6 at α = 90°, 60°, 30°; its exact antiderivative is Integral Calculus’s, flagged and never claimed.' },
        { term: 'sky fraction', def: 'A cone’s share of the whole sky: Ω/4π. The census keeps them as exact fractions — the 6-8-10 cone holds 1/10, the 5-12-13 beam 1/26, the 8-15-17 cone 1/17, the α = 60° cone 1/4, the α = 90° cone 1/2. A fraction is a share, not a solid angle: multiply by 4π ≈ 12.5663706 to price it in sr.' },
        { term: 'instant fan', def: 'The azimuth-limited slice of a cone cut by a turning or corridor-ed beam: Ω = Φ(1 − cos α) for fan width Φ in radians. It contains the machine as the full-turn case Φ = 2π. The lighthouse’s α = 10°, Φ = 20° fan holds 0.0053031 sr at any instant while the full per-revolution sweep is 0.0954557 sr.' },
      ],
    },
    {
      kind: 'para',
      text: 'The chapter’s map, drawn one last time. Four families, four laws: the UNIFORM solids — prisms and cylinders — priced by base times height, their slices never changing; the POINTED solids — pyramids and cones — priced by one third of their circumscribing uniform twin, the dissection and the frustum algebra signing the account; the ROUND solid — the sphere — priced by its own band law, 4πr² of skin and 4πr³/3 of flesh, capped and banded at will; and now the POINTED-OUTWARD family — cones standing at an apex and broadcasting: the half angle read off the apex right triangle, the solid angle priced by 2π(1 − cos α), the inverse-square law earned from ω = A/r². Proved here: the three ratios, the steradian definition, the backwards machine, the inverse-square consequence. Verified here: the machine itself, by our own Simpson integration to 1e-6 at every witness. Flagged to calculus, on the record: the exact antiderivative of the sine and the band law’s deepest proof. And what this last lesson of the solids chapter buys you is the exit door: Chapter 11 — Proof, the Postulates and the Non-Euclidean Door — inspects the logical house every one of these formulas lives in, asks which statements were proved, which were postulated, and what happens when the fifth postulate is let go. The formulas travel with you; the door is next.',
    },

    /* -- APPEND TAIL (sections land above this line) -- */
  ],
}
